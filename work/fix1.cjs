const fs = require("fs");
const ed = (f, pairs) => { let s = fs.readFileSync(f, "utf8"); for (const [a, b] of pairs) { if (!s.includes(a)) throw new Error(f + " missing: " + a.slice(0, 60)); s = s.split(a).join(b); } fs.writeFileSync(f, s); };
ed("src/lib/types.ts", [
  ['posts: 1289, advt: "07/2026", code: "02"', 'posts: 2791, advt: "07/2026", code: "01"'],
  ['posts: 264, advt: "06/2026", code: "05"', 'posts: 374, advt: "06/2026", code: "04"'],
]);
// SolutionCard: Hindi type labels
let s = fs.readFileSync("src/components/SolutionCard.tsx", "utf8");
const a = s.indexOf("export const TYPE_LABEL"), b = s.indexOf("};", a) + 2;
s = s.slice(0, a) + `export const TYPE_LABEL: Record<string, string> = {
  "kavi-rachna": "कवि-कृति",
  "pankti-kavi": "पंक्ति-कवि",
  "sukti-lekhak": "उक्ति-लेखक",
  "kaal-pravritti": "काल-प्रवृत्ति",
  naamkaran: "नामकरण",
  patra: "पात्र",
  vidha: "विधा",
  patrika: "पत्र-पत्रिका",
  itihaskar: "इतिहासकार",
  puraskar: "पुरस्कार",
  upnaam: "उपनाम",
  ras: "रस",
  chhand: "छन्द",
  alankar: "अलंकार",
  "kavya-guna": "काव्यगुण",
  "kavya-dosh": "काव्यदोष",
  shabdshakti: "शब्दशक्ति",
  "kavya-lakshan": "काव्य-लक्षण",
  boli: "बोली",
  "shabd-srot": "शब्द-स्रोत",
  dhvani: "ध्वनि",
  lipi: "लिपि",
  ling: "लिंग",
  vachan: "वचन",
  karak: "कारक",
  sandhi: "सन्धि",
  samas: "समास",
  vartani: "वर्तनी",
  "vakya-shuddhi": "वाक्य-शुद्धि",
  paryayvachi: "पर्यायवाची",
  vilom: "विलोम",
  shruti: "श्रुतिसमभिन्नार्थक",
  "ek-shabd": "एक शब्द",
  anekarthi: "अनेकार्थी",
  muhavara: "मुहावरा",
  lokokti: "लोकोक्ति",
  viram: "विरामचिह्न",
  kaal: "काल",
  "sangya-sarvanam": "संज्ञा-सर्वनाम",
  "kriya-visheshan": "क्रिया-विशेषण",
  "upsarg-pratyay": "उपसर्ग-प्रत्यय",
  "skt-sandhi": "संस्कृत सन्धि",
  "skt-samas": "संस्कृत समास",
  "skt-karak": "संस्कृत कारक",
  "skt-shabdrup": "शब्दरूप",
  "skt-dhaturup": "धातुरूप",
  "skt-pratyay": "संस्कृत प्रत्यय",
  "skt-anuvad": "अनुवाद",
  "skt-kavi": "संस्कृत कवि",
  concept: "अवधारणा",
  factual: "तथ्य",
  statement: "कथन-आधारित",
  "assertion-reason": "कथन-कारण",
  match: "सुमेलन",
  chronology: "कालक्रम",
  application: "अनुप्रयोग",
  exception: "अपवाद",
  numerical: "गणना",
};` + s.slice(b);
fs.writeFileSync("src/components/SolutionCard.tsx", s);
ed("src/lib/site.ts", [["/up-tgt-sanskrit-previous-year-paper-2021", "/up-tgt-hindi-previous-year-paper-2021"]]);
ed("src/app/sitemap.ts", [['    page("/drills/rupa", 0.6, "monthly"),\n', ""], ["      page(`/${e}/texts`, 0.8),\n", ""]]);
ed("src/components/Nav.tsx", [['  { href: `/${e}/texts`, label: "ग्रन्थवार" },\n', ""], ['  { href: "/drills/rupa", label: "रूप अभ्यास" },\n', ""], [">सं</span>", ">हि</span>"]]);
ed("src/lib/gen-core.mjs", [
  ["  // multi = statement / assertion-reason / match / chronology: the real 2021 TGT हिन्दी paper had none, so they are capped low.\n",
   "  // multi = statement / assertion-reason / match / chronology: common in the real 2021 TGT Hindi paper (see data/calibration), so caps are generous.\n"],
]);
s = fs.readFileSync("src/lib/gen-core.mjs", "utf8");
s = s.replace(/caps: \{ hindi: \{ multi: 0\.03, hard: 0\.05 \} \}/g, "caps: { hindi: { multi: 0.35, hard: 0.2 } }").replace(/excludeAdvanced: true, /g, "");
s = s.replace(/export function isAdvanced\(q\) \{[\s\S]*?\n\}/, `export function isAdvanced(q) {
  // Hindi: multi-part formats are normal in the real paper, so no AI question is "advanced". Kept for the shared UI.
  void q;
  return false;
}`);
s = s.replace(/\/\*\*\n \* "Advanced" = styled differently[\s\S]*?\*\/\n/, "/** \"Advanced\" = styled unlike the real paper (Sanskrit app idea). Unused for Hindi. */\n");
fs.writeFileSync("src/lib/gen-core.mjs", s);
console.log("ok");
