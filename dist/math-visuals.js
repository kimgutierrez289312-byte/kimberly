'use strict';
const bip=(es,en)=>[es,en];
const titlesMath=[bip('Descubre','Discover'),bip('Banco visual','Visual bank'),bip('Ejemplo','Example'),bip('Practica','Practice'),bip('Reto','Challenge')];
const pictosMath={
 clip:'<path fill="none" stroke="#4e60a0" stroke-width="7" stroke-linecap="round" d="M55 53 87 23q13-12 25 0t0 24L74 83q-9 9-18 0t0-18l32-31q4-4 8 0t0 8L67 69"/>',
 melon:'<ellipse cx="82" cy="51" rx="50" ry="30" fill="#84c581" stroke="#357d70" stroke-width="3"/><path d="M48 72q-14-29 11-46m8 53q-16-30 9-56m5 57q-5-33 14-56m8 53q-7-30 10-46" fill="none" stroke="#357d70" stroke-width="6"/>',
 coin:'<ellipse cx="82" cy="55" rx="39" ry="15" fill="#e5a146" stroke="#985925" stroke-width="3"/><path d="M43 46v10m78-10v10" stroke="#985925" stroke-width="3"/><ellipse cx="82" cy="46" rx="39" ry="14" fill="#ffd27a" stroke="#985925" stroke-width="3"/><ellipse cx="82" cy="46" rx="25" ry="7" fill="none" stroke="#bc803e" stroke-width="2"/>',
 pencil:'<path d="M25 58h97l23-10-23-10H25z" fill="#ffd576" stroke="#925943" stroke-width="2"/><path d="M124 57l21-9-21-9v18z" fill="#eed6a4"/><path d="M138 45l7 3-7 3" fill="#4d3559"/><path d="M30 39H22q-8 0-8 8v3q0 7 8 7h8z" fill="#ff9ebe"/><path d="M31 39v18" stroke="#9a6980" stroke-width="3"/>',
 door:'<rect x="52" y="10" width="59" height="78" rx="3" fill="#9f79b0"/><rect x="58" y="15" width="47" height="73" rx="1" fill="#cfacd2"/><path d="M64 21h35v36H64z" fill="#e2bfd9"/><circle cx="95" cy="64" r="3.5" fill="#72527e"/><path d="M46 89h72" stroke="#72527e" stroke-width="4"/>',
 road:'<path d="M19 83Q43 29 85 51T144 19" fill="none" stroke="#81aebd" stroke-width="13" stroke-linecap="round"/><path d="M19 83Q43 29 85 51T144 19" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="5 6"/><circle cx="19" cy="83" r="7" fill="#8f67c3"/><circle cx="144" cy="19" r="7" fill="#e87982"/>'
};
const bankMath=[
 [
  [bip('g · gramos','g · grams'),bip('Para cosas ligeras, como un clip.','For light things, like a paper clip.'),['object','clip']],
  [bip('kg · kilogramos','kg · kilograms'),bip('Para cosas más pesadas, como una sandía.','For heavier things, like a watermelon.'),['object','melon']],
  [bip('1 kg = 1 000 g','1 kg = 1,000 g'),bip('Un kilo es un grupo de mil gramos.','One kilo is a group of one thousand grams.'),['mass',1]]
 ],[
  [bip('mm · milímetros','mm · millimeters'),bip('Grosor de una moneda.','Thickness of a coin.'),['object','coin']],
  [bip('cm · centímetros','cm · centimeters'),bip('Largo de un lápiz.','Length of a pencil.'),['object','pencil']],
  [bip('m · metros','m · meters'),bip('Altura de una puerta.','Height of a door.'),['object','door']],
  [bip('km · kilómetros','km · kilometers'),bip('Distancia entre ciudades.','Distance between cities.'),['object','road']]
 ],[
  [bip('La escalera métrica','The metric ladder'),bip('Cada casilla es un salto. A la derecha: multiplica por diez. A la izquierda: divide entre diez.','Each box is a step. Right: multiply by ten. Left: divide by ten.'),['ladder']],
  [bip('Dos saltos: metros a centímetros','Two steps: meters to centimeters'),bip('Multiplica por diez dos veces.','Multiply by ten twice.'),['hops',0]],
  [bip('Dos saltos: centímetros a metros','Two steps: centimeters to meters'),bip('Divide entre diez dos veces.','Divide by ten twice.'),['hops',1]]
 ],[
  [bip('< · menor que','< · less than'),bip('La abertura mira la barra más larga.','The open side faces the longer bar.'),['length',100,150]],
  [bip('> · mayor que','> · greater than'),bip('La abertura también puede mirar a la izquierda.','The open side can face left too.'),['length',150,100]],
  [bip('= · igual a','= · equal to'),bip('Misma longitud. Cambiar de unidad no cambia el largo.','Same length. Changing units does not change the length.'),['length',100,100]]
 ],[
  [bip('Suma para hallar el total','Add to find the total'),bip('Un tramo de 3 km y otro de 2 km hacen 5 km.','A 3 km stretch and a 2 km stretch make 5 km.'),['route',3,5]],
  [bip('Resta para hallar lo que falta','Subtract to find what is left'),bip('Si la ruta mide 10 km y ya hiciste 6 km, faltan 4 km.','If the route is 10 km and you went 6 km, 4 km are left.'),['route',6,10]],
  [bip('Convierte si cambia la unidad','Convert if the unit changes'),bip('Un kilómetro equivale a 1 000 metros.','One kilometer equals 1,000 meters.'),['hops',2]]
 ],[
  [bip('1/3 frente a 2/3','1/3 compared with 2/3'),bip('Las porciones son del mismo tamaño. Dos tercios es más que un tercio.','The pieces are the same size. Two thirds is more than one third.'),['fractions',[[1,3],[2,3]]]],
  [bip('Del menor al mayor','Least to greatest'),bip('Si el número de abajo es igual, ordena por el de arriba.','If the bottom number is the same, order by the top number.'),['fractions',[[1,4],[2,4],[3,4]]]],
  [bip('Más que un entero','More than one whole'),bip('Cinco cuartos son una barra completa y un cuarto de otra.','Five fourths is one whole bar and one fourth of another.'),['fractions',[[5,4]]]]
 ],[
  [bip('Suma piezas del mismo tamaño','Add pieces of the same size'),bip('Dos octavos más un octavo son tres octavos.','Two eighths plus one eighth equals three eighths.'),['fractions',[[2,8],[1,8],[3,8]]]],
  [bip('Quita piezas del mismo tamaño','Take away pieces of the same size'),bip('Seis octavos menos tres octavos son tres octavos.','Six eighths minus three eighths equals three eighths.'),['remove']],
  [bip('El número de abajo no cambia','The bottom number stays the same'),bip('Las barras siempre se dividen en ocho partes iguales.','The bars are always split into eight equal parts.'),['fractions',[[2,8],[4,8]]]]
 ],[
  [bip('La misma cantidad, otros pedazos','Same amount, different pieces'),bip('Una mitad es lo mismo que dos cuartos.','One half is the same amount as two fourths.'),['fractions',[[1,2],[2,4]]]],
  [bip('Ahora las piezas combinan','Now the pieces match'),bip('Dos cuartos más un cuarto son tres cuartos.','Two fourths plus one fourth equals three fourths.'),['fractions',[[2,4],[1,4],[3,4]]]],
  [bip('Busca un número que les sirva a los dos','Find a number that works for both'),bip('Medios y tercios pueden convertirse en sextos.','Halves and thirds can both be renamed in sixths.'),['fractions',[[1,2],[3,6],[1,3],[2,6]]]]
 ]
];
const guidedMath=[
 [
  [bip('Mira los dos paquetes. Cada uno pesa 1 kg.','Look at the two bags. Each one weighs 1 kg.'),['mass',2]],
  [bip('Cambia cada kilo por un grupo de 1 000 g.','Trade each kilogram for a group of 1,000 grams.'),['mass',2]],
  [bip('Suma los dos grupos: 1 000 + 1 000 = 2 000 g.','Add the two groups: 1,000 + 1,000 = 2,000 grams.'),['mathtext','2 kg = 2 000 g']]
 ],[
  [bip('Pon un extremo del lápiz en el cero.','Line up one end of the pencil with zero.'),['ruler',0]],
  [bip('Busca la rayita donde termina la punta.','Find the mark where the tip ends.'),['ruler',1]],
  [bip('La punta llega al 8: mide 8 centímetros.','The tip reaches 8: it is 8 centimeters long.'),['ruler',2]]
 ],[
  [bip('Queremos cambiar 4 m a centímetros. Busca m.','We want to change 4 meters to centimeters. Find m.'),['ladder',0]],
  [bip('Cuenta dos saltos a la derecha: de m a dm y de dm a cm.','Count two steps right: meters to decimeters, then centimeters.'),['hops',0]],
  [bip('Multiplica dos veces por diez: 4, 40, 400.','Multiply by ten twice: 4, 40, 400.'),['mathtext','4 m = 400 cm']]
 ],[
  [bip('Tenemos 1 m y 150 cm. Usa la misma unidad.','We have 1 meter and 150 centimeters. Use the same unit.'),['hops',0]],
  [bip('1 m son 100 cm. Mira cuál barra es más corta.','1 meter is 100 centimeters. See which bar is shorter.'),['length',100,150]],
  [bip('100 cm es menor que 150 cm. Por eso 1 m < 150 cm.','100 centimeters is less than 150 centimeters, so 1 meter is less than 150 centimeters.'),['mathtext','1 m < 150 cm']]
 ],[
  [bip('La meta está a 10 km. Ya recorriste 6 km.','The finish is 10 kilometers away. You have traveled 6 kilometers.'),['route',6,10]],
  [bip('No buscamos el total. Buscamos el tramo que falta.','We are not looking for the total. We want the part left over.'),['route',6,10]],
  [bip('Resta la parte recorrida: 10 menos 6 son 4 km.','Subtract the distance you went: 10 minus 6 is 4 kilometers.'),['mathtext','10 km − 6 km = 4 km']]
 ],[
  [bip('Mira 4/5, 2/5 y 9/5. Todas las partes son quintos.','Look at 4/5, 2/5, and 9/5. All the pieces are fifths.'),['fractions',[[4,5],[2,5],[9,5]]]],
  [bip('Cuenta las partes coloreadas: 2 es menor que 4 y 4 es menor que 9.','Count the shaded pieces: 2 is less than 4, and 4 is less than 9.'),['fractions',[[2,5],[4,5],[9,5]]]],
  [bip('Escribe las fracciones en ese orden. El 5 no cambia.','Write the fractions in that order. The bottom number 5 stays the same.'),['mathtext','2/5 < 4/5 < 9/5']]
 ],[
  [bip('Empezamos con seis partes pintadas de una barra que tiene ocho.','Start with six shaded pieces out of eight.'),['fractions',[[6,8]]]],
  [bip('Tacha tres de las partes pintadas. No cambies el tamaño de los pedazos.','Cross out three shaded pieces. Do not change the size of the pieces.'),['remove']],
  [bip('Quedan tres partes pintadas de ocho: tres octavos.','Three out of eight pieces are still shaded: three eighths.'),['mathtext','6/8 − 3/8 = 3/8']]
 ],[
  [bip('1/2 y 1/4 tienen pedazos de distinto tamaño.','One half and one fourth have pieces of different sizes.'),['fractions',[[1,2],[1,4]]]],
  [bip('Divide la mitad en dos. Ocupa lo mismo que 2/4.','Split the half into two parts. It covers the same amount as two fourths.'),['fractions',[[1,2],[2,4]]]],
  [bip('Ahora suma pedazos iguales: 2/4 + 1/4 = 3/4.','Now add equal pieces: two fourths plus one fourth is three fourths.'),['fractions',[[2,4],[1,4],[3,4]]]]
 ]
];
function mathArt(spec){
 const [kind,x,y]=spec;
 const fig=(w,h,markup)=>'<svg class="math-art" viewBox="0 0 '+w+' '+h+'" role="presentation" aria-hidden="true" focusable="false">'+markup+'</svg>';
 const tx=(cx,cy,label,size=14,color='#433461')=>'<text x="'+cx+'" y="'+cy+'" text-anchor="middle" font-size="'+size+'" font-family="system-ui,sans-serif" font-weight="800" fill="'+color+'">'+esc(label)+'</text>';
 const rect=(a,b,w,h,fill,stroke='none',r=4)=>'<rect x="'+a+'" y="'+b+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.6"/>';
 if(kind==='object')return fig(164,100,pictosMath[x]);
 if(kind==='mathtext')return '<div class="math-equation">'+esc(x)+'</div>';
 if(kind==='mass'){
  let out='';
  for(let i=0;i<x;i++){
   const cx=(i+0.5)*180/x;
   out+='<path d="M'+(cx-13)+' 17h26l-4 10q21 25 18 42-2 11-27 11t-27-11q-3-17 18-42z" fill="#f5cb86" stroke="#9a7148" stroke-width="2"/>'+
     '<path d="M'+(cx-10)+' 27h20" stroke="#9a7148" stroke-width="3"/>'+tx(cx,59,'1 kg');
  }
  return fig(180,88,out);
 }
 if(kind==='ruler'){
   const left=20, end=180, ticks=Array.from({length:41},(_,j)=>{
    const a=left+j*4;return '<path d="M'+a+' 58v'+(j%5===0?12:j%5===2?8:5)+'" stroke="#6e5770" stroke-width="'+(j%5===0?1.8:1)+'"/>'+(j%5===0?tx(a,83,j/5,10):'');
   }).join('');
   return fig(200,97,rect(11,56,178,34,'#fff3cc','#ccaa53',6)+'<path d="M20 34h144l16 7-16 7H20z" fill="#ffc975" stroke="#94604f" stroke-width="2"/><path d="M164 34 L180 41 164 48" fill="#f9e4bc" stroke="#94604f"/><path d="M20 48v9" stroke="#7560ac" stroke-width="3"/>'+(x>0?'<path d="M180 42v15" stroke="#7253ac" stroke-width="3"/>':'')+(x===2?'<circle cx="'+end+'" cy="80" r="12" fill="none" stroke="#348a74" stroke-width="2"/>':'')+ticks);
 }
 if(kind==='ladder'){
  const units=['km','hm','dam','m','dm','cm','mm'];
  return fig(314,107,units.map((u,i)=>{const a=5+i*44,b=5+i*10;return rect(a,b,40,29,x===0&&i===3?'#c4aced':'#e9dffc','#947bb9')+tx(a+20,b+19,u,14)}).join(''));
 }
 if(kind==='hops'){
  const values=x===0?['m','dm','cm']:x===1?['cm','dm','m']:['km','hm','dam','m'];
  const w=values.length===4?296:236;const gap=(w-28)/values.length, label=x===1?'÷ 10':'× 10';
  return fig(w,97,values.map((v,i)=>{
   const a=8+i*gap+gap/2;
   return rect(a-20,57,40,27,'#e9dffc','#896caf')+tx(a,75,v,14)+(i+1<values.length?'<path d="M'+(a+13)+' 51Q'+(a+gap/2)+' 15 '+(a+gap-13)+' 51m-9-2 9 2 1-8" fill="none" stroke="#8c67ba" stroke-width="2"/>'+tx(a+gap/2,26,label,13):'')
  }).join(''));
 }
 if(kind==='length'){
   const sym=x===y?'=':x<y?'<':'>';
   return fig(225,105,rect(8,13,x,19,'#b593df','#7550a2')+rect(8,57,y,19,'#95ccbd','#509481')+tx(x+38,28,x+' cm',13)+tx(y+38,72,y+' cm',13)+tx(107,102,x+' '+sym+' '+y,15));
 }
 if(kind==='route'){
  const pos=18+(x/y)*184;
  return fig(220,88,'<path d="M18 45h184" stroke="#cab5ee" stroke-width="12" stroke-linecap="round"/><path d="M18 45H'+pos+'" stroke="#64b6a2" stroke-width="12" stroke-linecap="round"/><path d="M'+pos+' 34v22" stroke="#4d6d80" stroke-width="2"/><circle cx="18" cy="45" r="6" fill="#52767f"/><circle cx="202" cy="45" r="6" fill="#7a51a8"/>'+tx(18,70,'0 km',11)+tx(pos,25,x+' km',13)+tx(202,70,y+' km',11));
 }
 if(kind==='fractions'||kind==='remove'){
  const parts=kind==='remove'?[[6,8],[3,8]]:x; const w=176; let out='', line=0;
  for(const [num,den] of parts){
    for(let used=0;used<num;used+=den){
      const yy=7+line*28,cw=130/den,fillCount=Math.min(den,num-used);
      for(let j=0;j<den;j++){
        const start=9+j*cw,marked=j<fillCount;
        out+=rect(start,yy,cw-1,19,marked?'#a887da':'#f4edf9','#8c76aa',2);
        if(kind==='remove'&&line===0&&j>=3&&j<6)out+='<path d="M'+(start+3)+' '+(yy+4)+'l'+(cw-7)+' 11m0-11-'+(cw-7)+' 11" stroke="#452f61" stroke-width="1.8"/>';
      }
      out+=tx(155,yy+14,used===0?num+'/'+den:'',13);line++;
    }
  }
  return fig(w,Math.max(42,line*28+4),out);
 }
 return '';
}
