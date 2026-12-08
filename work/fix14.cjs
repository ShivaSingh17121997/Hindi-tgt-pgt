const fs=require("fs");
function edit(file,id,fn){const p="data/questions/hindi/"+file;const a=JSON.parse(fs.readFileSync(p,"utf8"));const q=a.find(x=>x.id===id);if(!q)throw id;fn(q);fs.writeFileSync(p,JSON.stringify(a,null,1)+"\n");console.log("edited",id,q.question,JSON.stringify(q.options));}
edit("sc-2.json","HIN-SC-0042",q=>{q.options[0]="विसर्ग का लोप";q.solution.optionNotes[0]="विसर्ग का लोप नहीं होता; विसर्ग पहले स् बनकर श्चुत्व से श् होता है — निश्चलः।";});
edit("sc-2.json","HIN-SC-0051",q=>{q.question="'मुखं चन्द्रः इव' — इस विग्रह से बने 'मुखचन्द्रः' में कौन-सा समास है?";q.solution.concept="'मुखं चन्द्रः इव' (मुख चन्द्रमा के समान) — उपमेय (मुख) और उपमान (चन्द्र) का समास, उपमित कर्मधारय ('उपमितं व्याघ्रादिभिः सामान्याप्रयोगे')।";});
