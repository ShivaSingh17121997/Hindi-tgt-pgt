const fs=require("fs");
const ids=new Set(["HIN-GC-0013","HIN-GC-0027","HIN-GC-0028","HIN-GC-0036","HIN-GC-0043","HIN-GC-0058","HIN-GC-0067","HIN-GC-0068"]);
const M={A:"क",B:"ख",C:"ग",D:"घ"};
const fix=s=>typeof s!=="string"?s:s.replace(/सूची-II\b/g,"सूची-2").replace(/सूची-I\b/g,"सूची-1").replace(/\b([ABCD])(?=[-.]|\b)/g,(m,l)=>M[l]);
const walk=v=>Array.isArray(v)?v.map(walk):v&&typeof v==="object"?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,["id","subtopic","type"].includes(k)?x:walk(x)])):fix(v);
for(const f of ["gc-1","gc-2","gc-3"]){const p=`data/questions/hindi/${f}.json`;const a=JSON.parse(fs.readFileSync(p,"utf8")).map(q=>ids.has(q.id)?walk(q):q);fs.writeFileSync(p,JSON.stringify(a,null,1)+"\n");}
