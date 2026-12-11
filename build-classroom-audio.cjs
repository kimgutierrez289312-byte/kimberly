const {execFileSync}=require('child_process');
const fs=require('fs');
const subjects=require('./dist/curriculum.js').filter(x=>x.steps);
fs.mkdirSync('dist/media/classroom',{recursive:true});
for(const s of subjects){
 const rows=[...s.steps.map((a,i)=>['step-'+i,a[3]]),...s.qs.map((a,i)=>['quiz-'+i,a[1]])];
 for(const [k,t] of rows){
  fs.writeFileSync('.class-voice.txt',t.replaceAll('’',"'").replaceAll('“','').replaceAll('”','').replaceAll('___','how many'));
  execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','lavfi','-i','flite=voice=slt:textfile=.class-voice.txt','-af','atempo=0.88,volume=1.7,apad=pad_dur=0.12','-ac','1','-ar','24000','-b:a','48k','dist/media/classroom/'+s.id+'-'+k+'-en.mp3']);
 }
}
fs.rmSync('.class-voice.txt',{force:true});
