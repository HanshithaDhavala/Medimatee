/* MediMate core logic: pure functions, no DOM. Works in browser and Node. */
(function (root) {
  // [key, brand, generic, slots, food, avoid, drowsy, [en, te, hi], isPrimaryForGeneric]
  const RAW = [
    ["amlong", "Amlong 5", "Amlodipine", ["morning"], "after", ["grape"], 0,
      ["Helps lower blood pressure", "రక్తపోటును తగ్గిస్తుంది", "ब्लड प्रेशर कम करता है"]],
    ["glycomet", "Glycomet 500", "Metformin", ["morning", "night"], "after", [], 0,
      ["Keeps blood sugar under control", "రక్తంలో చక్కెరను అదుపులో ఉంచుతుంది", "ब्लड शुगर को काबू में रखता है"]],
    ["dolo", "Dolo 650", "Paracetamol", ["morning", "afternoon", "night"], "after", [], 0,
      ["Eases fever and pain", "జ్వరం మరియు నొప్పిని తగ్గిస్తుంది", "बुखार और दर्द कम करता है"]],
    ["crocin", "Crocin", "Paracetamol", ["morning", "afternoon", "night"], "after", [], 0,
      ["Eases fever and pain", "జ్వరం మరియు నొప్పిని తగ్గిస్తుంది", "बुखार और दर्द कम करता है"]],
    ["atorva", "Atorva 10", "Atorvastatin", ["night"], "after", ["grape"], 0,
      ["Lowers bad cholesterol", "చెడు కొలెస్ట్రాల్‌ను తగ్గిస్తుంది", "खराब कोलेस्ट्रॉल कम करता है"]],
    ["pan", "Pan 40", "Pantoprazole", ["morning"], "empty", [], 0,
      ["Reduces gas and acidity", "గ్యాస్ మరియు ఎసిడిటీని తగ్గిస్తుంది", "गैस और एसिडिटी कम करता है"]],
    ["okacet", "Okacet", "Cetirizine", ["night"], "after", [], 1,
      ["Relieves allergy, sneezing and itching", "అలర్జీ, తుమ్ములు, దురదను తగ్గిస్తుంది", "एलर्जी, छींक और खुजली में राहत देता है"]],
    ["ecosprin", "Ecosprin 75", "Aspirin", ["afternoon"], "after", [], 0,
      ["Keeps blood thin to protect the heart", "గుండెను కాపాడటానికి రక్తాన్ని పల్చగా ఉంచుతుంది", "दिल की रक्षा के लिए खून को पतला रखता है"]],
    ["telma", "Telma 40", "Telmisartan", ["morning"], "after", [], 0,
      ["Helps lower blood pressure", "రక్తపోటును తగ్గిస్తుంది", "ब्लड प्रेशर कम करता है"]],
    ["rosuvas", "Rosuvas 10", "Rosuvastatin", ["night"], "after", [], 0,
      ["Lowers bad cholesterol", "చెడు కొలెస్ట్రాల్‌ను తగ్గిస్తుంది", "खराब कोलेस्ट्रॉल कम करता है"]],
    ["thyronorm", "Thyronorm 50", "Levothyroxine", ["morning"], "empty", [], 0,
      ["Replaces missing thyroid hormone", "థైరాయిడ్ హార్మోన్ లోపాన్ని సరిచేస్తుంది", "थायरॉइड हार्मोन की कमी पूरी करता है"]],
    ["shelcal", "Shelcal 500", "Calcium", ["afternoon"], "after", [], 0,
      ["Keeps bones strong", "ఎముకలను బలంగా ఉంచుతుంది", "हड्डियों को मज़बूत रखता है"]],
    ["brufen", "Brufen 400", "Ibuprofen", ["afternoon", "night"], "after", [], 0,
      ["Eases pain and swelling", "నొప్పి మరియు వాపును తగ్గిస్తుంది", "दर्द और सूजन कम करता है"]],
    ["azithral", "Azithral 500", "Azithromycin", ["morning"], "after", [], 0,
      ["Treats bacterial infections", "బ్యాక్టీరియా ఇన్ఫెక్షన్లను తగ్గిస్తుంది", "बैक्टीरिया के संक्रमण का इलाज करता है"]],
  ];
  const DRUGS = RAW.map((r, i) => ({
    id: r[0], keys: [r[0]].concat(r[2] === "Paracetamol" && r[0] === "dolo" ? ["paracetamol"] : r[2] === "Paracetamol" ? [] : [r[2].toLowerCase()]),
    brand: r[1], generic: r[2], slots: r[3], food: r[4], avoid: r[5], drowsy: !!r[6], treats: r[7], hue: i * 45,
  }));

  const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9 ]/g, " ");

  /** Find known medicines in free text (OCR output or typed name). */
  function findMedicines(text) {
    const t = norm(text);
    const out = [];
    DRUGS.forEach((d) => {
      const key = d.keys.find((k) => new RegExp("(^|[^a-z])" + k + "([^a-z]|$)").test(t));
      if (key) out.push(Object.assign({}, d, { matchedKey: key }));
    });
    return out;
  }

  /** Same-ingredient duplicates and drowsiness flags across the list. */
  function analyze(meds) {
    const count = {};
    meds.forEach((m) => (count[m.generic] = (count[m.generic] || 0) + 1));
    return {
      dupes: Object.keys(count).filter((g) => count[g] > 1),
      drowsy: meds.filter((m) => m.drowsy).map((m) => m.brand),
    };
  }

  /** Group medicines into morning / afternoon / night. */
  function schedule(meds) {
    const s = { morning: [], afternoon: [], night: [] };
    meds.forEach((m) => m.slots.forEach((k) => s[k] && s[k].push(m)));
    return s;
  }

  /** Which slot is coming up next for a given hour (0-23). */
  function nextSlot(hour) {
    return hour < 9 ? "morning" : hour < 14 ? "afternoon" : hour < 20 ? "night" : "morning";
  }

  /** Photo quality from grayscale pixels: mean brightness and Laplacian variance (blur). */
  function assessQuality(gray, w, h) {
    let sum = 0;
    for (let i = 0; i < gray.length; i++) sum += gray[i];
    const mean = sum / gray.length;
    let n = 0, s = 0, s2 = 0;
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      const l = 4 * gray[i] - gray[i - 1] - gray[i + 1] - gray[i - w] - gray[i + w];
      s += l; s2 += l * l; n++;
    }
    const variance = n ? s2 / n - (s / n) * (s / n) : 0;
    return { mean, variance, dark: mean < 60, blurry: variance < 40 };
  }

  const api = { DRUGS, findMedicines, analyze, schedule, nextSlot, assessQuality };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.MediLogic = api;
})(typeof window !== "undefined" ? window : globalThis);
