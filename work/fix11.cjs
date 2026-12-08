const fs=require("fs");const p="work/e2e.mjs";const L=fs.readFileSync(p,"utf8").split("\n");
L[59]='ok(/आपके अंक 2 120 में से/.test(t2.replace(/\s+/g, " ")), "short mock score shows 2 / 120 (+3 −1)");';
L[55]=L[55].replace(/ok\(.*?, "PYQ/, 'ok(/आपके अंक 4 488 में से/.test(t1.replace(/\s+/g, " ")), "PYQ');
fs.writeFileSync(p,L.join("\n"));console.log(L[55]);console.log(L[59]);
