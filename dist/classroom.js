'use strict';
const $=(selector)=>document.querySelector(selector);
const params=new URLSearchParams(location.search);
const get=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
const put=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{}};
if(location.hash==='#clase'||location.hash==='#inicio'){
 location.replace('north-pole.html'+location.search+location.hash);
}
let lang=params.get('lang')||get('classroom-language','es');if(lang!=='en')lang='es';
const s=subjects.find(x=>x.id===params.get('lesson')&&x.steps)||null;
const rich=s&&window.richLessons?.[s.id];
let page=0,question=0,pick=-1,solved=false,finished=false,showChoices=false,hotspot=-1;
function t(es,en){return lang==='en'?en:es}
function line(pair){return t(pair[0],pair[1])}
function e(x){return String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
const home=()=> './?lang='+lang;
const lesson=(x)=>x.id==='english'?'north-pole.html?lang='+lang:x.id==='math'?'matematicas.html?lang='+lang:'?lesson='+x.id+'&amp;lang='+lang;
function button(act,label,cls='outline',extra=''){return '<button type="button" class="'+cls+'" data-do="'+act+'" '+extra+'>'+e(label)+'</button>'}
function audioBtn(){return button('speak',t('🔊 Escuchar este paso','🔊 Hear this step'))}
function illustration(){
 if(s.id==='math'){
   let ticks='';for(let i=0;i<=8;i++){const x=36+i*55;ticks+='<path d="M'+x+' 87v21" stroke="#315963" stroke-width="3"/><text x="'+x+'" y="130" text-anchor="middle" font-size="19" fill="#234551" font-weight="700">'+i+'</text>'}
   return '<figure class="class-fig"><svg viewBox="0 0 514 149" role="img" aria-label="'+t('Lápiz de 0 a 5 centímetros','Pencil from 0 to 5 centimeters')+'" xmlns="http://www.w3.org/2000/svg"><rect x="13" y="81" width="478" height="58" rx="12" fill="#fff7c9"/><path d="M36 42q0-5 6-5h250l19 12-19 12H42q-6 0-6-5z" fill="#dd826f" stroke="#794965" stroke-width="3"/><path d="M291 37v24l20-12z" fill="#f9dca6"/><circle cx="307" cy="49" r="3" fill="#473d53"/><path d="M36 64v17m275-17v17" stroke="#215750" stroke-width="2" stroke-dasharray="4 3"/>'+ticks+'<text x="470" y="123" font-size="16" fill="#234551">cm</text></svg><figcaption>'+t('El lápiz empieza en 0 y termina en 5.','The pencil starts at 0 and ends at 5.')+'</figcaption></figure>';
 }
 if(s.id==='spanish'){
   return '<figure class="class-fig"><div class="poem-grid" lang="'+lang+'"><p class="poem-name">🏷 '+t('El jardín de luna','The Moon Garden')+'</p><p>🌞 '+t('En mi jardín brilla el sol,','The sunshine warms my garden wall,')+'<br>'+t('por el camino va un caracol.','I watch a little snail crawl.')+'</p><p>🌙 '+t('Cuando se asoma la luna,','When up above the moonlight gleams,')+'<br>'+t('una flor sueña en su cuna.','A flower settles into dreams.')+'</p></div><figcaption>'+t('Dos grupos de versos, separados por un espacio.','Two groups of lines, separated by a space.')+'</figcaption></figure>';
 }
 if(s.id==='science'){
   return '<figure class="class-fig"><div class="plant-visual"><span>☀️ '+t('Luz','Light')+'</span> + <span>💧 '+t('Agua','Water')+'</span> + <span>💨 '+t('Dióxido de carbono','Carbon dioxide')+'</span><span aria-hidden="true">→</span><span>🌿 '+t('Hoja','Leaf')+'</span></div><figcaption>'+t('Con estos ingredientes, la planta fabrica azúcar y libera oxígeno.','With these ingredients, the plant makes sugar and releases oxygen.')+'</figcaption></figure>';
 }
 return '<figure class="class-fig"><div class="mini-map" role="img" aria-label="'+t('El parque está arriba de la casa y la biblioteca a la derecha.','The park is above the house and the library is to the right.')+'"><span>🌳</span><span>🌷</span><span>🌼</span><span>🏠</span><span>🛣️</span><span>📚</span><span>🌻</span><span>🛣️</span><span>🌷</span></div><figcaption>🌳 '+t('Parque','Park')+' · 🏠 '+t('Casa','House')+' · 📚 '+t('Biblioteca','Library')+'</figcaption></figure>';
}
function renderHome(){
 const done=get('classroom-done',[]), north=get('northpole-v1',{done:[]});
 const locations=[[48,32],[25,56],[52,76],[71,36],[75,65]];
 const worldMap='<nav class="game-map-frame" aria-label="'+t('Mapa de las misiones','Mission map')+'"><img class="game-map" src="game-map.svg" alt="" width="680" height="490">'+subjects.map((x,i)=>'<a class="map-spot '+x.theme+'" href="'+lesson(x)+'" aria-label="'+e(line(x.title))+'" style="--map-x:'+locations[i][0]+'%;--map-y:'+locations[i][1]+'%"><span aria-hidden="true">'+(i+1)+'</span><span class="map-spot-label" aria-hidden="true">'+e(line(x.title))+'</span></a>').join('')+'</nav>';

 const waiting=window.Recall?.items().length||0;
 const review='<aside class="review-shortcut"><div><b>'+t('Mi repaso','My review')+'</b><p>'+ (waiting?t('Practica de nuevo las preguntas que te costaron.','Try the questions that felt tricky again.'):t('Aquí aparecerán las preguntas que te cuesten.','Questions that feel tricky will appear here.'))+'</p></div><a class="outline" href="repaso.html?lang='+lang+'">'+t('Abrir mi repaso','Open my review')+'</a></aside>';
 const cards=subjects.map((x,i)=>'<a class="subject-card '+x.theme+'" href="'+lesson(x)+'"><span class="game-marker" aria-hidden="true">'+(i+1)+'</span><span class="zone-illustration" aria-hidden="true"><svg viewBox="0 0 120 90" aria-hidden="true" focusable="false"><use href="game-badges.svg#'+x.id+'"></use></svg></span><span class="eyebrow">'+t('MISIÓN ','MISSION ')+(i+1)+' · '+e(line(x.name))+'</span><strong>'+e(line(x.title))+'</strong><small>'+e(line(x.blurb))+'</small><small class="eta">'+(x.id==='math'?t('A tu ritmo','At your pace'):x.time+' min')+((x.id==='english'?Array.isArray(north.done)&&north.done.length===5:x.id==='math'?get('angelique-math-route-v1',{}).unlocked===8:Array.isArray(done)&&done.includes(x.id))?' · '+t('Lista ✓','Done ✓'):'')+'</small><span class="start-chip">'+t('Entrar a la misión','Open mission')+'</span></a>').join('');
 return '<section class="class-hero game-hero" aria-labelledby="hero-title"><div class="game-hero-copy"><div class="eyebrow"><span aria-hidden="true">✦</span>'+t('MI AULA BILINGÜE','MY BILINGUAL CLASSROOM')+'</div><h1 id="hero-title">'+t('La clase de Angelique','Angelique’s Class')+'</h1><p>'+t('En cada misión: lee y escucha, mira un ejemplo, practica y prueba qué recuerdas sin mirar.','In each mission: read and listen, see an example, try it, then see what you remember without looking.')+'</p><div class="game-hero-actions"><a class="primary" href="'+lesson(subjects[0])+'">'+t('Empezar: Misión Polo Norte','Start: North Pole Mission')+'</a> <a class="outline home-catalog" href="'+lesson(subjects[0])+'&amp;catalog=1">'+t('📖 Banco de palabras','📖 Word bank')+'</a></div></div>'+worldMap+'</section>'+review+'<section class="mission-board" aria-labelledby="subjects-title"><h2 class="subject-heading" id="subjects-title">'+t('Mis cinco misiones','My five missions')+'</h2><p class="subject-lead">'+t('Puedes empezar por la primera o escoger lo que quieras practicar hoy.','Start with lesson one or pick what you want to practice today.')+'</p><div class="subject-grid">'+cards+'</div></section>';
}
function lessonHeader(){
 return '<div class="class-nav"><a href="'+home()+'">'+t('⌂ Todas las materias','⌂ All subjects')+'</a><b>'+s.time+' min</b></div><div class="lesson-intro '+s.theme+'"><div class="eyebrow">'+s.icon+' '+e(line(s.name))+'</div><h1>'+e(s.id==='math'?t('El reto de la regla','The ruler challenge'):line(s.title))+'</h1><p>'+e(s.id==='math'?t('Mide objetos con centímetros.','Measure objects in centimeters.'):line(s.blurb))+'</p></div>';
}
const explore={
 spanish:[
  ['Título','Title','Es el nombre del poema: El jardín de luna.','It names the poem: The Moon Garden.'],
  ['Verso','Verse','Una sola línea. Por ejemplo: En mi jardín brilla el sol.','One line. For example: The sunshine warms my garden wall.'],
  ['Estrofa','Stanza','Un grupo de versos. En el poema, cada recuadro blanco con dos versos es una estrofa.','A group of lines. In the poem, each white box with two lines is a stanza.']
 ],
 science:[
  ['☀️ Luz','☀️ Light','La luz del Sol da energía a la hoja.','Sunlight gives the leaf energy.'],
  ['💧 Agua','💧 Water','Las raíces toman agua del suelo.','Roots take up water from the soil.'],
  ['🍃 Hoja','🍃 Leaf','La hoja usa luz, agua y dióxido de carbono para fabricar azúcar.','The leaf uses light, water, and carbon dioxide to make sugar.']
 ],
 social:[
  ['🏠 Casa','🏠 House','Empieza aquí. Pon un dedo sobre la casa.','Start here. Put one finger on the house.'],
  ['🌳 Parque','🌳 Park','Desde la casa, mueve el dedo una casilla hacia arriba.','From the house, move your finger one square up.'],
  ['📚 Biblioteca','📚 Library','Desde la casa, mueve el dedo dos casillas hacia la derecha.','From the house, move your finger two squares right.']
 ]
};
function tryVisual(){
 const list=explore[s.id];if(!list)return '';
 return '<div class="explore"><p>'+t('Toca un botón y busca la pista en el dibujo.','Tap a button and find the clue in the picture.')+'</p><div class="actions">'+list.map((x,i)=>button('hot-'+i,t(x[0],x[1]),'outline','aria-pressed="'+(i===hotspot)+'"')).join('')+'</div>'+(hotspot>=0?'<p class="focus-lead" role="status">'+e(t(list[hotspot][2],list[hotspot][3]))+'</p>':'')+'</div>';
}
function step(){
 const row=s.steps[page], tip={spanish:['Señala un verso y luego una estrofa completa.','Point to one line, then to a whole stanza.'],science:['Señala quién toma agua y quién recibe luz.','Point to what takes in water and what receives light.'],social:['Pon el dedo en la casa y muévelo hasta la biblioteca.','Place your finger on the house and move it to the library.'],math:['Señala el cero antes de medir.','Point to zero before you measure.']}[s.id];
 return '<div class="eyebrow">'+t('PASO ','STEP ')+(page+1)+' / 4 · '+t(['APRENDE','MIRA UN EJEMPLO','PRUEBA TÚ'][page],['LEARN','SEE AN EXAMPLE','YOUR TURN'][page])+'</div><h2 id="step-title" tabindex="-1">'+e(t(row[0],row[1]))+'</h2><p class="lead readable">'+e(t(row[2],row[3]))+'</p>'+((page===1||page===2)?illustration():'' )+(page===1?'<div class="practice-cue"><p>'+e(line(tip))+'</p></div>'+tryVisual():'')+'<div class="actions">'+audioBtn()+'</div>'+(page===0&&lang==='en'&&window.classScripts?.[s.id]?'<div class="read-hear"><details><summary>Read along with the audio</summary><p>'+e(window.classScripts[s.id])+'</p></details></div>':'')+'<div class="exit">'+(page?button('prev',t('Anterior','Back')):'<span></span>')+button('next',page===2?t('Ir al reto','Go to the quiz'):t('Siguiente paso','Next step'),'primary')+'</div>';
}
function quiz(){
 if(finished)return '<div class="finish"><h2 id="step-title" tabindex="-1">⭐ '+t('¡Lección terminada!','Lesson complete!')+'</h2><p>'+e(line(s.badge))+'</p><div class="actions"><a class="primary" href="'+home()+'">'+t('Elegir otra materia','Pick another subject')+'</a>'+button('again',t('Repetir el reto','Try the quiz again'))+'</div></div>';
 const q=s.qs[question], answer=q[4];
 const options=t(q[2],q[3]).map((x,i)=>button('pick-'+i,x,'option '+(solved&&i===answer?'correct':pick===i?'wrong':''),solved?'disabled':'')).join('');
 const feedback=pick<0?'':solved?t('¡Lo lograste! ','You got it! ')+t(q[5],q[6]):t('Todavía no. Pista: ','Not yet. Hint: ')+t(q[5],q[6]);
 return '<div class="eyebrow">'+t('PASO 4 / 4 · RETO','STEP 4 / 4 · QUIZ')+'</div><p class="chip">'+t('Pregunta ','Question ')+(question+1)+' / '+s.qs.length+'</p><h2 id="step-title" tabindex="-1">'+e(t(q[0],q[1]))+'</h2>'+(s.id==='spanish'&&question===1||s.id==='social'&&question===2?illustration():'')+ '<div class="actions">'+audioBtn()+'</div>'+(!showChoices?'<div class="memory"><p>'+t('Di tu respuesta en voz alta antes de ver las opciones.','Say your answer out loud before you see the choices.')+'</p>'+button('choices',t('Ya pensé: ver opciones','I thought of an answer: show choices'),'primary')+'</div>':'<div class="choice-grid">'+options+'</div>')+'<p id="feedback" class="feedback '+(solved?'yay':'try')+'">'+e(feedback)+'</p><div class="exit">'+button('prev',t('Volver a practicar','Back to practice'))+(solved?button('next-q',question+1===s.qs.length?t('Terminar','Finish'):t('Siguiente pregunta','Next question'),'primary'):'')+'</div>';
}
function draw(focus=false){
 document.documentElement.lang=lang;
 $('#brand').textContent=t('La clase de Angelique','Angelique’s Class');
 $('#home-link').setAttribute('href',home());
 $('#foot').textContent=t('A tu ritmo, un paso a la vez.','One step at a time, at your pace.');
 $('#method-link').href=lang==='en'?'metodo.html#english':'metodo.html#espanol';$('#method-link').textContent=t('Cómo aprendemos · guía para familias','How we learn · family guide');
 document.querySelectorAll('[data-language]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.language===lang)));
 if(rich){
  document.body.classList.add('rich-active');const opener=$('#rich-open');opener.hidden=false;opener.textContent=t('📖 Banco visual','📖 Visual bank');
  $('#main').innerHTML=window.richClass.render(s,rich,lang);return;
 }
 $('#main').innerHTML=s?'<div class="class-step">'+lessonHeader()+'<section class="panel '+s.theme+'" aria-labelledby="step-title">'+Guide.cues(t,page)+(page===3?quiz():step())+'</section><p class="sr" role="status" id="notice"></p></div>':renderHome();
 if(focus&&s){$('#step-title').focus({preventScroll:true});window.scrollTo({top:0,behavior:'auto'});}
}
function stop(){Guide.stop()}
function listen(){
 const text=page===3?t(s.qs[question][0],s.qs[question][1]):t(s.steps[page][2],s.steps[page][3]);
 const filename=page===3?'quiz-'+question:'step-'+page;
 const path=lang==='en'?(window.voiceClips?.[s.id+'-'+filename]||null):null;
 Guide.play(path,text,lang);
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('button');if(!b)return;
 if(b.dataset.language){
  stop();lang=b.dataset.language;put('classroom-language',lang);params.set('lang',lang);history.replaceState(null,'','?'+params.toString());draw();$('[data-language="'+lang+'"]').focus();return;
 }
 if(rich&&window.richClass.onClick(b,draw))return;
 if(!s)return;
 const act=b.dataset.do;if(!act)return;
 if(act==='speak'){listen();return}
 stop();
 if(act.startsWith('hot-')){hotspot=Number(act.slice(4));draw();$('[data-do='+act+']').focus();return}
 if(act==='next'){hotspot=-1;page=Math.min(3,page+1);draw(true);return}
 if(act==='prev'){hotspot=-1;showChoices=solved;page=Math.max(0,page-1);draw(true);return}
 if(act==='choices'){showChoices=true;draw();$('[data-do=pick-0]').focus();return}
 if(act==='again'){showChoices=false;question=0;pick=-1;solved=false;finished=false;draw(true);return}
 if(act.startsWith('pick-')&&!solved){
  pick=Number(act.slice(5));solved=pick===s.qs[question][4];draw();
  $('#notice').textContent=$('#feedback').textContent;
  $(solved?'[data-do=next-q]':'[data-do="'+act+'"]').focus();return;
 }
 if(act==='next-q'&&solved){
  question++;solved=false;pick=-1;showChoices=false;
  if(question===s.qs.length){
    finished=true;const prev=get('classroom-done',[]);put('classroom-done',[...new Set([...(Array.isArray(prev)?prev:[]),s.id])]);
  }
  draw(true);
 }
});
draw();
