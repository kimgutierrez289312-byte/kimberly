'use strict';
const MathConversion=(()=>{
 const names=['km','hm','dam','m','dm','cm','mm'];
 const esNames=['kilómetros','hectómetros','decámetros','metros','decímetros','centímetros','milímetros'];
 const enNames=['kilometers','hectometers','decameters','meters','decimeters','centimeters','millimeters'];
 const examples=[
  {name:['Metros a centímetros','Meters to centimeters'],value:2,from:'m',to:'cm',thing:['Una cinta de 2 m','A 2 m ribbon']},
  {name:['Centímetros a metros','Centimeters to meters'],value:300,from:'cm',to:'m',thing:['Una cinta de 300 cm','A 300 cm ribbon']},
  {name:['Kilómetros a metros','Kilometers to meters'],value:3,from:'km',to:'m',thing:['Un recorrido de 3 km','A 3 km walk']},
  {name:['Si mide menos de 1 m','If it is shorter than 1 m'],value:75,from:'cm',to:'m',thing:['Una cinta de 75 cm','A 75 cm ribbon']}
 ];
 const name=(u,locale)=>(locale==='en'?enNames:esNames)[names.indexOf(u)];
 const n=(x,locale)=>Number(x).toLocaleString(locale==='en'?'en-US':'es-PA',{useGrouping:false,maximumFractionDigits:10}).replace(locale==='es'?'.':/\u200b/g,locale==='es'?',':'');
 const number=(k)=>Number(String(k).replace(/\s/g,'').replace(',','.'));
 function walk(value,from,to){
  const a=names.indexOf(from),b=names.indexOf(to),dir=Math.sign(b-a);
  if(a<0||b<0||!Number.isFinite(value))return [];
  const r=[{unit:from,value}];
  for(let i=a+dir;dir&&i!==b+dir;i+=dir){
   const exponent=i-a;
   r.push({unit:names[i],value:Number((value*10**exponent).toPrecision(12)),op:dir===1?'×':'÷'});
  }
  return r;
 }
 function parse(pair){
  const m=pair.match(/([\d ,.]+)\s*(km|hm|dam|m|dm|cm|mm)\s*=\s*___\s*(km|hm|dam|m|dm|cm|mm)\b/);
  return m?{value:number(m[1]),from:m[2],to:m[3]}:null;
 }
 function ladder(from,to,at,locale){
  const a=names.indexOf(from),b=names.indexOf(to),dir=Math.sign(b-a);
  const trajectory=walk(1,from,to);
  const active=trajectory[Math.max(0,Math.min(at,trajectory.length-1))]?.unit||from;
  const legend=locale==='en'?'Metric ladder: bigger units on the left, smaller units on the right.':'Escalera métrica: unidades grandes a la izquierda, pequeñas a la derecha.';
  return '<figure class="conv-ladder"><figcaption>'+legend+'</figcaption><div class="conv-tiles">'+names.map((u,i)=>{
   const css=[u===from?'from':'',u===to?'to':'',u===active?'cursor':'',i>=Math.min(a,b)&&i<=Math.max(a,b)?'on-route':''].join(' ');
   return '<div class="'+css+'"'+(u===active?' aria-current="step"':'')+'><b>'+u+'</b></div>';
  }).join('')+'</div><div class="conv-scale"><span>'+ (locale==='en'?'← Bigger units · ÷ 10 each hop':'← Unidades grandes · ÷ 10 por salto')+'</span><span>'+ (locale==='en'?'Smaller units · × 10 each hop →':'Unidades pequeñas · × 10 por salto →')+'</span></div>'+
  (from!==to?'<p class="conv-track">'+trajectory.map((x,i)=>'<span class="'+(i<=at?'visited':'')+'">'+x.unit+'</span>').join('<span aria-hidden="true">→</span>')+' <small>('+(trajectory.length-1)+' '+(locale==='en'?(trajectory.length===2?'hop':'hops'):(trajectory.length===2?'salto':'saltos'))+(dir===1?', × 10':', ÷ 10')+')</small></p>':'')+'</figure>';
 }
 function ribbon(view,locale){
  const es=locale==='es',measure=view===0?'1 m':view===1?'10 dm':'100 cm';
  const tabs=es?['Metros (m)','Decímetros (dm)','Centímetros (cm)']:['Meters (m)','Decimeters (dm)','Centimeters (cm)'];
  const notes=es?['En metros, esta cinta se cuenta como 1 pieza grande.','Hay 10 decímetros en el mismo metro.','Cada decímetro tiene 10 centímetros. 10 grupos de 10: 100 cm.']:['In meters, this ribbon counts as 1 big piece.','There are 10 decimeters in that same meter.','Every decimeter has 10 centimeters. 10 groups of 10 make 100 cm.'];
  return '<section class="conv-ribbon"><h4>'+(es?'La misma cinta. Tres maneras de medirla.':'The same ribbon. Three ways to measure it.')+'</h4><div class="conv-ribbon-tabs" role="group" aria-label="'+(es?'Unidad de la cinta':'Ribbon unit')+'">'+tabs.map((x,i)=>'<button type="button" class="outline" data-do="ribbon-'+i+'" aria-pressed="'+(i===view)+'">'+x+'</button>').join('')+'</div><div class="conv-physical" aria-hidden="true">'+Array.from({length:view===0?1:10},(_,i)=>'<span>'+(view===2?'<i></i>'.repeat(10):'')+'</span>').join('')+'</div><p aria-live="polite"><strong>'+measure+'</strong> · '+notes[view]+'</p><p class="conv-equation">1 m = 10 dm = 100 cm</p></section>';
 }
 function plan(i,locale){
  const es=locale==='es',x=examples[i]||examples[0],path=walk(x.value,x.from,x.to);
  const label=(a,b)=>es?a:b, form=(x)=>'<span class="written-expression">'+x+'</span>';
  const dir=path[1].op=== '×';
  const goal=n(x.value,locale)+' '+x.from+' = ? '+x.to;
  const rows=[{label:label('Escribe lo que tienes y lo que buscas','Write what you have and what you need'),html:form(goal),spoken:label('Tenemos '+n(x.value,locale)+' '+name(x.from,locale)+'. Buscamos '+name(x.to,locale)+'.','We have '+n(x.value,locale)+' '+name(x.from,locale)+'. Find the number in '+name(x.to,locale)+'.')}];
  for(let j=1;j<path.length;j++){
   const prev=path[j-1], now=path[j], a=n(prev.value,locale),b=n(now.value,locale);
   const calc=a+' '+now.op+' 10 = '+b;
   const direction=dir?label('derecha','right'):label('izquierda','left');
   rows.push({label:label('Salto '+j+': '+prev.unit+' a '+now.unit,'Hop '+j+': '+prev.unit+' to '+now.unit),
    html:'<span class="conv-hop">'+a+' '+prev.unit+' <strong>'+now.op+' 10</strong> '+b+' '+now.unit+'</span>'+form(calc),
    spoken:label('Un salto a la '+direction+'. '+a+(dir?' por diez':' dividido entre diez')+' es '+b+' '+name(now.unit,locale)+'.','One hop '+direction+'. '+a+(dir?' times ten':' divided by ten')+' equals '+b+' '+name(now.unit,locale)+'.')});
  }
  const out=n(path.at(-1).value,locale),start=n(x.value,locale);
  const back=dir?'÷':'×', factor=10**(path.length-1);
  rows.push({label:label('Comprueba volviendo al inicio','Check by going backwards'),
   html:form(start+' '+x.from+' = '+out+' '+x.to)+form(out+' '+back+' '+factor+' = '+start)+(path.at(-1).value<1?'<small class="conv-smaller">'+label('Menos de 100 cm es menos de 1 m.','Less than 100 cm is less than 1 m.')+'</small>':''),
   spoken:label('La longitud no cambió. Haz la operación contraria y comprueba que vuelves a '+start+' '+name(x.from,locale)+'.','The length did not change. Use the opposite operation and check that you get back to '+start+' '+name(x.from,locale)+'.')});
  return {rows,path,title:x.thing[es?0:1],from:x.from,to:x.to};
 }
 return {examples,walk,parse,ladder,ribbon,plan,n};
})();
