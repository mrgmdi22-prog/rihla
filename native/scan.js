/* «صوّر من كتابك»: صورة صفحة ← كلماتها ← يختار المتعلّم ما لا يعرفه ← رحلته. القراءة داخل الجوال */
(()=>{
const N=window.NATIVE;if(!N)return;N.Scan=window.Capacitor.registerPlugin('RihlaScan');
const css=document.createElement('style');css.textContent=`.bw{display:flex;flex-wrap:wrap;gap:10px;direction:ltr}.bw button{min-height:50px;padding:6px 16px;border-radius:16px;background:var(--card);border:2px solid var(--line);font-weight:700;font-size:1.15rem}.bw [aria-pressed=true]{background:var(--g);border-color:var(--g);color:#fff}.pin{position:sticky;bottom:12px;box-shadow:0 10px 22px -10px rgba(37,128,79,.6)}.pin:disabled{opacity:1;background:#DCE7DA;color:var(--mut);box-shadow:none}.bh{display:flex;align-items:center;gap:12px;direction:ltr}.bh input{flex:1;font-weight:800;font-size:1.2rem}.bh .ib{flex:none}`;document.head.append(css);
I.cam=ic('<path d="M4 8h3.500L9.500 5h5L16.500 8H20a1.500 1.500 0 0 1 1.500 1.500v9A1.500 1.500 0 0 1 20 20H4a1.500 1.500 0 0 1-1.500-1.500v-9A1.500 1.500 0 0 1 4 8z"/><circle cx="12" cy="13.500" r="3.800"/>');
/* كلمات لا يحتاج أحد إلى تصويرها */
const BASIC=new Set('the and are was were been being for from with that this these those they them their theirs there then than you your yours she her hers his him its our ours who whom whose what when where which why how has have had does did doing done can could will would shall should may might must not nor but yet all any some each every both few more most other such only own same too very just also into onto over under out off about after again before because while until upon here now one two three four five six seven eight nine ten isn aren wasn weren don didn doesn won wouldn couldn shouldn hasn haven hadn unit lesson page exercise'.split(' '));
const mean=new Map();for(const[w,m]of[...SAMPLE,...PACK])mean.set(w.toLowerCase(),m);
/* أصل الكلمة المصرّفة، حين يكون أصلها في قائمتنا: cities ← city */
const FAKE=new Set('news fascinating shocking shocked staring delighted inspiring inspired spelling camping manners winding premises seating packaging shorts plains appealing detailed engaging noting during species united goods needs evening morning meeting building something anything nothing everything wedding ceiling string spring bring being thing king ring sing wing hundred indeed speed need feed seed breed bus gas plus less unless process address class glass pass across boss loss miss dress press guess cross mass princess business series lens physics means tired interested interesting bored boring confused confusing surprised surprising pleased pleasing worried excited exciting disappointed disappointing complicated according related living feeling housing marketing manufacturing training setting economics electronics securities customs united arms engaged addressed dressing crossing settled bearing caring touching moving outstanding understanding glasses clothes customs'.split(' '));
function root(w){if(mean.has(w)||FAKE.has(w)||w.length<4)return w;const c=[];let m;
  if(m=w.match(/^(.+)ies$/))c.push(m[1]+'y');if(m=w.match(/^(.+)ied$/))c.push(m[1]+'y');
  if(m=w.match(/^(.+(?:s|x|z|ch|sh|o))es$/))c.push(m[1]);if((m=w.match(/^(.+[^s])s$/)))c.push(m[1]);
  if(m=w.match(/^(.+?)(?:ed|ing)$/)){const b=m[1];if(/[aeiouy]/.test(b)){if(/([bdgklmnprt])\1$/.test(b))c.push(b.slice(0,-1));c.push(b,b+'e')}}
  return c.find(x=>x.length>2&&mean.has(x))||w}
/* النص ← كلمات بترتيب الصفحة. الاسم العلم يبقى بحرفه الكبير */
function pick(text){const t=String(text).replace(/[’‘`]/g,"'").replace(/([a-z])-\s*\n\s*([a-z])/g,'$1$2'),out=new Map(),mine=new Map(S.words.map(w=>[w.w.toLowerCase(),w]));let known=0;const low=new Set((t.match(/\b[a-z][a-z-]*/g)||[]));const k0=new Set();
  for(const m of t.matchAll(/[A-Za-z0-9]+(?:['-][A-Za-z0-9]+)*/g)){let r=m[0].replace(/'s$/i,'');if(/\d|'/.test(r)||!/[aeiouy]/i.test(r))continue;const lo=r.toLowerCase();if(lo.length<3||BASIC.has(lo))continue;
    const b=root(lo),cap=/^[A-Z][a-z]/.test(r)&&!mean.has(b)&&!low.has(lo)&&/(^|[^A-Za-z'-])[a-z'-]+,?["”]?\s+["“]?$/.test(t.slice(Math.max(0,m.index-40),m.index)),o=mine.get(b)||mine.get(lo);
    if(o&&o.s!=='new'){if(!k0.has(b)){k0.add(b);known++}continue}
    const e=out.get(b);if(e){if(cap)e.w=r;continue}out.set(b,{w:cap?r:b,m:o&&o.m||mean.get(b)||'',on:0,seen:lo!==b?lo:''})}
  return{list:[...out.values()],known}}
N.pick=pick;N.root=root;
let R=null;
const chosen=()=>R.list.filter(x=>x.on);
function grabS(){if(R&&R.step)chosen().forEach((x,i)=>{if($('sc-w'+i)){x.w=val('sc-w'+i);x.m=val('sc-m'+i)}})}
N.show=text=>{const r=pick(text);if(!r.list.length){toast(r.known?'كلمات هذه الصفحة كلها في رحلتك':'لم أجد كلمات إنجليزية. قرّب الكاميرا وأعد المحاولة');return 0}R={...r,step:0};if(dlg.open)dlg.close();SUB='scan';render();return r.list.length};
SHEETS.scan=()=>SH.busy?`<div class="c"><h2>أقرأ الصفحة…</h2><p class="m">لحظات قليلة</p></div>`:`<h2>صوّر من كتابك</h2><p>صوّر الصفحة، ثم اختر الكلمات التي لا تعرفها لتنتقل إلى رحلتك.</p><button class="b" ${A('shoot','camera')}>${I.cam}افتح الكاميرا</button><button class="b l" ${A('shoot','gallery')}>اختر صورة من جوالك</button><p class="m">اجعل الصفحة مستوية والإضاءة جيدة. النص المطبوع أوضح من خط اليد. وتُقرأ الصورة داخل جوالك، ولا تُرسل إلى أحد.</p>`;
SUBS.scan=()=>{if(!R){return subbar('صوّر من كتابك')+`<div class="pad"><button class="b" ${A('scan')}>${I.cam}صوّر صفحة</button></div>`}
  const n=chosen().length;
  if(!R.step)return subbar('كلمات الصفحة')+`<div class="pad"><p style="font-size:1.15rem">اضغط على الكلمات التي لا تعرفها.</p>${R.known?`<p class="m">أخفينا ${nW(R.known)} من الصفحة لأنك تتعلّمها أو أتقنتها.</p>`:''}<div class="bw">${R.list.map((x,i)=>`<button lang="en" ${A('scw',i)} aria-pressed="${!!x.on}">${esc(x.w)}</button>`).join('')}</div><button class="b t" ${A('scan')}>${I.cam}صوّر صفحة أخرى</button><button class="b pin" ${A('scnext')} ${n?'':'disabled'}>${n?`التالي: ${nW(n)}`:'اختر كلمة واحدة على الأقل'}</button></div>`;
  return subbar('راجع كلماتك')+`<div class="pad"><p style="font-size:1.1rem">تأكد من الكتابة، واكتب المعنى الناقص بنفسك من كتابك أو قاموسك.</p>${chosen().map((x,i)=>`<div class="card"><div class="bh"><input id="sc-w${i}" dir="ltr" lang="en" autocapitalize="none" autocomplete="off" spellcheck="false" value="${esc(x.w)}" aria-label="الكلمة"><button class="ib g" ${A('scsay',i)} aria-label="اسمع">${I.snd}</button></div>${x.seen?`<p class="m">وردت في كتابك: <span class="en">${esc(x.seen)}</span></p>`:''}<input id="sc-m${i}" value="${esc(x.m)}" placeholder="اكتب المعنى بالعربية" aria-label="المعنى"></div>`).join('')}<button class="b pin" ${A('scsave')}>أضف إلى رحلتي</button></div>`};
Object.assign(ACT,{
 scan(){sheet('scan');return 1},
 async shoot(k){sheet('scan',{busy:1});try{const r=await N.Scan[k]();N.show(r.text)||(dlg.open&&sheet('scan'))}catch(e){const c=e&&e.message||'';if(dlg.open)sheet('scan');if(!/cancel/i.test(c))toast(/no app/.test(c)?'لم أجد تطبيقاً يفتح الصور في جوالك':'لم أستطع قراءة الصورة. جرّب صورة أوضح')}return 1},
 scw(i){R.list[i].on=!R.list[i].on},
 scnext(){R.step=1},
 scsay(i){const w=val('sc-w'+i).trim();if(w)say(w);return 1},
 scsave(){grabS();const l=chosen(),f=[],seen=new Set();if(l.some(x=>!/[A-Za-z]/.test(x.w))){toast('اكتب الكلمة بالإنجليزية');return 1}
  for(const x of l){const w=x.w.trim().replace(/\s+/g,' '),k=w.toLowerCase();if(seen.has(k))continue;seen.add(k);let o=S.words.find(z=>z.w.toLowerCase()===k);if(!o){o=mkWord(S,w,'');S.words.push(o)}if(x.m.trim())o.m=x.m.trim();o.bk=1;if(o.s==='new')f.push(o)}
  /* كلمات الكتاب تسبق بقية الكلمات المنتظرة، فتظهر في الدرس القادم لا في آخر القائمة */
  const F=new Set(f),old=S.words.filter(w=>w.s==='new'&&w.bk&&!F.has(w)),O=new Set(old);S.words=[...S.words.filter(w=>w.s!=='new'),...old,...f,...S.words.filter(w=>w.s==='new'&&!F.has(w)&&!O.has(w))];
  save();R=null;SUB=null;TAB='words';FK='book';FILTER='';toast(`أضيفت ${nW(seen.size)}. تبدأ بها في درسك القادم`)},
 book(){FK=FK==='book'?'all':'book'}});
const back0=window.goBack;window.goBack=function(){if(!dlg.open&&!OB&&!Q&&SUB==='scan'&&R){if(R.step){grabS();R.step=0;ANIM='back';render();return 1}R=null}return back0.apply(this,arguments)};
/* صفحة كلماتي: زر التصوير وقائمة «كلمات كتابي» */
const list0=window.wlist;window.wlist=function(){if(FK!=='book')return list0();const a=S.words;S.words=a.filter(w=>w.bk);FK='all';try{return list0()}finally{S.words=a;FK='book'}};
const words0=window.vWords;window.vWords=function(){const n=S.words.filter(w=>w.bk).length,h='<div class="pad" style="padding-top:4px">';
  return words0().replace(h,()=>h+row('y',I.cam,'صوّر من كتابك','التقط صفحة واختر كلماتك منها',A('scan'))+(n?row(FK==='book'?'done':'g',FK==='book'?I.ok:I.words,'كلمات كتابي',FK==='book'?`${nW(n)} · اضغط لعرض كل الكلمات`:nW(n),A('book')+` aria-pressed="${FK==='book'}"`):''))};
const add0=SHEETS.add;SHEETS.add=()=>add0()+`<button class="b l" ${A('scan')}>${I.cam}أو صوّر من كتابك</button>`;
render();
})();
