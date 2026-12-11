'use strict';
const MathTerms=(()=>{
 const units=[
  ['km','kilómetro','kilometer'],['hm','hectómetro','hectometer'],['dam','decámetro','decameter'],
  ['m','metro','meter'],['dm','decímetro','decimeter'],['cm','centímetro','centimeter'],['mm','milímetro','millimeter']
 ];
 const signs=[['<','menor que','less than'],['=','igual a','equal to'],['>','mayor que','greater than']];
 const operations=[['+','sumar: juntar','add: put together'],['−','restar: quitar','subtract: take away']];
 const fractions=[
  ['↑','Numerador: cuántos pedacitos contamos','Numerator: how many pieces we count'],
  ['↓','Denominador: en cuántos pedacitos iguales se divide un entero','Denominator: how many equal pieces make one whole']
 ];
 const comparisonUnits=units.filter(([s])=>['km','m','cm'].includes(s));
 const topics={
  2:[...units,['×','multiplicar','multiply'],['÷','dividir','divide']],
  3:[...signs,...comparisonUnits],
  4:[...comparisonUnits,['↔','Convertir: decir la misma distancia en otra unidad','Convert: describe the same distance in a different unit'],['+','En total: cuánto hay al juntar','Altogether: how much there is when you put it together'],['−','Lo que falta: cuánto queda por recorrer','How much is left: the distance still to go']],
  5:[...fractions,...signs],
  6:[...fractions,...operations,['🍕','Mismo denominador: el número de abajo es igual','Same denominator: the bottom number is the same']],
  7:[...fractions,['🧩','Distinto denominador: los números de abajo son diferentes','Different denominators: the bottom numbers differ'],['=','Fracciones equivalentes: se escriben distinto, pero valen lo mismo','Equivalent fractions: written differently, but worth the same'],['↓','Denominador común: un mismo número abajo para las dos fracciones','Common denominator: the same bottom number for both fractions'],['×','Múltiplo: número que aparece en la tabla de otro. Por ejemplo, 6 está en las tablas del 2 y del 3','Multiple: a number in another number’s times table. For example, 6 is in both the 2 and 3 times tables']]
 };
 const examples={
  2:[['','','8 hm = 800 m']],
  3:[
   ['¿Qué mide más: 2 metros o 175 centímetros?','Which is longer: 2 meters or 175 centimeters?','2 m  ?  175 cm'],
   ['Escribe los metros en centímetros.','Write the meters in centimeters.','2 m = 200 cm'],
   ['Ahora sí: compara los dos números. El signo > se lee «mayor que».','Now compare the numbers. The symbol > means “greater than.”','200 cm > 175 cm']
  ],
  4:[
   ['En bici recorres 2 km hasta el parque y 5 km más. ¿Cuánto recorriste en total?','You bike 2 km to the park and another 5 km. How far did you go altogether?','2 km + 5 km'],
   ['«En total» quiere decir que juntas los tramos. Las dos medidas ya están en kilómetros.','“Altogether” means put the stretches together. Both distances are already in kilometers.','2 + 5 = 7'],
   ['Escribe el número y la unidad.','Write the number and the unit.','7 km']
  ],
  5:[
   ['Mira dos pizzas iguales, cortadas en cuatro pedazos cada una.','Picture two equal pizzas, each cut into four slices.','2/4  ?  3/4'],
   ['El 4 de abajo dice que los pedazos son del mismo tamaño. Compara el 2 y el 3 de arriba.','The 4 on the bottom tells you the pieces are the same size. Compare the 2 and 3 on top.','2 < 3'],
   ['Dos pedazos son menos que tres.','Two pieces are fewer than three.','2/4 < 3/4']
  ],
  6:[
   ['Junta 2 pedacitos y 3 pedacitos. Todos son décimos.','Put 2 pieces together with 3 pieces. They are all tenths.','2/10 + 3/10'],
   ['Suma los números de arriba.','Add the top numbers.','2 + 3 = 5'],
   ['Deja el 10 abajo: los pedacitos no cambiaron de tamaño.','Keep the 10 on the bottom. The pieces are still the same size.','2/10 + 3/10 = 5/10']
  ],
  7:[
   ['Mira los números de abajo: 2 y 10 son distintos.','Look at the bottom numbers. 2 and 10 are different.','1/2 + 1/10'],
   ['Imagina una barra con 10 pedacitos. La mitad de la barra son 5 pedacitos.','Picture a bar with 10 pieces. Half the bar is 5 pieces.','1/2 = 5/10'],
   ['Ahora todos los pedacitos son décimos. Suma 5 y 1 arriba; deja el 10 abajo.','Now all the pieces are tenths. Add 5 and 1 on top and keep 10 on the bottom.','5/10 + 1/10 = 6/10']
  ]
 };
 // A different number for each pair; preserve the same direction as the question.
 const sampleValues={'cm-mm':4,'m-cm':5,'km-m':2,'hm-m':8,'m-dam':60,'m-dm':6,'dam-cm':1,'m-km':3000,'cm-m':25};
 function conversionExample(question,check,lang){
  const model=check===0?{value:1,from:'m',to:'cm'}:check===1?{value:3,from:'m',to:'cm'}:
   check===2?{value:1.5,from:'m',to:'cm'}:question;
  if(!model)return '';
  const {from,to}=model;
  let value=check>=0?model.value:(sampleValues[from+'-'+to]??2);
  if(value===question?.value)value*=2;
  const end=MathConversion.walk(value,from,to).at(-1);
  return end?MathConversion.n(value,lang)+' '+from+' = '+MathConversion.n(end.value,lang)+' '+to:'';
 }
 const quickPractice={
  3:['2 m > 175 cm','2 km < 2 500 m','450 cm > 4 m','2 km = 2 000 m'],
  4:['2 m = 200 cm','2 km = 2 000 m','300 cm = 3 m','2 km + 5 km = 7 km','4 km + 2 km = 6 km','9 km − 5 km = 4 km'],
  5:['2/4 < 3/4','3/6 < 5/6','4/8 = 4/8','7/9 > 2/9','1/7 < 3/7 < 5/7','2/4 < 4/4 < 5/4'],
  6:['2/9 + 4/9 = 6/9','1/8 + 3/8 = 4/8','4/24 + 5/24 = 9/24','2/10 + 3/10 = 5/10','7/12 − 2/12 = 5/12','6/14 − 2/14 = 4/14','8/9 − 2/9 = 6/9'],
  7:['1/2 + 1/6 = 3/6 + 1/6 = 4/6','5/6 − 1/2 = 5/6 − 3/6 = 2/6','1/2 + 1/10 = 5/10 + 1/10 = 6/10','1/6 + 1/4 = 2/12 + 3/12 = 5/12']
 };
 const quickChecks={
  3:['3 m = 300 cm','150 cm < 2 m','200 cm = 2 m'],
  4:['2 km + 5 km = 7 km','12 km − 5 km = 7 km','2 km + 300 m = 2 300 m'],
  5:['2/6 < 4/6','1/8 < 4/8 < 6/8','7/6 > 6/6'],
  6:['1/7 + 4/7 = 5/7','8/10 − 2/10 = 6/10','3/8 + 2/8 = 5/8'],
  7:['1/2 = 3/6','7/8 − 1/4 = 7/8 − 2/8 = 5/8','1/4 + 1/8 = 2/8 + 1/8 = 3/8']
 };
 const introQuick={3:quickPractice[3][0],4:quickPractice[4][3],5:quickPractice[5][0],6:quickPractice[6][3],7:quickPractice[7][2]};
 function quickExample(topic,index,check){
  return (check>=0?quickChecks[topic]?.[check]:quickPractice[topic]?.[index])||introQuick[topic]||'';
 }
 const findUnits=prompt=>{
  const tokens=new Set(prompt.match(/\b(?:km|hm|dam|dm|cm|mm|m)\b/g)||[]);
  return [...tokens].map(token=>units.find(([symbol])=>symbol===token));
 };
 return {topics,examples,findUnits,conversionExample,quickExample};
})();
