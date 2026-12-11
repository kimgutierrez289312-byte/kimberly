'use strict';
Object.assign(window.advancedWalks ||= {}, (() => {
 const tr=(es,en)=>[es,en];
 const expression=(text)=>'<span class="written-expression">'+text+'</span>';
 const frame=(es,en,art=null,formula=null)=>({text:tr(es,en),art,formula});
 function svg(w,h,body){
  return '<svg xmlns="http://www.w3.org/2000/svg" class="math-art" viewBox="0 0 '+w+' '+h+'" width="100%" style="max-height:175px" aria-hidden="true" focusable="false">'+body+'</svg>';
 }
 function ink(x,y,text,color='#39265a',size=20,anchor='middle'){
  return '<text x="'+x+'" y="'+y+'" fill="'+color+'" font-size="'+size+'" font-weight="750" text-anchor="'+anchor+'" font-family="system-ui,sans-serif">'+text+'</text>';
 }
 function tapes(first,second,firstWidth,secondWidth){
  return svg(380,116,'<rect x="24" y="12" width="'+firstWidth+'" height="26" rx="6" fill="#b995e1" stroke="#61418b" stroke-width="2"/>'+
   '<rect x="24" y="66" width="'+secondWidth+'" height="26" rx="6" fill="#98d1bd" stroke="#417e6d" stroke-width="2"/>'+
   '<path d="M24 7v91" stroke="#4f4162" stroke-width="2" stroke-dasharray="3 4"/>'+
   ink(26+firstWidth,32,first,'#39265a',19,'start')+ink(26+secondWidth,86,second,'#285c4b',19,'start'));
 }
 function trip(total,first,mode,secondLabel='?'){
  const left=40,right=330,divider=left+(right-left)*(first/total);
  const rightColor=mode==='complete'?'#9d77ca':mode==='sum'?'#e0a151':'#b89ccf';
  return svg(370,112,
   '<path d="M'+left+' 52H'+divider+'" stroke="#68ac97" stroke-width="13" stroke-linecap="round"/>'+
   '<path d="M'+divider+' 52H'+right+'" stroke="'+rightColor+'" stroke-width="13" stroke-linecap="round"'+(mode==='remain'?' stroke-dasharray="5 9"':'')+'/>'+
   [left,divider,right].map(x=>'<circle cx="'+x+'" cy="52" r="6" fill="#503770"/>').join('')+
   '<path d="M'+left+' 82v-6h'+(right-left)+'v6" stroke="#66547c" stroke-width="2.5" fill="none"/>'+
   ink((left+divider)/2,34,first+' km','#285c4b')+ink((right+divider)/2,34,secondLabel,'#593977')+
   ink((left+right)/2,105,(mode==='sum'?'?':total)+' km','#39265a',19));
 }
 function stack(top,bottom,op,{over='',result='',en}={}){
  const accessible=en||top+' '+(op==='−'?'−':'+')+' '+bottom;
  return '<div class="pencil-stack" aria-label="'+accessible+'" role="group">'+
   (over?'<span class="regroup">'+over+'</span>':'')+
   '<span>'+top+'</span><span><i>'+op+'</i>'+bottom+'</span>'+
   (result?'<strong>'+result+'</strong>':'')+'</div>';
 }
 const shortVsLong={
  name:tr('Dos cintas de distinto largo','Two ribbons of different lengths'),
  steps:[
   frame('Mira las unidades: una cinta está en metros y la otra en centímetros.','Look at the units: one ribbon is in meters and the other is in centimeters.',tapes('1 m','150 cm',156,234)),
   frame('Cambia 1 metro a centímetros.','Change 1 meter to centimeters.',null,expression('1 m = 100 cm')),
   frame('Ahora sí: las dos medidas están en centímetros.','Now both measurements are in centimeters.',tapes('100 cm','150 cm',156,234)),
   frame('100 es menor que 150, así que pon el signo “menor que”.','100 is less than 150, so use the less-than sign.',null,expression('100 cm &lt; 150 cm')),
   frame('Puedes volver a escribir la primera cinta como 1 metro.','You can write the first ribbon as 1 meter again.',null,expression('1 m &lt; 150 cm'))
  ]
 };
 const matching={
  name:tr('Dos cintas del mismo largo','Two ribbons of the same length'),
  steps:[
   frame('Compara una cinta de 3 metros con una de 300 centímetros.','Compare a 3-meter ribbon with a 300-centimeter ribbon.',tapes('3 m','300 cm',218,218)),
   frame('Tres grupos de 100 centímetros hacen 300 centímetros.','Three groups of 100 centimeters make 300 centimeters.',null,expression('3 × 100 cm = 300 cm')),
   frame('Las dos cintas llegan al mismo lugar.','The two ribbons end in the same place.',tapes('300 cm','300 cm',218,218)),
   frame('Si el largo es el mismo, usa el signo igual.','If the lengths match, use the equals sign.',null,expression('3 m = 300 cm'))
  ]
 };
 const remaining={
  name:tr('¿Cuánto falta?','How far is left?'),
  steps:[
   frame('La ruta en bici mide 32 km y ya recorriste 18 km.','The bike route is 32 km, and you have gone 18 km.',trip(32,18,'remain','? km')),
   frame('Para encontrar lo que falta, resta 18 de 32.','To find what is left, subtract 18 from 32.',null,stack('32','18','−')),
   frame('Como no puedes quitar 8 de 2, cambia una decena por 10 unidades.','You cannot take 8 from 2, so trade one ten for 10 ones.',null,
    tr(stack('<s>3</s><s>2</s>','18','−',{over:'2&nbsp; 12',en:'Tres decenas y dos unidades pasan a dos decenas y doce unidades'}),stack('<s>3</s><s>2</s>','18','−',{over:'2&nbsp; 12',en:'Three tens and two ones become two tens and twelve ones'}))),
   frame('Ahora quita 8 unidades de 12: quedan 4.','Now take 8 ones away from 12: 4 are left.',null,
    tr(stack('<s>3</s><s>2</s>','18','−',{over:'2&nbsp; 12',result:'4',en:'Doce menos ocho es cuatro; escribimos cuatro en unidades'}),stack('<s>3</s><s>2</s>','18','−',{over:'2&nbsp; 12',result:'4',en:'Twelve minus eight is four; write four in the ones column'}))),
   frame('Quita 1 decena de 2: queda 1 decena.','Take 1 ten away from 2 tens: 1 ten is left.',null,
    tr(stack('<s>3</s><s>2</s>','18','−',{over:'2&nbsp; 12',result:'14',en:'Queda una decena y cuatro unidades: catorce'}),stack('<s>3</s><s>2</s>','18','−',{over:'2&nbsp; 12',result:'14',en:'One ten and four ones remain: fourteen'}))),
   frame('Una decena y cuatro unidades son 14 kilómetros por recorrer.','One ten and four ones mean you have 14 kilometers left to go.',trip(32,18,'complete','14 km'))
  ]
 };
 const total={
  name:tr('¿Cuánto recorriste en total?','How far did you go in all?'),
  steps:[
   frame('Pedaleaste 24 km por la mañana y 17 km por la tarde.','You rode 24 km in the morning and 17 km in the afternoon.',trip(41,24,'sum','17 km')),
   frame('Si te piden el total, junta los dos tramos con una suma.','To find the total, add the two parts of the ride.',null,stack('24','17','+')),
   frame('Suma las unidades: 4 más 7 son 11.','Add the ones: 4 plus 7 equals 11.',null,expression('4 + 7 = 11')),
   frame('Escribe 1 en las unidades y lleva 1 a las decenas.','Write 1 in the ones place and carry 1 to the tens place.',null,
    tr(stack('24','17','+',{over:'1&nbsp;&nbsp;&nbsp;',result:'1',en:'Se escribe uno en unidades y se lleva una decena'}),stack('24','17','+',{over:'1&nbsp;&nbsp;&nbsp;',result:'1',en:'Write one in the ones column and carry one ten'}))),
   frame('Suma las decenas: 2 más 1 más la que llevaste son 4.','Add the tens: 2 plus 1 plus the carried ten makes 4.',null,expression('2 + 1 + 1 = 4')),
   frame('Cuatro decenas y una unidad: recorriste 41 kilómetros.','Four tens and one more make 41 kilometers.',null,expression('24 km + 17 km = 41 km'))
  ]
 };
 return {3:[shortVsLong,matching],4:[remaining,total]};
})());
