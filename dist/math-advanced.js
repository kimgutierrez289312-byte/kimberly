'use strict';
const MathAdvanced=(()=>{
 const goals={
  3:['Pon las dos medidas en la misma unidad. Después compara.','Put both lengths in the same unit. Then compare.'],
  4:['Mira si te preguntan por el total o por lo que falta.','See whether the problem asks for the total or what is left.'],
  5:['Si las piezas son del mismo tamaño, cuenta cuántas hay.','If the pieces are the same size, count how many there are.'],
  6:['Suma o resta las piezas. El tamaño de cada pieza no cambia.','Add or subtract the pieces. The size of each piece stays the same.'],
  7:['Primero haz que las piezas tengan el mismo tamaño.','First make the pieces the same size.']
 };
 const tr=(x,lang)=>Array.isArray(x)?x[lang==='en'?1:0]:x;
 const plans=(i)=>window.advancedWalks?.[i]||[];
 function figure(x,paint){
  if(!x)return '';
  return '<div class="advanced-visual" aria-hidden="true">'+(Array.isArray(x)?paint(x):x)+'</div>';
 }
 function render(x,lang,paint){
  const formula=tr(x.formula,lang);
  return {key:'',text:tr(x.text,lang),visual:figure(x.art,paint)+(formula?'<div class="simple-measure simple-equation advanced-equation">'+formula+'</div>':'')};
 }
 function intro(i,lang,paint){
  const data=plans(i)[0]?.steps?.[0];
  return {key:'',text:tr(goals[i],lang),visual:figure(data?.art,paint)};
 }
 function variantFor(i,prompt){
  if(i===4){
   if(/(?:total|altogether|combined|en total)/i.test(prompt))return 1;
   if(/(?:metros|centímetros|meters|centimeters)/i.test(prompt)&&!/(?:falt|left|rest|menos)/i.test(prompt)&&plans(i).length>=3)return 2;
   return 0;
  }
  if(i===5)return /(?:orden|order|least|mayor a menor|menor a mayor)/i.test(prompt)?1:0;
  if(i===6||i===7)return /(?:−|-|menos|quit|subtract|spent|usó)/i.test(prompt)?1:0;
  return 0;
 }
 return {plans,intro,render,variantFor};
})();
