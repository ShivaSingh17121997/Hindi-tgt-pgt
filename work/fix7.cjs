const fs=require("fs");const p="data/questions/hindi/gb-2.json";const a=JSON.parse(fs.readFileSync(p,"utf8"));const q=a.find(x=>x.id==="HIN-GB-0045");
q.options[0]="उपन्यास";q.solution.optionNotes[0]="यह उपन्यास नहीं है; शीर्षक की 'डायरी' केवल शैली है, विधा व्यंग्य है।";
fs.writeFileSync(p,JSON.stringify(a,null,1)+"\n");console.log(q.options);
