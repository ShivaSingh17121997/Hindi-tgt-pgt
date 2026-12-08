const fs=require("fs");const p="data/questions/hindi/ke-2.json";const a=JSON.parse(fs.readFileSync(p,"utf8"));const q=a.find(x=>x.id==="HIN-KE-0064");if(!q)throw 0;
delete q.quote;q.question="प्रगतिशील लेखक संघ के प्रथम अधिवेशन (1936) के अध्यक्षीय भाषण में साहित्य को 'राजनीति के आगे मशाल दिखाती हुई चलने वाली सच्चाई' किसने कहा?";
fs.writeFileSync(p,JSON.stringify(a,null,1)+"\n");console.log(q.question,q.options,q.answer);
