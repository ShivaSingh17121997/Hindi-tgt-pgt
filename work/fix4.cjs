const fs=require("fs");
function edit(file,id,fn){const p="data/questions/hindi/"+file;const a=JSON.parse(fs.readFileSync(p,"utf8"));const q=a.find(x=>x.id===id);fn(q);fs.writeFileSync(p,JSON.stringify(a,null,1)+"\n");console.log("edited",id,JSON.stringify(q.options),q.solution.optionNotes[0].slice(0,60));}
const fileOf=id=>fs.readdirSync("data/questions/hindi").find(f=>fs.readFileSync("data/questions/hindi/"+f,"utf8").includes('"'+id+'"'));
edit(fileOf("HIN-VB-0012"),"HIN-VB-0012",q=>{q.options[0]="सम्राग्ञी";q.solution.optionNotes[0]="सम्राग्ञी — 'ज्ञ' के स्थान पर 'ग्ञ' लिखना अशुद्ध है।";});
edit(fileOf("HIN-GA-0089"),"HIN-GA-0089",q=>{const i=q.options.indexOf("दादी माँ");q.options[i]="चीफ़ की दावत";q.solution.optionNotes[i]="'चीफ़ की दावत' भीष्म साहनी की कहानी है।";q.solution.trap=(q.solution.trap?q.solution.trap+" ":"")+"कुछ आलोचक शिवप्रसाद सिंह की 'दादी माँ' को नयी कहानी की पहली रचना मानते हैं; नामवर सिंह का नाम 'परिंदे' से जुड़ा है।";});
