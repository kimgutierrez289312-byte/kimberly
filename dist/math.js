'use strict';
const get=q=>document.querySelector(q);
const linkParams=new URLSearchParams(location.search);
const locale=linkParams.get('lang');
let lang=locale==='en'?'en':'es';
const t=(es,en)=>lang==='en'?en:es;
const tr=a=>t(a[0],a[1]);
const key='angelique-math-route-v1';
const forgetShortcut=()=>{if(linkParams.has('topic')){linkParams.delete('topic');linkParams.set('lang',lang);history.replaceState(null,'','?'+linkParams.toString());}};
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,Number.isInteger(x)?x:lo));
function loadState(){try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}}
const old=loadState();
let unlocked=clamp(old.unlocked,0,steps.length), current=clamp(old.current,0,Math.min(unlocked,steps.length-1));
const linkedTopic=Number(linkParams.get('topic'))-1;
const chooseLinked=linkedTopic>=0&&linkedTopic<steps.length&&linkedTopic<=unlocked&&linkedTopic!==current;
if(chooseLinked)current=linkedTopic;
let idx=chooseLinked?0:clamp(old.idx,0,steps[current].practice.length-1);
const lastPractice=()=>steps[current].practice.length-2;
let phase=chooseLinked?0:old.v>=2?clamp(old.phase,0,6):(old.phase===1?2:old.phase===2?(idx>=lastPractice()?4:3):old.phase===3?5:0);
if(phase===3||phase===4)phase=idx>=lastPractice()?4:3;
let examplePart=chooseLinked?0:old.v>=2?clamp(old.examplePart,0,current>=2?12:2):0;
const guidedTopic=()=>current>=2;
const advancedTopic=()=>current>=3&&MathAdvanced.plans(current).length>0;
const advancedPlan=()=>MathAdvanced.plans(current)[exampleVariant]||MathAdvanced.plans(current)[0];
let exampleVariant=chooseLinked?0:current===2?clamp(old.exampleVariant,0,MathSimple.sample.length-1):advancedTopic()?clamp(old.exampleVariant,0,MathAdvanced.plans(current).length-1):old.exampleVariant===1?1:0;
let ribbonView=chooseLinked?0:current===2&&old.v>=4?clamp(old.ribbonView,0,2):0, simpleVoice=false, simpleHelp=null, bankRibbon=0, checkIndex=chooseLinked?0:clamp(old.checkIndex,0,2);
const checks=()=>current===2?ConversionChecks:(window.mathExtraChecks?.[current]||[]);
const exercise=()=>phase===6?checks()[checkIndex]:steps[current].practice[idx];
const conversion=()=>current===2?(exercise()?.conv||MathConversion.parse(tr(exercise()?.prompt||['','']))):null;
const simpleExample=()=>MathSimple.example(exampleVariant,simpleHelp,lang);
const exampleEnd=()=>current===2?simpleExample().length-1:advancedTopic()?advancedPlan().steps.length-1:2;
if(current===2&&phase===1){phase=0;ribbonView=2;}
if((current===2&&phase===2&&old.v<4)||(advancedTopic()&&phase===2&&old.v<5)){exampleVariant=0;examplePart=0;}
examplePart=Math.min(exampleEnd(),examplePart);
if(phase===6&&!checks().length)phase=4;
const notebook=()=>exampleVariant===1&&MathNotebook.lessons[current].alt?MathNotebook.lessons[current].alt:MathNotebook.lessons[current];
let solved=false, previous='', result='', backTo=null;
function saveState(){try{localStorage.setItem(key,JSON.stringify({v:5,unlocked,current,phase:backTo||phase,idx,examplePart,exampleVariant:current===2?Math.min(exampleVariant,MathSimple.sample.length-1):exampleVariant,checkIndex,ribbonView}));if(unlocked===steps.length){const k='classroom-done',prior=JSON.parse(localStorage.getItem(k)||'[]');localStorage.setItem(k,JSON.stringify([...new Set([...(Array.isArray(prior)?prior:[]),'math'])]));}}catch{}}
const esc=v=>String(v).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const btn=(act,label,cls='outline',other='')=>'<button class="'+cls+'" type="button" data-do="'+act+'" '+other+'>'+esc(label)+'</button>';
const voice=(act='speak',label=t('🔊 Escuchar','🔊 Listen'))=>btn(act,label);
const stopVoice=()=>Guide.stop();
function play(txt,path){
 const units=t({km:'kilómetros',hm:'hectómetros',dam:'decámetros',m:'metros',dm:'decímetros',cm:'centímetros',mm:'milímetros',kg:'kilogramos',g:'gramos'},{km:'kilometers',hm:'hectometers',dam:'decameters',m:'meters',dm:'decimeters',cm:'centimeters',mm:'millimeters',kg:'kilograms',g:'grams'});
 const spoken=txt.replace(/\b(km|hm|dam|dm|cm|mm|kg|m|g)\b/g,(_,u)=>units[u]).replace(/(\d) (\d{3})\b/g,'$1$2').replace(/(\d+)\/(\d+)/g,t('$1 sobre $2','$1 over $2')).replaceAll('=',t(' igual a ',' equals ')).replaceAll('<',t(' menor que ',' is less than ')).replaceAll('>',t(' mayor que ',' is greater than ')).replaceAll('→',t(' luego ',' then ')).replaceAll('×',t(' por ',' times ')).replaceAll('÷',t(' dividido entre ',' divided by ')).replaceAll('−',t(' menos ',' minus '));
 Guide.play(path||null,spoken,lang);
}
function simpleFrame(){
 if(current===2)return phase===0?MathSimple.ribbon(ribbonView,lang):simpleExample()[examplePart];
 if(advancedTopic())return phase===0?MathAdvanced.intro(current,lang,mathArt):MathAdvanced.render(advancedPlan().steps[examplePart],lang,mathArt);
 return null;
}
function readSimple(frame=simpleFrame()){
 if(frame)play(frame.text,current===2?window.simpleMathClips?.[lang]?.[frame.key]:null);
}
function voiceToggle(){return btn('simple-voice',t('Escuchar cada paso','Hear every step'),'outline','aria-pressed="'+simpleVoice+'"');}
function simpleControls(){
 return '<div class="simple-sound">'+btn('speak',t('🔊 Escuchar paso','🔊 Listen to this step'))+
  voiceToggle()+'</div>';
}
function simpleLesson(){
 const intro=phase===0, frame=simpleFrame(), page=intro?ribbonView:examplePart, count=intro?3:simpleExample().length;
 const reviewing=!!backTo, done=page===count-1;
 const label=intro?t('La misma cinta','The same ribbon'):t('Un ejemplo','An example');
 const currentStep='<p class="simple-progress">'+label+' · '+t('Paso ','Step ')+(page+1)+' '+t('de','of')+' '+count+'</p>';
 const previous=(page>0||!intro&&!reviewing)?btn(intro?'ribbon-before':'previous-move',t('Anterior','Back')):'<span></span>';
 const next=done?(intro?btn('next-phase',t('Siguiente','Next'),'primary'):btn('next-phase',reviewing?t('Volver a mi pregunta','Back to my question'):t('Empezar la práctica','Start practice'),'primary')):btn(intro?'ribbon-after':'next-move',t('Siguiente','Next'),'primary');
 const more=intro?'<div class="simple-other">'+btn('open-hm',t('Practicar hectómetros (hm)','Practice hectometers (hm)'))+'</div>':'<details class="simple-other"><summary>'+t('Otros ejemplos','Other examples')+'</summary><div class="simple-other-list">'+
   MathSimple.sample.map((x,i)=>btn('example-kind-'+i,tr(x.name),'outline','aria-pressed="'+(i===exampleVariant)+'"')).join('')+(simpleHelp?btn('example-kind-'+MathSimple.sample.length,tr(simpleHelp.name),'outline','aria-pressed="'+(exampleVariant===MathSimple.sample.length)+'"'):'')+'</div></details>';
 const goBack=reviewing&&!done?'<div class="simple-return">'+btn('return-question',t('Volver a mi pregunta','Back to my question'))+'</div>':'';
 return '<section class="simple-math" aria-label="'+label+'">'+currentStep+
  '<h3 id="prompt" class="simple-step-text" tabindex="-1">'+esc(frame.text)+'</h3>'+frame.visual+
  simpleControls()+'<div class="exit simple-navigation">'+previous+next+'</div>'+goBack+more+'</section>';
}
function advancedLesson(){
 const intro=phase===0, plan=advancedPlan(), f=simpleFrame();
 const done=examplePart===exampleEnd(), reviewing=!!backTo;
 const label=intro?t('Descubre','Discover'):t('Paso ','Step ')+(examplePart+1)+' '+t('de','of')+' '+plan.steps.length;
 const alternatives=(!intro&&MathAdvanced.plans(current).length>1)?'<details class="simple-other"><summary>'+t('Otros ejemplos','Other examples')+'</summary><div class="simple-other-list">'+MathAdvanced.plans(current).map((item,i)=>btn('example-kind-'+i,tr(item.name),'outline','aria-pressed="'+(exampleVariant===i)+'"')).join('')+'</div></details>':'';
 const back=intro||(!examplePart&&reviewing)?'<span></span>':btn(examplePart?'previous-move':'back-phase',t('Anterior','Back'));
 const next=intro?btn('next-phase',t('Verlo paso a paso','See it step by step'),'primary'):done?btn('next-phase',reviewing?t('Volver a mi pregunta','Back to my question'):t('Empezar la práctica','Start practice'),'primary'):btn('next-move',t('Siguiente','Next'),'primary');
 const returnBtn=reviewing&&!done?'<div class="simple-return">'+btn('return-question',t('Volver a mi pregunta','Back to my question'))+'</div>':'';
 return '<section class="simple-math advanced-math" aria-label="'+label+'"><p class="simple-progress">'+label+'</p>'+(!intro?'<p class="advanced-walk-title">'+esc(tr(plan.name))+'</p>':'')+'<h3 id="prompt" class="simple-step-text" tabindex="-1">'+esc(f.text)+'</h3>'+f.visual+simpleControls()+'<div class="exit simple-navigation">'+back+next+'</div>'+returnBtn+alternatives+'</section>';
}
const clip=(n)=>window.voiceClips?.['math-'+current+'-'+n+(lang==='es'?'-es':'')];
function bankCards(){
 return '<ul class="math-bank-grid">'+bankMath[current].map(([title,note,art],i)=>'<li class="math-bank-card"><div class="math-bank-art">'+mathArt(art)+'</div><h4>'+esc(tr(title))+'</h4><p>'+esc(tr(note))+'</p>'+voice('bank-audio-'+i,t('🔊 Escuchar','🔊 Listen'))+'</li>').join('')+'</ul>';
}
function mathSteps(){
 const rail=phase===6?4:phase;
 return '<ol class="math-step-list" aria-label="'+t('Pasos','Steps')+'">'+titlesMath.map((x,i)=>'<li'+(i===rail?' aria-current="step"':'')+'><span aria-hidden="true">'+(i<rail?'✓':(i+1))+'</span>'+esc(tr(x))+'</li>').join('')+'</ol>';
}
function detailsText(){
 if(current===0&&lang==='en'&&window.mathScript)return '<details class="read-hear"><summary>Read along with the audio</summary><p>'+esc(window.mathScript)+'</p></details>';
 return '';
}
function termsCard(){
 const rows=MathTerms.topics[current];
 if(!rows||phase===5)return '';
 const opening=phase===0&&(current!==2||ribbonView===0);
 const title=t('Antes de empezar: ¿qué significa?','Before you start: what does it mean?');
 const list='<dl class="math-terms-grid">'+rows.map(([mark,es,en])=>'<div><dt aria-hidden="true">'+esc(mark)+'</dt><dd>'+esc(t(es,en))+'</dd></div>').join('')+'</dl>';
 return '<details class="math-terms"'+(opening?' open':'')+'><summary>'+title+'</summary>'+ (current===2?'<p>'+t('Estas letras son los nombres cortitos de las unidades de longitud.','These letters are short names for units of length.')+'</p>':'')+list+voice('read-terms',t('🔊 Escuchar las palabras','🔊 Listen to the words'))+'</details>';
}
function workedExample(open,oneLine){
 const rows=MathTerms.examples[current];
 if(!rows)return '';
 const formula=line=>esc(line).replace(/([0-9]+)\/([0-9]+)/g,'<math><mfrac><mn>$1</mn><mn>$2</mn></mfrac></math>');
 const colorLine=line=>{
  const parts=line.split(/\s([=<>])\s/g);
  return parts.length<3?formula(line):parts.map((part,i)=>i%2?
   ' <span class="math-eq-sign">'+esc(part)+'</span> ':
   '<span class="math-eq-part '+(i===0?'math-eq-start':i===parts.length-1?'math-eq-end':'math-eq-middle')+'">'+formula(part)+'</span>').join('');
 };
 if(current===2||oneLine)return '<details class="math-big-example"'+(open?' open':'')+'><summary>'+t('Ejemplo','Example')+'</summary><p class="math-big-formula">'+colorLine(oneLine||rows[0][2])+'</p></details>';
 return '<details class="math-big-example"'+(open?' open':'')+'><summary>'+t('Ejemplo resuelto','Worked example')+'</summary><ol>'+
  rows.map(([es,en,line])=>'<li><div>'+esc(t(es,en))+'</div><div class="math-big-formula">'+formula(line)+'</div></li>').join('')+
  '</ol>'+voice('read-big-example',t('🔊 Escuchar el ejemplo','🔊 Listen to the example'))+'</details>';
}
function promptUnits(item){
 if(current!==2)return '';
 const units=MathTerms.findUnits(tr(item.prompt));
 if(!units.length)return '';
 return '<p class="math-prompt-units">'+units.map(([mark,es,en],i)=>'<span class="'+(units.length===2?(i===0?'math-eq-start':'math-eq-end'):'')+'"><b>'+esc(mark)+'</b> = '+esc(t(es,en))+'</span>').join('')+'</p>';
}
let boardState=null;
function distanceState(){
 const stateKey=[phase,idx,checkIndex].join(':');
 if(boardState?.key!==stateKey)boardState={key:stateKey,frame:0,count:0,skip:phase===6,mapStage:0,mapAnswer:false,mode:'map'};
 return boardState;
}
function distanceLesson(){return current===4&&(phase===3||phase===4||phase===6)?MathDistanceBoard.lesson(phase===6?checkIndex:idx,phase===6,lang):null;}
function mapFrame(){
 return MathDistanceMap.model(phase===6?checkIndex:idx,phase===6,lang,distanceState().mapStage);
}
function distanceMap(){
 const state=distanceState(),model=mapFrame(),last=state.mapStage===2;
 const lines=model.lines.map(row=>'<div><span class="route-label">'+esc(row.label)+'</span><ul class="model-route" aria-label="'+esc(row.label)+'">'+
 row.chips.map(tile=>'<li class="model-tile '+tile.kind+(tile.scale?' scaled':'')+'"'+(tile.scale?' style="--tile-units:'+tile.scale+'"':'')+' aria-label="'+esc(tile.label==='×'?t('Ya recorrido','Already traveled'):tile.label||t('Una ficha','One tile'))+'">'+esc(tile.label||' ')+'</li>').join('')+'</ul></div>').join('');
 const next=last?(state.mapAnswer?'':btn('map-answer',model.choice?t('Elegir mi respuesta','Choose my answer'):t('Escribir mi respuesta','Write my answer'),'primary')):btn('map-next',model.action,'primary');
 return '<section class="distance-map" aria-labelledby="distance-title"><p class="map-kicker">'+t('Mapa · Paso ','Map · Step ')+(state.mapStage+1)+t(' de 3',' of 3')+'</p>'+
 '<h4 id="distance-title" tabindex="-1">'+esc(model.title)+'</h4><p>'+esc(model.body)+'</p>'+lines+
 (model.math?'<p class="map-equation">'+esc(model.math)+'</p>':'')+
 '<div class="map-actions">'+next+btn('map-hear',t('🔊 Escuchar','🔊 Listen'))+(state.mapStage?btn('map-back',t('Atrás','Back')):'')+'</div>'+
 (!last?'<div class="map-alt">'+btn('board-skip',t('Ya sé, responder','I’m ready to answer'))+'</div>':'')+'</section>';
}
function distanceIntro(){
 return '<section class="distance-map" aria-labelledby="prompt"><p class="map-kicker">'+t('Problemas de distancia','Distance problems')+'</p>'+
 '<h4 id="prompt" tabindex="-1">'+t('Mueve las fichas del camino','Move the path tiles')+'</h4><p>'+
 t('Primero verás el camino. La cuenta viene después.','You’ll see the path first. The calculation comes later.')+
 '</p><div class="map-actions">'+btn('map-start',t('Empezar con el mapa','Start with the map'),'primary')+'</div></section>';
}
function distanceBoard(lesson){
 const state=distanceState(),frame=lesson.frames[state.frame];
 if(state.skip)return '<div class="distance-board-opener">'+btn('board-open',t('Resolver con el mapa','Solve it with the map'))+'</div>';
 if(state.mode==='map')return distanceMap();
 const number=v=>v.toLocaleString(lang==='en'?'en-US':'es-PA');
 const counting=!!frame.count,ready=counting?state.count===frame.count:!!frame.answer;
 const groups=frame.cards?'<div class="board-cards">'+frame.cards.map(([name,value])=>'<div><span>'+esc(name)+'</span><b>'+esc(value)+'</b></div>').join('')+'</div>':'';
 let detail=frame.math?'<p class="board-equation">'+esc(frame.math)+'</p>':'';
 if(counting){
  detail='<ol class="board-trail" aria-label="'+t('Saltos en la pizarra','Hops on the board')+'">'+Array.from({length:frame.count+1},(_,i)=>{
    const seen=i<=state.count;
    return '<li class="'+(seen?'been ':'')+(state.count===i?'here':'')+'"'+(!seen?' aria-hidden="true"':'')+'>'+(seen?number(frame.at(i)):'·')+'</li>';
  }).join('')+'</ol>';
  if(ready)detail+='<p id="distance-count-status" tabindex="-1" class="board-equation">'+esc(lesson.expression)+' = '+number(lesson.result)+' '+lesson.endUnit+'</p>';
 }
 const next=state.frame<lesson.frames.length-1?btn('board-next',t('Siguiente paso','Next step'),'primary'):
  counting&&!ready?btn('board-count',t('Dar un saltito','Take one hop'),'primary'):
  btn('board-answer',lesson.choice?t('Elegir mi respuesta','Choose my answer'):t('Escribir mi respuesta','Write my answer'),'primary');
 return '<section class="distance-board" aria-labelledby="distance-title"><p class="board-kicker">'+t('Pizarra · Paso ','Board · Step ')+(state.frame+1)+t(' de ',' of ')+lesson.frames.length+'</p>'+
  '<h4 id="distance-title" tabindex="-1">'+esc(frame.title)+'</h4><p>'+esc(frame.text)+'</p>'+groups+detail+
  '<div class="board-actions">'+next+btn('board-hear',t('🔊 Escuchar paso','🔊 Hear step'))+
  (state.frame?btn('board-back',t('Atrás','Back')):'')+'</div>'+
  (!ready?'<div class="board-actions">'+btn('board-skip',t('Ya sé, responder','I’m ready to answer'))+'</div>':'')+'</section>';
}
function focusDistanceBoard(selector){
 const el=get(selector);if(el){el.focus({preventScroll:true});el.scrollIntoView({block:'nearest'});}
}
function displayRound(){
 const topic=steps[current], item=exercise(), challenge=phase===4, verify=phase===6;
 const signs=t({'<':'Menor que','=':'Igual a','>':'Mayor que'},{'<':'Less than','=':'Equal to','>':'Greater than'});
 const ways=t(['Anticipa','Hazlo','Comprueba en otro ejemplo'],['Predict','Do it','Check it in a new example']);
 let html=verify?'<div class="math-verify"><h3>'+t('Tres maneras de comprobar','Three ways to check')+'</h3><p class="math-verify-def"><span class="chip">'+(checkIndex+1)+' / '+checks().length+'</span> '+ways[checkIndex]+'</p></div>':(challenge?'<div class="math-game-kicker"><span class="chip">'+t('Ronda ','Round ')+(idx-lastPractice()+1)+' '+t('de','of')+' 2</span><span class="math-stars" role="img" aria-label="'+t('Estrellas: ','Stars: ')+(idx-lastPractice()+Number(solved))+' / 2">'+('★'.repeat(idx-lastPractice()+Number(solved))+'☆'.repeat(2-idx+lastPractice()-Number(solved)))+'</span></div>':'<p class="chip">'+t('Ejercicio ','Exercise ')+(idx+1)+' '+t('de','of')+' '+lastPractice()+'</p>');
 const board=distanceLesson(), boardActive=board&&!solved, showAnswer=!boardActive||distanceState().skip||(distanceState().mode==='map'&&distanceState().mapAnswer);
 const exampleLine=current===2?MathTerms.conversionExample(conversion(),verify?checkIndex:-1,lang):MathTerms.quickExample(current,idx,verify?checkIndex:-1);
 html+='<h3 class="probe" id="prompt" tabindex="-1">'+esc(tr(item.prompt))+'</h3>'+promptUnits(item)+(!board&&exampleLine?workedExample(!verify,exampleLine):'')+'<div class="actions'+(guidedTopic()?' simple-sound':'')+'">'+voice('speak',t('🔊 Escuchar pregunta','🔊 Hear the question'))+(guidedTopic()&&!board?voiceToggle():'')+'</div>';
 if(boardActive)html+=distanceBoard(board);
 if(!showAnswer)return html;
 if(item.options){
   const unitNames=t({g:'gramos',kg:'kilogramos',mm:'milímetros',cm:'centímetros',m:'metros',km:'kilómetros'},{g:'grams',kg:'kilograms',mm:'millimeters',cm:'centimeters',m:'meters',km:'kilometers'});
   html+='<div class="choice-grid math-options'+(verify?' math-reason-options':'')+'">'+item.options.map((value,i)=>{
     const op=Array.isArray(value)?tr(value):value;
     const name=signs[op]||unitNames[op]||'';
     return '<button class="option '+(previous===String(i)?solved?'correct':'wrong':'')+'" type="button" data-do="pick-'+i+'" '+(solved?'disabled ':'')+(name?'aria-label="'+esc(op+' '+name)+'"':'')+'><b>'+esc(op)+'</b>'+(name?'<small>'+esc(name)+'</small>':'')+'</button>';
   }).join('')+'</div>';
 }else{
   const fraction=item.type==='fraction';
   html+='<form class="number-form" id="answer-form" autocomplete="off"><label for="math-answer">'+(fraction?t('Escribe una fracción (como 3/8)','Enter a fraction (like 3/8)'):t('Escribe solo el número','Enter only the number'))+'</label><div class="actions"><input id="math-answer" '+(fraction?'spellcheck="false"':'inputmode="decimal"')+' maxlength="32" value="'+esc(previous)+'" '+(solved?'disabled':'')+'><button type="submit" class="primary" '+(solved?'disabled':'')+'>'+t('Comprobar','Check')+'</button></div></form>';
 }

 html+='<p id="feedback" class="feedback '+(solved?'yay':'try')+'">'+esc(feedback())+'</p>';
 if(current===2&&result==='wrong')html+='<details class="simple-other"><summary>'+t('Ver pista','See a hint')+'</summary><p>'+esc(tr(exercise().hint))+'</p></details>';
 if(solved){const last=idx+1===topic.practice.length,lastBeforeChallenge=idx+1===lastPractice();
  const cv=conversion();
  if(cv){
   const end=MathConversion.walk(cv.value,cv.from,cv.to).at(-1);
   if(end)html+='<div class="conv-answer-check">'+MathConversion.n(cv.value,lang)+' '+cv.from+' = '+MathConversion.n(end.value,lang)+' '+end.unit+'</div>';
  }
  if(current===2&&exercise()?.why)html+='<details class="simple-other"><summary>'+t('¿Por qué?','Why?')+'</summary><p>'+esc(tr(exercise().why))+'</p></details>';
  const label=verify?(checkIndex+1===checks().length?t('Terminar tema','Finish topic'):t('Siguiente comprobación','Next check')):last?(checks().length?t('Comprobar lo aprendido','Check what I learned'):t('Terminar reto','Finish the challenge')):lastBeforeChallenge?t('Ir al reto','Start the challenge'):t('Siguiente ejercicio','Next exercise');
  html+='<div class="actions">'+btn('continue',label,'primary')+'</div>';

 }
 return html;
}
function feedback(){
 if(result==='good')return t('¡Lo lograste!','You got it!')+(exercise()?.why&&current!==2?' '+tr(exercise().why):'');
 if(result==='format')return t('Revisa cómo escribiste la respuesta y vuelve a probar.','Check how you wrote the answer and try again.');
 if(result==='wrong')return current===2?t('Casi. Prueba otra vez o mira un ejemplo.','Not quite. Try again or see an example.'):t('Casi. Pista: ','Not quite. Hint: ')+tr(exercise().hint);
 return '';
}
function lessonPart(){
 const topic=steps[current];
 if(phase===5)return '<div class="math-success"><span class="math-stars" aria-hidden="true">★★</span><h3 id="prompt" tabindex="-1">'+(unlocked===steps.length&&current===steps.length-1?t('¡Ruta completada!','Trail complete!'):t('¡Tema listo!','Topic complete!'))+'</h3><p>'+t('Terminaste este tema. ¿Puedes explicar uno de los pasos con tus palabras?','You finished this topic. Can you explain one step in your own words?')+'</p></div><div class="exit">'+btn('review',t('Repasar el tema','Review the topic'))+(current+1<steps.length?btn('next-topic',t('Siguiente tema','Next topic'),'primary'):'<a class="primary" href="./?lang='+lang+'">'+t('Volver a mi clase','Back to my class')+'</a>')+'</div>';
 if(current===4&&phase===0)return distanceIntro();
 if(advancedTopic()&&(phase===0||phase===2))return advancedLesson();
 if(current===2&&phase<3)return simpleLesson();
 if(phase>=3)return (current===2?'':mathSteps())+displayRound();
 const lead=t(
  ['Lee o escucha antes de seguir.','Mira las tarjetas y toca Escuchar. Puedes abrirlas en cualquier paso.','Mira cómo se escribe la cuenta. Destapa un renglón a la vez.'],
  ['Read or listen before moving on.','Look at the cards and tap Listen. You can open them at any step.','See how to write the calculation. Reveal one line at a time.']
 )[phase];
 let body=mathSteps()+'<h3 class="probe" id="prompt" tabindex="-1">'+esc(tr(titlesMath[phase]))+'</h3><p class="math-cue">'+esc(lead)+'</p>';
 if(phase===0)body+=('<div class="math-concept"><div>'+mathArt(bankMath[current][0][2])+'</div><p class="lead">'+esc(tr(topic.learn))+'</p></div>')+'<div class="actions">'+voice('speak',t('🔊 Escuchar explicación','🔊 Hear the explanation'))+'</div>'+detailsText()+'<div class="exit"><span></span>'+btn('next-phase',t('Ver el banco visual','See the visual bank'),'primary')+'</div>';
 if(phase===1)body+=bankCards()+'<div class="exit">'+btn('back-phase',t('Volver','Back'))+btn('next-phase',t('Hacer un ejemplo','Walk through an example'),'primary')+'</div>';
 if(phase===2&&current!==2){
  const plan=notebook(), choices=MathNotebook.lessons[current];
  const [,art]=guidedMath[current][examplePart];
  const picture=current===1?'<div class="math-example-art">'+mathArt(art)+'</div>':
    exampleVariant?'' : '<details class="math-notebook-drawing"><summary>'+t('Ver también el dibujo','See the drawing too')+'</summary><div class="math-example-art">'+mathArt(art)+'</div></details>';
  const rows=plan.rows.slice(0,examplePart+1).map((x,i)=>'<li id="notebook-row-'+i+'" tabindex="-1"'+(i===examplePart?' aria-current="step"':'')+'><span class="notebook-number" aria-hidden="true">'+(i+1)+'</span><div><b>'+esc(tr(x.label))+'</b><div class="notebook-formula">'+tr(x.html)+'</div></div></li>').join('');
  const variants=choices.alt?'<div class="notebook-variants" role="group" aria-label="'+t('Elige la cuenta','Choose a calculation')+'">'+[choices,choices.alt].map((x,i)=>btn('example-kind-'+i,tr(x.title),'outline','aria-pressed="'+(i===exampleVariant)+'"')).join('')+'</div>':'';
  body+='<div class="math-worked">'+variants+'<div class="math-notebook"><div class="notebook-heading"><h4>'+esc(tr(plan.title))+'</h4><span class="chip">'+t('Renglón ','Line ')+(examplePart+1)+' '+t('de','of')+' 3</span></div>'+ (current===1?picture:'')+'<ol class="notebook-lines">'+rows+'</ol></div>'+(current!==1?picture:'')+'<div class="actions">'+voice('speak',t('🔊 Escuchar este renglón','🔊 Hear this line'))+'</div></div><div class="exit">'+btn(examplePart>0?'previous-move':'back-phase',examplePart>0?t('Renglón anterior','Previous line'):t('Volver','Back'))+(examplePart<2?btn('next-move',t('Ver siguiente renglón','Reveal next line'),'primary'):btn('next-phase',backTo?t('Volver a mi pregunta','Back to my question'):t('Empezar la práctica','Start practice'),'primary'))+'</div>';
 }
 return body;
}
function draw(focus=false){
 document.documentElement.lang=lang;
 get('#back').href='./?lang='+lang;get('#back-text').textContent=t('Mi clase','My class');
 get('#math-kicker').textContent=t('MISIÓN 2 · TU RUTA','MISSION 2 · YOUR TRAIL');
 get('#math-head').textContent=t('Matemáticas','Math');
 get('#math-lead').textContent=t('Un tema a la vez. Completa el reto para abrir el siguiente.','One topic at a time. Finish the challenge to unlock the next one.');
 get('#math-progress').value=unlocked;get('#math-count').textContent=unlocked+' / '+steps.length+' '+t('temas listos','topics done');
 get('#map-title').textContent=t('Mis temas','My topics');get('#open-math-bank').textContent=t('▦ Banco visual','▦ Visual bank');
 get('#ruler').textContent=t('📏 Extra: medir con la regla','📏 Extra: measure with a ruler');get('#ruler').href='./?lesson=math&lang='+lang;
 document.querySelectorAll('[data-lang]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.lang===lang)));
 get('#map-list').innerHTML=steps.map((x,i)=>'<li>'+(i<=unlocked?btn('topic-'+i,(i<unlocked?'✓ ':'')+tr(x.name),'',i===current?'aria-current="step"':''):'<span class="locked">🔒 '+esc(tr(x.name))+'</span>')+'</li>').join('');
 const topic=steps[current];
 get('#screen').innerHTML='<div class="eyebrow">'+t('TEMA ','TOPIC ')+(current+1)+' / '+steps.length+'</div><h2 id="step-title" tabindex="-1">'+topic.icon+' '+esc(tr(topic.name))+'</h2>'+termsCard()+(phase===0&&current!==4&&(current!==2||ribbonView===0)?workedExample(true,MathTerms.quickExample(current,-1,-1)):'')+lessonPart();
 if(phase===3||phase===4||phase===6)get('#screen').insertAdjacentHTML('beforeend','<div class="math-review-link">'+(current===4&&!solved?btn('map-chalk',distanceState().mode==='map'?t('Ver la pizarra','See the chalkboard'):t('Volver al mapa','Back to the map')):btn('review-example',current===2?t('Ver un ejemplo parecido','See a similar example'):t('Ver ejemplo otra vez','See the example again')))+'</div>');
 if(focus){(get('#prompt')||get('#step-title')).focus({preventScroll:true});get('#screen').scrollIntoView({block:'start'});}
}
function normalize(raw,item){
 const a=raw.trim().replace(/\s+/g,'');
 if(item.type==='fraction'){
   const m=a.match(/^(\d{1,6})[/⁄](\d{1,6})$/);if(!m||Number(m[2])===0)return undefined;
   return Number(m[1])*item.answer[1]===Number(m[2])*item.answer[0];
 }
 let compact=a;
 if(item.answer>=1000)compact=compact.replace(/([.,])(?=\d{3}(?:$|[.,]))/g,'');
 compact=compact.replace(',','.');
 if(!/^\d+(\.\d+)?$/.test(compact))return undefined;
 return Math.abs(Number(compact)-item.answer)<1e-8;
}
function tell(message=''){get('#speak-status').textContent=message}
function answer(value,isChoice){
 if(solved||!(phase===3||phase===4||phase===6))return;
 const item=exercise();previous=String(value);
 const ok=isChoice?value===item.answer:normalize(previous,item);solved=ok===true;
 result=solved?'good':ok===undefined?'format':'wrong';
 if(result==='wrong'){
  const written=Array.isArray(item.answer)?item.answer.join('/'):String(item.answer);
  window.Recall?.note('math', current+'-'+(phase===6?'check-'+checkIndex:'exercise-'+idx),{...item,why:item.why||(item.options?item.hint:['El resultado es '+written+'. '+item.hint[0],'The answer is '+written+'. '+item.hint[1]])});
 }
 draw();tell(feedback());
 if(solved)get('[data-do=continue]').focus();
 else if(isChoice)get('[data-do=pick-'+value+']').focus({preventScroll:true});
 else{get('#math-answer').focus({preventScroll:true});get('#math-answer').select();}
}
function clearAnswer(){solved=false;previous='';result='';tell();}
function showBank(){
 const dialog=get('#math-bank');
 if(dialog.open)return;
 stopVoice();
 get('#bank-head').textContent=t('Banco visual: ','Visual bank: ')+tr(steps[current].name);
 get('#close-math-bank').textContent=t('Cerrar','Close');
 if(current===2){bankRibbon=0;renderSimpleBank();}else get('#bank-body').innerHTML=bankCards();
 dialog.showModal();dialog.scrollTop=0;
 get('#close-math-bank').focus({preventScroll:true});
}
function renderSimpleBank(){
 const f=MathSimple.ribbon(bankRibbon,lang);
 get('#bank-body').innerHTML='<div class="simple-math simple-bank"><p class="simple-progress">'+t('La misma cinta','The same ribbon')+' · '+(bankRibbon+1)+' / 3</p><h3>'+esc(f.text)+'</h3>'+f.visual+'<div class="simple-sound">'+btn('bank-simple-audio',t('🔊 Escuchar','🔊 Listen'))+'</div><div class="exit">'+(bankRibbon>0?btn('bank-simple-before',t('Anterior','Back')):'<span></span>')+(bankRibbon<2?btn('bank-simple-after',t('Siguiente','Next'),'primary'):btn('close-bank',t('Cerrar','Close'),'primary'))+'</div></div>';
}
get('#math-bank').addEventListener('close',()=>{stopVoice();get('#open-math-bank').focus({preventScroll:true});});
document.addEventListener('input',ev=>{if(ev.target.id==='math-answer'&&!solved)previous=ev.target.value;});
document.addEventListener('submit',ev=>{if(ev.target.id==='answer-form'){ev.preventDefault();answer(get('#math-answer').value,false);}});
document.addEventListener('click',ev=>{
 const el=ev.target.closest('button'), act=el?.dataset.do;
 if(el?.dataset.lang){
   stopVoice();lang=el.dataset.lang;history.replaceState(null,'','?lang='+lang);
   draw();get('[data-lang='+lang+']').focus();return;
 }
 if(!act)return;
 if(act==='map-start'&&current===4&&phase===0){
   stopVoice();boardState=null;phase=idx>=lastPractice()?4:3;saveState();draw(true);return;
 }
 if(act.startsWith('map-')){
   const lesson=distanceLesson();if(!lesson||solved)return;
   const state=distanceState();
   if(act==='map-hear'){const model=mapFrame();play([model.title,model.body,model.math].filter(Boolean).join('. '));return;}
   stopVoice();
   if(act==='map-next'&&state.mapStage<2){state.mapStage++;draw();focusDistanceBoard('#distance-title');}
   else if(act==='map-back'&&state.mapStage>0){state.mapStage--;state.mapAnswer=false;draw();focusDistanceBoard('#distance-title');}
   else if(act==='map-answer'&&state.mapStage===2){state.mapAnswer=true;draw();focusDistanceBoard('#math-answer, .math-options button');}
   else if(act==='map-chalk'){state.mode=state.mode==='map'?'chalk':'map';state.skip=false;draw();focusDistanceBoard('#distance-title');}
   return;
 }
 if(act.startsWith('board-')){
   const lesson=distanceLesson();if(!lesson||solved)return;
   const state=distanceState(),frame=lesson.frames[state.frame];
   if(act==='board-hear'){
    const groups=frame.cards?.map(([label,value])=>label+': '+value).join('. ')||'';
    const counted=frame.count?t('Vamos en ','We are at ')+frame.at(state.count)+' '+lesson.unitName+'. ':'';
    play([frame.title,frame.text,groups,frame.math?.replace('___',t('el número que buscamos','the number we need')),counted].filter(Boolean).join('. '));
    return;
   }
   stopVoice();
   if(act==='board-next'&&state.frame<lesson.frames.length-1){state.frame++;state.count=0;draw();focusDistanceBoard('#distance-title');}
   else if(act==='board-back'&&state.frame>0){state.frame--;state.count=0;draw();focusDistanceBoard('#distance-title');}
   else if(act==='board-count'&&frame.count&&state.count<frame.count){
    state.count++;draw();focusDistanceBoard(state.count===frame.count?'#distance-count-status':'[data-do=board-count]');
   }
   else if(act==='board-answer'||act==='board-skip'){state.skip=true;draw();focusDistanceBoard('#math-answer, .math-options button');}
   else if(act==='board-open'){state.mode='map';state.skip=false;draw();focusDistanceBoard('#distance-title');}
   return;
 }
 if(act==='count-group'){
   const block=el.closest('.hm-count'),cells=block?.querySelectorAll('[data-count-track] span');
   if(!cells?.length)return;
   const filled=Array.from(cells).filter(c=>c.classList.contains('counted')).length;
   if(filled<cells.length)cells[filled].classList.add('counted');
   const count=Math.min(cells.length,filled+1);
   block.querySelector('[data-count-label]').textContent=count+' / '+cells.length;
   if(count===cells.length){el.disabled=true;get('.simple-navigation .primary')?.focus({preventScroll:true});}return;
 }
 if(act==='read-big-example'){
   const rows=MathTerms.examples[current];if(rows)play(rows.map(([es,en,line])=>t(es,en)+'. '+line.replace('?',t('¿cuántos?','how many?'))+'.').join(' '));
   return;
 }
 if(act==='read-terms'){
   const rows=MathTerms.topics[current];
   if(rows)Guide.play(null,rows.map(([mark,es,en])=>(/^[a-z]+$/.test(mark)?mark.split('').join('. ')+'. ': '')+t(es,en)).join('. ')+'.',lang);
   return;
 }
 if(act==='open-bank'){showBank();return;}
 if(act==='close-bank'){get('#math-bank').close();return;}
 if(act==='bank-simple-audio'&&current===2){readSimple(MathSimple.ribbon(bankRibbon,lang));return;}
 if((act==='bank-simple-before'||act==='bank-simple-after')&&current===2){
  bankRibbon=clamp(bankRibbon+(act.endsWith('after')?1:-1),0,2);
  stopVoice();renderSimpleBank();
  get('#bank-body [data-do=bank-simple-audio]').focus({preventScroll:true});
  if(simpleVoice)readSimple(MathSimple.ribbon(bankRibbon,lang));
  return;
 }
 if(act==='simple-voice'&&guidedTopic()&&phase!==5){
   simpleVoice=!simpleVoice;draw();get('[data-do=simple-voice]').focus({preventScroll:true});
   if(simpleVoice){if(phase<3&&phase!==1)readSimple();else play(tr(exercise().prompt),phase===6?null:clip('q'+idx));}else stopVoice();
   return;
 }
 if(act.startsWith('bank-audio-')){
   const i=Number(act.slice(11)); const [title,note]=bankMath[current][i];
   play(tr(title)+'. '+tr(note),clip('bank'+i));return;
 }
 if(act==='speak'){
   const topic=steps[current];
   if(guidedTopic()&&phase<3&&phase!==1){readSimple();return;}
   if(phase===0)play(tr(topic.learn),clip(0));
   if(phase===2)play(tr(notebook().rows[examplePart].spoken));
   if(phase===3||phase===4||phase===6)play(tr(exercise().prompt),phase===6?null:clip('q'+idx));
   return;
 }
 if(act.startsWith('pick-')){answer(Number(act.slice(5)),true);return;}
 stopVoice();
 if(act.startsWith('topic-')){
   const target=Number(act.slice(6));if(target>unlocked||target===current)return;
   forgetShortcut();boardState=null;current=target;phase=0;idx=0;examplePart=0;exampleVariant=0;checkIndex=0;ribbonView=0;backTo=null;clearAnswer();
 }else if(act==='next-topic'&&phase===5&&current+1<steps.length&&current+1<=unlocked){forgetShortcut();current++;phase=0;idx=0;examplePart=0;exampleVariant=0;checkIndex=0;ribbonView=0;backTo=null;clearAnswer();}
 else if(act==='review'&&phase===5){phase=0;idx=0;examplePart=0;exampleVariant=0;checkIndex=0;ribbonView=0;backTo=null;clearAnswer();}
 else if(act==='review-example'&&(phase===3||phase===4||phase===6)){
   simpleHelp=current===2?MathSimple.similar(conversion()):null;
   const selected=advancedTopic()?MathAdvanced.variantFor(current,tr(exercise().prompt)):0;
   backTo=phase;phase=2;examplePart=0;exampleVariant=simpleHelp?MathSimple.sample.length:Math.min(selected,Math.max(0,MathAdvanced.plans(current).length-1));
 }
 else if(act==='return-question'&&guidedTopic()&&backTo){phase=backTo;backTo=null;simpleHelp=null;}
 else if(act==='open-hm'&&current===2&&phase===0){phase=2;examplePart=0;exampleVariant=MathSimple.sample.findIndex(x=>x.from==='hm'&&x.to==='m');}
 else if((act==='ribbon-before'||act==='ribbon-after')&&current===2&&phase===0){ribbonView=clamp(ribbonView+(act.endsWith('after')?1:-1),0,2);}
 else if(act==='previous-move'&&current===2&&phase===2&&examplePart===0){
   if(backTo){phase=backTo;backTo=null;simpleHelp=null;}
   else{phase=0;ribbonView=2;}
 }
 else if(act==='next-phase'&&phase<3){
   if(phase===2){phase=backTo||(idx>=lastPractice()?4:3);backTo=null;simpleHelp=null;}
   else {phase=guidedTopic()?2:phase+1;if(phase===2){examplePart=0;exampleVariant=0;}}
 }
 else if(act==='back-phase'&&phase>0&&phase<3){if(backTo){phase=backTo;backTo=null;}else phase--;}
 else if(act.startsWith('example-kind-')&&phase===2&&(guidedTopic()||MathNotebook.lessons[current].alt)){exampleVariant=clamp(Number(act.slice(-1)),0,current===2?(MathSimple.sample.length-(simpleHelp?0:1)):advancedTopic()?MathAdvanced.plans(current).length-1:1);examplePart=0;}
 else if(act==='next-move'&&phase===2&&examplePart<exampleEnd()){examplePart++;}
 else if(act==='previous-move'&&phase===2&&examplePart>0){examplePart--;}
 else if(act==='continue'&&solved&&(phase===3||phase===4||phase===6)){
   if(phase===6){
    if(checkIndex+1===checks().length){unlocked=Math.max(unlocked,current+1);phase=5;}else checkIndex++;
   }else if(idx+1===steps[current].practice.length){
    if(checks().length){phase=6;checkIndex=0;}else{unlocked=Math.max(unlocked,current+1);phase=5;}
   }else {idx++;if(idx>=lastPractice())phase=4;}
   clearAnswer();
 }
 else return;
 saveState();
 const rowNavigation=!guidedTopic()&&(act==='next-move'||act==='previous-move'||act.startsWith('example-kind-'));
 draw(!rowNavigation);
 if(rowNavigation){const row=get('#notebook-row-'+examplePart);row?.focus({preventScroll:true});row?.scrollIntoView({block:'nearest'});}
 if(guidedTopic()&&simpleVoice){
  if(phase<3&&phase!==1)readSimple();
  else if(phase!==5&&['next-phase','return-question','previous-move','continue'].includes(act))play(tr(exercise().prompt),phase===6?null:clip('q'+idx));
 }
});
draw();
