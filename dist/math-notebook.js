'use strict';
const MathNotebook=(()=>{
 const p=(es,en)=>[es,en];
 // All numbers and operations render as HTML or MathML, not images.
 const f=(a,b)=>'<mfrac><mrow>'+expr(a)+'</mrow><mrow>'+expr(b)+'</mrow></mfrac>';
 const expr=x=>typeof x==='number'?'<mn>'+x+'</mn>':Array.isArray(x)?x.map(e=>typeof e==='string'&&e.startsWith('<m')?e:expr(e)).join(''):'<mo>'+({'<':'&lt;','>':'&gt;'}[x]||x)+'</mo>';
 const maths=(...x)=>'<math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><mrow>'+expr(x)+'</mrow></math>';
 const row=(label,es,en=es,spoken)=>({label,html:p(es,en),spoken});
 const equation=(label,html,spoken)=>row(label,html,html,spoken);
 const wrap=x=>'<span class="written-expression">'+x+'</span>';
 // Right-aligned operation as it would be written on lined paper.
 const stack=(top,sign,bottom,answer,regroup)=>'<span class="pencil-stack">'+(regroup?'<span class="regroup" aria-hidden="true">'+regroup+'</span>':'')+'<span>'+top+'</span><span><i>'+sign+'</i><span>'+bottom+'</span></span>'+(answer!==undefined?'<strong>'+answer+'</strong>':'')+'</span>';
 const route=(tiles,ops)=>'<span class="written-route">'+tiles.map((x,i)=>'<b>'+x+'</b>'+(i<ops.length?'<span class="written-arrow"><small>'+ops[i]+'</small><span aria-hidden="true">→</span></span>':'')).join('')+'</span>';
 const lessons=[
 {title:p('De kilogramos a gramos','Kilograms to grams'),rows:[
  row(p('Escribe la equivalencia','Write the conversion rule'),wrap('1 kg = 1&nbsp;000 g'),wrap('1 kg = 1,000 g'),p('Un kilogramo equivale a mil gramos. Queremos saber cuántos gramos hay en dos kilogramos.','One kilogram equals one thousand grams. We want to know how many grams are in two kilograms.')),
  row(p('Multiplica los 2 kilos por 1 000','Multiply the 2 kilograms by 1,000'),wrap('2 × 1&nbsp;000 g')+stack('1&nbsp;000','×','2'),wrap('2 × 1,000 g')+stack('1,000','×','2'),p('Escribe mil arriba y dos abajo, a la derecha. Multiplica dos por mil.','Write one thousand on top and two below, lined up on the right. Multiply two by one thousand.')),
  row(p('Escribe el resultado en gramos','Write the answer in grams'),stack('1&nbsp;000','×','2','2&nbsp;000')+wrap('2 kg = 2&nbsp;000 g'),stack('1,000','×','2','2,000')+wrap('2 kg = 2,000 g'),p('Dos por mil son dos mil. Dos kilogramos equivalen a dos mil gramos.','Two times one thousand is two thousand. Two kilograms equals two thousand grams.'))
 ],alt:{title:p('De gramos a kilogramos','Grams to kilograms'),rows:[
  row(p('Usa la equivalencia al revés','Use the conversion rule in reverse'),wrap('1&nbsp;000 g = 1 kg'),wrap('1,000 g = 1 kg'),p('Cada grupo de mil gramos forma un kilogramo.','Every group of one thousand grams makes one kilogram.')),
  row(p('Divide por 1 000','Divide by 1,000'),wrap('4&nbsp;000 ÷ 1&nbsp;000'),wrap('4,000 ÷ 1,000'),p('Para pasar cuatro mil gramos a kilogramos, divide cuatro mil entre mil.','To convert four thousand grams to kilograms, divide four thousand by one thousand.')),
  row(p('Cuenta los grupos y escribe kg','Count the groups and write kg'),wrap('4&nbsp;000 ÷ 1&nbsp;000 = 4')+wrap('4&nbsp;000 g = 4 kg'),wrap('4,000 ÷ 1,000 = 4')+wrap('4,000 g = 4 kg'),p('En cuatro mil gramos hay cuatro grupos de mil. Cuatro mil gramos equivalen a cuatro kilogramos.','There are four groups of one thousand in four thousand grams. Four thousand grams equals four kilograms.'))
 ]}},
 {title:p('Mide un lápiz con la regla','Measure a pencil with a ruler'),rows:[
  equation(p('Anota dónde empieza el lápiz','Write where the pencil starts'),wrap('0 cm'),p('El lápiz empieza en la marca de cero centímetros.','The pencil starts at the zero centimeter mark.')),
  equation(p('Anota dónde termina la punta','Write where the tip ends'),wrap('8 cm'),p('La punta termina en la marca de ocho centímetros.','The tip ends at the eight centimeter mark.')),
  equation(p('Resta el inicio al final','Subtract the start from the end'),wrap('8 − 0 = 8')+wrap('8 cm'),p('Ocho menos cero son ocho. El lápiz mide ocho centímetros.','Eight minus zero equals eight. The pencil is eight centimeters long.'))
 ]},
 {title:p('De metros a centímetros','Meters to centimeters'),rows:[
  equation(p('Escribe la medida y la unidad que buscas','Write what you have and what you need'),wrap('4 m = ? cm'),p('Queremos convertir cuatro metros a centímetros.','We want to convert four meters to centimeters.')),
  equation(p('Haz el primer salto: de m a dm','Take the first step: m to dm'),route(['4 m','40 dm'],['× 10'])+wrap('4 × 10 = 40'),p('De metros a decímetros hay un salto hacia la derecha. Cuatro por diez son cuarenta decímetros.','Meters to decimeters is one step to the right. Four times ten is forty decimeters.')),
  equation(p('Haz el segundo salto: de dm a cm','Take the second step: dm to cm'),route(['40 dm','400 cm'],['× 10'])+wrap('40 × 10 = 400')+wrap('4 m = 400 cm'),p('Multiplica cuarenta por diez otra vez. Tienes cuatrocientos centímetros. Cuatro metros equivalen a cuatrocientos centímetros.','Multiply forty by ten again. You get four hundred centimeters. Four meters equals four hundred centimeters.'))
 ],alt:{title:p('De centímetros a metros','Centimeters to meters'),rows:[
  equation(p('Escribe la medida y la unidad que buscas','Write what you have and what you need'),wrap('500 cm = ? m'),p('Queremos pasar quinientos centímetros a metros.','We want to convert five hundred centimeters to meters.')),
  equation(p('Primer salto a la izquierda: de cm a dm','First step to the left: cm to dm'),route(['500 cm','50 dm'],['÷ 10'])+wrap('500 ÷ 10 = 50'),p('Quinientos dividido entre diez son cincuenta decímetros.','Five hundred divided by ten equals fifty decimeters.')),
  equation(p('Segundo salto: de dm a m','Second step: dm to m'),route(['50 dm','5 m'],['÷ 10'])+wrap('50 ÷ 10 = 5')+wrap('500 cm = 5 m'),p('Cincuenta dividido entre diez son cinco metros.','Fifty divided by ten equals five meters.'))
 ]}},
 {title:p('Compara 1 m con 150 cm','Compare 1 m with 150 cm'),rows:[
  equation(p('Escribe las dos medidas','Write both measurements'),wrap('1 m')+'<span class="written-gap">?</span>'+wrap('150 cm'),p('Tenemos un metro y ciento cincuenta centímetros. Primero deben estar en la misma unidad.','We have one meter and one hundred fifty centimeters. First we need the same unit.')),
  equation(p('Cambia 1 metro a centímetros','Convert 1 meter to centimeters'),wrap('1 × 100 = 100')+wrap('1 m = 100 cm'),p('Un metro tiene cien centímetros. Uno por cien son cien centímetros.','A meter has one hundred centimeters. One times one hundred is one hundred centimeters.')),
  equation(p('Compara los números y vuelve a las medidas','Compare the numbers, then fill in the original comparison'),wrap('100 cm < 150 cm')+wrap('1 m < 150 cm'),p('Cien es menor que ciento cincuenta. Por eso un metro es menor que ciento cincuenta centímetros.','One hundred is less than one hundred fifty. So one meter is less than one hundred fifty centimeters.'))
 ]},
 {title:p('¿Cuántos kilómetros faltan?','How many kilometers are left?'),rows:[
  equation(p('Anota el total y lo recorrido','Write the total and the distance traveled'),wrap('10 km')+wrap('6 km'),p('La ruta completa mide diez kilómetros. Ya recorriste seis.','The whole route is ten kilometers. You have traveled six.')),
  equation(p('Alinea las unidades y escribe el signo menos','Line up the ones and write the minus sign'),stack('10','−','6'),p('Escribe diez arriba y seis abajo, alineados a la derecha. Pon el signo menos y traza una raya.','Write ten on top and six below, aligned on the right. Add a minus sign and draw a line.')),
  equation(p('Cambia 1 decena por 10 unidades. Luego resta','Trade 1 ten for 10 ones. Then subtract'),stack('<s>1</s><s>0</s>','−','6','4','<span>0</span><span>10</span>')+wrap('10 km − 6 km = 4 km'),p('Cambia la decena por diez unidades: quedan cero decenas. Ahora resta diez menos seis. Faltan cuatro kilómetros.','Trade the ten for ten ones. No tens are left. Now subtract six from ten. Four kilometers are left.'))
 ],alt:{title:p('¿Cuántos kilómetros son en total?','How many kilometers altogether?'),rows:[
  equation(p('Anota cada tramo','Write down each stretch'),wrap('3 km')+wrap('2 km'),p('Un tramo mide tres kilómetros y el otro mide dos kilómetros.','One stretch is three kilometers, and the other is two kilometers.')),
  equation(p('Alinea los números y escribe el signo más','Line up the numbers and write the plus sign'),stack('3','+','2'),p('Escribe tres arriba y dos abajo, con un signo más.','Write three on top and two below, with a plus sign.')),
  equation(p('Suma los tramos','Add both stretches'),stack('3','+','2','5')+wrap('3 km + 2 km = 5 km'),p('Tres más dos son cinco kilómetros.','Three plus two is five kilometers.'))
 ]}},
 {title:p('Ordena fracciones de menor a mayor','Order fractions from least to greatest'),rows:[
  equation(p('Mira el número que está abajo','Look at the bottom number'),maths(f(4,5),' ',f(2,5),' ',f(9,5)),p('Cuatro quintos, dos quintos y nueve quintos tienen el mismo denominador: cinco.','Four fifths, two fifths, and nine fifths all have the same denominator: five.')),
  equation(p('Ordena solo los números de arriba','Order just the top numbers'),maths(2,'<',4,'<',9),p('Dos es menor que cuatro, y cuatro es menor que nueve.','Two is less than four, and four is less than nine.')),
  equation(p('Copia las fracciones en ese orden','Copy the fractions in that order'),maths(f(2,5),'<',f(4,5),'<',f(9,5)),p('Escribe dos quintos, cuatro quintos y nueve quintos. El cinco no cambia.','Write two fifths, four fifths, then nine fifths. The five stays the same.'))
 ]},
 {title:p('Resta con el mismo denominador','Subtract with the same denominator'),rows:[
  equation(p('Escribe las fracciones tal como están','Write the fractions as given'),maths(f(6,8),'−',f(3,8)),p('Tenemos seis octavos y quitamos tres octavos. Las dos fracciones tienen ocho abajo.','We have six eighths and take away three eighths. Both fractions have eight on the bottom.')),
  equation(p('Resta arriba y conserva el 8 abajo','Subtract on top and keep 8 on the bottom'),maths(f(6,8),'−',f(3,8),'=',f([6,'−',3],8)),p('Arriba escribe seis menos tres. Abajo, deja el ocho.','On top, write six minus three. Keep eight on the bottom.')),
  equation(p('Resuelve la resta de arriba','Work out the subtraction on top'),maths(f([6,'−',3],8),'=',f(3,8)),p('Seis menos tres son tres. La respuesta es tres octavos.','Six minus three is three. The answer is three eighths.'))
 ],alt:{title:p('Suma con el mismo denominador','Add with the same denominator'),rows:[
  equation(p('Escribe las dos fracciones','Write both fractions'),maths(f(2,8),'+',f(1,8)),p('Dos octavos más un octavo. Las partes son del mismo tamaño.','Two eighths plus one eighth. The pieces are the same size.')),
  equation(p('Suma arriba y conserva el 8 abajo','Add on top and keep 8 on the bottom'),maths(f(2,8),'+',f(1,8),'=',f([2,'+',1],8)),p('Arriba escribe dos más uno. El ocho de abajo no cambia.','On top, write two plus one. The eight on the bottom stays the same.')),
  equation(p('Resuelve la suma de arriba','Work out the addition on top'),maths(f([2,'+',1],8),'=',f(3,8)),p('Dos más uno son tres. La respuesta es tres octavos.','Two plus one equals three. The answer is three eighths.'))
 ]}},
 {title:p('Suma con distinto denominador','Add with different denominators'),rows:[
  equation(p('Busca un número que sirva para 2 y para 4','Find a bottom number that works for 2 and 4'),maths(f(1,2),'+',f(1,4))+wrap('2 × 2 = 4'),p('Para sumar un medio y un cuarto, podemos usar cuatro abajo. Dos por dos son cuatro.','To add one half and one fourth, we can use four on the bottom. Two times two is four.')),
  equation(p('Multiplica arriba y abajo por 2 para cambiar el medio','Multiply top and bottom by 2 to rename the half'),maths(f(1,2),'=',f([1,'×',2],[2,'×',2]),'=',f(2,4)),p('Multiplica uno por dos en el numerador y dos por dos en el denominador. Un medio es igual a dos cuartos.','Multiply one by two on top and two by two on the bottom. One half equals two fourths.')),
  equation(p('Los denominadores ya son iguales: suma arriba','The denominators match now: add on top'),maths(f(2,4),'+',f(1,4),'=',f([2,'+',1],4),'=',f(3,4)),p('Dos cuartos más un cuarto. Escribe dos más uno arriba y deja cuatro abajo. Sale tres cuartos.','Two fourths plus one fourth. Write two plus one on top and keep four on the bottom. The answer is three fourths.'))
 ],alt:{title:p('Resta con distinto denominador','Subtract with different denominators'),rows:[
  equation(p('Busca un denominador para 2 y para 3','Find a common denominator for 2 and 3'),maths(f(1,2),'−',f(1,3))+wrap('2 × 3 = 6'),p('Vamos a usar seis abajo para las dos fracciones.','We will use six on the bottom of both fractions.')),
  equation(p('Convierte las dos a sextos','Rename both fractions in sixths'),maths(f(1,2),'=',f([1,'×',3],[2,'×',3]),'=',f(3,6))+maths(f(1,3),'=',f([1,'×',2],[3,'×',2]),'=',f(2,6)),p('Multiplica arriba y abajo del medio por tres: da tres sextos. Multiplica arriba y abajo del tercio por dos: da dos sextos.','Multiply the top and bottom of the half by three to get three sixths. Multiply the top and bottom of the third by two to get two sixths.')),
  equation(p('Resta arriba y conserva el 6 abajo','Subtract on top and keep 6 on the bottom'),maths(f(3,6),'−',f(2,6),'=',f([3,'−',2],6),'=',f(1,6)),p('Tres menos dos es uno. Deja el seis abajo: un sexto.','Three minus two is one. Keep the six on the bottom: one sixth.'))
 ]}}
 ];
 return {lessons};
})();
