const fs=require("fs");
function edit(file,id,fn){const p="data/questions/hindi/"+file;const a=JSON.parse(fs.readFileSync(p,"utf8"));const q=a.find(x=>x.id===id);if(!q)throw id;fn(q);fs.writeFileSync(p,JSON.stringify(a,null,1)+"\n");console.log("edited",id,q.question,JSON.stringify(q.options));}
edit("rc-1.json","HIN-RC-0038",q=>{q.question="उपर्युक्त पंक्ति में एक ही उच्चारण-स्थान (दन्त) से बोले जाने वाले वर्णों (त, द, स, न) की आवृत्ति से अनुप्रास का कौन-सा भेद बनता है?";});
edit("rc-2.json","HIN-RC-0045",q=>{const i=q.options.indexOf("वीप्सा");q.options[i]="उपमा";q.solution.optionNotes[i]="उपमा में दो वस्तुओं की समानता बताई जाती है; यहाँ कोई तुलना नहीं।";q.solution.trap=(q.solution.trap?q.solution.trap+" ":"")+"भावावेग में शब्द-आवृत्ति हो तो कुछ पुस्तकें वीप्सा कहती हैं, इसलिए वह विकल्पों में नहीं रखा गया।";});
edit("rc-3.json","HIN-RC-0084",q=>{const i=q.options.indexOf("सामीप्य");q.options[i]="वैपरीत्य";q.solution.optionNotes[i]="वैपरीत्य (विरोध) सम्बन्ध में उलटा अर्थ लिया जाता है; यहाँ ऐसा नहीं है।";});
edit("rc-3.json","HIN-RC-0093",q=>{q.question="राजशेखर ने 'काव्यमीमांसा' में प्रतिभा के कौन-से दो भेद बताए हैं?";});
