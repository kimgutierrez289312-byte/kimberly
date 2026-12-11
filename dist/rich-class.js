'use strict';
window.richClass=(()=>{
 const get=(q)=>document.querySelector(q);
 const e=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const key=id=>'angelique-rich-v1-'+id;
 const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
 const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
 const bound=(n,m)=>Number.isInteger(n)&&n>=0&&n<m?n:0;
 let id,data,subject,state,lang='es';
 const t=(es,en)=>lang==='en'?en:es;
 const l=pair=>t(pair[0],pair[1]);
 const btn=(act,txt,cls='outline',attrs='')=>'<button type="button" class="'+cls+'" data-rl="'+act+'" '+attrs+'>'+e(txt)+'</button>';
 const speakButton=(kind,txt,cls)=>btn('say-'+kind,txt||t('🔊 Escuchar','🔊 Listen'),cls);
 const steps=()=>t(['Descubre','Banco visual','Ejemplo','Practica','Reto'],['Discover','Visual bank','Example','Practice','Challenge']);
 const checks=()=>window.richChecks?.[id]||[];
 const group=()=>state.step===4?(checks().length&&!state.check.done?'check':'challenge'):'practice';
 const queue=(k=group())=>k==='check'?checks():data[k];
 const fresh=()=>({i:0,pick:-1,solved:false,done:false,misses:0});
 const record=()=>state[group()];
 const question=()=>queue()[record().i];
 const catalogTitle=()=>t('Banco visual','Visual bank');
 function persist(){save(key(id),state);}
 function init(s,content,language){
  lang=language;
  if(id===s.id)return;
  id=s.id;data=content;subject=s;
  const saved=read(key(id),{});
  state={step:bound(saved.step,5),practice:fresh(),challenge:fresh(),check:fresh()};
  for(const k of ['practice','challenge','check']){
   const tasks=queue(k);if(!tasks.length)continue;
   const r=saved[k]||{},i=bound(r.i,tasks.length),opts=tasks[i].options;
   const valid=opts.every(x=>typeof x==='number')?opts.includes(r.pick):Number.isInteger(r.pick)&&r.pick>=0&&r.pick<opts.length,pick=valid?r.pick:-1;
   state[k]={i,pick,solved:pick===tasks[i].answer,done:r.done===true,misses:Number.isInteger(r.misses)?Math.max(0,r.misses):pick>=0&&pick!==tasks[i].answer?1:0};
  }
 }
 function drawing(i){
  return '<svg class="catalog-art tone-'+(i%4)+'" viewBox="0 0 100 84" aria-hidden="true" focusable="false" fill="none" stroke="#57395f" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">'+data.bank[i].art+'</svg>';
 }
 function bank(){
  return '<ul class="catalog-grid" role="list">'+data.bank.map(({en,es},i)=>'<li class="catalog-card">'+drawing(i)+'<strong lang="'+lang+'">'+e(t(es,en))+'</strong><span lang="'+t('en','es')+'">'+e(t(en,es))+'</span>'+speakButton('bank-'+i,t('🔊 Escuchar','🔊 Listen'),'outline catalog-listen').replace('data-rl=', 'aria-label="'+e(t('Escuchar: '+es,'Listen: '+en))+'" data-rl=')+'</li>').join('')+'</ul>';
 }
 function introLine(){return t('Mira el dibujo, lee las dos palabras y toca Escuchar.','Look at the picture, read both words, and tap Listen.');}
 function catalog(){
  return '<dialog class="catalog-dialog" id="rich-catalog" aria-labelledby="rich-bank-title" aria-describedby="rich-bank-info"><div class="catalog-dialog-head"><h2 id="rich-bank-title">'+catalogTitle()+'</h2>'+btn('close',t('Cerrar','Close'),'outline','autofocus id="rich-bank-close"')+'<p id="rich-bank-info">'+introLine()+'</p></div><div class="catalog-dialog-body">'+bank()+'</div></dialog>';
 }
 function visual(){
  if(data.poem){
   const {title,stanzas,caption}=data.poem;
   return '<figure class="rich-figure poem-example"><div class="example-kicker">'+t('Lee el poema','Read the poem')+'</div><b>'+e(l(title))+'</b><div class="rich-stanzas">'+stanzas.map(lines=>'<p>'+lines.map(line=>e(l(line))).join('<br>')+'</p>').join('')+'</div>'+(caption?'<figcaption>'+e(l(caption))+'</figcaption>':'')+'<div class="actions">'+speakButton('poem',t('🔊 Escuchar el poema','🔊 Hear the poem'))+'</div></figure>';
  }
  if(data.diagram)return '<figure class="rich-figure">'+data.diagram+'</figure>';
  const picks=data.practice[0].options;
  return '<div class="rich-example-strip">'+picks.map(i=>'<div>'+drawing(i)+'<strong>'+e(t(data.bank[i].es,data.bank[i].en))+'</strong></div>').join('')+'</div>';
 }
 function exit(prior,nextLabel){
  return '<div class="exit">'+(prior?btn('step-'+(state.step-1),t('Paso anterior','Previous step')):'<span></span>')+btn('step-'+(state.step+1),nextLabel,'primary')+'</div>';
 }
 function listenTranscript(kind){
  const clips=window.richNarration?.[id]?.[kind]?.[lang];
  return clips?.text?'<details class="read-hear"><summary>'+t('Leer lo que dice el audio','Read along with the audio')+'</summary><p>'+e(clips.text)+'</p></details>':'';
 }
 function discovery(){
  return '<p class="rich-lead">'+e(l(data.discover))+'</p><div class="rich-hero-cards" aria-hidden="true">'+[0,1,2].map(drawing).join('')+'</div><div class="actions">'+speakButton('discover',t('🔊 Escuchar la explicación','🔊 Hear the explanation'),'primary')+'</div>'+listenTranscript('discover')+exit(false,t('Ver el banco visual','See the visual bank'));
 }
 function reference(){
  return '<p class="rich-lead">'+introLine()+'</p>'+bank()+exit(true,t('Ver un ejemplo','See an example'));
 }
 function example(){
  return '<p class="rich-lead">'+e(l(data.connect))+'</p>'+visual()+'<div class="actions">'+speakButton('connect',t('🔊 Escuchar el ejemplo','🔊 Hear the example'))+'</div>'+listenTranscript('connect')+exit(true,t('Empezar la práctica','Start practice'));
 }
 function stars(n,earned){
  return '<div class="challenge-stars" role="img" aria-label="'+t('Estrellas ganadas: ','Stars earned: ')+earned+' / '+n+'">'+Array.from({length:n},(_,i)=>'<span aria-hidden="true" class="'+(i<earned?'earned':'')+'">'+(i<earned?'★':'☆')+'</span>').join('')+'</div>';
 }
 function checkScene(q){
  if(!q.scene)return '';
  return '<div class="rich-check-scene">'+(q.scene.title?'<b>'+e(l(q.scene.title))+'</b>':'')+q.scene.lines.map(line=>'<p>'+e(l(line))+'</p>').join('')+'</div>';
 }
 function contextualPrompt(q){
  if(!q.scene)return q.prompt;
  return q.prompt.map((text,i)=>[q.scene.title?.[i],...q.scene.lines.map(line=>line[i]),text].filter(Boolean).join(' — '));
 }
 function explainHelp(r){
  if(r.solved||r.pick<0||r.misses<2)return '';
  return '<details class="rich-retry-help"><summary>'+t('Ver un ejemplo','See an example')+'</summary><p>'+e(l(data.connect))+'</p>'+visual()+'<div class="actions">'+speakButton('connect',t('🔊 Escuchar el ejemplo','🔊 Hear the example'))+'</div><p>'+t('Vuelve a tu respuesta arriba e inténtalo otra vez.','Go back to your answer above and try again.')+'</p></details>';
 }
 function noteMiss(q){
  const pictures=q.options.every(x=>typeof x==='number'), labels=pictures?q.options.map(i=>[data.bank[i].es,data.bank[i].en]):q.options;
  window.Recall?.note?.(id,group()+'-'+record().i,{
   prompt:contextualPrompt(q),options:labels,icons:pictures?q.options:null,
   answer:pictures?q.options.indexOf(q.answer):q.answer,hint:q.hint,why:q.why
  });
 }
 function understandingCheck(){
  const r=record(),n=queue().length,q=question();
  const names=t(['Identifica','Explica por qué','Úsalo en algo nuevo'],['Identify','Explain why','Use it somewhere new']);
  const asText=typeof q.options[0]!=='number';
  const opts=q.options.map((op,index)=>{
   const pick=asText?index:op;
   const label=asText?l(op):t(data.bank[op].es,data.bank[op].en);
   const right=r.solved&&pick===q.answer, wrong=!r.solved&&r.pick===pick;
   const result=right?' correct':wrong?' wrong':'';
   const mark=result?'<span class="picture-mark" aria-hidden="true">'+(right?'✓':'×')+'</span>':'';
   const attrs='data-rl="pick-'+pick+'"'+(r.solved?' disabled':'');
   if(asText)return '<button type="button" class="rich-reason-option'+result+'" '+attrs+'>'+e(label)+mark+'</button>';
   return '<button type="button" class="picture-option'+result+'" '+attrs+' aria-label="'+e(label)+'">'+drawing(op)+'<span class="rich-choice-label">'+e(label)+'</span>'+mark+'</button>';
  }).join('');
  const prefix=r.solved?t('¡Sí! ','Yes! '):t('Casi. ','Not quite. ');
  return '<section class="listen-challenge rich-triple-check" aria-label="'+t('Tres maneras de comprobar lo que sabes','Three ways to check understanding')+'">'+
   '<div class="challenge-meter"><span class="chip">'+t('Comprobación ','Check ')+(r.i+1)+' '+t('de','of')+' '+n+'</span>'+stars(n,r.i+Number(r.solved))+'</div>'+
   '<p class="rich-check-type">'+e(names[q.kind])+'</p>'+checkScene(q)+'<h3 class="challenge-prompt" id="rich-question" tabindex="-1">'+e(l(q.prompt))+'</h3>'+
   '<div class="actions challenge-tools">'+speakButton('prompt',t('🔊 Escuchar la pregunta','🔊 Hear the question'),'primary')+'</div>'+
   '<div class="'+(asText?'rich-reason-choices':'picture-choices')+'">'+opts+'</div>'+
   '<p id="rich-feedback" class="feedback '+(r.solved?'yay':'try')+'">'+e(r.solved?prefix+l(q.why):r.pick>=0?prefix+l(q.hint):'')+'</p>'+explainHelp(r)+
   '<div class="exit">'+btn('step-3',t('Volver a practicar','Back to practice'))+(r.solved?btn('continue',r.i+1<n?t('Siguiente comprobación','Next check'):state.challenge.done?t('Ver resultado','See results'):t('Seguir con el reto','Continue the challenge'),'primary'):'')+'</div></section>';
 }
 function exercise(){
  if(group()==='check')return understandingCheck();
  const isChallenge=state.step===4,r=record(),n=queue().length;
  if(r.done)return '<div class="box yay challenge-result">'+stars(n,n)+'<h3 id="rich-question" tabindex="-1">'+(isChallenge?t('🏅 ¡Misión completa!','🏅 Mission complete!'):t('⭐ ¡Práctica lista!','⭐ Practice complete!'))+'</h3><p>'+ (isChallenge?t('Cuenta en voz alta una cosa que aprendiste hoy.','Say one thing you learned today out loud.'):t('Ahora prueba con dibujos distintos, sin mirar primero el banco.','Now try new pictures without looking at the bank first.'))+'</p><div class="actions">'+(isChallenge?'<a class="primary" href="./?lang='+lang+'">'+t('Volver a mis misiones','Back to my missions')+'</a>':btn('step-4',t('Ir al reto','Go to the challenge'),'primary'))+btn('retry',isChallenge?t('Jugar otra vez','Play again'):t('Repetir la práctica','Repeat practice'))+'</div></div>';
  const q=question(), txt=r.solved?l(q.why):r.pick>=0?l(q.hint):'';
  const choices=q.options.map(i=>{
   const card=data.bank[i], label=t(card.es,card.en), result=r.solved&&i===q.answer?'correct':!r.solved&&r.pick===i?'wrong':'';
   return '<button type="button" class="picture-option '+result+'" data-rl="pick-'+i+'" aria-label="'+e(label)+'"'+(r.solved?' disabled':'')+'>'+drawing(i)+((!isChallenge||r.solved&&i===q.answer)?'<span class="rich-choice-label">'+e(label)+'</span>':'')+(result?'<span class="picture-mark" aria-hidden="true">'+(result==='correct'?'✓':'×')+'</span>':'')+'</button>';
  }).join('');
  return '<section class="listen-challenge" aria-label="'+(isChallenge?t('Reto','Challenge'):t('Práctica','Practice'))+'"><div class="challenge-meter"><span class="chip">'+t('Ronda ','Round ')+(r.i+1)+' '+t('de','of')+' '+n+'</span>'+stars(n,r.i+Number(r.solved))+'</div><h3 class="challenge-prompt" id="rich-question" tabindex="-1">'+e(l(q.prompt))+'</h3><p class="rich-pick-instruction">'+t('Toca el dibujo que responde la pregunta.','Tap the picture that answers the question.')+'</p><div class="actions challenge-tools">'+speakButton('prompt',t('🔊 Escuchar la pregunta','🔊 Hear the question'),'primary')+'</div><div class="picture-choices">'+choices+'</div><p id="rich-feedback" class="feedback '+(r.solved?'yay':'try')+'">'+e(txt?(r.solved?t('¡Sí! ','Yes! '):t('Casi. ','Not quite. '))+txt:'')+'</p>'+explainHelp(r)+'<div class="exit">'+btn('step-'+(state.step-1),t('Paso anterior','Previous step'))+(r.solved?btn('continue',r.i+1===n?t('Terminar','Finish'):t('Siguiente','Next'),'primary'):'')+'</div></section>';
 }
 function render(s,content,language){
  init(s,content,language);
  const headings=t(['¿Qué vas a aprender?','Busca y escucha cada dibujo','Mira un ejemplo','Ahora prueba tú','Reto de la estrella'],['What will you learn?','Find and hear each picture','See an example','Now you try','The star challenge']);
  const rail='<nav aria-label="'+t('Pasos de la misión','Mission steps')+'" class="stops rich-stops">'+steps().map((x,i)=>'<button type="button" class="stop" data-rl="step-'+i+'"'+(i===state.step?' aria-current="step"':'')+'><b class="mission-num" aria-hidden="true">'+(i+1)+'</b><span>'+e(x)+'</span></button>').join('')+'</nav>';
  return '<div class="class-step rich-lesson"><div class="lesson-intro '+s.theme+'"><div class="eyebrow">'+s.icon+' '+t('MISIÓN ','MISSION ')+({spanish:3,science:4,social:5}[s.id])+' · '+e(l(s.name))+'</div><h1>'+e(l(s.title))+'</h1><p>'+e(l(s.blurb))+'</p></div>'+rail+
   '<section class="panel '+s.theme+'" aria-labelledby="step-title"><div class="eyebrow">'+t('PASO ','STEP ')+(state.step+1)+' / 5</div><h2 id="step-title" tabindex="-1">'+e(headings[state.step])+'</h2>'+[discovery,reference,example,exercise,exercise][state.step]()+'</section><p class="sr" id="rich-status" role="status"></p>'+catalog()+'</div>';
 }
 function focus(q,preventScroll=false){get(q)?.focus({preventScroll});}
 function say(which){
  let text='',audio=null,locale=lang;
  if(which.startsWith('bank-')){
   const card=data.bank[Number(which.slice(5))];
   text=t(card.es,card.en);
   const track=window.richNarration?.[id]?.[which]?.[lang];
   if(track?.path)audio=track.path;
  }else if(which==='prompt'){const q=question();text=(q.scene?(q.scene.title?l(q.scene.title)+'. ':'')+q.scene.lines.map(l).join(' ')+'. ':'')+l(q.prompt);}
  else if(which==='poem'){text=l(data.poem.title)+'. '+data.poem.stanzas.map(lines=>lines.map(l).join(' ')).join(' ');}
  else{
   text=l(data[which]);
   const clip=window.richNarration?.[id]?.[which]?.[lang];
   if(clip?.path)audio=clip.path;
  }
  Guide.play(audio,text,locale);
 }
 function onClick(el,redraw){
  const act=el.dataset.rl;if(!act)return false;
  if(act.startsWith('say-')){say(act.slice(4));return true;}
  if(act==='open'){
   Guide.stop();
   const dialog=get('#rich-catalog');
   if(dialog&&!dialog.open){dialog.addEventListener('close',()=>{Guide.stop();focus('#rich-open',true)},{once:true});dialog.showModal();dialog.scrollTop=0;focus('#rich-bank-close',true);}
   return true;
  }
  if(act==='close'){get('#rich-catalog').close();return true;}
  Guide.stop();
  if(act.startsWith('step-')){
   state.step=bound(Number(act.slice(5)),5);persist();redraw();
   get('.rich-lesson .panel')?.scrollIntoView({block:'start'});focus('#step-title',true);
  }else if(act.startsWith('pick-')&&state.step>=3){
   const r=record(),q=question(),i=Number(act.slice(5));
   const valid=q.options.every(x=>typeof x==='number')?q.options.includes(i):Number.isInteger(i)&&i>=0&&i<q.options.length;
   if(r.solved||r.done||!valid)return true;
   r.pick=i;r.solved=i===q.answer;if(!r.solved){r.misses=Math.min(r.misses+1,99);try{noteMiss(q);}catch{}}persist();redraw();
   get('#rich-status').textContent=get('#rich-feedback').textContent;
   focus(r.solved?'[data-rl=continue]':'[data-rl='+act+']',!r.solved);
  }else if(act==='continue'&&state.step>=3&&record().solved){
   const r=record(),k=group();
   if(r.i+1===queue().length){
    r.done=true;
    if(k==='challenge'||k==='check'&&state.challenge.done){const done=read('classroom-done',[]);save('classroom-done',[...new Set([...(Array.isArray(done)?done:[]),id])]);}
   }else{r.i++;r.pick=-1;r.solved=false;r.misses=0;}
   persist();redraw();focus('#rich-question');
  }else if(act==='retry'&&state.step>=3){state[group()]=fresh();if(state.step===4)state.check=fresh();persist();redraw();focus('#rich-question');}
  return true;
 }
 return {render,onClick};
})();
