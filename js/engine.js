/* Vesper House - engine: textures, geometry helpers, camera travel, lights */
'use strict';
const $=s=>document.querySelector(s);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t, ease=t=>t*t*(3-2*t);
const V=(x,y,z)=>new THREE.Vector3(x,y,z), PI=Math.PI, TAU=PI*2;
let _s=7; const rnd=()=>{_s=(_s*16807)%2147483647;return _s/2147483647}, rr=(a,b)=>a+(b-a)*rnd();
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const angd=(a,b)=>{let d=(b-a)%TAU;if(d>PI)d-=TAU;if(d<-PI)d+=TAU;return d};
const FONT='"Palatino Linotype","Book Antiqua",Palatino,Georgia,serif';

/* ---------- textures ---------- */
function cv(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return c}
function mkTex(c){const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t}
const tx=(w,h,fn)=>mkTex(cv(w,h,fn));
function grime(g,w,h,n,a){for(let i=0;i<n;i++){const r=rr(10,w/5),x=rnd()*w,y=rnd()*h,k=g.createRadialGradient(x,y,0,x,y,r);const c=rnd()<.7?'0,0,0':'255,220,170';k.addColorStop(0,`rgba(${c},${a*rnd()})`);k.addColorStop(1,`rgba(${c},0)`);g.fillStyle=k;g.fillRect(x-r,y-r,2*r,2*r)}
 for(let i=0;i<n*60;i++){g.fillStyle=`rgba(${rnd()<.5?'0,0,0':'255,255,255'},${rnd()*a*.35})`;g.fillRect(rnd()*w,rnd()*h,1.5,1.5)}}
function damask(bg,fg,st){return tx(512,512,(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);
 for(let i=0;i<w;i+=4){g.fillStyle=`rgba(0,0,0,${.03+.05*(i%8?1:0)})`;g.fillRect(i,0,2,h)}
 g.strokeStyle=g.fillStyle=fg;
 const motif=(x,y,s)=>{for(const m of[-1,1]){g.save();g.translate(x,y);g.scale(m*s,s);g.lineWidth=5;g.globalAlpha=.75;
  g.beginPath();g.moveTo(0,-110);g.bezierCurveTo(60,-70,70,-20,0,20);g.bezierCurveTo(25,-20,20,-60,0,-110);g.fill();
  g.beginPath();g.moveTo(0,30);g.bezierCurveTo(80,40,100,-30,60,-50);g.bezierCurveTo(50,-10,40,10,0,30);g.fill();
  g.beginPath();g.moveTo(0,40);g.bezierCurveTo(60,60,60,110,10,115);g.bezierCurveTo(40,90,20,60,0,40);g.fill();
  g.beginPath();g.arc(82,30,9,0,TAU);g.fill();g.beginPath();g.moveTo(8,118);g.quadraticCurveTo(60,130,100,70);g.stroke();g.restore()}};
 if(st==='stripe'){g.globalAlpha=.35;for(let i=0;i<8;i+=2)g.fillRect(i*64,0,64,h);g.globalAlpha=1;for(let i=0;i<4;i++)for(let j=0;j<4;j++)motif(i*128+96,j*128+64,.28)}
 else{motif(128,128,1);motif(384,384,1);motif(384,128,.45);motif(128,384,.45)}
 g.globalAlpha=1;grime(g,w,h,30,.12)})}
function planks(c1,c2,n=8){return tx(1024,1024,(g,w,h)=>{const pw=w/n;for(let i=0;i<n;i++){let y=-rnd()*400;while(y<h){const l=rr(300,620);const k=rnd();g.fillStyle=k<.5?c1:c2;g.fillRect(i*pw,y,pw,l);g.fillStyle=`rgba(0,0,0,${rnd()*.25})`;g.fillRect(i*pw,y,pw,l);
  for(let j=0;j<16;j++){g.strokeStyle=`rgba(0,0,0,${rr(.05,.25)})`;g.lineWidth=rr(.5,2);const x=i*pw+rnd()*pw;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+rr(-8,8),y+l*.3,x+rr(-8,8),y+l*.7,x,y+l);g.stroke()}
  g.fillStyle='rgba(0,0,0,.75)';g.fillRect(i*pw,y,pw,3);y+=l}g.fillStyle='rgba(0,0,0,.8)';g.fillRect(i*pw,0,3,h)}grime(g,w,h,20,.25)})}
function woodT(c){return tx(512,512,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);for(let i=0;i<110;i++){g.strokeStyle=`rgba(${rnd()<.75?'0,0,0':'255,190,120'},${rr(.04,.2)})`;g.lineWidth=rr(.5,3);const y=rnd()*h;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(w*.3,y+rr(-18,18),w*.7,y+rr(-18,18),w,y);g.stroke()}})}
function panelT(c){return tx(512,512,(g,w,h)=>{g.drawImage(woodT(c).image,0,0);const b=(x,y,a,d)=>{g.fillStyle='rgba(0,0,0,.55)';g.fillRect(x,y,a,6);g.fillRect(x,y,6,d);g.fillStyle='rgba(255,210,150,.22)';g.fillRect(x,y+d-5,a,5);g.fillRect(x+a-5,y,5,d)};b(36,60,440,390);b(66,92,380,326);g.fillStyle='rgba(0,0,0,.12)';g.fillRect(72,98,368,314)})}
function checkerT(a,b){return tx(512,512,(g,w,h)=>{for(let i=0;i<2;i++)for(let j=0;j<2;j++){g.fillStyle=(i+j)%2?a:b;g.fillRect(i*256,j*256,256,256);for(let k=0;k<9;k++){g.strokeStyle=`rgba(${(i+j)%2?'60,50,40':'200,190,170'},${rnd()*.3})`;g.lineWidth=rr(.5,2.5);g.beginPath();let x=i*256+rnd()*256,y=j*256+rnd()*256;g.moveTo(x,y);for(let q=0;q<4;q++)g.lineTo(clamp(x+=rr(-70,70),i*256,i*256+256),clamp(y+=rr(-70,70),j*256,j*256+256));g.stroke()}}g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=4;g.strokeRect(0,0,256,256);g.strokeRect(256,256,256,256);grime(g,w,h,16,.2)})}
function stoneT(){return tx(1024,1024,(g,w,h)=>{g.fillStyle='#17140f';g.fillRect(0,0,w,h);for(let r=0;r<8;r++){let x=-rnd()*150;while(x<w){const l=rr(120,240),k=60+rnd()*32|0;g.fillStyle=`rgb(${k+8},${k+2},${k-8})`;g.beginPath();g.roundRect(x+4,r*128+4,l-8,120,14);g.fill();x+=l}}grime(g,w,h,130,.4)})}
function plasterT(c){return tx(512,512,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);grime(g,w,h,34,.25);for(let k=0;k<5;k++){g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=1;g.beginPath();let x=rnd()*w,y=rnd()*h;g.moveTo(x,y);for(let q=0;q<9;q++)g.lineTo(x+=rr(-40,40),y+=rr(-10,40));g.stroke()}})}
function rugT(bg,fg,ac){return tx(512,768,(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.strokeStyle=fg;[[14,8],[34,3],[72,3],[82,7]].forEach(([o,l])=>{g.lineWidth=l;g.strokeRect(o,o,w-2*o,h-2*o)});g.fillStyle=ac;for(let x=53;x<w-40;x+=29)for(const y of[53,h-53]){g.beginPath();g.arc(x,y,8,0,TAU);g.fill()}for(let y=53;y<h-40;y+=29)for(const x of[53,w-53]){g.beginPath();g.arc(x,y,8,0,TAU);g.fill()}
 g.translate(w/2,h/2);for(let r=150;r>20;r-=32){g.fillStyle=(r/32|0)%2?fg:ac;g.beginPath();for(let i=0;i<=48;i++){const a=i/48*TAU,q=r*(1+.14*Math.cos(a*8));g.lineTo(Math.cos(a)*q,Math.sin(a)*q*1.35)}g.fill();g.fillStyle=bg;g.beginPath();g.ellipse(0,0,r-14,(r-14)*1.35,0,0,TAU);g.fill()}g.setTransform(1,0,0,1,0,0);grime(g,w,h,50,.3)})}
function booksT(){return tx(1024,256,(g,w,h)=>{g.fillStyle='#070403';g.fillRect(0,0,w,h);let x=0;const cs=['#4a1a14','#1d2c22','#2a2140','#54391a','#33120f','#152536','#463e2c','#1d1510'];while(x<w){const b=rr(16,44),t=rr(8,70),c=cs[rnd()*8|0];g.fillStyle=c;g.fillRect(x,t,b,h-t);const k=g.createLinearGradient(x,0,x+b,0);k.addColorStop(0,'rgba(0,0,0,.6)');k.addColorStop(.4,'rgba(255,230,190,.14)');k.addColorStop(1,'rgba(0,0,0,.7)');g.fillStyle=k;g.fillRect(x,t,b,h-t);g.fillStyle=`rgba(210,165,80,${rr(.3,.8)})`;g.fillRect(x+3,t+16,b-6,2);g.fillRect(x+3,h-28,b-6,2);if(rnd()<.6)g.fillRect(x+b*.3,t+34,b*.4,rr(20,70));x+=b+1}})}
/* loose painterly portrait; face 0..1 controls how much of it survives */
function portrait(g,w,h,o={}){const {coat='#17120f',skin='#b08a68',hair='#2a1a10',face=1,lady=false,bg='#3a2a18'}=o;
 let k=g.createRadialGradient(w*.45,h*.35,10,w/2,h/2,h*.7);k.addColorStop(0,bg);k.addColorStop(1,'#0a0705');g.fillStyle=k;g.fillRect(0,0,w,h);
 g.fillStyle=coat;g.beginPath();g.moveTo(w*.08,h);g.bezierCurveTo(w*.1,h*.68,w*.3,h*.64,w*.42,h*.58);g.lineTo(w*.58,h*.58);g.bezierCurveTo(w*.7,h*.64,w*.9,h*.68,w*.92,h);g.fill();
 if(lady){g.fillStyle=skin;g.beginPath();g.moveTo(w*.36,h*.63);g.quadraticCurveTo(w*.5,h*.86,w*.64,h*.63);g.fill()}
 else{g.fillStyle='#c9bfa8';g.beginPath();g.moveTo(w*.43,h*.6);g.lineTo(w*.5,h*.8);g.lineTo(w*.57,h*.6);g.fill();g.fillStyle='#4a1214';g.beginPath();g.moveTo(w*.47,h*.63);g.lineTo(w*.53,h*.63);g.lineTo(w*.52,h*.76);g.lineTo(w*.5,h*.8);g.lineTo(w*.48,h*.76);g.fill()}
 g.fillStyle=skin;g.fillRect(w*.44,h*.48,w*.12,h*.13);
 k=g.createRadialGradient(w*.45,h*.36,4,w*.5,h*.4,w*.24);k.addColorStop(0,skin);k.addColorStop(.6,skin);k.addColorStop(1,'#2a170c');g.fillStyle=k;g.beginPath();g.ellipse(w*.5,h*.39,w*.145,h*.155,0,0,TAU);g.fill();
 g.fillStyle=hair;g.beginPath();g.ellipse(w*.5,h*.29,w*.16,h*.09,0,PI,TAU);g.bezierCurveTo(w*.7,h*.4,w*.64,h*.42,w*.63,h*.36);g.bezierCurveTo(w*.6,h*.27,w*.42,h*.27,w*.37,h*.36);g.bezierCurveTo(w*.35,h*.42,w*.3,h*.4,w*.34,h*.29);g.fill();
 if(lady){g.beginPath();g.ellipse(w*.5,h*.21,w*.1,h*.06,0,0,TAU);g.fill()}
 for(const m of[-1,1]){const x=w*(.5+m*.055);g.fillStyle='rgba(20,8,4,.55)';g.beginPath();g.ellipse(x,h*.375,w*.035,h*.02,0,0,TAU);g.fill();g.fillStyle='#d8cbb0';g.beginPath();g.ellipse(x,h*.38,w*.02,h*.008,0,0,TAU);g.fill();g.fillStyle='#120a06';g.beginPath();g.arc(x+w*.003,h*.38,w*.009,0,TAU);g.fill();g.strokeStyle=hair;g.lineWidth=w*.009;g.beginPath();g.moveTo(x-w*.03,h*.355);g.quadraticCurveTo(x,h*.34,x+w*.03,h*.355);g.stroke()}
 g.strokeStyle='rgba(60,25,12,.7)';g.lineWidth=w*.007;g.beginPath();g.moveTo(w*.505,h*.38);g.lineTo(w*.52,h*.43);g.lineTo(w*.497,h*.436);g.stroke();g.strokeStyle='#5c2018';g.lineWidth=w*.012;g.beginPath();g.moveTo(w*.46,h*.472);g.quadraticCurveTo(w*.5,h*.478,w*.54,h*.47);g.stroke();
 if(o.extra)o.extra(g,w,h);
 if(face<1){const n=(1-face)*420;for(let i=0;i<n;i++){const a=rnd()*TAU,r=Math.sqrt(rnd())*w*.24;g.strokeStyle=['#0d0805','#1f140b','#2b1c10','#3a2a18'][i%4];g.lineWidth=rr(2,11);const x=w*.5+Math.cos(a)*r,y=h*.39+Math.sin(a)*r*1.15;g.beginPath();g.moveTo(x,y);g.lineTo(x+rr(-34,34),y+rr(-24,24));g.stroke()}}
 g.fillStyle='rgba(120,80,20,.13)';g.fillRect(0,0,w,h);for(let i=0;i<90;i++){g.strokeStyle='rgba(0,0,0,.2)';g.lineWidth=.6;g.beginPath();let x=rnd()*w,y=rnd()*h;g.moveTo(x,y);g.lineTo(x+rr(-20,20),y+rr(-20,20));g.stroke()}}

/* ---------- renderer ---------- */
const E={rooms:{},doors:[],room:null,busy:false,time:0,yaw:0,pitch:0,pos:V(0,1.65,3.5),par:{x:0,y:0},tick:[],flash:0,dim:1,quality:1};
E.init=function(){
 const r=E.r=new THREE.WebGLRenderer({canvas:$('#view'),antialias:true,powerPreference:'high-performance'});
 r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.4;r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;
 E.scene=new THREE.Scene();E.scene.background=new THREE.Color(0x020203);E.scene.fog=new THREE.FogExp2(0x05050a,.022);
 E.cam=new THREE.PerspectiveCamera(62,1,.05,80);E.cam.rotation.order='YXZ';
 const es=new THREE.Scene();es.background=new THREE.Color(0x0b0c14);const eb=(x,y,z,c,s)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(s,s,s),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(6)}));m.position.set(x,y,z);es.add(m)};
 eb(4,3,2,0xffa040,1.1);eb(-4,2,-3,0xff8030,.9);eb(0,5,-4,0x5070b0,1.6);eb(-2,1,5,0xffb060,.7);
 E.scene.environment=new THREE.PMREMGenerator(r).fromScene(es,.03).texture;
 E.scene.add(new THREE.HemisphereLight(0x46506e,0x2a1a10,.22));
 E.L=[];for(let i=0;i<5;i++){const l=new THREE.PointLight(0xffa050,0,14,2);if(i<2){l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.bias=-.004;l.shadow.normalBias=.03;l.shadow.camera.near=.12;l.shadow.radius=3}E.scene.add(l);E.L.push({l,src:null,cur:0})}
 E.moon=new THREE.PointLight(0x7f9fe0,0,16,1.6);E.scene.add(E.moon);
 // dust
 const n=260,p=new Float32Array(n*3);for(let i=0;i<n*3;i++)p[i]=(Math.random()-.5)*9;const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(p,3));
 E.dust=new THREE.Points(dg,new THREE.PointsMaterial({color:0xffd9a0,size:.013,transparent:true,opacity:.4,depthWrite:false,blending:THREE.AdditiveBlending}));E.scene.add(E.dust);
 E.doorG=new THREE.Group();E.scene.add(E.doorG);
 const rs=()=>{r.setPixelRatio(Math.min(devicePixelRatio,E.quality?2:1));r.setSize(innerWidth,innerHeight,false);E.cam.aspect=innerWidth/innerHeight;E.cam.fov=E.cam.aspect<1?80:62;E.cam.updateProjectionMatrix()};addEventListener('resize',rs);E.resize=rs;rs();
 E.flameT=tx(64,128,(g,w,h)=>{const k=g.createRadialGradient(32,84,2,32,76,40);k.addColorStop(0,'#fffbe0');k.addColorStop(.25,'#ffd070');k.addColorStop(.6,'rgba(255,110,20,.45)');k.addColorStop(1,'rgba(255,60,0,0)');g.fillStyle=k;g.beginPath();g.moveTo(32,4);g.bezierCurveTo(44,50,60,70,50,100);g.bezierCurveTo(42,122,22,122,14,100);g.bezierCurveTo(4,70,20,50,32,4);g.fill()});
 E.glowT=tx(128,128,(g)=>{const k=g.createRadialGradient(64,64,0,64,64,64);k.addColorStop(0,'rgba(255,170,80,.55)');k.addColorStop(.3,'rgba(255,120,40,.16)');k.addColorStop(1,'rgba(255,90,20,0)');g.fillStyle=k;g.fillRect(0,0,128,128)});
 E.dust.material.map=E.glowT;E.dust.material.size=.03;E.dust.material.opacity=.7;E.dust.material.needsUpdate=true;
};
/* ---------- materials & primitives ---------- */
const M={};
function mat({noBump,bs,...o}){const m=new THREE.MeshStandardMaterial(Object.assign({roughness:.75,metalness:0,envMapIntensity:.35},o));if(o.map&&!noBump){m.bumpMap=o.map;m.bumpScale=bs||.012}return m}
let G=null; // current room group
function add(m,x,y,z,o={}){m.position.set(x,y,z);if(o.ry)m.rotation.y=o.ry;if(o.rx)m.rotation.x=o.rx;if(o.rz)m.rotation.z=o.rz;m.traverse(c=>{if(c.isMesh){c.castShadow=o.cast!==false;c.receiveShadow=true}});(o.to||G).add(m);return m}
const box=(w,h,d,m,x,y,z,o)=>add(new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m),x,y,z,o);
const cyl=(a,b,h,m,x,y,z,o={})=>add(new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,o.seg||18,1,!!o.open),m),x,y,z,o);
const sph=(r,m,x,y,z,o={})=>add(new THREE.Mesh(new THREE.SphereGeometry(r,22,16),m),x,y,z,o);
const lathe=(pts,m,x,y,z,o={})=>add(new THREE.Mesh(new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),o.seg||20),m),x,y,z,o);
const torus=(r,t,m,x,y,z,o={})=>add(new THREE.Mesh(new THREE.TorusGeometry(r,t,10,o.seg||40,o.arc||TAU),m),x,y,z,o);
function plane(w,h,m,x,y,z,o={}){const g=new THREE.PlaneGeometry(w,h);if(o.ts){const u=g.attributes.uv;for(let i=0;i<4;i++)u.setXY(i,u.getX(i)*w/o.ts,u.getY(i)*h/(o.tv||o.ts))}return add(new THREE.Mesh(g,m),x,y,z,o)}
const group=(x,y,z,ry=0)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;G.add(g);return g};
const inside=(g,fn)=>{const o=G;G=g;fn(g);G=o;return g};

/* ---------- rooms ---------- */
function room(id,o){ // o: b:[x0,x1,y0,y1,z0,z1], holes:{n,s,e,w:[[centre,width,y0,h]]}
 const g=new THREE.Group();E.scene.add(g);g.visible=false;const R=E.rooms[id]=Object.assign({id,g,lights:[],hots:[],tick:[],win:null},o);G=g;
 const [X0,X1,y0,y1,Z0,Z1]=o.b,i=.1,x0=X0+i,x1=X1-i,z0=Z0+i,z1=Z1-i,H=o.holes||{};
 plane(x1-x0,z1-z0,o.floor,(x0+x1)/2,y0,(z0+z1)/2,{rx:-PI/2,ts:o.fs||3,cast:false});
 if(o.ceil)plane(x1-x0,z1-z0,o.ceil,(x0+x1)/2,y1,(z0+z1)/2,{rx:PI/2,ts:4,cast:false});
 const side=(k,len,pos,ry,along)=>{const seg=(a,b,ya,yb,low)=>{const w=b-a;if(w<.01||yb-ya<.01)return;const c=(a+b)/2,[px,pz]=pos(c),inx=Math.sin(ry),inz=Math.cos(ry);
   const p=plane(w,yb-ya,o.wall,px,(ya+yb)/2,pz,{ry,cast:false});const u=p.geometry.attributes.uv,s=o.ws||2.2;for(let q=0;q<4;q++)u.setXY(q,(along*c+(u.getX(q)-.5)*w)/s,(ya+u.getY(q)*(yb-ya))/s);
   if(o.dado&&low){const d=box(w,1,.05,o.dado,px+inx*.02,ya+.5,pz+inz*.02,{ry,cast:false});const du=d.geometry.attributes.uv,n=Math.max(1,Math.round(w/.95));for(let q=0;q<du.count;q++)du.setX(q,du.getX(q)*n);box(w,.07,.11,o.trim,px+inx*.03,ya+1.02,pz+inz*.03,{ry,cast:false});box(w,.18,.09,o.trim,px+inx*.03,ya+.09,pz+inz*.03,{ry,cast:false})}
   if(o.trim&&Math.abs(yb-y1)<.01&&o.crown!==false){box(w,.16,.2,o.trim,px+inx*.08,yb-.08,pz+inz*.08,{ry,cast:false});box(w,.07,.09,o.trim,px+inx*.04,yb-.24,pz+inz*.04,{ry,cast:false})}};
  let a=len[0];const hs=(H[k]||[]).slice().sort((p,q)=>p[0]-q[0]);for(const [c,w,hy,hh] of hs){seg(a,c-w/2,y0,y1,1);if(hy>y0+.01)seg(c-w/2,c+w/2,y0,hy,0);seg(c-w/2,c+w/2,hy+hh,y1,0);a=c+w/2}seg(a,len[1],y0,y1,1)};
 side('n',[x0,x1],c=>[c,z0],0,1);side('s',[x0,x1],c=>[c,z1],PI,-1);side('w',[z0,z1],c=>[x0,c],PI/2,-1);side('e',[z0,z1],c=>[x1,c],-PI/2,1);
 return R}
function hot(R,x,y,z,w,h,d,kind,act,o={}){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),E.hitM||(E.hitM=new THREE.MeshBasicMaterial()));m.position.set(x,y,z);if(o.ry)m.rotation.y=o.ry;m.visible=false;R.g.add(m);m.userData={kind,act,o};R.hots.push(m);return m}
function flame(R,x,y,z,s=1,to){const f=new THREE.Sprite(new THREE.SpriteMaterial({map:E.flameT,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));f.position.set(x,y+.045*s,z);const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:E.glowT,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));gl.position.copy(f.position);(to||G).add(f,gl);const ph=Math.random()*99;
 R.tick.push(t=>{const k=(.82+.18*Math.sin(t*9+ph)*Math.sin(t*5.3+ph*2)+.05*Math.sin(t*23+ph))*(.35+.65*E.dim);f.scale.set(.055*s*(1.1-.1*k),.13*s*k,1);gl.scale.setScalar(.75*s*k)});return f}
function candle(R,x,y,z,h=.18,to){cyl(.016,.019,h,M.wax,x,y+h/2,z,{seg:10,to,cast:false});flame(R,x,y+h+.01,z,1,to)}
const light=(R,x,y,z,i=1.3,c=0xffa254,d=13)=>R.lights.push({p:V(x,y,z),i,c,d,ph:Math.random()*99});
function candelabra(R,x,y,z,s=1,n=3){const g=group(x,y,z);g.scale.setScalar(s);inside(g,()=>{lathe([[0,0],[.1,0],[.09,.02],[.03,.05],[.02,.12],[.035,.16],[.015,.2],[.015,.38],[0,.38]],M.brass,0,0,0);for(let i=0;i<n;i++){const o=(i-(n-1)/2)*.15;if(o){const a=torus(Math.abs(o)/2,.009,M.brass,o/2,.34,0,{arc:PI,rz:PI,seg:14});}cyl(.03,.012,.04,M.brass,o,o?.36:.4,0);candle(R,o,o?.38:.42,0,.17,g)}});return g}
function sconce(R,x,y,z,ry){const g=group(x,y,z,ry);inside(g,()=>{sph(.07,M.brass,0,0,.02).scale.set(1,1.7,.4);torus(.09,.01,M.brass,0,-.03,.1,{ry:PI/2,arc:PI,rz:PI,seg:14});cyl(.035,.015,.04,M.brass,0,0,.18);candle(R,0,.02,.18,.15,g)})}
function painting(R,x,y,z,ry,w,h,t){const g=group(x,y,z,ry);inside(g,()=>{const f=.09;box(w+f*2,f,.07,M.gilt,0,h/2+f/2,.03);box(w+f*2,f,.07,M.gilt,0,-h/2-f/2,.03);box(f,h,.07,M.gilt,-w/2-f/2,0,.03);box(f,h,.07,M.gilt,w/2+f/2,0,.03);g.userData.pic=plane(w,h,mat({map:t,noBump:1,roughness:.5}),0,0,.025)});return g}
function windowAt(R,x,y,z,ry,w,h,cur){const g=group(x,y,z,ry);inside(g,()=>{const m=E.skyM||(E.skyM=new THREE.MeshBasicMaterial({map:E.skyT=tx(256,384,(c,W,H)=>{const k=c.createLinearGradient(0,0,0,H);k.addColorStop(0,'#1a2444');k.addColorStop(.7,'#3a4a70');k.addColorStop(1,'#0c101c');c.fillStyle=k;c.fillRect(0,0,W,H);c.strokeStyle='#070910';for(let i=0;i<7;i++){let bx=rnd()*W;const br=(x,y,a,l,q)=>{if(l<8)return;const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;c.lineWidth=q;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();br(X,Y,a+rr(-.7,-.1),l*.75,q*.65);br(X,Y,a+rr(.1,.7),l*.75,q*.65)};br(bx,H,-PI/2,rr(50,90),7)}c.strokeStyle='rgba(190,210,255,.25)';c.lineWidth=1;for(let i=0;i<90;i++){const X=rnd()*W,Y=rnd()*H;c.beginPath();c.moveTo(X,Y);c.lineTo(X-3,Y+rr(8,26));c.stroke()}}),color:0x8899bb,fog:false}));
 plane(w,h,m,0,0,.02,{cast:false});for(let i=0;i<=3;i++)box(.045,h,.07,M.dark,-w/2+w*i/3,0,.05);for(let i=0;i<=4;i++)box(w,.045,.07,M.dark,0,-h/2+h*i/4,.05);
 for(const s of[-1,1])for(let i=0;i<5;i++)cyl(.075,.11,h+.5,cur||M.velvet,s*(w/2+.02+i*.09),0,.13+(i%2)*.05,{seg:9});cyl(.03,.03,w+1.3,M.brass,0,h/2+.27,.17,{rz:PI/2})});
 R.win=V(x+Math.sin(ry)*1,y+.4,z+Math.cos(ry)*1);return g}
function door(a,b,x,y,z,ry,o={}){ // ry 0 : door lies along x
 const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;E.doorG.add(g);const w=o.w||1.15,h=o.h||2.3,old=G;G=g;
 for(const s of[-1,1])box(.14,h+.14,.36,M.trim,s*(w/2+.05),h/2+.07,0);box(w+.36,.18,.4,M.trim,0,h+.09,0);box(w+.5,.06,.46,M.trim,0,h+.2,0);
 const p=new THREE.Group();p.position.x=-w/2;g.add(p);G=p;const m=o.m||M.doorM;box(w,h,.06,m,w/2,h/2,0);for(const s of[-1,1]){sph(.035,M.brass,w-.1,1.02,s*.07);box(.05,.16,.012,M.brass,w-.1,.98,s*.034)}G=old;
 const D={a,b,p,g,open:0,want:0,o,pos:V(x,y,z)};E.doors.push(D);E.tick.push((t,dt)=>{D.open+=(D.want-D.open)*Math.min(1,dt*3);p.rotation.y=D.open*1.75*(o.sw||1)});
 for(const [r1,r2] of[[a,b],[b,a]])hot(E.rooms[r1],x,y+h/2,z,ry?.5:w+.2,h+.1,ry?w+.2:.5,'go',()=>Game.door(D,r2));return D}

/* ---------- camera ---------- */
E.show=(...ids)=>{for(const k in E.rooms)E.rooms[k].g.visible=ids.includes(k)};
E.place=(id)=>{const R=E.rooms[id];E.room=R;E.pos.set(...R.node);E.yaw=R.yaw;E.pitch=0;E.show(id);E.useLights(R,1)};
E.useLights=(R,now)=>{E.lightRoom=R;E.L.forEach((q,i)=>{q.next=R.lights[i]||null;if(now){q.src=q.next;q.cur=0}});E.moonNext=R.win;if(now)E.moonPos=R.win};
E.anim=(dur,fn)=>new Promise(res=>{const o={t:0,dur:Math.max(.01,dur),fn,res};(E.anims||(E.anims=[])).push(o)});
E.turn=async(d,dp)=>{if(E.turning)return;E.turning=1;const y=E.yaw,p=E.pitch;await E.anim(.6,t=>{E.yaw=y+d*ease(t);E.pitch=lerp(p,dp??p*.3,ease(t))});E.turning=0};
E.aim=(from,to)=>({yaw:Math.atan2(-(to.x-from.x),-(to.z-from.z)),pitch:Math.atan2(to.y-from.y,Math.hypot(to.x-from.x,to.z-from.z))});
E.glide=async(pos,look,dur=1.6)=>{const p=E.pos.clone(),y=E.yaw,q=E.pitch,a=E.aim(pos,look),d=angd(y,a.yaw);await E.anim(dur,t=>{const k=ease(t);E.pos.lerpVectors(p,pos,k);E.yaw=y+d*k;E.pitch=lerp(q,a.pitch,k)})};
E.home=async(dur=1.2)=>{const R=E.room,p=E.pos.clone(),q=E.pitch,n=V(...R.node);await E.anim(dur,t=>{const k=ease(t);E.pos.lerpVectors(p,n,k);E.pitch=q*(1-k)})};
E.travel=async(D,to)=>{const A=E.room,B=E.rooms[to],pts=[E.pos.clone(),...Game.path(A.id,to).map(p=>V(...p)),V(...B.node)];const c=new THREE.CatmullRomCurve3(pts,false,'centripetal'),len=c.getLength(),y0=E.yaw,p0=E.pitch;
 E.show(A.id,to);D.want=1;Au.door();const dur=clamp(len/2.7,2.4,9);let sw=0,yw=y0,st=0;
 await E.anim(dur,(t,dt)=>{const k=t<.12?t*t/.24/.88:t>.88?1-(1-t)*(1-t)/.24/.88:(t-.06)/.88;const u=clamp(k,0,1);c.getPointAt(u,E.pos);const q=c.getPointAt(Math.min(1,u+1.3/len)),dx=q.x-E.pos.x,dz=q.z-E.pos.z;
  const near=clamp((t-.78)/.22,0,1);let ty=Math.hypot(dx,dz)>.05&&near<=0?Math.atan2(-dx,-dz):B.yaw;yw+=angd(yw,ty)*Math.min(1,(dt||.016)*(3.2+near*9));E.yaw=near>0?yw+angd(yw,B.yaw)*near*.12:yw;yw=E.yaw;
  const slope=clamp((q.y-E.pos.y)*.35,-.35,.3);E.pitch+=(slope-E.pitch)*Math.min(1,(dt||.016)*3);E.bob=Math.sin(t*dur*6.2)*.022*Math.sin(Math.min(1,t*4)*PI/2)*(1-near);
  if((t*dur*6.2/PI|0)>st){st=t*dur*6.2/PI|0;Au.step(B.stone||A.stone&&t<.5)}
  if(!sw&&t>.45){sw=1;E.useLights(B)}if(t>.8)D.want=0});
 E.bob=0;E.yaw=B.yaw;E.pitch=0;E.room=B;D.want=0;await wait(200);E.show(to)};
const _rc=new THREE.Raycaster(),_mv=new THREE.Vector2();
E.pick=(mx,my)=>{if(!E.room)return null;_mv.set(mx*2-1,1-my*2);_rc.setFromCamera(_mv,E.cam);const l=E.room.hots.filter(h=>!h.userData.off&&!(h.userData.o.when&&!h.userData.o.when()));const r=_rc.intersectObjects(l,false);r.sort((a,b)=>(b.object.userData.o.pri||0)-(a.object.userData.o.pri||0)||a.distance-b.distance);return r[0]?.object||null};
E.frame=(dt)=>{const t=E.time+=dt;
 if(E.anims){for(const a of[...E.anims]){a.t=Math.min(1,a.t+dt/a.dur);a.fn(a.t,dt);if(a.t>=1){E.anims.splice(E.anims.indexOf(a),1);a.res()}}}
 for(const f of E.tick)f(t,dt);for(const k in E.rooms)if(E.rooms[k].g.visible)for(const f of E.rooms[k].tick)f(t,dt);
 E.cam.position.copy(E.pos);E.cam.position.y+=(E.bob||0)+Math.sin(t*.9)*.006;E.cam.rotation.y=E.yaw-E.par.x*.13;E.cam.rotation.x=clamp(E.pitch-E.par.y*.09,-1.3,1.3);E.cam.rotation.z=Math.sin(t*.4)*.003;
 for(const q of E.L){if(q.next!==q.src){q.cur-=dt*2.4;if(q.cur<=0){q.cur=0;q.src=q.next}}else q.cur=Math.min(1,q.cur+dt*1.4);const s=q.src;if(s){const f=1+.07*Math.sin(t*11+s.ph)+.06*Math.sin(t*6.3+s.ph*3)+.03*Math.sin(t*27+s.ph);q.l.intensity=s.i*q.cur*f*E.dim;q.l.color.set(s.c);q.l.distance=s.d;q.l.position.set(s.p.x+Math.sin(t*7+s.ph)*.012,s.p.y+Math.sin(t*9+s.ph)*.012,s.p.z)}else q.l.intensity=0}
 if(E.moonNext!==E.moonPos){E.moonPos=E.moonNext}E.flash=Math.max(0,E.flash-dt*2.2);const fl=E.flash*(.6+.4*Math.sin(t*60));if(E.moonPos){E.moon.position.copy(E.moonPos);E.moon.intensity=.35+fl*5}else E.moon.intensity=0;if(E.skyM)E.skyM.color.setRGB(.42+fl*2,.48+fl*2,.62+fl*2);
 const dp=E.dust.geometry.attributes.position.array;for(let i=0;i<dp.length;i+=3){dp[i]+=Math.sin(t*.3+i)*.0009;dp[i+1]+=Math.cos(t*.23+i)*.0007}E.dust.geometry.attributes.position.needsUpdate=true;E.dust.position.copy(E.pos);
 E.r.render(E.scene,E.cam)};
