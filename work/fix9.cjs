const fs=require("fs");const p="src/lib/gen-core.mjs";let s=fs.readFileSync(p,"utf8");
const a="    if (!i || q.disabled || q.dropped) continue;\n    metas.push(";
if(!s.includes(a))throw "anchor";
s=s.replace(a,"    if (!i || q.disabled || q.dropped) continue;\n    // a real previous-year question outside this exam's 2026 syllabus stays in its paper but never enters generated tests\n    if (q.pyq?.inSyllabus2026 && syllabus.examId && q.pyq.inSyllabus2026[syllabus.examId] === false) continue;\n    metas.push(");
fs.writeFileSync(p,s);console.log("ok");
