// Runs many games with a perfect-reflex autopilot. Reports crashes (= unwinnable situations).
const { chromium, devices } = require('playwright');
const file=process.argv[2], RUNS=+process.argv[3]||200;
(async()=>{
 const b=await chromium.launch(); const c=await b.newContext({...devices['Pixel 7']});
 const p=await c.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+file); await p.waitForTimeout(300);
 const res=await p.evaluate((RUNS)=>{
  const G=window.__g, DT=1/60, HOR=2.0;
  function sim(o,P){ // can the player survive HOR seconds with option o = {L,d}?
    const rel=G.v-30, steer=140+G.v*.25;
    let x=G.px, tgt=G.LANES[G.pl];
    const cs=G.cars.filter(c=>!c.dead).map(c=>({x:c.x,y:c.y,h:c.h,tx:c.tx,sig:c.sig,dir:c.dir,lane:c.lane}));
    for(let t=0;t<HOR;t+=DT){
      if(t>=o.d) tgt=G.LANES[o.L];
      x+=Math.max(-steer*DT,Math.min(steer*DT,tgt-x));
      for(const c of cs){
        c.y+=rel*DT;
        if(c.sig>0){c.sig-=DT; if(c.sig<=0&&c.dir){c.lane+=c.dir;c.tx=G.LANES[c.lane];}}
        if(c.x!==c.tx){const st=(window.__slide||28)*DT;c.x=Math.abs(c.tx-c.x)<=st?c.tx:c.x+Math.sign(c.tx-c.x)*st;}
        if(Math.abs(c.y-P)<(c.h+15)/2-1&&Math.abs(c.x-x)<8) return t;
      }
    }
    return 99;
  }
  const out={crash:0,survived:0,trapAtChanger:0,trapOther:0,times:[],speeds:[]};
  for(let r=0;r<RUNS;r++){
    G.reset(); G.state='play'; let noSafe=false;
    while(G.state==='play' && G.t<100){
      const P=G.py(); let pick=null, bestT=-1, bestO=null;
      const opts=[{L:G.pl,d:0}];
      for(const d of [0,.1,.2,.3,.45,.6]) for(const L of [0,1,2]) if(L!==G.pl) opts.push({L,d});
      for(const o of opts){const s=sim(o,P); if(s>=99){pick=o;break} if(s>bestT){bestT=s;bestO=o}}
      noSafe=!pick; const o=pick||bestO;
      if(o.d===0&&o.L!==G.pl){const k=o.L-G.pl; for(let i=0;i<Math.abs(k);i++)G.shift(Math.sign(k));}
      G.update(DT);
    }
    if(G.state==='over'){
      out.crash++; out.times.push(+G.t.toFixed(1)); out.speeds.push(Math.round(G.v/2.2+30));
      const P=G.py(); const hit=G.cars.find(c=>Math.abs(c.y-P)<(c.h+15)/2&&Math.abs(c.x-G.px)<9);
      if(hit&&(hit.dir||hit.x!==hit.tx)) out.trapAtChanger++; else out.trapOther++;
    } else out.survived++;
  }
  return out;
 },RUNS);
 console.log(JSON.stringify(res),'errors',errs.slice(0,3));
 await b.close();
})();
