const fs=require("fs");const p="data/questions/hindi/bb-3.json";const b=JSON.parse(fs.readFileSync(p,"utf8"));
b.push({id:"HIN-BB-0089",subtopic:"viram-chinh",type:"viram",difficulty:1,
question:"विसर्ग जैसा दिखने वाला विरामचिह्न ':' क्या कहलाता है?",
options:["अर्द्ध विराम","उप विराम","पूर्ण विराम","अल्प विराम"],answer:1,
solution:{concept:"':' को उपविराम कहते हैं। इसका प्रयोग किसी शब्द या कथन के बाद उसका विवरण, सूची या उदाहरण देने से पहले होता है — जैसे 'काल के तीन भेद हैं: भूत, वर्तमान, भविष्यत्।'",
optionNotes:["अर्द्ध विराम का चिह्न ';' है।","सही: ':' उपविराम है।","पूर्ण विराम का चिह्न '।' है।","अल्प विराम का चिह्न ',' है।"],
trap:"';' (अर्द्ध विराम) और ':' (उपविराम) के चिह्न आपस में न मिलाएँ; ':' को विसर्ग (ः) से भी अलग पहचानें।"}});
b.sort((x,y)=>x.id.localeCompare(y.id));fs.writeFileSync(p,JSON.stringify(b,null,1)+"\n");
