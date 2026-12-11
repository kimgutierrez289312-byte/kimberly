'use strict';
window.mathExtraChecks=(()=>{
 const tr=(es,en)=>[es,en];
 const choose=(prompt,options,answer,hint,why)=>({prompt,options,answer,hint,why});
 const enter=(type,prompt,answer,hint,why)=>({type,prompt,answer,hint,why});
 return {
  0:[
   choose(tr('Una uva cabe en tu mano. ¿Qué unidad usarías para pesarla?', 'A grape fits in your hand. Which unit would you use to weigh it?'),
    [tr('Kilogramos','Kilograms'),tr('Gramos','Grams'),tr('Centímetros','Centimeters')],1,
    tr('Piensa en una unidad para cosas muy ligeras.','Think of a unit for very light things.'),
    tr('Una uva es ligera, así que su masa se expresa mejor en gramos. Los centímetros miden el largo.','A grape is light, so grams work best. Centimeters measure length.')),
   enter('number',tr('Una caja de naranjas pesa 3 kg. ¿Cuántos gramos pesa?', 'A box of oranges weighs 3 kg. How many grams does it weigh?'),3000,
    tr('Cuenta tres grupos de 1 000 g.','Count three groups of 1,000 g.'),
    tr('Cada kilo tiene 1 000 gramos. Tres grupos de 1 000 son 3 000 gramos.','Each kilogram has 1,000 grams. Three groups of 1,000 make 3,000 grams.')),
   choose(tr('Una bolsa de arroz dice 1 kg y otra dice 1 000 g. ¿Qué sabes sin pesarlas otra vez?', 'One bag of rice says 1 kg and another says 1,000 g. What do you know without weighing them again?'),
    [tr('La de 1 000 g tiene más arroz.','The 1,000 g bag has more rice.'),tr('La de 1 kg tiene más arroz.','The 1 kg bag has more rice.'),tr('Las dos tienen la misma masa de arroz.','They have the same mass of rice.')],2,
    tr('Cambia los kilogramos a gramos antes de comparar.','Change kilograms to grams before comparing.'),
    tr('Un kilogramo y 1 000 gramos son dos formas de decir la misma masa.','One kilogram and 1,000 grams describe the same mass.'))
  ],
  1:[
   choose(tr('Quieres saber el grosor de una tarjeta de cartón. ¿Qué unidad conviene más?', 'You want to know the thickness of a cardboard card. Which unit works best?'),
    [tr('Milímetros','Millimeters'),tr('Metros','Meters'),tr('Kilómetros','Kilometers')],0,
    tr('El grosor de la tarjeta es una medida muy pequeña.','The thickness of a card is a very small measurement.'),
    tr('Una tarjeta es delgadita. Los milímetros sirven para medidas de ese tamaño.','A card is thin. Millimeters work for measurements that small.')),
   enter('number',tr('Un crayón va desde la marca 0 hasta la marca 9 de una regla con centímetros. ¿Cuántos centímetros mide?', 'A crayon goes from the 0 mark to the 9 mark on a centimeter ruler. How many centimeters long is it?'),9,
    tr('Como empieza en cero, mira la marca donde termina.','Since it starts at zero, look for the mark where it ends.'),
    tr('Desde 0 hasta 9 hay nueve espacios de un centímetro.','From 0 to 9 there are nine one-centimeter spaces.')),
   choose(tr('Vas a medir el ancho de un salón. ¿Qué usarías y por qué?', 'You are going to measure the width of a classroom. What would you use, and why?'),
    [tr('Kilómetros, porque estás midiendo de un lado a otro.','Kilometers, because you are measuring from one side to the other.'),tr('Metros, porque un salón mide varios metros.','Meters, because a classroom is several meters wide.'),tr('Milímetros, porque el salón está adentro.','Millimeters, because the classroom is indoors.')],1,
    tr('Imagina cuánto mide un paso grande.','Picture the size of one big step.'),
    tr('Un salón puede medir varios metros. Los milímetros son mucho más pequeños y los kilómetros se usan para distancias mucho más largas.','A classroom can be several meters wide. Millimeters are much smaller, and kilometers are for much longer distances.'))
  ],
  3:[
   choose(tr('Una cinta mide 2 m y otra mide 180 cm. Antes de decir cuál es más larga, ¿qué haces?', 'One ribbon is 2 m long and another is 180 cm. Before deciding which is longer, what should you do?'),
    [tr('Compara 2 con 180.','Compare 2 with 180.'),tr('Suma los números de las dos cintas.','Add the two ribbon numbers.'),tr('Escribe las dos medidas en centímetros.','Write both measurements in centimeters.')],2,
    tr('Los dos números tienen unidades distintas.','The two numbers have different units.'),
    tr('Compara cantidades en la misma unidad. Así puedes comparar 200 cm con 180 cm.','Compare quantities in the same unit. Then you can compare 200 cm with 180 cm.')),
   choose(tr('Completa: 260 cm ___ 3 m', 'Fill in the sign: 260 cm ___ 3 m'),
    [tr('Menor que (<)','Less than (<)'),tr('Igual a (=)','Equal to (=)'),tr('Mayor que (>)','Greater than (>)')],0,
    tr('Un metro tiene 100 cm. ¿Cuántos centímetros tienen tres metros?','One meter is 100 cm. How many centimeters are three meters?'),
    tr('3 m son 300 cm. Como 260 es menor que 300, usa el signo <.','3 m is 300 cm. Because 260 is less than 300, use the < sign.')),
   choose(tr('Sofía dice que 40 cm es más que 4 m porque 40 es mayor que 4. ¿Qué le dirías?', 'Sofía says 40 cm is longer than 4 m because 40 is bigger than 4. What would you tell her?'),
    [tr('Tiene razón: siempre gana el número mayor.','She is right: the bigger number always wins.'),tr('4 m son 400 cm, así que 4 m es más largo.','4 m is 400 cm, so 4 m is longer.'),tr('Son iguales porque ambos empiezan con 4.','They are equal because both start with 4.')],1,
    tr('Primero cambia los metros a centímetros.','Change meters to centimeters first.'),
    tr('El número más grande no basta si cambian las unidades. Al compararlas en centímetros, 400 es mayor que 40.','The larger number is not enough when the units differ. In centimeters, 400 is greater than 40.'))
  ],
  4:[
   choose(tr('En un paseo hacen 4 km por el parque y luego 5 km por el barrio. Si te piden la distancia total, ¿qué haces?', 'On a walk, you go 4 km through a park and then 5 km through a neighborhood. If you need the total distance, what should you do?'),
    [tr('Sumar los dos tramos.','Add the two stretches.'),tr('Restar un tramo del otro.','Subtract one stretch from the other.'),tr('Convertir a metros antes de hacer nada.','Convert to meters before doing anything.')],0,
    tr('El total junta las dos partes del paseo.','The total brings the two parts of the walk together.'),
    tr('Sumas 4 km y 5 km para obtener 9 km. Como ya usan la misma unidad, puedes sumar sin convertir.','Add 4 km and 5 km to get 9 km. They already use the same unit, so there is no need to convert.')),
   enter('number',tr('La ruta mide 15 km. Ya recorriste 7 km. ¿Cuántos kilómetros te faltan?', 'The trail is 15 km long. You have traveled 7 km. How many kilometers are left?'),8,
    tr('Quita de 15 la parte que ya recorriste.','Take the part you already traveled away from 15.'),
    tr('La parte que falta es 15 − 7 = 8 km.','The part left is 15 − 7 = 8 km.')),
   choose(tr('Caminaste 1 km y luego 200 m. Para saber cuántos metros caminaste en total, ¿qué cuenta funciona?', 'You walked 1 km and then 200 m. Which calculation gives your total distance in meters?'),
    [tr('200 + 1 = 201 m','200 + 1 = 201 m'),tr('1 000 − 200 = 800 m','1,000 − 200 = 800 m'),tr('1 000 + 200 = 1 200 m','1,000 + 200 = 1,200 m')],2,
    tr('Primero convierte el kilómetro a metros. Luego junta los tramos.','First turn the kilometer into meters. Then put the two stretches together.'),
    tr('1 km son 1 000 m. Como preguntas por el total, sumas 1 000 m y 200 m.','1 km is 1,000 m. To find the total, add 1,000 m and 200 m.'))
  ],
  5:[
   choose(tr('Dos barras iguales se cortaron en sextos. En una pintas 1/6 y en otra 5/6. ¿Cuál tiene más parte pintada?', 'Two equal bars are cut into sixths. One has 1/6 shaded and the other has 5/6 shaded. Which one has more shaded?'),
    [tr('Tienen lo mismo.','They have the same amount.'),tr('La de 1/6.','The one with 1/6.'),tr('La de 5/6.','The one with 5/6.')],2,
    tr('Las piezas tienen el mismo tamaño. Cuenta cuántas pintas.','The pieces are the same size. Count how many are shaded.'),
    tr('Cinco piezas del mismo tamaño cubren más que una. Por eso 5/6 es mayor que 1/6.','Five pieces of the same size cover more than one. So 5/6 is greater than 1/6.')),
   choose(tr('Ordena 5/8, 7/8 y 3/8 de menor a mayor.', 'Put 5/8, 7/8, and 3/8 in order from least to greatest.'),
    [tr('7/8, 5/8, 3/8','7/8, 5/8, 3/8'),tr('3/8, 5/8, 7/8','3/8, 5/8, 7/8'),tr('5/8, 3/8, 7/8','5/8, 3/8, 7/8')],1,
    tr('Todas las piezas son octavos. Ordena solo los números de arriba.','All the pieces are eighths. Put only the top numbers in order.'),
    tr('Como todos los denominadores son 8, el orden lo dan los numeradores: 3, 5 y 7.','The bottom numbers are all 8, so the top numbers give the order: 3, 5, and 7.')),
   choose(tr('Las pizzas son del mismo tamaño. ¿Por qué 6/5 de pizza es más que una pizza entera?', 'The pizzas are the same size. Why is 6/5 of a pizza more than one whole pizza?'),
    [tr('Cinco quintos hacen una pizza; el sexto pedazo sobra.','Five fifths make one pizza, with one piece left over.'),tr('Porque una pizza entera tiene seis quintos.','Because one whole pizza contains six fifths.'),tr('Porque cambiar el número de arriba cambia el tamaño de cada pedazo.','Because changing the top number changes the size of each piece.')],0,
    tr('¿Cuántos quintos se necesitan para armar una pizza completa?','How many fifths make one whole pizza?'),
    tr('Una pizza entera tiene 5/5. Con 6/5 tienes una pizza completa y otro quinto.','One whole pizza is 5/5. With 6/5, you have a whole pizza and one more fifth.'))
  ],
  6:[
   choose(tr('Vas a sumar 2/7 + 3/7. ¿Qué número se queda abajo?', 'You are adding 2/7 + 3/7. Which number stays on the bottom?'),
    [tr('14','14'),tr('7','7'),tr('5','5')],1,
    tr('Al juntar piezas, ¿cambia el tamaño de cada pieza?','When pieces are put together, does the size of each piece change?'),
    tr('El 7 indica que las piezas son séptimos. Juntar las piezas cambia cuántas hay, no su tamaño.','The 7 tells you the pieces are sevenths. Joining them changes how many there are, not their size.')),
   enter('fraction',tr('¿Cuánto es 7/10 − 3/10?', 'What is 7/10 − 3/10?'),[4,10],
    tr('Resta 3 a 7 y conserva el 10 abajo.','Subtract 3 from 7 and keep 10 on the bottom.'),
    tr('Quedan 4 piezas de tamaño décimo: 4/10, que también es 2/5.','You have 4 tenths left: 4/10, which also equals 2/5.')),
   choose(tr('De una barra cortada en sextos comes 2/6 por la mañana y 1/6 por la tarde. ¿Cómo cuentas lo que comiste?', 'You eat 2/6 of a bar in the morning and 1/6 in the afternoon. How do you count what you ate?'),
    [tr('Junto las piezas: son 3/12.','I put the pieces together: they make 3/12.'),tr('Quito una pieza de las dos: comí 1/6.','I take one piece away from two: I ate 1/6.'),tr('Junto tres piezas del mismo tamaño: comí 3/6.','I put together three pieces of the same size: I ate 3/6.')],2,
    tr('Se pide cuánto comiste entre los dos momentos, no cuánto queda.','Find how much you ate both times, not how much is left.'),
    tr('Comiste 2 + 1 piezas. Todas son sextos, así que comiste 3/6, que es media barra.','You ate 2 + 1 pieces. They are all sixths, so you ate 3/6, or half a bar.'))
  ],
  7:[
   choose(tr('Para sumar 1/2 + 1/8, ¿cómo puedes escribir 1/2 en octavos?', 'To add 1/2 + 1/8, how can you write 1/2 in eighths?'),
    [tr('4/8','4/8'),tr('1/8','1/8'),tr('2/8','2/8')],0,
    tr('Imagina una barra con ocho partes. ¿Cuántas partes es la mitad?','Picture a bar with eight parts. How many parts make half?'),
    tr('La mitad de ocho es cuatro, así que 1/2 y 4/8 cubren la misma parte de la barra.','Half of eight is four, so 1/2 and 4/8 cover the same part of a bar.')),
   enter('fraction',tr('¿Cuánto es 5/6 − 1/3?', 'What is 5/6 − 1/3?'),[3,6],
    tr('Escribe 1/3 como 2/6 y luego resta.','Write 1/3 as 2/6, then subtract.'),
    tr('5/6 menos 2/6 es 3/6. Tres sextos es lo mismo que 1/2.','5/6 minus 2/6 is 3/6. Three sixths is the same as 1/2.')),
   choose(tr('Juntas 1/3 de taza de avena con 1/6 de taza. ¿Qué idea hace que la suma tenga sentido?', 'You mix 1/3 cup of oats with 1/6 cup. Which idea makes that addition work?'),
    [tr('Sumar directamente lo de arriba y lo de abajo: da 2/9.','Add the tops and the bottoms right away: that gives 2/9.'),tr('Escribir 1/3 como 2/6, así las piezas tienen el mismo tamaño.','Write 1/3 as 2/6 so the pieces are the same size.'),tr('Cambiar 1/3 a 1/6 sin cambiar el 1.','Change 1/3 to 1/6 without changing the 1.')],1,
    tr('Un tercio ocupa lo mismo que dos sextos.','One third takes up the same space as two sixths.'),
    tr('Con piezas del mismo tamaño sí las puedes contar juntas: 2/6 + 1/6 = 3/6, o media taza.','With pieces the same size, you can count them together: 2/6 + 1/6 = 3/6, or half a cup.'))
  ]
 };
})();
