'use strict';
const MathDistanceBoard=(()=>{
 const pair=(a,b)=>[a,b];
 const unit=(u)=>({km:pair('kilómetros','kilometers'),m:pair('metros','meters'),cm:pair('centímetros','centimeters')}[u]);
 const practices=[
  {kind:'convert',a:4,from:'m',to:'cm'},
  {kind:'convert',a:3,from:'km',to:'m'},
  {kind:'convert',a:500,from:'cm',to:'m'},
  {kind:'add',a:3,b:3,from:'km',labels:[pair('Mañana','Morning'),pair('Tarde','Afternoon')]},
  {kind:'add',a:7,b:2,from:'km',labels:[pair('Primer tramo','First stretch'),pair('Segundo tramo','Second stretch')]},
  {kind:'subtract',a:10,b:6,from:'km',labels:[pair('Ruta completa','Whole trip'),pair('Ya recorriste','Already traveled')]}
 ];
 const checks=[
  {kind:'add',a:4,b:5,from:'km',labels:[pair('Parque','Park'),pair('Barrio','Neighborhood')],choice:true},
  {kind:'subtract',a:15,b:7,from:'km',labels:[pair('Ruta completa','Whole trip'),pair('Ya recorriste','Already traveled')]},
  {kind:'mixed',a:1,b:200,from:'km',to:'m',labels:[pair('Primer tramo','First stretch'),pair('Segundo tramo','Second stretch')],choice:true}
 ];
 function lesson(index,isCheck,lang){
  const x=(isCheck?checks:practices)[index];if(!x)return null;
  const l=lang==='en'?1:0,t=(a,b)=>pair(a,b)[l],n=v=>v.toLocaleString(l?'en-US':'es-PA'),u=key=>unit(key)[l];
  const scaled=x.kind==='convert'||x.kind==='mixed', base=x.from==='km'?1000:100;
  const factor=x.from==='cm'?1/base:base;
  const endUnit=x.to||x.from;
  const result=x.kind==='convert'?x.a*factor:x.kind==='mixed'?x.a*factor+x.b:x.kind==='add'?x.a+x.b:x.a-x.b;
  const joining=x.kind==='add'||x.kind==='mixed', subtract=x.kind==='subtract';
  const label=t('La pista','The clue');
  const clue=x.kind==='convert'?t('Te piden '+u(x.to)+'. Es la misma distancia, escrita con otra unidad.','They ask for '+u(x.to)+'. It is the same distance in a different unit.'):
   joining?t('«En total» quiere decir juntar los dos tramos. Para juntar, sumamos.','“Altogether” means put both stretches together. To put them together, add.'):
   t('«¿Cuánto falta?» quiere decir quitar del total lo que ya recorriste. Para quitar, restamos.','“How much is left?” means take away what you already traveled. To take away, subtract.');
  const cards=x.kind==='convert'?[[t('Tienes','You have'),n(x.a)+' '+x.from],[t('Te piden','They ask for'),u(x.to)]]:
   [[x.labels[0][l],n(x.a)+' '+x.from],[x.labels[1][l],n(x.b)+' '+(x.kind==='mixed'?x.to:x.from)]];
  const frames=[{title:label,text:clue,cards}];
  if(scaled){
   const ref=x.from==='km'?'1 km = '+n(1000)+' m':'1 m = '+n(100)+' cm';
   frames.push({title:t('Pon las unidades iguales','Make the units match'),text:t('Mira cuántas unidades pequeñas caben en una grande.','See how many smaller units fit in one big unit.'),math:ref});
  }
  if(x.kind==='convert'){
   const divide=x.from==='cm';
   frames.push({
    title:t('Escribe la cuenta','Write the calculation'),
    text:divide?t('Cada 100 centímetros hacen 1 metro. Haz grupos de 100.','Every 100 centimeters make 1 meter. Make groups of 100.'):
     t('Por cada '+(x.from==='km'?'kilómetro':'metro')+', cuenta '+n(base)+' '+u(x.to)+'.','Count '+n(base)+' '+u(x.to)+' for each '+(x.from==='km'?'kilometer':'meter')+'.'),
    math:n(x.a)+' '+(divide?'÷':'×')+' '+n(base)+' = ___ '+x.to
   });
   frames.push({title:t('Haz los grupos','Count the groups'),
    text:divide?t('Cuenta los grupos completos de 100. Cada grupo es 1 metro.','Count the full groups of 100. Each group is 1 meter.'):
     t('Toca un grupo por cada '+(x.from==='km'?'kilómetro':'metro')+'.','Tap once for each '+(x.from==='km'?'kilometer':'meter')+'.'),
    count:divide?result:x.a, at:j=>j*(divide?1:base), countUnit:x.to, answer:true});
  }else if(x.kind==='mixed'){
   frames.push({title:t('Cambia solo el primer tramo','Change only the first stretch'),text:t('El segundo tramo ya está en metros. Ese no cambia.','The second stretch is already in meters. Leave it as it is.'),math:n(x.a)+' '+x.from+' = '+n(x.a*factor)+' '+x.to});
   frames.push({title:t('Ahora sí: suma','Now add'),text:t('Junta los dos tramos en metros. Busca esta cuenta en las opciones.','Put both stretches together in meters. Find this calculation in the choices.'),math:n(x.a*factor)+' + '+n(x.b)+' = ___ '+x.to,answer:true});
  }else{
   const sign=joining?'+':'−';
   frames.push({title:t('Escribe la cuenta','Write the calculation'),
    text:joining?t('Pon el primer tramo, el signo + y el segundo tramo.','Write the first stretch, the plus sign, and the second stretch.'):
     t('Empieza con la ruta completa. Después quita lo que ya recorriste.','Start with the whole trip. Then take away what you already traveled.'),
    math:n(x.a)+' '+sign+' '+n(x.b)+' = ___ '+x.from});
   frames.push({
    title:joining?t('Cuenta hacia delante','Count forward'):t('Cuenta hacia atrás','Count backward'),
    text:joining?t('Empieza en '+n(x.a)+'. Da '+n(x.b)+' saltitos, uno por cada kilómetro que agregas.','Start at '+n(x.a)+'. Take '+n(x.b)+' hops, one for each kilometer you add.'):
     t('Empieza en '+n(x.a)+'. Da '+n(x.b)+' saltitos hacia atrás.','Start at '+n(x.a)+'. Take '+n(x.b)+' hops back.'),
    count:x.b,at:j=>x.a+(subtract?-j:j),countUnit:x.from,answer:true
   });
  }
  const expression=x.kind==='mixed'?n(x.a*factor)+' m + '+n(x.b)+' m':x.kind==='convert'?n(x.a)+' '+x.from:n(x.a)+' '+x.from+(joining?' + ':' − ')+n(x.b)+' '+x.from;
  return {frames,result,endUnit,expression,choice:!!x.choice,unitName:u(endUnit)};
 }
 return {lesson,practices,checks};
})();
