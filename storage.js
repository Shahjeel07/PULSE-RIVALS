const Store={k:'pulse_rivals_v1'+(/dev=1/.test(location.search)?'_dev':''),
d:{xp:0,coins:0,unlocked:1,stars:{},best:{},bestCombo:0,played:0,perf:0,hits:0,shots:0,vol:.7,mus:.5,mute:false,recent:[],last:''},
load(){try{const o=JSON.parse(localStorage.getItem(this.k));if(o&&typeof o==='object'&&!Array.isArray(o))for(const k in this.d)if(typeof o[k]===typeof this.d[k])this.d[k]=o[k]}catch(e){}
 if(!(this.d.unlocked>=1))this.d.unlocked=1;if(/dev=1/.test(location.search))this.d.unlocked=9999;return this.d},
save(){try{localStorage.setItem(this.k,JSON.stringify(this.d))}catch(e){}},
reset(){try{localStorage.removeItem(this.k)}catch(e){}}};
Store.load();
