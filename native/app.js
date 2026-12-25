/* تنبيهات الرحلة والتقويم وزر الرجوع داخل تطبيق أندرويد. يُحمَّل بعد شيفرة الصفحة ولا يغيّر الموقع */
(()=>{
const N=window.NATIVE;if(!N)return;
const RK='rihla-reminders',CH='rihla-daily';
const on=()=>{try{return localStorage.getItem(RK)==='1'}catch(e){return false}},setOn=v=>{try{localStorage.setItem(RK,v?'1':'0')}catch(e){}};
const at=(d,plus=0)=>{const[h,m]=(S.profile.time||'16:30').split(':').map(Number),x=pd(d);x.setHours(h,m+plus,0,0);return x};
/* تنبيهات 14 يوماً قادمة. تُعاد جدولتها كلما فُتح التطبيق أو تغيّرت الرحلة */
function build(){
  const t=TODAY(),p=plan(),out=[],l=S.log[t]||{n:0,r:0,a:0},now=Date.now()+5000;let id=100;
  for(let i=0;i<14;i++){const d=add(t,i);if(d<S.profile.start||!isStudy(d)||(!i&&(l.n||l.r)))continue;const w=at(d);if(+w<now)continue;
    const due=S.words.filter(x=>x.s==='learning'&&x.due&&x.due<=d).length,nw=Math.min(p.base,p.newLeft),part=[due?`${nW(due)} للمراجعة`:'',nw?`${nW(nw)} جديدة`:''].filter(Boolean).join(' و');
    out.push({id:id++,title:`حان وقت درسك${S.profile.name?' يا '+S.profile.name:''}`,body:i<3&&part?`${part}.${due?' ابدأ بالمراجعة أولاً.':''}`:'رحلتك تنتظرك. عشر دقائق اليوم تكفي.',at:w,go:'today'})}
  if(COACH){const from=S.sent||(COACH>S.profile.start?COACH:S.profile.start);let d=add(from,S.sent?7:6);if(d<t)d=t;let w=at(d,60);if(+w<now)w=at(add(t,1),60);out.push({id:90,title:'حان وقت تقريرك الأسبوعي',body:'أرسله إلى الأستاذ أحمد ليوجّهك في أسبوعك القادم.',at:w,go:'report'})}
  if(S.profile.cp){const w=at(cpUntil(S.profile.cp),90);if(+w>now)out.push({id:91,title:'اكتملت مدة خطتك',body:'أرسل تقريرك ليجهّز لك الأستاذ أحمد خطتك التالية.',at:w,go:'report'})}
  return out}
let busy=null;
async function plant(){
  try{const old=await N.LN.getPending();const ids=(old.notifications||[]).filter(x=>x.id!==7).map(x=>({id:x.id}));if(ids.length)await N.LN.cancel({notifications:ids});
    if(!on()||S.demo||OB)return;
    const list=build();if(list.length)await N.LN.schedule({notifications:list.map(x=>({id:x.id,title:x.title,body:x.body,channelId:CH,isExactNotification:false,schedule:{at:x.at,allowWhileIdle:true},extra:{go:x.go}}))})}catch(e){console.warn('reminders',e)}}
const later=()=>{clearTimeout(busy);busy=setTimeout(plant,900)};
N.build=build;N.plant=plant;
async function allow(){try{let r=await N.LN.checkPermissions();if(r.display!=='granted')r=await N.LN.requestPermissions();return r.display==='granted'}catch(e){return false}}
N.LN.createChannel({id:CH,name:'تذكير الرحلة',description:'موعد درسك وتقريرك الأسبوعي',importance:4,visibility:1,vibration:true}).catch(()=>{});
const save0=window.save;window.save=function(){save0.apply(this,arguments);later()};
/* صفحة التذكير: تنبيهات حقيقية وتقويم الجوال */
SUBS.remind=()=>{const p=S.profile,o=on();return subbar('التذكير')+`<div class="pad"><div class="card"><h2>تنبيهات التطبيق</h2><p class="m">يذكّرك في أيام تعلّمك بموعد درسك وعدد كلماتك.${COACH?' ويذكّرك بتقريرك الأسبوعي.':''}</p>
  <button class="b ${o?'l':''}" ${A('remon')}>${I.bell}${o?'أوقف التنبيهات':'فعّل التنبيهات'}</button>${o?`<button class="b t" ${A('remtest')}>جرّب تنبيهاً بعد 10 ثوانٍ</button>`:''}</div>
  <label class="f">الوقت<input id="s-time" type="time" value="${esc(p.time)}"></label><label class="f">اربطه بعادة<input id="s-anchor" value="${esc(p.anchor)}" placeholder="بعد صلاة العصر"></label><label class="f">من يتابعك؟<input id="s-wit" value="${esc(p.witness||'')}" placeholder="ولي أمرك أو صديقك"></label><button class="b" ${A('saveremind')}>احفظ</button>
  <div class="card"><h2>تقويم الجوال</h2><p class="m">يفتح التقويم وموعدك مكتوب فيه لكل أيام تعلّمك، ثم تضغط أنت حفظ.</p><button class="b l" ${A('cal')}>${I.cal}أضف موعدي إلى التقويم</button></div></div>`};
Object.assign(ACT,{
 async remon(){if(on()){setOn(0);await plant();toast('أوقفت التنبيهات')}else if(await allow()){setOn(1);await plant();toast(S.demo?'فُعّلت. تبدأ مع رحلتك الحقيقية':'فُعّلت التنبيهات')}else toast('لم يُسمح بالتنبيهات. اسمح بها من إعدادات الجوال ثم أعد المحاولة');render()},
 async remtest(){if(!await allow()){toast('اسمح بالتنبيهات أولاً');return}try{const x=build()[0];await N.LN.schedule({notifications:[{id:7,title:x?x.title:'حان وقت درسك',body:x?x.body:'هكذا يصلك التذكير.',channelId:CH,isExactNotification:false,schedule:{at:new Date(Date.now()+10000),allowWhileIdle:true},extra:{go:'today'}}]});toast('يصلك بعد 10 ثوانٍ. تستطيع إغلاق التطبيق')}catch(e){toast('تعذّرت جدولة التنبيه')}},
 cal(){const c=calTimes(),[h,m]=S.profile.time.split(':').map(Number),d=new Date(+c.a.slice(0,4),+c.a.slice(4,6)-1,+c.a.slice(6,8),h,m);N.Cal.add({title:'وقت الإنجليزية',notes:'رحلة التعلّم الذاتي',begin:+d,end:+d+S.profile.minutes*6e4,rrule:c.r.replace('RRULE:','')}).catch(()=>toast('لم أجد تطبيق تقويم في جوالك'));return 1},
 bkfile(){N.file('rihla-backup.json',JSON.stringify(S)).catch(()=>toast('تعذّر حفظ الملف. استعمل النسخ واللصق'));return 1}});
/* بعد بدء رحلة جديدة نطلب إذن التنبيهات مرة واحدة */
const next0=ACT.obnext;ACT.obnext=function(){const had=!!OB,r=next0.apply(this,arguments);if(had&&!OB&&localStorage.getItem(RK)===null)setTimeout(async()=>{const ok=await allow();setOn(ok);if(ok)plant()},2600);return r};
/* رحلة ستيب داخل التطبيق نفسه */
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="https://rihla.ahmedchoices.com/step"]');if(a){e.preventDefault();location.href='step/index.html'}},true);
/* زر الرجوع */
N.App.addListener('backButton',()=>{if(!goBack())N.App.minimizeApp()});
/* رابط خطة أو متابعة يفتح التطبيق */
function open(u){try{const x=new URL(u);if(x.hostname!=='rihla.ahmedchoices.com')return;if(x.searchParams.get('m')===CODE&&!COACH){setCoach(1);toast('فُعّلت المتابعة مع الأستاذ أحمد');render();later()}if(x.hash.startsWith('#p='))location.hash=x.hash}catch(e){}}
let seen='';const once=u=>{if(u&&u!==seen){seen=u;open(u)}};
N.App.addListener('appUrlOpen',e=>{seen='';once(e.url)});
try{if(!sessionStorage.getItem('launched')){sessionStorage.setItem('launched','1');N.App.getLaunchUrl().then(r=>r&&setTimeout(()=>once(r.url),1600)).catch(()=>{})}}catch(e){}
N.LN.addListener('localNotificationActionPerformed',e=>{const go=e.notification&&e.notification.extra&&e.notification.extra.go;if(OB)return;if(dlg.open)dlg.close();Q=null;if(go==='report')SUB='report';else{SUB=null;TAB='today'}render()});
N.App.addListener('resume',later);later();render();
})();
