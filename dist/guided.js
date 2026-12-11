'use strict';
window.Guide=(()=>{
 let audio;
 function stop(){if(audio){audio.pause();audio=null}if('speechSynthesis' in window)speechSynthesis.cancel()}
 function natural(text,lang){
   if(!text||!('speechSynthesis' in window))return;
   const u=new SpeechSynthesisUtterance(text.replaceAll('___',lang==='en'?'blank':'espacio'));u.lang=lang==='en'?'en-US':'es-MX';u.rate=.84;
   const voices=speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().startsWith(lang));
   const score=v=> (/natural|premium|enhanced|neural|google|samantha|ava|aria|jenny/i.test(v.name)?10:0)+(v.lang===u.lang?4:0)+(!/espeak|compact/i.test(v.name)?2:0);
   if(voices.length)u.voice=voices.sort((a,b)=>score(b)-score(a))[0];
   speechSynthesis.speak(u);
 }
 function play(path,text,lang){stop();if(!path){natural(text,lang);return}const a=new Audio(path);audio=a;a.play().catch(()=>{if(audio===a)natural(text,lang)})}
 function cues(t,index){return '<ol class="step-cues" aria-label="'+t('Pasos','Steps')+'">'+t(['Lee y escucha','Mira','Practica','Recuerda'],['Read & listen','See it','Try it','Recall']).map((x,i)=>'<li '+(i===index?'aria-current="step"':'')+'><b aria-hidden="true">'+(i+1)+'</b>'+x+'</li>').join('')+'</ol>'}
 return {stop,play,cues};
})();
