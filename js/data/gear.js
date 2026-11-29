window.IL_GEAR_DATA = {
  upgradePriority: [
    { step: 1, goal: "التوفير والأمان في البداية", item: "Wooden Wand + Pan Lid + حلق 5x INT 100% (+5 M.ATT)", rule: "بـ 175k عند Elmos (أو 170k عند Mirgel 44F) بتضمن +5 M.ATT ثابتة في الودن لحد Lv.40+! لأن باتش 28 أكتوبر صلّح Earring INT 100% عشان يدي +1 M.ATT!" },
    { step: 2, goal: "أقوى قفزة للـ All-INT الدائمة (Lv.40)", item: "Yellow Umbrella (+52 M.ATT, 0 LUK) + Icarus Cape", rule: "لو ماشي All-INT، المظلة الصفرا الدائمة (بتقع من Lunar Pixie في Cloud Park 4 أو من الماركت بأي وقت، بدون أي LUK!) بتعدي بيك لـ Lv.55–70 مرتاح!" },
    { step: 3, goal: "السرعة ومنع الزحلقة", item: "Eisen / Snowshoes + 5–7x Speed 100% + Bathrobe", rule: "عند Mirgel (44F) بـ 170k–238k بتاخد +5~7 Speed ومنع الزحلقة في El Nath. السرعة مع Teleport بتضاعف مكسب الـ Drops!" },
    { step: 4, goal: "قرار التحول لـ Normal-INT (Lv.50–70)", item: "Zakum Helmet (+15 All Stats) + حساب الميزانية", rule: "ماتقلّبش Normal-INT بحفظ Lv.77 أو LUK=Lv+3! اقلب بس لما تجيب Zakum Helm وسلاح جديد مجموعه (`M.ATT + INT - LUK المفقود`) يكسب سلاحك الحالي!" },
    { step: 5, goal: "حاجز 3rd Job (Lv.70–100)", item: "Evil Wings (68 LUK) → Raydon (78) → Kage (88)", rule: "هدفك في 3rd Job تكسر **626+ M.ATT** لـ Sky Nest 2 و **650+ M.ATT** لـ Red-Nose 2 عشان تجيب Ice Strike 2-hit kill!" },
    { step: 6, goal: "الـ End-Game (Lv.100–200)", item: "Crimson Arcanon (98) → Dragon (113) → Reverse Aeas Hand (123)", rule: "استغل باتش 27 أكتوبر (2 Pendant Slots: Horntail Necklace +22 + Naricain +5 = +27 All Stats) واصنع Reverse Aeas Hand بس لما تضمن Crystal 작 عشان بتبقى Untradeable!" }
  ],

  allIntVsNormal: [
    { rule: "قاعدة الـ All-INT (올인트)", detail: "LUK = 4 (أساسي)، STR/DEX = 4، كل الـ AP في INT! بيديك أعلى M.ATT وأعلى Magic Accuracy مجاناً من Lv.8 لـ 50–70 بأقل ميزو!" },
    { rule: "قاعدة الـ Normal-INT الصحيحة (정석)", detail: "انسى قاعدة (LUK = Level + 3)! احسب بالمعادلة: `Base LUK المطلوب = شرط السلاح - (Zakum/Targa + Pendants + Armor + Shoes + Overall + MW 19)`!" },
    { rule: "أهم فخ (Over-LUK)", detail: "في المجتمع الكوري: `1 INT ≈ 1 M.ATT`. يعني كل نقطة زيادة تحطها في LUK فوق حاجة السلاح بتخسرك 1 M.ATT للأبد (خصوصاً لو هتلبس Horntail Necklace + Naricain لاحقاً!)." },
    { rule: "ترتيب اللبس (السلاح ≥ الدرع)", detail: "لازم دايماً شرط LUK بتاع السلاح يكون أكبر من أو يساوي شرط LUK بتاع الدرع — عشان متلاقش الدروع بتتقلع وانت بتبدل السلاح! (وتقدر تعمل 부분스왑 بحجر Luck Crystal +5 في السلاح)." }
  ],

  weapons: [
    { level: 8, name: "Wooden / Hardwood Wand", icon: "assets/items/wand_wood.png", reqLuk: "0 LUK (All-INT)", matt: "~20–27 (مع 100%)", source: "متجر Ellinia + Elmos", note: "سلاح البداية للـ All-INT لحد Lv.30–40." },
    { level: 30, name: "Paintbrush (붓)", icon: "assets/items/weapon_paintbrush.png", reqLuk: "0 LUK (5 STR فقط)", matt: "+45 M.ATT", source: "السوق / دروب", note: "سلاح سري ممتاز لـ Lv.30 لو عرفت تغطي 5 STR بـ All Stat +1." },
    { level: 35, name: "Maple Staff (메이플 스태프 — اختياري من السوق)", icon: "assets/items/staff_maple.png", reqLuk: "23 LUK (تعديل 27 أكتوبر!)", matt: "+48 M.ATT (+HP/INT)", source: "الماركت فقط (Free Market / 거래소)", note: "اختياري لو لقيتها رخيصة في الماركت لأن شرطها 23 LUK بس — مش أساسي لأن المسار الدائم هو Paintbrush (30) ثم Yellow Umbrella (40)!" },
    { level: 40, name: "Yellow Umbrella (노란색 우산)", icon: "assets/items/weapon_yellow_umbrella.png", reqLuk: "0 LUK (بدون شروط!)", matt: "+52 M.ATT", source: "Lunar Pixie (Cloud Park 4) / السوق", note: "أشهر سلاح All-INT من Lv.40 لحد Lv.65–70! سريع وبدون LUK تماماً." },
    { level: 45, name: "Arc Staff / Chromy (48)", icon: "assets/items/staff_arc.png", reqLuk: "48 / 50 LUK", matt: "+58 / +62 M.ATT", source: "السوق / دروب", note: "بتلبسها بسهولة لو جبت Zakum Helm (+15 LUK) + لبس بـ LUK قليل." },
    { level: 51, name: "Golden Staff (황금석장)", icon: "assets/items/staff_golden.png", reqLuk: "55 LUK (140 INT)", matt: "+67 M.ATT (Normal)", source: "متجر أسلحة Showa بـ 2M", note: "انتبه: شرطها 55 LUK أعلى بـ 1 من (51+3=54)! وسرعتها Normal مش Fast." },
    { level: 58, name: "Bane Wings / Evil Wings (65)", icon: "assets/items/staff_evil_wings.png", reqLuk: "68 LUK", matt: "+82 / +80 M.ATT (Fast!)", source: "السوق / دروب", note: "Bane Wings (0 INT, 82 M.ATT) نادرة وبتكسر الدنيا، و Evil Wings هي السلاح الشعبي للـ 65–78!" },
    { level: 75, name: "Raydon Staff (75) / Phoenix Wand (78)", icon: "assets/items/staff_raydon.png", reqLuk: "78 / 80 LUK", matt: "+90 / +93 M.ATT", source: "Blood Harp (하둥2) / السوق", note: "Raydon بيقع من Blood Harps وانت بتلفّل في Sky Nest 2!" },
    { level: 85, name: "Kage (85) / Magicoras (88)", icon: "assets/items/staff_kage.png", reqLuk: "88 / 90 LUK", matt: "+100 / +103 M.ATT", source: "السوق / دروب", note: "متوفرة بكثرة في السوق ومناسبة جداً قبل Lv.100." },
    { level: 100, name: "Crimson Arcanon / Daimon's Wand", icon: "assets/items/staff_crimson_arcanon.png", reqLuk: "98 / 100 LUK", matt: "+118+ M.ATT", source: "السوق / Dual Birk / CWK", note: "السلاح الشعبي الأول للـ Lv.100–120 في 2026! (اعمل حساب Horntail Necklace +22 عشان ميجيلكش Over-LUK)." },
    { level: 108, name: "Dragon Wand (108) / Dragon Staff (110)", icon: "assets/items/staff_dragon.png", reqLuk: "110 / 113 LUK", matt: "+125–128+ M.ATT", source: "السوق / تصنيع Leafre", note: "أقوى سلاح Tradeable (تقدر تبيعه بعدين لما تجمع للـ Reverse!)." },
    { level: 120, name: "Reverse Aeas Hand (리버스 에아스 핸드)", icon: "assets/items/staff_reverse_aeas.png", reqLuk: "123 LUK (Speed 4 Fast!)", matt: "+138~148+ M.ATT (مع Growth!)", source: "تصنيع Piece of Time في Temple of Time", note: "أقوى سلاح في اللعبة (سرعة Fast بتفرق مع Big Bang و Chain Lightning!). بيتقفل Untradeable أول ما يتصنع!" }
  ],

  scrollMerchants: [
    {
      npc: "Elmos (엘모스) — الأهم للساحر في البداية!",
      region: "Victoria — Ellinia (엘리니아)",
      path: "مخرج Ellinia الشمالي ← Tree Dungeon ← 솟아오른나무 1 ← 2 ← 3 أقصى القمة في فتحة الشجرة اضغط (↑)",
      exclusive: "يبيع **Wand M.ATT 100% (70k)**، **Staff M.ATT 100% (70k)**، **Earring INT 100% (35k — بيدي +1 M.ATT!)**، و Shoes Avoid 100%.",
      price: "Armor 35,000 | Weapon 70,000",
      image: "assets/blog/868_2.png",
      caption: "خريطة Ellinia High Tree 3 ومكان فتحة الشجرة المؤدية لـ Elmos"
    },
    {
      npc: "Mirgel (미르겔) — الأرخص + Secret Spell Scroll!",
      region: "Ludibrium — Eos Tower 44F (에오스탑 44층)",
      path: "من شمال Ludibrium ادخل Eos Tower 100F وانزل لحد 44F (استخدم Activation Scrolls عند 71F/41F توصل في دقيقة!). تحذير: الدور الحقيقي 44F مش 66F!",
      exclusive: "Shoes Speed 100% (34k!)، Earring INT 100% (34k!)، Wand/Staff M.ATT 100% (69k!)، و **Secret Spell Scroll للـ 4th Job** بـ 10,000,000 ميزو!",
      price: "Armor 34,000 | Weapon 69,000 (خصم 1,000 ميزو!)",
      image: "assets/blog/868_4.png",
      caption: "خريطة Eos Tower 44F ومكان Mirgel (وفر 1,000 ميزو على كل سكرول + مفتاح الـ 4th Job)"
    },
    {
      npc: "Barun (바른)",
      region: "Ossyria — Orbis Tower 14F (오르비스탑 14층)",
      path: "من Orbis انزل مدخل البرج يمين تحت (20F) ← انزل 6 أدوار لحد 14F على المنصة اليمين تحت.",
      exclusive: "Earring INT 100%، Wand/Staff M.ATT 100%، Shield/Cape DEF 100%، وأسلحة كل الوظائف.",
      price: "Armor 35,000 | Weapon 70,000",
      image: "assets/blog/868_3.png",
      caption: "مكان Barun في Orbis Tower 14F"
    },
    {
      npc: "Norman (노만)",
      region: "Minar Forest — Leafre: Entrance of Sky Nest (하늘둥지 입구)",
      path: "من Leafre البوابة اليمين فوق ← Minar Forest West Border ← Entrance of Sky Nest (منصة خشب اتجاه الساعة 11 فوق).",
      exclusive: "Shoes Speed 100%، Earring INT 100%، وجميع أسلحة ودروع الـ 100% للـ High-Level وانت بتلفّل في Sky Nest 2!",
      price: "Armor 35,000 | Weapon 70,000",
      image: "assets/blog/868_5.png",
      caption: "Norman في Sky Nest Entrance (وانت رايح Sky Nest 2)"
    },
    {
      npc: "Tulkas (툴카스)",
      region: "Victoria — Kerning City (커닝시티)",
      path: "Kerning City أنبوبة المجاري الوسطانية ← 방황의 늪1 ← 방황의 늪2 أقصى اليمين فوق الأنبوبة اضغط (↑) ← Swamp Hut",
      exclusive: "يحتكر Overall DEX 100% (بـ 35k — لأصدقائك الفيزيكال أو لو بتجهّز Sauna للـ Trades) و Helmet HP 100%.",
      price: "Armor 35,000 | Weapon 70,000",
      image: "assets/blog/868_1.png",
      caption: "بوابة أنبوبة المجاري في Kerning City + مكان Tulkas أقصى يمين 방황의 늪2"
    }
  ],

  dropTables: {
    hats: [
      { level: "15–25", item: "Metal Gear / Brown Bamboo Hat (갈색 삿갓)", monsters: "كويست Showa / السوق", source: "Brown Bamboo (+3 INT/+3 LUK) ممتاز للـ All-INT و Semi-Normal في البداية!" },
      { level: "38–48", item: "Seraphis (Red/Blue/Green/White 세라피스)", monsters: "دروب / متجر / السوق", source: "تستخدم بس لو Normal-INT وعليها INT 60%/100%" },
      { level: "50", item: "Zakum Helmet (자쿰의 투구 — +15 All Stats!)", monsters: "Zakum Boss / بارتي", source: "نقطة التحول الكبرى! بتوفرلك 15 LUK + 15 INT + دفاع عالي!" },
      { level: "90+", item: "Targa Hat (INT/LUK) / Scarlion Hat / Chaos Zakum (+21)", monsters: "Targa/Scarlion (ماليزيا) · Chaos Zakum", source: "أقوى خوذ في 2026 — Targa/Scarlion بوس أسبوعي من Lv.90" }
    ],
    overalls: [
      { level: "20–50", item: "Blue/Red Sauna Robe (가운) + INT / Bathrobe (+10 Speed)", monsters: "كويست Sleepywood / Showa / السوق", source: "لـ All-INT: اشتري Sauna Robe +INT أو Bathrobe +Speed (0 LUK!)." },
      { level: "55", item: "Devil's Robe (데빌즈 로브 — +4 LUK)", monsters: "دروب / السوق", source: "يساعد في تقليل Base LUK عند التحول لـ Normal-INT (55+)." },
      { level: "58–68", item: "Starlight (M) / Moonlight (F) / Anakamoon (68)", monsters: "دروب وحوش Lv.60–75 / السوق", source: "لبس المرحلة التالتة مع Evil Wings — دوّر على قطع مسكرلة INT/LUK." },
      { level: "88–98", item: "Chrysis / Chrysia (88) → Gyeonrangpo (견랑포 90–98)", monsters: "دروب Leafre / Malaysia / السوق", source: "الطقم الشعبي لـ Kage و Crimson Arcanon (90 LUK)." },
      { level: "120", item: "Baruna (M: 바루나) / Vajra (F: 바즈라)", monsters: "تصنيع / دروب End-Game", source: "طقم Lv.120 النهائي مع Reverse Aeas Hand (LUK 123)." }
    ],
    glovesAndShields: [
      { level: "10", item: "Pan Lid (냄비 뚜껑 — دائم) / Maple Shield (الماركت)", monsters: "Green Mushroom (دروب دائم) / الماركت", source: "Pan Lid بدون شروط LUK وبيديك درع دائم من أول اللعبة لـ Lv.60، وبعدها Esther Shield (64) دائم من الماركت/الدروب!" },
      { level: "64", item: "Esther Shield (에스터 실드 — 67 LUK)", monsters: "دروب / السوق", source: "أشهر درع للسحرة في 3rd/4th Job لو مسكرل INT/M.ATT!" },
      { level: "10–40", item: "Work Gloves (+INT مسكرلة)", monsters: "السوق / Crow", source: "للـ All-INT: أي Work Gloves رخيصة فيها +INT." },
      { level: "60–90", item: "Dark Manut / Arten / Wise Gloves", monsters: "دروب / تصنيع", source: "للـ Normal-INT: بتزيد INT و LUK." },
      { level: "98–120", item: "Dark Pachone (다크 파쵸네) → Siar Gloves (시아르)", monsters: "Gallopera (94) / Skelegons / تصنيع", source: "Gallopera بتوقع Dark Pachone مباشرة! و Siar للـ Lv.120." }
    ],
    shoes: [
      { level: "25", item: "Ponla's Slippers / Leather Shoes", monsters: "كويست تايلاند Lv.25", source: "اختياري للـ All-INT في البداية." },
      { level: "35–40", item: "Eisen / Snowshoes + 5x–7x Speed 100%", monsters: "El Nath Shop + Mirgel (44F)", source: "أهم حذاء في اللعبة بـ 170k–238k — يمنع الزحلقة في El Nath ويزود السرعة!" },
      { level: "70–88", item: "Pink Gold Wind Shoes (+4 LUK) / Moon Shoes / Lapis Sandals", monsters: "دروب / السوق", source: "Pink Gold Wind Shoes بتساعد جامد في تقليل Base LUK!" },
      { level: "98–120", item: "Dark Nelly Shoes (98) → Var Shoes (120)", monsters: "Gallopera (94) / Skelegon / تصنيع", source: "Gallopera في ماليزيا بتوقع Dark Nelly Shoes! و Var Shoes لـ Lv.120." }
    ],
    earringsAndCapes: [
      { level: "15–30", item: "حلق رخيص + 5x Earring INT 100% (+5 M.ATT!) / Alex Earrings", monsters: "Elmos / Mirgel / كويست Alex Lv.20", source: "تحديث 28 أكتوبر: Earring INT 100% بيدي **M.ATT +1** (مش INT +1!)." },
      { level: "40–42", item: "Blue Moon (Lisa) + Icarus Cape (+10 Speed / +INT)", monsters: "Orbis Lisa / Kerning Icarus Lv.42", source: "Icarus +10 Speed ممتازة للتنقل ولمّ الدروب!" },
      { level: "55–60", item: "Holy Crossring (0.07%!) / Pink Flower Earrings (0.06%!) / Altaire", monsters: "Foxes & Dalcom (0.07%) / Zombie Mushmom (0.06%) / Poisonous Mist PQ", source: "نسبة دروب 10 أضعاف باقي الحلقان! سكرلهم 60% INT (INT +1, M.ATT +2)." },
      { level: "60–120+", item: "Pink Adventurer Cape (+INT/M.ATT) + Horntail Necklace + Mark of Naricain", monsters: "Bosses / السوق", source: "باتش 27 أكتوبر فتح 2 Pendant Slots: Horntail (+22) + Naricain (+5)!" }
    ]
  }
};
