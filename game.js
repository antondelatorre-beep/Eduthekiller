'use strict';
document.exitPointerLock=document.exitPointerLock||(()=>{});Element.prototype.requestPointerLock=Element.prototype.requestPointerLock||function(){};
const T=THREE,$=id=>document.getElementById(id),PI=Math.PI,H4=[[1,0],[-1,0],[0,1],[0,-1]];let rnd=Math.random;
const mul=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const R=new T.WebGLRenderer({antialias:true,canvas:$('c')});R.setPixelRatio(Math.min(devicePixelRatio,2));
const S=new T.Scene(),C=new T.PerspectiveCamera(75,1,.1,90);C.rotation.order='YXZ';S.add(C);
const amb=new T.AmbientLight(0xffffff,.3),fl=new T.SpotLight(0xffffff,2,45,.5,.5,1),glow=new T.PointLight(0xffffff,.3,7);
S.add(amb);fl.position.set(.2,-.2,0);fl.target.position.set(0,0,-5);C.add(fl,fl.target,glow);
function rs(){R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()}addEventListener('resize',rs);rs();

/* ---------- doodle look: toon shading + black outline hulls + scribble paper ---------- */
const GM=new T.DataTexture(new Uint8Array([60,130,200,255]),4,1,T.LuminanceFormat);GM.minFilter=GM.magFilter=T.NearestFilter;GM.needsUpdate=true;
const tm=(c,m)=>new T.MeshToonMaterial({color:c,map:m,gradientMap:GM}),OL=new T.MeshBasicMaterial({color:0,side:T.BackSide});
function M(g,c,x=0,y=0,z=0,k=1.06,m){const o=new T.Mesh(g,tm(c,m));o.position.set(x,y,z);if(k){const l=new T.Mesh(g,OL);l.scale.setScalar(k);o.add(l)}return o}
function paper(r){const k=document.createElement('canvas');k.width=k.height=128;const x=k.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,128,128);x.strokeStyle='#999';x.lineWidth=2;x.lineCap='round';
for(let i=0;i<10;i++){const a=rnd()*128,b=rnd()*128;x.beginPath();x.moveTo(a,b);x.lineTo(a+rnd()*40-20,b+rnd()*40-20);x.stroke()}
x.strokeStyle='#222';x.lineWidth=3;x.strokeRect(1,1,126,126);const t=new T.CanvasTexture(k);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(r,r);return t}

/* ---------- Edu ---------- */
const FC=document.createElement('canvas');FC.width=FC.height=256;
(()=>{const x=FC.getContext('2d');x.lineCap='round';x.strokeStyle='#000';
[[70,96],[186,90]].forEach(([a,b])=>{x.fillStyle='#fff';x.lineWidth=5;x.beginPath();x.ellipse(a,b,30,15,0,0,7);x.fill();x.stroke();x.fillStyle='#000';x.beginPath();x.arc(a+12,b+3,7,0,7);x.fill();x.lineWidth=10;x.beginPath();x.ellipse(a,b,30,15,0,PI,PI*2);x.stroke()});
x.lineWidth=5;x.beginPath();x.ellipse(128,142,30,24,0,0,7);x.stroke();[-13,13].forEach(d=>{x.beginPath();x.arc(128+d,148,7,PI,PI*2);x.stroke()});x.beginPath();x.moveTo(118,100);x.lineTo(120,120);x.moveTo(138,100);x.lineTo(136,120);x.stroke();
const mo=()=>{x.beginPath();x.moveTo(34,172);x.quadraticCurveTo(128,300,220,160);x.quadraticCurveTo(128,205,34,172)};
mo();x.fillStyle='#fff';x.fill();x.save();x.clip();x.lineWidth=4;for(let i=46;i<220;i+=18){x.beginPath();x.moveTo(i,150);x.lineTo(i,260);x.stroke()}x.beginPath();x.moveTo(30,196);x.quadraticCurveTo(128,225,224,184);x.stroke();x.restore();x.lineWidth=6;mo();x.stroke()})();
const FM=new T.MeshBasicMaterial({map:new T.CanvasTexture(FC),transparent:true});
$('mf').src=$('sf').src=FC.toDataURL();
function mkEdu(){const g=new T.Group(),W1=0xffffff,K=0x111111,b=(w,h,d,c,x,y,z,k)=>M(new T.BoxGeometry(w,h,d),c,x,y,z,k||1.1),
sp=(r,c,x,y,z,sx,sy,sz,k)=>{const o=M(new T.SphereGeometry(r,14,10),c,x,y,z,k===undefined?1.08:k);o.scale.set(sx,sy,sz);return o};
g.add(b(.9,1,.5,W1,0,1.05,0));g.add(b(.2,.3,.45,W1,-.55,1.42,0));g.add(b(.2,.3,.45,W1,.55,1.42,0));
g.add(sp(.2,W1,-.22,1.25,.2,1,1,.7));g.add(sp(.2,W1,.22,1.25,.2,1,1,.7));
g.add(b(1,.3,.54,K,0,.55,0,1.05));g.add(sp(.3,K,0,.4,.05,1.3,.9,.9,1.05));g.add(sp(.5,W1,0,1.55,.02,1.1,.35,.8));
const h=new T.Group();h.position.y=2;h.add(sp(.5,W1,0,0,0,1.45,1.2,1.05));h.add(sp(.5,W1,0,-.3,.02,1.3,.7,1));
const hr=M(new T.SphereGeometry(.5,18,8,0,PI*2,0,1.2),K,0,.04,-.04,0);hr.scale.set(1.5,1.28,1.12);h.add(hr);h.add(sp(.3,W1,0,.64,.1,1.2,.18,1,1.15));
[-1,1].forEach(q=>{h.add(sp(.17,K,q*.72,.12,0,1,1.3,1,0));h.add(sp(.13,W1,q*.77,-.1,0,.8,1.2,.8))});
const fc=new T.Mesh(new T.PlaneGeometry(1.15,1.15),FM);fc.position.set(0,-.08,.54);h.add(fc);g.add(h);g.h=h;
const lg=x=>{const l=new T.Group();l.position.set(x,.78,0);l.add(M(new T.CylinderGeometry(.11,.09,.78,8),W1,0,-.39,0,1.15));l.add(b(.34,.1,.46,W1,0,-.73,.1,1.15));for(let i=0;i<4;i++)l.add(b(.07,.07,.1,W1,-.12+i*.08,-.73,.38,1.2));g.add(l);return l};
const am=x=>{const a=new T.Group();a.position.set(x,1.5,0);a.add(M(new T.CylinderGeometry(.06,.06,.85,6),W1,0,-.43,0,1.25));a.add(sp(.12,W1,0,-.9,0,1,1,1));g.add(a);return a};
g.lL=lg(-.27);g.lR=lg(.27);g.aL=am(-.62);g.aR=am(.62);g.aL.rotation.z=-.35;g.aR.rotation.z=.15;
g.aR.add(b(.06,.18,.06,K,0,-1.02,0,1));g.aR.add(b(.03,.55,.2,0xdddddd,0,-1.38,0,1.4));
g.anim=(t,m)=>{const s=Math.sin(t*9)*.7*m;g.lL.rotation.x=s;g.lR.rotation.x=-s;g.aL.rotation.x=-s;g.aR.rotation.x=-1.5+Math.sin(t*10)*.25*m;g.h.rotation.z=Math.sin(t*5)*(m?.12:.04);g.position.y=Math.abs(Math.sin(t*9))*.08*m};
g.scale.setScalar(1.1);return g}
const face=(o,x,z)=>o.rotation.y=Math.atan2(x-o.position.x,z-o.position.z);

/* ---------- audio ---------- */
let AC;function tone(f,d=.2,ty='sine',v=.15,f2){if(!AC)return;const n=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,n);if(f2)o.frequency.linearRampToValueAtTime(f2,n+d);g.gain.setValueAtTime(v,n);g.gain.linearRampToValueAtTime(0,n+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(n+d)}

/* ---------- state ---------- */
const keys={};let st='menu',lvl=0,W=null,grid=[],col=[],items=[],RM=[],p={x:0,y:1.7,z:7,vy:0},yaw=0,pitch=0,stam=100,tired=0,bat=100,on=1,hid=null,hs={},hasCB=0,digits=[],known=[null,null,null],code='',moving=0,act=null,frozen=0,hbT=0;
let e=null,mode=0,lost=0,lk={x:0,z:0},wp=null,dm=null,dkey='',sawHide=0,hideT=0,roll=-1,GX=0,GZ=0,gateM=null;
let vs=0,spot=0,wellT=0,away=0,ad={x:0,z:1},car=null,mt=0;
const SP=[[-8,-8],[7,-18],[-7,-27]];
const NET={on:0,host:0,id:null,ws:null,idx:0};let P={},eT=null,sendT=0;const meT={x:0,z:0,hid:0,run:0,mv:0,dead:0,sh:0,ht:0,roll:-1};
const obj=t=>$('obj').textContent='▶ '+t,fade=(o,t)=>{$('fade').style.opacity=o;$('fade').textContent=t||''};
function msg(t,ms=2800){$('msg').textContent=t;clearTimeout(mt);mt=setTimeout(()=>$('msg').textContent='',ms)}
let ch=null,dT=0;
function say(w,t,b,cb,ms){const d=$('dlg');clearTimeout(dT);d.innerHTML='<b>'+w+':</b> '+t;d.style.display='block';
 if(b){frozen=1;document.exitPointerLock();let u=0;const k=document.createElement('button');k.textContent='▶ '+b;const go=()=>{if(u)return;u=1;ch=null;d.style.display='none';frozen=0;if(!('ontouchstart' in window))$('c').requestPointerLock();cb()};k.onclick=go;d.appendChild(k);ch=go}
 else dT=setTimeout(()=>d.style.display='none',ms||4000)}
function clr(){if(W)S.remove(W);W=new T.Group();S.add(W);items=[];col=[];e=null;car=null;hid=null;$('hide').style.display='none'}
const sol=(x,z)=>{const r=grid[Math.floor(z/4)];return !r||r[Math.floor(x/4)]!==0};
function los(ax,az,bx,bz){const d=Math.hypot(bx-ax,bz-az),n=Math.ceil(d/.6);for(let k=1;k<n;k++){const t=k/n;if(sol(ax+(bx-ax)*t,az+(bz-az)*t))return false}return true}
function bf(c,r){const d=grid.map(a=>a.map(()=>1e9)),q=[[c,r]];d[r][c]=0;for(let i=0;i<q.length;i++){const[x,y]=q[i];H4.forEach(([a,b])=>{const X=x+a,Y=y+b;if(grid[Y]&&grid[Y][X]===0&&d[Y][X]>1e8){d[Y][X]=d[y][x]+1;q.push([X,Y])}})}return d}
function hit(x,z,r){if(lvl==2)return sol(x-r,z-r)||sol(x+r,z-r)||sol(x-r,z+r)||sol(x+r,z+r);if(Math.abs(x)>30||z<-44||z>22)return 1;return col.some(o=>Math.hypot(x-o.x,z-o.z)<o.r+r)}
function mv(dx,dz){const r=.45;if(!hit(p.x+dx,p.z,r))p.x+=dx;if(!hit(p.x,p.z+dz,r))p.z+=dz}

/* ---------- level 1: San Jose Village 3 ---------- */
function house(x,z,s,ry){const g=new T.Group();g.add(M(new T.BoxGeometry(6*s,3.4,5*s),0xeeeeee,0,1.7,0,1.03,paper(2)));const r=M(new T.ConeGeometry(4.6*s,2,4),0x555555,0,4.4,0);r.rotation.y=PI/4;g.add(r);
g.add(M(new T.BoxGeometry(1,2,.2),0x222222,0,1,2.5*s));const w=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({color:0xffffff}));w.position.set(-2*s,2,2.52*s);g.add(w);
g.position.set(x,0,z);g.rotation.y=ry;W.add(g);col.push({x,z,r:3.6*s})}
function village(){clr();lvl=1;vs=0;spot=0;away=0;p.x=0;p.z=7;p.y=1.7;yaw=0;pitch=0;amb.intensity=.4;S.fog=new T.Fog(0x070707,4,46);S.background=new T.Color(0x070707);
const g=M(new T.PlaneGeometry(300,300),0xffffff,0,0,0,0,paper(75));g.rotation.x=-PI/2;W.add(g);
const rd=new T.Mesh(new T.PlaneGeometry(6,120),tm(0x666666));rd.rotation.x=-PI/2;rd.position.set(0,.02,-20);W.add(rd);
house(0,13,1.3,PI);for(let i=0;i<12;i++){const s=i%2?-1:1;house(s*(12+rnd()*3),-38+Math.floor(i/2)*9+rnd()*2,.9+rnd()*.4,-s*PI/2)}
const wl=new T.Group();wl.add(M(new T.CylinderGeometry(1.2,1.2,1,14),0xffffff,0,.5,0));const wt=new T.Mesh(new T.CircleGeometry(.95,14),new T.MeshBasicMaterial({color:0}));wt.rotation.x=-PI/2;wt.position.y=1.01;wl.add(wt);
[-1.2,1.2].forEach(x=>wl.add(M(new T.BoxGeometry(.15,2.6,.15),0x333333,x,1.8,0)));wl.add(M(new T.BoxGeometry(3,.15,1.6),0x333333,0,3.1,0));wl.position.set(0,0,-34);W.add(wl);col.push({x:0,z:-34,r:1.7});
for(let i=0;i<30;i++){const t=new T.Group(),s=rnd()<.5?-1:1;t.add(M(new T.CylinderGeometry(.2,.3,2),0x666666,0,1,0));t.add(M(new T.ConeGeometry(1.4,3.5,6),0xdddddd,0,3.6,0));t.position.set(s*(22+rnd()*7),0,-42+rnd()*60);W.add(t)}
e=mkEdu();W.add(e);e.visible=false;$('code').style.display='none'}
function mkCar(){const g=new T.Group();g.add(M(new T.BoxGeometry(2.2,.9,4.6),0xdddddd,0,.8,0));g.add(M(new T.BoxGeometry(1.9,.8,2.2),0xffffff,0,1.65,-.3));
[[-1.1,1.5],[1.1,1.5],[-1.1,-1.5],[1.1,-1.5]].forEach(([x,z])=>{const w=M(new T.CylinderGeometry(.45,.45,.3,10),0x111111,x,.45,z);w.rotation.z=PI/2;g.add(w)});
[-.7,.7].forEach(x=>{const h=new T.Mesh(new T.PlaneGeometry(.5,.3),new T.MeshBasicMaterial({color:0xffffff}));h.position.set(x,.9,2.31);g.add(h)});
const s=new T.SpotLight(0xffffff,4,70,.6,.4,1);s.position.set(0,1,2.4);s.target.position.set(0,.5,30);g.add(s,s.target);return g}
function vUpd(dt,t){
 if(vs<2&&spot<SP.length){const[a,b]=SP[spot];e.visible=true;e.position.set(a,0,b);face(e,p.x,p.z);e.anim(t,0);if(Math.hypot(p.x-a,p.z-b)<9){spot++;tone(90,.8,'sawtooth',.12,45);if(spot>=SP.length)e.visible=false}}
 if(vs==0&&Math.hypot(p.x,p.z+34)<3.6)act={t:'Fetch water',f:()=>{vs=1;wellT=0}};
 if(vs==1){wellT+=dt;$('msg').textContent='Hauling water... '+Math.min(100,Math.round(wellT/2.5*100))+'%';
  if(wellT>2.5){vs=2;$('msg').textContent='';e.visible=true;e.position.set(p.x+Math.sin(yaw)*3.2,0,p.z+Math.cos(yaw)*3.2);face(e,p.x,p.z);tone(60,1.2,'sawtooth',.2,40);
   frozen=1;say('Edu','Kuya, bakit po kayo nasa labas ngayong gabi?',0,0,3400);setTimeout(()=>say('Ikaw','Nagpaparefil lang po ng tubig.',0,0,2600),3400);setTimeout(()=>{frozen=0;vs=3;away=6;const l=Math.hypot(e.position.x-p.x,e.position.z-p.z)||1;ad={x:(e.position.x-p.x)/l,z:(e.position.z-p.z)/l};obj('Go home. Quickly.')},6200)}}
 if(vs==2){e.anim(t,0);const ty=Math.atan2(-(e.position.x-p.x),-(e.position.z-p.z));let d=ty-yaw;d=Math.atan2(Math.sin(d),Math.cos(d));yaw+=d*Math.min(1,dt*5)}
 if(away>0){away-=dt;e.position.x+=ad.x*2.4*dt;e.position.z+=ad.z*2.4*dt;face(e,e.position.x+ad.x,e.position.z+ad.z);e.anim(t,1);if(away<=0)e.visible=false}
 if(vs==3&&p.z>-16){vs=4;car=mkCar();car.position.set(p.x,0,p.z-65);W.add(car);tone(70,2.2,'sawtooth',.25,170);obj('RUN!')}
 if(vs==4){car.position.z+=42*dt;car.position.x+=(p.x-car.position.x)*dt*3;
  if(car.position.z>p.z-2.4){vs=5;st='blk';tone(150,.8,'square',.4,30);fade(1,'*BOOOGSH*');setTimeout(()=>{sewer();fade(0,'');st='play';msg('You wake up in the sewers...',4500)},3300)}}
}

/* ---------- level 2: the canals ---------- */
function sewer(seed){clr();lvl=2;rnd=seed!=null?mul(seed):Math.random;S.fog=new T.Fog(0,2,24);S.background=new T.Color(0);amb.intensity=.16;
hasCB=0;digits=[0,1,2].map(()=>Math.floor(rnd()*10));code=digits.join('');known=[null,null,null];mode=0;lost=0;wp=null;dkey='';sawHide=0;hideT=0;roll=-1;stam=100;tired=0;bat=70;on=1;frozen=0;
obj('Escape the canals. Find the code, the chainbreaker, the hatch.');
const N=9,D=2*N+1,V=[...Array(N)].map(()=>Array(N).fill(0));grid=[...Array(D)].map(()=>Array(D).fill(1));
(function cv(i,j){V[i][j]=1;grid[2*j+1][2*i+1]=0;shuf(H4.slice()).forEach(([a,b])=>{const x=i+a,y=j+b;if(x>=0&&y>=0&&x<N&&y<N&&!V[x][y]){grid[2*j+1+b][2*i+1+a]=0;cv(x,y)}})})(0,0);
const d0=bf(1,1);let best=-1,hx=1,hz=1;
for(let i=0;i<N;i++)for(let j=0;j<N;j++){const c=2*i+1,r=2*j+1,n=H4.filter(([a,b])=>grid[r+b][c+a]===0).length;if(n==1&&(i||j)&&d0[r][c]>best){best=d0[r][c];hx=c;hz=r}}
const[gdx,gdz]=H4.find(([a,b])=>grid[hz+b][hx+a]===0);GX=hx+gdx;GZ=hz+gdz;
for(let k=0;k<18;k++){const r=1+Math.floor(rnd()*(D-2)),c=1+Math.floor(rnd()*(D-2));if((r+c)%2==1&&grid[r][c]&&Math.abs(r-hz)+Math.abs(c-hx)>1)grid[r][c]=0}
grid[GZ][GX]=2;
let n=0;grid.forEach(r=>r.forEach(v=>{if(v===1)n++}));
const bg=new T.BoxGeometry(4,3.6,4),wm=new T.InstancedMesh(bg,tm(0xeeeeee,paper(1)),n),om=new T.InstancedMesh(bg,OL,n),mx=new T.Matrix4(),sc=new T.Vector3(1.03,1.03,1.03);let q=0;
grid.forEach((r,z)=>r.forEach((v,x)=>{if(v===1){mx.makeTranslation(x*4+2,1.8,z*4+2);wm.setMatrixAt(q,mx);mx.scale(sc);om.setMatrixAt(q++,mx)}}));W.add(wm,om);
const f2=M(new T.PlaneGeometry(D*4,D*4),0xbbbbbb,D*2,0,D*2,0,paper(24));f2.rotation.x=-PI/2;const ce=M(new T.PlaneGeometry(D*4,D*4),0x888888,D*2,3.6,D*2,0,paper(24));ce.rotation.x=PI/2;W.add(f2,ce);
RM=[];for(let i=0;i<N;i++)for(let j=0;j<N;j++){const c=2*i+1,r=2*j+1;if((c!=1||r!=1)&&!(c==hx&&r==hz))RM.push([c,r])}
shuf(RM);const wc=c=>c*4+2,cbi=Math.floor(rnd()*5);
for(let k=0;k<5;k++){const[c,r]=RM[k],g=new T.Group();g.add(M(new T.BoxGeometry(1,2.4,.9),0xcccccc,0,1.2,0,1.07));[2,1.85,1.7].forEach(y=>g.add(M(new T.BoxGeometry(.6,.07,.05),0x111111,0,y,.46,0)));
 g.position.set(wc(c)+1.2,0,wc(r)+1.2);g.rotation.y=Math.floor(rnd()*4)*PI/2;W.add(g);items.push({k:'L',x:g.position.x,z:g.position.z,cb:k==cbi})}
for(let k=5;k<8;k++){const[c,r]=RM[k],i=k-5,cv2=document.createElement('canvas');cv2.width=128;cv2.height=160;const x=cv2.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,128,160);x.strokeStyle='#000';x.lineWidth=5;x.strokeRect(4,4,120,152);x.fillStyle='#000';x.font='bold 22px Comic Sans MS,cursive';x.textAlign='center';x.fillText('#'+(i+1),64,36);x.font='bold 90px Comic Sans MS,cursive';x.fillText(digits[i],64,128);
 const m=new T.Mesh(new T.PlaneGeometry(.8,1),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv2),side:T.DoubleSide}));m.position.set(wc(c),1.3,wc(r));W.add(m);items.push({k:'N',x:wc(c),z:wc(r),i,m})}
for(let k=8;k<14;k++){const[c,r]=RM[k],g=new T.Group();g.add(M(new T.CylinderGeometry(.2,.2,.55,10),0xffffff,0,0,0,1.15));g.add(M(new T.CylinderGeometry(.09,.09,.12,8),0x111111,0,.3,0,1.2));g.position.set(wc(c)+rnd()-.5,.5,wc(r)+rnd()-.5);W.add(g);items.push({k:'B',x:g.position.x,z:g.position.z,m:g})}
const horiz=gdx!=0;gateM=M(new T.BoxGeometry(horiz?.7:4,3.4,horiz?4:.7),0x999999,wc(GX),1.7,wc(GZ),1.04,paper(1));
const kb=M(new T.BoxGeometry(.4,.5,.1),0x111111,0,0,0,1.2);kb.position.set(horiz?-.45:0,1.5,horiz?0:-.45);kb.rotation.y=horiz?PI/2:0;gateM.add(kb);gateM.position.y=1.7;W.add(gateM);items.push({k:'G',x:wc(GX),z:wc(GZ)});
const ht=new T.Group();ht.add(M(new T.CylinderGeometry(1.3,1.3,.15,16),0x888888,0,.08,0));[PI/4,-PI/4].forEach(a=>{const c=M(new T.BoxGeometry(3,.14,.22),0x111111,0,.2,0,1.1);c.rotation.y=a;ht.add(c)});ht.add(M(new T.BoxGeometry(.4,.4,.3),0xdddddd,0,.4,0));
const hl=new T.PointLight(0xffffff,.8,9);hl.position.y=2;ht.add(hl);ht.position.set(wc(hx),0,wc(hz));W.add(ht);items.push({k:'H',x:wc(hx),z:wc(hz)});
p.x=wc(1);p.z=wc(1);p.y=1.7;yaw=0;pitch=0;meT.dead=0;meT.sh=0;meT.ht=0;meT.roll=-1;eT=null;
const dd=bf(1,1),er=RM.find(r=>dd[r[1]][r[0]]>24)||RM[RM.length-1];e=mkEdu();e.position.set(wc(er[0]),0,wc(er[1]));W.add(e);upCode();rnd=Math.random}
const upCode=()=>{$('code').style.display=lvl==2?'block':'none';$('code').textContent='CODE '+known.map(x=>x==null?'_':x).join(' ')};
function use(){if(hid){hid=null;p.x=hs.x;p.z=hs.z;$('hide').style.display='none';return}if(act)act.f()}
function lockerIn(it){hs={x:p.x,z:p.z};meT.sh=(mode==1&&los(e.position.x,e.position.z,p.x,p.z)&&Math.hypot(e.position.x-p.x,e.position.z-p.z)<16)?1:0;meT.ht=0;meT.roll=-1;hid=it;p.x=it.x;p.z=it.z;p.y=1.7;$('hide').style.display='block';
 if(it.cb&&!hasCB){hasCB=1;msg('Something in here... the CHAINBREAKER!',4000);obj('Reach the hatch (far end of the canals)');tone(300,.4,'triangle',.2,700);net({t:'cb'})}}
const kp=$('kp');let ki='';
function kclose(){kp.style.display='none';frozen=0;ki='';$('kd').textContent='___'}
for(let i=1;i<=10;i++){const b=document.createElement('button');b.className='btn';b.textContent=i%10;b.onclick=()=>{ki+=i%10;$('kd').textContent=ki.padEnd(3,'_');if(ki.length==3){if(ki==code){openGate(1);kclose()}else{msg('Wrong code.');ki='';$('kd').textContent='___';tone(150,.3,'square',.15)}}};$('kk').appendChild(b)}
$('kx').onclick=kclose;
function kill(){if(st!='play')return;st='dead';meT.dead=1;hid=null;$('hide').style.display='none';document.exitPointerLock();$('scare').style.display='flex';tone(110,1.4,'sawtooth',.5,700);if(NET.on)setTimeout(()=>{$('scare').style.display='none';p.x=6;p.z=6;st='play';meT.dead=0;msg('Edu got you! Back to the start.')},3500);else setTimeout(()=>$('retry').style.display='block',1800)}
$('retry').onclick=()=>{$('scare').style.display='none';$('retry').style.display='none';meT.dead=0;sewer();st='play';msg('Again...')};
function win(){st='end';document.exitPointerLock();tone(500,1.5,'triangle',.25,900);fade(1,'CRACK!');setTimeout(()=>$('end').style.display='flex',1400)}
function follow(dt,tx,tz,sp){const x=e.position.x,z=e.position.z,c=Math.floor(x/4),r=Math.floor(z/4),tc=Math.floor(tx/4),tr=Math.floor(tz/4),k=tc+','+tr;if(k!=dkey){dkey=k;dm=bf(tc,tr)}
 let nx=tx,nz=tz;if(c!=tc||r!=tr){let b=dm[r]?dm[r][c]:1e9,bc=null;H4.forEach(([a,q])=>{const v=dm[r+q]&&dm[r+q][c+a];if(v!==undefined&&v<b){b=v;bc=[c+a,r+q]}});if(bc){nx=bc[0]*4+2;nz=bc[1]*4+2}}
 const ax=nx-x,az=nz-z,l=Math.hypot(ax,az);if(l>.05){const s=Math.min(l,sp*dt);e.position.x+=ax/l*s;e.position.z+=az/l*s;e.rotation.y=Math.atan2(ax,az)}}
function eduAI(dt,t){const ex=e.position.x,ez=e.position.z,tg=[meT,...Object.values(P)].filter(a=>!a.dead);let tgt=null,td=1e9;
 tg.forEach(a=>{const d=Math.hypot(a.x-ex,a.z-ez),see=!a.hid&&d<18&&los(ex,ez,a.x,a.z),hear=!a.hid&&a.mv&&a.run&&d<10;if((see||hear)&&d<td){td=d;tgt=a}
  if(a.hid){if(d<2.8){if(a.roll<0)a.roll=(a.sh||rnd()<.4)?1:0;a.ht+=dt;if(a.roll&&a.ht>(a.sh?2.2:3.5))grab(a)}else{a.ht=0;a.roll=-1}}});
 if(tgt){lk.x=tgt.x;lk.z=tgt.z;lost=0;if(mode!=1){mode=1;tone(80,.7,'sawtooth',.2,40)}}else{lost+=dt;if(mode==1&&lost>5){mode=0;wp=null}}
 let tx,tz,sp;if(mode==1){tx=lk.x;tz=lk.z;sp=5.2}else{if(!wp||Math.hypot(wp[0]-ex,wp[1]-ez)<1.5){const r=RM[Math.floor(rnd()*RM.length)];wp=[r[0]*4+2,r[1]*4+2]}tx=wp[0];tz=wp[1];sp=2.3}
 follow(dt,tx,tz,sp);tg.forEach(a=>{if(!a.hid&&!a.dead&&Math.hypot(a.x-e.position.x,a.z-e.position.z)<1.3)grab(a)});e.anim(t,1)}
function grab(a){if(a.dead)return;a.dead=1;mode=0;lost=0;wp=null;if(a===meT)kill();else{net({t:'caught',to:a.id});setTimeout(()=>a.dead=0,5000)}}
function take(ix,l){const it=items[ix];if(!it||it.done)return;it.done=1;W.remove(it.m);
 if(it.k=='B'){if(l){bat=Math.min(100,bat+45);msg('+ Battery');tone(700,.15,'square',.1,1000)}}
 else{known[it.i]=digits[it.i];upCode();msg('Scribbled note: digit #'+(it.i+1)+' is '+digits[it.i],4000);tone(500,.2,'triangle',.1)}
 if(l)net({t:'take',i:ix})}
function sUpd(dt,t){let bd=9;const c=(d,r,tx,f)=>{if(d<r&&d<bd){bd=d;act={t:tx,f}}};
 meT.x=p.x;meT.z=p.z;meT.hid=hid?1:0;meT.run=keys.run&&moving?1:0;meT.mv=moving?1:0;
 items.forEach((it,ix)=>{const d=Math.hypot(p.x-it.x,p.z-it.z);
  if(it.k=='B'&&!it.done){it.m.rotation.y+=dt*2;if(d<1.6)take(ix,1)}
  if(it.k=='N'&&!it.done){it.m.rotation.y=Math.atan2(p.x-it.x,p.z-it.z);if(d<1.8)take(ix,1)}
  if(!hid){if(it.k=='L')c(d,2.4,'Hide in locker',()=>lockerIn(it));
   if(it.k=='G'&&grid[GZ][GX]===2)c(d,3.4,'Enter code',()=>{frozen=1;document.exitPointerLock();kp.style.display='flex'});
   if(it.k=='H')c(d,3,'Break the chains',()=>{if(hasCB){net({t:'win'});win()}else msg('Locked with heavy chains. You need a chainbreaker.',3500)})}});
 if(!NET.on||NET.host)eduAI(dt,t);else if(eT){const k=Math.min(1,dt*10);e.position.x+=(eT.x-e.position.x)*k;e.position.z+=(eT.z-e.position.z)*k;e.rotation.y=eT.r;e.anim(t,1)}
 const de=Math.hypot(e.position.x-p.x,e.position.z-p.z);if(mode==1&&de<16){hbT-=dt;if(hbT<=0){hbT=.55;tone(55,.14,'sine',.35)}}
 if(NET.on)netTick(dt,t);if(rnd()<dt*.2)tone(1100+rnd()*500,.06,'sine',.03)}

/* ---------- main loop ---------- */
function upd(dt,t){act=null;
 if(!frozen&&!hid){const f=Math.max(-1,Math.min(1,(keys.fw?1:0)-(keys.bk?1:0)-JY)),s=Math.max(-1,Math.min(1,(keys.rt?1:0)-(keys.lt?1:0)+JX));moving=f||s;let sp=3.8;const run=keys.run&&moving&&stam>0&&!tired;
  if(run){sp=6.5;stam-=28*dt;if(stam<=0)tired=1}else{stam=Math.min(100,stam+14*dt);if(tired&&stam>30)tired=0}
  if(moving){const l=Math.max(1,Math.hypot(f,s)),sn=Math.sin(yaw),cs=Math.cos(yaw);mv((-sn*f+cs*s)/l*sp*dt,(-cs*f-sn*s)/l*sp*dt)}
  p.vy-=14*dt;p.y+=p.vy*dt;if(p.y<=1.7){p.y=1.7;p.vy=0;if(keys.jump)p.vy=5}}else moving=0;
 C.position.set(p.x,p.y+(moving?Math.sin(t*10)*.04:0),p.z);C.rotation.set(pitch,yaw,0);
 bat=Math.max(0,bat-dt*(lvl==2?.45:.15));if(bat<=0)on=0;fl.intensity=on?2*Math.min(1,bat/15)*((bat<20&&rnd()<.08)?.15:1):0;glow.intensity=on?.3:.1;
 lvl==1?vUpd(dt,t):sUpd(dt,t);
 if(hid)act={t:'Leave locker',f:use};
 $('hint').textContent=act&&!frozen?'[E] '+act.t:'';$('sb').style.width=stam+'%';$('bb').style.width=bat+'%';$('bu').style.background=act?'#fffc':'#fff6'}
let last=performance.now();
function loop(n){requestAnimationFrame(loop);const dt=Math.min(.05,(n-last)/1000);last=n;if(st=='play'){try{upd(dt,n/1000)}catch(x){console.error(x)}}R.render(S,C)}

/* ---------- input ---------- */
const KM={KeyW:'fw',ArrowUp:'fw',KeyS:'bk',ArrowDown:'bk',KeyA:'lt',ArrowLeft:'lt',KeyD:'rt',ArrowRight:'rt',ShiftLeft:'run',ShiftRight:'run',Space:'jump'};
const light=()=>{if(bat>0)on=on?0:1};
addEventListener('keydown',ev=>{if(ch&&(ev.code=='Enter'||ev.code=='Digit1'))ch();if(KM[ev.code]){keys[KM[ev.code]]=1;ev.preventDefault()}if(st=='play'&&!frozen){if(ev.code=='KeyE')use();if(ev.code=='KeyF')light()}});
addEventListener('keyup',ev=>{if(KM[ev.code])keys[KM[ev.code]]=0});addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
const look=(dx,dy)=>{if(frozen)return;yaw-=dx;pitch=Math.max(-1.4,Math.min(1.4,pitch-dy))};let tid=null,lx=0,ly=0;const cv=$('c');
cv.addEventListener('pointerdown',ev=>{if(ev.pointerType=='touch'||!('pointerLockElement' in document)){if(tid===null){tid=ev.pointerId;lx=ev.clientX;ly=ev.clientY}}else if(st=='play'&&!frozen)cv.requestPointerLock()});
cv.addEventListener('pointermove',ev=>{if(document.pointerLockElement)look(ev.movementX*.0025,ev.movementY*.0025);else if(ev.pointerId===tid){look((ev.clientX-lx)*.006,(ev.clientY-ly)*.006);lx=ev.clientX;ly=ev.clientY}});
const rel=ev=>{if(ev.pointerId===tid)tid=null};cv.addEventListener('pointerup',rel);cv.addEventListener('pointercancel',rel);
document.querySelectorAll('#tc [data-k]').forEach(b=>{const k=b.dataset.k,dn=ev=>{ev.preventDefault();keys[k]=1},up=()=>keys[k]=0;b.addEventListener('pointerdown',dn);['pointerup','pointercancel','pointerleave'].forEach(n=>b.addEventListener(n,up))});
$('bu').addEventListener('pointerdown',ev=>{ev.preventDefault();if(st=='play'&&!frozen)use()});$('bl').addEventListener('pointerdown',ev=>{ev.preventDefault();light()});
let JX=0,JY=0,jid=null;const js=$('js'),jk=$('jk');
const jm=ev=>{const r=js.getBoundingClientRect(),h=r.width/2;let dx=ev.clientX-(r.left+h),dy=ev.clientY-(r.top+h);const l=Math.hypot(dx,dy),m=Math.min(1,l/h);if(l>0){dx/=l;dy/=l}JX=m>.15?dx*m:0;JY=m>.15?dy*m:0;jk.style.transform='translate('+dx*m*h*.6+'px,'+dy*m*h*.6+'px)'};
js.addEventListener('pointerdown',ev=>{ev.preventDefault();jid=ev.pointerId;js.setPointerCapture(ev.pointerId);jm(ev)});
js.addEventListener('pointermove',ev=>{if(ev.pointerId===jid)jm(ev)});
const jrel=ev=>{if(ev.pointerId===jid){jid=null;JX=JY=0;jk.style.transform=''}};js.addEventListener('pointerup',jrel);js.addEventListener('pointercancel',jrel);
if('ontouchstart' in window||navigator.maxTouchPoints>0)$('tc').style.display='block';
document.addEventListener('contextmenu',ev=>ev.preventDefault());document.addEventListener('gesturestart',ev=>ev.preventDefault());document.addEventListener('touchmove',ev=>{if(!ev.target.closest('input'))ev.preventDefault()},{passive:false});

/* ---------- multiplayer ---------- */
const net=m=>{if(NET.on&&NET.ws&&NET.ws.readyState==1)NET.ws.send(JSON.stringify(m))},mps=$('mps');
const esc=x=>String(x).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function openGate(s){grid[GZ][GX]=0;dkey='';W.remove(gateM);msg('CLUNK. The gate opens.');tone(200,.6,'square',.25,70);if(s)net({t:'gate'})}
function mkPlayer(name,idx){const g=new T.Group();g.add(M(new T.BoxGeometry(.6,.85,.4),[0xffffff,0xdddddd,0xbbbbbb,0x999999,0xeeeeee][idx%5],0,1,0,1.1));g.add(M(new T.SphereGeometry(.3,12,10),0xffffff,0,1.7,0,1.1));
 g.add(M(new T.SphereGeometry(.31,12,6,0,PI*2,0,1.2),0x111111,0,1.72,0,1));[-.15,.15].forEach(x=>g.add(M(new T.CylinderGeometry(.1,.1,.6,6),0xffffff,x,.3,0,1.15)));
 const k=document.createElement('canvas');k.width=256;k.height=64;const x=k.getContext('2d');x.font='bold 34px Comic Sans MS,cursive';x.textAlign='center';x.lineWidth=7;x.strokeStyle='#000';x.fillStyle='#fff';x.strokeText(name,128,44);x.fillText(name,128,44);
 const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(k),fog:false}));sp.scale.set(1.6,.4,1);sp.position.y=2.4;g.add(sp);
 const l=new T.PointLight(0xffffff,.5,6);l.position.y=1.5;g.add(l);g.l=l;W.add(g);return g}
function netTick(dt,t){sendT-=dt;if(sendT<=0){sendT=.1;net({t:'s',x:+p.x.toFixed(2),z:+p.z.toFixed(2),y:+yaw.toFixed(2),h:hid?1:0,r:meT.run,m:meT.mv,l:on,q:meT.sh});if(NET.host)net({t:'e',x:+e.position.x.toFixed(2),z:+e.position.z.toFixed(2),r:+e.rotation.y.toFixed(2),o:mode})}
 Object.values(P).forEach(a=>{const k=Math.min(1,dt*12),g=a.mesh;a.x+=(a.tx-a.x)*k;a.z+=(a.tz-a.z)*k;g.position.set(a.x,a.mv?Math.abs(Math.sin(t*9))*.06:0,a.z);g.rotation.y=a.ty+PI;g.visible=!a.hid&&!a.dead;g.l.intensity=a.lo?.5:.1})}
function startMP(m){NET.idx=Math.max(0,m.players.findIndex(q=>q.id==NET.id));P={};$('mp').style.display='none';$('menu').style.display='none';sewer(m.seed);p.x=5+NET.idx%3;p.z=5.5+Math.floor(NET.idx/3);
 m.players.forEach((q,i)=>{if(q.id!=NET.id)P[q.id]={id:q.id,x:p.x,z:p.z,tx:p.x,tz:p.z,ty:0,hid:0,run:0,mv:0,dead:0,sh:0,ht:0,roll:-1,lo:1,mesh:mkPlayer(q.name,i)}});
 st='play';frozen=0;obj('Escape the canals together. Find the code, the chainbreaker, the hatch.');msg('You all wake up in the sewers...'+('ontouchstart' in window?'':' (click the screen to look around)'),5000)}
function lobby(m){$('lf').style.display='none';$('lr').style.display='block';$('rcode').textContent=m.code;$('rl').textContent=location.origin+'/?room='+m.code;
 $('pl').innerHTML=m.players.map(q=>'<div>'+(q.id==m.host?'👑 ':'')+esc(q.name)+(q.id==m.you?' (you)':'')+'</div>').join('');$('mst').style.display=m.host==m.you?'inline-block':'none';
 mps.textContent=(m.host==m.you?'Press START when everyone has joined ':'Waiting for the host to start ')+'('+m.players.length+'/6)'}
function onMsg(m){
 if(m.t=='lobby'){NET.id=m.you;NET.host=m.host==m.you;lobby(m);if(st=='play')Object.keys(P).forEach(id=>{if(!m.players.some(q=>q.id==id)){W.remove(P[id].mesh);delete P[id]}})}
 else if(m.t=='start')startMP(m);else if(m.t=='err')mps.textContent=m.m;
 else if(m.t=='s'){const a=P[m.from];if(a){a.tx=m.x;a.tz=m.z;a.ty=m.y;a.hid=m.h;a.run=m.r;a.mv=m.m;a.lo=m.l;a.sh=m.q}}
 else if(m.t=='e'){eT=m;mode=m.o}else if(m.t=='take')take(m.i,0);else if(m.t=='gate')openGate(0);
 else if(m.t=='cb'){if(!hasCB){hasCB=1;msg('A teammate found the CHAINBREAKER!',4000);obj('Reach the hatch (far end of the canals)')}}
 else if(m.t=='win')win();else if(m.t=='caught')kill()}
function conn(then){if(NET.ws&&NET.ws.readyState==1)return then();mps.textContent='Connecting...';const ws=new WebSocket((location.protocol=='https:'?'wss://':'ws://')+location.host);NET.ws=ws;
 ws.onopen=then;ws.onmessage=ev=>{try{onMsg(JSON.parse(ev.data))}catch(x){}};ws.onerror=()=>mps.textContent='Could not reach the server.';
 ws.onclose=()=>{if(NET.on&&st=='play')msg('Disconnected from the server',6000);else mps.textContent='Disconnected. Go back and try again.';NET.ws=null}}
const nm=()=>($('pn').value.trim()||'Kid'+Math.floor(Math.random()*99)).slice(0,12);
$('mpb').onclick=()=>{$('menu').style.display='none';$('mp').style.display='flex'};
$('mcr').onclick=()=>{initAudio();conn(()=>{NET.on=1;net({t:'create',name:nm()})})};
$('mjn').onclick=()=>{const c=$('rc').value.trim().toUpperCase();if(c.length!=4){mps.textContent='Enter the 4-letter code.';return}initAudio();conn(()=>{NET.on=1;net({t:'join',code:c,name:nm()})})};
$('mst').onclick=()=>net({t:'start'});
$('mbk').onclick=()=>{if(NET.ws)NET.ws.close();NET.on=0;NET.host=0;$('mp').style.display='none';$('menu').style.display='flex';$('lr').style.display='none';$('lf').style.display='block';mps.textContent=''};

/* ---------- start ---------- */
$('go').textContent='START';$('mpb').disabled=false;const jr=new URLSearchParams(location.search).get('room');if(jr){$('rc').value=jr.slice(0,4).toUpperCase();$('menu').style.display='none';$('mp').style.display='flex'}
function initAudio(){if(AC){AC.resume&&AC.resume();return}try{AC=new(window.AudioContext||window.webkitAudioContext)();AC.resume&&AC.resume();const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=46;g.gain.value=.06;o.connect(g);g.connect(AC.destination);o.start()}catch(x){}}
$('go').onclick=()=>{initAudio(); $('menu').style.display='none';village();st='play';obj('Get water from the well (straight down the road)');
 say('Mama','Anak, kumuha ka muna ng tubig sa balon. Ubos na ang tubig natin!',0,0,6000);if(!('ontouchstart' in window))cv.requestPointerLock()};
requestAnimationFrame(loop);
