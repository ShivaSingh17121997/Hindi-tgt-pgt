const fs=require("fs");const p="data/questions/hindi/ve-1.json";const a=JSON.parse(fs.readFileSync(p,"utf8"));const q=a.find(x=>x.id==="HIN-VE-0019");
q.options[1]="पव + इत्र";q.solution.optionNotes[1]="पव + इत्र से गुण सन्धि होकर 'पवेत्र' बनता, 'पवित्र' नहीं।";
q.solution.trap=(q.solution.trap?q.solution.trap+" ":"")+"संस्कृत व्युत्पत्ति में मूल धातु 'पू' है (पू → गुण पो → अव्), इसलिए 'पू + इत्र' विकल्प नहीं रखा गया।";
fs.writeFileSync(p,JSON.stringify(a,null,1)+"\n");console.log(q.options);
