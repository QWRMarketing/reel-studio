const fs=require('fs');
const F='C:/Users/Asus/Documents/KinoProjects/r_A8blU2Y5/captions/ff69e899-e72a-45fd-adc2-028cac651c0c.json';
const j=JSON.parse(fs.readFileSync(F,'utf8'));
const W=JSON.parse(fs.readFileSync('./engine/public/projects/nk-hackers/kino_words_fast.json','utf8'));
// [startWordIndex, keyFrom?, keyTo?]  (absolute word indices)
const P=[[0],[8],[15,16,17],[18,24,24],[25,29,29],[33],[41,43,44],[45],[54,56,57],[58],[67,72,73],[74],[79],[85],[91,93,93],
[94],[100,103,104],[105],[108],[113,114,115],[120],[127,134,135],[136],[142,143,144],[145],[149,154,154],[155],[161],[164],
[168,174,174],[175,177,179],[180],[187,188,188],[190,192,192],[197],[203,205,205],[208],[214],[218,223,224],[225,230,230],
[231,239,239],[240],[246,250,251],[252,253,253],[254],[262]];
const END=2662;
const slug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40);
const segs=P.map((p,k)=>{
  const s=p[0], e=(P[k+1]?P[k+1][0]:W.length)-1;
  const ws=W.slice(s,e+1);
  const from=ws[0].a;
  const next=P[k+1]?W[P[k+1][0]].a:null;
  const lastEnd=ws[ws.length-1].b;
  const end = next!==null && next-lastEnd<=30 ? next : (next===null ? END : Math.min(next, lastEnd+12));
  if(ws.length>9) throw new Error('too long '+k);
  const seg={id:`s${String(k).padStart(2,'0')}-${slug(ws.map(w=>w.text).join(' '))}`,from,durationInFrames:end-from,zIndex:1,
    words:ws.map(w=>({text:w.text,from:w.a-from,durationInFrames:w.b-w.a})),style:{}};
  if(p.length===3) seg.key=[p[1]-s,p[2]-s];
  return seg;
});
j.segments=segs; j.mediaId='884d64ce-ed5e-4ec1-aecb-383eaf532ab2';
fs.writeFileSync(F,JSON.stringify(j,null,1));
segs.forEach(s=>console.log((s.from/30).toFixed(2),(s.durationInFrames/30).toFixed(2),s.words.map((w,i)=>s.key&&i>=s.key[0]&&i<=s.key[1]?'['+w.text+']':w.text).join(' ')));
