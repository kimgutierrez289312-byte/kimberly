'use strict';
(() => {
 const pair=(es,en)=>[es,en];
 const step=(es,en,art,formula)=>({text:pair(es,en),art,formula});
 const num=n=>'<mn>'+n+'</mn>';
 const op=o=>'<mo>'+o+'</mo>';
 const expr=x=>Array.isArray(x)?x.map(expr).join(''):typeof x==='number'?num(x):op(x);
 const frac=(n,d)=>'<mfrac><mrow>'+expr(n)+'</mrow><mrow>'+expr(d)+'</mrow></mfrac>';
 const math=(...parts)=>'<math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><mrow>'+parts.join('')+'</mrow></math>';
 const blue='#bda9ea',green='#8dcdb6',pink='#f0a2bc',outline='#68528b',empty='#fbf7ff';
 // Each row is one whole with precisely the same width; only the partitions change.
 // Finer partitions over the same colored length show equivalence without changing the whole.
 const bars=(rows,{guides=[],tip=null}={})=>{
  const x=13,w=192,y0=8,h=19,gap=10;
  const H=y0+rows.length*(h+gap)-gap+10;
  const body=rows.map((row,j)=>{
   const {parts,colors=[],group=1,cross=[]}=row, y=y0+j*(h+gap), piece=w/parts;
   let draw='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+empty+'"/>';
   colors.forEach((color,i)=>{draw+='<rect x="'+(x+i*piece)+'" y="'+y+'" width="'+piece+'" height="'+h+'" fill="'+color+'"/>';});
   for(let i=1;i<parts;i++){
    const edge=x+i*piece,strong=group===1||i%group===0;
    draw+='<path d="M'+edge+' '+y+'v'+h+'" stroke="'+outline+'" stroke-width="'+(strong?1.5:.8)+'"'+(strong?'':' stroke-dasharray="2 1"')+'/>';
   }
   draw+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="1.6" fill="none" stroke="'+outline+'" stroke-width="1.5"/>';
   cross.forEach(i=>{
    const start=x+i*piece+4, end=x+(i+1)*piece-4;
    draw+='<path d="M'+start+' '+(y+4)+'L'+end+' '+(y+15)+'M'+start+' '+(y+15)+'L'+end+' '+(y+4)+'" stroke="#803553" stroke-width="2" stroke-linecap="round"/>';
   });
   return draw;
  }).join('');
  const alignment=guides.map(f=>{
   const line=x+w*f;
   return '<path d="M'+line+' 4v'+(H-8)+'" fill="none" stroke="#47766c" stroke-width="1.1" stroke-dasharray="3 2"/>';
  }).join('');
  const arrow=tip===null?'':'<path d="M221 '+(y0+tip*(h+gap)+h/2)+'h-9m3-3-3 3 3 3" stroke="#6d528d" stroke-width="2" fill="none"/>';
  return '<svg viewBox="0 0 226 '+H+'" width="360" aria-hidden="true" focusable="false" style="display:block;width:100%;max-width:360px;height:auto;margin-inline:auto">'+body+alignment+arrow+'</svg>';
 };
 const row=(parts,n=0,tone=blue,extra={})=>({parts,colors:Array(n).fill(tone),...extra});

 const addition={
  name:pair('Suma: una mitad más un cuarto','Addition: one half plus one fourth'),
  steps:[
   step('Mira las dos barras: las mitades y los cuartos tienen tamaños distintos.','Look at the two bars: halves and fourths are different sizes.',
    bars([row(2,1),row(4,1,green)]),math(frac(1,2),op('+'),frac(1,4))),
   step('Parte cada mitad en dos: ahora las dos barras tienen cuatro partes iguales.','Split each half into two: now both bars have four equal pieces.',
    bars([row(2,1),row(4,2,blue,{group:2})],{guides:[.5]}),math(num(2),op('×'),num(2),op('='),num(4))),
   step('Multiplica arriba y abajo por 2: una mitad ocupa lo mismo que dos cuartos.','Multiply the top and bottom by 2: one half takes up the same space as two fourths.',
    bars([row(2,1),row(4,2,blue,{group:2})],{guides:[.5]}),math(frac(1,2),op('='),frac([1,'×',2],[2,'×',2]),op('='),frac(2,4))),
   step('Escribe la suma con cuartos: el cuarto verde no necesita cambiar.','Write the sum in fourths: the green fourth does not need to change.',
    bars([row(4,2),row(4,1,green)]),math(frac(2,4),op('+'),frac(1,4))),
   step('Suma solo los números de arriba y deja el 4 abajo.','Add only the top numbers and keep the 4 on the bottom.',
    bars([{parts:4,colors:[blue,blue,green]}]),math(frac([2,'+',1],4))),
   step('Cuenta tres pedazos del mismo tamaño: el resultado es tres cuartos.','Count three equal pieces: the answer is three fourths.',
    bars([{parts:4,colors:[blue,blue,green]}]),math(frac(2,4),op('+'),frac(1,4),op('='),frac(3,4)))
  ]
 };
 const subtraction={
  name:pair('Resta: una mitad menos un tercio','Subtraction: one half minus one third'),
  steps:[
   step('Mira las dos barras: una mitad y un tercio son pedazos de distinto tamaño.','Look at the two bars: a half and a third are different sizes.',
    bars([row(2,1),row(3,1,green)]),math(frac(1,2),op('−'),frac(1,3))),
   step('Prueba con sextos: cada mitad se parte en tres y cada tercio, en dos.','Try sixths: split each half into three and each third into two.',
    bars([row(6,0,blue,{group:3}),row(6,0,green,{group:2})]),math(num(2),op('×'),num(3),op('='),num(6))),
   step('Multiplica arriba y abajo de la mitad por 3: el color cubre lo mismo.','Multiply the top and bottom of the half by 3: the shaded part stays the same.',
    bars([row(2,1),row(6,3,blue,{group:3})],{guides:[.5]}),math(frac(1,2),op('='),frac([1,'×',3],[2,'×',3]),op('='),frac(3,6))),
   step('Multiplica arriba y abajo del tercio por 2: el color cubre lo mismo.','Multiply the top and bottom of the third by 2: the shaded part stays the same.',
    bars([row(3,1,green),row(6,2,green,{group:2})],{guides:[1/3]}),math(frac(1,3),op('='),frac([1,'×',2],[3,'×',2]),op('='),frac(2,6))),
   step('Escribe la resta con sextos: todos los pedazos ya son del mismo tamaño.','Write the subtraction in sixths: all the pieces are now the same size.',
    bars([row(6,3),row(6,2,green)]),math(frac(3,6),op('−'),frac(2,6))),
   step('Quita dos de los tres pedazos pintados y deja el 6 abajo.','Take away two of the three shaded pieces and keep the 6 on the bottom.',
    bars([{parts:6,colors:[blue,pink,pink],cross:[1,2]}]),math(frac([3,'−',2],6))),
   step('Queda un pedazo de los seis: el resultado es un sexto.','One of the six pieces is left: the answer is one sixth.',
    bars([row(6,1)]),math(frac(3,6),op('−'),frac(2,6),op('='),frac(1,6)))
  ]
 };
 Object.assign(window.advancedWalks ||= {},{7:[addition,subtraction]});
})();
