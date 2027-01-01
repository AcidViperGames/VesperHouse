/* Vesper House - audio: everything is synthesised live, there are no sound files */
'use strict';
const Au={on:false,mv:.7,sv:.8};
Au.start=()=>{if(Au.c){Au.c.resume();return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=Au.c=new C();
 const comp=c.createDynamicsCompressor();comp.connect(c.destination);Au.mus=c.createGain();Au.sfx=c.createGain();Au.mus.connect(comp);Au.sfx.connect(comp);
 const len=c.sampleRate*3.4,ir=c.createBuffer(2,len,c.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}
 Au.rev=c.createConvolver();Au.rev.buffer=ir;const rg=c.createGain();rg.gain.value=.55;Au.rev.connect(rg);rg.connect(Au.sfx);Au.revM=c.createConvolver();Au.revM.buffer=ir;const rm=c.createGain();rm.gain.value=.6;Au.revM.connect(rm);rm.connect(Au.mus);
 const nb=Au.noise=c.createBuffer(1,c.sampleRate*3,c.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
 Au.vol();
 // wind + drone bed
 const w=c.createBufferSource();w.buffer=nb;w.loop=true;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=320;f.Q.value=2.5;const wg=c.createGain();wg.gain.value=.05;w.connect(f);f.connect(wg);wg.connect(Au.sfx);w.start();
 const l=c.createOscillator(),lg=c.createGain();l.frequency.value=.07;lg.gain.value=170;l.connect(lg);lg.connect(f.frequency);l.start();const l2=c.createOscillator(),lg2=c.createGain();l2.frequency.value=.113;lg2.gain.value=.03;l2.connect(lg2);lg2.connect(wg.gain);l2.start();
 for(const [fr,v] of[[36.7,.09],[55.1,.045],[73.7,.022]]){const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=fr;g.gain.value=v;o.connect(g);g.connect(Au.mus);o.start();const m=c.createOscillator(),mg=c.createGain();m.frequency.value=.05+Math.random()*.1;mg.gain.value=v*.6;m.connect(mg);mg.connect(g.gain);m.start()}
 Au.on=true;setInterval(Au.seq,120)};
Au.vol=()=>{if(!Au.c)return;Au.mus.gain.value=Au.mv*.75;Au.sfx.gain.value=Au.sv};
const hz=m=>440*Math.pow(2,(m-69)/12);
Au.note=(m,t,d,v,k='box',bus)=>{if(!Au.on)return;const c=Au.c,out=bus==='s'?Au.sfx:Au.mus,rv=bus==='s'?Au.rev:Au.revM,g=c.createGain(),f=hz(m)*(1+(Math.random()-.5)*(k==='box'?.004:.001));g.connect(out);g.connect(rv);
 const P={box:[[1,1,'sine'],[4.02,.28,'sine'],[9.1,.07,'sine']],organ:[[1,.5,'triangle'],[2,.25,'sine'],[.5,.35,'sine'],[3,.1,'sine']],pluck:[[1,.7,'triangle'],[2,.25,'sine']],piano:[[1,.8,'triangle'],[2.003,.3,'sine'],[3.01,.14,'sine'],[.999,.4,'sine']],bell:[[.5,.5,'sine'],[1,.7,'sine'],[1.19,.4,'sine'],[2.01,.3,'sine'],[2.74,.2,'sine']]}[k];
 g.gain.setValueAtTime(0,t);if(k==='organ'){g.gain.linearRampToValueAtTime(v,t+.12);g.gain.setValueAtTime(v,t+d*.8);g.gain.linearRampToValueAtTime(.0001,t+d+.3)}else{g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+d)}
 for(const [r,a,ty] of P){const o=c.createOscillator(),q=c.createGain();o.type=ty;o.frequency.value=f*r;q.gain.value=a;o.connect(q);q.connect(g);o.start(t);o.stop(t+d+.4)}};
/* a slow waltz in D minor */
const MEL=[[69,1],[74,1],[77,1],[76,2],[73,1],[74,1],[70,1],[67,1],[69,3],[69,1],[72,1],[77,1],[74,2],[70,1],[67,1],[70,1],[76,1],[73,3],[74,1],[77,1],[81,1],[80,2],[77,1],[79,1],[74,1],[70,1],[69,3],[70,1],[69,1],[67,1],[65,2],[64,1],[61,1],[64,1],[69,1],[62,3]];
const CH=[[50,57,65],[45,61,64],[43,58,62],[50,57,65],[41,57,60],[46,58,62],[43,58,62],[45,61,64],[50,57,65],[40,56,62],[43,58,62],[50,57,65],[43,58,62],[50,57,65],[45,61,64],[50,57,62]];
const STY={foyer:['box',.62,0,.10],library:['piano',.7,-5,.11],dining:['organ',.6,0,.05],music:['piano',.52,0,.12],hall:['box',.8,-2,.07],nursery:['box',.5,12,.06],bedroom:['organ',.75,-3,.05],observatory:['bell',.72,2,.05],cellar:['organ',.68,-12,.09],puzzle:['pluck',.42,-3,.10],title:['box',.66,0,.12]};
Au.style='title';Au.next=0;Au.bar=0;Au.rest=0;
Au.seq=()=>{const c=Au.c;if(!c||c.state!=='running')return;if(Au.mute){Au.next=0;return}if(!Au.next){Au.next=c.currentTime+.6;Au.bar=0}
 while(Au.next<c.currentTime+.5){const [k,b,tr,v]=STY[Au.style]||STY.foyer;const t=Au.next;let acc=0;for(const [m,d] of MEL){const br=acc/3|0;if(br===Au.bar)Au.note(m+tr,t+(acc%3)*b,d*b*(k==='organ'?1:2.4),v,k);acc+=d}
  const h=CH[Au.bar],lo=k==='organ'||k==='bell'?'organ':k;Au.note(h[0]+tr,t,b*3,v*.7,lo);Au.note(h[1]+tr,t+b,b*1.2,v*.32,lo);Au.note(h[2]+tr,t+b,b*1.2,v*.32,lo);Au.note(h[1]+tr,t+2*b,b*1.2,v*.28,lo);Au.note(h[2]+tr,t+2*b,b*1.2,v*.28,lo);
  Au.next+=b*3;if(++Au.bar>=16){Au.bar=0;Au.next+=Au.style==='puzzle'?1.5:11}}};
Au.setStyle=s=>{if(Au.style!==s){Au.style=s;Au.bar=0;if(Au.c)Au.next=Math.max(Au.c.currentTime+1.2,Math.min(Au.next,Au.c.currentTime+2))}};
Au.nz=(t,d,v,f0,f1,q=1,ty='bandpass')=>{if(!Au.on)return;const c=Au.c;t+=c.currentTime;const s=c.createBufferSource();s.buffer=Au.noise;const f=c.createBiquadFilter();f.type=ty;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+d);const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.03,d*.2));g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(Au.sfx);g.connect(Au.rev);s.start(t,Math.random());s.stop(t+d+.1)};
Au.osc=(t,d,v,f0,f1,ty='sine')=>{if(!Au.on)return;const c=Au.c;t+=c.currentTime;const o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.15);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(Au.sfx);g.connect(Au.rev);o.start(t);o.stop(t+d+.05)};
Au.now=()=>Au.c?Au.c.currentTime:0;
Au.creak=(p=1)=>{for(let i=0;i<14;i++)Au.osc(i*.05+Math.random()*.03,.05,.05,(170+i*13+Math.random()*60)*p,(140+i*12)*p,'sawtooth')};
Au.door=()=>{Au.nz(0,.08,.4,1800,900,3);Au.creak(.8);Au.nz(2.6,.25,.5,190,60,1,'lowpass')};
Au.step=s=>{Au.nz(0,.11,.32,s?900:260,s?300:80,1,'lowpass');if(!s&&Math.random()<.12)Au.creak(1.4)};
Au.thunder=()=>{Au.nz(0,.4,.35,1400,180,1,'lowpass');Au.nz(.15,2.9,.9,170,38,1,'lowpass')};
Au.click=()=>Au.nz(0,.045,.3,2400,1200,3);Au.wood=()=>{Au.nz(0,.09,.5,620,260,3);Au.osc(0,.08,.15,210,120)};
Au.glass=()=>{Au.note(88+Math.random()*5,Au.now(),.6,.06,'box','s')};Au.pour=()=>{for(let i=0;i<9;i++)Au.osc(i*.06,.07,.08,420+i*60+Math.random()*90,700+i*70)};
Au.locked=()=>{Au.wood();setTimeout(Au.wood,130)};Au.chime=n=>{for(let i=0;i<n;i++)Au.note(50,Au.now()+i*1.15,3.4,.26,'bell','s')};
Au.good=()=>[62,65,69,74,77].forEach((m,i)=>Au.note(m,Au.now()+i*.11,2.2,.13,'box','s'));Au.bad=()=>{Au.note(44,Au.now(),1.6,.16,'organ','s');Au.note(45,Au.now(),1.6,.16,'organ','s')};
Au.find=()=>[86,81,89].forEach((m,i)=>Au.note(m,Au.now()+i*.16,1.8,.1,'box','s'));Au.sting=()=>{[38,44,50,57,61].forEach(m=>Au.note(m,Au.now(),2.4,.09,'organ','s'));Au.nz(0,1.6,.3,300,2500,2)};
Au.whisper=()=>{for(let i=0;i<12;i++)Au.nz(i*.13+Math.random()*.05,.14,.11,1500+Math.random()*2600,1200+Math.random()*2200,5)};
Au.laugh=()=>{for(let i=0;i<7;i++)Au.osc(i*.19,.15,.16,(250-i*15)*(1+Math.random()*.05),130-i*6,'sawtooth')};
Au.growl=()=>{for(const f of[38,41,57])Au.osc(0,2.6,.2,f*1.3,f*.7,'sawtooth');Au.nz(0,2.4,.45,240,60,2,'lowpass')};Au.heart=()=>{Au.osc(0,.16,.6,60,38);Au.osc(.26,.2,.45,54,34)};
/* wordless murmuring for the dead, or the computer's own voices when enabled */
Au.vs=[];Au.say=(txt,o)=>{Au.hush();if(Au.speech&&window.speechSynthesis){const u=new SpeechSynthesisUtterance(txt),vs=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)),fem=vs.filter(v=>/zira|hazel|susan|female|aria|jenny|sonia|libby|catherine|heera/i.test(v.name)),mal=vs.filter(v=>!fem.includes(v));const p=o.f?fem:mal;u.voice=p[(o.n||0)%Math.max(1,p.length)]||vs[0]||null;u.pitch=o.sp??1;u.rate=o.sr??.85;u.volume=Au.sv;speechSynthesis.speak(u);return}
 if(!Au.on)return;const c=Au.c,bus=c.createGain();bus.gain.value=o.v??.5;bus.connect(Au.sfx);const rv=c.createGain();rv.gain.value=1.3;bus.connect(rv);rv.connect(Au.rev);Au.vs.push(bus);let t=c.currentTime+.08;const VW=[[730,1090],[270,2290],[390,1990],[570,840],[440,1020],[300,870],[530,1840]];
 for(const w of txt.split(/\s+/)){const n=Math.max(1,Math.round(w.length/3.3));for(let i=0;i<n;i++){const d=(o.d||.13)*(.8+Math.random()*.5),f=o.p*(1+(Math.random()-.5)*.22),s=c.createOscillator();s.type='sawtooth';s.frequency.setValueAtTime(f,t);s.frequency.linearRampToValueAtTime(f*.92,t+d);const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.35,t+d*.3);g.gain.linearRampToValueAtTime(0,t+d);const vw=VW[Math.random()*7|0];for(const q of vw){const b=c.createBiquadFilter();b.type='bandpass';b.frequency.value=q*(o.f?1.17:1);b.Q.value=9;s.connect(b);b.connect(g)}g.connect(bus);if(o.low){const z=c.createOscillator(),q=c.createGain(),lp=c.createBiquadFilter();z.type="square";z.frequency.value=f*.5;lp.type="lowpass";lp.frequency.value=420;q.gain.value=o.low;z.connect(lp);lp.connect(q);q.connect(g);z.start(t);z.stop(t+d)}s.start(t);s.stop(t+d);t+=d*.85}t+=/[.,!?;:—…]$/.test(w)?.26:.045}};
Au.hush=()=>{for(const b of Au.vs)try{b.gain.linearRampToValueAtTime(0,Au.c.currentTime+.12)}catch(e){}Au.vs=[];if(window.speechSynthesis)speechSynthesis.cancel()};
