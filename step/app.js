(function(){
const KEY='rihla-step8-v1',WA='966504611134',app=document.getElementById('app');
const SK={words:'المفردات',grammar:'القواعد',reading:'القراءة',listening:'الاستماع',writing:'التحليل الكتابي'};
const DN=['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع'];
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* يعزل الكلمات الإنجليزية داخل السطر العربي حتى لا يختل ترتيبها */
const mix=s=>esc(s).replace(/[A-Za-z][A-Za-z'’]*(?:[ ,]+[A-Za-z][A-Za-z'’]*)*[.?]?/g,m=>{const e=/[.?]$/.test(m)&&!/^[A-Z].* /.test(m)?m.slice(-1):'',t=e?m.slice(0,-1):m;return`<bdi class="e" dir="ltr">${t}</bdi>${e}`});
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const blank=()=>({v:1,track:null,time:'20:00',steps:{},done:{},miss:{},sc:{},test:null});
let S=blank();try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&x.v===1&&x.steps)S=Object.assign(S,x)}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const toast=t=>{const e=document.getElementById('toast');e.textContent=t;e.hidden=false;clearTimeout(toast.h);toast.h=setTimeout(()=>e.hidden=true,2600)};
const show=h=>{stop();app.innerHTML=h;window.scrollTo(0,0)};
const on=(sel,f)=>app.querySelectorAll(sel).forEach(b=>b.addEventListener('click',()=>f(b)));

/* ---------- الصوت ---------- */
const synth=window.speechSynthesis;let vs=[];const lv=()=>{if(synth)vs=synth.getVoices().filter(v=>/^en/i.test(v.lang))};lv();if(synth&&synth.addEventListener)synth.addEventListener('voiceschanged',lv);
/* اللهجة: أمريكية أو بريطانية، وتشترك فيها رحلة الكلمات */
const AK='rihla-accent';let ACC='US';try{if(localStorage.getItem(AK)==='UK')ACC='UK'}catch(e){}
const inAcc=()=>{const l=ACC==='UK'?'en-gb':'en-us';return vs.filter(v=>v.lang.replace('_','-').toLowerCase().startsWith(l))};
const acc=t=>`<span class="acc" role="group" aria-label="لهجة النطق">${[['US','أمريكي'],['UK','بريطاني']].map(([k,n])=>`<button type="button" data-acc="${k}" data-t="${esc(t||'')}" aria-pressed="${ACC===k}" aria-label="نطق ${n}">${k}</button>`).join('')}</span>`;
app.addEventListener('click',e=>{const b=e.target.closest('[data-acc]');if(!b)return;ACC=b.dataset.acc;try{localStorage.setItem(AK,ACC)}catch(x){}app.querySelectorAll('[data-acc]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.acc===ACC));
  lv();if(vs.length&&!inAcc().length)toast(`الصوت ${ACC==='UK'?'البريطاني':'الأمريكي'} غير متوفر في جهازك، فقد لا يتغيّر النطق`);if(b.dataset.t)speak([['F',b.dataset.t]],.85);else stop()});
let run=0;function stop(){run++;if(synth)synth.cancel()}
function speak(lines,rate,end){
  if(!synth||!window.SpeechSynthesisUtterance){toast('الصوت غير متاح في هذا المتصفح');end&&end(false);return}
  stop();const id=run;lv();
  const V=inAcc(),L=ACC==='UK'?'en-GB':'en-US',f=V.find(v=>/female|samantha|zira|aria|jenny|karen/i.test(v.name))||V[0],m=V.find(v=>/\bmale|daniel|david|guy|alex|fred|aaron/i.test(v.name)&&v!==f)||V.find(v=>v!==f)||V[0];
  let i=0;(function nx(){if(id!==run)return;if(i>=lines.length){end&&end(true);return}
    const [w,t]=lines[i++],u=new SpeechSynthesisUtterance(t),v=w==='M'?m:f;if(v){u.voice=v;u.lang=v.lang}else u.lang=L;
    u.rate=rate;u.pitch=w==='M'?.85:1.1;u.onend=()=>setTimeout(nx,250);u.onerror=()=>{if(id===run){end&&end(false)}};synth.speak(u)})();
}

/* السلحفاة: قراءة بطيئة للمبتدئ */
const turtle=t=>`<button type="button" class="tt" data-read="${esc(t)}" data-r=".5" aria-label="اسمعها ببطء" title="قراءة بطيئة">🐢</button>`;
/* ---------- الخطوات ---------- */
const allWords=DAYS.flatMap(d=>d.words||[]);
const wordsBefore=n=>DAYS.filter(d=>d.n<n).flatMap(d=>d.words||[]);
function steps(n){
  if(n===7)return[{k:'test',t:'اختبار الأسبوع',d:'26 سؤالاً، والشرح بعد الانتهاء',m:20}];
  const d=DAYS[n-1],a=[];
  if(n>1)a.push({k:'rev',t:'مراجعة سريعة',d:n===6?'كلمات الأسبوع، وما أخطأت فيه أولاً':'كلمات من الأيام السابقة',m:n===6?10:4});
  if(d.words)a.push({k:'words',t:'8 كلمات جديدة',d:'اسمعها وافهمها ثم اختبر نفسك',m:8});
  if(BASE[n]&&S.track!=='step')a.push({k:'base',t:'تأسيس: '+BASE[n].t,d:'شرح مبسّط و4 أسئلة',m:10});
  if(d.lesson)a.push({k:'grammar',t:'ستيب: '+d.lesson.t,d:'القاعدة وحيلها و4 أسئلة',m:10});
  a.push({k:'skill',t:d.skill.t,d:d.skill.qs.length+' أسئلة على نمط الاختبار',m:8});
  return a}
const sd=(n,k)=>!!(S.steps[n]&&S.steps[n][k]);
const dayDone=n=>!!S.done[n];
const nextDay=()=>{for(let n=1;n<=7;n++)if(!dayDone(n))return n;return 0};
function finish(n,k){(S.steps[n]=S.steps[n]||{})[k]=1;if(steps(n).every(x=>sd(n,x.k)))S.done[n]=S.done[n]||new Date().toISOString().slice(0,10);save()}
function add(k,ok){const s=S.sc[k]=S.sc[k]||[0,0];s[1]++;if(ok)s[0]++}

const HERO=p=>{const r=15+p*27,cy=126-p*38;return`<svg viewBox="0 0 360 170" role="img" aria-label="شجرة تنمو مع تقدمك"><rect width="360" height="170" fill="#EEF4EA"/><circle cx="82" cy="${120-p*70}" r="25" fill="#E9C46A"/><path d="M0 118Q70 84 150 108T360 96V170H0Z" fill="#CFE2CC"/><path d="M0 140Q90 112 190 134T360 124V170H0Z" fill="#A9C9A4"/><path d="M258 156V${cy}" stroke="#8A6A4A" stroke-width="${4+p*6}" stroke-linecap="round"/><g fill="#4E7D5B"><circle cx="258" cy="${cy-6}" r="${r}"/><circle cx="${258-r*.8}" cy="${cy+4}" r="${r*.7}"/></g><circle cx="${258+r*.8}" cy="${cy+3}" r="${r*.75}" fill="#8FB98E"/>${p>.5?`<g fill="#E9C46A"><circle cx="250" cy="${cy-14}" r="4"/><circle cx="272" cy="${cy}" r="4"/><circle cx="238" cy="${cy+4}" r="4"/></g>`:''}<path d="M0 158Q130 140 240 152T360 148V170H0Z" fill="#8DB78C"/></svg>`};
const planCard=()=>`<section class="card"><h2>خطة الأسابيع الثمانية</h2><div>${PLAN.map(w=>`<div class="wk"><b>${w.w}</b><div><h3>${w.t} ${w.w===1?'<span class="tag">مجاني ومتاح الآن</span>':''}</h3><p class="s"><b>التأسيس:</b> ${mix(w.b)}</p><p class="s"><b>ستيب:</b> ${mix(w.d)}</p></div></div>`).join('')}</div><p class="m s">الأسابيع من 2 إلى 8 قيد الإعداد.</p></section>`;
const NOTE='<p class="m s">رحلة تعليمية مستقلة، ولا تتبع هيئة تقويم التعليم والتدريب. الأسئلة أصلية وليست من أسئلة الاختبار.</p>';

function home(){
  if(!S.track)return start();
  const dn=Object.keys(S.done).length,nx=nextDay();
  show(`<section class="card hero">${HERO(dn/7)}<div><div class="chips"><span class="chip">الأسبوع الأول</span><span class="chip y">${dn} من 7 أيام</span></div><h1>${nx?(dn?'أهلاً بعودتك':'رحلتك جاهزة'):'أكملت الأسبوع الأول'}</h1><div class="bar" role="progressbar" aria-label="تقدمك" aria-valuenow="${dn}" aria-valuemax="7"><i style="width:${dn/7*100}%"></i></div>${nx?`<button class="b w" data-d="${nx}">${sdAny(nx)?'أكمل':'ابدأ'} اليوم ${DN[nx-1]}</button>`:`<button class="b w" id="res">اعرض نتيجتي</button>`}</div></section>
  <section class="card"><h2>أيام الأسبوع</h2>${[1,2,3,4,5,6,7].map(n=>{const ok=dayDone(n),open=ok||n===nx,t=n===7?'اختبار الأسبوع':DAYS[n-1].t;return`<button class="day ${ok?'ok':n===nx?'now':''}" data-d="${n}" ${open?'':'disabled'}><i>${n}</i><span><b>${t}</b><small>${steps(n).reduce((a,x)=>a+x.m,0)} دقيقة تقريباً</small></span><em>${ok?'تمّ':n===nx?'اليوم':'لاحقاً'}</em></button>`}).join('')}<p class="m s">يوم واحد كل يوم أثبت للحفظ من إنهاء الأيام دفعة واحدة.</p></section>
  ${remind()}
  ${planCard()}
  <details class="card"><summary>الإعدادات والنسخة الاحتياطية</summary><div style="display:flex;flex-direction:column;gap:12px;padding-top:12px"><p class="s">مسارك الآن: <b>${S.track==='both'?'تأسيس مع ستيب':'ستيب مباشرة'}</b></p><button class="b l" id="sw">${S.track==='both'?'اجعله ستيب مباشرة':'أضف دروس التأسيس'}</button><p class="m s">تقدمك محفوظ في هذا المتصفح وحده. احفظ نسخة منه لتستعيده على جهاز آخر.</p><div class="row"><button class="b l" id="bk">احفظ نسخة</button><label class="b l" for="rs">استعد نسخة<input type="file" id="rs" accept=".json,application/json" style="position:absolute;opacity:0;width:1px;height:1px"></label></div></div></details>${NOTE}`);
  on('[data-d]',b=>day(+b.dataset.d));on('#res',()=>result());bindRemind();
  on('#sw',()=>{S.track=S.track==='both'?'step':'both';save();home();toast('تغيّر مسارك')});
  on('#bk',()=>dl('rihla-step-backup.json',JSON.stringify(S),'application/json'));
  const f=document.getElementById('rs');f.onchange=async()=>{try{const x=JSON.parse(await f.files[0].text());if(x.v!==1||!x.steps||!x.done)throw 0;S=Object.assign(blank(),x);save();home();toast('استُعيد تقدمك')}catch(e){toast('هذا الملف ليس نسخة من رحلة ستيب')}};
}
const sdAny=n=>steps(n).some(x=>sd(n,x.k));

function start(){let tr='both';
  show(`<section class="card hero">${HERO(.8)}<div><div class="chips"><span class="chip">8 أسابيع</span><span class="chip">نحو 40 دقيقة في اليوم</span><span class="chip y">الأسبوع الأول مجاني</span></div><h1>أسِّس إنجليزيتك واستعد لستيب في رحلة واحدة</h1><p>كل يوم درس تأسيس بسيط، ثم تدريب ستيب مبني عليه. وكل سؤال يشرح لك لماذا الصحيح صحيح، ولماذا كل خيار آخر خطأ.</p></div></section>
  <section class="card"><h2>من أين تبدأ؟</h2><div class="two"><button class="pick" data-t="both" aria-pressed="true"><b>تأسيس مع ستيب</b><span>أحتاج إلى بناء الأساس أولاً. نحو 40 دقيقة.</span></button><button class="pick" data-t="step" aria-pressed="false"><b>ستيب مباشرة</b><span>أساسي جيد وأريد التدريب. نحو 30 دقيقة.</span></button></div><p class="m s">لست متأكداً؟ اختر الأول، ويمكنك التغيير في أي وقت. أو <a href="https://step.ahmedchoices.com/test.html" style="color:var(--g);font-weight:700">قِس مستواك في منصة ستيب</a>.</p><button class="b w" id="go">ابدأ مجاناً</button></section>${planCard()}${NOTE}`);
  on('.pick',b=>{tr=b.dataset.t;app.querySelectorAll('.pick').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  on('#go',()=>{S.track=tr;save();try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}home()});
}

/* ---------- التذكير ---------- */
function remind(){return`<section class="card"><h2>ذكّرني كل يوم</h2><label for="tm" class="m">اختر وقتاً ثابتاً، ثم أضفه إلى تقويم جوالك لينبهك 7 أيام.</label><input type="time" id="tm" value="${esc(S.time)}" style="font:inherit;padding:10px 14px;border-radius:14px;border:2px solid var(--line);background:#fff;color:var(--ink);min-height:54px"><div class="row"><button class="b l" id="gc">تقويم جوجل</button><button class="b l" id="ic">تقويم آيفون</button></div></section>`}
function when(){const [h,m]=(S.time||'20:00').split(':').map(Number),d=new Date();d.setHours(h,m,0,0);if(d<new Date())d.setDate(d.getDate()+1);const e=new Date(+d+40*6e4),p=x=>String(x).padStart(2,'0'),f=x=>`${x.getFullYear()}${p(x.getMonth()+1)}${p(x.getDate())}T${p(x.getHours())}${p(x.getMinutes())}00`;return[f(d),f(e)]}
function bindRemind(){const t=document.getElementById('tm');t.onchange=()=>{if(t.value){S.time=t.value;save()}};const url='https://rihla.ahmedchoices.com/step/';
  on('#gc',()=>{const[a,b]=when();window.open('https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('رحلة ستيب: درس اليوم')+`&dates=${a}/${b}&recur=RRULE:FREQ=DAILY;COUNT=7&details=`+encodeURIComponent(url),'_blank','noopener')});
  on('#ic',()=>{const[a,b]=when();dl('rihla-step.ics',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//ahmedchoices//rihla//AR','BEGIN:VEVENT','UID:step-'+Date.now()+'@ahmedchoices.com','DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d+/g,''),'DTSTART:'+a,'DTEND:'+b,'RRULE:FREQ=DAILY;COUNT=7','SUMMARY:رحلة ستيب: درس اليوم','URL:'+url,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:رحلة ستيب','TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n'),'text/calendar')})}
function dl(n,t,ty){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:ty+';charset=utf-8'}));a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}

/* ---------- اليوم ---------- */
function day(n){const st=steps(n),nx=st.find(x=>!sd(n,x.k));
  if(n===7&&S.test)return result();
  show(`<button class="b l" id="bk" style="align-self:flex-start">الرئيسية</button><div><p class="m">اليوم ${DN[n-1]}</p><h1>${n===7?'اختبار الأسبوع':DAYS[n-1].t}</h1></div><section class="card">${st.map((x,i)=>`<button class="day ${sd(n,x.k)?'ok':x===nx?'now':''}" data-k="${x.k}"><i>${i+1}</i><span><b>${mix(x.t)}</b><small>${x.d} · ${x.m} ${x.m>10?'دقيقة':'دقائق'}</small></span><em>${sd(n,x.k)?'تمّ':x===nx?'التالي':''}</em></button>`).join('')}</section>${nx?`<button class="b w" data-k="${nx.k}">${n===7?'ابدأ الاختبار':'ابدأ: '+mix(nx.t)}</button>`:`<section class="card" style="text-align:center"><h2>أحسنت! أنهيت اليوم ${DN[n-1]}</h2><p>${n<6?'موعدنا غداً، وستبدأ بمراجعة ما تعلمته اليوم.':'بقي اختبار الأسبوع، وفيه ترى تقدمك في كل مهارة.'}</p><button class="b w" id="bk2">ارجع إلى الرئيسية</button></section>`}`);
  on('#bk,#bk2',home);on('[data-k]',b=>go(n,b.dataset.k))}
function go(n,k){const d=DAYS[n-1],end=()=>{finish(n,k);day(n)};
  if(k==='rev')return review(n,end);
  if(k==='words')return cards(d.words,()=>quiz('اختبر كلماتك',wordQs(d.words,allWords),{n,sk:'words',end}));
  if(k==='base')return lesson(BASE[n],'تأسيس',n,'base',()=>quiz('تأسيس: '+BASE[n].t,BASE[n].qs,{n,sk:null,end}));
  if(k==='grammar')return lesson(d.lesson,'ستيب',n,'step',()=>quiz('ستيب: '+d.lesson.t,d.grammar,{n,sk:'grammar',end}));
  if(k==='skill')return skill(d.skill,n,end);
  if(k==='test')return test()}

function wordQs(ws,pool,rev){return shuf(ws).map((w,i)=>{const others=shuf(pool.filter(x=>x[0]!==w[0])).slice(0,3),r=rev&&i%2;
  return r?{q:w[1],ar:1,w:w[0],tr:'اختر الكلمة الإنجليزية',o:[[w[0],`كلمة ${w[0]} معناها «${w[1]}». مثال: ${w[2]}`],...others.map(x=>[x[0],`كلمة ${x[0]} معناها «${x[1]}».`])]}
  :{q:w[0],w:w[0],say:1,tr:'اختر المعنى الصحيح',arO:1,o:[[w[1],`كلمة ${w[0]} معناها «${w[1]}». مثال: ${w[2]}`],...others.map(x=>[x[1],`هذا معنى كلمة ${x[0]}.`])]}})}
function review(n,end){const pool=wordsBefore(n),ms=pool.filter(w=>S.miss[w[0]]).sort((a,b)=>S.miss[b[0]]-S.miss[a[0]]),rest=shuf(pool.filter(w=>!S.miss[w[0]]));
  quiz('مراجعة سريعة',wordQs([...ms,...rest].slice(0,n===6?16:6),allWords,1),{n,sk:'words',rev:1,end})}

function cards(ws,end){let i=0;(function r(){const w=ws[i];
  show(`<div class="bar"><i style="width:${i/ws.length*100}%"></i></div><p class="m">كلمة ${i+1} من ${ws.length}</p><section class="card"><div class="word">${w[0]}</div><div class="sr"><button class="b l" id="s">اسمع الكلمة</button>${turtle(w[0])}${acc(w[0])}</div><p class="mean">${w[1]}</p><div class="ex"><p class="en">${w[2]}</p><p class="m">${w[3]}</p></div><div class="sr"><button class="b l" id="s2">اسمع الجملة</button>${turtle(w[2])}</div></section><div class="row">${i?'<button class="b l" id="p">السابق</button>':''}<button class="b" id="n">${i===ws.length-1?'اختبر نفسك':'التالي'}</button></div>`);
  on('#s',()=>speak([['F',w[0]]],.8));on('#s2',()=>speak([['F',w[2]]],.8));on('#p',()=>{i--;r()});on('#n',()=>{if(++i>=ws.length)end();else r()})})()}

function vid(n,k){const u=(VIDEOS[n]||{})[k];return u&&/^https:\/\//.test(u)?`<a class="b y w" href="${esc(u)}" target="_blank" rel="noopener">شاهد الشرح</a>`:''}
function lesson(L,tag,n,k,end){show(`<span class="tag ${tag==='تأسيس'?'y':''}">${tag}</span><h1>${mix(L.t)}</h1>${vid(n,k)}<section class="card">${L.p.map(x=>`<p>${mix(x)}</p>`).join('')}</section><section class="card"><h2>أمثلة</h2>${L.e.map(x=>`<div class="ex"><p class="en">${esc(x[0])}</p><p class="m">${mix(x[1])}</p></div>`).join('')}</section><button class="b w" id="n">تدرّب الآن</button>`);on('#n',end)}
function skill(K,n,end){show(`<span class="tag">ستيب · ${SK[K.k]}</span><h1>${mix(K.t)}</h1><section class="card"><h2>نصيحة قبل البدء</h2><p class="tip">${mix(K.tip)}</p></section><button class="b w" id="n">ابدأ الأسئلة</button>`);on('#n',()=>quiz(K.t,K.qs,{n,sk:K.k,text:K.text,audio:K.audio,end}))}

/* ---------- الأسئلة ---------- */
const media=(o,open)=>(o.text?`<section class="card"><div class="pass en">${esc(o.text)}</div></section>`:'')+(o.audio?`<section class="card"><h2>استمع ثم أجب</h2><div class="row"><button class="b" data-a=".9">تشغيل</button><button class="b l" data-a=".6">🐢 ببطء</button><button class="b l" id="st">إيقاف</button></div><div class="sr"><p class="s" style="flex:1">لهجة النطق</p>${acc()}</div><p class="m s">الصوت من جهازك، فقد يختلف من جوال إلى آخر.</p>${open?`<details open><summary>نص المقطع</summary><div class="pass en">${o.audio.map(l=>esc(l[1])).join('\n')}</div></details>`:`<details><summary>لا يعمل الصوت؟ اقرأ النص</summary><div class="pass en">${o.audio.map(l=>esc(l[1])).join('\n')}</div></details>`}</section>`:'');
const bindMedia=o=>{if(!o.audio)return;on('[data-a]',b=>speak(o.audio,+b.dataset.a,ok=>{if(ok===false)toast('تعذّر الصوت. اقرأ النص بدلاً منه')}));on('#st',stop)};
const qHead=q=>`<p class="q ${q.ar?'':'en'}">${esc(q.q)}</p>${q.tr?`<p class="m s">${mix(q.tr)}</p>`:''}${q.say?`<div class="sr"><button class="b l" id="say">اسمع الكلمة</button>${turtle(q.q)}${acc(q.q)}</div>`:''}`;
/* الجملة الصحيحة كاملة بعد الحل: [قبل الكلمة، الكلمة، بعدها]، أو null إن لم يكن في السؤال جملة */
function whole(q){const c=q.o[0][0];if(/^Which sentence/.test(q.q))return['',c,''];if(q.w||!q.q.includes('___')||/^The word "/.test(q.q))return null;const p=q.q.replace(/^Choose the best word:\s*/,'').split('___');return[p[0],c,p.slice(1).join('')]}
function reader(q){const w=whole(q);if(!w)return'';const t=esc(w.join(''));
  return`<div class="read"><p class="en">${esc(w[0])}<b>${esc(w[1])}</b>${esc(w[2])}</p><div class="row"><button class="b" data-read="${t}" data-r=".85">اسمع الجملة</button>${turtle(w.join(''))}</div><div class="sr"><p class="s" style="flex:1">اقرأها بصوتك بعد السماع.</p>${acc(w.join(''))}</div></div>`}
app.addEventListener('click',e=>{const b=e.target.closest('[data-read]');if(b)speak([['F',b.dataset.read]],+b.dataset.r,ok=>{if(ok===false)toast('تعذّر الصوت في هذا المتصفح')})});
function explain(q,ch){const ok=ch===q.o[0],lab=o=>/[A-Za-z]/.test(o[0])||/^\d/.test(o[0])?`<bdi class="e" dir="ltr">${esc(o[0])}</bdi>`:esc(o[0]);
  return`<div class="why" role="status"><p><b class="${ok?'k':'n'}">${ok?'إجابة صحيحة':ch?'إجابة غير صحيحة':'لم تجب'}</b></p>${reader(q)}<p><b class="k">الصحيح: ${lab(q.o[0])}</b><br>${mix(q.o[0][1])}</p>${q.o.slice(1).map(o=>`<p><b>${o===ch?'اختيارك: ':''}${lab(o)}</b><br>${mix(o[1])}</p>`).join('')}</div>`}
function quiz(title,qs,o){let L=qs.map(q=>({q,first:1})),i=0,right=0;
  (function r(){if(i>=L.length)return fin();const it=L[i],q=it.q,op=shuf(q.o);let ch=null;
    show(`<div class="bar"><i style="width:${i/L.length*100}%"></i></div><p class="m">${mix(title)} · ${it.first?`سؤال ${i+1} من ${qs.length}`:'محاولة ثانية'}</p>${media(o)}<section class="card">${qHead(q)}<div class="opts">${op.map((x,k)=>`<button class="opt ${q.arO?'':'en'}" data-o="${k}">${esc(x[0])}</button>`).join('')}</div><div id="fb"></div></section>`);
    bindMedia(o);on('#say',()=>speak([['F',q.q]],.8));
    on('[data-o]',b=>{if(ch)return;ch=op[+b.dataset.o];const ok=ch===q.o[0];
      app.querySelectorAll('[data-o]').forEach((x,k)=>{x.disabled=true;if(op[k]===q.o[0])x.classList.add('r');else if(op[k]===ch)x.classList.add('x')});
      if(it.first){if(ok)right++;if(o.sk&&!sd(o.n,o.rev?'rev':o.sk==='words'?'words':o.sk==='grammar'?'grammar':'skill'))add(o.sk,ok);if(!ok)L.push({q,first:0})}
      if(q.w){if(!ok)S.miss[q.w]=(S.miss[q.w]||0)+1;else if(o.rev&&it.first&&S.miss[q.w])S.miss[q.w]--}
      save();const f=document.getElementById('fb');f.innerHTML=explain(q,ch)+`<button class="b w nx" id="nx">${i===L.length-1?'أنهِ':'التالي'}</button>`;on('#nx',()=>{i++;r()});f.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})})
  })();
  function fin(){const all=right===qs.length;show(`<section class="card" style="text-align:center"><h1>${all?'ممتاز!':'أحسنت، أكملت'}</h1><p style="font-size:1.3rem">أجبت من أول مرة عن <b>${right}</b> من <b>${qs.length}</b></p><p class="m">${all?'واصل على هذا المستوى.':'ما أخطأت فيه أعدناه عليك في نهاية التدريب.'}</p><button class="b w" id="n">تابع</button></section>`);on('#n',o.end)}
}

/* ---------- اختبار الأسبوع ---------- */
function test(){
  const ms=allWords.filter(w=>S.miss[w[0]]),ws=[...shuf(ms),...shuf(allWords.filter(w=>!S.miss[w[0]]))].slice(0,10);
  const Q=[...wordQs(ws,allWords,1).map(q=>({q,k:'words',o:{}})),...shuf(TEST.grammar).map(q=>({q,k:'grammar',o:{}})),...TEST.reading.qs.map(q=>({q,k:'reading',o:TEST.reading})),...TEST.listening.qs.map(q=>({q,k:'listening',o:TEST.listening})),...TEST.writing.map(q=>({q,k:'writing',o:{}}))].map(x=>({...x,op:shuf(x.q.o),ch:null}));
  let i=0;(function r(){const x=Q[i],q=x.q;
    show(`<div class="bar"><i style="width:${(i+1)/Q.length*100}%"></i></div><p class="m">${SK[x.k]} · سؤال ${i+1} من ${Q.length}</p>${media(x.o)}<section class="card">${qHead(q).replace(/<div class="sr">.*/,'')}<div class="opts">${x.op.map((z,k)=>`<button class="opt ${q.arO?'':'en'} ${z===x.ch?'p':''}" data-o="${k}" aria-pressed="${z===x.ch}">${esc(z[0])}</button>`).join('')}</div></section><div class="row">${i?'<button class="b l" id="p">السابق</button>':''}<button class="b" id="n" ${x.ch?'':'disabled'}>${i===Q.length-1?'أنهِ الاختبار':'التالي'}</button></div>`);
    bindMedia(x.o);on('[data-o]',b=>{x.ch=x.op[+b.dataset.o];app.querySelectorAll('[data-o]').forEach(z=>{z.classList.toggle('p',z===b);z.setAttribute('aria-pressed',z===b)});document.getElementById('n').disabled=false});
    on('#p',()=>{i--;r()});on('#n',()=>{if(++i>=Q.length){const by={};Q.forEach(x=>{const s=by[x.k]=by[x.k]||[0,0];s[1]++;if(x.ch===x.q.o[0])s[0]++;else if(x.q.w)S.miss[x.q.w]=(S.miss[x.q.w]||0)+1});
      S.test={by,score:Q.filter(x=>x.ch===x.q.o[0]).length,total:Q.length,wrong:Q.filter(x=>x.ch!==x.q.o[0]).map(x=>({q:x.q,c:x.q.o.indexOf(x.ch)}))};finish(7,'test');result()}else r()})})()}
const LINK={words:['drill/','مفردات القراءة المتكررة'],grammar:['practice.html','تدريب القواعد حسب الموضوع'],reading:['drill/','قطع القراءة'],listening:['drill/','محادثات ومحاضرات قصيرة'],writing:['drill/','التحليل الكتابي']};
function result(){const T=S.test;if(!T)return home();const ks=Object.keys(SK).filter(k=>T.by[k]),wk=ks.slice().sort((a,b)=>T.by[a][0]/T.by[a][1]-T.by[b][0]/T.by[b][1])[0],full=T.score===T.total;
  const msg=encodeURIComponent(`السلام عليكم أستاذ أحمد، أكملت الأسبوع الأول من رحلة ستيب.\nنتيجتي: ${T.score} من ${T.total}\nأرغب في بقية الرحلة، أخبرني عند توفرها.`);
  show(`<section class="card hero">${HERO(1)}<div style="text-align:center"><h1>أكملت الأسبوع الأول</h1><p style="font-size:1.4rem">نتيجتك <b>${T.score}</b> من <b>${T.total}</b></p><p class="m s">هذه نتيجة تدريب على ما تعلمته هذا الأسبوع، وليست تقديراً لدرجتك في ستيب.</p></div></section>
  <section class="card"><h2>مهاراتك</h2>${ks.map(k=>`<div class="sk"><b class="s">${SK[k]}</b><div class="bar"><i style="width:${T.by[k][0]/T.by[k][1]*100}%"></i></div><span class="s"><bdi dir="ltr">${T.by[k][0]}/${T.by[k][1]}</bdi></span></div>`).join('')}<p class="tip">${full?'أجبت عن كل الأسئلة. حافظ على مستواك بالتدريب في منصة ستيب.':`ابدأ بتقوية <b>${SK[wk]}</b>، فهي الأقل في نتيجتك.`}</p><a class="b l" href="https://step.ahmedchoices.com/${LINK[wk][0]}">تدرّب في منصة ستيب: ${LINK[wk][1]}</a></section>
  <section class="card" style="background:var(--gold2)"><h2>هل تريد بقية الرحلة؟</h2><p>الأسابيع السبعة الباقية قيد الإعداد. أرسل لي رسالة لأخبرك عند توفرها، واكتب فيها ما أعجبك وما صعب عليك.</p><a class="b w" href="https://wa.me/${WA}?text=${msg}" target="_blank" rel="noopener">أخبرني عند توفر البقية</a></section>
  ${T.wrong.length?`<section class="card"><h2>راجع أخطاءك (${T.wrong.length})</h2>${T.wrong.map(x=>`<details><summary><bdi class="e" dir="auto">${esc(x.q.q)}</bdi></summary>${explain(x.q,x.c<0?null:x.q.o[x.c])}</details>`).join('')}</section>`:''}
  <div class="row"><button class="b l" id="h">الرئيسية</button><button class="b l" id="ag">أعد الاختبار</button></div>`);
  on('#h',home);on('#ag',test)}
window.addEventListener('pagehide',stop);
home();
})();
