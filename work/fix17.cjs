const fs=require("fs");
function edit(file,id,fn){const p="data/questions/hindi/"+file;const a=JSON.parse(fs.readFileSync(p,"utf8"));const q=a.find(x=>x.id===id);if(!q)throw id;fn(q);fs.writeFileSync(p,JSON.stringify(a,null,1)+"\n");console.log("edited",id,q.question,JSON.stringify(q.options),q.answer);}
edit("kd-1.json","HIN-KD-0030",q=>{q.options[0]="राम-नाम का";q.solution.optionNotes[0]="राम-नाम को कबीर ने अन्य पदों में 'रतन' आदि कहा है; 'चदरिया' उसका प्रतीक नहीं।";q.options[1]="प्रेम का";q.solution.optionNotes[1]="प्रेम के लिए कबीर 'ढाई आखर' जैसे प्रतीक लेते हैं; चदरिया पंचतत्त्वों से बुनी देह है।";});
edit("kd-3.json","HIN-KD-0092",q=>{const i=q.options.indexOf("शिवाजी");q.options[i]="बाजीराव";q.solution.optionNotes[i]="बाजीराव पेशवा का भूषण की पालकी वाली कथा से सम्बन्ध नहीं।";});
edit("kd-3.json","HIN-KD-0101",q=>{q.question="आचार्य रामचन्द्र शुक्ल के अनुसार कवि भूषण को 'भूषण' की उपाधि किसने प्रदान की?";});
