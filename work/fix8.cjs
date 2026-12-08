const fs=require("fs");const p="data/questions/hindi/ra-4.json";const a=JSON.parse(fs.readFileSync(p,"utf8"));const q=a.find(x=>x.id==="HIN-RA-0096");
q.options[2]="व्यतिरेक";q.solution.optionNotes[2]="व्यतिरेक में उपमेय को उपमान से बढ़कर बताया जाता है; यहाँ कोई तुलना नहीं।";
q.solution.trap="कुछ पुस्तकें इस पंक्ति में विरोधाभास का आभास भी बताती हैं, इसलिए वह विकल्पों में नहीं रखा गया; कारण के बिना कार्य = विभावना।";
fs.writeFileSync(p,JSON.stringify(a,null,1)+"\n");console.log(q.options);
