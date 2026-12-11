'use strict';
(() => {
 const pair=(es,en)=>[es,en];
 const row=(text,art=null,formula=null)=>({text,art,formula});
 const svg=(h,body)=>'<svg class="math-art" viewBox="0 0 236 '+h+'" aria-hidden="true" focusable="false">'+body+'</svg>';
 const dark='#4b3768', purple='#b69be7', mint='#a8ddcb', empty='#f8f3fc';
 // Every complete bar uses the same 184-unit width, including a fraction above one whole.
 function bars(den,groups){
  let y=7, svgParts='';
  for(const {n,extra=0,cross=0} of groups){
   const howMany=Math.max(1,Math.ceil((n+extra)/den));
   for(let bar=0;bar<howMany;bar++){
    const cell=184/den;
    for(let i=0;i<den;i++){
     const slot=bar*den+i,x=10+i*cell;
     const fill=slot<n?purple:slot<n+extra?mint:empty;
     svgParts+='<rect x="'+x+'" y="'+y+'" width="'+cell+'" height="22" fill="'+fill+'" stroke="'+dark+'" stroke-width="1.1"/>';
     if(slot>=n-cross&&slot<n){
      svgParts+='<path d="M'+(x+5)+' '+(y+5)+'l'+(cell-10)+' 12m0-12-'+(cell-10)+' 12" fill="none" stroke="'+dark+'" stroke-width="2.3" stroke-linecap="round"/>';
     }
    }
    if(bar===0&&n>0&&howMany>1){
     svgParts+='<path d="M207 '+(y+1)+'h6v48h-6" fill="none" stroke="'+dark+'" stroke-width="1.6"/>'+
      '<text x="222" y="'+(y+19)+'" text-anchor="middle" fill="'+dark+'" font-family="system-ui,sans-serif" font-size="12" font-weight="750">'+n+'</text>'+
      '<path d="M216 '+(y+23)+'h12" stroke="'+dark+'" stroke-width="1.4"/>'+
      '<text x="222" y="'+(y+37)+'" text-anchor="middle" fill="'+dark+'" font-family="system-ui,sans-serif" font-size="12" font-weight="750">'+den+'</text>';
    }
    y+=29;
   }
   y+=7;
  }
  return svg(y-5,svgParts);
 }
 const symbol=x=>'<mo>'+({'<':'&lt;','>':'&gt;','gap':'?' }[x]??x)+'</mo>';
 const atom=x=>typeof x==='number'?'<mn>'+x+'</mn>':symbol(x);
 const fraction=(num,den)=>'<mfrac><mrow>'+(Array.isArray(num)?num.map(atom).join(''):atom(num))+'</mrow><mn>'+den+'</mn></mfrac>';
 const equation=(...parts)=>'<math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><mrow>'+parts.map(x=>Array.isArray(x)?fraction(...x):atom(x)).join('')+'</mrow></math>';
 const ok=(n)=>({n});
 Object.assign(window.advancedWalks ||= {}, {
  5:[
   {
    name:pair('¿Qué es mayor: un tercio o dos tercios?','Which is more: one third or two thirds?'),
    steps:[
     row(pair('Mira el 3 debajo de las dos fracciones.','Look at the 3 on the bottom of both fractions.'),null,equation([1,3],'gap',[2,3])),
     row(pair('El 3 nos dice que cada barra tiene tres partes iguales.','The 3 tells us each bar has three equal pieces.'),bars(3,[ok(0),ok(0)])),
     row(pair('La primera barra tiene una parte pintada y la segunda tiene dos.','The first bar has one shaded piece and the second has two.'),bars(3,[ok(1),ok(2)])),
     row(pair('Una parte es menos que dos partes del mismo tamaño.','One piece is less than two pieces of the same size.'),null,equation(1,'<',2)),
     row(pair('Un tercio es menor que dos tercios.','One third is less than two thirds.'),null,equation([1,3],'<',[2,3]))
    ]
   },
   {
    name:pair('Ordena tres fracciones de menor a mayor','Order three fractions from least to greatest'),
    steps:[
     row(pair('Todas tienen 5 abajo, así que contamos partes del mismo tamaño.','All three have 5 on the bottom, so we count equal-sized pieces.'),null,equation([4,5],',',[2,5],',',[9,5])),
     row(pair('Nueve quintos llenan una barra de cinco partes y cuatro partes de otra.','Nine fifths fill one five-piece bar and four pieces of another.'),bars(5,[ok(9)])),
     row(pair('La barra con dos partes pintadas va primero.','The bar with two shaded pieces comes first.'),bars(5,[ok(2)])),
     row(pair('Sigue la barra con cuatro partes pintadas.','The bar with four shaded pieces comes next.'),bars(5,[ok(4)])),
     row(pair('Los números de arriba van así: dos, cuatro y nueve.','The top numbers go in this order: two, four, nine.'),null,equation(2,'<',4,'<',9)),
     row(pair('Escribe las fracciones en ese orden y deja el 5 abajo.','Write the fractions in that order and keep 5 on the bottom.'),null,equation([2,5],'<',[4,5],'<',[9,5]))
    ]
   }
  ],
  6:[
   {
    name:pair('Suma dos octavos y un octavo','Add two eighths and one eighth'),
    steps:[
     row(pair('Las dos fracciones tienen 8 abajo.','Both fractions have 8 on the bottom.'),null,equation([2,8],'+',[1,8])),
     row(pair('Pintamos dos de las ocho partes de la barra.','We shade two of the eight pieces in the bar.'),bars(8,[ok(2)])),
     row(pair('Pintamos una parte más del mismo tamaño.','We shade one more piece of the same size.'),bars(8,[{n:2,extra:1}])),
     row(pair('Suma los números de arriba y deja el 8 abajo.','Add the top numbers and keep 8 on the bottom.'),null,equation([[2,'+',1],8])),
     row(pair('Quedan tres partes pintadas de ocho: tres octavos.','Three out of eight pieces are shaded: three eighths.'),null,equation([2,8],'+',[1,8],'=',[3,8]))
    ]
   },
   {
    name:pair('Resta tres octavos de seis octavos','Take three eighths away from six eighths'),
    steps:[
     row(pair('Tenemos seis piezas de un tamaño que llamamos octavo.','We start with six pieces, each one an eighth.'),bars(8,[ok(6)])),
     row(pair('Tachamos tres de las partes pintadas.','We cross out three of the shaded pieces.'),bars(8,[{n:6,cross:3}])),
     row(pair('Quedan tres pintadas y la barra todavía tiene ocho partes.','Three stay shaded and the bar still has eight pieces.'),bars(8,[ok(3)])),
     row(pair('Resta los números de arriba y deja el 8 abajo.','Subtract the top numbers and keep 8 on the bottom.'),null,equation([[6,'−',3],8])),
     row(pair('Seis octavos menos tres octavos son tres octavos.','Six eighths minus three eighths equals three eighths.'),null,equation([6,8],'−',[3,8],'=',[3,8]))
    ]
   }
  ]
 });
})();
