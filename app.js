(function () {
  const L = window.MediLogic;
  const $ = (s) => document.querySelector(s);
  // [English, Telugu, Hindi]
  const T = {
    skip: ["Skip to content", "కంటెంట్‌కు వెళ్ళండి", "सामग्री पर जाएँ"],
    title: ["Understand your medicines", "మీ మందులను అర్థం చేసుకోండి", "अपनी दवाइयाँ समझें"],
    sub: ["Take a photo of your strip, bottle or prescription. We explain every tablet in simple words.", "మీ స్ట్రిప్, సీసా లేదా ప్రిస్క్రిప్షన్ ఫోటో తీయండి. ప్రతి మాత్రను సులభంగా వివరిస్తాము.", "अपनी स्ट्रिप, बोतल या पर्चे की फोटो लें। हम हर गोली आसान शब्दों में समझाएँगे।"],
    drop: ["Drop a photo here", "ఫోటోను ఇక్కడ వదలండి", "फोटो यहाँ छोड़ें"],
    camera: ["📷 Take photo", "📷 ఫోటో తీయండి", "📷 फोटो लें"],
    upload: ["🖼️ Upload photo", "🖼️ ఫోటో అప్‌లోడ్", "🖼️ फोटो अपलोड करें"],
    sample: ["Try sample prescription", "నమూనా ప్రిస్క్రిప్షన్ చూడండి", "नमूना पर्चा आज़माएँ"],
    addph: ["Type a medicine name", "మందు పేరు టైప్ చేయండి", "दवा का नाम लिखें"],
    add: ["Add", "చేర్చు", "जोड़ें"],
    medsH: ["Your medicines", "మీ మందులు", "आपकी दवाइयाँ"],
    chartH: ["Daily dose chart", "రోజువారీ మోతాదు చార్ట్", "दैनिक खुराक चार्ट"],
    morning: ["Morning (Breakfast)", "ఉదయం (టిఫిన్)", "सुबह (नाश्ता)"],
    afternoon: ["Afternoon (Lunch)", "మధ్యాహ్నం (భోజనం)", "दोपहर (लंच)"],
    night: ["Night (Dinner)", "రాత్రి (భోజనం)", "रात (डिनर)"],
    short: [["Morning", "Afternoon", "Night"], ["ఉదయం", "మధ్యాహ్నం", "రాత్రి"], ["सुबह", "दोपहर", "रात"]],
    treats: ["What it is for:", "దేనికి వాడతారు:", "किसलिए है:"],
    listen: ["🔊 Listen", "🔊 వినండి", "🔊 सुनें"],
    remove: ["Remove", "తీసివేయి", "हटाएँ"],
    print: ["🖨️ Print / Save PDF", "🖨️ ప్రింట్ / PDF", "🖨️ प्रिंट / PDF"],
    share: ["💬 Share on WhatsApp", "💬 WhatsAppలో పంపండి", "💬 WhatsApp पर भेजें"],
    clear: ["Start over", "మళ్లీ మొదలు", "फिर से शुरू"],
    none: ["Nothing", "ఏమీ లేవు", "कुछ नहीं"],
    next: ["Next dose:", "తదుపరి మోతాదు:", "अगली खुराक:"],
    reading: ["Reading your photo… this can take a minute.", "ఫోటో చదువుతున్నాం… కొంచెం సమయం పడుతుంది.", "फोटो पढ़ रहे हैं… थोड़ा समय लगेगा।"],
    notfound: ["Couldn't find a known medicine. Try a clearer photo or type the name.", "తెలిసిన మందు దొరకలేదు. స్పష్టమైన ఫోటో తీయండి లేదా పేరు టైప్ చేయండి.", "कोई जानी-पहचानी दवा नहीं मिली। साफ़ फोटो लें या नाम लिखें।"],
    ocrfail: ["Couldn't read the photo (needs internet for the first scan). Type the name instead.", "ఫోటో చదవలేకపోయాం (మొదటి స్కాన్‌కు ఇంటర్నెట్ కావాలి). పేరు టైప్ చేయండి.", "फोटो नहीं पढ़ सके (पहले स्कैन के लिए इंटरनेट चाहिए)। नाम लिखें।"],
    blur: ["Photo looks blurry. Hold steady and retake.", "ఫోటో మసకగా ఉంది. స్థిరంగా పట్టుకుని మళ్లీ తీయండి.", "फोटो धुंधली है। हाथ स्थिर रखकर दोबारा लें।"],
    dark: ["Photo is too dark. Move to better light.", "ఫోటో చాలా చీకటిగా ఉంది. వెలుతురులోకి వెళ్లండి.", "फोटो बहुत अंधेरी है। रोशनी में लें।"],
    found: ["medicine(s) found", "మందులు దొరికాయి", "दवाइयाँ मिलीं"],
    dup: ["Same ingredient in two strips:", "రెండు స్ట్రిప్‌లలో ఒకే మందు ఉంది:", "दो स्ट्रिप में एक ही दवा है:"],
    dupAdv: ["Do not take both. Ask your doctor.", "రెండూ వేసుకోకండి. డాక్టర్‌ను అడగండి.", "दोनों न लें। डॉक्टर से पूछें।"],
    drowsy: ["May cause sleepiness:", "నిద్ర మత్తు కలగవచ్చు:", "नींद आ सकती है:"],
    after: ["🍽️ Take after food", "🍽️ భోజనం తర్వాత", "🍽️ खाने के बाद"],
    empty: ["⏰ Empty stomach", "⏰ ఖాళీ కడుపుతో", "⏰ खाली पेट"],
    grape: ["🚫 Avoid grapefruit", "🚫 గ్రేప్‌ఫ్రూట్ వద్దు", "🚫 ग्रेपफ्रूट से बचें"],
    sleepy: ["😴 Causes drowsiness", "😴 నిద్ర మత్తు", "😴 नींद आना"],
    noSpeech: ["Your browser cannot read aloud.", "మీ బ్రౌజర్ చదివి వినిపించదు.", "आपका ब्राउज़र पढ़कर नहीं सुना सकता।"],
    disc: ["MediMate is an information aid. It does not replace your doctor's or pharmacist's advice. Always confirm doses and timings with them.", "MediMate కేవలం సమాచార సహాయం మాత్రమే. ఇది డాక్టర్ లేదా ఫార్మసిస్ట్ సలహాకు ప్రత్యామ్నాయం కాదు. మోతాదులు, సమయాలను వారితో నిర్ధారించుకోండి.", "MediMate केवल जानकारी देने वाला सहायक है। यह डॉक्टर या फार्मासिस्ट की सलाह की जगह नहीं लेता। खुराक और समय उनसे पक्का करें।"],
    howH: ["How it works", "ఇది ఎలా పనిచేస్తుంది", "यह कैसे काम करता है"],
    s1: ["1. Snap", "1. ఫోటో తీయండి", "1. फोटो लें"],
    s1d: ["Photo of a strip, bottle or prescription", "స్ట్రిప్, సీసా లేదా ప్రిస్క్రిప్షన్ ఫోటో", "स्ट्रिप, बोतल या पर्चे की फोटो"],
    s2: ["2. Understand", "2. అర్థం చేసుకోండి", "2. समझें"],
    s2d: ["Plain-language cards in your language", "మీ భాషలో సులభమైన కార్డులు", "आपकी भाषा में आसान कार्ड"],
    s3: ["3. Follow", "3. పాటించండి", "3. पालन करें"],
    s3d: ["Daily chart, reminders and sharing", "రోజువారీ చార్ట్, రిమైండర్లు, షేరింగ్", "रोज़ का चार्ट, रिमाइंडर और शेयर"],
    readAll: ["🔊 Read my whole schedule", "🔊 మొత్తం షెడ్యూల్ వినండి", "🔊 पूरा शेड्यूल सुनें"],
    progress: ["doses taken today", "ఈ రోజు తీసుకున్న మోతాదులు", "आज ली गई खुराकें"],
    remH: ["Reminders", "రిమైండర్లు", "रिमाइंडर"],
    remOn: ["🔔 Turn on reminders", "🔔 రిమైండర్లు ఆన్ చేయండి", "🔔 रिमाइंडर चालू करें"],
    remOff: ["🔕 Turn off reminders", "🔕 రిమైండర్లు ఆపండి", "🔕 रिमाइंडर बंद करें"],
    remNote: ["Keep this page open. A reminder rings at these times:", "ఈ పేజీని తెరిచి ఉంచండి. ఈ సమయాల్లో రిమైండర్ వస్తుంది:", "यह पेज खुला रखें। इन समयों पर रिमाइंडर बजेगा:"],
    timeToTake: ["Time for your {slot} medicines", "మీ {slot} మందుల సమయం అయింది", "आपकी {slot} की दवाइयों का समय हो गया"],
    contrast: ["High contrast", "హై కాంట్రాస్ట్", "ज़्यादा कंट्रास्ट"],
    feat: [["Works in 3 languages", "Read aloud", "Private: photos stay on your device"], ["3 భాషల్లో", "చదివి వినిపిస్తుంది", "ప్రైవేట్: ఫోటోలు మీ ఫోన్‌లోనే"], ["3 भाषाओं में", "पढ़कर सुनाता है", "निजी: फोटो आपके डिवाइस पर रहती हैं"]],
  };
  const SPEECH = ["en-IN", "te-IN", "hi-IN"];
  const SLOTS = ["morning", "afternoon", "night"];
  const S = { lang: 0, size: 0, meds: [], taken: {}, uid: 0, contrast: false, rem: false, times: { morning: "08:00", afternoon: "13:00", night: "20:00" } };
  const KEY = "medimate.v1", today = () => new Date().toDateString();
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify({ day: today(), lang: S.lang, size: S.size, contrast: S.contrast, rem: S.rem, times: S.times, taken: S.taken,
        meds: S.meds.map((e) => ({ id: e.id, d: e.drug.id, slots: e.drug.slots, thumb: e.thumb && e.thumb.length < 60000 ? e.thumb : null })) }));
    } catch (e) { /* storage may be blocked: app still works */ }
  }
  function load() {
    try {
      const j = JSON.parse(localStorage.getItem(KEY) || "null");
      if (!j) return;
      S.lang = j.lang | 0; S.size = j.size | 0; S.contrast = !!j.contrast; S.rem = !!j.rem;
      S.times = Object.assign(S.times, j.times);
      if (j.day === today()) S.taken = j.taken || {};
      (j.meds || []).forEach((m) => {
        const d = L.DRUGS.find((x) => x.id === m.d);
        if (d) S.meds.push({ id: m.id, drug: Object.assign({}, d, { slots: m.slots }), thumb: m.thumb });
      });
      S.uid = 1000 + S.meds.length;
    } catch (e) { /* ignore corrupt data */ }
  }
  function banner() {
    let tot = 0, done = 0;
    S.meds.forEach((e) => e.drug.slots.forEach((k) => { tot++; if (S.taken[e.id + k]) done++; }));
    banner();
    const b = $("#bar"); b.max = tot || 1; b.value = done;
  }

  const t = (k) => T[k][S.lang];
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text; // textContent only: never innerHTML
    return e;
  };
  const status = (msg, err) => { const s = $("#status"); s.textContent = msg || ""; s.className = err ? "err" : ""; };

  function speak(text) {
    if (!("speechSynthesis" in window)) return status(t("noSpeech"), true);
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = SPEECH[S.lang]; u.rate = 0.85;
    speechSynthesis.speak(u);
  }
  const listenBtn = (text) => {
    const b = el("button", null, t("listen"));
    b.setAttribute("aria-label", t("listen") + ": " + text);
    b.addEventListener("click", () => speak(text));
    return b;
  };
  const foodText = (m) => (m.food === "empty" ? t("empty") : t("after")).replace(/^\S+\s/, "");

  function render() {
    document.documentElement.lang = ["en", "te", "hi"][S.lang];
    document.querySelectorAll("[data-t]").forEach((n) => (n.textContent = t(n.dataset.t)));
    $("#addin").placeholder = t("addph");
    $("#remBtn").textContent = t(S.rem ? "remOff" : "remOn");
    SLOTS.forEach((k, i) => ($("#l-" + k).textContent = t("short")[i]));
    ["f1", "f2", "f3"].forEach((id, i) => ($("#" + id).textContent = T.feat[S.lang][i]));
    save();
    $("#results").hidden = !S.meds.length;
    if (!S.meds.length) return;
    const meds = S.meds.map((e) => e.drug);
    const info = L.analyze(meds);

    $("#next").textContent = t("next") + " " + t("short")[SLOTS.indexOf(L.nextSlot(new Date().getHours()))] + " ⏰";
    const al = $("#alerts"); al.replaceChildren();
    info.dupes.forEach((g) => al.append(el("div", "alert", "⚠️ " + t("dup") + " " + g + ". " + t("dupAdv"))));
    if (info.drowsy.length) al.append(el("div", "alert", "😴 " + t("drowsy") + " " + info.drowsy.join(", ")));

    const cards = $("#cards"); cards.replaceChildren();
    S.meds.forEach((e) => {
      const m = e.drug, card = el("article", "med");
      let th;
      if (e.thumb) { th = el("img", "thumb"); th.src = e.thumb; th.alt = m.brand + " photo"; }
      else { th = el("div", "thumb", "💊"); th.setAttribute("aria-hidden", "true"); }
      th.style.setProperty("--h", m.hue);
      const body = el("div");
      body.append(el("h3", null, m.brand), el("p", "sub", m.generic));
      body.append(el("p", null, t("treats") + " " + m.treats[S.lang]));
      const badges = el("div", "badges");
      badges.append(el("span", "badge", m.food === "empty" ? t("empty") : t("after")));
      if (m.avoid.includes("grape")) badges.append(el("span", "badge warn", t("grape")));
      if (m.drowsy) badges.append(el("span", "badge warn", t("sleepy")));
      if (info.dupes.includes(m.generic)) badges.append(el("span", "badge warn", "⚠️ " + m.generic));
      const chips = el("div", "chips");
      SLOTS.forEach((k, i) => {
        const c = el("button", null, t("short")[i]);
        c.setAttribute("aria-pressed", m.slots.includes(k));
        c.addEventListener("click", () => {
          m.slots = m.slots.includes(k) ? m.slots.filter((x) => x !== k) : m.slots.concat(k);
          render();
        });
        chips.append(c);
      });
      const rm = el("button", null, t("remove"));
      rm.addEventListener("click", () => { S.meds = S.meds.filter((x) => x !== e); render(); });
      const say = m.brand + ". " + m.treats[S.lang] + ". " + foodText(m);
      chips.append(listenBtn(say), rm);
      body.append(badges, chips);
      card.append(th, body); cards.append(card);
    });

    const chart = $("#chart"); chart.replaceChildren();
    const sch = L.schedule(meds);
    SLOTS.forEach((k, i) => {
      const box = el("section", "slot " + k);
      box.append(el("h3", null, t(k)));
      if (!sch[k].length) box.append(el("p", "sub", t("none")));
      S.meds.filter((e) => e.drug.slots.includes(k)).forEach((e) => {
        const row = el("div", "dose"), lab = el("label"), cb = el("input");
        cb.type = "checkbox"; cb.checked = !!S.taken[e.id + k];
        cb.addEventListener("change", () => { S.taken[e.id + k] = cb.checked; banner(); save(); });
        lab.append(cb, el("span", null, e.drug.brand + " – " + foodText(e.drug)));
        row.append(lab, listenBtn(t("short")[i] + ". " + e.drug.brand + ". " + foodText(e.drug)));
        box.append(row);
      });
      chart.append(box);
    });
  }

  function addMeds(list, thumbs) {
    let added = 0;
    list.forEach((d) => {
      if (S.meds.some((e) => e.drug.id === d.id)) return;
      S.meds.push({ id: "m" + S.uid++, drug: Object.assign({}, d, { slots: d.slots.slice() }), thumb: thumbs && thumbs[d.id] });
      added++;
    });
    status(added ? S.meds.length + " " + t("found") : t("notfound"), !added);
    render();
    if (added) $("#results").scrollIntoView({ behavior: "smooth" });
  }

  // ---- Photo flow: quality check, OCR, crop ----
  function loadOCR() {
    return window.Tesseract ? Promise.resolve() : new Promise((ok, no) => {
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js";
      s.onload = ok; s.onerror = no; document.head.append(s);
    });
  }
  function loadImg(url) { return new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = url; }); }

  async function handleFile(file) {
    if (!file || !file.type.startsWith("image/")) return status(t("notfound"), true);
    const url = URL.createObjectURL(file);
    try {
      const img = await loadImg(url);
      const w = 160, h = Math.max(1, Math.round((img.height / img.width) * 160));
      const c = document.createElement("canvas"); c.width = w; c.height = h;
      const g = c.getContext("2d"); g.drawImage(img, 0, 0, w, h);
      const px = g.getImageData(0, 0, w, h).data, gray = new Uint8Array(w * h);
      for (let i = 0; i < gray.length; i++) gray[i] = 0.3 * px[i * 4] + 0.59 * px[i * 4 + 1] + 0.11 * px[i * 4 + 2];
      const q = L.assessQuality(gray, w, h);
      if (q.dark) return status(t("dark"), true);
      if (q.blurry) status(t("blur"), true); // warn but still try
      else status(t("reading"));
      await loadOCR();
      const r = await window.Tesseract.recognize(file, "eng");
      const found = L.findMedicines(r.data.text);
      const thumbs = {};
      found.forEach((d) => {
        const wd = (r.data.words || []).find((x) => x.text.toLowerCase().includes(d.matchedKey));
        if (!wd) return;
        const b = wd.bbox, pad = 30, cw = b.x1 - b.x0 + pad * 2, ch = b.y1 - b.y0 + pad * 2;
        const cc = document.createElement("canvas"); cc.width = cw; cc.height = ch;
        cc.getContext("2d").drawImage(img, b.x0 - pad, b.y0 - pad, cw, ch, 0, 0, cw, ch);
        thumbs[d.id] = cc.toDataURL("image/jpeg", 0.7);
      });
      addMeds(found, thumbs);
    } catch (err) { status(t("ocrfail"), true); }
    finally { URL.revokeObjectURL(url); }
  }

  // ---- Share ----
  function shareText() {
    const sch = L.schedule(S.meds.map((e) => e.drug));
    return "💊 " + t("chartH") + "\n" + SLOTS.map((k) => t(k) + ": " + (sch[k].map((m) => m.brand).join(", ") || "-")).join("\n");
  }

  // ---- Wiring ----
  $("#lang").addEventListener("change", (e) => { S.lang = +e.target.value; render(); });
  const setSize = (d) => { S.size = Math.max(-1, Math.min(2, S.size + d)); document.documentElement.dataset.size = S.size; save(); };
  $("#aplus").addEventListener("click", () => setSize(1));
  $("#aminus").addEventListener("click", () => setSize(-1));
  $("#camBtn").addEventListener("click", () => $("#cam").click());
  $("#fileBtn").addEventListener("click", () => $("#file").click());
  ["#cam", "#file"].forEach((id) => $(id).addEventListener("change", (e) => { handleFile(e.target.files[0]); e.target.value = ""; }));
  const drop = $("#drop");
  ["dragover", "dragenter"].forEach((n) => drop.addEventListener(n, (e) => { e.preventDefault(); drop.classList.add("over"); }));
  ["dragleave", "drop"].forEach((n) => drop.addEventListener(n, (e) => { e.preventDefault(); drop.classList.remove("over"); }));
  drop.addEventListener("drop", (e) => handleFile(e.dataTransfer.files[0]));
  $("#sample").addEventListener("click", () => addMeds(L.findMedicines("Amlong 5, Glycomet 500, Dolo 650, Crocin, Atorva 10, Pan 40, Okacet")));
  function addTyped() {
    const v = $("#addin").value.trim();
    if (!v) return;
    addMeds(L.findMedicines(v)); $("#addin").value = "";
  }
  $("#addbtn").addEventListener("click", addTyped);
  $("#addin").addEventListener("keydown", (e) => { if (e.key === "Enter") addTyped(); });
  $("#print").addEventListener("click", () => window.print());
  $("#wa").addEventListener("click", () => window.open("https://wa.me/?text=" + encodeURIComponent(shareText()), "_blank", "noopener"));
  $("#clear").addEventListener("click", () => { S.meds = []; S.taken = {}; status(""); render(); window.scrollTo({ top: 0, behavior: "smooth" }); });
  const dl = $("#names");
  L.DRUGS.forEach((d) => { const o = document.createElement("option"); o.value = d.brand; dl.append(o); });
  $("#hc").addEventListener("click", () => { S.contrast = !S.contrast; document.body.classList.toggle("hc", S.contrast); save(); });
  $("#readAll").addEventListener("click", () => {
    const sch = L.schedule(S.meds.map((e) => e.drug));
    speak(SLOTS.map((k, i) => t("short")[i] + ": " + (sch[k].map((m) => m.brand).join(", ") || t("none"))).join(". "));
  });
  // Reminders (page must stay open)
  const fired = {};
  function tick() {
    if (!S.rem) return;
    const n = new Date(), hm = ("0" + n.getHours()).slice(-2) + ":" + ("0" + n.getMinutes()).slice(-2);
    SLOTS.forEach((k, i) => {
      if (S.times[k] !== hm || fired[k] === today() + hm || !S.meds.some((e) => e.drug.slots.includes(k))) return;
      fired[k] = today() + hm;
      const msg = t("timeToTake").replace("{slot}", t("short")[i]);
      status("🔔 " + msg); speak(msg);
      if ("Notification" in window && Notification.permission === "granted") new Notification("MediMate", { body: msg });
    });
  }
  setInterval(tick, 20000);
  $("#remBtn").addEventListener("click", async () => {
    S.rem = !S.rem;
    if (S.rem && "Notification" in window && Notification.permission === "default") { try { await Notification.requestPermission(); } catch (e) { /* optional */ } }
    render();
  });
  SLOTS.forEach((k) => { const i = $("#t-" + k); i.addEventListener("change", () => { S.times[k] = i.value; save(); }); });
  load();
  $("#lang").value = S.lang; document.documentElement.dataset.size = S.size; document.body.classList.toggle("hc", S.contrast);
  SLOTS.forEach((k) => ($("#t-" + k).value = S.times[k]));
  render();
})();
