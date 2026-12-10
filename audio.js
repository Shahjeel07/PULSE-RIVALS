const Sfx={c:null,m:0,
init(){if(!this.c)try{this.c=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}if(this.c&&this.c.state==='suspended')this.c.resume()},
tone(f,d=.1,t='sine',v=1,s=0,mu){const c=this.c,S=Store.d;if(!c||S.mute)return;const o=c.createOscillator(),g=c.createGain(),T=c.currentTime+s;o.type=t;o.frequency.value=f;g.gain.setValueAtTime(.2*v*(mu?S.mus:S.vol),T);g.gain.exponentialRampToValueAtTime(.0001,T+d);o.connect(g);g.connect(c.destination);o.start(T);o.stop(T+d)},
click(){this.tone(600,.05,'square',.5)},perfect(){this.tone(880,.12,'triangle');this.tone(1320,.15,'triangle',1,.07)},good(){this.tone(520,.1,'triangle')},miss(){this.tone(140,.25,'sawtooth',.8)},
combo(){[660,880,1100].forEach((f,i)=>this.tone(f,.1,'square',.6,i*.06))},ai(){this.tone(300,.08,'square',.4)},
win(){[523,659,784,1046].forEach((f,i)=>this.tone(f,.2,'triangle',1,i*.12))},lose(){[400,330,260,200].forEach((f,i)=>this.tone(f,.25,'sawtooth',.7,i*.14))},unlock(){this.tone(1000,.2);this.tone(1500,.3,'sine',1,.1)},
music(on){clearInterval(this.m);if(!on)return;let i=0;const n=[220,277,330,277,247,311,370,311];this.m=setInterval(()=>{if(this.c&&!document.hidden)this.tone(n[i%8]*(i%16<8?1:1.5),.35,'sine',.9,0,1);i++},320)}};
