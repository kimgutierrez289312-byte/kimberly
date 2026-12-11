'use strict';
const MathDistanceMap=(()=>{
 const text=(lang,es,en)=>lang==='en'?en:es;
 function model(index,check,lang,stage){
  const x=(check?MathDistanceBoard.checks:MathDistanceBoard.practices)[index];
  if(!x)return null;
  const t=(a,b)=>text(lang,a,b),n=(value)=>MathConversion.n(value,lang);
  const out=MathDistanceBoard.lesson(index,check,lang),last=stage===2;
  const labels=x.labels?.map(label=>t(...label));
  const chips=(count,kind,label,scale)=>Array.from({length:count},(_,i)=>({kind,label:typeof label==='function'?label(i):label,scale}));
  const line=(label,chips)=>({label,chips});
  const total=t('Total','Total'), left=t('Falta','Left');
  let title,body,action,lines,math='';
  if(x.kind==='add'){
   title=stage===0?t('Mira los dos caminos','Look at the two paths'):stage===1?t('Ahora es un solo camino','Now it’s one path'):t('Cuenta el camino completo','Count the whole path');
   body=stage===0?t('Cada ficha es 1 km. «En total» pide juntar los dos caminos.','Each tile is 1 km. “Altogether” means put the two paths together.'):
    stage===1?t('Empieza a contar al principio del camino. No vuelvas a empezar cuando cambie el color.','Start at the beginning. Keep counting when the color changes.'):
    t('Cada número es una ficha. El último te dice cuántos kilómetros hay.','Each number is one tile. The last number tells you how many kilometers there are.');
   action=stage===0?t('Juntar los caminos','Join the paths'):t('Contar las fichas','Count the tiles');
   const a=chips(x.a,'first',i=>last?n(i+1):''),b=chips(x.b,'second',i=>last?n(x.a+i+1):'');
   lines=stage===0?[line(labels[0]+' · '+n(x.a)+' km',a),line(labels[1]+' · '+n(x.b)+' km',b)]:[line(t('Camino completo','Whole path'),a.concat(b))];
   if(last)math=n(x.a)+' + '+n(x.b)+' = '+n(out.result)+' km';
  }else if(x.kind==='subtract'){
   title=stage===0?t('Mira el camino completo','Look at the whole path'):stage===1?t('Mira lo que queda','Look at what’s left'):t('Cuenta solo lo que falta','Count only what’s left');
   body=stage===0?t('Cada ficha es 1 km. Las moradas son las que ya recorriste.','Each tile is 1 km. The purple ones are the kilometers you already traveled.'):
    stage===1?t('Deja las fichas grises fuera de la cuenta. Las verdes son las que te faltan.','Leave the gray tiles out. The green tiles are the ones you still have to go.'):
    t('El último número verde dice cuántos kilómetros te faltan.','The last green number tells you how many kilometers you still have to go.');
   action=stage===0?t('Apartar lo recorrido','Set aside what I walked'):t('Contar lo que falta','Count what’s left');
   lines=[line(stage===0?(labels[0]+' · '+n(x.a)+' km'):left,chips(x.b,stage===0?'first':'off',i=>stage===0?'':'×').concat(chips(out.result,'second',i=>last?n(i+1):'')))];
   if(last)math=n(x.a)+' − '+n(x.b)+' = '+n(out.result)+' km';
  }else if(x.kind==='mixed'){
   title=stage===0?t('Los caminos tienen unidades distintas','The paths have different units'):stage===1?t('Ya puedes juntarlos','Now you can join them'):t('Lee la cuenta del camino completo','Read the calculation for the whole path');
   body=stage===0?t('Primero cambia 1 km a metros. El camino no se hace más largo.','First rename 1 km in meters. The path does not get longer.'):
    stage===1?t('Ahora los dos tramos están en metros. Puedes juntarlos.','Now both parts are in meters. You can join them.'):
    t('Busca en las opciones la misma cuenta que ves en el mapa.','Find the option that shows this same calculation.');
   action=stage===0?t('Mostrar el kilómetro en metros','Show the kilometer in meters'):t('Juntar los caminos','Join the paths');
   const labels2=stage===0?'1 km':n(1000)+' m';
   const a=chips(1,'first',labels2,5),b=chips(1,'second',n(x.b)+' m',1);
   lines=last?[line(total,a.concat(b))]:[line(labels[0],a),line(labels[1],b)];
   if(last)math=n(1000)+' + '+n(x.b)+' = '+n(out.result)+' m';
  }else{
   const shrinking=x.from==='cm',base=x.from==='km'?1000:100;
   const count=shrinking?out.result:x.a;
   const before=shrinking?'100 cm':'1 '+x.from;
   const after=shrinking?'1 m':n(base)+' '+x.to;
   title=stage===0?t('Una distancia, dos formas de medir','One distance, two ways to measure'):stage===1?t('Mismo camino, nueva unidad','Same path, new unit'):t('Lee la medida nueva','Read the new measurement');
   body=stage===0?(shrinking?t('Cada ficha junta 100 centímetros. Mira cuántos grupos hay.','Each tile groups 100 centimeters. Look at how many groups there are.'):
    t('Las fichas son el camino. Vamos a cambiar lo que dice cada ficha, no el camino.','The tiles are your path. We’ll rename each tile without changing the path.')):
    stage===1?(shrinking?t('Cada grupo de 100 centímetros se llama 1 metro.','Each group of 100 centimeters is 1 meter.'):
    t('Cada ficha ahora dice cuántos '+out.unitName+' caben en ella.','Each tile now shows how many '+out.unitName+' fit inside it.')):
    t('Junta las fichas en la unidad que pide la pregunta.','Put the tiles together in the unit the question asks for.');
   action=stage===0?(shrinking?t('Cambiar los grupos a metros','Rename the groups in meters'):
    x.to==='cm'?t('Mostrar centímetros','Show centimeters'):t('Mostrar metros','Show meters')):t('Ver cuánto miden juntas','See how much they measure together');
   lines=[line(stage===0?n(x.a)+' '+x.from:t('La misma distancia','The same distance'),chips(count,stage===0?'first':'second',stage===0?before:after,2))];
   if(last)math=n(x.a)+' '+x.from+' = '+n(out.result)+' '+x.to;
  }
  return {title,body,action,lines,math,result:n(out.result),unit:out.endUnit,choice:out.choice};
 }
 return {model};
})();
