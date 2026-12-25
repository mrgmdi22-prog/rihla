/* رحلة ستيب: محتوى الأسبوع الأول. أسئلة أصلية من إعداد أحمد بن سالم.
   في كل سؤال: الخيار الأول هو الصحيح دائماً، والصفحة تخلط الترتيب عند العرض. */
const PLAN=[
 {w:1,t:'الانطلاق',b:'بناء الجملة والفعل والصفة والاسم والسؤال',d:'الفعل المناسب للفاعل، والماضي والمضارع التام، والمقارنة، والوصل، والشرط'},
 {w:2,t:'الأزمنة',b:'الحاضر والماضي والمستقبل في الكلام اليومي',d:'الماضي التام والمستمر، وعلامات الزمن في السؤال'},
 {w:3,t:'القراءة',b:'قراءة الفقرة القصيرة وفهم ترتيبها',d:'الفكرة الرئيسة، والمبني للمجهول'},
 {w:4,t:'الاستماع',b:'الأرقام والأوقات والعبارات اليومية',d:'محادثات أطول، والأفعال المساعدة مثل can و must'},
 {w:5,t:'المفردات',b:'عائلات الكلمات، وما نزيده في أول الكلمة وآخرها',d:'التخمين من السياق، وصيغة to وصيغة ing'},
 {w:6,t:'الكتابة',b:'من الجملة إلى الفقرة، وعلامات الترقيم',d:'اكتشاف الخطأ، وترتيب الجملة، وأدوات الربط'},
 {w:7,t:'الاستنتاج',b:'حروف الجر والعبارات الشائعة',d:'قطع أطول، والكلام المنقول'},
 {w:8,t:'الاختبار التجريبي',b:'مراجعة شاملة للأساس',d:'اختباران كاملان بمؤقت، ومراجعة أخيرة لما يصعب عليك'}];

/* رابط فيديو شرح لكل يوم: ضع رابط يوتيوب بين العلامتين فيظهر زر «شاهد الشرح» تلقائياً.
   base للتأسيس، step لدرس ستيب */
const VIDEOS={
 1:{base:'',step:''},
 2:{base:'',step:''},
 3:{base:'',step:''},
 4:{base:'',step:''},
 5:{base:'',step:''}};

/* دروس التأسيس: كل درس يمهّد لدرس ستيب في اليوم نفسه */
const BASE={
1:{t:'الجملة البسيطة',
 p:['الجملة الإنجليزية تبدأ عادة بالفاعل، ثم الفعل، ثم بقية الكلام. ولا بد فيها من فعل.',
    'في العربية نقول «أحمد معلّم» بلا فعل. أما الإنجليزية فتحتاج إلى فعل: Ahmed is a teacher.',
    'الفعل be معناه «يكون»، وله ثلاث صور في الحاضر: am مع I، و is مع he و she و it، و are مع we و you و they.'],
 e:[['I am a student.','أنا طالب.'],['The sky is clear.','السماء صافية.'],['They play football.','هم يلعبون كرة القدم.']],
 qs:[
 {q:'She ___ a doctor.',tr:'هي طبيبة.',o:[['is','الضمير she يأخذ is.'],['are','الفعل are مع we و you و they.'],['am','الفعل am مع I فقط.']]},
 {q:'We ___ ready.',tr:'نحن مستعدون.',o:[['are','الضمير we يأخذ are.'],['is','الفعل is مع المفرد he و she و it.'],['am','الفعل am مع I فقط.']]},
 {q:'Which sentence is correct?',tr:'أي الجمل صحيحة؟',o:[['My father works in a bank.','فاعل ثم فعل ثم بقية الكلام.'],['Works my father in a bank.','بدأت بالفعل، والإنجليزية تبدأ بالفاعل.'],['My father in a bank works.','الفعل يأتي بعد الفاعل مباشرة، وليس في آخر الجملة.']]},
 {q:'The books ___ on the table.',tr:'الكتب على الطاولة.',o:[['are','الكتب جمع، والجمع يأخذ are.'],['is','الفعل is للمفرد، مثل the book.'],['on','الكلمة on حرف جر، والجملة تحتاج إلى فعل.']]}]},
2:{t:'تصريفات الفعل الثلاثة',
 p:['لكل فعل ثلاثة أشكال: أصل الفعل، ثم الماضي (التصريف الثاني)، ثم التصريف الثالث. وأصل الفعل هو الفعل بلا أي زيادة، مثل play.',
    'الأفعال المنتظمة سهلة: نضيف ed في الشكلين، مثل play ثم played ثم played.',
    'بعض الأفعال شاذة، أي لا تتبع هذه القاعدة، فنحفظها: go ثم went ثم gone، و see ثم saw ثم seen، و write ثم wrote ثم written.',
    'الماضي يأتي وحده، والتصريف الثالث يأتي بعد have أو has.'],
 e:[['We went to Abha last year.','ذهبنا إلى أبها العام الماضي. (التصريف الثاني وحده)'],['She has written a letter.','كتبت رسالة. (التصريف الثالث بعد has)']],
 qs:[
 {q:'Yesterday I ___ my friend.',tr:'أمس رأيت صديقي.',o:[['saw','ماضي see هو saw، ويأتي وحده.'],['seen','التصريف الثالث يحتاج إلى have أو has قبله.'],['see','هذا أصل الفعل، والجملة عن أمس.']]},
 {q:'He ___ football after school yesterday.',tr:'لعب كرة القدم بعد المدرسة أمس.',o:[['played','فعل منتظم، فنضيف ed في الماضي.'],['plays','هذا مضارع، والجملة عن أمس.'],['playing','صيغة ing وحدها لا تكفي، فهي تحتاج قبلها إلى فعل مثل is أو are.']]},
 {q:'What is the past of "go"?',tr:'ما ماضي go؟',o:[['went','الفعل go شاذ، وماضيه went.'],['goed','لا نضيف ed إلى go لأنه شاذ.'],['gone','هذا التصريف الثالث، ويأتي بعد have أو has.']]},
 {q:'They have ___ the letter.',tr:'لقد كتبوا الرسالة.',o:[['written','بعد have نستخدم التصريف الثالث.'],['wrote','هذا التصريف الثاني، ويأتي وحده.'],['write','هذا أصل الفعل، ولا يأتي بعد have هنا.']]}]},
3:{t:'الصفة ومكانها',
 p:['الصفة تصف الاسم. في العربية تأتي بعده «بيت كبير»، وفي الإنجليزية تأتي قبله: a big house.',
    'وتأتي الصفة أيضاً بعد الفعل be: The house is big.',
    'الصفة لا تُجمع أبداً: نقول big houses ولا نقول bigs houses.'],
 e:[['He has a new car.','لديه سيارة جديدة.'],['The questions are easy.','الأسئلة سهلة.']],
 qs:[
 {q:'Choose the correct phrase.',tr:'اختر العبارة الصحيحة: يوم حار.',o:[['a hot day','الصفة hot جاءت قبل الاسم day.'],['a day hot','هذا ترتيب عربي. في الإنجليزية تأتي الصفة قبل الاسم.'],['hot a day','كلمة a تأتي أولاً، ثم الصفة، ثم الاسم.']]},
 {q:'She has three ___ sisters.',tr:'لديها ثلاث أخوات صغيرات.',o:[['young','الصفة لا تُجمع حتى لو كان الاسم جمعاً.'],['youngs','لا نضيف s إلى الصفة.'],['youngest','صيغة est للتفضيل وتأتي مع the.']]},
 {q:'The opposite of "difficult" is ___.',tr:'ما عكس difficult؟',o:[['easy','معنى difficult صعب، وعكسها easy سهل.'],['long','معناها طويل، وليست عكس صعب.'],['hard','معناها صعب أيضاً، فهي مثل difficult وليست عكسها.']]},
 {q:'The food is ___.',tr:'الطعام لذيذ.',o:[['delicious','بعد is جاءت صفة تصف الطعام.'],['deliciously','هذه الكلمة تصف الفعل، ونحن نريد كلمة تصف الطعام.'],['a delicious','لا نضع a قبل صفة ليس بعدها اسم.']]}]},
4:{t:'الاسم وأدواته',
 p:['الاسم المفرد الذي نستطيع عدّه نضع قبله a، مثل a book. وإذا بدأ بصوت متحرك (a, e, i, o, u) نضع قبله an، مثل an apple.',
    'نستخدم the عندما يعرف السامع أي شيء نقصد: Close the door.',
    'الجمع غالباً بإضافة s: books. وهناك جموع شاذة: man ثم men، و child ثم children، و person ثم people.',
    'وهناك أسماء لا نعدّها، فلا نضع قبلها a ولا نضيف إليها s: water و information و advice.'],
 e:[['I saw a camel. The camel was white.','ذكرناه أول مرة مع a، ثم صار معروفاً فاستخدمنا the.'],['Two children are here.','طفلان هنا. (جمع شاذ)']],
 qs:[
 {q:'He is ___ engineer.',tr:'هو مهندس.',o:[['an','كلمة engineer تبدأ بصوت متحرك، فنستخدم an.'],['a','نستخدم a قبل الصوت الساكن، مثل a doctor.'],['two','الفاعل شخص واحد، والاسم مفرد.']]},
 {q:'There are five ___ in the room.',tr:'في الغرفة خمسة رجال.',o:[['men','جمع man شاذ، وهو men.'],['mans','لا نضيف s إلى man لأن جمعها شاذ.'],['man','هذا مفرد، والعدد خمسة.']]},
 {q:'I need some ___.',tr:'أحتاج إلى بعض المعلومات.',o:[['information','هذا اسم لا نعدّه، فيبقى كما هو.'],['informations','كلمة information لا تُجمع.'],['an information','لا نضع an قبل اسم لا نعدّه، ولا بعد some.']]},
 {q:'I bought a shirt. ___ shirt is blue.',tr:'اشتريت قميصاً. القميص أزرق.',o:[['The','القميص صار معروفاً لأننا ذكرناه في الجملة الأولى.'],['A','نستخدم a عند أول ذكر، وقد سبق ذكره.'],['An','كلمة shirt لا تبدأ بصوت متحرك، وقد سبق ذكر القميص.']]}]},
5:{t:'السؤال والنفي',
 p:['مع am و is و are نبدأ السؤال بالفعل: Are you ready? وللنفي نضيف not: I am not ready.',
    'مع الأفعال الأخرى نستخدم do أو does في الحاضر، و did في الماضي.',
    'أهم قاعدة: بعد do و does و did يعود الفعل إلى أصله، بلا s وبلا ed.',
    'كلمات السؤال تأتي في البداية: What و Where و When و Why و How.'],
 e:[['Does he work here?','هل يعمل هنا؟ (عاد الفعل إلى أصله work)'],['They did not go.','لم يذهبوا. (عاد الفعل إلى أصله go)']],
 qs:[
 {q:'___ she speak English?',tr:'هل تتحدث الإنجليزية؟',o:[['Does','مع she في الحاضر نستخدم Does.'],['Do','نستخدم Do مع I و you و we و they.'],['Is','لا نبدأ بـ Is إذا كان في الجملة فعل مثل speak.']]},
 {q:'I did not ___ the bus.',tr:'لم أرَ الحافلة.',o:[['see','بعد did not يعود الفعل إلى أصله.'],['saw','الماضي ظهر في did، فلا نكرره في الفعل.'],['seen','التصريف الثالث يأتي بعد have أو has.']]},
 {q:'Where ___ you live?',tr:'أين تسكن؟',o:[['do','الضمير you يأخذ do مع الفعل live.'],['are','لا نستخدم are إذا كان في الجملة فعل مثل live.'],['does','نستخدم does مع he و she و it.']]},
 {q:'He ___ not like coffee.',tr:'لا يحب القهوة.',o:[['does','مع he في الحاضر ننفي بـ does not ثم أصل الفعل.'],['do','نستخدم do مع I و you و we و they.'],['is','لا نستخدم is قبل فعل مثل like.']]}]}
};

const DAYS=[
{n:1,t:'البحث والاكتشاف',
 words:[
 ['research','بحث علمي','The research took three years.','استغرق البحث ثلاث سنوات.'],
 ['evidence','دليل','There is strong evidence for this idea.','يوجد دليل قوي على هذه الفكرة.'],
 ['discover','يكتشف','Scientists discover new insects every year.','يكتشف العلماء حشرات جديدة كل عام.'],
 ['increase','يزداد','Prices increase in summer.','تزداد الأسعار في الصيف.'],
 ['cause','يسبّب','Strong winds cause damage.','تسبّب الرياح القوية أضراراً.'],
 ['result','نتيجة','The result of the test was clear.','كانت نتيجة الاختبار واضحة.'],
 ['develop','يطوّر','Engineers develop faster machines.','يطوّر المهندسون آلات أسرع.'],
 ['method','طريقة','This method saves time.','هذه الطريقة توفّر الوقت.']],
 lesson:{t:'الفعل المناسب للفاعل',
  p:['في المضارع البسيط: إذا كان الفاعل مفرداً (he, she, it) نضيف s إلى آخر الفعل، وإذا كان جمعاً نكتب الفعل بلا s.',
     'انتبه: قد تأتي بين الفاعل والفعل كلمات كثيرة. تخيّل أنها غير موجودة، ثم اختر الفعل المناسب للفاعل الحقيقي.',
     'مع الكلمات each و every و everyone نستخدم فعل المفرد.'],
  e:[['The box of books is heavy.','الفاعل هو box وليس books، لذلك جاء الفعل is.'],['Every student has a card.','كلمة every تجعل الفاعل مفرداً، لذلك جاء has.']]},
 grammar:[
 {q:'The results of the study ___ very clear.',tr:'نتائج الدراسة واضحة جداً.',o:[
  ['are','الفاعل الحقيقي هو results وهو جمع، والجمع يأخذ are.'],
  ['is','الفعل is للمفرد. ربما خدعتك كلمة study القريبة منه، لكنها ليست الفاعل.'],
  ['was','الفعل was للمفرد في الماضي، والفاعل results جمع.'],
  ['has','الفعل has للمفرد ومعناه «لديه»، والجملة تحتاج إلى فعل يصف النتائج.']]},
 {q:'Every scientist in the group ___ a different method.',tr:'كل عالِم في المجموعة يستخدم طريقة مختلفة.',o:[
  ['uses','كلمة every تجعل الفاعل مفرداً، فيأخذ الفعل s.'],
  ['use','صيغة use للجمع، وكلمة every تجعل scientist مفرداً.'],
  ['are using','الفعل are للجمع، والفاعل هنا مفرد.'],
  ['using','صيغة ing وحدها لا تكفي، فهي تحتاج إلى is قبلها.']]},
 {q:'My brother and my cousin ___ in the same laboratory.',tr:'أخي وابن عمي يعملان في المختبر نفسه.',o:[
  ['work','اسمان بينهما and، فهما جمع، والجمع يأخذ الفعل بلا s.'],
  ['works','صيغة works للمفرد، والفاعل هنا شخصان.'],
  ['is working','الفعل is للمفرد، والفاعل هنا شخصان.'],
  ['has worked','الفعل has للمفرد، والصواب مع الجمع have.']]},
 {q:'The information in these books ___ useful.',tr:'المعلومات في هذه الكتب مفيدة.',o:[
  ['is','كلمة information لا تُجمع في الإنجليزية، فنستخدم معها فعل المفرد.'],
  ['are','الفعل are للجمع. كلمة books جمع لكنها ليست الفاعل، والفاعل information مفرد.'],
  ['were','الفعل were للجمع في الماضي، والفاعل هنا مفرد.'],
  ['have','الفعل have للجمع ومعناه «لديهم»، ولا يأتي قبل الصفة useful.']]}],
 skill:{k:'reading',t:'قراءة: الخفافيش والصوت',tip:'اقرأ السؤال أولاً، ثم اقرأ القطعة وأنت تعرف عمّ تبحث.',
  text:'For many years, people believed that bats were completely blind. Later research showed that this is not true. Bats can see, but most small species depend on sound when they hunt at night. They make very high sounds and listen to the echoes that return from objects around them. This method, called echolocation, helps them find insects in complete darkness.',
  qs:[
  {q:'What is the passage mainly about?',tr:'ما الموضوع الرئيس للقطعة؟',o:[
   ['How bats use sound to hunt','القطعة كلها تشرح كيف تصيد الخفافيش بالصوت، فهذا هو موضوعها.'],
   ['Why bats sleep during the day','لم تذكر القطعة نوم الخفافيش إطلاقاً.'],
   ['How to protect bats from hunters','الصيد في القطعة هو صيد الخفاش للحشرات، ولا ذكر فيها لحماية الخفافيش.'],
   ['Why insects come out at night','الحشرات ذُكرت بوصفها طعاماً للخفاش فقط، وليست موضوع القطعة.']]},
  {q:'According to the passage, what did later research show about bats?',tr:'ماذا أظهر البحث اللاحق عن الخفافيش؟',o:[
   ['They are able to see','جاء في القطعة: Bats can see، وعبارة are able to تساوي can.'],
   ['They are completely blind','هذا هو الاعتقاد القديم الذي قالت القطعة إنه غير صحيح.'],
   ['They cannot hear echoes','القطعة تقول العكس: تستمع الخفافيش إلى الصدى.'],
   ['They hunt only in daylight','القطعة تقول إنها تصيد ليلاً.']]},
  {q:'The word "echoes" in the passage is closest in meaning to ___.',tr:'ما أقرب معنى لكلمة echoes؟',o:[
   ['sounds that come back','بعدها مباشرة: that return from objects، أي أصوات ترتد وتعود.'],
   ['insects that fly','الحشرات هي ما يبحث عنه الخفاش، أما echoes فهي ما يستمع إليه.'],
   ['lights in the dark','الفعل قبلها listen to، والضوء يُرى ولا يُسمع.'],
   ['objects on the ground','الصدى يعود من الأشياء objects، وليس هو الأشياء نفسها.']]}]}},

{n:2,t:'البيئة من حولنا',
 words:[
 ['environment','بيئة','We must keep the environment clean.','يجب أن نحافظ على نظافة البيئة.'],
 ['species','نوع من الكائنات','This species lives only in the mountains.','يعيش هذا النوع في الجبال فقط.'],
 ['survive','يبقى حيّاً','Camels survive in very dry places.','تبقى الإبل حيّة في الأماكن شديدة الجفاف.'],
 ['climate','مناخ','The climate here is cool in summer.','المناخ هنا بارد صيفاً.'],
 ['protect','يحمي','Trees protect the soil from the wind.','تحمي الأشجار التربة من الريح.'],
 ['pollution','تلوّث','Air pollution is a serious problem.','تلوّث الهواء مشكلة خطيرة.'],
 ['rare','نادر','Snow is rare in this area.','الثلج نادر في هذه المنطقة.'],
 ['source','مصدر','The sun is a source of energy.','الشمس مصدر للطاقة.']],
 lesson:{t:'الماضي البسيط والمضارع التام',
  p:['نستخدم الماضي البسيط لشيء انتهى في وقت محدد. من علاماته: yesterday و last week و in 2010 و ago.',
     'نستخدم المضارع التام (have أو has ثم التصريف الثالث) لشيء بدأ في الماضي وما زال مستمراً، أو ما زلنا نرى أثره الآن. من علاماته: since و for و already و yet و ever.',
     'ابحث أولاً عن كلمة الوقت في السؤال، فهي تدلك على الجواب غالباً.'],
  e:[['They planted the trees in 2015.','وقت محدد انتهى: ماضٍ بسيط.'],['They have lived here since 2015.','بدأ في 2015 وما زال مستمراً: مضارع تام.']]},
 grammar:[
 {q:'The team ___ a rare plant last month.',tr:'اكتشف الفريق نبتة نادرة الشهر الماضي.',o:[
  ['discovered','عبارة last month تحدد وقتاً انتهى، فنستخدم الماضي البسيط.'],
  ['has discovered','المضارع التام لا يأتي مع وقت محدد انتهى مثل last month.'],
  ['discovers','هذا مضارع بسيط للعادات والحقائق، والجملة عن الشهر الماضي.'],
  ['have discovered','المضارع التام لا يأتي مع last month. ثم إن have للجمع، والفاعل team مفرد هنا.']]},
 {q:'We ___ in this village since 2012.',tr:'نعيش في هذه القرية منذ 2012.',o:[
  ['have lived','كلمة since تدل على حدث بدأ في الماضي وما زال مستمراً، فنستخدم المضارع التام.'],
  ['lived','الماضي البسيط يعني أن الأمر انتهى، وكلمة since تعني أنه مستمر.'],
  ['live','المضارع البسيط لا يعبّر عن مدة بدأت في الماضي مع since.'],
  ['has lived','نستخدم has مع he و she و it، والفاعل we يأخذ have.']]},
 {q:'Have you ever ___ a wild animal?',tr:'هل سبق أن رأيت حيواناً برياً؟',o:[
  ['seen','بعد have نحتاج إلى التصريف الثالث، وتصريف see الثالث هو seen.'],
  ['saw','هذا التصريف الثاني، ويُستخدم وحده في الماضي البسيط دون have.'],
  ['see','هذا أصل الفعل، ولا يأتي بعد have في المضارع التام.'],
  ['seeing','صيغة ing تأتي بعد have been، وليس بعد have وحدها.']]},
 {q:'The factory ___ ten years ago.',tr:'أُغلق المصنع قبل عشر سنوات.',o:[
  ['closed','كلمة ago تدل على وقت محدد انتهى، فنستخدم الماضي البسيط.'],
  ['has closed','المضارع التام لا يأتي مع ago.'],
  ['closes','المضارع البسيط لا يصف حدثاً وقع قبل عشر سنوات.'],
  ['is closing','المضارع المستمر لما يحدث الآن، والجملة عن الماضي.']]}],
 skill:{k:'listening',t:'استماع: مشروع عن البيئة',tip:'اقرأ الأسئلة قبل التشغيل. الإجابة كثيراً ما تأتي بكلمات مختلفة عن كلمات المحادثة.',
  audio:[['M','Hi Sara. Have you chosen a topic for your environment project?'],['F','Yes. At first I wanted to write about air pollution, but three students already chose it.'],['M','So what did you decide?'],['F','I am going to write about water. I will show how families can use less of it at home.'],['M','Good idea. When do you have to finish?'],['F','The teacher wanted it on Sunday, but now we have until Wednesday.'],['M','Great. The library has some new books about water. I can show you after lunch.'],['F','Thank you. That would really help.']],
  qs:[
  {q:'What is the woman going to write about?',tr:'عمّ ستكتب المرأة؟',o:[
   ['Saving water at home','قالت إنها ستبيّن كيف تستهلك الأسر ماءً أقل في البيت.'],
   ['Air pollution','كان هذا اختيارها الأول، ثم تركته. هذه حيلة شائعة: يُذكر الخيار ثم يُستبعد.'],
   ['New libraries','المكتبة ذُكرت مكاناً للكتب فقط، وليست موضوع المشروع.'],
   ['Family meals','ذُكرت كلمتا families و lunch، لكن لا حديث عن الوجبات في المشروع.']]},
  {q:'When must she finish the project?',tr:'متى يجب أن تنهي المشروع؟',o:[
   ['On Wednesday','قالت: now we have until Wednesday، وهو الموعد الجديد.'],
   ['On Sunday','كان هذا الموعد القديم قبل التغيير. انتبه لكلمة but، فما بعدها هو المهم.'],
   ['After lunch','هذا وقت ذهابهما إلى المكتبة.'],
   ['On Monday','لم يُذكر هذا اليوم في المحادثة.']]},
  {q:'What will the man probably do?',tr:'ماذا سيفعل الرجل على الأرجح؟',o:[
   ['Show her some books','قال إن في المكتبة كتباً جديدة، وعرض أن يريها إياها بعد الغداء.'],
   ['Write the project for her','عرض مساعدتها في إيجاد الكتب فقط، ولم يعرض كتابة المشروع.'],
   ['Speak to her teacher','لم يذكر أنه سيكلّم المعلم.'],
   ['Buy her a new book','الكتب في المكتبة، ولم يُذكر الشراء.']]}]}},

{n:3,t:'الصحة والعادات',
 words:[
 ['disease','مرض','Clean water stops this disease.','الماء النظيف يوقف هذا المرض.'],
 ['treatment','علاج','The treatment lasts two weeks.','يستمر العلاج أسبوعين.'],
 ['prevent','يمنع حدوث الشيء','Seat belts prevent serious injuries.','تمنع أحزمة الأمان الإصابات الخطيرة.'],
 ['symptom','عَرَض مرضي','A high temperature is a common symptom.','ارتفاع الحرارة عَرَض شائع.'],
 ['reduce','يقلّل','We should reduce the sugar in our food.','ينبغي أن نقلّل السكر في طعامنا.'],
 ['habit','عادة','Reading every night is a good habit.','القراءة كل ليلة عادة جيدة.'],
 ['balanced','متوازن','She eats a balanced breakfast.','تتناول فطوراً متوازناً.'],
 ['recover','يتعافى','He needs a week to recover.','يحتاج إلى أسبوع ليتعافى.']],
 lesson:{t:'المقارنة والتفضيل',
  p:['للمقارنة بين اثنين: الصفة القصيرة نضيف في آخرها er، والصفة الطويلة نضع قبلها more، ثم تأتي than.',
     'للتفضيل بين ثلاثة أو أكثر (مثل: الأطول والأجمل): الصفة القصيرة نضع قبلها the وفي آخرها est، والصفة الطويلة نضع قبلها the most.',
     'لا نضع more و er معاً. وإذا تساوى الاثنان، نقول as ثم الصفة كما هي ثم as.',
     'وهناك صفات شاذة نحفظها: good ثم better ثم the best، و bad ثم worse ثم the worst.'],
  e:[['Walking is cheaper than driving.','بين اثنين، والصفة قصيرة.'],['This is the most important rule.','بين كثير، والصفة طويلة.']]},
 grammar:[
 {q:'Fresh juice is ___ than soda.',tr:'العصير الطازج أصح من المشروب الغازي.',o:[
  ['healthier','كلمة than تدل على مقارنة بين اثنين. وفي healthy نغيّر y إلى i ثم نضيف er.'],
  ['healthiest','صيغة est للتفضيل بين ثلاثة أو أكثر، وتأتي مع the وليس than.'],
  ['more healthier','لا نضع more و er معاً في صفة واحدة.'],
  ['healthy','الصفة وحدها لا تأتي قبل than، فالمقارنة تحتاج إلى er أو more.']]},
 {q:'It was ___ decision of his life.',tr:'كان أصعب قرار في حياته.',o:[
  ['the most difficult','نقارن هذا القرار بكل قرارات حياته، والصفة طويلة، فنقول the most.'],
  ['more difficult','صيغة more للمقارنة بين اثنين، وتحتاج إلى than.'],
  ['the difficultest','الصفة difficult طويلة، فلا تأخذ est.'],
  ['most difficult','صيغة التفضيل هنا تحتاج إلى the قبلها.']]},
 {q:'My new doctor is as ___ as my old one.',tr:'طبيبي الجديد لطيف مثل طبيبي القديم.',o:[
  ['kind','بين as و as نضع الصفة كما هي دون أي إضافة.'],
  ['kinder','صيغة er تأتي مع than، وليس بين as و as.'],
  ['kindest','صيغة est تأتي مع the، وليس بين as و as.'],
  ['more kind','كلمة more للمقارنة مع than، ولا تأتي بين as و as.']]},
 {q:'His cough is ___ today than it was yesterday.',tr:'سعاله اليوم أسوأ مما كان أمس.',o:[
  ['worse','الصفة bad شاذة، ومقارنتها worse.'],
  ['badder','لا نضيف er إلى bad لأنها صفة شاذة.'],
  ['worst','صيغة worst للتفضيل وتأتي مع the، والجملة فيها than.'],
  ['bad','الصفة وحدها لا تأتي قبل than.']]}],
 skill:{k:'reading',t:'قراءة: النوم والتركيز',tip:'في سؤال «يعود الضمير على ماذا؟» ارجع إلى الجملة السابقة مباشرة.',
  text:'Sleep is as important to health as food and exercise. While we sleep, the body repairs itself and the brain organizes what we learned during the day. Teenagers need about eight to ten hours of sleep each night, but many get less because they use their phones in bed. Doctors advise people to turn off screens an hour before sleeping. This simple habit can improve both concentration and mood.',
  qs:[
  {q:'What does "This simple habit" refer to?',tr:'على ماذا تعود عبارة This simple habit؟',o:[
   ['Turning off screens before sleeping','الجملة السابقة مباشرة تتحدث عن إغلاق الشاشات قبل النوم بساعة، وهي العادة المقصودة.'],
   ['Using a phone in bed','هذه هي المشكلة، والعبارة تتحدث عن عادة تحسّن التركيز.'],
   ['Eating healthy food','الطعام ذُكر في الجملة الأولى للمقارنة فقط.'],
   ['Learning during the day','التعلّم نهاراً ذُكر عند الحديث عن الدماغ، وليس نصيحة الأطباء.']]},
  {q:'Why do many teenagers not get enough sleep?',tr:'لماذا لا ينام كثير من المراهقين نوماً كافياً؟',o:[
   ['They use their phones in bed','جاء السبب صريحاً بعد كلمة because.'],
   ['They exercise too much','الرياضة ذُكرت في أول القطعة، لكنها ليست سبب قلة النوم.'],
   ['They have too much homework','لم تذكر القطعة الواجبات. لا تعتمد على معلوماتك، بل على النص.'],
   ['They eat before sleeping','لم تذكر القطعة الأكل قبل النوم.']]},
  {q:'The word "organizes" is closest in meaning to ___.',tr:'ما أقرب معنى لكلمة organizes؟',o:[
   ['puts in order','المعنى أن الدماغ يرتّب ما تعلمناه خلال اليوم.'],
   ['forgets','القطعة تمدح فائدة النوم، والنسيان عكس المقصود.'],
   ['repeats aloud','معنى repeats aloud يكرر بصوت مسموع، ولا يحدث هذا أثناء النوم.'],
   ['makes tired','معناها «يُتعب»، والحديث عن أثر نافع للنوم.']]}]}},

{n:4,t:'التاريخ والتجارة',
 words:[
 ['ancient','قديم جداً','They found an ancient road.','عثروا على طريق قديم جداً.'],
 ['civilization','حضارة','This civilization built great cities.','بنت هذه الحضارة مدناً عظيمة.'],
 ['trade','تجارة','Trade made the town rich.','جعلت التجارة البلدة غنية.'],
 ['population','عدد السكان','The population of the city is growing.','عدد سكان المدينة في ازدياد.'],
 ['influence','تأثير','Teachers have a strong influence on students.','للمعلمين تأثير قوي في الطلاب.'],
 ['establish','يؤسّس','They plan to establish a new school.','يخططون لتأسيس مدرسة جديدة.'],
 ['settle','يستقر في مكان','Many families settle near rivers.','تستقر أسر كثيرة قرب الأنهار.'],
 ['remain','يبقى','Only two towers remain today.','لم يبقَ اليوم سوى برجين.']],
 lesson:{t:'ضمائر الوصل',
  p:['ضمير الوصل مثل «الذي» و«التي» في العربية: يأتي بعد الاسم ليصفه. انظر أولاً إلى الاسم الذي قبل الفراغ.',
     'نستخدم who للأشخاص، و which للأشياء، و where للمكان إذا جاء بعده فاعل وفعل، و whose للملكية ويأتي بعدها اسم.',
     'انتبه: ليس كل مكان يأخذ where. إذا جاء الفعل بعد الفراغ مباشرة، نستخدم which.'],
  e:[['The man who lives here is a trader.','شخص، وبعده فعل.'],['The town which has a market is near.','مكان، لكن بعده فعل، لذلك which.']]},
 grammar:[
 {q:'The traders ___ crossed the desert needed water.',tr:'التجار الذين عبروا الصحراء احتاجوا إلى الماء.',o:[
  ['who','الاسم traders أشخاص، وبعد الفراغ فعل، فنستخدم who.'],
  ['which','ضمير which للأشياء، والتجار أشخاص.'],
  ['whose','بعد whose يأتي اسم للملكية، وهنا جاء الفعل crossed.'],
  ['where','كلمة where للمكان، والتجار أشخاص.']]},
 {q:'This is the village ___ my grandfather was born.',tr:'هذه هي القرية التي وُلد فيها جدي.',o:[
  ['where','الاسم مكان، وبعد الفراغ فاعل وفعل (my grandfather was born)، فنستخدم where.'],
  ['which','تصح لو قلنا which my grandfather was born in، والجملة هنا بلا in.'],
  ['who','ضمير who للأشخاص، والقرية مكان.'],
  ['whose','كلمة whose للملكية، ولا ملكية في الجملة.']]},
 {q:'She met a writer ___ books are famous.',tr:'التقت كاتباً كتبه مشهورة.',o:[
  ['whose','بعد الفراغ اسم books يملكه الكاتب، فنستخدم whose للملكية.'],
  ['who','بعد who يأتي فعل، وهنا جاء اسم.'],
  ['which','ضمير which للأشياء ولا يدل على ملكية الكاتب للكتب.'],
  ['where','كلمة where للمكان، والكاتب شخص.']]},
 {q:'The museum ___ opened last year is free.',tr:'المتحف الذي افتُتح العام الماضي مجاني.',o:[
  ['which','بعد الفراغ فعل opened، فالمتحف هو الفاعل، ونستخدم which مع أنه مكان.'],
  ['where','بعد where يأتي فاعل ثم فعل، وهنا جاء الفعل مباشرة.'],
  ['who','ضمير who للأشخاص، والمتحف ليس شخصاً.'],
  ['whose','بعد whose يأتي اسم، وهنا جاء فعل.']]}],
 skill:{k:'reading',t:'قراءة: طريق البخور',tip:'كلمة however تعني «لكن»، فيأتي بعدها كلام مختلف. وكثيراً ما يكون السؤال عنه.',
  text:'Long before modern roads, camel caravans carried frankincense from southern Arabia to markets in the north. The journey was long, so towns grew along the route and offered travelers water, food and safety. In return, the caravans paid taxes, and some of these towns became wealthy. However, when traders began to use ships on the Red Sea, the land route slowly lost its importance.',
  qs:[
  {q:'Why did some towns on the route become wealthy?',tr:'لماذا أصبحت بعض البلدات غنية؟',o:[
   ['Caravans paid them taxes','جاء في القطعة أن القوافل دفعت الضرائب، ثم أن بعض البلدات صارت غنية، فالأول سبب الثاني.'],
   ['They built modern roads','القطعة تبدأ بعبارة «قبل الطرق الحديثة بزمن طويل».'],
   ['They owned large ships','السفن ذُكرت سبباً في تراجع الطريق البري، ولم تقل القطعة إن البلدات امتلكتها.'],
   ['They grew frankincense','اللبان جاء من جنوب الجزيرة، والبلدات قدّمت الماء والطعام والأمان.']]},
  {q:'What caused the land route to lose its importance?',tr:'ما الذي جعل الطريق البري يفقد أهميته؟',o:[
   ['The use of ships on the Red Sea','بعد however مباشرة: بدأ التجار يستخدمون السفن ففقد الطريق أهميته.'],
   ['A lack of water in the towns','البلدات كانت توفّر الماء للمسافرين.'],
   ['High taxes in the north','ذُكرت الضرائب، لكن القطعة لم تجعلها سبب التراجع.'],
   ['The death of many camels','لم تذكر القطعة موت الإبل.']]},
  {q:'The word "wealthy" is closest in meaning to ___.',tr:'ما أقرب معنى لكلمة wealthy؟',o:[
   ['rich','البلدات حصلت على الضرائب، أي على المال، فأصبحت غنية.'],
   ['empty','معناها «خالية»، والبلدات كانت تنمو.'],
   ['healthy','تشبهها في الشكل فقط، ومعناها «سليم الصحة». انتبه للكلمات المتشابهة.'],
   ['dangerous','القطعة تقول إن البلدات قدّمت الأمان.']]}]}},

{n:5,t:'الجامعة والعمل',
 words:[
 ['require','يتطلّب','This job requires experience.','تتطلّب هذه الوظيفة خبرة.'],
 ['apply','يتقدّم بطلب','You can apply for the course online.','يمكنك التقدّم للدورة عبر الإنترنت.'],
 ['available','متاح','The book is available in the library.','الكتاب متاح في المكتبة.'],
 ['deadline','آخر موعد','The deadline is next Thursday.','آخر موعد هو الخميس القادم.'],
 ['skill','مهارة','Listening is an important skill.','الاستماع مهارة مهمة.'],
 ['achieve','يحقّق','Work hard to achieve your goal.','اجتهد لتحقّق هدفك.'],
 ['attend','يحضر','Students must attend every class.','يجب أن يحضر الطلاب كل حصة.'],
 ['improve','يحسّن','Daily practice will improve your English.','سيحسّن التدريب اليومي لغتك الإنجليزية.']],
 lesson:{t:'الجملة الشرطية: النوعان الأول والثاني',
  p:['النوع الأول لشيء يمكن أن يحدث: بعد if مضارع بسيط، وفي الجزء الآخر من الجملة will ثم أصل الفعل (بلا s ولا ed).',
     'النوع الثاني لشيء نتخيّله ولا نتوقع أن يحدث: بعد if ماضٍ بسيط، وفي الجزء الآخر would ثم أصل الفعل.',
     'انظر إلى الجزء الكامل من الجملة لتعرف الجزء الناقص: إذا رأيت will فاختر المضارع بعد if، وإذا رأيت would فاختر الماضي بعد if.',
     'في هذين النوعين لا نضع will ولا would بعد if مباشرة.'],
  e:[['If you study, you will pass.','شيء يمكن أن يحدث: مضارع ثم will.'],['If I had more time, I would travel.','شيء نتخيّله: ماضٍ ثم would.']]},
 grammar:[
 {q:'If you apply today, you ___ an answer next week.',tr:'إذا تقدّمت اليوم فستحصل على رد الأسبوع القادم.',o:[
  ['will get','بعد if مضارع بسيط apply، فالجملة من النوع الأول، ونكمل بـ will ثم أصل الفعل.'],
  ['would get','كلمة would للنوع الثاني، وفيه يأتي بعد if فعل ماضٍ.'],
  ['got','الكلام عن الأسبوع القادم، والماضي لا يناسبه.'],
  ['getting','صيغة ing وحدها لا تكفي، فهي تحتاج قبلها إلى فعل مثل is أو are.']]},
 {q:'If I ___ rich, I would build a school.',tr:'لو كنت غنياً لبنيت مدرسة.',o:[
  ['were','في الجزء الآخر would، فالجملة من النوع الثاني، ويأتي بعد if الماضي. ونستخدم were هنا مع كل الضمائر، حتى مع I.'],
  ['am','المضارع am للنوع الأول، ويأتي معه will وليس would.'],
  ['will be','لا نضع will بعد if مباشرة في هذا النوع.'],
  ['would be','لا نضع would بعد if مباشرة، بل في الجزء الآخر من الجملة.']]},
 {q:'If the course ___ available, I will attend it.',tr:'إذا كانت الدورة متاحة فسأحضرها.',o:[
  ['is','في الجزء الآخر will، فالجملة من النوع الأول، وبعد if مضارع بسيط.'],
  ['will be','لا نضع will بعد if مباشرة في هذا النوع، مع أن الكلام عن المستقبل.'],
  ['were','صيغة were للنوع الثاني، ويأتي معه would وليس will.'],
  ['be','لا نكتب be كما هي، بل نختار الصورة المناسبة للفاعل course، وهي is.']]},
 {q:'She would achieve more if she ___ her time better.',tr:'كانت ستحقق أكثر لو نظّمت وقتها بشكل أفضل.',o:[
  ['organized','في الجملة would، فهي من النوع الثاني، وبعد if ماضٍ بسيط. لا يهم أن if جاءت في الوسط.'],
  ['organizes','المضارع بعد if للنوع الأول مع will.'],
  ['will organize','لا نضع will بعد if في هذا النوع.'],
  ['organizing','صيغة ing وحدها لا تكفي، فهي تحتاج قبلها إلى فعل مثل is.']]}],
 skill:{k:'writing',t:'تحليل كتابي: أين الخطأ؟',tip:'افحص الجملة بهذا الترتيب: الفعل مع فاعله، ثم الزمن، ثم المفرد والجمع.',
  qs:[
  {q:'Which sentence is correct?',tr:'أي الجمل صحيحة؟',o:[
   ['He has worked here for five years.','المضارع التام مع for لمدة ما زالت مستمرة، و has تناسب he.'],
   ['He have worked here for five years.','الفاعل he يأخذ has وليس have.'],
   ['He has work here for five years.','بعد has نحتاج إلى التصريف الثالث worked.'],
   ['He has worked here since five years.','كلمة since تأتي مع نقطة البداية مثل 2019، ومع المدة نستخدم for.']]},
  {q:'Which sentence has the correct word order?',tr:'أي الجمل كلماتها مرتبة ترتيباً صحيحاً؟',o:[
   ['Do you know where the office is?','بعد Do you know where نرتّب الكلمات مثل الجملة العادية: الفاعل the office، ثم الفعل is.'],
   ['Do you know where is the office?','هذا ترتيب السؤال العادي، ولا يصح بعد Do you know.'],
   ['Do you know the office where is?','جاءت the office قبل where، والصحيح أن تأتي بعدها.'],
   ['You do know where is office the?','أكثر من كلمة ليست في مكانها، مثل the التي جاءت بعد الاسم.']]},
  {q:'Choose the best word: The course is difficult; ___, many students attend it.',tr:'الدورة صعبة، ومع ذلك يحضرها طلاب كثيرون.',o:[
   ['however','الفكرتان متعاكستان: صعبة، ومع ذلك يحضرها كثيرون. وكلمة however تربط المتعاكسين.'],
   ['therefore','معناها «لذلك» وتربط السبب بالنتيجة، والصعوبة ليست سبباً للحضور.'],
   ['for example','تأتي قبل مثال يوضّح ما سبق، ولا مثال هنا.'],
   ['because','تأتي قبل السبب، ولا نكتبها بين فاصلتين بهذا الشكل.']]}]}},

{n:6,t:'يوم التثبيت',review:true,
 skill:{k:'reading',t:'قراءة أطول: عودة المها العربي',tip:'لا تتوقف عند كل كلمة جديدة. افهم الفقرة أولاً، ثم عُد إلى الكلمة إن سُئلت عنها.',
  text:'The Arabian oryx is a white antelope with long, almost straight horns. Its pale coat reflects sunlight, and it can live for long periods without drinking because it gets water from the plants it eats.\n\nFor centuries the oryx lived across the Arabian Peninsula. In the twentieth century, however, hunters began to use cars and modern guns, and by the early 1970s the animal had disappeared from the wild. Fortunately, a small number remained in zoos and private collections. Scientists used them to establish a breeding program.\n\nIn 1982, a group of oryx was released in Oman, and Saudi Arabia later returned the animal to several protected areas. Today more than a thousand live in the wild. The species is still at risk, but its return shows that careful planning can save an animal even after it has disappeared from nature.',
  qs:[
  {q:'What is the main idea of the passage?',tr:'ما الفكرة الرئيسة للقطعة؟',o:[
   ['The oryx disappeared from the wild but was brought back','هذه العبارة تشمل الفقرات كلها: اختفاء الحيوان، ثم العمل على زيادة أعداده، ثم عودته.'],
   ['The oryx can live without drinking for long periods','هذه معلومة صحيحة، لكنها تفصيل في الفقرة الأولى، وليست فكرة القطعة كلها.'],
   ['Hunting is popular in the Arabian Peninsula','الصيد ذُكر سبباً للاختفاء، ولم تقل القطعة إنه منتشر اليوم.'],
   ['Zoos are the best place for wild animals','القطعة تمدح إعادة الحيوان إلى البرية، وليس بقاءه في الحدائق.']]},
  {q:'According to the passage, how does the oryx get water?',tr:'كيف يحصل المها على الماء؟',o:[
   ['From the plants it eats','جاء في الفقرة الأولى: it gets water from the plants it eats.'],
   ['From deep wells','لم تذكر القطعة الآبار.'],
   ['From its white coat','شعره الأبيض يعكس ضوء الشمس، ولا علاقة له بالماء.'],
   ['From people in protected areas','المحميات ذُكرت مكاناً لإعادته، ولم يُذكر أن أحداً يسقيه.']]},
  {q:'The word "them" in the second paragraph refers to ___.',tr:'على ماذا يعود الضمير them في الفقرة الثانية؟',o:[
   ['the oryx in zoos and private collections','الجملة السابقة تتحدث عن العدد القليل الباقي في الحدائق والمجموعات الخاصة.'],
   ['the hunters','الصيادون سبب المشكلة، ولم يستخدمهم العلماء لزيادة أعداد المها.'],
   ['the cars and modern guns','هذه أدوات الصيد، وذُكرت قبل ذلك بجملتين.'],
   ['the scientists','العلماء هم الفاعل الذي استخدم، أما them فهو ما استخدموه.']]},
  {q:'What can be inferred from the last paragraph?',tr:'ماذا نستنتج من الفقرة الأخيرة؟',o:[
   ['The oryx still needs protection','القطعة تقول إن النوع ما زال معرّضاً للخطر، فنستنتج أنه يحتاج إلى الحماية.'],
   ['The oryx is no longer in danger','القطعة تقول still at risk، أي إنه ما زال في خطر.'],
   ['Oman has more oryx than any other country','ذُكرت عُمان لأنها أول مكان أُطلق فيه المها، ولم تقارن القطعة الأعداد بين الدول.'],
   ['All animals that disappear can be saved','القطعة تقول إن التخطيط الجيد «يمكن» أن ينقذ حيواناً، ولم تقل إن هذا يحدث مع كل الحيوانات.']]}]}}
];

const TEST={
 grammar:[
 {q:'The price of these phones ___ very high.',tr:'سعر هذه الهواتف مرتفع جداً.',o:[
  ['is','الفاعل الحقيقي هو price وهو مفرد.'],['are','الفعل are للجمع. كلمة phones جمع لكنها ليست الفاعل.'],['were','الفعل were للجمع، والفاعل price مفرد.'],['have','الفعل have للجمع ولا يأتي قبل الصفة high.']]},
 {q:'Everyone in my class ___ the answer.',tr:'كل من في فصلي يعرف الإجابة.',o:[
  ['knows','كلمة everyone مفردة في الإنجليزية، فيأخذ الفعل s.'],['know','صيغة know للجمع، و everyone مفردة في الإنجليزية.'],['are knowing','الفعل are للجمع، و know لا يُستخدم عادة في المستمر.'],['have known','صيغة have للجمع، والمفرد يأخذ has.']]},
 {q:'My uncle ___ to Jeddah two days ago.',tr:'سافر عمي إلى جدة قبل يومين.',o:[
  ['traveled','كلمة ago تدل على وقت انتهى، فنستخدم الماضي البسيط.'],['has traveled','المضارع التام لا يأتي مع ago.'],['travels','المضارع البسيط للعادات، والجملة عن حدث انتهى.'],['is traveling','المستمر لما يحدث الآن، والحدث قبل يومين.']]},
 {q:'They ___ friends for more than ten years.',tr:'هم أصدقاء منذ أكثر من عشر سنوات.',o:[
  ['have been','كلمة for مع مدة مستمرة حتى الآن تأخذ المضارع التام، و they تأخذ have.'],['has been','صيغة has للمفرد، و they جمع.'],['are','المضارع البسيط لا يعبّر عن مدة بدأت في الماضي مع for.'],['are being','لا نستخدم are being مع مدة الصداقة.']]},
 {q:'This road is ___ than the old one.',tr:'هذا الطريق أكثر أماناً من القديم.',o:[
  ['safer','كلمة than تدل على مقارنة بين اثنين، والصفة قصيرة، فنضيف er.'],['safest','صيغة est للتفضيل وتأتي مع the.'],['more safer','لا نضع more و er معاً.'],['safe','الصفة وحدها لا تأتي قبل than.']]},
 {q:'The hotel ___ we stayed was near the sea.',tr:'الفندق الذي أقمنا فيه كان قرب البحر.',o:[
  ['where','الاسم مكان، وبعد الفراغ فاعل وفعل (we stayed)، فنستخدم where.'],['which','تصح لو قلنا which we stayed in، والجملة هنا بلا in.'],['who','ضمير who للأشخاص، والفندق مكان.'],['whose','بعد whose يأتي اسم للملكية، وهنا جاء الضمير we.']]},
 {q:'If it ___ tomorrow, we will stay at home.',tr:'إذا أمطرت غداً فسنبقى في البيت.',o:[
  ['rains','في الجزء الآخر will، فبعد if مضارع بسيط، و it تأخذ s.'],['will rain','لا نضع will بعد if مباشرة في هذا النوع.'],['rained','الماضي للنوع الثاني، ويأتي معه would.'],['raining','صيغة ing وحدها لا تكفي، فهي تحتاج قبلها إلى فعل مثل is أو are.']]},
 {q:'If he spoke English, he ___ a better job.',tr:'لو كان يتحدث الإنجليزية لحصل على وظيفة أفضل.',o:[
  ['would find','بعد if ماضٍ spoke، فالجملة من النوع الثاني، ونكمل بـ would ثم أصل الفعل.'],['will find','كلمة will للنوع الأول، ويأتي معه مضارع بعد if.'],['finds','هذا الجزء من الجملة يحتاج إلى would.'],['found','الماضي يأتي بعد if فقط، وهذا الجزء من الجملة يحتاج إلى would.']]}],
 reading:{k:'reading',t:'قراءة',text:'The date palm has supported life in desert regions for thousands of years. Its fruit is rich in sugar, so it gives quick energy, and it can be stored for months. The leaves are used to make baskets and roofs. In the past, farmers burned the parts of the tree that they did not need. Today, researchers are developing ways to turn this waste into paper and animal feed. As a result, farmers may earn money from something they once threw away.',
  qs:[
  {q:'What is the passage mainly about?',tr:'ما الموضوع الرئيس للقطعة؟',o:[
   ['The many uses of the date palm','القطعة تذكر فائدة الثمر، ثم الأوراق، ثم بقايا النخلة، وكلها استخدامات للنخلة.'],['How to grow dates in the desert','لم تشرح القطعة طريقة الزراعة.'],['Why paper is expensive','ذُكر الورق مرة واحدة فقط، وليس هو موضوع القطعة.'],['The dangers of burning trees','ذُكر الحرق لأن المزارعين كانوا يفعلونه قديماً، ولم تشرح القطعة أخطاره.']]},
  {q:'What does "this waste" refer to?',tr:'على ماذا تعود عبارة this waste؟',o:[
   ['The parts of the tree farmers did not need','الجملة السابقة تتحدث عن الأجزاء التي لم يكن المزارعون يحتاجون إليها.'],['Old baskets and roofs','السلال والسقوف تُصنع من الأوراق، وليست هي المخلفات.'],['Dates stored for months','التمر المخزّن طعام وليس مخلفات.'],['Animal feed','العلف هو ما تتحول إليه المخلفات، وليس المخلفات نفسها.']]},
  {q:'What can be inferred about farmers?',tr:'ماذا نستنتج عن المزارعين؟',o:[
   ['They may have a new source of income','آخر جملة تقول إنهم قد يكسبون المال مما كانوا يرمونه.'],['They no longer sell dates','لم تقل القطعة إنهم توقفوا عن بيع التمر.'],['They make paper by hand','الباحثون يطوّرون الطرق، ولم يُذكر أن المزارعين يصنعون الورق بأيديهم.'],['They want to leave the desert','لا شيء في القطعة يشير إلى الرحيل.']]}]},
 listening:{k:'listening',t:'استماع',audio:[['F','Good morning, everyone. I have some news about our trip to the science museum.'],['F','We planned to go on Monday, but the museum is closed that day, so we will go on Tuesday instead.'],['F','The bus leaves at eight, so please be here at seven thirty.'],['F','You do not need to bring money for the ticket, because the school has already paid.'],['F','But please bring your lunch, because the museum restaurant is being repaired.']],
  qs:[
  {q:'Why was the day of the trip changed?',tr:'لماذا تغيّر يوم الرحلة؟',o:[
   ['The museum is closed on Monday','قالت إن المتحف مغلق يوم الاثنين، لذلك صارت الرحلة الثلاثاء.'],['The bus is being repaired','الذي يُصلَح هو المطعم وليس الحافلة.'],['The students have a test','لم يُذكر أي اختبار.'],['The tickets were not paid for','قالت إن المدرسة دفعت ثمن التذاكر.']]},
  {q:'What time should students arrive?',tr:'متى يجب أن يصل الطلاب؟',o:[
   ['7:30','قالت: be here at seven thirty.'],['8:00','هذا وقت تحرّك الحافلة، وليس وقت الوصول.'],['8:30','لم يُذكر هذا الوقت.'],['7:00','لم يُذكر هذا الوقت، والمذكور سبع ونصف.']]},
  {q:'What should students bring?',tr:'ماذا يجب أن يحضر الطلاب معهم؟',o:[
   ['Their lunch','طلبت إحضار الغداء لأن مطعم المتحف تحت الإصلاح.'],['Money for tickets','قالت إنهم لا يحتاجون إلى المال لأن المدرسة دفعت.'],['A science book','لم يُذكر أي كتاب.'],['A bus card','لم تُذكر بطاقة للحافلة.']]}]},
 writing:[
 {q:'Which sentence is correct?',tr:'أي الجمل صحيحة؟',o:[
  ['The students who study daily improve quickly.','الفاعل students جمع، فجاء الفعلان study و improve بلا s، و who للأشخاص.'],['The students which study daily improve quickly.','ضمير which للأشياء، والطلاب أشخاص.'],['The students who studies daily improve quickly.','صيغة studies للمفرد، والطلاب جمع.'],['The students who study daily improves quickly.','صيغة improves للمفرد، والفاعل students جمع.']]},
 {q:'Choose the best word: The road was closed; ___, we took another way.',tr:'كان الطريق مغلقاً، لذلك سلكنا طريقاً آخر.',o:[
  ['therefore','إغلاق الطريق سبب، وسلوك طريق آخر نتيجة، وكلمة therefore تعني «لذلك».'],['however','تربط فكرتين متعاكستين، والعلاقة هنا سبب ونتيجة.'],['for example','تأتي قبل مثال، ولا مثال هنا.'],['although','معناها «على الرغم من»، ولا نكتبها بين فاصلتين بهذا الشكل.']]}]
};
