/* شريط اختيارات أحمد الموحّد وتذييله: نسخة واحدة تُنسخ كما هي في step و rihla */
(function(){
  if(window.__ahs||window.top!==window)return; window.__ahs=1;
  var H=location.hostname;
  var GROUPS=[
    {t:'',items:[{h:'ahmedchoices.com',u:'https://ahmedchoices.com/',n:'الصفحة الرئيسية',d:'الباحة: جولات ونجوم',c:'#1F7A74',w:'#EAF4F2'}]},
    {t:'التعليم',items:[
      {h:'step.ahmedchoices.com',u:'https://step.ahmedchoices.com/',n:'منصة ستيب',d:'اختبار وتدريب',c:'#3A6E96',w:'#E8F0F7'},
      {h:'rihla.ahmedchoices.com',u:'https://rihla.ahmedchoices.com/',n:'رحلة التعلّم الذاتي',d:'خطتك خطوة بخطوة',c:'#4E7D5B',w:'#EAF2E8'},
      {h:'arabic.ahmedchoices.com',u:'https://arabic.ahmedchoices.com/',n:'مرافئ العربية',d:'العربية لغير الناطقين بها',c:'#A65A3A',w:'#F6EBE2'},
      {h:'#vark',u:'https://ahmedchoices.com/vark.html',n:'اختبار فارك',d:'اكتشف أسلوبك في التعلم',c:'#1F7A74',w:'#EAF4F2'}]},
    {t:'الكتابة',items:[{h:'#agora',u:'https://ahmedchoices.com/agora/',n:'مجلة أغورا',d:'مقالاتي وأقلام القرّاء',c:'#7E8B6A',w:'#F0F2EA'}]}
  ];
  var cur=null;GROUPS.forEach(function(g){g.items.forEach(function(s){if(s.h===H)cur=s})});
  if(!cur)cur={n:document.title.split('·')[0].trim(),c:'#1F7A74',w:'#EAF4F2'};

  if(!document.getElementById('ahs-font')){var l=document.createElement('link');l.id='ahs-font';l.rel='stylesheet';
    l.href='https://fonts.googleapis.com/css2?family=El+Messiri:wght@600;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap';document.head.appendChild(l)}
  var F="'IBM Plex Sans Arabic',Tahoma,sans-serif",D="'El Messiri','IBM Plex Sans Arabic',sans-serif";
  var css=
  '.ahs,.ahf{font-family:'+F+';direction:rtl;color:#24343A;line-height:1.6;font-size:17px;-webkit-font-smoothing:antialiased}'+
  '.ahs *,.ahf *{box-sizing:border-box}'+
  '.ahs{position:sticky;top:0;z-index:9999;background:rgba(251,248,241,.92);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:1px solid #ECEAE3}'+
  '.ahs-in{max-width:1080px;margin:0 auto;padding:0 18px;min-height:62px;display:flex;align-items:center;gap:14px}'+
  '.ahs-b{display:flex;align-items:center;gap:10px;font-family:'+D+';font-weight:700;font-size:19px;color:#24343A;text-decoration:none;white-space:nowrap}'+
  '.ahs-b i{width:30px;height:30px;flex:none;background:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 40 40\'%3E%3Cpath d=\'M6 38V18a14 14 0 0 1 28 0v20z\' fill=\'%23E1F1EE\' stroke=\'%2323827C\' stroke-width=\'2.4\'/%3E%3Ccircle cx=\'20\' cy=\'17\' r=\'5.5\' fill=\'%23E2B443\'/%3E%3Cpath d=\'M6 31c5-4 9-4 14-1s9 3 14-1v9H6z\' fill=\'%2323827C\' opacity=\'.85\'/%3E%3C/svg%3E") center/contain no-repeat}'+
  '.ahs-sep{width:1px;height:24px;background:#ECEAE3}'+
  '.ahs-cur{display:flex;align-items:center;gap:8px;font-weight:600;white-space:nowrap;text-decoration:none}'+
  '.ahs-cur i{width:10px;height:10px;border-radius:50%}'+
  '.ahs-end{margin-inline-start:auto;position:relative}'+
  '.ahs-btn{display:flex;align-items:center;gap:8px;font:600 15px '+F+';color:#24343A;background:#fff;border:1.5px solid #ECEAE3;border-radius:999px;padding:7px 16px;cursor:pointer;white-space:nowrap}'+
  '.ahs-btn:hover{border-color:#C9D2CF}.ahs-btn svg{width:16px;height:16px}'+
  '.ahs-m{position:absolute;top:calc(100% + 10px);inset-inline-end:0;width:300px;max-width:calc(100vw - 28px);background:#fff;border:1px solid #ECEAE3;border-radius:22px;padding:10px;box-shadow:0 18px 40px rgba(36,52,58,.12);display:none}'+
  '.ahs-m.o{display:block}'+
  '.ahs-m small{display:block;color:#5A6B70;font-weight:600;font-size:13px;padding:6px 12px 2px}'+
  '.ahs-m a{display:flex;align-items:center;gap:12px;padding:9px 12px;border-radius:14px;color:#24343A;text-decoration:none}'+
  '.ahs-m a:hover{background:#FBFAF6}'+
  '.ahs-m a .d{width:34px;height:34px;border-radius:11px;display:grid;place-items:center;flex:none}'+
  '.ahs-m a .d i{width:12px;height:12px;border-radius:50%}'+
  '.ahs-m a b{display:block;font-weight:600;font-size:16px;line-height:1.4}'+
  '.ahs-m a em{display:block;font-style:normal;color:#5A6B70;font-size:13px;line-height:1.4}'+
  '@media (max-width:560px){.ahs-sep,.ahs-cur{display:none}}'+
  '.ahf{background:#F4EEE1;margin-top:48px;text-align:start;position:relative;padding-top:20px}.ahf::before{content:"";position:absolute;inset:0 0 auto;height:20px;background:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'56\' height=\'24\' viewBox=\'0 0 56 24\'%3E%3Crect width=\'56\' height=\'24\' fill=\'%23E1F1EE\'/%3E%3Cpath d=\'M14 4L22 12L14 20L6 12Z\' fill=\'none\' stroke=\'%2323827C\' stroke-width=\'2\'/%3E%3Ccircle cx=\'14\' cy=\'12\' r=\'2.2\' fill=\'%23E2B443\'/%3E%3Cellipse cx=\'37\' cy=\'7\' rx=\'2.3\' ry=\'4.8\' transform=\'rotate(-40 37 7)\' fill=\'%23E2B443\'/%3E%3Cellipse cx=\'46\' cy=\'7\' rx=\'2.3\' ry=\'4.8\' transform=\'rotate(40 46 7)\' fill=\'%23E2B443\'/%3E%3Cellipse cx=\'37\' cy=\'17\' rx=\'2.3\' ry=\'4.8\' transform=\'rotate(40 37 17)\' fill=\'%23E2B443\'/%3E%3Cellipse cx=\'46\' cy=\'17\' rx=\'2.3\' ry=\'4.8\' transform=\'rotate(-40 46 17)\' fill=\'%23E2B443\'/%3E%3C/svg%3E") repeat-x center/auto 20px;border-block:1.5px solid #B9DED8}'+
  '.ahf-in{max-width:1080px;margin:0 auto;padding:26px 18px 30px;display:grid;gap:18px;grid-template-columns:1fr}'+
  '@media (min-width:760px){.ahf-in{grid-template-columns:1.3fr 1fr 1fr;align-items:start}}'+
  '.ahf b.n{font-family:'+D+';font-size:18px}'+
  '.ahf p{color:#5A6B70;font-size:15px;margin:4px 0 0}'+
  '.ahf h4{font-family:'+D+';font-size:16px;margin:0 0 4px}'+
  '.ahf nav a{display:block;color:#5A6B70;padding:3px 0;font-weight:500;text-decoration:none;font-size:15px}'+
  '.ahf nav a:hover{color:#23827C}'+
  '.ahf .wa{display:inline-flex;align-items:center;gap:8px;margin-top:12px;background:#1E9E55;color:#fff;font-weight:600;padding:9px 18px;border-radius:14px;text-decoration:none;font-size:15px}'+
  '.ahf .wa svg{width:18px;height:18px;fill:#fff}'+
  '.ahf .visits{display:inline-block;background:#fff;border:1px solid #ECEAE3;border-radius:30px;padding:2px 14px;margin:0 0 10px;font-size:14px;color:#5A6B70}'+
  '.ahf .visits b{color:'+cur.c+'}';
  var grid='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>';
  function build(){
    if(!document.getElementById('ahs-css')){var st=document.createElement('style');st.id='ahs-css';st.textContent=css;document.head.appendChild(st)}
    var old=document.querySelector('.ahs');if(old)old.remove();
    var m=GROUPS.map(function(g){return (g.t?'<small>'+g.t+'</small>':'')+g.items.map(function(s){
      var on=s===cur;return '<a href="'+s.u+'"'+(on?' aria-current="page" style="background:'+s.w+'"':'')+'><span class="d" style="background:'+s.w+'"><i style="background:'+s.c+'"></i></span><span><b>'+s.n+'</b><em>'+s.d+'</em></span></a>'}).join('')}).join('');
    var bar=document.createElement('header');bar.className='ahs';
    bar.innerHTML='<div class="ahs-in"><a class="ahs-b" href="https://ahmedchoices.com/"><i aria-hidden="true"></i>اختيارات أحمد</a>'+
      '<span class="ahs-sep" aria-hidden="true"></span><a class="ahs-cur" href="/" style="color:'+cur.c+'"><i style="background:'+cur.c+'"></i>'+cur.n+'</a>'+
      '<div class="ahs-end"><button type="button" class="ahs-btn" aria-expanded="false">'+grid+'مواقعي</button><nav class="ahs-m" aria-label="مواقعي">'+m+'</nav></div></div>';
    document.body.insertBefore(bar,document.body.firstChild);
    var b=bar.querySelector('.ahs-btn'),mm=bar.querySelector('.ahs-m');
    b.onclick=function(e){e.stopPropagation();var o=mm.classList.toggle('o');b.setAttribute('aria-expanded',o)};
    document.addEventListener('click',function(e){if(!e.target.closest('.ahs-end')){mm.classList.remove('o');b.setAttribute('aria-expanded','false')}});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')mm.classList.remove('o')});
    if(!document.querySelector('footer.ahf')){
      var f=document.createElement('footer');f.className='ahf';
      f.innerHTML='<div class="ahf-in"><div><b class="n">أحمد بن سالم</b><p>معلّم ومرشد سياحي وراصد للأفلاك من الباحة.</p>'+
        '<a class="wa" href="https://wa.me/966504611134" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/></svg>راسلني عبر واتساب</a></div>'+
        '<nav><h4>مواقعي</h4><a href="https://ahmedchoices.com/">الرئيسية</a><a href="https://step.ahmedchoices.com/">منصة ستيب</a><a href="https://rihla.ahmedchoices.com/">رحلة التعلّم الذاتي</a><a href="https://arabic.ahmedchoices.com/">مرافئ العربية</a></nav>'+
        '<nav><h4>روابط</h4><a href="https://ahmedchoices.com/vark.html">اختبار فارك</a><a href="https://ahmedchoices.com/agora/">مجلة أغورا</a><a href="https://x.com/gmdi22" target="_blank" rel="noopener">مقالاتي على X</a></nav></div>';
      (document.querySelector('.ahf-slot')||document.body).appendChild(f);
    }
  }
  if(document.body)build();else document.addEventListener('DOMContentLoaded',build);
})();
