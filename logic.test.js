const assert = require("assert");
const L = require("../src/logic.js");
let n = 0;
const test = (name, fn) => { fn(); n++; console.log("ok -", name); };

test("finds brands in noisy OCR text", () => {
  const ids = L.findMedicines("TAB. AMLONG-5 mg\nGlycomet 500 SR").map((d) => d.id);
  assert.deepStrictEqual(ids, ["amlong", "glycomet"]);
});
test("finds nothing in unrelated text", () => assert.strictEqual(L.findMedicines("hello world").length, 0));
test("handles empty / null input", () => { assert.strictEqual(L.findMedicines("").length, 0); assert.strictEqual(L.findMedicines(null).length, 0); });
test("flags duplicate ingredient (Dolo + Crocin)", () => {
  const a = L.analyze(L.findMedicines("Dolo 650 Crocin"));
  assert.deepStrictEqual(a.dupes, ["Paracetamol"]);
});
test("flags drowsy medicines", () => assert.deepStrictEqual(L.analyze(L.findMedicines("Okacet")).drowsy, ["Okacet"]));
test("builds morning/afternoon/night schedule", () => {
  const s = L.schedule(L.findMedicines("Pan 40 Atorva Ecosprin"));
  assert.deepStrictEqual([s.morning.length, s.afternoon.length, s.night.length], [1, 1, 1]);
});
test("nextSlot by hour", () => {
  assert.strictEqual(L.nextSlot(7), "morning"); assert.strictEqual(L.nextSlot(12), "afternoon");
  assert.strictEqual(L.nextSlot(17), "night"); assert.strictEqual(L.nextSlot(22), "morning");
});
test("quality: dark and blurry detected, sharp passes", () => {
  const w = 20, h = 20;
  assert.ok(L.assessQuality(new Uint8Array(w * h).fill(10), w, h).dark);
  assert.ok(L.assessQuality(new Uint8Array(w * h).fill(150), w, h).blurry);
  const sharp = new Uint8Array(w * h).map((_, i) => ((i % w) + Math.floor(i / w)) % 2 ? 250 : 120);
  const q = L.assessQuality(sharp, w, h); assert.ok(!q.dark && !q.blurry);
});
test("word-boundary matching avoids false positives", () => assert.strictEqual(L.findMedicines("company panel expand").length, 0));
test("new medicines are recognised", () => assert.deepStrictEqual(L.findMedicines("Thyronorm 50, Shelcal").map((d) => d.id), ["thyronorm", "shelcal"]));
console.log(n + " tests passed");
