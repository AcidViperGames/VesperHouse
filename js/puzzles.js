/* =====================================================================
   VESPER HOUSE - puzzles.

   S P O I L E R S   B E L O W .   If you intend to play, stop here.





   ===================================================================== */
'use strict';
const W=1000,H=600,P={};
const txt=(g,s,x,y,sz=20,c='#d8c79c',al='center',st='')=>{g.font=`${st} ${sz}px ${FONT}`;g.fillStyle=c;g.textAlign=al;g.textBaseline='middle';g.fillText(s,x,y)};
const rrect=(g,x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
const gold=(g,y0,y1)=>{const k=g.createLinearGradient(0,y0,0,y1);k.addColorStop(0,'#e6c67a');k.addColorStop(.5,'#8d6424');k.addColorStop(1,'#d0a550');return k};
const mir=o=>Object.assign({down(){},move(){},up(){},draw(){},key(){}},o);

/* 1 -- the shelf */
P.library=mir({title:'The Seven Volumes',riddle:'Set them in their proper order. Take up one book, then another, and they will change places.',
 hints:['Begin with the Bone, whose place is certain. Next, see how little room the Raven and the Crown leave themselves.','If the Crown stood first, the Key could not come before it. So the Crown is last, and the Raven third.'],
 B:[['Moon','#23222c'],['Raven','#254468'],['Rose','#7a1826'],['Key','#a57c28'],['Crown','#4d2468'],['Bone','#c9bea2'],['Serpent','#22563a']],T:[3,2,1,5,0,6,4],
 clues:['The Bone lies at the dead centre.','Three volumes, no more and no fewer, part the Raven from the Crown.','The Serpent follows directly after the Moon.','The Key and the Rose have never been separated.','The Key has never once touched the Raven.','The Moon stands nearer the Crown than does the Rose.','The Crown keeps to one end, and the Key comes before it.'],
 ok(o){const p=n=>o.indexOf(n);return[p(5)===3,Math.abs(p(1)-p(4))===4,p(6)===p(0)+1,Math.abs(p(3)-p(2))===1,Math.abs(p(3)-p(1))!==1,Math.abs(p(0)-p(4))<Math.abs(p(2)-p(4)),p(3)<p(4)&&(p(4)===6||p(4)===0)]},
 init(){this.o=[4,0,3,6,2,1,5];this.sel=-1;this.x=this.o.map((b,i)=>0);this.pos={};this.o.forEach((b,i)=>this.pos[b]=i)},
 icon(g,n,x,y){g.save();g.translate(x,y);g.strokeStyle=g.fillStyle=n===5?'#4a3a20':'#e2bf6c';g.lineWidth=3.5;g.lineCap='round';g.beginPath();
  if(n===0){g.arc(0,0,18,.6,TAU-.6);g.quadraticCurveTo(-4,0,15,10);g.fill()}
  else if(n===1){g.moveTo(-22,6);g.quadraticCurveTo(-6,-20,10,-10);g.lineTo(24,-6);g.lineTo(10,-2);g.quadraticCurveTo(4,14,-22,6);g.fill();g.beginPath();g.moveTo(0,8);g.lineTo(0,20);g.moveTo(5,6);g.lineTo(6,19);g.stroke()}
  else if(n===2){for(let i=0;i<5;i++){const a=i/5*TAU-PI/2;g.moveTo(0,-4);g.arc(Math.cos(a)*9,Math.sin(a)*9-4,8,0,TAU)}g.fill();g.beginPath();g.moveTo(0,12);g.lineTo(0,28);g.lineTo(9,20);g.stroke()}
  else if(n===3){g.arc(0,-12,9,0,TAU);g.moveTo(0,-3);g.lineTo(0,24);g.moveTo(0,24);g.lineTo(9,24);g.moveTo(0,16);g.lineTo(8,16);g.stroke()}
  else if(n===4){g.moveTo(-20,14);g.lineTo(-22,-12);g.lineTo(-9,2);g.lineTo(0,-18);g.lineTo(9,2);g.lineTo(22,-12);g.lineTo(20,14);g.fill()}
  else if(n===5){g.lineWidth=7;g.moveTo(-9,14);g.lineTo(9,-14);g.stroke();for(const[a,b]of[[-14,12],[-7,19],[14,-12],[7,-19]]){g.beginPath();g.arc(a,b,5.5,0,TAU);g.fill()}}
  else{g.moveTo(-14,20);g.bezierCurveTo(22,18,-26,0,0,-4);g.bezierCurveTo(24,-8,2,-22,-6,-16);g.stroke();g.beginPath();g.arc(-7,-16,5,0,TAU);g.fill()}g.restore()},
 draw(g,t){const x0=52;g.fillStyle='#120905';g.fillRect(x0-22,60,560,440);g.fillStyle='#3a2010';g.fillRect(x0-30,500,576,26);g.fillRect(x0-30,44,576,18);
  for(const b of this.o){const i=this.o.indexOf(b);this.pos[b]+=(i-this.pos[b])*.18;const x=x0+this.pos[b]*74,up=this.sel===i?24:0,h=360+((b*37)%5)*14,y=498-h-up;const c=this.B[b][1];g.fillStyle=c;rrect(g,x,y,70,h,6);g.fill();const k=g.createLinearGradient(x,0,x+70,0);k.addColorStop(0,'rgba(0,0,0,.6)');k.addColorStop(.35,'rgba(255,240,200,.2)');k.addColorStop(1,'rgba(0,0,0,.65)');g.fillStyle=k;g.fill();g.fillStyle=gold(g,y,y+h);for(const q of[26,34,110,h-80,h-34,h-26])g.fillRect(x+3,y+q,64,q===26||q===h-34?4:2);this.icon(g,b,x+35,y+72);g.save();g.translate(x+36,y+h-92);g.rotate(-PI/2);txt(g,this.B[b][0].toUpperCase(),0,0,25,b===5?'#4a3a20':'#e2bf6c','left');g.restore()}
  txt(g,'The librarian’s note',778,72,25,'#d8b468','center','italic');this.clues.forEach((c,i)=>{const ws=c.split(' ');let l='',y=124+i*62;const ls=[];g.font=`19px ${FONT}`;for(const w of ws){if(g.measureText(l+w).width>362){ls.push(l);l=''}l+=w+' '}ls.push(l);ls.forEach((s,j)=>txt(g,s,618,y+j*23-(ls.length-1)*11.5,19,'#d6cbb0','left'));txt(g,'❧',596,y,18,'#8a6a30')})},
 down(x,y){const i=Math.floor((x-52)/74);if(i<0||i>6||y<60||y>510)return;if(this.sel<0){this.sel=i;Au.click()}else{const o=this.o;[o[i],o[this.sel]]=[o[this.sel],o[i]];this.sel=-1;Au.wood()}},
 solved(){return this.sel<0&&this.ok(this.o).every(Boolean)},auto(){this.sel=-1;this.o=[...this.T]}});

/* 2 -- the carafes */
P.dining=mir({title:'A Fair Measure',riddle:'Twelve measures of wine and two diners who trust nobody. Leave exactly six in each of the two larger carafes. Choose one to pour from, then one to pour into.',
 hints:['Nothing here may be judged by eye. You may only pour until one vessel is empty, or the other full. The smallest carafe is a tool, not a place setting.','Fill the five, and pour the five into the seven. Do so again: what is left behind in the five is the beginning of the answer. Empty the seven back into the twelve whenever it is full.'],
 C:[12,7,5],init(){this.v=[12,0,0];this.d=[12,0,0];this.sel=-1;this.n=0},X:[230,520,770],
 pour(v,a,b){const q=Math.min(v[a],this.C[b]-v[b]),r=[...v];r[a]-=q;r[b]+=q;return r},
 shape(g,i){const h=i===0?390:i===1?300:240,w=i===0?104:i===1?88:78,x=this.X[i],y=500;g.beginPath();g.moveTo(x-w*.85,y);g.bezierCurveTo(x-w*1.15,y-h*.35,x-w*.95,y-h*.5,x-w*.34,y-h*.7);g.lineTo(x-w*.3,y-h*.93);g.lineTo(x-w*.5,y-h);g.lineTo(x+w*.5,y-h);g.lineTo(x+w*.3,y-h*.93);g.lineTo(x+w*.34,y-h*.7);g.bezierCurveTo(x+w*.95,y-h*.5,x+w*1.15,y-h*.35,x+w*.85,y);g.closePath();return[h,w,x,y]},
 draw(g,t){g.fillStyle='#2a160b';g.fillRect(40,500,920,34);g.fillStyle='rgba(255,210,140,.12)';g.fillRect(40,500,920,3);for(let i=0;i<3;i++){this.d[i]+=(this.v[i]-this.d[i])*.09;g.save();if(this.sel===i)g.translate(0,-16);const [h,w,x,y]=this.shape(g,i);g.save();g.clip();const lv=y-h*.68*this.d[i]/this.C[i];g.fillStyle='#4e0616';g.beginPath();g.moveTo(x-200,y+5);for(let q=-200;q<=200;q+=10)g.lineTo(x+q,lv+Math.sin(q*.05+t*2.4)*(this.d[i]>.05?1.8:-6));g.lineTo(x+200,y+5);g.fill();const k=g.createLinearGradient(x-w,0,x+w,0);k.addColorStop(0,'rgba(200,230,240,.28)');k.addColorStop(.2,'rgba(255,255,255,.05)');k.addColorStop(.75,'rgba(255,255,255,.02)');k.addColorStop(1,'rgba(200,230,240,.22)');g.fillStyle=k;g.fillRect(x-200,y-h,400,h);g.fillStyle='rgba(255,240,220,.25)';g.beginPath();g.ellipse(x-w*.6,y-h*.3,w*.08,h*.16,.12,0,TAU);g.fill();g.restore();this.shape(g,i);g.strokeStyle=this.sel===i?'#f0cf86':'rgba(210,225,225,.55)';g.lineWidth=3;g.stroke();g.restore();txt(g,`${this.v[i]} of ${this.C[i]}`,x,560,26,i<2&&this.v[i]===6?'#f0cf86':'#cdbf98')}txt(g,`${this.n} pourings`,930,60,18,'#8a7850','right','italic')},
 down(x,y){const i=this.X.findIndex(q=>Math.abs(x-q)<125);if(i<0)return;if(this.sel<0){if(this.v[i]){this.sel=i;Au.glass()}}else{if(i!==this.sel){const r=this.pour(this.v,this.sel,i);if(r+''!==this.v+''){this.v=r;this.n++;Au.pour()}else Au.glass()}this.sel=-1}},
 solved(){return this.v[0]===6&&this.v[1]===6},auto(){this.v=[6,6,0]}});

/* 3 -- the piano */
P.music=mir({title:'Encore',riddle:'The piano will play you a phrase. Give it back the answer it wants. It does not want an echo.',
 hints:['Have you listened to the gramophone? Mirrors, in this house, are often covered. Music is less careful.','Play each phrase from its last note to its first.'],
 K:[62,64,65,67,69,70,73,74],F:[[4,7,2,0],[7,5,3,4,1],[0,2,4,6,7,5]],btn:['Listen again',function(){this.play()}],
 init(){this.lv=0;this.inp=[];this.lit={};this.who={};this.msg='';setTimeout(()=>Game.pz===this&&this.play(),1100)},
 play(){if(this.busy)return;this.busy=1;this.inp=[];this.msg='Listen…';const f=this.F[this.lv],my=this.tok=Math.random();f.forEach((n,i)=>setTimeout(()=>{if(this.tok!==my||Game.pz!==this)return;this.press(n,1)},500+i*620));setTimeout(()=>{this.busy=0;if(this.tok===my)this.msg='Your answer?'},600+f.length*620)},
 press(n,gh){this.lit[n]=1;this.who[n]=gh;Au.note(this.K[n],Au.now(),2.2,.28,'piano','s')},
 R(i){return[90+i*103,190,98,320]},
 draw(g,t){g.fillStyle='#080607';g.fillRect(70,120,860,405);g.fillStyle='#4a0d14';g.fillRect(80,180,840,10);for(let i=0;i<8;i++){const [x,y,w,h]=this.R(i),l=this.lit[i]=Math.max(0,(this.lit[i]||0)-.022);const k=g.createLinearGradient(0,y,0,y+h);k.addColorStop(0,'#a8996f');k.addColorStop(.1,'#e4d8b6');k.addColorStop(1,'#cbbd94');g.fillStyle=k;rrect(g,x,y,w,h+(l>.5?8:0),[0,0,8,8]);g.fill();if(l){g.fillStyle=this.who[i]?`rgba(70,120,200,${l*.65})`:`rgba(220,140,40,${l*.6})`;g.fill()}txt(g,i+1,x+w/2,y+h-26,20,'#7a6a48')}
  for(const i of[0,2,3,4,6]){g.fillStyle='#0c0a0c';rrect(g,90+i*103+70,190,60,190,[0,0,6,6]);g.fill();g.fillStyle='rgba(255,255,255,.08)';g.fillRect(90+i*103+76,194,48,176)}
  for(let i=0;i<3;i++){g.beginPath();g.arc(450+i*50,150,9,0,TAU);g.fillStyle=i<this.lv?'#f0c060':'#2a2018';g.fill();g.strokeStyle='#8a6a30';g.lineWidth=2;g.stroke()}
  txt(g,this.msg,500,80,28,'#d8c79c','center','italic');const f=this.F[this.lv];if(f)for(let i=0;i<f.length;i++){g.beginPath();g.arc(500+(i-(f.length-1)/2)*26,562,6,0,TAU);g.fillStyle=i<this.inp.length?'#f0c060':'#3a2c1c';g.fill()}},
 hit(n){if(this.busy||this.lv>2)return;this.press(n);this.inp.push(n);const f=[...this.F[this.lv]].reverse(),i=this.inp.length-1;if(this.inp[i]!==f[i]){this.msg='No.';this.busy=1;setTimeout(()=>{Au.bad()},250);setTimeout(()=>{this.busy=0;if(Game.pz===this)this.play()},1700)}else if(this.inp.length===f.length){this.lv++;this.inp=[];this.msg='Yes…';if(this.lv<3){this.busy=1;setTimeout(()=>{this.busy=0;if(Game.pz===this)this.play()},1500)}}},
 down(x,y){for(let i=0;i<8;i++){const r=this.R(i);if(x>r[0]&&x<r[0]+r[2]&&y>r[1]&&y<r[1]+r[3])this.hit(i)}},key(k){if(k>='1'&&k<='8')this.hit(+k-1)},
 solved(){return this.lv>2},auto(){this.lv=3;this.tok=0}});

/* 4 -- the toy chest */
P.nursery=mir({title:'The Toy Chest',riddle:'She wants the little red coach. It can only leave by the gap on the right. The toys slide along their length, and nobody is to lift them.',
 hints:['Work backwards. What stands directly before the gap? And what must shift before that can?','The way in is often to push the coach back, away from the gap, before you bring it forward.'],
 L:[[0,2,2,0],[2,4,2,0],[1,4,2,1],[5,0,2,1],[1,3,2,0],[3,0,2,1],[3,5,2,0],[3,2,2,1],[5,3,2,1],[4,3,2,1],[4,1,2,1]],
 init(){this.p=this.L.map(a=>[...a]);this.dr=null;this.n=0},S:80,X:260,Y:62,
 occ(p,sk){const m={};p.forEach(([x,y,l,v],i)=>{if(i!==sk)for(let k=0;k<l;k++)m[(x+(v?0:k))+','+(y+(v?k:0))]=1});return m},
 range(p,i){const m=this.occ(p,i),[x,y,l,v]=p[i];let a=0,b=0;const fr=(X,Y)=>X>=0&&Y>=0&&X<6&&Y<6&&!m[X+','+Y];while(v?fr(x,y+a-1):fr(x+a-1,y))a--;while(v?fr(x,y+l+b):fr(x+l+b,y))b++;return[a,b]},
 draw(g,t){const {S,X,Y}=this;g.fillStyle='#3b2110';rrect(g,X-26,Y-26,S*6+52,S*6+52,12);g.fill();g.fillStyle='#160c07';g.fillRect(X,Y,S*6,S*6);g.fillRect(X+S*6-2,Y+S*2,30,S);txt(g,'→',X+S*6+48,Y+S*2.5,38,'#b8904a');g.strokeStyle='rgba(255,220,160,.05)';g.lineWidth=1;for(let i=1;i<6;i++){g.beginPath();g.moveTo(X+i*S,Y);g.lineTo(X+i*S,Y+S*6);g.moveTo(X,Y+i*S);g.lineTo(X+S*6,Y+i*S);g.stroke()}
  const cs=['#8e1a1a','#27506f','#8a6a24','#2f5f42','#5d3266','#7b7264','#6a3a1c','#33506a','#6f5a2a','#40604a','#6a3a5a','#5a5a66','#7a4a2a'];this.p.forEach(([x,y,l,v],i)=>{let o=this.dr&&this.dr.i===i?this.dr.o:0;const px=X+(x+(v?0:o))*S+5,py=Y+(y+(v?o:0))*S+5,w=(v?1:l)*S-10,h=(v?l:1)*S-10;g.fillStyle='rgba(0,0,0,.5)';rrect(g,px+4,py+6,w,h,12);g.fill();g.fillStyle=cs[i%13];rrect(g,px,py,w,h,12);g.fill();const k=g.createLinearGradient(px,py,px,py+h);k.addColorStop(0,'rgba(255,240,210,.3)');k.addColorStop(.3,'rgba(255,240,210,0)');k.addColorStop(1,'rgba(0,0,0,.45)');g.fillStyle=k;g.fill();g.strokeStyle=i?'rgba(230,200,140,.35)':'#f0cf86';g.lineWidth=2.5;rrect(g,px+7,py+7,w-14,h-14,7);g.stroke();
   g.fillStyle=g.strokeStyle;if(!i){for(const q of[.25,.75]){g.beginPath();g.arc(px+w*q,py+h*.72,10,0,TAU);g.lineWidth=3;g.stroke()}g.fillRect(px+w*.3,py+h*.25,w*.16,h*.28);g.fillRect(px+w*.54,py+h*.25,w*.16,h*.28)}else for(let q=0;q<l;q++){const cx=px+(v?w/2:w*(q+.5)/l),cy=py+(v?h*(q+.5)/l:h/2);g.beginPath();if(i%3===0)g.arc(cx,cy,10,0,TAU);else if(i%3===1)for(let a=0;a<10;a++){const A=a/10*TAU-PI/2,r=a%2?5:13;g.lineTo(cx+Math.cos(A)*r,cy+Math.sin(A)*r)}else{g.moveTo(cx,cy-12);g.lineTo(cx+10,cy);g.lineTo(cx,cy+12);g.lineTo(cx-10,cy)}g.fill()}})},
 down(x,y){const cx=(x-this.X)/this.S,cy=(y-this.Y)/this.S;this.p.forEach(([a,b,l,v],i)=>{if(cx>=a&&cy>=b&&cx<a+(v?1:l)&&cy<b+(v?l:1)){const r=this.range(this.p,i);if(!i&&a+l+r[1]===6)r[1]+=2;this.dr={i,v,s:v?cy:cx,o:0,r}}})},
 move(x,y){const d=this.dr;if(d)d.o=clamp((d.v?(y-this.Y):(x-this.X))/this.S-d.s,d.r[0],d.r[1])},
 up(){const d=this.dr;if(!d)return;const k=Math.round(d.o);if(k){this.p[d.i][d.v?1:0]+=k;this.n++;Au.wood()}this.dr=null},
 solved(){return this.p[0][0]>=4},auto(){this.p=[[4,2,2,0]]}});

/* 5 -- the hand mirrors */
P.bedroom=mir({title:'Vanity',riddle:'Moonlight enters at the left. Turn the hand mirrors so that a single beam wakes every rose, and comes to rest upon the dark glass.',
 hints:['Follow the light only as far as the first place it goes astray. Then ask which roses could be reached only from a certain side.','Begin at the dark glass and walk backwards. Light travels as happily in that direction as in the other.'],
 L:{s:0,r:['6,3','3,3','5,2','4,3','6,5'],e:[6,6],m:[[3,1,1,0],[2,4,0,1],[7,1,0,1],[0,1,1,1],[6,2,1,0],[4,1,0,0],[1,3,0,0],[4,0,1,0],[1,1,1,1],[4,4,0,1],[3,2,1,0],[5,1,0,0],[5,3,0,1],[0,2,0,0]]},S:78,X:188,Y:46,
 init(){this.m={};for(const [x,y,o] of this.L.m)this.m[x+','+y]=o;this.a={}},
 trace(m){let x=-1,y=this.L.s,dx=1,dy=0;const pts=[[x,y]],hit=new Set();for(let n=0;n<200;n++){x+=dx;y+=dy;pts.push([x,y]);if(x<0||y<0||x>7||y>5)return{pts,hit,end:[x,y]};const k=x+','+y;if(this.L.r.includes(k))hit.add(k);if(m[k]!==undefined){if(m[k])[dx,dy]=[-dy,-dx];else[dx,dy]=[dy,dx]}}return{pts,hit,end:null}},
 good(m){const r=this.trace(m);return r.hit.size===this.L.r.length&&r.end&&r.end+''===this.L.e+''},
 draw(g,t){const {S,X,Y}=this,cx=x=>X+(x+.5)*S,cy=y=>Y+(y+.5)*S;g.fillStyle='#120a12';g.fillRect(X,Y,S*8,S*6);for(let i=0;i<8;i++)for(let j=0;j<6;j++){g.fillStyle=(i+j)%2?'rgba(120,70,100,.13)':'rgba(120,70,100,.05)';g.fillRect(X+i*S,Y+j*S,S,S)}g.strokeStyle='#7a5a28';g.lineWidth=4;g.strokeRect(X-4,Y-4,S*8+8,S*6+8);
  g.fillStyle='#cfe0ff';g.beginPath();g.arc(cx(-1)-14,cy(this.L.s),20,.7,TAU-.7);g.quadraticCurveTo(cx(-1)-20,cy(this.L.s),cx(-1)+1,cy(this.L.s)+13);g.fill();
  const [ex,ey]=this.L.e,r=this.trace(this.m),lit=r.end&&r.end+''===this.L.e+'';g.save();g.translate(cx(ex),cy(ey));g.fillStyle=lit?'#a8c4f0':'#08080c';g.beginPath();g.ellipse(0,0,22,28,0,0,TAU);g.fill();g.strokeStyle='#c79a48';g.lineWidth=5;g.stroke();g.restore();
  for(const [w,a] of[[13,.1],[6,.28],[2,.95]]){g.strokeStyle=`rgba(185,212,255,${a*(.9+.1*Math.sin(t*3))})`;g.lineWidth=w;g.lineJoin='round';g.beginPath();r.pts.forEach(([x,y],i)=>i?g.lineTo(cx(x),cy(y)):g.moveTo(cx(x),cy(y)));g.stroke()}
  for(const k of this.L.r){const [x,y]=k.split(',').map(Number),h=r.hit.has(k);g.save();g.translate(cx(x),cy(y));if(h){g.shadowColor='#ff5070';g.shadowBlur=26}g.fillStyle=h?'#d8304a':'#3e1a24';for(let q=0;q<6;q++){const a=q/6*TAU+(h?t*.2:0);g.beginPath();g.arc(Math.cos(a)*11,Math.sin(a)*11,10,0,TAU);g.fill()}g.fillStyle=h?'#ff8090':'#54242f';g.beginPath();g.arc(0,0,9,0,TAU);g.fill();g.restore()}
  for(const k in this.m){const [x,y]=k.split(',').map(Number),w=this.m[k]?-PI/4:PI/4;this.a[k]=(this.a[k]??w)+(w-(this.a[k]??w))*.2;g.save();g.translate(cx(x),cy(y));g.rotate(this.a[k]);g.fillStyle='rgba(0,0,0,.4)';rrect(g,-33,1,66,10,5);g.fill();g.fillStyle=gold(g,-7,7);rrect(g,-34,-6,68,12,6);g.fill();g.fillStyle='#dbe8f6';rrect(g,-26,-2.5,52,5,2);g.fill();g.restore()}},
 down(x,y){const k=Math.floor((x-this.X)/this.S)+','+Math.floor((y-this.Y)/this.S);if(this.m[k]!==undefined){this.m[k]^=1;Au.glass()}},
 solved(){return this.good(this.m)},auto(){for(const [x,y,,s] of this.L.m)this.m[x+','+y]=s}});

/* 6 -- the orrery */
P.observatory=mir({title:'Conjunction',riddle:'Bring all five worlds into line beneath the star at the top. The coloured beads on each lever show which worlds it turns.',
 hints:['Four of the levers turn two worlds each, but one turns a single world. Look for the world that only one lever can reach, and settle that one first.','Work from the top lever down. Use I until the silver world is under the star, then leave I alone. Use II for the gold, III for the blue, IV for the red, and V for the green.'],
 M:[[1,1,0,0,0],[0,1,1,0,0],[0,0,1,1,0],[0,0,0,1,1],[0,0,0,0,1]],SC:[2,-1,3,-2,1],R:[70,112,154,196,240],C:['#dfe3ea','#e8b030','#3f8fe0','#d8402c','#3fae62'],
 init(){this.p=[0,0,0,0,0];this.SC.forEach((k,i)=>this.lev(i,-k));this.a=[...this.p];this.pull=[0,0,0,0,0];this.hv=-1},
 lev(i,s){this.M[i].forEach((v,j)=>this.p[j]+=v*s)},home(i){return((this.p[i]%8)+8)%8===0},
 ball(g,x,y,s,c){const q=g.createRadialGradient(x-s*.3,y-s*.3,1,x,y,s);q.addColorStop(0,'#fff');q.addColorStop(.3,c);q.addColorStop(.75,c);q.addColorStop(1,'#0c0808');g.fillStyle=q;g.beginPath();g.arc(x,y,s,0,TAU);g.fill()},
 draw(g,t){const cx=290,cy=305;g.fillStyle='#070b18';g.beginPath();g.arc(cx,cy,275,0,TAU);g.fill();g.strokeStyle='#8a6428';g.lineWidth=6;g.stroke();for(let i=0;i<70;i++){g.fillStyle=`rgba(220,230,255,${.1+.25*Math.abs(Math.sin(i*7+t*.6))})`;const a=i*2.4,r=30+(i*53)%235;g.fillRect(cx+Math.cos(a)*r,cy+Math.sin(a)*r,1.8,1.8)}
  for(let i=0;i<8;i++){const a=i/8*TAU-PI/2;g.strokeStyle=i?'rgba(200,170,100,.12)':'rgba(240,207,134,.6)';g.lineWidth=i?1:3;g.beginPath();g.moveTo(cx+Math.cos(a)*30,cy+Math.sin(a)*30);g.lineTo(cx+Math.cos(a)*266,cy+Math.sin(a)*266);g.stroke()}
  g.fillStyle='#ffe0a0';g.beginPath();for(let q=0;q<10;q++){const A=q/10*TAU-PI/2,r=q%2?6:17;g.lineTo(cx+Math.cos(A)*r,cy-272+Math.sin(A)*r)}g.fill();const k=g.createRadialGradient(cx,cy,2,cx,cy,44);k.addColorStop(0,'#fff0c0');k.addColorStop(.4,'#ffb040');k.addColorStop(1,'rgba(255,120,20,0)');g.fillStyle=k;g.beginPath();g.arc(cx,cy,44,0,TAU);g.fill();
  for(let i=0;i<5;i++){this.a[i]+=(this.p[i]-this.a[i])*.1;const a=this.a[i]/8*TAU-PI/2,r=this.R[i],on=(this.hv>=0&&this.M[this.hv][i])||this.pull.some((v,l)=>Math.abs(v)>.05&&this.M[l][i]);g.strokeStyle=on?this.C[i]:'rgba(205,165,85,.4)';g.lineWidth=on?5:2;g.beginPath();g.arc(cx,cy,r,0,TAU);g.stroke();
   const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r,s=15+i*1.2;if(on||this.home(i)){g.strokeStyle=on?'#fff':'#ffe0a0';g.lineWidth=2.5;g.beginPath();g.arc(x,y,s+5,0,TAU);g.stroke()}this.ball(g,x,y,s,this.C[i])}
  for(let i=0;i<5;i++){const ly=92+i*98,h=this.hv===i;this.pull[i]*=.96;g.fillStyle=h?'#3d2210':'#24140a';rrect(g,640,ly-38,300,80,8);g.fill();g.strokeStyle=h?'#e2bf6c':'#7a5a28';g.lineWidth=2;g.stroke();txt(g,['I','II','III','IV','V'][i],790,ly-15,25,'#e2bf6c');const w=this.M[i].map((v,j)=>v?j:-1).filter(j=>j>=0);w.forEach((j,n)=>this.ball(g,790+(n-(w.length-1)/2)*36,ly+20,12,this.C[j]));
   for(const s of[-1,1]){g.save();g.translate(790+s*98,ly+2);const d=this.pull[i]*s>.5;g.scale(d?.9:1,d?.9:1);g.fillStyle=gold(g,-24,24);g.beginPath();g.arc(0,0,27,0,TAU);g.fill();txt(g,s<0?'↺':'↻',0,1,32,'#2a1608');g.restore()}}},
 move(x,y){const i=Math.floor((y-54)/98);this.hv=x>640&&x<940&&i>=0&&i<5&&y-54-i*98<80?i:-1},
 down(x,y){for(let i=0;i<5;i++)for(const s of[-1,1])if(Math.hypot(x-790-s*98,y-94-i*98)<34){this.lev(i,s);this.pull=[0,0,0,0,0];this.pull[i]=s;Au.wood();Au.note(50+i*5,Au.now(),1.4,.1,'bell','s')}},
 solved(){return this.p.every((v,i)=>this.home(i))},auto(){this.p=this.p.map(v=>Math.round(v/8)*8)}});

/* 7 -- the last game */
P.cellar=mir({title:'The Last to Leave the Light On',riddle:'Four rows of candles. In turn, each player snuffs as many as they like, from one row only. Whoever is made to snuff the last candle loses.',
 hints:['Before you begin: it asked you which of you should go first. It hoped that you would not think about that.','Let it begin. Then always leave the rows in matching pairs of ones, twos and fours — until only single flames would remain. Then leave an odd number of them.'],
 btn:['Snuff them',function(){this.go()}],loss:0,
 init(){this.r=[1,3,5,7].map(n=>Array(n).fill(1));this.sel=[];this.turn=0;this.msg='“Will you start, little guest, or shall I?”';this.over=0;this.sm=[];this.tk=Math.random()},
 cnt(){return this.r.map(a=>a.reduce((s,v)=>s+v,0))},XY(i,j){return[500+(j-(this.r[i].length-1)/2)*92,150+i*118]},
 best(h){const T=h.reduce((a,b)=>a+b,0),big=h.filter(n=>n>1).length,ones=h.filter(n=>n===1).length;if(!big)return[h.findIndex(n=>n===1),1,ones%2===0];if(big===1){const i=h.findIndex(n=>n>1);return[i,ones%2?h[i]:h[i]-1,true]}const x=h.reduce((a,b)=>a^b,0);if(x)for(let i=0;i<h.length;i++){const t=h[i]^x;if(t<h[i])return[i,h[i]-t,true]}const o=h.map((n,i)=>[n,i]).filter(q=>q[0]).sort((a,b)=>b[0]-a[0]);return[o[0][1],1,false]},
 draw(g,t){g.fillStyle='#0c0a09';g.fillRect(60,64,880,500);for(let i=0;i<4;i++){g.fillStyle='#2b2620';g.fillRect(500-(this.r[i].length*46+20),182+i*118,this.r[i].length*92+40,12);this.r[i].forEach((v,j)=>{const [x,y]=this.XY(i,j),s=this.sel.includes(i+','+j);g.fillStyle=v?'#d9c999':'#5a5244';rrect(g,x-8,y-12,16,44,3);g.fill();g.strokeStyle='#1a1208';g.lineWidth=2;g.beginPath();g.moveTo(x,y-12);g.lineTo(x,y-19);g.stroke();if(v){const f=1+.12*Math.sin(t*9+i*3+j*7);const k=g.createRadialGradient(x,y-28,1,x,y-28,46);k.addColorStop(0,s?'rgba(120,160,255,.6)':'rgba(255,190,90,.5)');k.addColorStop(1,'rgba(255,120,30,0)');g.fillStyle=k;g.fillRect(x-46,y-74,92,92);g.fillStyle=s?'#9fc0ff':'#ffd884';g.beginPath();g.moveTo(x,y-46*f);g.bezierCurveTo(x+11,y-28,x+7,y-17,x,y-17);g.bezierCurveTo(x-7,y-17,x-11,y-28,x,y-46*f);g.fill()}})}
  this.sm=this.sm.filter(s=>t-s[2]<2||(s[2]>t&&(s[2]=t)));for(const s of this.sm){const k=(t-s[2])/2;g.strokeStyle=`rgba(190,190,200,${.4*(1-k)})`;g.lineWidth=3+k*9;g.beginPath();for(let q=0;q<9;q++)g.lineTo(s[0]+Math.sin(q*.8+t*3)*q*1.6,s[1]-20-q*9*k*2);g.stroke()}
  txt(g,this.msg,500,34,25,'#d8a0a0','center','italic');if(!this.turn){for(const [x,s] of[[210,'I will begin'],[790,'After you']]){g.fillStyle='#2a160b';rrect(g,x-110,92,220,54,8);g.fill();g.strokeStyle='#b8904a';g.lineWidth=2;g.stroke();txt(g,s,x,120,23,'#e8cf94')}}},
 snuff(i,js){for(const j of js){this.r[i][j]=0;const [x,y]=this.XY(i,j);this.sm.push([x,y,E.time])}Au.nz(0,.35,.25,2600,700,1)},
 left(){return this.cnt().reduce((a,b)=>a+b,0)},
 down(x,y){if(!this.turn){if(y>85&&y<152){if(Math.abs(x-210)<112){this.turn=1;this.msg='“Oh, GOOD. I like it when they’re brave.”';Au.click()}else if(Math.abs(x-790)<112){this.turn=2;this.msg='“…You’ve never said that before.”';Au.click();this.ai()}}return}if(this.turn!==1||this.over)return;for(let i=0;i<4;i++)for(let j=0;j<this.r[i].length;j++){const [a,b]=this.XY(i,j);if(this.r[i][j]&&Math.abs(x-a)<40&&y>b-55&&y<b+40){const k=i+','+j;if(this.sel.length&&this.sel[0][0]!==''+i)this.sel=[];this.sel=this.sel.includes(k)?this.sel.filter(q=>q!==k):[...this.sel,k];Au.click()}}},
 go(){if(this.turn!==1||!this.sel.length||this.over)return;this.snuff(+this.sel[0][0],this.sel.map(s=>+s.split(',')[1]));this.sel=[];if(!this.left())return this.lose();this.turn=2;this.msg='“Shhh. I’m choosing.”';this.ai()},
 lose(){this.over=1;this.loss++;this.msg='“Mine. All mine. Again?”';Au.laugh();const k=this.tk;setTimeout(()=>{if(Game.pz===this&&this.tk===k)this.init()},3600)},
 ai(){const k=this.tk;setTimeout(()=>{if(Game.pz!==this||this.tk!==k)return;const h=this.cnt();let [i,n]=this.best(h);const T=this.left();if(T<16&&T>4&&Math.random()<Math.min(.8,.12+.2*this.loss)){const o=h.map((q,z)=>z).filter(z=>h[z]);i=o[Math.random()*o.length|0];n=1+(Math.random()*h[i]|0);if(n===T)n=Math.max(1,n-1)}const js=[];for(let j=this.r[i].length-1;j>=0&&js.length<n;j--)if(this.r[i][j])js.push(j);this.snuff(i,js);if(!this.left()){this.msg='“No. NO. That’s not how it goes!”';this.won=1;this.over=1}else{this.turn=1;this.msg=['“Your turn. Quickly.”','“They went out just as easily, you know.”','“Oh, are you sure?”','“That one was Isolde.”'][Math.random()*4|0]}},1700)},
 solved(){return !!this.won},auto(){this.r=this.r.map(a=>a.map(()=>0));this.won=1}});
P.cellar.reset=function(){this.won=0;this.init()};
