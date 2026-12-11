'use strict';
(() => {
 const pair=(es,en)=>[es,en];
 const q=(kind,prompt,options,answer,hint,why,scene)=>({kind,prompt,options,answer,hint,why,scene});
 window.richChecks={
  spanish:[
   q(0,pair('Busca el nombre que le puso la autora a su poema nuevo. ¿Qué parte es?','Find the name that the author gave her new poem. What part is it?'),[1,0,2],0,
     pair('El nombre está separado y va arriba de las líneas.','The name is apart from the lines and above them.'),
     pair('«Mi barquito» es el título: le da nombre a todo el poema.','“My Little Boat” is the title: it names the whole poem.'),
     {title:pair('Mi barquito','My Little Boat'),lines:[pair('Mi barquito de papel','My little boat of paper'),pair('va flotando en el agua.','is floating on the water.')]}),
   q(1,pair('¿Por qué «gato» y «sapo» tienen rima asonante?','Why do the Spanish words gato and sapo have a vowel rhyme?'),
     [pair('Tienen el mismo número de letras.','They have the same number of letters.'),pair('Coinciden la a y la o; la t y la p son distintas.','The a and o match; the t and p are different.'),pair('Coinciden todos los sonidos del final.','All the sounds at the end match.')],1,
     pair('Escucha las dos palabras. ¿Cómo cambian los sonidos entre la a y la o?','Say the two words. How do the sounds between a and o change?'),
     pair('Desde la vocal fuerte, coinciden solo las vocales a y o. Eso es rima asonante.','From the last stressed vowel, only a and o match. That is a vowel rhyme.')),
   q(2,pair('Completa el verso con una rima consonante para «mar». ¿Qué palabra usarías?','Complete the verse with a full rhyme for mar. Which Spanish word would you use?'),
     [pair('sol','sol'),pair('vela','vela'),pair('cantar','cantar')],2,
     pair('Busca otra palabra que termine con el mismo sonido «ar».','Look for another word that ends with the same ar sound.'),
     pair('«Mar» y «cantar» terminan en «ar». Coinciden todos los sonidos desde la última vocal fuerte.','Mar and cantar end in ar. All their sounds from the last stressed vowel match.'),
     {lines:[pair('Mi barquito sale al mar.','Mi barquito sale al mar.'),pair('En la orilla voy a ___.','En la orilla voy a ___.')]})
  ],
  science:[
   q(0,pair('Señala la parte de la planta que recoge agua del suelo.','Find the part of the plant that takes water from the soil.'),[2,0,3],2,
     pair('Busca la parte que crece debajo de la tierra.','Look for the part that grows under the ground.'),
     pair('Las raíces toman agua del suelo y la planta la lleva hasta las hojas.','The roots take up water from the soil, and the plant moves it to its leaves.')),
   q(1,pair('¿Por qué necesita luz la hoja para fabricar su alimento?','Why does a leaf need light to make food?'),
     [pair('La luz le da energía para fabricar azúcar.','Light gives it energy to make sugar.'),pair('La luz es el azúcar que la hoja se come.','Light is the sugar that the leaf eats.'),pair('La luz reemplaza al agua.','Light takes the place of water.')],0,
     pair('Piensa en lo que hace funcionar la cocina de la hoja.','Think of what powers the leaf’s kitchen.'),
     pair('La luz le da energía a la hoja. La planta también necesita agua y dióxido de carbono.','Light gives the leaf energy. The plant also needs water and carbon dioxide.')),
   q(2,pair('Una planta estuvo varias horas en una caja oscura. Tiene agua y aire. ¿Qué harías para ayudarla a fabricar más alimento?','A plant spent hours in a dark box. It has water and air. What would you do to help it make more food?'),
     [pair('Cerrar más la caja.','Close the box more tightly.'),pair('Ponerla cerca de una ventana con luz.','Put it near a window with light.'),pair('Echarle azúcar en las hojas.','Put sugar on its leaves.')],1,
     pair('Ya tiene agua y aire. ¿Qué no le llega en la caja oscura?','It already has water and air. What can’t reach it in the dark box?'),
     pair('Cerca de la ventana, la luz le da la energía que le faltaba para fabricar azúcar.','Near the window, light provides the energy it was missing to make sugar.'))
  ],
  social:[
   q(0,pair('¿Qué parte del mapa une cada dibujito con su significado?','Which part of the map matches each little drawing to what it means?'),[1,7,2],2,
     pair('Busca la lista de dibujos con sus nombres.','Look for a list of pictures with their names.'),
     pair('La leyenda, o clave del mapa, explica qué significa cada símbolo.','The map key explains what each symbol means.')),
   q(1,pair('En tu mapa el árbol significa parque. En el de tu amiga, ese mismo dibujo significa bosque. ¿Por qué pueden ser correctos los dos?','On your map, a tree means park. On your friend’s map, the same picture means forest. Why can both be correct?'),
     [pair('Porque todos los mapas son iguales.','Because all maps are the same.'),pair('Porque un árbol solo puede significar parque.','Because a tree can only mean park.'),pair('Porque cada mapa tiene su propia leyenda.','Because each map has its own key.')],2,
     pair('¿Dónde mira cada persona para saber qué significa su dibujo?','Where does each person look to know what their drawing means?'),
     pair('La leyenda de ese mapa, no el dibujo por sí solo, te dice lo que significa.','That map’s key, not the picture alone, tells you what it means.')),
   q(2,pair('El parque está a la izquierda de la casa y la biblioteca a la derecha. Estás en la casa. ¿Qué instrucción lleva a tu amiga al parque?','The park is to the left of the house and the library to the right. You are at the house. Which instruction takes your friend to the park?'),
     [pair('Sal de la casa y ve a la izquierda.','Start at the house and go left.'),pair('Sal de la casa y ve a la derecha.','Start at the house and go right.'),pair('Quédate en la casa.','Stay at the house.')],0,
     pair('El parque no queda del mismo lado que la biblioteca.','The park and the library aren’t on the same side.'),
     pair('Desde la casa, la izquierda lleva al parque; la derecha lleva a la biblioteca.','From the house, left takes you to the park; right takes you to the library.'))
  ]
 };
})();
