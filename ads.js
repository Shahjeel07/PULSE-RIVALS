// Test IDs below are Google's official samples. Swap for real IDs before release (see notes).
const AdManager={ids:{banner:'ca-app-pub-3940256099942544/6300978111',inter:'ca-app-pub-3940256099942544/1033173712',rew:'ca-app-pub-3940256099942544/5224354917'},test:true,n:0,last:0,ok:false,bn:false,
get A(){const C=window.Capacitor;return C&&C.isNativePlatform&&C.isNativePlatform()?C.Plugins.AdMob:null},
async init(){const A=this.A;if(!A)return;try{await A.initialize({initializeForTesting:this.test});const c=await A.requestConsentInfo();if(c.isConsentFormAvailable&&c.status==='REQUIRED')await A.showConsentForm();this.ok=true;this.load()}catch(e){}},
load(){if(!this.ok)return;const o={isTesting:this.test};this.A.prepareInterstitial({adId:this.ids.inter,...o}).catch(()=>{});this.A.prepareRewardVideoAd({adId:this.ids.rew,...o}).catch(()=>{})},
async banner(on){if(!this.ok||on===this.bn)return;this.bn=on;try{on?await this.A.showBanner({adId:this.ids.banner,adSize:'ADAPTIVE_BANNER',position:'BOTTOM_CENTER',margin:0,isTesting:this.test}):await this.A.hideBanner()}catch(e){}},
async inter(){this.n++;if(!this.ok||this.n%3||Date.now()-this.last<12e4)return;try{await this.A.showInterstitial();this.last=Date.now()}catch(e){}this.load()},
available(){return this.ok},
async rewarded(){if(!this.ok)return false;try{const r=await this.A.showRewardVideoAd();this.load();return !!r}catch(e){this.load();return false}},
privacy(){try{this.A&&this.A.showPrivacyOptionsForm&&this.A.showPrivacyOptionsForm()}catch(e){}}};
