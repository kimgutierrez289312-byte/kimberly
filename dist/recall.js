'use strict';
window.Recall=(()=>{
 const key='angelique-recall-v1';
 const subjects=['english','math','spanish','science','social'];
 const read=()=>{try{const a=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(a)?a:[]}catch{return []}};
 const write=a=>{try{localStorage.setItem(key,JSON.stringify(a))}catch{}};
 const pair=v=>Array.isArray(v)?[String(v[0]||'').slice(0,440),String(v[1]||v[0]||'').slice(0,440)]:[String(v??'').slice(0,440),String(v??'').slice(0,440)];
 function note(subject,id,item){
  if(!subjects.includes(subject)||!item?.prompt)return;
  id=subject+':'+String(id).slice(0,80);
  const a=read(), prior=a.find(x=>x?.id===id);
  const opts=Array.isArray(item.options)?item.options.slice(0,6).map(pair):null;
  const type=opts?'choice':item.type==='fraction'?'fraction':'number';
  const answer=type==='fraction'&&Array.isArray(item.answer)?item.answer.slice(0,2).map(Number):Number(item.answer);
  if(type==='choice'&&(!Number.isInteger(answer)||answer<0||answer>=opts.length))return;
  if(type==='number'&&!Number.isFinite(answer)||type==='fraction'&&(!Array.isArray(answer)||answer.length!==2||!answer.every(Number.isFinite)||answer[1]===0))return;
  const stored={id,subject,prompt:pair(item.prompt),options:opts,icons:Array.isArray(item.icons)?item.icons.slice(0,6).map(i=>Number.isInteger(i)?i:null):null,type,answer,hint:pair(item.hint||''),why:pair(item.why||''),audio:/^word-\d{1,2}$/.test(item.audio||'')?item.audio:null,miss:Math.min(99,(prior?.miss||0)+1),when:prior?.when??Date.now()};
  write([...a.filter(x=>x?.id!==id),stored].slice(-80));
 }
 function items(){return read().filter(x=>x&&subjects.includes(x.subject)&&Array.isArray(x.prompt)).sort((a,b)=>b.miss-a.miss||a.when-b.when)}
 function done(id){write(read().filter(x=>x?.id!==id));}
 return {note,items,done};
})();
