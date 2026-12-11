'use strict';
(() => {
  const ink = '#533653';
  const paper = '<rect x="14" y="8" width="72" height="68" rx="9" fill="#fff9ee" stroke="#c8aace" stroke-width="1.6"/>';
  const lessonLines = '<path d="M35 21h30M28 33h38m-38 9h44M28 55h36m-36 9h42" fill="none" stroke="#695875" stroke-width="2.6" stroke-linecap="round"/>';
  const titleArt = paper+'<rect x="28" y="15" width="44" height="12" rx="4" fill="#ffcd70"/>'+lessonLines+'<path d="m80 16 3 3 5-6" fill="none" stroke="#b66b28" stroke-width="2" stroke-linecap="round"/>';
  const verseArt = paper+'<rect x="22" y="28" width="51" height="10" rx="4" fill="#b6e8fa"/>'+lessonLines+'<path d="M78 33h8" stroke="#28809f" stroke-width="3" stroke-linecap="round"/>';
  const stanzaArt = paper+'<rect x="22" y="27" width="55" height="20" rx="5" fill="#d9baf1"/>'+lessonLines+'<path d="M81 28h4v19h-4" fill="none" stroke="#8a49a4" stroke-width="2" stroke-linecap="round"/>';
  const sound = (left, right, kind) => {
    const fill = kind === 'all' ? '#f1cf8e' : kind === 'vowels' ? '#c6e5ad' : '#e5def1';
    const line = kind === 'none' ? '<path d="m45 54 10 10m0-10L45 64" stroke="#8f4775" stroke-width="2.8" stroke-linecap="round"/>' :
      '<path d="M44 57h12m-12 5h12" stroke="#6b5387" stroke-width="2.5" stroke-linecap="round"/>';
    return '<path d="M13 18h30a8 8 0 0 1 8 8v7a8 8 0 0 1-8 8H27l-7 7v-7h-7a8 8 0 0 1-8-8v-7a8 8 0 0 1 8-8Z" fill="#fff" stroke="#c7a5cf" stroke-width="1.5"/>'+
      '<path d="M58 18h30a8 8 0 0 1 8 8v7a8 8 0 0 1-8 8h-7v7l-7-7H58a8 8 0 0 1-8-8v-7a8 8 0 0 1 8-8Z" fill="#fff" stroke="#c7a5cf" stroke-width="1.5"/>'+
      '<rect x="10" y="24" width="35" height="12" rx="3" fill="'+fill+'"/><rect x="56" y="24" width="35" height="12" rx="3" fill="'+fill+'"/>'+
      '<g fill="'+ink+'" stroke="none" font-family="system-ui,sans-serif" font-weight="800" font-size="10" text-anchor="middle"><text x="28" y="33">'+left+'</text><text x="74" y="33"'+(right.length>5?' font-size="7.3"':'')+'>'+right+'</text></g>'+line;
  };
  const question = (es,en,options,answer,hint,why)=>({prompt:[es,en],options,answer,hint,why});
  Object.assign(window.richLessons ||= {}, {
    spanish:{
      discover:[
        'Imagina que un poema es un jardín. El título es el letrero con su nombre. Cada verso es una línea. Una estrofa junta varios versos, como un grupo de flores. Y al final de algunos versos, dos palabras suenan parecido: ¡eso es una rima!',
        'Imagine that a poem is a garden. Its title is the sign with its name. Each verse is one line. A stanza groups lines together like a bunch of flowers. At the ends of some lines, two words sound alike. That is a rhyme!'
      ],
      bank:[
        {en:'Title',es:'Título',art:titleArt},
        {en:'One line (verse)',es:'Verso',art:verseArt},
        {en:'Stanza',es:'Estrofa',art:stanzaArt},
        {en:'Full rhyme',es:'Rima consonante',art:sound('SOL','CARACOL','all')},
        {en:'Vowel rhyme',es:'Rima asonante',art:sound('A · A','A · A','vowels')},
        {en:'No rhyme',es:'No rima',art:sound('SOL','MAR','none')},
      ],
      connect:[
        'En el poema, señala el título, una línea y un grupo entero. Luego di «sol, caracol»: desde la vocal fuerte, todo suena igual, ol. Es consonante. Di «casa, rama»: desde la vocal fuerte solo coinciden las vocales, a y a. Es asonante.',
        'In the poem, point to the title, one line, and a whole group. Then say the Spanish words sol and caracol: all the sounds from the last stressed vowel match, ol. That is a full rhyme. In casa and rama, only the vowels match, a and a. That is a vowel rhyme.'
      ],
      poem:{
        title:['El jardín de la luna','The Moon Garden'],
        stanzas:[
          [['En el jardín brilla el sol,','Through the gate the sunshine glows,'],['por el caminito va un caracol.','Down the trail a small snail goes.']],
          [['Una ardilla sale de su casa,','A squirrel peeks out from her home,'],['y da un saltito sobre la rama.','Then hops along a branch to roam.']],
        ],
        caption:[
          'En español, la primera estrofa tiene rima consonante (sol / caracol) y la segunda, asonante (casa / rama).',
          'Listen to the Spanish version for the contrast: sol / caracol is a full rhyme; casa / rama is a vowel rhyme.'
        ],
      },
      practice:[
        question('¿Cuál dibujo señala el nombre que va arriba del poema?','Which picture points to the poem’s name at the top?',[1,0,2],0,
          ['Busca la marca más alta de la hoja.','Look for the highlight at the very top.'],['El título dice cómo se llama el poema.','The title tells you the name of the poem.']),
        question('Si señalas solo una línea del poema, ¿qué estás señalando?','What are you pointing to if you pick just one line of the poem?',[2,0,1],1,
          ['Busca una sola rayita marcada.','Look for just one marked line.'],['Cada línea del poema se llama verso.','One line of the poem is called a verse.']),
        question('¿Qué dibujo marca todo un grupito de líneas?','Which picture marks a whole group of lines?',[2,1,0],2,
          ['Busca dos líneas juntitas dentro del mismo color.','Look for two lines together inside one highlight.'],['Ese grupo de versos es una estrofa.','That group of lines is a stanza.']),
      ],
      challenge:[
        question('Imagina un poema que se llama «Mi cometa». ¿Qué parte del poema es «Mi cometa»?','Imagine a poem called “My Kite.” What part of the poem is “My Kite”?',[2,0,1],0,
          ['«Mi cometa» es el nombre, como el letrero del jardín.','“My Kite” is its name, like the sign on a garden gate.'],['«Mi cometa» es el título.','“My Kite” is the title.']),
        question('«Mi cometa vuela alto» ocupa una sola línea. ¿Cómo se llama esa parte?','“My kite flies high” takes up one line. What is that part called?',[0,2,1],1,
          ['Es una línea sola, no un grupo.','It is one line, not a group.'],['Una línea sola es un verso.','One line by itself is a verse.']),
        question('Ves tres líneas juntas antes de un espacio en blanco. ¿Cómo se llama ese grupo?','You see three lines together before a blank space. What is that group called?',[2,1,0],2,
          ['Imagina las tres líneas como un ramillete.','Imagine the three lines as a bunch of flowers.'],['Una estrofa puede tener tres versos, u otra cantidad.','A stanza can have three lines or a different number.']),
        question('Di «luna, cuna». Escucha «una» en las dos. ¿Qué tipo de rima es?','Say luna and cuna in Spanish. Listen for una in both. What kind of rhyme is it?',[4,5,3],3,
          ['Desde la u fuerte, también coincide la n.','From the stressed u, the n also matches.'],['Coinciden todos los sonidos de «una»: es rima consonante.','Every sound in una matches: that is a full rhyme.']),
        question('Di «gato, sapo». Coinciden a y o, pero la t y la p son distintas. ¿Qué tipo de rima es?','Say gato and sapo in Spanish. The a and o match, but t and p do not. What kind of rhyme is it?',[3,4,5],4,
          ['Oye las vocales a y o. Son lo único igual desde la a fuerte.','Listen to a and o. Only those vowels match from the stressed a.'],['Coinciden solo las vocales: es rima asonante.','Only the vowels match: that is a vowel rhyme.']),
      ],
    },
  });
})();
