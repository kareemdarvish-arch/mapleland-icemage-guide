window.IL_QUESTS = [
  // =========================================================================
  // STAGE 0: Lv.0 - Lv.8
  // =========================================================================
  {
    id: "q-maple-island-start",
    stageId: "stage-0",
    level: "Lv.1–8",
    title: "أول خطوة على جزيرة المبتدئين → Southperry → Ellinia",
    krTitle: "초보자 튜토리얼 & 마법사 Lv.8 조기 전직",
    npc: "Hina (히나) · Mai (마이) · Shanks (샹크스)",
    location: "Maple Island (Amherst → Southperry) → Ellinia",
    priority: "أساسي قبل Lv.8",
    priorityType: "must",
    materials: ["مش محتاج حاجة من بره — كله من القواقع والشجر في الجزيرة"],
    rewards: ["EXP سريعة توصلّك لـ Lv.8 في 15 دقيقة", "فتح بوابة السفر لقارة Victoria Island"],
    image: "assets/maps/maple_southperry_render.png",
    imageCaption: "خريطة ميناء Southperry — أول ما توصل Lv.8 اركب السفينة لـ Lith Harbor",
    dialogueChoices: [
      { npc: "Heena (히나) / Sera", pick: "✅ «نعم، أريد دخول عالم مابل / أو كويستات البداية»", note: "بتاخد التفاحة وبوشنات البداية — اخرج يمين فوراً" },
      { npc: "Mai (마이 في Amherst)", pick: "✅ خلّص كويستات التدريب الخفيفة فقط ← خُد السلاح والبوشنات", note: "سيب القتال التقيل لأول ما تبقى Lv.8 وتمشي" },
      { npc: "Shanks (샹크스 في Southperry)", pick: "✅ «أريد الإبحار إلى Victoria Island (빅토리아 아일랜드)» — 150 ميزو", note: "⚠️ إوعى تركب قبل Lv.8 + Base INT 20، وإوعى تفضل بعد Lv.8 عشان متضيعش MaxMP!" },
      { npc: "Regular Cab (في Lith Harbor)", pick: "✅ «Ellinia (엘리니아)» (~120 ميزو بخصم المبتدئ 90%!)", note: "أول ما تنزل Ellinia اطلع قمة الشجرة للـ 1st Job قبل ما تبقى Lv.9" }
    ],
    steps: [
      "امشي دايماً ناحية اليمين واعمِل كويستات Mai (마이) و Lucas في Amherst عشان تاخد سلاح مبتدئ و Red Potion بسرعة.",
      "وزّع كل نقط الـ **AP في INT** بس (ماتضغطش Auto-Assign!). لازم عند Lv.8 يكون Base INT ≥ 20.",
      "تحذير حاسم: أوعى تكمّل في الجزيرة لـ Lv.9 أو Lv.10! الساحر بيتحوّل عند **Lv.8** عشان تستفيد من نقط الـ MaxMP Increase بدري.",
      "في Southperry اركب السفينة لـ Lith Harbor ← اركب Regular Cab لمدينة **Ellinia (엘리니아)**."
    ]
  },

  // =========================================================================
  // STAGE 1: Lv.8 - Lv.30
  // =========================================================================
  {
    id: "q-1st-job-mage",
    stageId: "stage-1",
    level: "Lv.8",
    title: "التحول الأول: ساحر Magician (إجباري في قمة Ellinia)",
    krTitle: "1차 전직 — 마법사 (하인즈)",
    npc: "Grendel the Really Old (하인즈)",
    location: "Ellinia: Magic Library (أعلى وسط المدينة)",
    priority: "إجباري للتحول",
    priorityType: "must",
    materials: ["Level 8 على الأقل", "Base INT 20 على الأقل"],
    rewards: ["التحول لـ Magician +1 SP", "Wooden Wand / خصم على البوشنات المبدئية"],
    image: "assets/blog/827_1.jpg",
    imageCaption: "أعلى شجرة في Ellinia Magic Library — عند Grendel (하인즈)",
    dialogueChoices: [
      { npc: "Grendel the Really Old (하인즈)", pick: "✅ «نعم، أريد أن أصبح ساحراً (네, 마법사가 되겠습니다)»", note: "شرطها Base INT ≥ 20 عند Lv.8 بالظبط (لازم تقبل أول سؤالين في الحوار وتضغط Yes في التاكيد الأخير!)." }
    ],
    steps: [
      "ادخل بوابة أعلى قمة في نص مدينة Ellinia للـ Magic Library (`마법도서관`).",
      "كلّم **Grendel the Really Old (하인즈)** واختار الموافقة على التحول إلى **Magician (`마법사`)**.",
      "رتّب أول نقطك بالترتيب الصح: **Energy Bolt 1 → Improved MP Recovery 5 → Improved MaxMP Increase 10 (MAX الأول!) → Magic Claw 20**."
    ]
  },
  {
    id: "q-thai-guard",
    stageId: "stage-1",
    level: "Lv.10+",
    title: "تايلاند Floating Market: +3 Fame ببلاش واسترجاع تذكرة السفر!",
    krTitle: "플로팅마켓 수호대 가입하기",
    npc: "Chai (차이) في تايلاند",
    location: "World Tour (Spinel بـ 3k) → Thailand Floating Market",
    priority: "Fame +3 ببلاش في دقيقة!",
    priorityType: "must",
    materials: ["3,000 ميزو لتذكرة Spinel بس (بتسترجعهم آخر الكويست!)", "كويست كلام فقط بدون قتال"],
    rewards: ["+3 Fame (مهم للـ Trade والشكل)", "3,000 Meso (بترجع ثمن التذكرة)", "EXP مجانية لـ Lv.10–13"],
    steps: [
      "كلّم **Spinel (스피넬)** في أي مدينة (في Ellinia جنب المخرج فوق/تحت) واختار **Thailand Floating Market** بـ 3,000 ميزو.",
      "امشي بالترتيب ده في الكلام: **Chai (차이) ← Kid (키드) ← Pon (폰) ← Lung Toop (룽 툽) ← Puyai Lee (푸야이 리) ← Jitt (지트) ← ارجع Chai**.",
      "خد بالك Puyai Lee و Jitt في الخريطة اللي عاليمين فشل معاك كام Red Potion احتياطي.",
      "تجّاهل كويست الثعبان (뱀을 위한 영양식) لو مش معاك بيض أبيض لأن الـ EXP بتاعه ضعيف (800 فقط). ارجع بـ Spinel."
    ]
  },
  {
    id: "q-moon-bunny-pq",
    stageId: "stage-1",
    level: "Lv.10–20",
    title: "Moon Bunny PQ (월묘) — بديل الحفلة في Henesys Park",
    krTitle: "월묘의 떡 파티 퀘스트 (Lv.10~)",
    npc: "Tory (토리) في Henesys Park",
    location: "Henesys → Henesys Park (Dimensional Mirror)",
    priority: "اختياري / Rice Cake",
    priorityType: "opt",
    materials: ["Party من 3–6 لاعبين (يفضّل Lv.10–20)", "قتل وحوش وزراعة 6 بذور Moonflower"],
    rewards: ["EXP سريعة في Lv.10–20", "Moon Bunny Rice Cake + Rice Cake Hat (لو لعبت كتير)"],
    image: "assets/blog/1156_3.png",
    imageCaption: "خريطة Moon Bunny PQ — حماية الأرنب في المنصة الوسطانية",
    steps: [
      "ادخل من Tory في Henesys Park. ازرع الـ 6 بذور حوالين المنصات عشان الأرنب يظهر في النص.",
      "الساحر ممتاز في الحماية بـ Magic Claw على المنصات العلوية لمنع الوحوش من لمس الأرنب.",
      "لو مفيش بارتي جاهز في 3 دقائق، ارجع **Henesys Pig Farm (☆)** أو **Slime Tree** أسرع!"
    ]
  },
  {
    id: "q-pia-blue-mushroom",
    stageId: "stage-1",
    level: "Lv.20",
    title: "Pia و الـ Blue Mushroom — أول سكرول بتبيعه بفلوس!",
    krTitle: "피아와 파란 버섯",
    npc: "Pia (피아) في Henesys",
    location: "Henesys → Caution Falling Down (추락주의)",
    priority: "مهم في Lv.20",
    priorityType: "must",
    materials: ["60 Green Mushroom Cap (من Caution Falling / Tree Dungeon)", "60 Blue Mushroom Cap (من Caution Falling Down)"],
    rewards: ["Helmet DEF Scroll (60% أو 10% عشوائي)", "EXP محترمة في Lv.20"],
    steps: [
      "خد الكويست من Pia في Henesys (ناحية اليمين شوية).",
      "وانت بتلفّل Lv.15–21 في Caution Falling Down، احتفظ بكل الـ Blue/Green Mushroom Caps.",
      "لو طلعلك Helmet DEF 60% تقدر تبيعه أو تحتفظ بيه."
    ]
  },
  {
    id: "q-alex-earrings",
    stageId: "stage-1",
    level: "Lv.20",
    title: "الولد الهارب Alex → أول Earrings مجانية لتسكريل +5 M.ATT!",
    krTitle: "가출소년 알렉스",
    npc: "Alex (알렉스) في Kerning City",
    location: "Kerning City (فوق السقف عالشمال) ↔ Chief Stan في Henesys",
    priority: "مهم للساحر All-INT!",
    priorityType: "must",
    materials: ["100 Evil Eye's Tail (أو جمّعها لاحقاً)", "50 Ribbon Pig's Headband"],
    rewards: ["Gold / Lightning / Emerald Earrings Lv.20–30 مجانية", "تسكرلها 5x Earring INT 100% عند Elmos (+5 M.ATT ببلاش تقريباً!)"],
    steps: [
      "اقبل الكويست من Alex أعلى مبنى Kerning City.",
      "تقدر تجيبه مع Evil Eye 99 مرة واحدة أو تشتري حلق Lv.15/20 رخيص من المتجر لو مستعجل على الـ +5 M.ATT.",
      "بعد تحديث 28 أكتوبر: كل Earring INT 100% (بـ 35k عند Elmos) بيدّي **+1 M.ATT** مضمون 100%!"
    ]
  },
  {
    id: "q-leaf-earrings-23",
    stageId: "stage-1",
    level: "Lv.23",
    title: "حلق أوراق الشجر Lv.23 أو Pink Flower +30",
    krTitle: "리프 이어링 제작 / 장미꽃 귀고리 체크",
    npc: "Betty (베티) أو كويستات Ellinia",
    location: "Ellinia · Henesys",
    priority: "اختياري / ترقية حلق",
    priorityType: "opt",
    materials: ["أوراق شجر / Ores حسب الوصفة أو شراء جاهز رخيص"],
    rewards: ["حلق Lv.23/25 نظيف بـ 5 Slots", "جاهز للـ 5x Earring INT 100% (+5 M.ATT)"],
    steps: [
      "أي حلق بـ 5 Slots تشتريه من المتجر/السوق وتسكرله بـ 5x Earring INT 100% عند Elmos بـ 175k هيفضل معاك لحد Lv.55–70!",
      "لما توصل Lv.55+ غيره بـ Holy Crossring أو Pink Flower Earrings (نسبة دروب 10x في السوق) مسكرلة INT 60%."
    ]
  },
  {
    id: "q-jane-wildboar",
    stageId: "stage-1",
    level: "Lv.25",
    title: "Jane و الخنازير البرية — سكرول سلاح 60% (Weapon 60%)!",
    krTitle: "제인과 와일드보어 (Lv.25 — 무공 60%)",
    npc: "Jane (제인) في Lith Harbor",
    location: "Lith Harbor ↔ Perion (The Land of Wild Boar)",
    priority: "فلوس مؤكدة في Lv.25",
    priorityType: "must",
    materials: ["100 Wild Boar Tooth", "120 Horny Mushroom Cap (من Ant Tunnel 2 وانت بتلفّل!)"],
    rewards: ["Random Weapon Attack/M.ATT Scroll 60% (تبيعه بملايين حسب النوع!)", "EXP + فتح سلسلة Jane (مطلوب لكويست GFA في Lv.40!)"],
    steps: [
      "ضروري تخلصه عشان تفتح كويست **Alchemist Jane (Lv.40)** اللي بيدي GFA 10%/60%!",
      "جمع الـ 120 Horny Mushroom Cap مجاناً وانت بتلفّل في Ant Tunnel 2 أو Mushroom Cave ☆."
    ]
  },
  {
    id: "q-evileye-99",
    stageId: "stage-1",
    level: "Lv.25–29",
    title: "Evil Eye 99 (اقتل 99 بس متاخدش 999!)",
    krTitle: "오염된 던전! 1-이블아이 (99마리만!)",
    npc: "اللوحة (표지판) في Evil Eye Cave 1 → The Rememberer",
    location: "Ant Tunnel Park → Evil Eye Cave 1 (نزل بوابة الساعة 7) ← قتال في Cave 2!",
    priority: "مهم جداً: 100 Mana Elixir!",
    priorityType: "must",
    materials: ["قتل 99 Evil Eye في Cave 2 (فيها 41 رسبون! Cave 1 فيها 19 بس)", "Magic Accuracy مطلوبة: 37 (سهلة بـ All-INT)"],
    rewards: ["100 Mana Elixir (كنز مجاني للساحر!)", "6,000 EXP (+4,950 قتل = 10,950)"],
    image: "assets/blog/1160_1.jpg",
    imageCaption: "مقارنة مقالة 1160: 99 Evil Eye كفاءة 2.05x أعلى من 999 وبتكفيك بالـ Mana Elixirs!",
    steps: [
      "من Ellinia اركب VIP Cab (10k) لـ Ant Tunnel Park ← ادخل البوابة تحت (الساعة 7) لـ Evil Eye Cave 1.",
      "اضغط على اللوحة في النص وخد كويست **오염된 던전! (علامة تعجب واحدة = 99)**. متقبلش الـ 999 بعد ما تخلص!",
      "ادخل **Cave 2** عشان فيه 41 Evil Eye، خلّص 99 وارجع Sleepywood كلم الراجل القاعد The Rememberer ← خد **100 Mana Elixir**!"
    ]
  },
  {
    id: "q-ponla-slippers",
    stageId: "stage-1",
    level: "Lv.25",
    title: "شبشب Ponla في تايلاند (أو استبدله بـ Eisen Lv.35)",
    krTitle: "폰라의 슬리퍼 (Lv.25)",
    npc: "Ponla (폰라) في تايلاند Floating Market",
    location: "Thailand Floating Market",
    priority: "اختياري (محتاج خامات Orbis)",
    priorityType: "opt",
    materials: ["خامات من Frog / Taipan + بعض دروبات Orbis (راجع التاجر قبل السفر)"],
    rewards: ["Ponla's Slippers (حذاء سريع لـ Lv.25)", "EXP"],
    steps: [
      "مكلف شوية في السفر — غالباً بنأجله أو بنكتفي بـ Eisen / Red Snowshoes + Speed 100% عند Lv.35 من El Nath لأنها تمنع الزحلقة كمان!"
    ]
  },
  {
    id: "q-icarus-pre",
    stageId: "stage-1",
    level: "Lv.20–37",
    title: "تمهيد Icarus (عشان Icarus Cape +10 Speed في Lv.42)",
    krTitle: "이카루스 선행 퀘스트 3종",
    npc: "Icarus (이카루스) + Fairy Wing (요정 윙) في Ellinia",
    location: "Kerning City & Ellinia",
    priority: "ضروري تعمله قبل Lv.42",
    priorityType: "must",
    materials: ["40 Squishy Liquid (من Slime Tree في Lv.8–15!)", "40 Tree Branch (Stump)", "40 Stirge's Wing", "50 Tablecloth (Jr. Wraith في مترو Kerning)", "10 Medicine with Weird Vibes", "20 Witchgrass Leaves"],
    rewards: ["فتح كويست Icarus's Hang Glider (Lv.42) → أسرع Cape لحد Lv.60+!"],
    steps: [
      "وانت في Slime Tree عند Lv.8–15 سيب معاك 40 Squishy Liquid و 40 Tree Branch!",
      "عند Lv.32–37 لما تروح مترو Kerning أو Magatia خلّص باقي الخطوات عند Icarus و Fairy Wing في Ellinia عشان تفتح كويست Lv.42 علطول."
    ]
  },

  // =========================================================================
  // STAGE 2: Lv.30 - Lv.45
  // =========================================================================
  {
    id: "q-2nd-job-wizard",
    stageId: "stage-2",
    level: "Lv.30",
    title: "التحول التاني: Ice/Lightning Wizard (إجباري — فتحة الشجرة في 솟아오른나무 1!)",
    krTitle: "2차 전직 — 위자드(썬,콜)",
    npc: "Grendel (하인즈) → مدرب السحرة في Ellinia North Forest",
    location: "Ellinia Magic Library → Ellinia North Forest (داخل فتحة الشجرة في 솟아오른나무 1)",
    priority: "إجباري للتحول التاني",
    priorityType: "must",
    materials: ["Level 30 + كل نقط الـ 67 SP للـ 1st Job متوزعة (باقي = 0!)", "30 Dark Marble (검은 구슬) من Cold Eye / Horned Mushroom جوه الغرفة الخاصة"],
    rewards: ["Proof of Hero (영웅의 증거) → التحول لـ Ice/Lightning Wizard", "+1 SP البداية للـ 2nd Job + فتح Teleport & Thunderbolt!"],
    image: "assets/blog/1014_1.png",
    imageCaption: "خريطة مدخل التحول التاني للـ Magician: مخرج شمال Ellinia → 솟아오른나무 1 (الفتحة في الشجرة زي الصورة!)",
    dialogueChoices: [
      { npc: "1) Grendel (في المكتبة عند Lv.30)", pick: "✅ «أريد التقدم للتحول الثاني (2차 전직을 하고 싶습니다)»", note: "لازم تكون خلّصت كل الـ 67 SP (باقي = 0) عشان يديك الرسالة." },
      { npc: "2) مدرب السحرة (فتحة شجرة 솟아오른나무 1)", pick: "✅ «أريد دخول ساحة الاختبار (시험장으로 들어가겠습니다)»", note: "هيدخلك الغرفة تجمع 30 Dark Marble من الوحوش ← ارجعله تاخد Proof of Hero!" },
      { npc: "3) Grendel — ⚠️ أخطر اختيار دائم في اللعبة!!", pick: "✅ «위자드 (썬, 콜) / Wizard (Ice/Lightning)» — الثلج والبرق!", note: "❌ إوعى تختار 위자드(불,독) (Fire/Poison) أو 클레릭 (Cleric) بالغلط — التحول دائم ومش بيتبدّل!" }
    ],
    steps: [
      "أول ما توصل Lv.30 وتتأكد إن الـ **Remaining SP = 0**، كلم **Grendel** في مكتبة Ellinia وخد رسالة التوصية (متخافش: في الأول بيديك الرسالة).",
      "اخرج من **البوابة الشمالية فوق** في Ellinia ← ادخل **솟아오른나무 1** (خريطة الشجرة العمودية اللي فيها Elmos فوق!) ← في الدور التاني ادخل فتحة الشجرة واضغط (↑) تكلم مدرب السحرة!",
      "ادخل غرفة الاختبار واقتل وحوش Cold Eye / Horned Mushroom لحد ما تلم **30 Dark Marble** ← اخرج خد **Proof of Hero** ← ارجع لـ Grendel في المكتبة واختار **Wizard (Ice/Lightning / 썬,콜)**!",
      "أهم نصيحة في 2nd Job: **Teleport 1 → MP Eater 1 → Thunderbolt 30 (MAX الأول!)** عشان تحوّل نفسك لأسرع Mobber!"
    ]
  },
  {
    id: "q-subani-gfa60",
    stageId: "stage-2",
    level: "Lv.36",
    title: "أفضل كويست فلوس ببلاش: Subani's Legacy (GFA 60% مؤكد!)",
    krTitle: "수바니의 유산: 발견 (장공 60% 확정!)",
    npc: "John Barricade (존 바리케이드)",
    location: "New Leaf City (NLC) ← عبر المترو في Kerning City! → Stronger Room (신의 방)",
    priority: "ربح 5~6.5M ميزو صافي!",
    priorityType: "must",
    materials: ["صفر تكلفة! قتل بس: 50 Killa Bee + 30 Mighty Maple Eater + 40 Fire Tusk (في Fire Room اللي ناقص)"],
    rewards: ["**Gloves for Attack 60% (مضمون 100%!)** تبيعه بـ 5~6.5M في 2026!", "8,500 EXP — بيمول لك Yellow Umbrella + Eisen + حلق +5 M.ATT!"],
    steps: [
      "روح محطة مترو Kerning City ← اشتري تذكرة **NLC** ← اركب القطار.",
      "في NLC كلم **John Barricade** وخد المرحلة الأولى فقط (**수바니의 유산: 발견**).",
      "ادخل Stronger Room (신의 방) واقتل المطلوب بـ Thunderbolt (وانقز Fire Room لو Fire Tusk ناقص) ← ارجع خد **GFA 60%** وبيعها في السوق بربح 100%!"
    ]
  },
  {
    id: "q-dolls-house-scroll60",
    stageId: "stage-2",
    level: "Lv.33–35",
    title: "Doll's House (Ludibrium) — سكرول سلاح 60% مجاني!",
    krTitle: "장난감 병정의 호두 (25) → 인형의 집 (30) → 만능 시계 태엽 (33)",
    npc: "Delv (델브) و Olson (올슨) في Eos Tower 100F",
    location: "Ludibrium → Eos Tower 100F (سلاح 60% اختياري من أي نوع)",
    priority: "مربح جداً بـ 10 دقائق!",
    priorityType: "must",
    materials: ["20 Tasty Walnut (맛있는 호두 — من Black Ratz في Eos 94~96F، خد بالك مش Hard Walnut!)", "1 Clock Pendulum من البيت الحقيقي فقط", "1 Master Clockwork من Tick-Tock في Lost Time <1> (Lv.33+)"],
    rewards: ["حذاء Lv.30", "**Weapon ATT / M.ATT Scroll 60% باختيارك** (اختار Claw 60% أو Wand/Staff 60% لو سعرهم أعلى أو لاستعمالك!)"],
    image: "assets/blog/957_5.png",
    imageCaption: "فرق مقالة 957: البيت الحقيقي أكرِة بابه مدورة ومكعّبة ولامعة — الغلط مسطّح وباهت (تطرد لو ضربته!)",
    steps: [
      "1) عند 100F كلم **Delv** ← انزل 94–96F هات **20 Tasty Walnut** ← سلّمهم (تكسب شوز Lv.30).",
      "2) خد Doll's House وادخل عبر **Olson**. جوه الخريطة **اوعى تضرب وحوش أو تستخدم Teleport كثير** — دور بس على البيت اللي أوكرة بابه مدوّرة بارزة (الصورة المرفقة) واضربه **Normal Attack (Ctrl)**!",
      "3) لمّ الـ Clock Pendulum وسلمه لـ **Mark** جوه الماب ← عند Lv.33+ كلم **Olson** برا ← انزل **Lost Time 1** اقتل Tick-Tock وهات ترس ← ارجع اختار سكرول سلاح 60%!"
    ]
  },
  {
    id: "q-dr-kim-message",
    stageId: "stage-2",
    level: "Lv.35",
    title: "مهمة Dr. Kim و الـ Fame في Omega Sector",
    krTitle: "김박사의 전언 / 오메가 섹터 인기퀘 묶음 (+7 Fame)",
    npc: "Dr. Kim (김박사) ← Chief Stan (Henesys)",
    location: "Eos Tower 1F → Omega Sector (지구방위본부) ↔ Boswell Field 2·3",
    priority: "+7 Fame (تقدر تلمهم بعدين أو مع Marcel)",
    priorityType: "opt",
    materials: ["تبدأ برسالة Chief Stan في Henesys → Dr. Kim → Huni في Boswell 3 → Zeno/Sleepyhead"],
    rewards: ["+7 Fame مجموع منطقة Omega Sector", "EXP جيدة في Lv.35–42"],
    image: "assets/blog/1445_1.jpg",
    imageCaption: "موقع Dr. Kim في برج التحكم في Omega Sector (أسفل Eos Tower)",
    steps: [
      "لما تنزل Eos Tower عشان كويست Marcel أو لفل 35، انزل لحد 1F في Omega Sector وكلم **Dr. Kim** (لازم تكون واخد الرسالة من **Chief Stan** في Henesys الأول!).",
      "كمّل كويستات Boswell Field 2·3 و Antidote تجمع +7 Fame في رحلة واحدة قبل ما ترجع Eos Tower بـ Activation Scroll."
    ]
  },
  {
    id: "q-jane-gfa",
    stageId: "stage-2",
    level: "Lv.40",
    title: "Alchemist Jane 1–3: ربح 1.8~6M + فتح متجر Elixir في Lith Harbor!",
    krTitle: "연금술사 제인 1~3 (장공 10% or 60%)",
    npc: "Jane (제인) في Lith Harbor",
    location: "Lith Harbor (محتاج تجهز الخامات مسبقاً من El Nath/Ellinia!)",
    priority: "مربح جداً + متجر بوشنات",
    priorityType: "must",
    materials: ["130 Strange Medicine (من Wraith/Malady في مترو/غابة)", "50 Experimental Frog (من Ligator/Croco)", "1 Pure Water (متجر/دروب)", "1 Moon Rock (تصنيع/سوق أو 2x Dragon Blood في مرحلة 3)"],
    rewards: ["**Gloves for Attack 10% أو 60%** (ربح 1.8M–6M بعد خصم ~400k خامات!)", "فتح متجر Jane (تبيع Power Elixirs رخيصة للمبتدئين!)"],
    steps: [
      "اشترِ أو فارِم الـ **130 Strange Medicine** (وانت في Red Light 2 / Subway B1 أو السوق) + **50 Frog** + **Moon Rock** قبل ما تكلمها.",
      "لو خلصت خطواتها الـ 3 بتاخد GFA 10% أو 60% تبيعه علطول وتكسب فرق صافي ضخم + فتح شوب البوشنات."
    ]
  },
  {
    id: "q-marcel-gfa",
    stageId: "stage-2",
    level: "Lv.30–40",
    title: "سلسلة Marcel في Eos Tower (سلاح 60% في خطوة 3 + GFA في خطوة 4!)",
    krTitle: "에오스탑의 평화 / 마르셀 연계 1~4",
    npc: "Marcel (마르셀) في Ludibrium (جنب محل البوشنات)",
    location: "Ludibrium ↔ Eos Tower 94F → 57~59F → 3F → 8F Hidden Tower",
    priority: "2 سكرولات بربح 2~6M!",
    priorityType: "must",
    materials: ["شراء 20 Eos Tower Activation Scroll (من كويست الدور 3 برا أو السوق)", "خطوة 1: 50 Trickster + 50 Black Ratz (94F)", "خطوة 2: 30 Tweeter + 30 Pink Saber (57–59F)", "خطوة 3 (Lv.35): 25 Block Golem + 15 King Block Golem (3F)", "خطوة 4 (Lv.40): 1 Rombard (8F Hidden Tower)"],
    rewards: ["خطوة 3: **Random Weapon Scroll 60%** (مضمون!)", "خطوة 4: **Gloves for Attack 10% أو 60%!**", "+50 White Potion Pills + 50 Mana Elixir Pills + 50 Elixirs"],
    steps: [
      "جهّز 20 Activation Scroll عشان متمشيش البرج 100 دور على رجلك! تفعّل الأحجار عند 71F و 41F و 1F.",
      "عند Lv.40: روح دور **8F Hidden Tower** اقتل Rombard (1 بس — فيه مسافة ضرب بـ Thunderbolt من المنصات) ← خد الجائزة التانية!"
    ]
  },
  {
    id: "q-icarus-cape-42",
    stageId: "stage-2",
    level: "Lv.42",
    title: "Icarus's Hang Glider (Icarus Cape 1 أو 2 بـ +10 Speed!)",
    krTitle: "이카루스의 행글라이더 (Lv.42 — 이속 +10 이카망)",
    npc: "Icarus (이카루스) في Kerning City",
    location: "Kerning City ↔ Ant Tunnel / Orbis (50 Crocodile Skin + 100 Wooden Mask)",
    priority: "أساسي: +10 Speed للساحر!",
    priorityType: "must",
    materials: ["50 Alligator Skin / Crocodile Skin", "100 Wooden Mask / Tablecloth (حسب المرحلة الأخيرة بعد Witchgrass/Wings — راجع النص جوه اللعبة قبل تجميع الخشب)"],
    rewards: ["Icarus Cape عشوائي: **Speed +10 (الأفضل للتلفيل!)** أو Jump +5 أو Avoid +15"],
    steps: [
      "بعد ما تخلص تمهيد Icarus + الـ 3 خطوات عند Lv.37، بتفتح في Lv.42 آخر خطوة للحصول على الكاب.",
      "لو طلعلك Icarus (Speed +10) ألبسه لحد Lv.60+ مع Eisen Speed 100% — الساحر مع Teleport + سرعة مشي عالية بيعمل Spawn Cycle ضعف الباقي!"
    ]
  },
  {
    id: "q-sakura-gfa10",
    stageId: "stage-2",
    level: "Lv.30–45",
    title: "Sakura في Showa Town (سكرول سحر Wand/Staff 10% + GFA 10% مضمون!)",
    krTitle: "사쿠라와 곰인형 (30) / 고양이 (40) / 물개 인형 (45 — 장공 10% 확정!)",
    npc: "Sakura (사쿠라) في Showa Town",
    location: "Spinel → Zipangu (Mushroom Shrine) ← امشي يمين لـ Showa Town",
    priority: "Wand/Staff 10% + GFA 10% مؤكد!",
    priorityType: "must",
    materials: ["Lv.30 (곰인형): 50 Teddy's Cotton (من Brown Teddy في Ludibrium)", "Lv.40 (고양이): 300 Fried Chicken + 1 Pet Food", "Lv.45 (물개 인형): 200 Baby Seal Plush (من Jr. Seal في Aqua Road أو السوق)"],
    rewards: ["Lv.30: **Random Wand/Staff M.ATT 10% Scroll!**", "Lv.45: **Gloves for Attack 10% (مضمون 100% — بيعه بـ 1.9~2.3M!)**"],
    steps: [
      "وانت بتلفّل في Ludibrium Brown Teddy / Sky Terrace اجمع 50 **Teddy's Cotton (곰인형 솜뭉치)**.",
      "لما تجيب 200 Baby Seal Plush (أو تشتريهم رخيص من السوق بـ ~250k) روح **Showa Town** مرة واحدة وخلّص التلات كويستات عند Sakura (+ تقدر تشتري Golden Staff بـ 2M لو عايز في Lv.51)!"
    ]
  },
  {
    id: "q-lisa-bluemoon",
    stageId: "stage-2",
    level: "Lv.40–45",
    title: "مجموعة Orbis: حلق Blue Moon (Lisa) + حماية +5 Fame!",
    krTitle: "리사의 특수 치료제 (+5 Fame) · 블루문 이어링",
    npc: "Lisa (리사) & Eric في Orbis",
    location: "Orbis Village & Orbis Park (Cloud Park)",
    priority: "+5 Fame + حلق Lv.40",
    priorityType: "opt",
    materials: ["Star Pixie / Lunar Pixie / Luster Pixie Pieces حسب طلب Lisa و Eric"],
    rewards: ["+5 Fame من Lisa", "Pet Speed Scroll", "حلق Blue Moon من سلسلة Orbis (ممتاز لو مكملتش 100% في حلق Lv.20)"],
    steps: [
      "أول ما توصل Orbis عند Lv.40+ افتح كويستات Lisa (+5 Fame)، Eric، Spiruna (+1 Fame)، و Nero (+1 Fame) عشان تجمع +8~9 Fame في المشوار الواحد!"
    ]
  },

  // =========================================================================
  // STAGE 3: Lv.45 - Lv.70
  // =========================================================================
  {
    id: "q-mulung-combo",
    stageId: "stage-3",
    level: "Lv.50–60",
    title: "كومبو Mu Lung الذهبي: 193,000+ EXP + 45 Melting Cheese + Fresh Spirit Soup (+10 M.ATT!)",
    krTitle: "무릉도원 Lv.55~60 퀘스트 콤보 (신선탕 + 도공 + 노공 + 천도)",
    npc: "Do Gong (도공) · No Gong (노공) · Han Tae Soo · Tae Sang",
    location: "Mu Lung Temple ← Orbis Station <Crane> (6,000 ميزو) أو من Herb Town",
    priority: "مكسب أكل + Cheese + +10 M.ATT!",
    priorityType: "must",
    materials: ["55–60 واحد: 14 Bear Foot (10 لـ Cheongungtang + 4 لـ Sinseontang)", "10 Old Paper Sheets / Book Pages + 5 Cat Souls (Myo-Seon)", "10 Broken Deer Horns + 10 Bellflowers (100yr) + 10 Ginseng Extract + 6 Snake Leather", "100 Peach Seeds (احتفظ بـ 50 زيادة لكويست Lv.71!)"],
    rewards: ["**~271,560 EXP إجمالي** من الكومبو", "**45 Melting Cheese** (أغلى وأهم MP Potion في الـ 3rd Job — 4,000 MP الواحد ببلاش!!)", "**5 Fresh Spirit Soup (신선탕 — +10 M.ATT لمدة 15 دقيقة!!)**"],
    steps: [
      "اقبل الـ 4 كويستات مع بعض عند Do Gong و No Gong و Han Tae Soo في نفس الدقيقة!",
      "1) **도공의 가르침 1~3 (Lv.55)**: هات الصفح + اقتل 20 Myo-Seon → 100 Book Ghost + 100 Myo-Seon = **116,800 EXP + 30 Melting Cheese**!",
      "2) **노공의 시험 (Lv.60)**: قتل 100 Grizzly + 100 Panda Bear = **56,160 EXP + 15 Melting Cheese**!",
      "3) **신선탕 만들기 (Lv.60)**: يديك 5 شربة بتدي **+10 M.ATT لمدة 15 دقيقة** لكل شربة (ممتازة لبوسات و 3rd Job)!",
      "4) **천도 과수원 (Lv.60)**: 50 Monkey + 100 Peach Seeds (واجمع 50 زيادة من دلوقتي عشان Lv.71)!"
    ]
  },
  {
    id: "q-alcaster-book",
    stageId: "stage-3",
    level: "Lv.55–60",
    title: "كتاب Alcaster (El Nath) — فتح متجر All Cure & Summoning/Magic Rocks!",
    krTitle: "알케스터와 암흑의 크리스탈 (고대의 책 퀘스트)",
    npc: "Alcaster (알케스터) في سوق El Nath",
    location: "El Nath ↔ Orbis Tower 16F/B2 ↔ Victoria Island ↔ Shammos ↔ Dead Mine (تعاون أو جاهز!)",
    priority: "لازم تعمله في Lv.60 عشان Magic Rock!",
    priorityType: "must",
    materials: ["**البيكسيات:** 100 Star Pixie's Piece + 50 Lunar + 30 Luster", "**El Nath:** 100 Hector's Tail + 100 White Fang's Tail + **3 Werewolf's Claw** (اشتريهم أحسن!)", "**كريستالات مصهورة عند Bogen:** 2 Power + 2 Wisdom + 2 DEX + 2 LUK (يعني 20 Ore لكل نوع!)", "**خطوة 60:** 1 Dark Crystal (10 Ores) + **1 Star Rock** (10 Ores من 9 أحجار مختلفة عند Bogen!)"],
    rewards: ["فتح متجر Alcaster للأبد: **All Cure (400 ميزو)** · **Magic Rock (4,000–5,000 ميزو لـ 4th Job!)** · **Summoning Rock (لـ Ifrit لاحقاً!)**", "Cape Scroll 60% + EXP قوية"],
    image: "assets/blog/775_1.png",
    imageCaption: "مسار Alcaster في El Nath — جهّز الـ 8 Crystals و الـ Star Rock الأول عشان توفر نص السفر!",
    steps: [
      "قبل ما تبدأ: صهور عند Bogen في سوق El Nath: **2 Power + 2 Wisdom + 2 DEX + 2 LUK + 1 Dark Crystal + 1 Star Rock**!",
      "حذاري تسافر بالأحجار الخام (Ores) لمدربين Victoria! بياخدوا **Refined Crystals فقط**.",
      "لو Werewolf صعب في Lv.55–60 اشتري الـ 3 Werewolf's Claws من السوق رخيص وكمل للـ **Book of Ancient** في Lv.60 ← ارجع للخاتمة عند 60 عشان تفتح شوب All Cure و Magic Rock!"
    ]
  },
  {
    id: "q-shammos-resurrection",
    stageId: "stage-3",
    level: "Lv.50–65",
    title: "⚠️ تحذير خطير: Shammos (تخسّر -2 Fame!) أو مهمة السكيب!",
    krTitle: "샤모스의 부활 (경고: 인기도 -2 감소!)",
    npc: "Shammos (샤모스) في El Nath (تحت الأرض عند المستر)",
    location: "El Nath Chief's Residence (القبو)",
    priority: "تحذير: بيخصم -2 Fame!",
    priorityType: "warn",
    materials: ["طلباته فيها جمع أشياء للشرير Shammos"],
    rewards: ["EXP بسيطة لكن **يخصم -2 Fame** في النهاية!"],
    steps: [
      "ماتخدش كويستات Shammos لو عايز تحافظ على الـ Fame بتاعك لأن خيانته بتنقص **-2 Fame**!"
    ]
  },
  {
    id: "q-charlie-exchange",
    stageId: "stage-3",
    level: "Lv.40–70",
    title: "تبادل السرجنت Charlie (تبديل 100 Etc مقابل Scrolls 10% + Earring INT 10%!!)",
    krTitle: "찰리중사 전리품 100개 교환 (네펜데스/주니어 불독 → 귀지 10%!)",
    npc: "Sergeant Charlie (찰리중사)",
    location: "Orbis Station / طريق دخول المحطة",
    priority: "مكسب من الدروب الزيادة",
    priorityType: "opt",
    materials: ["أي 100 Etc من قائمة الـ 25 وحش المذكورين تحت في الجدول الكامل!"],
    rewards: ["**Nependeath's Seed / Jr. Bulldog Fang → Earring INT 10%!**", "**Luster Pixie Sun Piece → Cape INT 60%!**", "**Werewolf's Claw → GFA 10%!**"],
    steps: [
      "متبيعش دروبات Orbis/El Nath للـ NPC! لو مجمع 100+ من أصناف زي Nependeath Seed أو Luster Sun Piece أو Hector Tail بدّلهم عند Charlie.",
      "راجع جدول Charlie الكامل في الأسفل (أو افتحه قبل ما تشترى كميات — نسبة السكرول ~1% حسب التجربة)."
    ]
  },
  {
    id: "q-poisonous-mist-pq",
    stageId: "stage-3",
    level: "Lv.45–65",
    title: "Forest of Poisonous Mist PQ (독안개의 숲) — حلق Altaire Lv.55 & أرباح!",
    krTitle: "독안개의 숲 파티 퀘스트 (Lv.45~65)",
    npc: "Altaire Camp NPCs (Ellin Forest)",
    location: "Ludibrium Helios Tower (مكتبة الـ 100F) → Ellin Forest → Altaire Camp",
    priority: "كويست Altaire + EXP في Lv.45–55",
    priorityType: "opt",
    materials: ["Party 4 أشخاص بين Lv.45 و Lv.65"],
    rewards: ["**Altaire Earrings** (تترقى لحد Lv.60 في السلسلة)", "EXP سريعة من Lv.45 لحد Lv.55 بدون صرف بوشنات كتير!"],
    steps: [
      "بتوصّلها من قاع Helios Tower في Ludibrium ← ادخل مكتبة الزمن توصل Ellin Forest.",
      "بـ **Thunderbolt 30 + Cold Beam 30** بتشيل موجات الوحوش جوه الـ PQ بكل سهولة!"
    ]
  },

  // =========================================================================
  // STAGE 4: Lv.70 - Lv.85
  // =========================================================================
  {
    id: "q-3rd-job-mage",
    stageId: "stage-4",
    level: "Lv.70",
    title: "التحول التالت: Ice/Lightning Mage (Grendel Clone 90k HP + امتحان الـ 60 سؤال!)",
    krTitle: "3차 전직 — 메이지(썬,콜) · 사악한 기운의 숲 2 + 성스러운 돌",
    npc: "Robeira (로베이라) في El Nath → Grendel (하인즈) → Holy Stone في Sharp Cliff 2",
    location: "El Nath Chief's Residence → Ellinia Evil Energy Forest 2 → El Nath Holy Ground",
    priority: "إجباري: تفتح Ice Strike & Ele Amp!",
    priorityType: "must",
    materials: ["Level 70 + 121 SP بتوع 2nd Job متوزعين (باقي = 0!)", "تحضير 2 Dark Crystal مصهورة (من 20 Dark Crystal Ore!)", "تذكرة Bullet Taxi بـ 45,000 ميزو (El Nath ← Ice Valley 2)"],
    rewards: ["Necklace of Strength + Proof of Wisdom", "**التحول التالت لـ Mage (I/L)** + 1 SP", "فتح **Element Amplification (+150%!)** و **Ice Strike (ضربة 6 وحوش!)**"],
    image: "assets/blog/552_2.png",
    imageCaption: "مكان Dimension Door (차원의 문) للسحرة: Ellinia → Evil Energy Forest 2 (사악한 기운의 숲 2) عاليمين!",
    dialogueChoices: [
      { npc: "1) Robeira (로베이라 في El Nath)", pick: "✅ «أريد تحدي امتحان التحول الثالث (3차 전직 시험)»", note: "لازم كل الـ 121 SP للـ 2nd Job متوزعة (SP = 0)." },
      { npc: "2) Grendel (في مكتبة Ellinia)", pick: "✅ «قبول اختبار القوة (힘의 시험)» ← وبعد قتل النسخة: تسليم Black Charm", note: "اقبل التحدي، ادخل Evil Energy Forest 2، اقتل Grendel Clone وخد Necklace of Strength." },
      { npc: "3) Jeff (제프 في Ice Valley 2)", pick: "✅ «أريد العبور إلى Sharp Cliff (날카로운 절벽으로 보내주세요)»", note: "من غير الحوار ده مع Jeff مش هتعدي السلم الجليدي! البس Eisen!" },
      { npc: "4) Holy Stone (설원의 성지 في Sharp Cliff 2)", pick: "✅ أعطِ «1 Refined Dark Crystal» ← حل الـ 5 أسئلة (استعمل تاب Tools Quiz هنا!)", note: "كل غلط بيتعوض بكريستال جديد — استخدم أداة Quiz 3rd Job عندنا عشان 5/5 من أول مرة!" },
      { npc: "5) Robeira (العودة لـ El Nath)", pick: "✅ تسليم Necklace of Wisdom ← «التحول إلى Mage (Ice/Lightning / 메이지(썬,콜))»", note: "بتاخد +1 SP و 5 AP وترجعلك قوة العنصر والـ Ice Strike!" }
    ],
    steps: [
      "1) روح El Nath Chief's Residence كلم **Robeira (로베이라)** ← انزل Victoria كلم **Grendel** في مكتبة Ellinia ← تاخد مهمة القوة!",
      "2) اخرج من بوابة Ellinia اليمين فوق ← **Evil Energy Forest 1 → Evil Energy Forest 2** ← ادخل الـ **Dimension Door** ← اقتل **Grendel Clone (Lv.80, 90,000 HP, يضرب Magic!)** (شغّل Magic Guard!) ← هات **Black Charm (검은 부적)** وسلمه لـ Grendel تاخد Necklace of Strength!",
      "3) ارجع **El Nath** ← اركب Bullet Taxi بـ 45k لـ Ice Valley 2 ← كلم **Jeff** ← امشي للـ **Sharp Cliff 2 (날카로운 절벽 2)** فوق يمين ← اضغط (↑) على الباب الخشبي تدخل **Holy Ground**!",
      "4) ادفع **1 Refined Dark Crystal** لـ Holy Stone وحل الـ **5 أسئلة** (استعمل أداة الـ Quiz الفورية في تبويب Tools هنا!) ← ارجع لـ **Robeira** ومبروك بقيت **3rd Job Mage**!"
    ]
  },
  {
    id: "q-kenta-mount",
    stageId: "stage-4",
    level: "Lv.70",
    title: "ركوب الوحش (Monster Riding + Hog & Silver Mane في Lv.120!)",
    krTitle: "몬스터 라이딩 (멧돼지 / 은갈기)",
    npc: "Kenta (켄타) في Aquarium Zoo",
    location: "Aqua Road: Aquarium (حديقة الحيوان) ↔ Leafre/Maple World",
    priority: "سرعة حركة 150–170% بين الخرائط!",
    priorityType: "opt",
    materials: ["في Lv.70: 20,000,000 ميزو + خامات Hog Mount (أو استنى لو الميزانية مش سامحة — Teleport يكفي لحد Lv.100+)"],
    rewards: ["Hog Mount (+150% Speed في Lv.70)", "Silver Mane Mount (+170% Speed في Lv.120!)"],
    steps: [
      "مكلف في Lv.70 (20M ميزو) — للساحر **Teleport 20 + Speed 100% Shoes + Icarus Cape** يغنيك تماماً لحد ما تبقى غني في Lv.100–120!"
    ]
  },
  {
    id: "q-mulung-70-fame",
    stageId: "stage-4",
    level: "Lv.71–77",
    title: "كنز Mu Lung المجاني: +32 Fame + 500,000 EXP (الناسك المنسي و الـ Yo-Gwae!)",
    krTitle: "잊혀진 선인 (71: +15 Fame) · 요괴선사 퇴치 (77: +17 Fame)",
    npc: "Do Gong / Han Tae Soo / وحوش الـ Tae-Ryun و Yo-Gwae",
    location: "Mu Lung (الحديقة والمنطقة الجبلية للغابة)",
    priority: "+32 Fame + 500,000 EXP!",
    priorityType: "must",
    materials: ["Lv.71 (잊혀진 선인): 10 Old Paper Sheets + 10 Broken Deer Horns + **50 Peach Seeds** (اللي شيلتهم من Lv.60!)", "Lv.77 (요괴선사): 100 Cat Plushie (고양이 인형) + قتل وحش Yo-Gwae-Seonsa"],
    rewards: ["Lv.71: **218,300 EXP + +15 Fame!**", "Lv.77: **281,700 EXP + +17 Fame!** (إجمالي **+32 Fame و 500,000 EXP**!)"],
    steps: [
      "عند Lv.71 كمل كويست **Forgotten Immortal (잊혀진 선인)** بالخامات اللي خزنتها واقتل Tae-Ryun ← تاخد **+15 Fame**!",
      "عند Lv.77 اشتري أو جمّع **100 고양이 인형 (Cat Doll)** واعمل كويست **요괴선사 퇴치** ← تاخد **+17 Fame** في ثواني!"
    ]
  },
  {
    id: "q-romeo-juliet-pq",
    stageId: "stage-4",
    level: "Lv.71–100",
    title: "Romeo & Juliet PQ (روميو وجولييت / 로미오와 줄리엣 — منقذ Lv.71–85!)",
    krTitle: "로미오와 줄리엣 파티 퀘스트 (Lv.71~100)",
    npc: "Romeo (مبنى Zenumist) / Juliet (مبنى Alcadno)",
    location: "Magatia: الغرفة السرية في النص (أو Dimensional Mirror)",
    priority: "أفضل بارتي في Lv.71–85",
    priorityType: "must",
    materials: ["Party 4 أفراد من Lv.71 لـ Lv.100", "سلاح/جير يسمح بمسح الـ Homunculus في مرحلة الدفاع"],
    rewards: ["أسرع EXP بالبارتي من Lv.71 لـ Lv.85 قبل فتح Ice Strike Max و Magatia/Dual Pirates", "Horus Eye Pendant (جائزة الـ 25 مرة — كويسة قبل Horntail!)"],
    image: "assets/maps/romeo_pq_render.png",
    imageCaption: "خريطة مرحلة المختبر في Romeo & Juliet PQ — الساحر بيمسح نص الغرفة بـ Ice Strike!",
    steps: [
      "في Lv.71–80 لما الـ Ice Strike لسه مش فُل و M.ATT بتاعك مش مكفي Red-Nose 2 أو Dual Pirates، خش Romeo & Juliet PQ.",
      "تفتح Horus Eye Pendant لو حبيب تجمعه أو كمل بس للـ EXP لحد Lv.82–85 وتطلع فوراً للـ Field Grinding!"
    ]
  },

  // =========================================================================
  // STAGE 5: Lv.85 - Lv.120
  // =========================================================================
  {
    id: "q-malaysia-targa",
    stageId: "stage-5",
    level: "Lv.80–90",
    title: "بوسات ماليزيا: كويستات Ram الـ 5 لدخول Targa & Scarlion (خوذة أقوى من Zakum!)",
    krTitle: "말레이시아 타르가·스칼리온 선행 퀘스트 5종 (Ram)",
    npc: "Ram (람) في Kampung Village",
    location: "Spinel → Malaysia → Kampung Village (أقصى اليمين)",
    priority: "مهم عند Lv.90–100 للخوذة!",
    priorityType: "must",
    materials: ["دروبات وحوش ماليزيا + تنفيذ مراحل Ram الـ 5 (متدرجة لحد Fantastical Theme Park / Spooky World)"],
    rewards: ["دخول قاعة **Targa / Scarlion Bosses**", "**Targa / Scarlion Helmet** (+18~20 All Stats & 10 Slots — بديل أعلى لـ Zakum Helmet قبل Chaos Zakum!)"],
    image: "assets/blog/1610_1.png",
    imageCaption: "موقع Ram و Spinel في قرية Kampung Village بماليزيا — مقالة 1610",
    steps: [
      "اول ما تنزل ماليزيا بـ 3k عبر Spinel ← امشي يمين عبر Muddy Banks توصل Kampung Village.",
      "اتكلم مع **Ram (람)** اقصى يمين القرية وابدأ الـ 5 كويستات وادمجهم وانت بتلفّل في **Fantasy Theme Park 3 (Baichrola Lv.87)** و **Spooky World Ent. (Gallopera Lv.94)**!",
      "لو خلّصتهم عند Lv.90–100 تقدر تحضر بوس Targa/Scarlion مع الناس وتاخد **Targa Hat (INT/LUK)**!"
    ]
  },
  {
    id: "q-malaysia-95-115",
    stageId: "stage-5",
    level: "Lv.95–115",
    title: "كويستات ماليزيا الفرعية (Lv.95–115): +10 Fame مجاناً عند Malek و 50 Power Elixir!",
    krTitle: "말레이시아 일반 퀘스트 (명성치 10 + 파엘 75개 + 올큐어)",
    npc: "Malek (말렉) · Chiwi (치위) · Nuri (누리) · Haliza (헐리자)",
    location: "Muddy Banks · Hibiscus Road 2 · Kampung Village",
    priority: "+10 Fame + 75 Power Elixir ببلاش!",
    priorityType: "opt",
    materials: ["Lv.95 Malek: 50 Chlorotrap + 100 Coconut / 50→150 Emo Slime + Leaves", "Lv.98 Chiwi: 100 Yellow Wig (Dark Fission)", "Lv.110 Haliza: 100 Flute (Charmer) + 50 Tall Hat (Latatula)"],
    rewards: ["**+10 Fame** من كويست Malek الثالث (모두 사라졌어요 Lv.95!)", "75 Power Elixir + 50 Ginger Ale + 20 All Cure + Chaos/Mystery Scrolls!"],
    steps: [
      "أسهل جزء عند **Lv.95** في Muddy Banks عند **Malek**: خلّص الـ 3 كويستات السريعة على Chlorotrap و Emo Slime تاخد **+10 Fame** فورياً!",
      "كمل باقي كويستات Chiwi و Haliza وانت بتعدي هناك عشان تاخد 75 Power Elixir و 20 All Cure مجاناً."
    ]
  },
  {
    id: "q-nanuk-gfa10",
    stageId: "stage-5",
    level: "Lv.95",
    title: "كويست طبخ Nanuk في Aquarium — GFA 10% مضمون بربح 2M+!",
    krTitle: "나누크의 요리재료 (Lv.95 — 장공 10% 확정!)",
    npc: "Nanuk (나누크) في جزيرة Whale (شمال/غرب Aquarium)",
    location: "Aqua Road: Aquarium ↔ Deep Sea Gorge 1·2 (Squids & Sharks!)",
    priority: "ربح 2~2.4M أثناء تلفيلك في Squids!",
    priorityType: "must",
    materials: ["**150 Ink Bottle (먹물병)** — بتقع بسهولة جداً وانت بتلفّل في Squids (깊바협2)!", "**80 Cold Shark Fin (냉동포장 샥스핀)** — من Cold Shark في The Grave of a Wrecked Ship"],
    rewards: ["**Gloves for Attack 10% (مضمون 100%)** بـ 2~2.4M صافي!", "EXP محترمة على السريع!"],
    steps: [
      "وانت بتلفّل في **Deep Sea Gorge 2 (깊바협2)** عند Squids من Lv.95–110، احتفظ بـ 150 Ink Bottle!",
      "انزل لـ Shark/Cold Shark خد 80 Fin (أو اشتري الفينز لو غاليين رخيص في السوق) وسلمهم لـ Nanuk تاخد **GFA 10% مضمون**!"
    ]
  },
  {
    id: "q-tot-roadclear",
    stageId: "stage-5",
    level: "Lv.90–145+",
    title: "طريق الـ 999 في Temple of Time (Memory → Regrets → Oblivion 1–5 + Beyond Memory ☆!)",
    krTitle: "시간의 신전 길뚫기 (각 맵 999마리 처치)",
    npc: "Temple Keeper (신전 관리인) & Gatekeepers في كل محطة",
    location: "Leafre → Corba (تحول لتنين) → Temple of Time Entrance",
    priority: "إجباري لفتح أسرع خرائط في اللعبة (후3·4 / 망1·2·4)!",
    priorityType: "must",
    materials: ["Level 90–145 حسب المرحلة: قتل **999 وحش** بالترتيب في كل خريطة (Memory 1→5 ثم Regrets 1→5 ثم Oblivion 1→5) + Dodo / Lilynouch / Lyka!"],
    rewards: ["فتح بوابات Temple of Time (Regrets 3·4 في 3rd/4th Job و Oblivion 1·2·4 لـ Lv.200!)", "فتح أداة **Teleport Rock** و **Beyond Memory (☆)** في Oblivion 4!", "3x Maple/Secret Potions أو EXP من كل مرحله + فتح **Pink Bean** مستقبلاً!"],
    steps: [
      "سافر Leafre وكلم التنين **Corba (코르바)** على الشمال فوق يطيرك لـ Temple of Time.",
      "لازم تفتح الخرائط بالترتيب: خلّص Memory 1–5 في Lv.90–105 (سهلين جداً بالـ Ice Strike!) → ادخل **Road of Regrets 1–5** (تحتاج **143 Magic Acc** في Regrets 3!) → وبعد Lv.125–140 ادخل **Road to Oblivion 1–5** (**172 Magic Acc** لـ Oblivion 4!).",
      "مهم للساحر: احرص يكون معاك **2–3 أصدقاء (أو Priest/Hermit/Sair)** في خرائط 999 التانية أو اصرف 150k تذكرة Dodo/Lilynouch/Lyka في جروبات التلويث!"
    ]
  },
  {
    id: "q-papulatus-fame",
    stageId: "stage-5",
    level: "Lv.90–120",
    title: "سلسلة Papulatus +30 Fame (أعلى كويست Fame في اللعبة كلها!)",
    krTitle: "파풀라투스 연계 최종 완료 (+30 Fame)",
    npc: "Flo (플로) · Ghosthunter Bob · Al in Deep Ludibrium Clocktower",
    location: "Ludibrium: Path of Time → Origin of Clocktower",
    priority: "+30 Fame دفعة واحدة!",
    priorityType: "opt",
    materials: ["Tachion · Mysterious Powder · Piece of Crack + اللعب/القتل في Papulatus Clocktower (2 يومي)"],
    rewards: ["**+30 Fame** عند تسليم التقرير النهائي بعد قتل Papulatus!", "Ludibrium Cape / Drops من Papulatus"],
    steps: [
      "فخ مشهور من مقالة 1175: الـ Piece of Crack مابتديكش الـ +30 Fame لوحدها! لازم تاخد Medal of Ludibrium وتقتل **Papulatus** مع بارتي وترجع تسلّم الكويست الأخير للـ NPC!"
    ]
  },

  // =========================================================================
  // STAGE 6 & 7: Lv.120 - Lv.200
  // =========================================================================
  {
    id: "q-4th-job-archmage",
    stageId: "stage-6",
    level: "Lv.120",
    title: "التحول الرابع: Arch Mage Ice/Lightning (ابدأ بـ Robeira في El Nath مش Gritto!)",
    krTitle: "4차 전직 — 아크메이지(썬,콜) · 사제의 숲(그리토) & 비밀의 주술서(44층 미르겔)",
    npc: "Robeira (El Nath) → Gritto (Forest of the Priest) → Mirgel (Eos 44F) / Tatamo (Leafre)",
    location: "El Nath → Leafre Valley of the Antelope (فوق يمين الشجرة!) → Eos 44F (لو 10M)",
    priority: "إجباري لـ Blizzard & Chain Lightning & Big Bang!",
    priorityType: "must",
    materials: ["Level 120 + كل نقط 151 SP بتوع 3rd Job متوزعة (باقي = 0!)", "حل 1: **10,000,000 ميزو** لشراء **Secret Spell Scroll** من Mirgel (Eos Tower 44F)", "حل 2 (مجاني): قتل **Manon** (Heroic Pentagon) + **Griffey** (Heroic Star)"],
    rewards: ["التحول لـ **Arch Mage (Ice/Lightning / 아크메이지(썬,콜))** + 3 SP!", "فتح شجرة السكيلات الرابعة (+10x قوة في الصيد والـ Farm!)"],
    image: "assets/blog/1377_3.png",
    imageCaption: "خريطة Mirgel في Eos Tower 44F (انتبه 44F مش 66F!) لشراء Secret Spell Scroll بـ 10M ميزو",
    dialogueChoices: [
      { npc: "1) Robeira (في El Nath أولاً عند Lv.120)", pick: "✅ «طلب توصية التحول الرابع (4차 전직 추천서)»", note: "⚠️ لو رحت Leafre قبل كلام Robeira، الشجرة مش هتديك التحول!" },
      { npc: "2) Mirgel (في Eos Tower 44F) — اختيار الـ 10M الذكي", pick: "✅ شراء «Secret Spell Scroll (비밀의 주술서)» بـ 10,000,000 ميزو", note: "البديل المجاني هو قتل Manon & Griffey بنفسك — بس الـ 10M بتخلص في 3 دقايق!" },
      { npc: "3) Tatamo (عمدة Leafre)", pick: "✅ «استبدال Secret Spell Scroll (비밀의 주술서 교환)» → Heroic Pentagon & Star", note: "إوعى تطلع لـ Gritto بالسكرول نفسه — لازم تبدّله عند Tatamo الأول!" },
      { npc: "4) Gritto (그리토 في Forest of the Priest)", pick: "✅ «التحول إلى Arch Mage (Ice/Lightning / 아크메이지(썬,콜))»", note: "بعد التحول بيتفتحلك فورا Chain Lightning 1 و Mana Reflection 1 و Maple Warrior & Hero's Will!" }
    ],
    steps: [
      "1) **تحذير مقالة 1375:** متسافرش Leafre فاضي! روح الأول El Nath Chief's Residence كلم **Robeira** خد خطاب التوصية!",
      "2) روح Leafre ← امشي لـ **Valley of the Antelope (산양의 골짜기)** ← اطلع أعلى شجرة الخشب فوق يمين (صورة 1375_2) ادخل **Forest of the Priest** ← كلم **Gritto (그리토)**.",
      "3) لو هتشتري **Secret Spell Scroll (10M)**: سافر Ludibrium ← انزل Eos Tower **44F** (استعمل Activation Scroll في 41F توصل في ثانية!) ← اشتريها من **Mirgel** ← **ارح لـ Tatamo عمدة Leafre بدّلها** بـ Heroic Pentagon + Heroic Star (اوعى تروح لـ Gritto بيها مباشرة!)",
      "4) ارجع لـ **Gritto** في Forest of the Priest سلّم الأيقونتين ← مبروك بقيت **Arch Mage (I/L)**!"
    ]
  },
  {
    id: "q-4th-mage-skills",
    stageId: "stage-6",
    level: "Lv.120+",
    title: "مهمة فتح Blizzard (블리자드) + Chain Lightning & Mana Reflection & Big Bang!",
    krTitle: "4차 스킬 퀘스트: 샤모스의 과거 → 블리자드(늑대의 심장) & 빅뱅/체라 북",
    npc: "Robeira → Wiz (Helios) → Grendel → Shammos (El Nath)",
    location: "El Nath Chief Residence ↔ Helios Tower Library ↔ Ellinia",
    priority: "إجباري لفتح Blizzard (سلاح الفارم والـ Leech!)",
    priorityType: "must",
    materials: [
      "**Chain Lightning & Mana Reflection:** يفتحان تلقائياً بالتحول الرابع (بس محتاجين Mastery Book 20/30 من السوق/البوسات)!",
      "**لـ Blizzard (تمهيد Shammos + كتاب السكيل):** كلام متبادل مع Robeira / Wiz / Grendel / Shammos + تسليم **Wolf's Heart (늑대의 심장)** (نادر جداً من Lycanthrope — اشتريه من السوق أسرع بمراحل!)",
      "**Big Bang (20/30):** يفتح بالـ Mastery Books فقط (من Pianus / Dark Wyvern / السوق — لبارتي 깊바협2!)",
      "**Magic Rocks:** من شوب Alcaster في El Nath بـ 4k–5k ميزو"
    ],
    rewards: [
      "**Blizzard (블리자드):** أقوى ضربة شاشة للـ Solo و Regrets 3 و Oblivion 4 و Leech!",
      "**Chain Lightning:** ضرب حتى 6 وحوش متصلين بدون حرق مانا Blizzard",
      "**Big Bang 20 + 940 M.ATT:** شرط دخول بارتي 깊바협2 السريع!"
    ],
    image: "assets/blog/1375_2.png",
    imageCaption: "شجرة Forest of the Priest أعلى Valley of the Antelope (للمهمات عند Gritto)",
    dialogueChoices: [
      { npc: "1) Robeira (في El Nath Market/Chief Residence)", pick: "✅ «أسأل عن ماضي Shammos (샤모스의 과거 / روبيرا الكتاب)»", note: "ده شرط إجباري قبل ما Shammos يفتحلك مهمة مهارات الـ 4th Ultimate!" },
      { npc: "2) Wiz (مكتبة Helios Tower بـ Ludibrium) & Grendel (Ellinia)", pick: "✅ «أعطني الكتاب / التحقيق في سر Shammos» ثم ارجع كذا مرة بين Grendel و Shammos", note: "خلّص كل حوارات الـ 'أكمل الاستماع' عند Shammos لحد ما يطلب قلب الذئب." },
      { npc: "3) Shammos (في El Nath Chief Residence)", pick: "✅ تسليم «Wolf's Heart (늑대의 심장)» ← مبروك فتح Blizzard!", note: "تقدر تشتري Wolf's Heart من الماركت/메랜지지 بدل ما تضيع ساعات على Lycanthrope!" }
    ],
    steps: [
      "أول ما تتحول Arch Mage عند Gritto، بتلاقي **Chain Lightning** و **Mana Reflection** مفتوحين تلقائياً! (ارفعهم بالـ Mastery Books 20/30 لما يتوفروا).",
      "افتح **Blizzard** بسلسلة ماضي **Shammos**: كلّم **Robeira** (El Nath) ← سافر **Helios Tower Library** (Ludibrium) كلّم **Wiz** ← كلّم **Grendel** (Ellinia) ← ارجع لـ **Shammos** (El Nath) وبعد حوار الرايح جاي سلّمه **Wolf's Heart (늑대의 심장)**!",
      "للـ **Big Bang Lv.20/30** (عشان 깊바협2): بتشتري Mastery Book 20 & 30 من السوق (دروب Pianus/Dark Wyvern) وتفتحه مباشرة!",
      "اشتري رزمة **Magic Rocks** من Alcaster في El Nath (محتاجه للـ Summons والـ Infinity/Will)."
    ]
  },
  {
    id: "q-4th-skill-icedemon-ifrit",
    stageId: "stage-6",
    level: "Lv.120+",
    title: "مهمات فتح Ice Demon ثم وحش النار Ifrit (이프리트 — مش Elquines!)",
    krTitle: "아이스 데몬 (고대의 빙석) → 이프리트 퀘스트 (타나토스 파티 필요!)",
    npc: "Gritto → Alcaster (El Nath) → Huckle (Orbis Tower) → Flo (Ludi)",
    location: "Leafre (Blue Kentaurus) → El Nath → Orbis Tower → Ludibrium Thanatos",
    priority: "أساسي لضرب وحوش مناعة الثلج!",
    priorityType: "must",
    materials: [
      "**1) لفتح Ice Demon (شرط أساسي قبل Ifrit!):** Storybook **Frozen Book of Ice** (من Blue Kentaurus أو السوق) + **30 G.Phantom Watch Ice Pieces** + **2 Refined Orihalcon** + **1 Moon Rock**",
      "**2) لفتح Ifrit (بعد تعلم Ice Demon):** **50 Firebomb Flame** + **10 Red Kentaurus Flame** + **10 Small Fire Feather** (Blood Harp) + معادن مصهورة (Orihalcon / Adamantium / Mithril)",
      "**⚠️ شرط غرفة Thanatos:** لازم معاك **ساحر 4th Job تاني في البارتي** (Fire/Poison أو I/L) عشان تدخلوا بوابة Thanatos سوا!"
    ],
    rewards: [
      "فتح مهارة **Ice Demon** (تحويل مناعة وحش أو إبطاء)",
      "فتح وحش الاستدعاء القوي **Ifrit (이프리트)** — بيضرب نار للوحوش المقاومة للثلج ويساعدك في Oblivion و Bosses!"
    ],
    dialogueChoices: [
      { npc: "1) Gritto (في Forest of the Priest)", pick: "✅ «أريد فك لغز كتاب الجليد (고대의 빙석 — بعد دروب Frozen Book)»", note: "هيبعتك لـ G.Phantom Watch تجيب 30 ثلجة + 2 Orihalcon + Moon Rock ← يفتح Ice Demon." },
      { npc: "2) Alcaster (El Nath) & Huckle (Orbis Tower)", pick: "✅ «بدء مهمة استدعاء عنصر النار المعاكس (Ifrit — بعد فتح Ice Demon)»", note: "ساحر الثلج I/L بياخد استدعاء النار **Ifrit** (ماتدورش على Elquines ده بتاع F/P!)." },
      { npc: "3) بوابة Thanatos (Ludi Lost Time)", pick: "✅ ادخل بـ Key مع شريك **4th Job Arch Mage** آخر في البارتي ← اقتلوا 2 Thanatos!", note: "لوحدك الباب مش هيفتح! هات صاحبك F/P أو I/L وادخلوا تخلصوها في 5 دقايق." }
    ],
    steps: [
      "جيب كتاب **Frozen Book of Ice (`얼어붙은 얼음의 책`)** من Blue Kentaurus (أو اشتريه من السوق) وكلم **Gritto** ← جمّع 30 Ice Piece من G.Phantom Watch + 2 Orihalcon + Moon Rock لتفتح **Ice Demon**.",
      "أول ما تتعلم **Ice Demon**، روح لـ **Alcaster** (El Nath) و **Huckle** (Orbis Tower) لبداية سلسلة **Ifrit** (خامات نار من Firebomb & Red Kentaurus & Blood Harp + معادن).",
      "وصل عند **Flo** في Ludibrium وجيب المفتاح من Gatekeeper ← اتفق مع أي **Arch Mage تاني** في نفس البارتي ادخلوا بوابة **Thanatos** واقتلوا الـ 2 Thanatos ← ارجع افتح **Ifrit**!"
    ]
  },
  {
    id: "q-4th-skill-infinity-mw-will",
    stageId: "stage-6",
    level: "Lv.120–140+",
    title: "مهمات حماية Tylus لـ Infinity + فك السحر Hero's Will + قاعدة MW 19!",
    krTitle: "인피니티 (타일러스 호위 10분) · 굳은 의지 (피아누스) · 용사19 절약법",
    npc: "Tylus (El Nath) · Cartion / Robeira (El Nath)",
    location: "El Nath Chief Residence ↔ Aqua Road (Pianus)",
    priority: "مهم جداً للـ Bosses و الـ Blizzard!",
    priorityType: "must",
    materials: [
      "**لـ Infinity:** كويست حماية NPC **Tylus (타일러스)** 10 دقايق من Lycanthropes (جيب معاك حد يساعدك أو اضرب Blizzard/Ice Strike)",
      "**لـ Hero's Will (`굳은 의지`):** **10 Refined Mithril** + **1 Pianus Miniature (`피아누스 미니어쳐`)** من بوس Pianus (أو اشتريه)"
    ],
    rewards: [
      "**Infinity (`인피니티`):** صفر استهلاك MP مؤقتاً + أقصى ضرر سحري",
      "**Hero's Will (`용사의 의지`):** يفك السحر/الـ Seduce القاتل في Horntail و Zakum & Pink Bean!",
      "**قاعدة Maple Warrior 19:** يدي **+10% All Stats** بالظبط زي Lv.20 — فتقدر توقف MW على 19 وتوفر نقط SP للـ Big Bang!"
    ],
    dialogueChoices: [
      { npc: "1) Tylus (타일러스 في El Nath Chief Residence)", pick: "✅ «أقبل حماية Tylus (타일러스를 호위한다)» — 10 دقايق", note: "احمي Tylus 10 دقايق جوه الغرفة من الوحوش عشان ميموتش وتاخد كتاب Infinity!" },
      { npc: "2) Cartion / Robeira (كويست 굳은 의지 لـ Hero's Will)", pick: "✅ تسليم «10 Refined Mithril + 1 Pianus Miniature»", note: "مهمة إجبارية لو هتدخل بوسات Horntail / Chaos Zakum / Pink Bean عشان تفك الـ Seduce!" }
    ],
    steps: [
      "**Infinity:** كلّم **Tylus** في مبنى El Nath واقبل مهمة الحماية ← هات صديق أو بارتي سريع يحمي Tylus لمدة 10 دقايق ضد موجات Lycanthropes ← خد كتاب **Infinity**.",
      "**Hero's Will:** خلّص كويست **굳은 의지** بتسليم **10 Refined Mithril** و **Pianus Miniature** (من بوس الكهف في قاع Aqua Road) لفتح فك السحر!",
      "**حيلة SP ذهبية:** **Maple Warrior** عند Lv.19 و Lv.20 الاتنين بيدوك +10% All Stats — ارفعه 19 فقط (أو حسب حد الماستري بوك) ووفّر نقط لـ Big Bang!"
    ]
  },
  {
    id: "q-cygnus-blessing",
    stageId: "stage-7",
    level: "شخصية Cygnus Lv.120",
    title: "Cygnus Blessing Lv.120: +24 M.ATT + 10% MaxHP·MaxMP مجاناً للحساب!",
    krTitle: "시그너스 기사단 120 링크 (여제의 축복 +24 마력 / +10% HP·MP)",
    npc: "Empress Cygnus في Ereve (شخصية Blaze Wizard / Wind Archer Lv.120)",
    location: "نفس الحساب (تفعيل Link / 여제의 축복 تلقائي)",
    priority: "ميزة فولاذية في باتش نوفمبر 2026!",
    priorityType: "opt",
    materials: ["تلفيل شخصية Cygnus Knight واحدة على نفس الحساب لـ **Lv.120** (توصية مقالة 1313: أي Cygnus تحبها)"],
    rewards: ["بونص **+24 M.ATT (أو ATT)** + **+10% MaxHP & MaxMP** لكل شخصيات الحساب (مما يعزز بيك عند Regrets/Oblivion & Deep Sea Gorge 2 بدون ميزو إضافي!)"],
    steps: [
      "حسب تحديث 16 نوفمبر 2026 (مقالة 1313): Cygnus Blessing (여제의 축복) لما تتقفل في شخصية Lv.120 على حسابك بتدي الساحر الرئيسي **+24 M.ATT و +10% HP/MP** فوق الـ Max!",
      "اعملها لما تحتاج تزود M.ATT أو تدخل 940 M.ATT كات على **깊바협2** أو تقلل حاجتك لـ Magic Guard في Neo Tokyo!"
    ]
  },
  {
    id: "q-evil-energy-forest",
    stageId: "stage-3",
    level: "Lv.50+",
    title: "خرائط ومهمات Evil Energy Forest 1·2 (مكان بوابة التحول التالت!)",
    krTitle: "사악한 기운의 숲 1·2 (멜러디 — 3차 전직 차원의 문)",
    npc: "Rowen / NPCs في Ellinia",
    location: "Ellinia شرقاً ← Evil Energy Forest 1 → 2",
    priority: "لازم تعرف طريقها قبل Lv.70",
    priorityType: "opt",
    materials: ["Malady's Experimental Frog & Strange Medicine (لو محتاجها لـ Jane أو Icarus)"],
    rewards: ["معرفة أسرع طريق لبوابة **Grendel Clone** في 3rd Job!", "دروبات Potion & Witch Grass"],
    image: "assets/blog/552_1.png",
    imageCaption: "خريطة الطريق السريع لـ Evil Energy Forest 1 و 2 من شرق Ellinia",
    steps: [
      "بوابة الماب موجودة أعلى يمين مدينة Ellinia: اخرج يمين تدخل Forest East ← كمل يمين/فوق لـ Evil Energy Forest 1 ← 2.",
      "لو لسه مش عارف الطريق استغل كويستات Ellinia/Jane عشان تتعود عليها قبل يوم التحول عند Lv.70!"
    ]
  }
];

// Full 25-Item Sergeant Charlie Exchange Table (Article 1130, verified Nov 2026)
window.IL_CHARLIE_TABLE = [
  // Orbis & Orbis Tower (10)
  { region: "Orbis", etcItem: "단단한 뿔 (Hard Horn)", scrollReward: "مفيش", normalReward: "Roasted Chicken 15 / Orange Pot 20 / Lemon 10 / Processed Wood 15 / Return Scroll 15", highlight: false },
  { region: "Orbis", etcItem: "스타픽시의 별조각 (Star Pixie Piece)", scrollReward: "Helmet DEF 10%", normalReward: "Orange Pot 30 / Blue Pot 20 / Animal Meat 40 / Wood 20", highlight: false },
  { region: "Orbis", etcItem: "플라이아이의 날개 (Flyeye Wing)", scrollReward: "Helmet DEF 10%", normalReward: "Orange Pot 30 / Blue Pot 20 / Meat 40 / Wood 20", highlight: false },
  { region: "Orbis", etcItem: "네펜데스의 씨앗 (Nependeath Seed)", scrollReward: "⭐ Earring INT 10% (مفيد للساحر!)", normalReward: "White Pot 15 / Blue Pot 25 / Lemon 15 / Processed Wood 30", highlight: true },
  { region: "Orbis", etcItem: "루나픽시의 달조각 (Lunar Pixie Piece)", scrollReward: "Shield DEF 10%", normalReward: "White Pot 20 / Mana Elixir 10 / Pure Water 5 / Dragon Skin 15 / Screw 5", highlight: false },
  { region: "Orbis", etcItem: "다크 네펜데스의 씨앗 (Dark Nependeath Seed)", scrollReward: "Topwear DEF 10%", normalReward: "White Pot 30 / Mana Elixir 15 / Salad 20 / Screw 5", highlight: false },
  { region: "Orbis", etcItem: "러스터픽시의 태양조각 (Luster Pixie Piece)", scrollReward: "⭐ Cape INT 60% (عالي السعر للساحر!)", normalReward: "White Pot 30 / Mana Elixir 15 / Salad 20 / Screw 5", highlight: true },
  { region: "Orbis", etcItem: "샐리온 / 라이오너 / 그류핀의 꼬리 (Tails 3x)", scrollReward: "Cape Physical DEF 10%", normalReward: "White Pot 30 / Mana Elixir 15 / Salad 20 / Screw 5", highlight: false },

  // El Nath & Dead Mine (15)
  { region: "El Nath", etcItem: "주니어 불독의 송곳니 (Jr. Bulldog Fang)", scrollReward: "⭐ Earring INT 10% (مفيد للساحر!)", normalReward: "All Cure 15 / Lemon 15 / White Pot 15 / Blue Pot 25 / Wood 30", highlight: true },
  { region: "El Nath", etcItem: "주니어 예티의 가죽 (Jr. Yeti Skin)", scrollReward: "Topwear DEF 10%", normalReward: "White Pot 30 / Mana Elixir 15 / Salad 20 / Wood 30 / Screw 5", highlight: false },
  { region: "El Nath", etcItem: "파이어봄의 불씨 (Firebomb Ember)", scrollReward: "Shoes Jump 10%", normalReward: "Mana Elixir 25 / Fat Hotdog 25 / Silver·Orihalcon Ore 8 / Gold Ore 3 / Dark Crystal·Diamond 2", highlight: false },
  { region: "El Nath", etcItem: "헥터의 꼬리 (Hector Tail)", scrollReward: "Overall DEX 10%", normalReward: "Wizard Elixir 10 / Warrior·Sniper Elixir 15 / Ancient Scroll 1", highlight: false },
  { region: "El Nath", etcItem: "다크 주니어 예티의 가죽 (Dark Jr. Yeti Skin)", scrollReward: "Overall DEF 10%", normalReward: "Long Hotdog 30 / Fat Hotdog 15 / Red Bean Porridge 30 / Fairy Wing 1", highlight: false },
  { region: "El Nath", etcItem: "좀비의 잃어버린 어금니 (Zombie Lost Tooth)", scrollReward: "Cape M.DEF 10%", normalReward: "All Cure 20 / Long Hotdog 30 / Mana Elixir 20 / Fairy Wing 1", highlight: false },
  { region: "El Nath", etcItem: "화이트팽의 꼬리 (White Fang Tail)", scrollReward: "Bottomwear DEF 10%", normalReward: "Mana Elixir 20 / Icicle 1 / Silver·Adamantium·Orihalcon Ore 7 / Ice Piece 1", highlight: false },
  { region: "El Nath", etcItem: "페페의 부리 (Pepe Beak)", scrollReward: "Shoes DEX 10%", normalReward: "Mana Elixir 20 / Steel·Bronze·Mithril Ore 7 / Gold Ore 2", highlight: false },
  { region: "El Nath", etcItem: "다크 페페의 부리 (Dark Pepe Beak)", scrollReward: "Shoes Jump 10%", normalReward: "Mana Elixir 20 / Silver·Orihalcon Ore 7 / Gold·Dark Crystal·Diamond Ore 2", highlight: false },
  { region: "El Nath", etcItem: "예티의 뿔 (Yeti Horn)", scrollReward: "Shoes Speed 10%", normalReward: "Mana Elixir 25 / Garnet·Aquamarine·Amethyst Ore 7 / Diamond Ore 2", highlight: false },
  { region: "El Nath", etcItem: "다크 예티의 뿔 (Dark Yeti Horn)", scrollReward: "Gloves DEX 10%", normalReward: "Mana Elixir 25 / Sapphire·Emerald·Opal Ore 7 / Dark Crystal Ore 2", highlight: false },
  { region: "El Nath", etcItem: "불독의 송곳니 (Bulldog Fang)", scrollReward: "⭐ Cape LUK 10% (غالي جداً — ممكن يكفي شروط LUK!)", normalReward: "Mana Elixir 25 / All Cure 20 / Red Bean Porridge 35 / Gem Ores 8 / Diamond 2", highlight: true },
  { region: "El Nath", etcItem: "웨어울프의 발톱 (Werewolf Claw)", scrollReward: "⭐ Gloves ATT 10% (أغلى دروب في 10%!)", normalReward: "Mana Elixir 30 / Icicle 1 / Topaz Ore 7 / Dark Crystal·Diamond Ore 2", highlight: true },
  { region: "El Nath", etcItem: "라이칸스로프의 발톱 (Lycanthrope Claw)", scrollReward: "Cape DEX 10%", normalReward: "Mana Elixir 30 / Icicle 1 / Topaz Ore 8 / Dark Crystal·Diamond Ore 3", highlight: false },
  { region: "El Nath", etcItem: "파이어독의 목걸이 (Firedog Collar)", scrollReward: "Cape HP 10% / Maple Stars", normalReward: "Mana Elixir / Topaz / Dark Crystal / Diamond Ores", highlight: false }
];

// Master Fame Route Summary (+92 Core Fame + Regional Additions up to +137!)
window.IL_FAME_SUMMARY = [
  { region: "Victoria Island (العاصفة الأساسية)", total: "+20 Fame", breakdown: "Rowen the Fairy 1~5 (+9) · Shumi 1~3 (+3) · Lost Wallet (+1) · Sabitrama (+1,+2) · Dances With Balrog House (+2) · Alphonse (+1) · Others (+1)" },
  { region: "Orbis & El Nath", total: "+9 Fame", breakdown: "Lisa Special Medicine (+5) · Bongdal 3 (+1) · Spiruna Food (+1) · Nero Gift (+1) · Alpha Platoon (+1)" },
  { region: "Ludibrium & Omega Sector", total: "+47 Fame", breakdown: "Papulatus Finale (+30!) · Dr. Kim + Huni + Sleepyhead + Antidote (+8) · Eos 60F Drums & 21F Repair (+6) · Shuri (+1) · Toy Factory (+1) · Soul Collector (+1)" },
  { region: "Aqua Road (Aquarium)", total: "+5 Fame", breakdown: "Stranded at Sea (+2) · Hughes New Research (+3)" },
  { region: "Ariant (Nihal Desert)", total: "+6 Fame", breakdown: "Zano's Request — Defeat Deo (+6 دفعة واحدة)" },
  { region: "إضافات تايلاند & Mu Lung & ماليزيا (الأحدث!)", total: "+45 Fame إضافية!", breakdown: "Thailand Guard Lv.10 (+3) · Forgotten Immortal Lv.71 (+15) · Yo-Gwae Lv.77 (+17) · Malaysia Malek Lv.95 (+10)!" }
];
