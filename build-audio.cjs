const fs=require('fs');
const {execFileSync}=require('child_process');
const {vocabulary,scenes,passages}=require('./dist/lesson.js');
const clips=Object.fromEntries(Object.entries(passages).filter(([k])=>k.endsWith('-en')));
vocabulary.forEach((row,i)=>clips['word-'+i]=row[1].replace('St. Nick','Saint Nick'));
scenes.forEach((row,i)=>{
 clips['pair-'+i]=row[1]+'. '+row[2]+'.';
 clips['pair-'+i+'-first']=row[1]+'.';
});
for(const [name,raw] of Object.entries(clips)){
 fs.writeFileSync('.flite.txt',raw.replaceAll('’',"'"));
 execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','lavfi','-i','flite=voice=slt:textfile=.flite.txt','-af','atempo=0.88,volume=1.8,apad=pad_dur=0.20','-ac','1','-ar','24000','-b:a','48k','dist/media/'+name+'.mp3']);
}
fs.rmSync('.flite.txt',{force:true});
