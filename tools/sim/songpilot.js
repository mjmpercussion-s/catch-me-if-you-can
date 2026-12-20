// Song autopilot: taps every note in the right direction, off by a random amount up to ±J seconds.
// Any crash = unfair (the player did everything right within J).
// Usage: python3 tools/sim/songmake.py index.html /tmp/song.html && node tools/sim/songpilot.js /tmp/song.html 300
const { chromium } = require('playwright');
const [file,RUNS]=[process.argv[2],+process.argv[3]||50]; // CFG: list of [song number (0 Lagoon, 1 Desert, 2 Neon), speed, J]. Keep J under half a note step, or the taps swap order (= wrong taps).
const CFG=process.argv[4]?JSON.parse(process.argv[4]):[[0,1,0.1],[1,1,0.1],[2,1,0.1],[2,1.25,0.08],[2,1.5,0.07]];
(async()=>{
 const b=await chromium.launch(); const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+file); await p.waitForTimeout(300);
 const res=await p.evaluate(([RUNS,CFG])=>{
  const S=window.__s, DT=1/120, out=[];
  for(const [si,k,J] of CFG){
   let crash=0, grades={};
   for(let r=0;r<RUNS;r++){
    S.mode='music'; S.spd.music=k; S.pickSong(si); S.reset(); S.state='play';
    const plan=S.song.slots.map(s=>({t:s.b+(Math.random()*2-1)*J,d:s.dir})).sort((a,b)=>a.t-b.t);
    let T=-.5, i=0, guard=0;
    while(S.state==='play' && guard++<200000){
      S.update(DT); T+=DT;
      while(i<plan.length && plan[i].t<=T){ S.shift(plan[i].d); i++; }
    }
    if(S.state==="over") crash++; else if(S.state!=="done") grades.bad=(grades.bad||0)+1; grades.n=S.song.n;
   }
   out.push({song:S.SONGS[si].id,speed:k,J,crash,runs:RUNS,notDone:grades.bad||0,last:JSON.stringify(grades.n)});
  }
  return out;
 },[RUNS,CFG]);
 for(const r of res) console.log(JSON.stringify(r)); console.log('errors',errs.slice(0,3)); await b.close();
})();
