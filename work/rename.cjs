const fs = require("fs"), path = require("path");
const files = [];
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/\.(ts|tsx|mjs|css)$/.test(e.name)) files.push(p); } };
walk("src"); walk("tests"); files.push("scripts/build-sets.mjs", "scripts/verify.mjs", "scripts/calibrate.mjs");
let changed = 0;
for (const f of files) {
  let s = fs.readFileSync(f, "utf8"); const o = s;
  s = s.replace(/"sanskrit"/g, '"hindi"').replace(/\bsanskrit:/g, "hindi:").replace(/\.sanskrit\b/g, ".hindi")
       .replace(/SKT-/g, "HIN-").replace(/"SKT"/g, '"HIN"').replace(/\("SKT"\)/g, '("HIN")')
       .replace(/(["`])skt:/g, "$1hin:")
       .replace(/संस्कृत/g, "हिन्दी").replace(/Sanskrit/g, "Hindi");
  if (s !== o) { fs.writeFileSync(f, s); changed++; console.log("changed", f); }
}
console.log(changed);
