/* يعمل قبل صفحات الرحلة داخل تطبيق أندرويد: يكمل ما لا يوفره متصفح التطبيق (النطق، المشاركة، حفظ الملفات) */
(()=>{
const C=window.Capacitor;if(!C||!C.isNativePlatform())return;
const N=window.NATIVE={LN:C.registerPlugin('LocalNotifications'),App:C.registerPlugin('App'),Share:C.registerPlugin('Share'),FS:C.registerPlugin('Filesystem'),TTS:C.registerPlugin('TextToSpeech'),Cal:C.registerPlugin('RihlaCalendar')};
try{Object.defineProperty(navigator,'standalone',{value:true,configurable:true})}catch(e){}
/* النطق بصوت الجوال */
let voices=[],run=0,L=new Set();
const load=()=>N.TTS.getSupportedVoices().then(r=>{voices=r.voices||[];if(!voices.length)return N.TTS.getSupportedLanguages().then(x=>{voices=(x.languages||[]).map(l=>({lang:l,name:l,voiceURI:l,localService:true}))})}).then(()=>L.forEach(f=>f())).catch(()=>{});
window.SpeechSynthesisUtterance=function(t){this.text=t;this.lang='en-US';this.rate=1;this.pitch=1};
const synth={speak(u){const id=run;N.TTS.speak({text:u.text,lang:(u.voice&&u.voice.lang)||u.lang,rate:u.rate,pitch:u.pitch,volume:1,queueStrategy:0}).then(()=>{if(id===run&&u.onend)u.onend()},e=>{if(id===run&&u.onerror)u.onerror(e)})},
 cancel(){run++;N.TTS.stop().catch(()=>{})},getVoices:()=>voices,addEventListener(k,f){if(k==='voiceschanged')L.add(f)},removeEventListener(k,f){L.delete(f)}};
Object.defineProperty(window,'speechSynthesis',{value:synth,configurable:true});load();setTimeout(load,2500);
/* المشاركة */
navigator.share=o=>N.Share.share({text:o.text,title:o.title,url:o.url,dialogTitle:'أرسل عبر'}).catch(e=>{if(/cancel/i.test(e&&e.message||''))throw new DOMException('','AbortError');throw e});
N.file=async(name,text)=>{const f=await N.FS.writeFile({path:name,data:text,directory:'CACHE',encoding:'utf8'});return N.Share.share({title:name,files:[f.uri],dialogTitle:'احفظ النسخة أو أرسلها'}).catch(e=>{if(!/cancel/i.test(e&&e.message||''))throw e})};
})();
