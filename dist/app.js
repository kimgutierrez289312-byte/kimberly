'use strict';
const qs=(s)=>document.querySelector(s);
const stages=[
 ['🎬','Escucha','Listen','4','Escucha y busca','Listen and spot','Mira el video una vez sin cantar. Cuando veas un trineo, haz como si sujetaras sus riendas.','Watch once without singing. When you spot a sleigh, pretend to hold its reins.'],
 ['🎒','Palabras','Words','5','Tu mochila de palabras','Pack your word bag','Escucha una palabra, repítela y mira qué significa. Empieza con las primeras cuatro y luego explora las demás.','Hear a word, repeat it, and check what it means. Start with the first four, then explore the rest.'],
 ['👏','Rimas','Rhymes','5','Detective de rimas','Rhyme detective','Las rimas son ecos al final. Primero escucha. Después di la palabra que falta antes de destapar la pista.','Rhymes are echoes at the end of words. Listen first. Then say the missing word before revealing the clue.'],
 ['🎤','Canta','Sing','6','Canta con pistas','Sing with clues','Usa las pistas como si fueran seis postales. Cada dibujo te recuerda una escena que puedes imaginar antes de cantar.','Use the clues like six postcards. Each picture reminds you of a scene to picture before singing.'],
 ['⭐','Reto','Challenge','5','Escucha y encuentra','Listen and find','Escucha una palabra en inglés. Toca el dibujo que va con ella.','Listen to a word in English. Tap the picture that matches.']
];
const saved=()=>{try{return JSON.parse(localStorage.getItem('northpole-v1'))||{}}catch{return {}}};
const old=saved(), params=new URLSearchParams(location.search), requestedLang=params.get('lang'); let lang=requestedLang==='en'||requestedLang==='es'?requestedLang:old.lang==='en'?'en':'es', stage=0, completed=new Set(Array.isArray(old.done)?old.done.filter(x=>Number.isInteger(x)&&x>=0&&x<5):[]);
const direct=location.hash==='#clase';
if(!direct&&!location.hash&&completed.size&&completed.size<5){stage=[0,1,2,3,4].find(i=>!completed.has(i))??0}
if(params.get('step')==='5')stage=4;
const rounds=[
 {word:2,pictures:[10,2,13]},
 {word:4,pictures:[4,1,7]},
 {word:9,pictures:[0,11,9]},
 {word:10,pictures:[8,10,4]},
 {word:13,pictures:[13,6,2]},
 {word:14,pictures:[9,11,14]},
 {word:5,pictures:[14,5,3],kind:'rhyme',soundWord:4,
  hint:['Fíjate en el último sonido de «toy» (no en la primera letra).','Listen to the last sound in “toy,” not the first letter.'],
  why:['¡Sí! «Toy» y «boy» terminan con el mismo sonido.','Yes! “Toy” and “boy” end in the same sound.']},
 {word:13,pictures:[13,2,14],kind:'label',
  hint:['Es el insecto que hace miel. Busca cómo se dice en inglés.','It is the little insect that makes honey. Look for its English name.'],
  why:['¡Sí! «Bee» es abeja.','Yes! A bee is an “abeja” in Spanish.']},
 {word:9,pictures:[7,11,9],kind:'apply',
  hint:['Piensa dónde quedan los libros juntos y ordenados.','Think of where you could keep books together and tidy.'],
  why:['¡Sí! Puedes poner tus libros en una «shelf» (repisa).','Yes! A shelf is a good place to put your books.']}
];
let flashOpen=false, wi=0, meaning=false, showWord=false, scene=0,reveal=false, qi=0, guessed=-1, solved=false, quizDone=false, video=false, hideCards=false, checks=[false,false,false];
const t=(es,en)=>lang==='es'?es:en;
const save=()=>{try{localStorage.setItem('northpole-v1',JSON.stringify({lang,done:[...completed]}))}catch{}};
const e=(v)=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn=(action,label,cls='outline',extra='')=>'<button class="'+cls+'" type="button" data-action="'+action+'" '+extra+'>'+e(label)+'</button>';
const speaker=(key,label)=>'<button class="outline" type="button" data-audio="'+key+'">'+e(label)+'</button>';
const yt='https://www.youtube.com/watch?v=4qfz6l42Pzk';
const track='https://www.youtube.com/watch?v=qi1NPWjZLPY';
const publisher='https://supersimple.com/song/at-the-north-pole/';
function media(replay=false){
 return '<div class="cine">'+(video?'<iframe title="At the North Pole · Super Simple Songs" src="https://www.youtube-nocookie.com/embed/4qfz6l42Pzk?autoplay=1&amp;rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>':btn('video',t('▶ Reproducir canción','▶ Play the song'),'primary'))+'</div><div class="links"><a href="'+yt+'" target="_blank" rel="noopener noreferrer">'+t('Abrir en YouTube','Open on YouTube')+'</a><a href="'+track+'" target="_blank" rel="noopener noreferrer">'+t('Pista oficial solo audio','Official audio track')+'</a><a href="'+publisher+'" target="_blank" rel="noopener noreferrer">'+t('Letra en la página oficial','Lyrics on the official site')+'</a></div>'+(replay?'':'<div class="box"><h3>'+t('Antes de escuchar','Before you listen')+'</h3><p>'+t('¿Qué cosa llevarías al Polo Norte? Dilo en voz alta. Después busca cuántas escenas raras aparecen en la canción.','What would you take to the North Pole? Say it out loud. Then see how many silly scenes you can spot in the song.')+'</p></div>');
}
function words(){
 return '<section class="catalog-inline" aria-labelledby="inline-catalog-title"><h3 id="inline-catalog-title">'+t('Banco de palabras','Word bank')+'</h3><p>'+catalogIntro()+'</p>'+wordCatalog()+'</section><details class="catalog-flashcards" id="catalog-flashcards" '+(flashOpen?'open':'')+'><summary>'+t('Practicar con una tarjeta a la vez','Practice one card at a time')+'</summary>'+flashcard()+'</details>';
}
function showCatalog(){
 const dialog=qs('#word-catalog');if(dialog.open)return;
 stopAudio();
 qs('#catalog-body').innerHTML=wordCatalog();
 qs('#catalog-info').textContent=catalogIntro();
 dialog.showModal();
 dialog.scrollTop=0;
 qs('#catalog-close').focus({preventScroll:true});
}
function flashcard(){
 const [,en,es]=vocabulary[wi];
 return '<div class="vocab-focus"><span class="chip">'+t('Tarjeta ','Card ')+(wi+1)+' / '+vocabulary.length+'</span>'+catalogDrawing(wi)+'<strong lang="en">'+e(en)+'</strong>'+(meaning?'<span class="translation" lang="es">'+e(es)+'</span>':'')+
 '<div class="actions">'+speaker('word-'+wi,t('Escuchar y repetir','Listen and repeat'))+btn('meaning',meaning?t('Ocultar significado','Hide meaning'):t('Ver significado','Show meaning'),'outline','aria-expanded="'+meaning+'"')+'</div></div>'+
 '<div class="exit">'+(wi?btn('word-back',t('Palabra anterior','Previous word')):'<span></span>')+(wi<vocabulary.length-1?btn('word-next',t('Siguiente palabra','Next word'),'primary'):'<span>'+t('¡Última tarjeta!','Last card!')+'</span>')+'</div>';
}
function rhymes(){
 const [icon,a,b,en,es,newen,newes]=scenes[scene];
 const ids=scenes.map((s,i)=>btn('clue-'+i,s[0],'outline','aria-pressed="'+(scene===i)+'" aria-label="'+t('Escena ','Scene ')+(i+1)+' '+e(s[1])+'"')).join('');
 return '<div class="actions">'+speaker('rhyme',t('🔊 Cómo funcionan las rimas','🔊 Hear how rhymes work'))+'</div><div class="clues">'+ids+'</div><div class="box" id="rhyme-card"><div class="chip">'+t('Escena ','Scene ')+(scene+1)+' / 6</div><p class="pair" lang="en">'+icon+' '+e(a)+' <span aria-hidden="true">·</span> <mark>'+e(reveal?b:'…')+'</mark></p><p>'+e(t(es,en))+'</p><div class="actions">'+speaker('pair-'+scene+(reveal?'':'-first'),reveal?t('🔊 Escuchar las dos','🔊 Hear both'):t('🔊 Escuchar la primera','🔊 Hear the first'))+btn('reveal',reveal?t('Tapar respuesta','Hide answer'):t('Mostrar respuesta','Show answer'),'primary','aria-expanded="'+reveal+'"')+'</div>'+(reveal?'<p>'+t('Otra rima para practicar:','Another rhyme to try:')+' <strong lang="en">'+e(t(newes,newen))+'</strong>.</p>':'')+'</div>';
}
function sing(){
 const tasks=t(['Escuché una vuelta sin cantar.','Canté el título cuando lo escuché.','Intenté seguir las seis escenas sin mirar.'],['I listened once without singing.','I sang the title when I heard it.','I tried the six scenes without looking.']);
 return '<div class="actions">'+speaker('sing',t('🔊 Escuchar el plan','🔊 Hear the plan'))+btn('cards',hideCards?t('Mostrar pistas','Show clues'):t('Tapar pistas','Hide clues'),'outline','aria-expanded="'+(!hideCards)+'"')+'</div>'+
 (hideCards?'<div class="box">🙈 '+t('¿Puedes recordar qué viene después del trineo?','Can you remember what comes after the sleigh?')+'</div>':'<div class="tiles">'+scenes.map(([icon,a,b],i)=>'<article class="tile"><span class="emoji" aria-hidden="true">'+icon+'</span><strong lang="en">'+(i+1)+'. '+a+' · '+b+'</strong>'+speaker('pair-'+i,t('🔊 Escuchar','🔊 Listen'))+'</article>').join('')+'</div>')+
 media(true)+'<ul class="checklist">'+tasks.map((label,i)=>'<li><label><input type="checkbox" data-check="'+i+'" '+(checks[i]?'checked':'')+'> '+label+'</label></li>').join('')+'</ul>';
}
function test(){
 const n=rounds.length, earned=quizDone?n:qi+Number(solved);
 const stars='<div class="challenge-stars" aria-label="'+e(t('Estrellas ganadas: ','Stars earned: ')+earned+' / '+n)+'" role="img">'+rounds.map((_,i)=>'<span aria-hidden="true" class="'+(i<earned?'earned':'')+'">'+(i<earned?'★':'☆')+'</span>').join('')+'</div>';
 if(quizDone)return '<div class="box yay challenge-result">'+stars+'<h3 id="question" tabindex="-1">🏅 '+t('¡Completaste el reto!','You finished the challenge!')+'</h3><p>'+t('Reconociste dibujos, encontraste una rima y usaste palabras en inglés.','You matched pictures, found a rhyme, and used English words.')+'</p><div class="actions"><a class="primary" href="./?lang='+lang+'">'+t('Volver a mis misiones','Back to my missions')+'</a>'+btn('restart',t('Jugar otra vez','Play again'))+'</div></div>';
 const {word,pictures,kind,soundWord,hint,why}=rounds[qi], [,en,es]=vocabulary[word];
 const listens=!kind||kind==='rhyme';
 const cue=vocabulary[soundWord??word][1];
 const prompt=kind==='rhyme'?t('Escucha las palabras. ¿Cuál rima con la primera?','Listen to the words. Which one rhymes with the first?'):
              kind==='label'?t('Mira el dibujo y elige su nombre en inglés.','Look at the picture and pick its name in English.'):
              kind==='apply'?t('¿Dónde podrías poner tus libros en el taller?','Where could you put your books in the workshop?'):
              t('Escucha la palabra y toca el dibujo correcto.','Listen to the word and tap the matching picture.');
 const options=pictures.map(i=>{
  const [,labelEn,labelEs]=vocabulary[i];
  const result=solved&&i===word?'correct':!solved&&i===guessed?'wrong':'';
  if(kind==='label'||kind==='rhyme')return '<button type="button" class="option '+result+'" data-action="answer-'+i+'" lang="en"'+(solved?' disabled':'')+'>'+e(labelEn)+'</button>';
  return '<button type="button" class="picture-option '+result+'" data-action="answer-'+i+'" aria-label="'+e(t(labelEs,labelEn))+'"'+(solved?' disabled':'')+'>'+catalogDrawing(i)+(result?'<span class="picture-mark" aria-hidden="true">'+(result==='correct'?'✓':'×')+'</span>':'')+'</button>';
 }).join('');
 const tools=listens?'<div class="actions challenge-tools">'+speaker(kind==='rhyme'?'rhyme-check':'word-'+word,kind==='rhyme'?t('🔊 Escuchar las 4 palabras','🔊 Hear the 4 words'):t('🔊 Escuchar palabra','🔊 Hear the word')).replace('class="outline"','class="primary"')+
  (!solved?btn('read-word',showWord?t('Ocultar palabra','Hide the word'):t('Leer palabra','Read the word'),'outline','aria-expanded="'+showWord+'" aria-controls="challenge-word"'):'')+'</div>'+
  '<p class="challenge-word" id="challenge-word"'+(showWord&&!solved?'':' hidden')+' lang="en">'+e(cue)+'</p>':'';
 const card=kind==='label'?'<div class="challenge-word" role="img" aria-label="'+e(t('Dibujo de una abeja','Picture of a bee'))+'">'+catalogDrawing(word)+'</div>':'';
 const feedback=solved?(why?e(t(...why)):t('¡Sí! ','Yes! ')+'<strong lang="en">'+e(en)+'</strong> = <span lang="es">'+e(es)+'</span>.'):
    guessed>=0?(hint?e(t(...hint)):t('Casi. Escucha otra vez o prueba con otro dibujo.','Not quite. Listen again or try another picture.')):'';
 const choices=kind==='label'||kind==='rhyme'?'choice-grid':'picture-choices';
 return '<section class="listen-challenge" aria-label="'+t('Juego de vocabulario y rimas','Vocabulary and rhyme game')+'"><div class="challenge-meter"><span class="chip">'+t('Ronda ','Round ')+(qi+1)+' '+t('de','of')+' '+n+'</span>'+stars+'</div>'+
 '<h3 id="question" class="challenge-prompt" tabindex="-1">'+e(prompt)+'</h3>'+tools+card+'<div class="'+choices+'">'+options+'</div>'+
 '<p class="feedback '+(solved?'yay':'try')+'" id="challenge-feedback">'+feedback+'</p>'+
 (solved?btn('nextq',qi===n-1?t('Terminar reto','Finish the challenge'):qi>=5?t('Siguiente ronda','Next round'):t('Siguiente palabra','Next word'),'primary'):'')+'</section>';
}
function noteChallengeMistake(round){
 const {word,pictures,kind,soundWord,hint,why}=round, [,en,es]=vocabulary[word];
 let prompt=['¿Qué dibujo corresponde a «'+en+'»?','Which picture matches “'+en+'”?'];
 if(kind==='rhyme'){
  const cue=vocabulary[soundWord][1];
  prompt=['¿Qué palabra rima con «'+cue+'»?','Which word rhymes with “'+cue+'”?'];
 }else if(kind==='label'){
  prompt=['¿Cómo se dice «'+es+'» en inglés?','What is the English word for “'+es+'”?'];
 }else if(kind==='apply'){
  prompt=['¿Dónde podrías poner tus libros en el taller?','Where could you put your books in the workshop?'];
 }
 const usesText=kind==='label'||kind==='rhyme';
 const options=pictures.map(i=>{
  const [,english,spanish]=vocabulary[i];return usesText?[english,english]:[spanish,english];
 });
 try{
  window.Recall?.note?.('english','north-'+(kind||'vocab')+'-'+word,{
   prompt, options, icons:usesText?null:pictures.slice(), answer:pictures.indexOf(word),
   hint:hint||['Escucha la palabra en inglés otra vez.','Listen to the English word again.'],
   why:why||['«'+en+'» significa «'+es+'».','“'+en+'” means “'+es+'” in Spanish.'],
   ...(!kind||kind==='rhyme'?{audio:'word-'+(soundWord??word)}:{})
  });
 }catch{/* Review is optional and must not interrupt a retry. */}
}

function progress(){
 qs('#progress').value=completed.size;qs('#progress-label').textContent=completed.size+' / 5 '+t('completadas','complete');
}
function draw(){
 document.documentElement.lang=lang;const home=qs('#class-home');if(home)home.href='./?lang='+lang;
 document.querySelectorAll('[data-copy]').forEach(el=>{const [es,en]=el.dataset.copy.split('|');el.textContent=t(es,en)});
 document.querySelectorAll('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===lang)));
 qs('#stops').innerHTML=stages.map((s,i)=>'<button type="button" class="stop '+(completed.has(i)?'done':'')+'" data-stage="'+i+'" '+(i===stage?'aria-current="step"':'')+'><b class="mission-num" aria-hidden="true">'+(i+1)+'</b> '+e(t(s[1],s[2]))+'</button>').join('');
 const row=stages[stage], content=[()=>media(),words,rhymes,sing,test][stage]();
 const lines=t([
  ['Busca un trineo que se desliza en la nieve.','Imagina que tú lo manejas.','Reproduce el video y haz el gesto cuando veas el trineo.'],
  ['Mira los dibujos del banco de palabras.','Toca Escuchar y repite en inglés.','¿Quieres jugar sin ver el significado? Abre la práctica con tarjetas.'],
  ['Una rima es como un eco al final de dos palabras.','Escucha la primera palabra. Di la que falta.','Destapa la respuesta y escucha si los finales suenan igual.'],
  ['Escucha una vuelta sin cantar.','Canta el título cuando lo oigas y sigue las imágenes.','Tapa las pistas e inténtalo otra vez.']
 ],[
  ['Look for a sleigh that slides on snow.','Pretend you are driving it.','Play the video and hold your pretend reins when you see the sleigh.'],
  ['Look at the pictures in the word bank.','Tap Listen and repeat the word in English.','Want to practice with the meaning hidden? Open the flashcards.'],
  ['A rhyme is like an echo at the end of two words.','Hear the first word. Say the missing word.','Reveal the answer and listen for the matching ends.'],
  ['Listen once without singing.','Sing the title when you hear it and follow the pictures.','Hide the clues and try again.']
 ])[stage];
 qs('#panel').innerHTML='<div class="eyebrow">'+t('PASO ','STEP ')+(stage+1)+' / 5</div><h2 class="panel-title" id="mission-title" tabindex="-1">'+row[0]+' '+e(t(row[4],row[5]))+'</h2>'+(stage===4?'':'<div class="read-hear"><ol class="mini-instructions">'+lines.map(x=>'<li>'+e(x)+'</li>').join('')+'</ol>'+speaker('guide-'+stage,t('🔊 Escuchar la guía','🔊 Hear the guide'))+(lang==='en'&&window.guideScripts?.[stage]?'<details><summary>Read along with the audio</summary><p>'+e(window.guideScripts[stage])+'</p></details>':'')+'</div>')+content+'<div class="exit">'+(stage?btn('prev',t('Paso anterior','Previous step')):'<span></span>')+(stage<4?btn('next',t(['Ya escuché: ver palabras','Ya practiqué: ir a las rimas','Ya rimé: ir a cantar','Ya canté: ir al reto'][stage],['I listened: go to words','I practiced: go to rhymes','I rhymed: go to singing','I sang: go to the challenge'][stage]),'primary'):'')+'</div>';
 progress();
}
function announce(s){qs('#announcement').textContent=s}
let rhymeAudio=null;
function stopAudio(){
 Guide.stop();
 if(rhymeAudio){clearTimeout(rhymeAudio.timer);rhymeAudio.clip?.pause();rhymeAudio=null;}
}
function playRhymeCheck(){
 const r=rounds[qi];if(r?.kind!=='rhyme')return;
 const ids=[r.soundWord,...r.pictures], sequence={clip:null,timer:null};rhymeAudio=sequence;
 function step(i){
  if(rhymeAudio!==sequence||i===ids.length){if(rhymeAudio===sequence)rhymeAudio=null;return;}
  const path=window.voiceClips?.['word-'+ids[i]];
  const fallback=()=>{if(rhymeAudio!==sequence)return;rhymeAudio=null;Guide.play(null,ids.map(k=>vocabulary[k][1]).join('. '),'en');};
  if(!path){fallback();return;}
  const audio=new Audio(path);sequence.clip=audio;
  audio.addEventListener('ended',()=>{if(rhymeAudio===sequence)sequence.timer=setTimeout(()=>step(i+1),i===0?650:320);},{once:true});
  audio.play().catch(fallback);
 }
 step(0);
}
function play(key){
 stopAudio();
 if(key==='rhyme-check'){playRhymeCheck();return;}

 let txt='', code='en-US',path=window.voiceClips?.[key];
 if(/^word-/.test(key)){txt=vocabulary[Number(key.split('-')[1])]?.[1];path=path||null}
 else if(/^pair-/.test(key)){const row=scenes[Number(key.split('-')[1])];txt=row?row[1]+(key.endsWith('-first')?'':'. '+row[2]):'';path=path||null}
 else if(/^guide-/.test(key)){
   const i=Number(key.split('-')[1]);txt=t(stages[i][6],window.guideScripts?.[i]||stages[i][7]);code=t('es-MX','en-US');path=lang==='en'?path:null;
 }else{const file=key+'-'+lang;txt=passages[file];code=t('es-MX','en-US');path=lang==='en'?window.voiceClips?.[({intro:'guide-0',rhyme:'guide-2',sing:'guide-3'})[key]]:('media/'+file+'.mp3')}
 Guide.play(path,txt,code.slice(0,2));
}
function go(i, scroll=true){stopAudio();if(i!==stage)video=false;stage=i;draw();if(scroll){qs('#clase').scrollIntoView({block:'start'});qs('#mission-title').focus({preventScroll:true});}}
document.addEventListener('change',ev=>{const i=ev.target.dataset.check;if(i!==undefined)checks[Number(i)]=ev.target.checked;});
document.addEventListener('click',ev=>{
 const el=ev.target.closest('button,[data-jump]');if(!el)return;
 if(el.dataset.audio){play(el.dataset.audio);return}
 if(el.dataset.lang){stopAudio();lang=el.dataset.lang;save();draw();qs('[data-lang="'+lang+'"]').focus();return}
 if(el.dataset.stage!==undefined){go(Number(el.dataset.stage));return}
 if(el.dataset.jump!==undefined){ev.preventDefault();go(Number(el.dataset.jump));return}
 const act=el.dataset.action;if(!act)return;
 if(act==='open-catalog'){showCatalog();return}
 if(act==='close-catalog'){qs('#word-catalog').close();return}
 if(act==='next'){completed.add(stage);save();go(stage+1);return}
 if(act==='prev'){go(stage-1);return}
 if(act==='meaning'){flashOpen=true;meaning=!meaning;draw();qs('[data-action=meaning]').focus();return}
 if(act==='word-back'||act==='word-next'){flashOpen=true;stopAudio();wi+=act==='word-next'?1:-1;meaning=false;draw();qs('.vocab-focus').querySelector('button').focus();return}
 if(act==='read-word'&&stage===4&&!solved&&!quizDone){showWord=!showWord;draw();qs('[data-action=read-word]').focus({preventScroll:true});return}
 if(act==='video'){stopAudio();video=true;const cine=qs('.cine');cine.innerHTML='<iframe title="At the North Pole · Super Simple Songs" src="https://www.youtube-nocookie.com/embed/4qfz6l42Pzk?autoplay=1&amp;rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';cine.querySelector('iframe').focus();return}
 if(act.startsWith('clue-')){stopAudio();scene=Number(act.slice(5));reveal=false;draw();qs('[data-action="'+act+'"]').focus();return}
 if(act==='reveal'){reveal=!reveal;draw();qs('[data-action="reveal"]').focus();if(reveal)announce(scenes[scene][1]+', '+scenes[scene][2]);return}
 if(act==='cards'){hideCards=!hideCards;const current=qs('.cine iframe');draw();if(current&&qs('.cine iframe')){qs('.cine iframe').replaceWith(current)}qs('[data-action="cards"]').focus();return}
 if(act.startsWith('answer-')&&stage===4&&!solved&&!quizDone){
  const pick=Number(act.slice(7));
  if(!rounds[qi].pictures.includes(pick))return;
  stopAudio();guessed=pick;solved=pick===rounds[qi].word;
  if(!solved)noteChallengeMistake(rounds[qi]);
  draw();
  announce(qs('#challenge-feedback').textContent);
  qs(solved?'[data-action="nextq"]':'[data-action="'+act+'"]').focus({preventScroll:!solved});return;
 }
 if(act==='nextq'&&stage===4&&solved){
  stopAudio();qi++;showWord=false;solved=false;guessed=-1;announce('');
  if(qi===rounds.length){completed.add(4);quizDone=true;save();}
  draw();qs('#question').focus();return;
 }
 if(act==='restart'&&stage===4&&quizDone){qi=0;showWord=false;solved=false;guessed=-1;quizDone=false;announce('');draw();qs('#question').focus();}

});
qs('#word-catalog').addEventListener('close',()=>{stopAudio();qs('#catalog-open').focus({preventScroll:true});});
document.addEventListener('toggle',ev=>{if(ev.target.id==='catalog-flashcards'&&ev.target.isConnected)flashOpen=ev.target.open;},true);
draw();
if(new URLSearchParams(location.search).get('catalog')==='1')showCatalog();
