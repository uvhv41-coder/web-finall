// [name, pencil path (100x100), info]
const T=[
['刺青機','M20 30h45v20H20zM30 50v25M55 50v15l8 12v18M65 35h18v10H65M28 30q14-18 28 0','帶動針做往復運動，常見有線圈式與馬達式，分別適合割線、打霧。'],
['電源供應器','M15 35h70v40H15zM25 45h28v12H25zM68 55a7 7 0 1 0 1 0M30 35q-5-20 20-22','提供穩定電壓，電壓影響針的速度。'],
['腳踏板與連接線','M20 70l12-22h40l8 22zM80 62q20-5 5-30t-30-12t-35-8','腳踩控制啟停；線材需套上拋棄式保護套。'],
['針與握柄','M12 88L45 55M42 52l12-12 8 8-12 12zM58 44L90 12M86 12h6v6','針分割線針、打霧針；針具單次使用，用後丟入利器盒。'],
['色料與色料杯','M35 20h20v10l8 12v45H27V42l8-12zM68 68h22l-4 20H72z','色料分裝進拋棄式小杯，避免污染整瓶。'],
['刺青床','M8 45q4-10 16-8h66v14H12zM22 51l-6 35M78 51l6 35M24 70h52','可調角度，讓客人久坐久躺也穩定。'],
['工作車與燈具','M15 55h45v30H15zM15 70h45M22 92a4 4 0 1 0 1 0M75 92V35L55 18M48 12l18 6-10 14z','放置器材；充足照明讓線條看得清楚。'],
['轉印紙與轉印機','M15 55h70v28H15zM28 55V18h44v37M35 30q15-10 20 5t12 0','把設計稿轉成藍紫色的轉印稿。'],
['拋棄式刮毛刀','M25 15h45v14H25zM47 29q8 30-8 58q-8 8-10-2q12-24 8-56','刺青前清除體毛，單次使用。'],
['轉印凝膠','M32 38h36l-6 52H38zM40 38V25h20v13M50 25V12h18','讓藍色轉印稿牢固附著在皮膚上。'],
['丁腈手套','M30 90V55L15 38q2-9 11-3l10 12V15q7-6 11 0v28V10q7-6 11 0v33-27q7-6 11 0v31-18q7-5 10 2v42L70 90z','非乳膠材質可降低過敏風險，污染即更換。'],
['清潔與稀釋用品','M35 35h30v55H35zM42 35V22h16v13M58 24h24v12M40 55h20','擦拭多餘色料、清潔皮膚與桌面。'],
['術後修護用品','M20 35a20 9 0 1 0 40 0a20 9 0 1 0-40 0M20 35v35q20 14 40 0V35M62 70q25-30 30-5t-30 20','保護膜與修護產品幫助傷口癒合。']];
const icon=(i,s=80)=>`<svg width="${s}" height="${s}" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" filter="url(#pencil)"><path d="${T[i][1]}"/></svg>`;
document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute"><filter id="pencil"><feTurbulence baseFrequency=".8" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.5"/></filter></svg>');
document.querySelectorAll('nav a[data-i]').forEach(a=>a.insertAdjacentHTML('afterbegin',icon(a.dataset.i,30)));
const page=document.body.dataset.page,el=(c,h)=>{const d=document.createElement('div');d.className=c;d.innerHTML=h;document.body.append(d);return d};

if(page=='home'){
const card=el('card','');card.hidden=true;card.onclick=()=>card.hidden=true;let z=2,mx=0,my=0;
T.forEach((t,i)=>{const a=i/T.length*6.283,o=el('obj',icon(i,i%3?90:130)+`<span>${t[0]}</span>`),d=.4+i%3*.4;o.tabIndex=0;
let x=50+38*Math.cos(a),y=50+(i%2?36:28)*Math.sin(a),sx,sy,moved,held;
const put=()=>{o.style.left=x+'%';o.style.top=y+'%';o.style.translate=`calc(-50% + ${mx*d*30}px) calc(-50% + ${my*d*30}px)`};put();
const show=()=>{card.innerHTML=icon(i,100)+`<h2>${t[0]}</h2><p>${t[2]}</p><small>點一下關閉</small>`;card.hidden=false};
o.onpointerdown=e=>{held=true;moved=0;sx=e.clientX;sy=e.clientY;o.style.zIndex=++z;o.setPointerCapture(e.pointerId)};
o.onpointermove=e=>{if(!held)return;moved+=Math.abs(e.clientX-sx)+Math.abs(e.clientY-sy);x+=(e.clientX-sx)/innerWidth*100;y+=(e.clientY-sy)/innerHeight*100;sx=e.clientX;sy=e.clientY;put()};
o.onpointerup=()=>{held=false;if(moved<6)show()};o.onkeydown=e=>e.key=='Enter'&&show();
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;put()})});
const b=document.getElementById('enter'),txt='about tattoo..';let n=0,gone;
(function type(){b.textContent=txt.slice(0,n=n%(txt.length+12)+1)||' ';setTimeout(type,130)})();
const go=()=>{if(gone)return;gone=true;el('dot','').getBoundingClientRect();document.querySelector('.dot').classList.add('grow');setTimeout(()=>location.href='knowledge.html',900)};
b.onclick=go;addEventListener('wheel',e=>e.deltaY>0&&go());let ty;addEventListener('touchstart',e=>ty=e.target.closest('.obj')?null:e.touches[0].clientY);addEventListener('touchend',e=>ty!=null&&ty-e.changedTouches[0].clientY>60&&go());
addEventListener('pageshow',e=>{if(e.persisted)location.reload()})}

if(page=='info'){ // DVD-style bouncing object
const o=el('dvd',icon(3,100));let x=20,y=90,vx=1.8,vy=1.4,k=3,h=0;
(function f(){x+=vx;y+=vy;let hit=0;if(x<0||x>innerWidth-120){vx*=-1;x=Math.max(0,Math.min(x,innerWidth-120));hit=1}if(y<60||y>innerHeight-110){vy*=-1;y=Math.max(60,Math.min(y,innerHeight-110));hit=1}
if(hit){k=(k+1)%T.length;h=(h+67)%360;o.innerHTML=icon(k,100);o.style.color=`hsl(${h} 45% 40%)`}o.style.transform=`translate(${x}px,${y}px)`;requestAnimationFrame(f)})();
let gone;addEventListener('wheel',e=>{if(!gone&&e.deltaY>0&&innerHeight+scrollY>=document.body.scrollHeight-4){gone=true;location.href='studio.html'}})}

if(page=='studio'||page=='result')el('shelf',[0,3,4,7,9,10,12].map((i,n)=>`<i style="animation-delay:-${n*.4}s">${icon(i,54)}</i>`).join(''));
