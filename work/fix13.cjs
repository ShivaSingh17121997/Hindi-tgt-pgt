const fs=require("fs");
function edit(file,id,fn){const p="data/questions/hindi/"+file;const a=JSON.parse(fs.readFileSync(p,"utf8"));const q=a.find(x=>x.id===id);if(!q)throw id;fn(q);fs.writeFileSync(p,JSON.stringify(a,null,1)+"\n");console.log("edited",id,JSON.stringify(q.options));}
edit("ve-1.json","HIN-VE-0007",q=>{q.options[0]="दीर्घ सन्धि";q.solution.optionNotes[0]="दीर्घ में समान स्वर मिलकर दीर्घ होते हैं (अ+अ=आ); यहाँ औ+इ है।";});
edit("ve-2.json","HIN-VE-0039",q=>{q.options[0]="ड़ाई";q.solution.optionNotes[0]="'ड़' मूल शब्द 'चौड़ा' का अंश है, प्रत्यय का नहीं।";});
