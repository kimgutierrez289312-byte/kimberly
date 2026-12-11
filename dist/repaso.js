'use strict';
(()=>{
 const $=q=>document.querySelector(q),e=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let lang=new URLSearchParams(location.search).get('lang')==='en'?'en':'es',run=null,idx=0,result='',pick=null,typed='',correct=false;
 const t=(es,en)=>lang==='en'?en:es,tr=a=>Array.isArray(a)?t(a[0],a[1]):a;
 const names={english:['Inglés','English'],math:['Matemáticas','Math'],spanish:['Español','Spanish'],science:['Ciencias Naturales','Science'],social:['Ciencias Sociales','Social Studies']};
 const btn=(act,label,style='outline')=>'<button type="button" class="'+style+'" data-rev="'+act+'">'+e(label)+'</button>';
 const drawArt=(subject,id)=>{
  if(!Number.isInteger(id)||id<0)return '';
  if(subject==='english'&&typeof catalogArt!=='undefined'&&catalogArt[id])return '<svg class="catalog-art tone-'+(id%4)+'" viewBox="0 0 100 84" aria-hidden="true" fill="none" stroke="#57395f" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">'+catalogArt[id]+'</svg>';
  const art=window.richLessons?.[subject]?.bank?.[id]?.art;
  return art?'<svg class="catalog-art tone-'+(id%4)+'" viewBox="0 0 100 84" aria-hidden="true" fill="none" stroke="#57395f" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">'+art+'</svg>':'';
 };
 function draw(){
  document.documentElement.lang=lang;
  $('#review-home').href='./?lang='+lang;$('#review-home span:last-child').textContent=t('Mi clase','My class');
  document.querySelectorAll('[data-rev-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.revLang===lang)));
  const items=Recall.items(),x=run?.[idx];
  const header='<div class="lesson-intro lilac recall-title"><p class="eyebrow">'+t('PRACTICA A TU RITMO','PRACTICE AT YOUR PACE')+'</p><h1 id="review-title">'+t('Mi repaso','My review')+'</h1><p>'+t('Una pregunta a la vez, sin cronómetro.','One question at a time, with no timer.')+'</p></div>';
  let body;
  if(!run){
   body=items.length?'<h2 tabindex="-1" id="review-focus">'+t('Vuelve a probar lo que te costó','Try what felt tricky again')+'</h2><p>'+t('Te mostraré hasta tres preguntas de tus misiones.','You will see up to three questions from your missions.')+'</p><div class="actions">'+btn('start',t('Empezar el repaso','Start review'),'primary')+'</div>':'<h2 tabindex="-1" id="review-focus">'+t('No hay preguntas pendientes','No questions waiting')+'</h2><p>'+t('Si una pregunta te cuesta en una misión, aparecerá aquí para practicarla después.','If a question feels tricky in a mission, it will show up here for you to try later.')+'</p>';
  }else if(!x){body='<h2 tabindex="-1" id="review-focus">'+t('⭐ ¡Repaso listo!','⭐ Review complete!')+'</h2><p>'+t('Puedes volver a tu clase o descansar.','You can go back to class or take a break.')+'</p>'+(items.length?'<div class="actions">'+btn('again',t('Volver a Mi repaso','Back to My review'))+'</div>':'');}
  else {
   const chooses=x.type==='choice'&&Array.isArray(x.options), imgs=x.icons?.some(Number.isInteger);
   const opts=chooses?'<div class="'+(imgs?'picture-choices':'recall-options')+'">'+x.options.map((v,i)=>{
    const art=drawArt(x.subject,x.icons?.[i]),label=tr(v),mark=i===pick?correct?'correct':'wrong':'';
    return '<button type="button" class="'+(imgs?'picture-option':'option')+' '+mark+'" data-rev="pick-'+i+'" aria-label="'+e(label)+'"'+(correct?' disabled':'')+'>'+art+(!art||correct&&i===pick?'<span>'+e(label)+'</span>':'')+'</button>';
   }).join('')+'</div>':'<form id="review-answer-form" autocomplete="off"><label for="review-answer">'+(x.type==='fraction'?t('Escribe una fracción, como 1/2','Enter a fraction, like 1/2'):t('Escribe solo el número','Enter only the number'))+'</label><div class="actions"><input id="review-answer" inputmode="'+(x.type==='fraction'?'text':'decimal')+'" maxlength="32" value="'+e(typed)+'"'+(correct?' disabled':'')+'><button type="submit" class="primary"'+(correct?' disabled':'')+'>'+t('Comprobar','Check')+'</button></div></form>';
   body='<p class="chip">'+e(tr(names[x.subject]))+' · '+(idx+1)+' / '+run.length+'</p><h2 tabindex="-1" id="review-focus">'+e(tr(x.prompt))+'</h2><div class="actions">'+btn('hear',x.audio?t('🔊 Escuchar la palabra','🔊 Hear the word'):t('🔊 Escuchar la pregunta','🔊 Hear the question'))+'</div>'+opts+
    (result==='wrong'?'<div class="feedback try">'+e(t('Inténtalo otra vez. ','Try again. ')+tr(x.hint))+'</div>':result==='format'?'<div class="feedback try">'+t('Revisa cómo lo escribiste.','Check how you entered your answer.')+'</div>':correct?'<div class="feedback yay">'+e(t('¡Sí! ','Yes! ')+tr(x.why))+'</div>':'')+
    (correct?'<div class="actions">'+btn('next',idx+1===run.length?t('Terminar','Finish'):t('Siguiente','Next'),'primary')+'</div>':'');
  }
  $('#recall-main').innerHTML=header+'<section class="panel recall-panel">'+body+'<a class="recall-back" href="./?lang='+lang+'">'+t('Volver a mi clase','Back to my class')+'</a></section>';
 }
 function normalized(s,x){
  let a=s.trim().replace(/\s/g,'');
  if(x.type==='fraction'){const m=a.match(/^(\d{1,6})[/⁄](\d{1,6})$/);return m&&Number(m[2])>0?Number(m[1])*x.answer[1]===Number(m[2])*x.answer[0]:null;}
  if(x.answer>=1000)a=a.replace(/([.,])(?=\d{3}(?:$|[.,]))/g,'');
  a=a.replace(',','.');
  return /^\d+(\.\d+)?$/.test(a)?Math.abs(Number(a)-x.answer)<1e-8:null;
 }
 function response(value,isChoice){
  const x=run?.[idx];if(!x||correct)return;
  if(isChoice)pick=value;else typed=value;
  const status=isChoice?pick===x.answer:normalized(typed,x);
  correct=status===true;result=status===null?'format':correct?'good':'wrong';
  if(correct)Recall.done(x.id);draw();
  $('#review-status').textContent=$('.recall-panel .feedback')?.textContent||'';
  $(correct?'[data-rev=next]':isChoice?'[data-rev=pick-'+value+']':'#review-answer')?.focus();
 }
 function clean(){result='';pick=null;typed='';correct=false;$('#review-status').textContent='';}
 document.addEventListener('submit',ev=>{if(ev.target.id==='review-answer-form'){ev.preventDefault();response($('#review-answer').value,false);}});
 document.addEventListener('input',ev=>{if(ev.target.id==='review-answer')typed=ev.target.value;});
 document.addEventListener('click',ev=>{
  const b=ev.target.closest('button');if(!b)return;
  if(b.dataset.revLang){Guide.stop();lang=b.dataset.revLang;history.replaceState(null,'','?lang='+lang);draw();$('[data-rev-lang='+lang+']').focus();return;}
  const act=b.dataset.rev,x=run?.[idx];
  if(act==='hear'&&x){const path=x.audio?window.voiceClips?.[x.audio]:null;Guide.play(path,tr(x.prompt),path?'en':lang);return;}
  if(act?.startsWith('pick-')&&x){response(Number(act.slice(5)),true);return;}
  if(act==='start'||act==='again'||act==='next'){Guide.stop();if(act==='start'){run=Recall.items().slice(0,3);idx=0;}else if(act==='next'&&correct)idx++;else if(act==='again'){run=null;idx=0;}clean();draw();$('#review-focus')?.focus();}
 });
 draw();
})();
