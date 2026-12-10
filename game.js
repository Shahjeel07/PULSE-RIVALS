const $=i=>document.getElementById(i),cv=$('cv'),x=cv.getContext('2d'),dev=/dev=1/.test(location.search);
let W,H,D=1,CX,CY,R,T=0,G=null,P=[],RG=[],FT=[],shake=0,flash=0,scr='splash',ds=0,pop=0;
const DEC=-1.3,wrap=a=>{a%=6.2832;return a>3.1416?a-6.2832:a<-3.1416?a+6.2832:a};
const RK=['BRONZE','SILVER','GOLD','PLATINUM','DIAMOND','MASTER','GRANDMASTER','LEGEND'],RX=[0,200,500,1000,2000,4000,8000,16000];
const rank=xp=>{let i=0;RX.forEach((v,k)=>{if(xp>=v)i=k});return i};
function rs(){D=Math.min(devicePixelRatio||1,2);W=cv.width=innerWidth*D|0;H=cv.height=innerHeight*D|0;CX=W/2;CY=H*.52;R=Math.min(W*.36,H*.22)}
addEventListener('resize',rs);rs();
function burst(px,py,n,c,s){for(let i=0;i<n&&P.length<150;i++){const a=Math.random()*6.28,v=(.3+Math.random())*s*D;P.push({x:px,y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c})}}
const ring=(px,py,c)=>RG.push({x:px,y:py,r:10*D,l:1,c}),ftx=(t,px,py,c)=>FT.push({t,x:px,y:py,l:1,c}),ox=()=>CX+R*Math.cos(G.o),oy=()=>CY+R*Math.sin(G.o);
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');setTimeout(()=>e.classList.remove('on'),2200)}
function say(t,c){const m=$('msg');m.textContent=t;m.style.color=c||'#fff';m.classList.remove('pp');void m.offsetWidth;m.classList.add('pp')}
function react(c){const a=$('av');a.classList.remove('hit','sad');void a.offsetWidth;a.classList.add(c)}
const talk=a=>{if(Math.random()<.5)say(a[Math.random()*a.length|0],AI.t.c)};
function show(id){scr=id;const k={pause:'game',result:'game'}[id];document.querySelectorAll('.s').forEach(e=>e.classList.toggle('on',e.id===id||e.id===k));
 const S=Store.d;if(id==='menu'){$('rk').textContent=RK[rank(S.xp)];$('lvl').textContent='LEVEL '+Math.min(S.unlocked,9999);$('co').textContent=S.coins;$('xp').textContent=S.xp;$('devb').textContent=dev?'DEV MODE (separate save)':''}
 if(id==='levels'){let h='';for(let n=1;n<=Math.max(100,S.unlocked+9);n++){const s=S.stars[n]||0;h+=`<button data-a="lv" data-n="${n}" class="${n%10?'':'bo'}" ${n>S.unlocked?'disabled':''}>${n}<small>${n%10?'':'BOSS '}${'★'.repeat(s)||'·'}</small></button>`}$('grid').innerHTML=h}
 if(id==='profile'){const a=S.shots?Math.round(S.hits/S.shots*100):0;$('pfi').innerHTML=`RANK <b>${RK[rank(S.xp)]}</b> · XP ${S.xp}<br>Played ${S.played} · Accuracy ${a}%<br>Perfects ${S.perf} · Best combo ${S.bestCombo}<hr>`+AI.T.map((t,i)=>`<div class="ri" style="border-color:${t.c}"><span>${t.e}</span><b>${t.n}</b><small>${t.r} · lv ${AI.rng[i]}</small></div>`).join('')}
 if(id==='settings'){$('vol').value=S.vol;$('mus').value=S.mus;$('mute').checked=S.mute}
 AdManager.banner(['menu','levels','profile','settings'].includes(id))}
function hud(){const l=G.l;$('an').textContent=AI.t.n+' · '+AI.t.r;$('av').textContent=AI.t.e;$('av').style.color=AI.t.c;$('lv2').textContent='LV '+G.n+(l.boss?' · BOSS':'');$('lf').textContent='♥'.repeat(Math.max(0,G.li));$('rd').textContent='ROUND '+Math.min(G.r,l.rounds)+'/'+l.rounds;
 $('pc').textContent=G.cb>1?'COMBO '+G.cb:'';$('ac').textContent=AI.cb>1?'COMBO '+AI.cb:'';$('pm').style.width=G.pw+'%';$('am').style.width=(AI.n?AI.pf/AI.n*100:0)+'%';$('pw').disabled=G.pw<100}
function start(n){const l=Lv.get(n);AI.init(l);G={l,n,r:0,sc:0,cb:0,mx:0,li:l.lives,h:0,s:0,pf:0,pw:0,sl:0,ph:'wait',t:.8,bonus:0,revived:0,trail:[]};ds=0;$('msg').textContent=l.boss?'BOSS: '+AI.t.n:'';if(l.boss){Sfx.unlock();flash=.6;shake=12;burst(CX,CY,50,'#f6a',500);ring(CX,CY,'#f6a')}show('game');Sfx.music(1);hud()}
function nextRound(){const l=G.l;if(G.r>=l.rounds)return finish();G.r++;const al=Lv.mods(l);G.m=al[Math.random()*al.length|0];G.a=Math.random()*6.28;G.dir=l.mod>=3&&Math.random()<.5?-1:1;G.o=G.a+G.dir*(-2.6-Math.random()*.4);G.p=wrap(G.o-G.a)*G.dir;G.done=0;G.ad=0;G.dr=G.m===1?(Math.random()<.5?-1:1)*.5:0;G.dec=G.m===2;G.sw=G.m===3;AI.plan(l.half);G.ph='run';G.trail=[];if(G.sl>0)G.sl--;hud()}
function upd(dt){if(!G)return;if(G.ph==='wait'){G.t-=dt;if(G.t<=0)nextRound();return}if(G.ph!=='run')return;
 let sp=G.l.speed*(G.sl>0?.55:1);if(G.sw)sp*=1+.35*Math.sin(T*3.2);G.o+=G.dir*sp*dt;G.a+=G.dr*dt;G.p=wrap(G.o-G.a)*G.dir;G.trail.push(ox(),oy());if(G.trail.length>30)G.trail.splice(0,2);
 if(AI.tap!==null&&!G.ad&&G.p>=AI.tap){G.ad=1;aiHit()}
 if(G.p>G.l.half*1.5){if(!G.done){G.done=1;G.s++;G.cb=0;G.li--;Sfx.miss();shake=8;ftx('TOO LATE',ox(),oy(),'#f55')}
  if(G.li<=0){G.ph='end';setTimeout(()=>finish(1),600)}else{G.ph='wait';G.t=.7}hud()}}
function aiHit(){const j=Lv.judge(Math.abs(AI.tap)/G.l.half);AI.cb=j[1]>=60?AI.cb+1:0;AI.sc+=Math.round(j[1]*Lv.mult(AI.cb));Sfx.ai();react('hit');
 if(j[0]==='PERFECT'){AI.pf++;burst(W*.8,H*.08,14,AI.t.c,250);ring(W*.8,H*.08,AI.t.c);talk(['TOO SLOW!','PRO LEVEL DETECTED!'])}else if(j[1]>0)talk(["LET'S SEE YOUR NEXT MOVE."]);hud()}
function tap(){Sfx.init();if(!G||G.ph!=='run'||G.done)return;G.done=1;G.s++;const h=G.l.half,q=Math.abs(G.p)/h,dc=G.dec&&Math.abs(G.p-DEC)<h,j=Lv.judge(q),px=ox(),py=oy();
 if(!j[1]){G.cb=0;G.li--;shake=10;Sfx.miss();ftx(dc?'DECOY!':'MISS',px,py,'#f55');burst(px,py,12,'#f55',200);if(G.li<=0){G.ph='end';setTimeout(()=>finish(1),700)}}
 else{G.h++;const g=j[1]>=60;G.cb=g?G.cb+1:0;G.mx=Math.max(G.mx,G.cb);G.sc+=Math.round(j[1]*Lv.mult(G.cb));
  if(j[0]==='PERFECT'){G.pf++;G.pw=Math.min(100,G.pw+25);Sfx.perfect();flash=.35;shake=6;burst(px,py,26,'#0ff',420);ring(px,py,'#0ff');talk(['IMPRESSIVE MOVE!']);react('sad')}else{Sfx.good();burst(px,py,12,'#a4f',250)}
  ftx(j[0]+' +'+Math.round(j[1]*Lv.mult(G.cb)),px,py,j[0]==='PERFECT'?'#0ff':'#fff');
  if(g&&G.cb%10===0){G.bonus+=5;Sfx.combo();say('COMBO x'+G.cb+'!','#f6a');burst(CX,CY,40,'#f6a',500);ring(CX,CY,'#f6a');pop=1}}hud()}
function finish(lost){if(!G)return;const l=G.l,S=Store.d,acc=G.s?G.h/G.s:0,win=!lost&&G.sc>AI.sc;G.ph='end';Sfx.music(0);
 const st=win?(acc>=.9?3:acc>=.75?2:1):0,coins=win?8+(G.n/2|0)+st*3+G.bonus:2+G.bonus,xp=win?20+G.n:5,ro=rank(S.xp);
 S.xp+=xp;S.coins+=coins;if(!G.revived)S.played++;S.perf+=G.pf;S.hits+=G.h;S.shots+=G.s;S.bestCombo=Math.max(S.bestCombo,G.mx);S.recent.push(acc);if(S.recent.length>8)S.recent.shift();
 if(win){S.unlocked=Math.max(S.unlocked,G.n+1);S.stars[G.n]=Math.max(S.stars[G.n]||0,st);S.best[G.n]=Math.max(S.best[G.n]||0,G.sc)}Store.save();G.earn=coins;
 const up=rank(S.xp)>ro,rt=$('rt');rt.textContent=win?'VICTORY':'DEFEAT';rt.classList.toggle('lose',!win);
 $('rs').innerHTML=`${win?'★'.repeat(st)+'☆'.repeat(3-st):'Rival '+AI.t.n+' wins'}<br>YOU <b>${G.sc}</b> vs ${AI.t.n} <b>${AI.sc}</b><br>Accuracy ${Math.round(acc*100)}% · Best combo ${G.mx}<br>+${coins} 🪙 · +${xp} XP${up?'<br><b>RANK UP: '+RK[rank(S.xp)]+'!</b>':''}${!win&&!lost&&AI.sc-G.sc<AI.sc*.15?'<br>YOU ALMOST BEAT ME!':''}`;
 $('bn').style.display=win?'':'none';$('bd').style.display=win&&AdManager.available()?'':'none';$('bv').style.display=lost&&!G.revived&&AdManager.available()?'':'none';G.win=win;
 show('result');win?Sfx.win():Sfx.lose();if(up||win&&S.unlocked===G.n+1)setTimeout(()=>Sfx.unlock(),700);
 if(win)for(let i=0;i<6;i++)setTimeout(()=>{burst(Math.random()*W,Math.random()*H*.6,30,['#0ff','#a4f','#f6a'][i%3],400);Sfx.tone(600+i*120,.1,'square',.4)},i*250);else burst(CX,CY,30,'#f35',150);
 if(win)AdManager.inter()}
function pause(){if(!G||!(G.ph==='run'||G.ph==='wait'))return;G.pp=G.ph;G.ph='pause';Sfx.music(0);show('pause')}
function toMenu(){Sfx.music(0);G=null;show('menu')}
function back(){if(scr==='game')pause();else if(scr==='pause')A.resume();else if(scr==='result')toMenu();else if(scr==='menu'){const a=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App;a&&a.exitApp&&a.exitApp()}else if(scr!=='splash')show('menu')}
const A={play(){start(dev?1:Store.d.unlocked)},levels(){show('levels')},profile(){show('profile')},settings(){show('settings')},back,menu:toMenu,pause,
 lv(b){start(+b.dataset.n)},resume(){G.ph=G.pp;show('game');Sfx.music(1)},retry(){start(G.n)},next(){start(G.n+1)},
 power(){if(G&&G.pw>=100&&G.ph==='run'){G.pw=0;G.sl=3;Sfx.combo();flash=.5;hud()}},
 reset(){if(confirm('Reset all progress?')){Store.reset();location.reload()}},privacy(){AdManager.privacy()},
 async rev(){if(await AdManager.rewarded()){G.revived=1;G.li=2;G.ph='wait';G.t=.8;show('game');Sfx.music(1);hud()}else toast('Ad not available')},
 async dbl(){if(G.dbl)return;if(await AdManager.rewarded()){G.dbl=1;Store.d.coins+=G.earn;Store.save();$('bd').style.display='none';toast('+'+G.earn+' 🪙 BONUS!')}else toast('Ad not available')}};
$('app').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;Sfx.init();Sfx.click();const r=b.getBoundingClientRect();burst((r.left+r.width/2)*D,(r.top+r.height/2)*D,10,'#0ff',250);A[b.dataset.a](b)});
cv.addEventListener('pointerdown',e=>{e.preventDefault();tap()});
$('vol').oninput=e=>{Store.d.vol=+e.target.value;Store.save();Sfx.click()};$('mus').oninput=e=>{Store.d.mus=+e.target.value;Store.save()};$('mute').onchange=e=>{Store.d.mute=e.target.checked;Store.save()};
function autoPause(){if(scr==='game')pause()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)autoPause()});
const CA=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App;if(CA){CA.addListener('backButton',back);CA.addListener('appStateChange',s=>{if(!s.isActive)autoPause()})}
function fx(dt){for(const p of P){p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt*1.4}P=P.filter(p=>p.l>0);for(const r of RG){r.r+=dt*500*D;r.l-=dt*2}RG=RG.filter(r=>r.l>0);for(const f of FT){f.y-=dt*60*D;f.l-=dt*1.1}FT=FT.filter(f=>f.l>0);
 shake=Math.max(0,shake-dt*40);flash=Math.max(0,flash-dt*3);pop=Math.max(0,pop-dt*2);if(G){ds+=(G.sc-ds)*Math.min(1,dt*10);$('ps').textContent=Math.round(ds);$('as').textContent=AI.sc}}
function draw(){const c=x;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.shadowBlur=0;c.fillStyle='#060818';c.fillRect(0,0,W,H);c.translate(shake?(Math.random()-.5)*shake*D:0,shake?(Math.random()-.5)*shake*D:0);
 c.strokeStyle='rgba(70,110,255,.2)';c.lineWidth=D;const g=64*D,o=(T*24*D)%g;c.beginPath();for(let i=0;i<=W+g;i+=g){c.moveTo(i,0);c.lineTo(i,H)}for(let j=o-g;j<H+g;j+=g){c.moveTo(0,j);c.lineTo(W,j)}c.stroke();
 if(G&&scr!=='menu'){c.lineWidth=16*D;c.strokeStyle='rgba(0,255,255,.12)';c.beginPath();c.arc(CX,CY,R,0,6.2832);c.stroke();const h=G.l.half;
  c.font='900 '+R*.5*(1+pop*.3)+'px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillStyle='rgba(255,255,255,.12)';c.fillText('x'+Lv.mult(G.cb),CX,CY);
  if(G.ph==='run'||G.ph==='wait'||G.ph==='pause'){c.shadowBlur=18*D;c.shadowColor='#0ff';c.strokeStyle='#0ff';c.lineWidth=18*D*(1+.08*Math.sin(T*6));c.beginPath();c.arc(CX,CY,R,G.a-h,G.a+h);c.stroke();
   if(G.dec){const d=G.a+G.dir*DEC;c.shadowColor='#f35';c.strokeStyle='#f35';c.lineWidth=14*D;c.beginPath();c.arc(CX,CY,R,d-h,d+h);c.stroke()}c.shadowBlur=0;
   const n=G.trail.length;for(let i=0;i<n;i+=2){c.globalAlpha=i/n*.6;c.fillStyle='#a4f';c.beginPath();c.arc(G.trail[i],G.trail[i+1],(4+i/n*8)*D,0,6.2832);c.fill()}c.globalAlpha=1;
   c.fillStyle='#fff';c.shadowColor='#a4f';c.shadowBlur=22*D;c.beginPath();c.arc(ox(),oy(),13*D,0,6.2832);c.fill();c.shadowBlur=0}}
 for(const p of P){c.globalAlpha=p.l;c.fillStyle=p.c;c.fillRect(p.x,p.y,3*D,3*D)}
 for(const r of RG){c.globalAlpha=r.l;c.strokeStyle=r.c;c.lineWidth=3*D;c.beginPath();c.arc(r.x,r.y,r.r,0,6.2832);c.stroke()}
 c.font='800 '+20*D+'px system-ui';for(const f of FT){c.globalAlpha=Math.min(1,f.l);c.fillStyle=f.c;c.fillText(f.t,f.x,f.y-30*D)}c.globalAlpha=1;
 if(flash){c.fillStyle='rgba(0,255,255,'+flash*.4+')';c.fillRect(-20,-20,W+40,H+40)}}
let lt=0;function loop(t){const dt=Math.min(.05,(t-lt)/1000||0);lt=t;T+=dt;if(!document.hidden){upd(dt);fx(dt)}draw();requestAnimationFrame(loop)}
requestAnimationFrame(loop);AdManager.init();
let pr=0;const iv=setInterval(()=>{pr+=4;$('ldb').style.width=pr+'%';if(pr>=100){clearInterval(iv);show('menu');const S=Store.d,td=new Date().toDateString();if(S.last!==td){S.last=td;S.coins+=25;Store.save();show('menu');toast('DAILY REWARD +25 🪙')}}},60);
