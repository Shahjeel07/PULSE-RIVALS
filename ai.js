const gauss=()=>{let u=0;for(let i=0;i<6;i++)u+=Math.random();return(u-3)/.707};
const Lv={
get(n){const b=n%10===0,a=n<=10?0:n<=25?1:n<=50?2:n<=75?3:4;
return{n,boss:b,rounds:8+Math.min(12,n/6|0)+(b?4:0),speed:Math.min(4.6,1.7+n*.028)*(b?1.08:1),half:Math.max(.13,.46-n*.0035),mod:n<=10?0:n<=20?1:n<=35?2:3,ai:b?Math.min(4,a+1):a,lives:n<=5?5:3}},
mods(l){return[0,1,2,3].slice(0,l.mod+1)},
judge(q){return q<.25?['PERFECT',100]:q<.6?['GOOD',60]:q<1?['POOR',20]:['MISS',0]},
mult:c=>1+Math.min(3,(c/5|0)*.5)};
const AI={rng:['1-10','11-25','26-50','51-75','76+'],
T:[{n:'NOVA-0',r:'ROOKIE',e:'🤖',c:'#7cf',sig:1,miss:.2,bias:.35},{n:'VOLT',r:'CONTENDER',e:'👾',c:'#b6f',sig:.7,miss:.1,bias:.15},{n:'ZENITH',r:'ELITE',e:'🦾',c:'#0ff',sig:.45,miss:.05,bias:.05},{n:'APEX',r:'LEGEND',e:'👹',c:'#f6a',sig:.3,miss:.03,bias:0},{n:'OMEGA',r:'GRANDMASTER',e:'👁️',c:'#fff',sig:.22,miss:.02,bias:0}],
init(l){const r=Store.d.recent,a=r.length?r.reduce((s,v)=>s+v,0)/r.length:.6;this.t=this.T[l.ai];this.sig=Math.max(.18,this.t.sig*(1.15-.3*a)*(l.boss?.9:1));this.sc=0;this.cb=0;this.pf=0;this.n=0;this.tap=null},
plan(h){this.n++;const e=(gauss()*this.sig+this.t.bias)*h;this.tap=Math.random()<this.t.miss||Math.abs(e)>=h?null:e}};
