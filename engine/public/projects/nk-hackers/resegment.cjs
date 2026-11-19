const fs=require('fs');
const F='C:/Users/Asus/Documents/KinoProjects/r_A8blU2Y5/captions/ff69e899-e72a-45fd-adc2-028cac651c0c.json';
const j=JSON.parse(fs.readFileSync(F,'utf8'));
let W=[];
for(const s of j.segments) for(const w of s.words) W.push({text:w.text,a:s.from+w.from,b:s.from+w.from+w.durationInFrames});
// text fixes
const fix=(i,t)=>{W[i].text=t};
for(let i=0;i<W.length;i++){
  const t=W[i].text, n=W[i+1]&&W[i+1].text;
  if(t==='reward?') fix(i,'reward:');
  if(t==='Money,') fix(i,'money,');
  if(t==='privileges,') fix(i,'privileges');
  if(t==='it'&&n==='blocked'){fix(i,"it's");}
  if(t==='blocked') fix(i,'blocked.');
  if(t==='July') fix(i,'July,');
  if(t==='Taiwan') fix(i,"Taiwan's");
  if(t==='government') fix(i,'government.');
  if(t==='Eight') fix(i,'Eight');
  if(t==='agents'&&n==='21') fix(i,'agents.');
  if(t==='systems'&&n==='four') {fix(i,'systems.');}
  if(t==='four'&&n==='days'){fix(i,'Four');}
  if(t==='days'&&n==='Almost') fix(i,'days.');
  if(t==='humans') fix(i,'humans.');
  if(t==='Deer,') fix(i,'Deere.');
  if(t==='Cummins.') fix(i,'Cummins.');
  if(t==='chair,') fix(i,'CHAIR');
  if(t==='cybersecurity') fix(i,'cybersecurity,');
  if(t==='five') fix(i,'5');
  if(t==='Korea,'&&n==='and') {fix(i,'Korea.'); W[i+1].text='And';}
}
// merge Shark Ninja
for(let i=0;i<W.length-1;i++) if(W[i].text==='Shark'&&/^Ninja/.test(W[i+1].text)){W[i]={text:'SharkNinja.',a:W[i].a,b:W[i+1].b};W.splice(i+1,1);}
fs.writeFileSync('./engine/public/projects/nk-hackers/kino_words_fixed.json',JSON.stringify(W));
W.forEach((w,i)=>process.stdout.write(i+':'+w.text+' '));
