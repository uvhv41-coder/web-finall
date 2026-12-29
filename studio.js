const W=420,H=600,DW=400,DH=600,$=id=>document.getElementById(id);
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const X=$('stage').getContext('2d');
const art=mk(DW,DH),A=art.getContext('2d'),mask=mk(DW,DH),M=mask.getContext('2d',{willReadFrequently:true});
let design='vine',part='forearm',photo,pos={x:210,y:300},stage=0,wipe=0,anim,A_,M_;

// tapered bezier brush
function S(p,w=7){for(let i=0;i<=260;i++){const t=i/260,u=1-t,f=k=>u*u*u*p[k]+3*u*u*t*p[k+2]+3*u*t*t*p[k+4]+t*t*t*p[k+6];A.beginPath();A.arc(f(0),f(1),.5+w/2*Math.sin(Math.PI*(.08+t*.87)),0,7);A.fill()}}
function curl(x,y,r,d){let px=x,py=y;for(let i=1;i<70;i++){const a=d*i/9,q=r*(1-i/75),nx=x+Math.cos(a)*q-r,ny=y+Math.sin(a)*q;A.lineWidth=3*(1-i/80);A.beginPath();A.moveTo(px,py);A.lineTo(nx,ny);A.stroke();px=nx;py=ny}}
function leaf(x,y,a,l){A.save();A.translate(x,y);A.rotate(a);S([0,0,l*.3,-l*.5,l*.8,-l*.3,l,0],4);S([0,0,l*.2,l*.4,l*.7,l*.35,l,0],4);S([0,0,l*.3,-l*.05,l*.5,l*.05,l*.8,0],2);A.restore()}
const D={
vine(){S([220,590,80,450,340,330,200,230],11);S([200,230,90,150,160,30,260,50],8);curl(260,50,28,1);S([205,450,300,440,340,370,310,340]);curl(310,340,24,-1);S([190,190,110,200,70,140,100,100],5);curl(100,100,22,1);leaf(215,520,-2.8,110);leaf(230,370,-.4,110);leaf(180,295,3.5,100);leaf(195,120,-.2,90)},
peony(){for(let r=0;r<3;r++){const n=5+r,R=55+r*48;for(let i=0;i<n;i++){A.save();A.translate(200,260);A.rotate(i*6.283/n+r*.7);S([R*.3,-R*.4,R*.8,-R*.85,R*1.15,-R*.35,R*.95,0],7-r);S([R*.95,0,R*1.15,R*.3,R*.8,R*.7,R*.3,R*.4],6-r);S([R*.45,0,R*.6,-R*.1,R*.7,R*.05,R*.85,-R*.05],2);A.restore()}}curl(215,262,24,1);S([200,400,230,460,150,520,190,595],9);leaf(195,490,-.5,130);leaf(185,520,3.5,120)},
butterfly(){for(const m of[1,-1]){A.save();A.translate(200,280);A.scale(m,1);S([8,-20,60,-240,230,-210,180,-80],9);S([180,-80,160,-10,70,0,8,0],7);S([8,10,130,0,190,90,120,160],8);S([120,160,70,200,20,120,8,30],6);for(const e of[[160,-150],[185,-100],[140,-40]])S([8,-10,50,-40,90,e[1],e[0],e[1]],3);S([8,20,50,40,70,100,110,140],3);S([4,-60,20,-130,50,-160,75,-170],3);A.restore()}S([200,220,212,280,208,350,200,400],16)},
snake(){for(const o of[-16,16]){S([200+o,80,360+o,160,330+o,240,200+o,290],6);S([200+o,290,40+o,350,60+o,450,200+o,470],6);S([200+o,470,300+o,490,290+o,570,180,575],5)}for(let y=110;y<460;y+=17){const x=y<290?200+115*Math.sin((y-80)/210*3.14):200-112*Math.sin((y-290)/180*3.14);S([x-15,y,x-6,y+13,x+6,y+13,x+15,y],2)}S([184,80,160,20,240,20,216,80],7);S([200,36,200,20,205,12,188,2],3);S([200,20,200,12,205,8,214,2],3);A.fillRect(188,52,6,9);A.fillRect(207,52,6,9)}};
function setDesign(){A.clearRect(0,0,DW,DH);A.fillStyle=A.strokeStyle='#000';A.lineCap='round';D[design]();read()}
function read(){A_=A.getImageData(0,0,DW,DH).data;reset()}

$('up').onchange=e=>load(e,i=>{A.clearRect(0,0,DW,DH);const k=Math.min(DW/i.width,DH/i.height),w=i.width*k,h=i.height*k;A.fillStyle='#fff';A.fillRect(0,0,DW,DH);A.drawImage(i,(DW-w)/2,(DH-h)/2,w,h);
// Sobel edges become the line stencil
const s=A.getImageData(0,0,DW,DH).data,o=A.createImageData(DW,DH),g=(x,y)=>{const n=(y*DW+x)*4;return s[n]*.3+s[n+1]*.6+s[n+2]*.1};
for(let y=1;y<DH-1;y++)for(let x=1;x<DW-1;x++){const gx=g(x+1,y-1)+2*g(x+1,y)+g(x+1,y+1)-g(x-1,y-1)-2*g(x-1,y)-g(x-1,y+1),gy=g(x-1,y+1)+2*g(x,y+1)+g(x+1,y+1)-g(x-1,y-1)-2*g(x,y-1)-g(x+1,y-1);o.data[(y*DW+x)*4+3]=Math.min(255,Math.max(0,Math.hypot(gx,gy)-60)*1.6)}
A.putImageData(o,0,0);read()});
$('photo').onchange=e=>load(e,i=>{photo=mk(W,H);const k=Math.max(W/i.width,H/i.height);photo.getContext('2d').drawImage(i,(W-i.width*k)/2,(H-i.height*k)/2,i.width*k,i.height*k);reset()});
function load(e,f){const file=e.target.files[0];if(!file)return;const i=new Image;i.onload=()=>f(i);i.src=URL.createObjectURL(file)}

// body outlines: [y, left edge, right edge]
const B={
forearm:[[0,105,305],[90,88,322],[180,92,318],[300,125,292],[430,157,263],[505,163,258],[550,148,270],[600,138,285]],
upper:[[0,45,385],[80,75,350],[190,112,330],[300,88,338],[420,108,310],[520,130,292],[600,122,305]],
calf:[[0,128,295],[90,112,305],[190,78,330],[280,96,322],[390,140,285],[500,166,262],[600,152,272]],
back:[[0,160,260],[60,140,280],[120,30,390],[230,45,375],[380,105,315],[470,112,308],[600,70,350]]};
function edge(y){if(photo){const r=+$('curve').value;return[210-r,210+r]}const p=B[part];let i=0;while(i<p.length-2&&y>p[i+1][0])i++;const t=(y-p[i][0])/(p[i+1][0]-p[i][0]);return[1,2].map(k=>{const a=p[Math.max(i-1,0)][k],b=p[i][k],c=p[i+1][k],d=p[Math.min(i+2,p.length-1)][k];return .5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t)})}

// anatomy strokes
const L={forearm:[[120,480,150,500,160,520,158,548],[175,548,180,575,172,590,170,600],[215,555,222,575,220,590,218,600],[258,535,250,570,255,585,254,600],[110,60,135,90,140,120,132,160]],
upper:[[110,20,160,90,150,150,115,195],[300,100,270,180,285,260,330,310],[150,480,190,500,230,498,260,470]],
calf:[[130,60,185,85,230,75,255,40],[185,500,200,525,190,540,175,545],[290,170,270,270,250,350,245,430]],
back:[[210,100,200,220,222,360,208,530],[90,170,140,200,170,260,150,330],[335,165,290,195,252,260,275,335],[120,70,170,110,190,100,205,60]]};
// screen pixel -> design pixel, wrapped round the limb like a cylinder
function map(x,y){const[l,r]=edge(y),h=(r-l)/2,n=(x-l-h)/h;if(Math.abs(n)>=.99)return null;
const[cl,cr]=edge(pos.y),ch=(cr-cl)/2,th=Math.asin(n),t0=Math.asin(Math.max(-.9,Math.min(.9,(pos.x-cl-ch)/ch)));
const u=ch*(th-t0),v=y-pos.y+h*.22*(Math.cos(th)-Math.cos(t0)),a=$('rot').value*Math.PI/180,k=+$('size').value;
const dx=Math.round((u*Math.cos(a)+v*Math.sin(a))/k+DW/2),dy=Math.round((v*Math.cos(a)-u*Math.sin(a))/k+DH/2);
return{n,dx,dy,i:dx>=0&&dy>=0&&dx<DW&&dy<DH?(dy*DW+dx)*4:-1}}

function draw(){const c=mk(W,H),x=c.getContext('2d');if(photo)x.drawImage(photo,0,0);const im=x.getImageData(0,0,W,H),p=im.data;M_=M.getImageData(0,0,DW,DH).data;
for(let y=0;y<H;y++){const[l,r]=edge(y);for(let X0=0;X0<W;X0++){const j=(y*W+X0)*4;
if(!photo){const h=(r-l)/2,n=(X0-l-h)/h,g=Math.random();let v=244;
const sl=(edge(y+2)[n<0?0:1]-edge(y-2)[n<0?0:1])/4,d=(h-Math.abs(X0-l-h))/Math.hypot(1,sl),w=(n>0?3.2:1.8)+1.4*Math.sin(y/47+(n>0?2:0));
if(d>-1&&d<w&&Math.sin(y/90+(n<0?4:0))>-.93)v=45+g*90;
else if(d>0){const t=Math.max(0,n-.35)*1.5;v-=t*(35+((X0+y*2)%9<3?55:0))*(.6+g*.6)+(g<.06?12:0)}
p.set([v,v-2,v-7,255],j)}
const m=map(X0,y);if(!m||m.i<0)continue;const al=A_[m.i+3]/255;if(!al)continue;
const inked=M_[m.i+3]>60,blue=stage&&!inked;if(stage==1&&X0>wipe)continue;
const col=blue?[59,75,184]:[28,34,38],o=al*(inked?.94:stage?.8:.55)*(1-.35*m.n**4);for(let k=0;k<3;k++)p[j+k]=p[j+k]*(1-o)+col[k]*o}}
X.putImageData(im,0,0);
if(!photo){X.strokeStyle='rgba(50,50,50,.6)';X.lineCap='round';for(const q of L[part]){for(let k=0;k<2;k++){X.lineWidth=2.2-k*1.4;X.beginPath();X.moveTo(q[0]+k*3,q[1]);X.bezierCurveTo(q[2]+k*3,q[3],q[4],q[5],q[6]+k,q[7]);X.stroke()}}}
if(stage==1){X.fillStyle='rgba(255,255,255,.45)';X.fillRect(wipe,0,26,H)}}
let q=0;const render=()=>{q||(q=requestAnimationFrame(()=>{q=0;draw()}))};

function reset(){cancelAnimationFrame(anim);stage=0;M.clearRect(0,0,DW,DH);$('auto').disabled=$('done').disabled=true;$('transfer').disabled=false;$('hint').textContent='位置滿意後，貼上藍色轉印紙。';render()}
$('transfer').onclick=()=>{stage=1;wipe=0;$('transfer').disabled=true;(function f(){wipe+=12;draw();if(wipe<W)anim=requestAnimationFrame(f);else{stage=2;$('auto').disabled=$('done').disabled=false;$('hint').textContent='在藍線上按住拖曳，就像握著刺青機上墨。';draw()}})()};
$('auto').onclick=()=>{cancelAnimationFrame(anim);let y=0;M.fillStyle='#000';(function f(){M.fillRect(0,y,DW,8);y+=8;draw();if(y<DH)anim=requestAnimationFrame(f)})()};
let down=false;
function move(e){if(!down)return;const b=$('stage').getBoundingClientRect(),x=(e.clientX-b.left)*W/b.width,y=(e.clientY-b.top)*H/b.height;
if(!stage){if(step!=2)show(2);pos={x,y}}else if(stage==2&&step==3){const m=map(Math.round(x),Math.round(y));if(m){M.beginPath();M.arc(m.dx,m.dy,16/$('size').value,0,7);M.fill()}}render()}
$('stage').onpointerdown=e=>{down=true;$('stage').setPointerCapture(e.pointerId);move(e)};$('stage').onpointermove=move;$('stage').onpointerup=$('stage').onpointercancel=()=>down=false;
for(const id of['size','rot','curve'])$(id).oninput=reset;
function pick(id,key,f){$(id).onclick=e=>{const v=e.target.dataset[key];if(!v)return;[...$(id).children].forEach(b=>b.classList.toggle('on',b==e.target));f(v)}}
pick('designs','d',v=>{design=v;setDesign()});pick('parts','p',v=>{part=v;photo=null;$('photo').value='';pos={x:210,y:300};reset()});
$('redo').onclick=reset;
$('done').onclick=()=>{cancelAnimationFrame(anim);stage=2;draw();const s=mk(DW,DH),x=s.getContext('2d');x.drawImage(art,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#3b4bb8';x.fillRect(0,0,DW,DH);
try{localStorage.setItem('ink',JSON.stringify({result:$('stage').toDataURL(),stencil:s.toDataURL(),date:new Date().toLocaleDateString('zh-TW')}));location.href='gallery.html'}catch(e){$('hint').textContent='瀏覽器無法暫存，請在圖上按右鍵另存圖片。'}};
setDesign();

let step=0;const sec=[...document.querySelectorAll('[data-step]')];
function show(n){step=Math.max(0,Math.min(3,n));sec.forEach((s,i)=>s.hidden=i!=step);$('where').textContent=`步驟 ${step+1} / 4`;$('prev').disabled=!step;$('next').disabled=step==3}
$('prev').onclick=()=>{if(step==3)reset();show(step-1)};$('next').onclick=()=>show(step+1);show(0);
$('nudge').onclick=e=>{const v=e.target.dataset.n;if(!v)return;const[a,b]=v.split(',').map(Number);pos={x:Math.max(40,Math.min(380,pos.x+a)),y:Math.max(30,Math.min(570,pos.y+b))};reset()};
