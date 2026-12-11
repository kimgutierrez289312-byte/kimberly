'use strict';
const MathSimple=(()=>{
 const pair=(es,en)=>[es,en];
 const pick=(x,lang)=>x[lang==='en'?1:0];
 const ribbonWords=[
  pair('Esta cinta mide un metro.','This ribbon is one meter long.'),
  pair('La misma cinta tiene diez decímetros.','The same ribbon is ten decimeters long.'),
  pair('La misma cinta tiene cien centímetros.','The same ribbon is one hundred centimeters long.')
 ];
 const demoWords=[
  pair('Tenemos dos metros. Vamos a medirlos en centímetros.','We have two meters. Let’s measure them in centimeters.'),
  pair('De metros a decímetros, multiplica dos por diez.','From meters to decimeters, multiply two by ten.'),
  pair('De decímetros a centímetros, multiplica veinte por diez.','From decimeters to centimeters, multiply twenty by ten.'),
  pair('Dos metros son doscientos centímetros.','Two meters equal two hundred centimeters.')
 ];
 const sample=[
  {name:pair('Metros a centímetros','Meters to centimeters'),value:2,from:'m',to:'cm'},
  {name:pair('Centímetros a metros','Centimeters to meters'),value:300,from:'cm',to:'m'},
  {name:pair('Kilómetros a metros','Kilometers to meters'),value:2,from:'km',to:'m'},
  {name:pair('Una cinta de menos de un metro','A ribbon shorter than a meter'),value:75,from:'cm',to:'m'},
  {name:pair('Centímetros a milímetros','Centimeters to millimeters'),value:5,from:'cm',to:'mm'},
  {name:pair('Hectómetros a metros (hm → m)','Hectometers to meters (hm → m)'),value:3,from:'hm',to:'m'}
 ];
 const units=['km','hm','dam','m','dm','cm','mm'];
 const unitNames=[pair('kilómetros','kilometers'),pair('hectómetros','hectometers'),pair('decámetros','decameters'),pair('metros','meters'),pair('decímetros','decimeters'),pair('centímetros','centimeters'),pair('milímetros','millimeters')];
 const unitName=(u,lang)=>pick(unitNames[units.indexOf(u)],lang);
 const num=(x,lang)=>MathConversion.n(x,lang);
 const item=(v,u,lang)=>num(v,lang)+' '+u;
 const term=(v,u,lang)=>num(v,lang)+' '+unitName(u,lang);
 function ribbon(index,lang){
  const count=[1,10,100][index];
  const measure=['1 m','10 dm','100 cm'][index];
  const ticks=index===0?'':Array.from({length:9},(_,i)=>'<b class="simple-ribbon-major" style="--at:'+((i+1)*10)+'%"></b>').join('');
  const little=index!==2?'':Array.from({length:99},(_,i)=>(i+1)%10===0?'':'<b class="simple-ribbon-minor" style="--at:'+(i+1)+'%"></b>').join('');
  return {key:'ribbon'+index,text:pick(ribbonWords[index],lang),visual:'<div class="simple-ribbon-wrap"><div class="simple-ribbon-art" aria-hidden="true">'+little+ticks+'</div><div class="simple-measure">'+measure+'</div><span class="sr">'+count+' '+(lang==='es'?'partes':'pieces')+'</span></div>'};
 }
 function measuredTape(a,b,from,to,lang){
  if(!['m','dm','cm','mm'].includes(from)||!['m','dm','cm','mm'].includes(to)||a>1200||b>1200)return '';
  const common=Math.max(Math.ceil(a)/(a||1),Math.ceil(b)/(b||1));
  const measure=(v,unit,cls)=>{
   const pieces=Math.min(240,Math.max(1,v*common)),group=pieces>=50?pieces/10:pieces;
   return '<p class="simple-demo-unit">'+item(v,unit,lang)+'</p><div class="'+cls+'" style="--fill:'+Math.min(100,100/common)+'%;--minor:'+(100/pieces)+'%;--major:'+(100/group)+'%"><span class="simple-demo-fill"></span><span class="simple-demo-ticks"></span><span class="simple-demo-ticks major"></span></div>';
  };
  return '<figure class="simple-demo-figure" aria-hidden="true">'+measure(a,from,'simple-demo-top')+measure(b,to,'simple-demo-bottom')+'<figcaption>'+(lang==='es'?'La cinta no cambia.':'The ribbon stays the same.')+'</figcaption></figure>';
 }
 function hmLesson(x,lang){
  const es=lang==='es', v=num(x.value,lang), tens=num(x.value*10,lang), meters=num(x.value*100,lang);
  const eq=(text)=>'<div class="simple-measure simple-equation">'+text+'</div>';
  const tiles=(u)=>'<div class="hm-ten" aria-hidden="true">'+Array.from({length:10},(_,i)=>'<span>'+(i===0?'1 '+u:'')+'</span>').join('')+'</div><details class="simple-other hm-count"><summary>'+(es?'Cuenta los 10 grupos':'Count the 10 groups')+'</summary><div class="hm-ten" data-count-track aria-hidden="true">'+Array.from({length:10},()=>'<span></span>').join('')+'</div><button type="button" class="outline" data-do="count-group">'+(es?'Cuenta uno más':'Count one more')+'</button> <span data-count-label role="status">0 / 10</span></details>';
  const hop=(a,b)=>'<div class="hm-hop" aria-hidden="true"><b>'+a+'</b><span>→</span><b>'+b+'</b></div>';
  return [
   {key:'',text:es?'hm significa hectómetro. Queremos saber cuántos metros son.':'hm stands for hectometer. We want to know how many meters.',visual:eq(v+' hm = ? m')},
   {key:'',text:es?'Un hectómetro tiene diez decámetros. Por eso multiplicamos por diez.':'One hectometer has ten decameters. That is why we multiply by ten.',visual:hop('hm','dam')+tiles('dam')+eq('1 hm = 10 dam')},
   {key:'',text:es?'Ahora multiplica '+v+' por diez. Todavía estamos en decámetros.':'Now multiply '+v+' by ten. We are still in decameters.',visual:hop('hm','dam')+eq(v+' × 10 = '+tens+' dam')},
   {key:'',text:es?'Un decámetro tiene diez metros. Multiplicamos por diez otra vez.':'One decameter has ten meters. We multiply by ten again.',visual:hop('dam','m')+tiles('m')+eq('1 dam = 10 m')},
   {key:'',text:es?'Multiplica '+tens+' por diez. Ahora sí, la respuesta está en metros.':'Multiply '+tens+' by ten. Now the answer is in meters.',visual:hop('dam','m')+eq(tens+' × 10 = '+meters+' m')},
   {key:'',text:es?'Ya llegamos: '+v+' hectómetros son '+meters+' metros.':'We made it: '+v+' hectometers equal '+meters+' meters.',visual:eq(v+' hm = '+meters+' m')}
  ];
 }
 function example(variant,similar,lang){
  const es=lang==='es', x=variant===sample.length&&similar?similar:sample[variant]||sample[0];
  if(x.from==='hm'&&x.to==='m')return hmLesson(x,lang);
  const route=MathConversion.walk(x.value,x.from,x.to);
  const core=x===sample[0];
  const start=route[0],end=route.at(-1);
  const text=(i,fallback)=>core?pick(demoWords[i],lang):fallback;
  const key=(i)=>core?'demo'+i:'';
  const equation=(txt)=>'<div class="simple-measure simple-equation">'+txt+'</div>';
  const single=(value,unit)=>'<span class="simple-quantity">'+item(value,unit,lang)+'</span>';
  const steps=[{key:key(0),text:text(0,es?'Tenemos '+term(start.value,start.unit,lang)+'. Busquemos '+unitName(end.unit,lang)+'.':'We have '+term(start.value,start.unit,lang)+'. Let’s find '+unitName(end.unit,lang)+'.'),visual:equation(single(start.value,start.unit)+' <span>=</span> <span class="simple-question">? '+end.unit+'</span>')}];
  for(let j=1;j<route.length;j++){
   const a=route[j-1],b=route[j],times=b.op==='×',say=es?(times?'multiplica por diez.':'divide entre diez.'):(times?'multiply by ten.':'divide by ten.');
   const spoken=es?'De '+unitName(a.unit,lang)+' a '+unitName(b.unit,lang)+', '+say:'From '+unitName(a.unit,lang)+' to '+unitName(b.unit,lang)+', '+say;
   const oneBig=times?'1 '+a.unit+' = 10 '+b.unit:'10 '+a.unit+' = 1 '+b.unit;
   const relation=core?'':'<p class="hm-relation">'+oneBig+'</p>';
   steps.push({key:key(j),text:text(j,spoken),visual:equation('<span class="simple-quantity">'+num(a.value,lang)+'</span> <span class="simple-operation">'+b.op+' 10</span> <span>=</span> '+single(b.value,b.unit,lang))+measuredTape(a.value,b.value,a.unit,b.unit,lang)+relation});
  }
  const spoken=es?term(start.value,start.unit,lang)+' equivalen a '+term(end.value,end.unit,lang)+'.':term(start.value,start.unit,lang)+' equals '+term(end.value,end.unit,lang)+'.';
  steps.push({key:key(route.length),text:text(route.length,spoken),visual:equation(single(start.value,start.unit)+' <span>=</span> '+single(end.value,end.unit))});
  return steps;
 }
 function similar(spec){
  if(!spec)return null;
  const {value,from,to}=spec;
  // Use the same units as the exercise but never the exercise's number.
  const different=value>=1000?value+1000:value>=100?value+100:value>10?value+5:value+1;
  return {name:pair('Uno parecido a tu pregunta','One like your question'),value:different,from,to};
 }
 return {sample,ribbon,example,similar};
})();
