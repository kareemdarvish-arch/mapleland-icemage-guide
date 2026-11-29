window.IL_MAP_ROUTES = {
  // =========================================================================
  // STAGE 0 (Lv.0 - Lv.8)
  // =========================================================================
  "stage-0#0": {
    fromWhere: "من لحظة نزولك أول خريطة في اللعبة (Mushroom Town) ← Amherst ← ميناء Southperry ← مكتبة Ellinia",
    timeNote: "5–10 دقايق مشي يمين على طول + 150 ميزو سفينة + تاكسي بـ ~120 ميزو",
    worldMap: "assets/worldmaps/WorldMap000.png",
    worldMapCaption: "خريطة جزيرة المبتدئين (WorldMap000): قاعدتك الذهبية هنا دايماً امشي للبوابة اليمين من نقطة 1 لحد نقطة 4!",
    steps: [
      {
        fromKr: "버섯마을 (시작점)", fromEn: "Mushroom Town (عند Heena & Sera)",
        fromMinimap: "assets/maps/maple_amherst_minimap.png",
        toMinimap: "assets/maps/maple_southperry_minimap.png",
        portalHint: "كلّم Heena ← ادخل أول بوابة يمين ← كمل يمين على طول لحد Amherst",
        toKr: "암허스트 (Amherst)", toEn: "ساحة قرية Amherst",
        npcImg: "assets/npcs/heena.png", npcName: "Heena (بداية اللعبة — كلّمها واخرج يمين)",
        text: "أول ما تدخل اللعبة، كلّم البنت **Heena (`히나`)** ← ادخل البوابة **اليمين** هتلاقي Sera ومعسكر التدريب ← كمل **أقصى اليمين** توصل **Crossroads** (اطلع السكة العليا اليمين) ← تدخل قرية **Amherst (`암허스트`)** (اقف عند **Mai** في نص القرية خد كويستات البوشنات السريعة)."
      },
      {
        fromKr: "암허스트 → 사우스페리 서쪽", fromEn: "Amherst → West Southperry Port",
        fromMinimap: "assets/maps/maple_amherst_minimap.png",
        toMinimap: "assets/maps/maple_southperry_minimap.png",
        portalHint: "البوابة اليمين في Amherst ← غرب Southperry (لفّل لـ Lv.8 هنا!)",
        toKr: "사우스페리 항구 (عند Shanks)", toEn: "Southperry Port (تطلع منه عند Lv.8)",
        npcImg: "assets/npcs/shanks.png", npcName: "الكابتن Shanks — ادفع 150 ميزو (بعد Lv.8 + INT 20!)",
        text: "اخرج من بوابة **يمين Amherst** لخرائط غرب Southperry واقتل **Blue Snails & Shrooms** لحد ما تجيب **Lv.8 + Base INT 20 بالظبط** (إوعى توصل Lv.9 أو 10 على الجزيرة!). أول ما تبقى Lv.8، امشي أقصى اليمين لميناء **Southperry** وكلّم الكابتن **Shanks (`샹크스`)** وادفع 150 ميزو للسفينة!"
      },
      {
        fromKr: "리스항구 → 엘리니아", fromEn: "Lith Harbor → Ellinia Magic Library",
        fromMinimap: "assets/maps/lith_harbor_minimap.png",
        toMinimap: "assets/maps/ellinia_minimap.png",
        portalHint: "Regular Cab في نص Lith Harbor (بـ ~120 ميزو لسه Beginner!) ← قمة الشجرة",
        toKr: "엘리니아 마법도서관 (하인즈)", toEn: "Ellinia Magic Library (Grendel)",
        npcImg: "assets/npcs/regular_cab.png", npcName: "Regular Cab الأصفر (خصم 90% للمبتدئ!)",
        text: "أول ما تنزل ميناء **Lith Harbor** امشي لنص المدينة عند التاكسي الأصفر **Regular Cab** ← اختار **Ellinia (`엘리니아`)** (هياخد ~120 ميزو بس لأنك لسه Beginner!). في وسط **Ellinia** دور على الحبل/السلم الطويل واطلع **لفوق خالص لآخر فرع للشجرة** هتلاقي باب أزرق **`Magic Library (마법도서관)`** ← ادخل وكلّم **Grendel (`하인즈`)** وتحوّل فوراً إلى Magician!"
      }
    ],
    extraShots: [
      { src: "assets/blog/827_1.jpg", caption: "شكل مدخل مكتبة السحرة Magic Library (마법도서관) في قمة شجرة وسط Ellinia — اقف على الباب واضغط (↑)!" }
    ]
  },

  // =========================================================================
  // STAGE 1 (Lv.8 - Lv.30)
  // =========================================================================
  "stage-1#0": {
    fromWhere: "من مكتبة Ellinia Magic Library (لسه عامل التحول الأول Lv.8 عند Grendel!) ← Slime Tree (سولو #1)",
    timeNote: "دقيقة مشي من بوابة شمال Ellinia بدون أي تكلفة",
    worldMap: "assets/worldmaps/WorldMap010.png",
    worldMapCaption: "خريطة Victoria Island: Slime Tree موجودة في الشجرة مباشرة شمال Ellinia (نقطة 2)، أما HHG1 فهي على شمال-غرب Henesys!",
    steps: [
      {
        fromKr: "엘리니아 마법도서관", fromEn: "Ellinia Magic Library → شمال Ellinia",
        fromMinimap: "assets/maps/ellinia_minimap.png",
        toMinimap: "assets/maps/slime_tree_minimap.png",
        portalHint: "انزل من المكتبة ← بوابة أعلى شمال/يسار Ellinia ← شجرة Forest Up North I",
        toKr: "남쪽숲 나무던전 1 (슬라임굴)", toEn: "Slime Tree (أول خريطة شمال Ellinia)",
        npcImg: "assets/npcs/regular_cab.png", npcName: "مجاني مشي من شمال Ellinia (أو اشتري 100 Mana Potions الأول!)",
        text: "بعد التحول Magician من **Grendel**: انزل من المكتبة لمتجر البوشنات في **Ellinia** اشترى Mana Potions و Wood Wand (لو ممعكش). بعدها اطلع **أعلى الشمال الغربي في Ellinia** وادخل البوابة الطالعة لفوق لـ **Forest Up North I (`엘리니아 북쪽 숲`)** ← اول ما تدخل دور على **فتحة جوه جذع الشجرة الكبيرة** واضغط `(↑)` هتدخل **Slime Tree**!"
      }
    ],
    extraShots: [
      { src: "assets/blog/1014_1.png", caption: "مثال شكل فتحة الشجرة المضيئة جوه جذوع Ellinia — نفس الفكرة بتلاقيها في Forest Up North لدخول Slime Tree!" }
    ]
  },

  "stage-1#1": {
    fromWhere: "من Slime Tree / Ellinia (بديل اختياري Lv.13–20 لو عايز تجمّع Pig's Head & Mithril Ore) ← Henesys Pig Farm (☆)",
    timeNote: "Regular Cab لـ Henesys (1,200 ميزو) ← يمين شرق المدينة",
    steps: [
      {
        fromKr: "슬라임굴 → 엘리니아 → 헤네시스", fromEn: "Slime Tree → Ellinia → Henesys Town",
        fromMinimap: "assets/maps/ellinia_minimap.png",
        toMinimap: "assets/maps/henesys_minimap.png",
        portalHint: "Return Scroll لـ Ellinia ← التاكسي الأصفر (1,200 ميزو) لـ Henesys",
        toKr: "헤네시스 (Henesys Town)", toEn: "وسط مدينة Henesys",
        npcImg: "assets/npcs/regular_cab.png", npcName: "Regular Cab من أسفل وسط Ellinia إلى Henesys",
        text: "ارجع **Ellinia** (بـ Return Scroll أو انزل من فتحة الشجرة) ← في أسفل وسط Ellinia كلّم **Regular Cab** واختار **Henesys (`헤네시스`)**."
      },
      {
        fromKr: "헤네시스 동쪽 → 동쪽 풀숲", fromEn: "Henesys East Gate → East Grass → Pig Farm ☆",
        fromMinimap: "assets/maps/henesys_minimap.png",
        toMinimap: "assets/maps/pig_beach_minimap.png",
        portalHint: "أقصى يمين مدينة Henesys ← East Grass ← بوابة النجمة ☆ واضغط ↑",
        toKr: "돼지 농장 (☆ — 30 غرفة)", toEn: "Henesys Pig Farm (☆)",
        text: "جوه مدينة **Henesys** اجري **أقصى اليمين (البوابة الشرقية)** تدخل **Henesys East Grass** ← في منتصف الخريطة دور على البوابة المضيئة المكتوب عليها **☆ Minidungeon** اقف جواها واضغط سهم لفوق `(↑)` تدخل غرفة خاصة!"
      }
    ],
    extraShots: [
      { src: "assets/blog/1610_3.png", caption: "شكل بوابة Minidungeon (☆) المضيئة — اقف في نصها واضغط (↑) للدخول لغرف Pig Farm الـ 30!" }
    ]
  },

  "stage-1#2": {
    fromWhere: "من Slime Tree / Ellinia (خطوتك السولو التانية مباشرة عند Lv.15!) ← Caution Falling Down (추락주의)",
    timeNote: "Regular Cab (1,200 ميزو) لـ Kerning ← بوابة أعلى اليمين",
    steps: [
      {
        fromKr: "슬라임굴 → 엘리니아 → 커닝시티", fromEn: "Slime Tree → Ellinia → Kerning City",
        fromMinimap: "assets/maps/slime_tree_minimap.png",
        toMinimap: "assets/maps/kerning_city_minimap.png",
        portalHint: "Return Scroll لـ Ellinia ← Regular Cab (1,200 ميزو) لـ Kerning City",
        toKr: "커닝시티 (Kerning City)", toEn: "وسط مدينة Kerning City",
        npcImg: "assets/npcs/regular_cab.png", npcName: "Regular Cab في Ellinia ← اختار Kerning City!",
        text: "اول ما تجيب **Lv.15** في **Slime Tree**: استعمل **Return Scroll** لـ **Ellinia** ← كلّم التاكسي الأصفر **Regular Cab** واختار **Kerning City (`커닝시티`)** (1,200 ميزو) — ومتنساش تعدّي على **Pia** في Henesys أو تستلم كويست 60 Blue Mushroom Cap بعدين!"
      },
      {
        fromKr: "커닝시티 → 공사장", fromEn: "Kerning Construction Site → Caution Falling Down",
        fromMinimap: "assets/maps/kerning_construction_minimap.png",
        toMinimap: "assets/maps/caution_falling_minimap.png",
        portalHint: "البوابة أعلى اليمين في Kerning ← Construction Site ← السقالة النصانية فوق (↑)",
        toKr: "추락주의 (히든스트리트)", toEn: "Caution Falling Down",
        text: "في **Kerning City** اطلع من **البوابة العلوية أقصى اليمين** (الشرق) تدخلك **Kerning Construction Site (`커닝시티 공사장`)** ← انط على الهياكل/السقالات الحديدية في **وسط الدور التاني تحت العلامة العلوية بالظبط** (جنب لافتة تحذير السقوط) واضغط سهم لفوق `(↑)` هتدخل البوابة السرية لـ **Caution Falling Down**!"
      }
    ]
  },

  "stage-1#3": {
    fromWhere: "من Caution Falling Down / Kerning City (خطوتك السولو التالتة الأفضل عند Lv.20–30!) ← Ant Tunnel 2 & Mushroom Growing Cave (☆)",
    timeNote: "VIP Cab الأسود (10,000 ميزو) أو مشي مجاني من Sleepywood (4 دقايق)",
    worldMap: "assets/worldmaps/WorldMap012.png",
    worldMapCaption: "خريطة كهف Sleepywood: النقطة 1 (Sleepywood Town) ← النقطة 2 (Ant Tunnel 2 + Mushroom Cave ☆) ← النقطة 3 (VIP Cab 10k)!",
    steps: [
      {
        fromKr: "추락주의 → 커닝시티", fromEn: "Caution Falling Down → Kerning City (طريق المشي أو التاكسي)",
        fromMinimap: "assets/maps/caution_falling_minimap.png",
        toMinimap: "assets/maps/sleepywood_minimap.png",
        portalHint: "خيار A: VIP Cab 10k ← Park | خيار B مجاني: اخرج Sleepywood عبر Victoria!",
        toKr: "슬리피우드 / 개미굴 광장", toEn: "Sleepywood Town أو Ant Tunnel Park",
        npcImg: "assets/npcs/vip_cab.png", npcName: "التاكسي الأسود VIP Cab (10,000 ميزو من وسط Kerning/Ellinia)",
        text: "**أسرع طريق (بـ 10k ميزو):** اخرج من Caution لـ **Kerning City** وكلّم التاكسي الأسود **VIP Cab** في نص المدينة ينزلك فوراً في **Ant Tunnel Park (`개미굴 광장`)** — ومنه اطلع لفوق خريطتين توصل Ant Tunnel 2!\n**الطريق المجاني (لو معكش 10k):** من Henesys/Ellinia ادخل وسط الغابات لبوابة كهف **Sleepywood (`슬리피우드`)**."
      },
      {
        fromKr: "슬리피우드 → 개미굴 1", fromEn: "Sleepywood → Ant Tunnel 1",
        fromMinimap: "assets/maps/sleepywood_minimap.png",
        toMinimap: "assets/maps/ant_tunnel_1_minimap.png",
        portalHint: "من Sleepywood اخرج البوابة اليمين ← Ant Tunnel 1",
        toKr: "개미굴 1 (Ant Tunnel 1)", toEn: "Ant Tunnel 1",
        text: "لو ماشي من مدينة **Sleepywood** (خريطة نقطة 1 فوق): اخرج من **البوابة أقصى اليمين** تدخل **Ant Tunnel 1 (`개미굴 1`)**."
      },
      {
        fromKr: "개미굴 1 → 개미굴 2 (☆)", fromEn: "Ant Tunnel 1 → Ant Tunnel 2 & Mushroom Cave ☆",
        fromMinimap: "assets/maps/ant_tunnel_1_minimap.png",
        toMinimap: "assets/maps/ant_tunnel_2_minimap.png",
        portalHint: "كمل يمين داخل Ant Tunnel 1 → Ant Tunnel 2 ← بوابة ☆ تحت في النص (↑)",
        toKr: "개미굴 2 / 버섯이 자라는 굴 (☆)", toEn: "Ant Tunnel 2 & Mushroom Growing Cave ☆",
        text: "كمل من **Ant Tunnel 1** للبوابة اليمين تدخل **Ant Tunnel 2 (`개미굴 2`)**! (ولو نازل بـ VIP Cab من **Ant Tunnel Park**: اطلع بوابتين لفوق فقط توصل نفس الخريطة!). في الدور الأرضي بمنتصف **Ant Tunnel 2** اقف جوه بوابة النجمة السداسية **☆** واضغط `(↑)` تدخل **30 غرفة Mushroom Growing Cave ☆** السولو لحد Lv.30!"
      }
    ],
    extraShots: [
      { src: "assets/blog/1160_1.jpg", caption: "خريطة كهوف Sleepywood: لاحظ مكان VIP Cab الأسود (Ant Tunnel Park) فوق Ant Tunnel 2 بـ 10k ميزو!" },
      { src: "assets/blog/1610_3.png", caption: "شكل بوابة ☆ جوه Ant Tunnel 2 للدخول لـ Mushroom Growing Cave (30 غرفة فاضية للزومبي والمشروم)" }
    ]
  },

  "stage-1#4": {
    fromWhere: "من Ant Tunnel 2 (لو حابب تلعب جروب 4 أفراد من Lv.21–30 بدل السولو) ← Kerning City PQ",
    timeNote: "Return Scroll ← Regular Cab (1,200 ميزو) ← Lakelis وسط Kerning",
    steps: [
      {
        fromKr: "개미굴 2 → 엘리니아 / 헤네시스", fromEn: "Ant Tunnel 2 → Sleepywood → Kerning City",
        fromMinimap: "assets/maps/ant_tunnel_2_minimap.png",
        toMinimap: "assets/maps/kerning_city_minimap.png",
        portalHint: "Return Scroll لـ Sleepywood (أو امشي للتاكسي) ← Regular Cab لـ Kerning",
        toKr: "커닝시티 파퀘 (Lakelis)", toEn: "Kerning City PQ (Lv.21–30)",
        npcImg: "assets/npcs/regular_cab.png", npcName: "Regular Cab (1,200 ميزو) ← اختار Kerning City",
        text: "استعمل Return Scroll يوديك أقرب مدينة (**Sleepywood** ← اخرج لـ **Victoria/Henesys** ← اركب **Regular Cab** لـ **Kerning City**). في نص مدينة **Kerning City** عند البركة كلّم **Lakelis (`라케리스`)** مع بارتي 4 لاعبين لفل 21–30!"
      }
    ]
  },

  "stage-1#5": {
    fromWhere: "من Ant Tunnel 2 / Ellinia (بديل إضافي Lv.21–30 لو السيرفر زحمة) ← Sahel 2 & Sand Hills (☆)",
    timeNote: "سفينة Orbis (جوه الكابينة!) ← سفينة Ariant ← يمين لـ Sahel 2",
    steps: [
      {
        fromKr: "개미굴 → 엘리니아 정거장", fromEn: "Ant Tunnel → Ellinia Station",
        fromMinimap: "assets/maps/ellinia_station_minimap.png",
        toMinimap: "assets/maps/orbis_station_minimap.png",
        portalHint: "أعلى يمين Ellinia ← تذكرة Orbis ← ادخل Cabin فوراً جوه السفينة!",
        toKr: "오르비스 정거장", toEn: "Orbis Station",
        npcImg: "assets/mobs/crimson_balrog.png", npcName: "مهم جداً: ادخل Cabin (غرفة المركب) أول ما تطير عشان Balrog!",
        text: "ارجع **Ellinia** ← اطلع **أقصى أعلى اليمين** في المدينة لمحطة **Ellinia Station** ← كلّم الـ NPC واشتري تذكرة **Orbis** واركب السفينة ← **أول ما تتحرك ادخل باب الـ Cabin واقفل عليك جوه** لحد ما توصل **Orbis** بأمان!"
      },
      {
        fromKr: "오르비스 정거장 → 아리안트", fromEn: "Orbis Station → Ariant Port",
        fromMinimap: "assets/maps/orbis_station_minimap.png",
        toMinimap: "assets/maps/ariant_minimap.png",
        portalHint: "في Orbis: الرصيف الخاص بـ Ariant (아리안트행) ← مركب الجين",
        toKr: "아리안트 (Ariant Town)", toEn: "Ariant Town",
        text: "في محطة **Orbis Station** امشي لرصيف **<To Ariant> (`아리안트행`)** واشتري تذكرة مركب الصحراء (المركب ده آمن 100% ومفهوش Balrog) لحد ما تنزل في **Ariant**."
      },
      {
        fromKr: "아리안트 → 사헬지대 1 → 2", fromEn: "Ariant → Sahel 1 → Sahel 2 (☆)",
        fromMinimap: "assets/maps/sahel_1_minimap.png",
        toMinimap: "assets/maps/sahel_2_minimap.png",
        portalHint: "اخرج يمين من بوابة قصر Ariant ← امشي في الصحراء لحد Sahel 1 ثم Sahel 2",
        toKr: "사헬지대 2 / 모래바람 부는 언덕 (☆)", toEn: "Sahel 2 & Hill of Sandstorms ☆",
        text: "اخرج من بوابة **شرق/يمين Ariant** عبر خرائط الصحراء لـ **Sahel 1 (`사헬지대 1`)** ← البوابة اليمين لـ **Sahel 2 (`사헬지대 2`)** — وفوق المنصة تلاقي بوابة النجمة **☆ Hill of Sandstorms** (35 غرفة خاصة)!"
      }
    ]
  },

  // =========================================================================
  // STAGE 2 (Lv.30 - Lv.45)
  // =========================================================================
  "stage-2#0": {
    fromWhere: "من Ant Tunnel 2 عند Lv.30 (0 SP!) ← التحول التاني في Ellinia ← السفر لـ Magatia Lab - Unit 103",
    timeNote: "التحول التاني (5 دقايق) + سفينة Orbis → Ariant → Camel Cab (1,500 ميزو)",
    worldMap: "assets/worldmaps/WorldMap070.png",
    worldMapCaption: "خريطة Nihal Desert (WorldMap070): من Ariant (نقطة 1) بالـ Camel Cab تنزل Magatia (نقطة 2)، ثم شمال لـ Lab 103 (نقطة 3)!",
    steps: [
      {
        fromKr: "개미굴 2 → 엘리니아 (2차 전직)", fromEn: "Ant Tunnel 2 → Ellinia Magic Library → North Forest",
        fromMinimap: "assets/maps/ant_tunnel_2_minimap.png",
        toMinimap: "assets/maps/ellinia_minimap.png",
        portalHint: "ارجع Ellinia ← Grendel (أعلى الشجرة) ← شمال Ellinia فتحة الشجرة 1 (30 Marbles)",
        toKr: "솟아오른나무 1 → 마법도서관 (2차 전직)", toEn: "Ellinia 2nd Job (Wizard I/L)",
        npcImg: "assets/npcs/regular_cab.png", npcName: "تأكد إن 67 نقطة 1st Job خلصت (SP=0) قبل كلام Grendel!",
        text: "استعمل Return Scroll من **Ant Tunnel 2** ثم ارجع **Ellinia** (VIP/Regular Cab) ← اطلع **Magic Library** أعلى الشجرة وكلم **Grendel** يديك رسالة التحول ← انزل واخرج **بوابة شمال Ellinia** ← ادخل **`솟아오른나무 1`** وفي الدور التاني اضغط `(↑)` على فتحة الشجرة (صورة بالأسفل) ← جمع **30 Dark Marble** وارجع لـ Grendel اختار **`Wizard (Ice/Lightning)`**! *(وممكن تطلع قمة **`솟아오른나무 3`** عند **Elmos** تشتري Wand/Earring 100% بالمرة)*."
      },
      {
        fromKr: "엘리니아 정거장 → 오르비스", fromEn: "Ellinia Station → Orbis Station",
        fromMinimap: "assets/maps/ellinia_station_minimap.png",
        toMinimap: "assets/maps/orbis_station_minimap.png",
        portalHint: "أعلى يمين Ellinia ← تذكرة Orbis ← ادخل Cabin جوه السفينة!",
        toKr: "오르비스 정거장", toEn: "Orbis Station",
        npcImg: "assets/mobs/crimson_balrog.png", npcName: "تحذير: استخبى جوه باب الـ Cabin طول الرحلة!",
        text: "في **Ellinia** اطلع **أقصى أعلى اليمين** لمحطة **Ellinia Station** ← كلّم الموظفة واشتري تذكرة **Orbis** واركب السفينة (اقفل عليك باب الـ **Cabin** جوه السفينة عشان Crimson Balrog مايموتكش في الطريق!) لحد ما تنزل **Orbis Station**."
      },
      {
        fromKr: "오르비스 정거장 → 아리안트", fromEn: "Orbis Station → Ariant → Sahel 1",
        fromMinimap: "assets/maps/orbis_station_minimap.png",
        toMinimap: "assets/maps/sahel_1_minimap.png",
        portalHint: "رصيف <To Ariant> في Orbis ← سفينة الصحراء → اخرج يمين لـ Sahel 1",
        toKr: "아리안트 / 사헬지대 1 (Camel Cab)", toEn: "Ariant & Sahel 1 (عند الجمل)",
        npcImg: "assets/npcs/camel_cab.png", npcName: "دور على الجمل Camel Cab في وسط Ariant أو Sahel 1!",
        text: "في **Orbis Station** ادخل رصيف **`<To Ariant> (아리안트행)`** واركب مركب الجين للصحراء (آمن بدون وحوش!). أول ما تنزل **Ariant** كلّم الجمل **Camel Cab** (أو اخرج لبوابة اليمين في **Sahel 1** وكلم **Camel Cab** بـ 1,500 ميزو) هينقلك فوراً جوه مدينة **Magatia**!"
      },
      {
        fromKr: "마가티아 (제뉴미스트 북쪽)", fromEn: "Magatia Town → مبنى Zenumist → Lab Unit 103",
        fromMinimap: "assets/maps/magatia_town_minimap.png",
        toMinimap: "assets/maps/lab_103_minimap.png",
        portalHint: "في Magatia: امشي أقصى اليسار/الشمال ← مبنى Zenumist ← الممر الأرضي ← 103호",
        toKr: "마가티아 제뉴미스트 연구소 103호", toEn: "Magatia Lab - Unit 103 (Safe Spot!)",
        text: "نزلّت **Magatia Town**! بص على المدينة: مبنى **Zenumist** على شمالك، ومبنى Alcadno على يمينك. ادخل **مبنى Zenumist Society (`제뉴미스트` أقصى الشمال)** ← كمل في الممر الأرضي وادخل البوابة التانية المكتوب عليها **`Lab - Unit 103 (연구소 103호)`**! (اقف على المنصات المرتفعة واضرب Thunderbolt بأمان لـ Lv.38)."
      }
    ],
    extraShots: [
      { src: "assets/blog/1014_1.png", caption: "1) فتحة الشجرة في الدور التاني من 솟아오른나무 1 (شمال Ellinia) للامتحان التاني (30 Dark Marble)" },
      { src: "assets/blog/868_2.png", caption: "2) في قمة 솟아오른나무 3 فوق: فتحة شجرة تاجر السحرة Elmos (100% Wand 70k / Earring 35k)" }
    ]
  },

  "stage-2#1": {
    fromWhere: "من Magatia Lab 103 (بديل إضافي Lv.30–40 + كويستات Eos/Doll's House) ← Eos Tower 100F & 94F",
    timeNote: "Camel Cab → Ariant → سفينة Orbis → سفينة Ludibrium ← شمال المدينة",
    worldMap: "assets/worldmaps/WorldMap030.png",
    worldMapCaption: "خريطة Ludus Lake (WorldMap030): من مدينة Ludibrium (1) تخرج شمال-غرب لـ Eos Tower 100F/94F (نقطة 2)، وتحته 44F Mirgel (نقطة 3)!",
    steps: [
      {
        fromKr: "마가티아 → 아리안트 → 오르비스", fromEn: "Magatia → Ariant → Orbis Station",
        fromMinimap: "assets/maps/magatia_town_minimap.png",
        toMinimap: "assets/maps/orbis_station_minimap.png",
        portalHint: "Camel Cab لـ Ariant ← محطة Ariant ← سفينة Orbis Station",
        toKr: "오르비스 정거장 (루디행 플랫폼)", toEn: "Orbis Station → رصيف Ludibrium",
        npcImg: "assets/npcs/camel_cab.png", npcName: "Camel Cab يرجعك لـ Ariant ← السفينة لـ Orbis",
        text: "في **Magatia** كلّم الجمل **Camel Cab** يرجّعك **Ariant** ← ادخل محطة Ariant واركب السفينة لـ **Orbis Station**."
      },
      {
        fromKr: "오르비스 정거장 → 루디브리엄", fromEn: "Orbis Station → Ludibrium → Eos 100F & 94F",
        fromMinimap: "assets/maps/ludibrium_minimap.png",
        toMinimap: "assets/maps/eos_100_minimap.png",
        portalHint: "سفينة Ludibrium ← أقصى شمال غرب المدينة ← مدخل Eos 100F ← سلم لتحت 94F",
        toKr: "에오스탑 100층 → 94층", toEn: "Eos Tower 100F (Blockpus) & 94F (Black Ratz)",
        text: "من **Orbis Station** انقل لرصيف **`<To Ludibrium> (루디브리엄행)`** ← أول ما تنزل مدينة **Ludibrium** اجري **أقصى اليسار (شمال-غرب)** واخرج من البوابة تدخل **Eos Tower 100F** (خريطة Blockpus)! ولو نزلت بالسلالم 6 أدوار لتحت توصل **94F** (Black Ratz & Trickster لكويستات Marcel & 20 Walnuts)."
      }
    ]
  },

  "stage-2#2": {
    fromWhere: "من Magatia Lab - Unit 103 (خطوتك السولو التانية مباشرة عند Lv.38!) ← Lab Area B-1 & B-3",
    timeNote: "30 ثانية مشي على رجلك جوه مدينة Magatia!",
    worldMap: "assets/worldmaps/WorldMap070.png",
    worldMapCaption: "من مبنى Zenumist عالشمال (103) تمشي عبر ساحة المدينة لمبنى Alcadno عاليمين (Area B-1 & B-3)!",
    steps: [
      {
        fromKr: "제뉴미스트 연구소 103호 → 마가티아", fromEn: "Lab Unit 103 → Magatia Town",
        fromMinimap: "assets/maps/lab_103_minimap.png",
        toMinimap: "assets/maps/magatia_town_minimap.png",
        portalHint: "اخرج من باب 103 للممر ← انزل بوابة الخروج لساحة Magatia Town",
        toKr: "마가티아 마을", toEn: "ساحة وسط Magatia Town",
        text: "اخرج من غرفة **Unit 103** ← امشي للمخرج في الممر ترجع لساحة **Magatia Town** قدام مبنى Zenumist."
      },
      {
        fromKr: "마가티아 → 알카드노 B-1", fromEn: "Magatia → Alcadno Society → Area B-1",
        fromMinimap: "assets/maps/magatia_town_minimap.png",
        toMinimap: "assets/maps/lab_b1_minimap.png",
        portalHint: "اجري أقصى يمين المدينة ← مبنى Alcadno ← الممر السفلي ← بوابة B-1",
        toKr: "알카드노 연구소 B-1 구역", toEn: "Magatia Lab Area B-1",
        text: "اجري **أقصى اليمين** في ساحة **Magatia Town** وادخل مبنى **Alcadno Society (`알카드노` المصنع المعدني)** ← انزل للممر السفلي وادخل أول غرفة عاليمين **Area B-1 (`B-1 구역`)** (ماب مسطح تماماً لـ Thunderbolt 2 ضربة!)."
      },
      {
        fromKr: "B-1 구역 → B-3 구역", fromEn: "Area B-1 → Area B-3 (لو B-1 مشغولة)",
        fromMinimap: "assets/maps/lab_b1_minimap.png",
        toMinimap: "assets/maps/lab_b3_minimap.png",
        portalHint: "لو القناة في B-1 مليانة: كمل لبوابة اليمين عبر الممر إلى B-3",
        toKr: "알카드노 연구소 B-3 구역", toEn: "Magatia Lab Area B-3",
        text: "لو لقيت **B-1** مشغولة، اخرج للبوابة اليمين عبر الممر للغرفة اللي جنبها **Area B-3 (`B-3 구역`)** وكمل هنا لحد **Lv.45–48**!"
      }
    ]
  },

  "stage-2#3": {
    fromWhere: "من Magatia / Eos Tower (لو حابب تلعب جروب 6 أفراد من Lv.35–50) ← Ludibrium PQ (101F)",
    timeNote: "سفينة Ludibrium ← أقصى شمال غرب المدينة لـ Eos Tower 101F",
    steps: [
      {
        fromKr: "루디브리엄 → 에오스탑 100층", fromEn: "Ludibrium Town → Eos Tower 100F → 101F",
        fromMinimap: "assets/maps/ludibrium_minimap.png",
        toMinimap: "assets/maps/eos_100_minimap.png",
        portalHint: "شمال غرب Ludibrium ← Eos 100F ← اطلع البوابة فوق يمين لـ 101F",
        toKr: "에오스탑 101층 (루디 파퀘)", toEn: "Eos Tower 101F (Ludi PQ)",
        text: "من **Orbis** اركب سفينة **Ludibrium** ← امشي شمال غرب المدينة لـ **Eos Tower 100F** ← تسلق المنصة العلوية على اليمين تدخل قاعة **101F** وتتكلم مع المهرج للـ PQ!"
      }
    ]
  },

  "stage-2#4": {
    fromWhere: "من Eos Tower أو Victoria Island (بدائل إضافية لو حابب تغير) ← East Rocky Mountain 6 & Drumming Bunny (☆)",
    timeNote: "تحت 94F لـ Bunny ☆ / أو Regular Cab لـ Perion",
    steps: [
      {
        fromKr: "에오스탑 94층 → 76~90층", fromEn: "Eos Tower 94F → 76~90F (Bunny ☆)",
        fromMinimap: "assets/maps/eos_94_minimap.png",
        toMinimap: "assets/maps/eos_100_minimap.png",
        portalHint: "انزل بالسلم من 94F لأدوار 76–90F ← بوابة النجمة ☆ واضغط ↑",
        toKr: "북치는 토끼의 은신처 (☆ — 25 غرفة)", toEn: "Drumming Bunny Hideout (☆)",
        text: "جوه **Eos Tower**: انزل تحت 94F لأدوار الأرانب (`76–90F`) واضغط `(↑)` على بوابة **☆ Minidungeon** (25 غرفة خاصة فيها فرصة `Chaos Scroll 60%`)."
      },
      {
        fromKr: "페리온 (فيكتوريا)", fromEn: "Perion (Victoria Island → East Rocky 6)",
        fromMinimap: "assets/maps/henesys_minimap.png",
        toMinimap: "assets/maps/east_rocky_6_minimap.png",
        portalHint: "Regular Cab لـ Perion ← البوابة اليمين 6 خرائط لـ East Rocky Mountain 6",
        toKr: "동쪽바위산 6", toEn: "East Rocky Mountain 6",
        npcImg: "assets/npcs/regular_cab.png", npcName: "Regular Cab → Perion (في Victoria)",
        text: "لو أنت في Victoria Island وعايز **East Rocky Mountain 6**: اركب **Regular Cab** لمدينة الصخور **Perion** ← اخرج من **البوابة الشرقية (أقصى اليمين)** وامشي عبر `East Rocky 1 → 2 → 3 → 4 → 5 → 6`."
      }
    ]
  },

  // =========================================================================
  // STAGE 3 (Lv.45 - Lv.70)
  // =========================================================================
  "stage-3#0": {
    fromWhere: "من Magatia Lab B-1/B-3 (خطوتك السولو #1 أول ما توصل Lv.48–50!) ← Orbis Red Light Garden 2 (붉정2!)",
    timeNote: "Camel Cab لـ Ariant ← سفينة Orbis ← 3 دقايق مشي للبوابة الحمراء",
    worldMap: "assets/worldmaps/WorldMap020.png",
    worldMapCaption: "خريطة Orbis (WorldMap020): من Orbis Town (2) تدخل حدائق السحاب فوق لبوابة الثلاث ألوان وتختار البوابة الحمراء لـ Red Light Garden 2!",
    steps: [
      {
        fromKr: "마가티아 B-1 → 아리안트", fromEn: "Magatia Town → Ariant Port",
        fromMinimap: "assets/maps/lab_b1_minimap.png",
        toMinimap: "assets/maps/ariant_minimap.png",
        portalHint: "Return Scroll لـ Magatia ← كلّم Camel Cab → Ariant ← الميناء",
        toKr: "아리안트 정거장", toEn: "Ariant Station (مركب Orbis)",
        npcImg: "assets/npcs/camel_cab.png", npcName: "Camel Cab وسط/أطراف Magatia يرجعك لـ Ariant",
        text: "اول ما تجيب **Lv.48–50** في **Lab B-1**: استعمل **Return Scroll** يطلعك وسط **Magatia Town** ← كلّم الجمل **Camel Cab** يرجّعك **Ariant** ← ادخل محطة **Ariant Station** واركب المركب لـ **Orbis**!"
      },
      {
        fromKr: "오르비스 정거장 → 오르비스 마을", fromEn: "Orbis Station → Orbis Town → Cloud Park 1",
        fromMinimap: "assets/maps/orbis_station_minimap.png",
        toMinimap: "assets/maps/orbis_minimap.png",
        portalHint: "اخرج من المحطة لـ Orbis Town ← انزل أقصى يمين المدينة لبوابة السحاب",
        toKr: "오르비스 → 구름공원 1", toEn: "Orbis → Cloud Park I",
        text: "أول ما تنزل **Orbis Station** اخرج البوابة الشمال لمدينة **Orbis Town (`오르비스`)** ← امشي **أقصى اليمين من أسفل المدينة** وادخل البوابة السماوية لـ **Cloud Park I (`구름공원 1`)**."
      },
      {
        fromKr: "구름공원 1 → 세가지 빛의 정원 → 붉정 2", fromEn: "Cloud Park 1 → Three-Color Garden → Red Light 2",
        fromMinimap: "assets/maps/orbis_minimap.png",
        toMinimap: "assets/maps/red_light_2_minimap.png",
        portalHint: "اطلع الحبل العلوي في Cloud Park 1 ← Three-Color ← البوابة الحمراء (يمين) ← 1 → 2",
        toKr: "붉은 빛의 정원 2 (붉정2)", toEn: "Red Light Garden 2 (مكسب صافي 100%!)",
        text: "جوه **Cloud Park I** اطلع السلم/الحبال **لفوق في النص** تدخل خريطة **Walkway / Stairway** ثم **Three-Color Garden (`세가지 빛의 정원`)** ← هتلاقي 3 بوابات ملونة: اختار **البوابة الحمراء (Red Light Garden 1)** ← امشي للبوابة التالية توصل **Red Light Garden 2 (`붉정2`)**! (خريطة Jr. Cellion لربح مانا خرافي بـ MP Eater لحد Lv.53–55!)."
      }
    ]
  },

  "stage-3#1": {
    fromWhere: "من Orbis Town / Red Light 2 (بديل إضافي لو M.ATT قليل في Lv.45–53 أو عايز Yellow Umbrella) ← Cloud Park 4 (904)",
    timeNote: "دقيقتين نزول عبر Cloud Park 1 → 2 → 3 → 4",
    steps: [
      {
        fromKr: "오르비스 마을 → 구름공원 1 → 3", fromEn: "Orbis Town → Cloud Park 1 → 2 → 3",
        fromMinimap: "assets/maps/orbis_minimap.png",
        toMinimap: "assets/maps/cloud_park_4_minimap.png",
        portalHint: "يمين أسفل Orbis ← Cloud Park 1 ← كمل البوابات يمين/أسفل 2 ← 3 ← 4",
        toKr: "구름공원 4 (904 — 루나픽시)", toEn: "Cloud Park 4 (لا تدخل 6!)",
        text: "ارجع **Orbis Town** بالـ Return Scroll ← اخرج **يمين أسفل المدينة** لـ **Cloud Park 1** ← خد البوابات السفلية/اليمين عبر **2 ← 3 ← Cloud Park 4 (`구름공원 4`)** (وتحتها بيت العجوز Spiruna، وإياك تدخل 6 عشان Luster Pixie مقاومة لكل العناصر!)."
      }
    ]
  },

  "stage-3#2": {
    fromWhere: "من Orbis Red Light Garden 2 (خطوتك السولو التانية الأسرع عند Lv.53–70!) ← Magatia Lab 202 / C-2 / 201",
    timeNote: "سفينة Ariant + Camel Cab ← مبنى Zenumist الشمال (202/201) أو Alcadno اليمين (C-2)",
    worldMap: "assets/worldmaps/WorldMap070.png",
    worldMapCaption: "خريطة Magatia: عند نقطة 2 (Magatia) تدخل مبنى Zenumist الشمال للمعمل 201/202 (الأزرق)، أو مبنى Alcadno اليمين للمعمل C-2 (الأخضر)!",
    steps: [
      {
        fromKr: "붉정 2 → 오르비스 → 아리안트", fromEn: "Red Light 2 → Orbis → Ariant",
        fromMinimap: "assets/maps/red_light_2_minimap.png",
        toMinimap: "assets/maps/ariant_minimap.png",
        portalHint: "Return Scroll لـ Orbis Town ← محطة Orbis ← سفينة Ariant",
        toKr: "아리안트 (Camel Cab)", toEn: "Ariant (عند الجمل Camel Cab)",
        npcImg: "assets/npcs/camel_cab.png", npcName: "Camel Cab ← يرجعك وسط Magatia فوراً!",
        text: "اول ما توصل **Lv.53–55** في **Red Light 2**: استعمل **Return Scroll** يرجعك **Orbis Town** ← ادخل محطة **Orbis Station** لرصيف **Ariant** ← اركب المركب للصحراء ← كلّم **Camel Cab** ينزلك جوه **Magatia Town**!"
      },
      {
        fromKr: "마가티아 (북쪽 제뉴미스트 201 · 202)", fromEn: "Magatia → Zenumist Building → Lab 201 → Lab 202",
        fromMinimap: "assets/maps/magatia_town_minimap.png",
        toMinimap: "assets/maps/magatia_202_minimap.png",
        portalHint: "مبنى Zenumist الشمال ← الممر العلوي ← Unit 201 (آمنة) ← Unit 202 (투지 60%!)",
        toKr: "제뉴미스트 연구소 202호 / 201호", toEn: "Magatia Lab Unit 202 & 201",
        text: "لمعمل **Lab 202 (الـ EXP الأعلى + Helm INT 60%)**: ادخل مبنى **Zenumist (`제뉴미스트`) أقصى شمال Magatia** ← ادخل الممر الأرضي واطلع المنصة العلوية للممر التاني (أو البوابة الوسطى العلوية) هتلاقي أبواب **`Unit 201` (بدون Anti-Macro و Chaos 60%)** و **`Unit 202` (Homunculus لوحدها)**!"
      },
      {
        fromKr: "마가티아 (오른쪽 알카드노 C-2)", fromEn: "أو للـ GFA 60%: مبنى Alcadno اليمين → C-1 → C-2",
        fromMinimap: "assets/maps/magatia_c1_minimap.png",
        toMinimap: "assets/maps/magatia_c2_minimap.png",
        portalHint: "مبنى Alcadno أقصى يمين Magatia ← الممر الأرضي ← Area C-1 ← يمين لـ Area C-2",
        toKr: "알카드노 연구소 C-2 구역", toEn: "Magatia Lab Area C-2 (GFA 60%!)",
        text: "ولو عايز تفرم **GFA 60% (5–6.5M)** في **C-2**: ادخل مبنى **Alcadno أقصى يمين Magatia** ← ادخل الممر الأرضي شمال/يمين لبوابة **`Area C-1`** ← كمل للبوابة اليمين تدخل **`Area C-2`** (أرض مسطحة مستقيمة!) وكمل لحد **Lv.70**!"
      }
    ]
  },

  "stage-3#3": {
    fromWhere: "من Orbis / Magatia (لو حابب تلعب جروب 2.0 دائم عند Lv.45–70 لحلق Altaire) ← Poisonous Mist Forest PQ",
    timeNote: "سفينة Orbis → Ludibrium ← برج Helios أقصى يمين المدينة ← بوابة الزمن",
    worldMap: "assets/worldmaps/WorldMap030.png",
    worldMapCaption: "أقصى يمين Ludibrium موجود برج Helios Tower (نقطة 5) اللي بينزلك لغابة الزمن Ellin Forest!",
    steps: [
      {
        fromKr: "오르비스 / 마가티아 → 루디브리엄", fromEn: "Orbis → Ludibrium Town",
        fromMinimap: "assets/maps/orbis_station_minimap.png",
        toMinimap: "assets/maps/ludibrium_minimap.png",
        portalHint: "سفينة Ludibrium من Orbis ← امشي أقصى يمين مدينة Ludibrium",
        toKr: "루디브리엄 → 헬리오스 탑", toEn: "Ludibrium → Helios Tower (أقصى اليمين)",
        text: "سافر بالمركب من **Orbis Station** إلى **Ludibrium (`루디브리엄행`)** ← أول ما تنزل **Ludibrium Town** امشي **أقصى اليمين (الشرق)** هتلاقي مدخل برج **Helios Tower (`헬리오스 탑`)**!"
      },
      {
        fromKr: "헬리오스 탑 → 엘린숲 알테어 캠프", fromEn: "Helios Tower → Time Control Room → Ellin Forest PQ",
        fromMinimap: "assets/maps/ludibrium_minimap.png",
        toMinimap: "assets/maps/forest_golem_minimap.png",
        portalHint: "انزل المصعد أو السلم للدور السفلي (Time Control Room) ← البوابة الزرقاء ← يمين لـ Camp",
        toKr: "엘린숲: 독안개의 숲 파퀘", toEn: "Altaire Camp → Poisonous Mist PQ",
        text: "ادخل **Helios Tower** وانزل بالمصعد/السلم لقاع البرج (**Time Control Room / المكتبة الزمنية**) ← ادخل البوابة الزمنية المضيئة الزرقاء توديك **Ellin Forest: Altaire Camp** ← اجمع 3–6 لاعبين وكلم **Elin** لبداية **Poisonous Mist PQ**!"
      }
    ]
  },

  "stage-3#4": {
    fromWhere: "من Victoria Island (Henesys / Sleepywood) أو لو Magatia/Orbis زحمة ← Collapsed Golem Castle (☆) & Forest of Golem",
    timeNote: "3 دقايق من Henesys شرق أو Sleepy Dungeon 4",
    steps: [
      {
        fromKr: "헤네시스 (동쪽)", fromEn: "Henesys Town → Golem Temple → Forest of Golem",
        fromMinimap: "assets/maps/henesys_minimap.png",
        toMinimap: "assets/maps/forest_golem_minimap.png",
        portalHint: "اخرج البوابة اليمين في Henesys ← ادخل باب الحجر في Golem Temple ← كمل",
        toKr: "골렘의 숲 (Forest of Golem)", toEn: "Forest of Golem",
        text: "لـ **Forest of Golem**: من **Henesys** اخرج من البوابة الشرقية (اليمين) ← امشي خريطتين لحد معبد الحجر **Golem's Temple Entrance** وادخل لحد **Forest of Golem**."
      },
      {
        fromKr: "슬리피우드 → 슬리피던전 4", fromEn: "Sleepywood → Sleepy Dungeon 4 → ☆ Minidungeon",
        fromMinimap: "assets/maps/sleepywood_minimap.png",
        toMinimap: "assets/maps/golem_ruins_minimap.png",
        portalHint: "من Sleepywood ادخل البوابة السفلية للكهوف 1 ← 2 ← 3 ← 4 ← بوابة ☆ (↑)",
        toKr: "무너진 골렘의 성터 (☆ — 40 غرفة)", toEn: "Collapsed Golem Castle (☆ — 40 غرفة)",
        text: "لـ **Collapsed Golem Castle ☆** (40 غرفة فاضية لـ GFA 60%): من وسط **Sleepywood** انزل البوابة السفلية (جنب الساونا) ← كمل في الكهف لـ **Sleepy Dungeon 1 → 2 → 3 → 4** ← اقف في بوابة النجمة **☆** واضغط `(↑)`!"
      }
    ],
    extraShots: [
      { src: "assets/blog/1610_3.png", caption: "اقف على بوابة ☆ جوه Sleepy Dungeon 4 واضغط سهم لفوق (↑) لدخول Collapsed Golem Castle" }
    ]
  },

  // =========================================================================
  // STAGE 4 (Lv.70 - Lv.85)
  // =========================================================================
  "stage-4#0": {
    fromWhere: "من Magatia Lab 202 / C-2 عند Lv.70 (رحلة التحول التالت 3rd Job كاملة + استلام All Cure + السفر لـ Sky Nest 2 하둥2!)",
    timeNote: "جهّز 2 Refined Dark Crystal + Eisen + All Cure + سافر بعد التحول لـ Leafre",
    worldMap: "assets/worldmaps/WorldMap050.png",
    worldMapCaption: "بعد ما تخلص 3rd Job وتوصل Leafre (نقطة 1): تخرج يمين فوق لـ West Border ← Entrance to Sky Nest عند Norman (نقطة 2) ← 1 ← Sky Nest 2!",
    steps: [
      {
        fromKr: "마가티아 → 엘나스 (로베이라) → 엘리니아", fromEn: "Magatia 202 → El Nath (Robeira) → Victoria (Grendel Clone)",
        fromMinimap: "assets/maps/el_nath_minimap.png",
        toMinimap: "assets/maps/ellinia_minimap.png",
        portalHint: "مقاس #1 للتحول 3rd: كلم Robeira في El Nath ← سافر Ellinia (شرق ← Evil Energy Forest 2)",
        toKr: "사악한 기운의 숲 2 (차원의 문)", toEn: "Evil Energy Forest 2 (Dimension Door)",
        npcImg: "assets/npcs/alcaster.png", npcName: "وقبل ما تمشي من El Nath خلّص Alcaster Lv.60 للـ All Cure!",
        text: "**1) بداية التحول التالت (Lv.70):** من Magatia سافر عبر Orbis وانزل برج Orbis Tower (من 20F→1F بـ Activation Scrolls) لـ **El Nath**. ادخل `Chief's Residence` كلم **Robeira (`로베이라`)** ثم **Grendel** في Ellinia! من **شرق مدينة Ellinia** امشي عبر `Evil Energy Forest 1 → 2` (صورة 1 بالأسفل) وادخل **Dimension Door** (صورة 2 بالأسفل) واقتل **Grendel Clone** في 20 دقيقة وخد `Necklace of Strength`!"
      },
      {
        fromKr: "엘나스 → 얼음골짜기 2 (제프)", fromEn: "El Nath (Bullet Taxi 45k) → Ice Valley 2 → Jeff",
        fromMinimap: "assets/maps/el_nath_minimap.png",
        toMinimap: "assets/maps/sharp_cliff_1_minimap.png",
        portalHint: "اركب Bullet Taxi أقصى يمين El Nath (45k) ← اطلع الحبل فوق شمال عند Jeff",
        toKr: "날카로운 절벽 1 (Sharp Cliff 1)", toEn: "Sharp Cliff 1 (ممنوع تتزحلق — البس Eisen!)",
        npcImg: "assets/npcs/danger_taxi.png", npcName: "Bullet Taxi بـ 45k يمين El Nath (ومعاك 2 Dark Crystals + Eisen!)",
        text: "**2) امتحان الذكاء والكريستال:** ارجع **El Nath** ← اتأكد إن معاك **2 Refined Dark Crystals** (لو مش معاك، اعملهم عند الـ NPC في السوق!) و **All Cure Potions** و **Eisen Shoes** ← اجري أقصى يمين El Nath اركب **Danger Bullet Taxi (45,000 ميزو)** ينزلك في **Ice Valley 2** ← تسلق الحبال **أقصى أعلى الشمال** وكلم **Jeff (`제프`)** يدخلك **Sharp Cliff 1**!"
      },
      {
        fromKr: "날카로운 절벽 1 → 2 → 설원의 성지", fromEn: "Sharp Cliff 1 → Sharp Cliff 2 → Holy Ground",
        fromMinimap: "assets/maps/sharp_cliff_1_minimap.png",
        toMinimap: "assets/maps/sharp_cliff_2_minimap.png",
        portalHint: "امشي يمين لـ Sharp Cliff 2 ← أعلى منصة أقصى اليمين ← باب خشب سري (↑)",
        toKr: "설원의 성지 (성스러운 돌) → روبيرا", toEn: "Holy Ground (5 أسئلة → Necklace of Wisdom → Mage I/L!)",
        npcImg: "assets/npcs/jeff.png", npcName: "استخدم أداة أسئلة 3rd Job في الموقع عشان تجيب 5/5 من أول مرة!",
        text: "امشي يمين لحد **Sharp Cliff 2** ← تسلق لأعلى قمة أقصى اليمين هتلاقي **باب خشبي بني وسط التلج** (صورة 3 بالأسفل) اضغط `(↑)` تدخل **Holy Ground** ← انزل للقاع عند **Holy Stone** وأعطه 1 Dark Crystal وجاوب الـ 5 أسئلة (افتح تبويب **أدوات الساحر → Quiz** فوق عندك!) ← ارجع لـ **Robeira** في El Nath تتحوّل **Mage (Ice/Lightning)**! *(ولو M.ATT لسه < 626، ارجع خلّص 3 لفلات في Lab 201 ثم كمل الخطوة الجاية!)*."
      },
      {
        fromKr: "엘나스 → 오르비스 정거장 → 리프레", fromEn: "El Nath → Orbis Station → Leafre Town",
        fromMinimap: "assets/maps/orbis_station_minimap.png",
        toMinimap: "assets/maps/leafre_minimap.png",
        portalHint: "اطلع برج Orbis لـ Orbis Station ← رصيف <To Leafre> (리프레행)",
        toKr: "리프레 마을 (Leafre Town)", toEn: "Leafre Town",
        npcImg: "assets/npcs/alcaster.png", npcName: "ماتنساش تشتري كمية All Cure من Alcaster قبل ما تسافر Leafre!",
        text: "**3) السفر لـ Leafre (من Lv.73+ & 626+ M.ATT):** اطلع برج Orbis لـ **Orbis Station** ← انقل على رصيف **`<To Leafre> (리프레행)`** واركب السفينة لحد مدينة العمالقة **Leafre (`리프레`)** (واحفظ All Cure في شريط الاختصارات ضد Darkness!)."
      },
      {
        fromKr: "리프레 → 하늘 둥지 입구 → 하늘 둥지 2", fromEn: "Leafre → Entrance to Sky Nest → Sky Nest 1 → 2",
        fromMinimap: "assets/maps/leafre_minimap.png",
        toMinimap: "assets/maps/sky_nest_2_minimap.png",
        portalHint: "اخرج يمين فوق من Leafre ← West Border ← منصة الخشب فوق عند Norman ← 1 → 2",
        toKr: "하늘 둥지 2 (하둥2 — 뇌전 수리검!)", toEn: "Sky Nest 2 (M.ATT 626+)",
        npcImg: "assets/npcs/norman.png", npcName: "Norman (노만) فوق المنصة الخشب عند مدخل Sky Nest!",
        text: "في **Leafre Town** اخرج من **البوابة اليمين العلوية** لـ **Minar Forest: West Border** ← خش على البوابة العليا/يمين توصل **Entrance to Sky Nest** (صورة 4 بالأسفل — هتلاقي الـ NPC **Norman**) ← اطلع منصة الخشب اللي جنبه وادخل البوابة لـ **Sky Nest 1** ← امشي للبوابة التالية توصل **Sky Nest 2 (`하둥2`)** واستقر هنا لحد **Lv.85**!"
      }
    ],
    extraShots: [
      { src: "assets/blog/552_1.png", caption: "1) مخرج شرق Ellinia المؤدي إلى Evil Energy Forest 1 → 2 لقتال Grendel Clone" },
      { src: "assets/blog/552_2.png", caption: "2) شكل بوابة Dimension Door (차원의 문) في Evil Energy Forest 2" },
      { src: "assets/blog/848_1.jpg", caption: "3) الباب الخشبي فوق يمين Sharp Cliff 2 المؤدي لـ Holy Ground (امتحان الـ 5 أسئلة)" },
      { src: "assets/blog/868_5.png", caption: "4) مكان Norman في مدخل Sky Nest — اطلع منصة الخشب فوق توصل Sky Nest 1 → 2!" }
    ]
  },

  "stage-4#1": {
    fromWhere: "من Sky Nest 2 / Leafre (بديل سولو Lv.75–85+ لو عايز تفرم Chaos Scroll بدل Steely و معاك 650+ M.ATT) ← Red-Nose Pirate Den 2·3",
    timeNote: "سفينة Orbis ← Aquarium + دولفين بـ 10k لـ Herb Town ← يسار 3 خرائط",
    worldMap: "assets/worldmaps/WorldMap060.png",
    worldMapCaption: "من ميناء Herb Town (نقطة 1 بالدولفين) تخرج أقصى اليسار عبر 3 خرائط لحد Red-Nose 2 (نقطة 2، فيه بوابة ☆ Treasure Island) و 3!",
    steps: [
      {
        fromKr: "하늘 둥지 2 → 리프레 → 오르비스 → 아쿠아리움", fromEn: "Sky Nest 2 → Leafre → Orbis → Aquarium",
        fromMinimap: "assets/maps/sky_nest_2_minimap.png",
        toMinimap: "assets/maps/aquarium_minimap.png",
        portalHint: "Return Scroll لـ Leafre ← سفينة Orbis ← انزل برج Orbis B2 لقاع البحر ← Aquarium",
        toKr: "아쿠아리움 (Dolphin Taxi)", toEn: "Aquarium Town (عند الدولفين)",
        text: "استعمل **Return Scroll** يرجعك **Leafre** ← اركب سفينة **Orbis Station** ← انزل **Orbis Tower** بالـ Scrolls لحد قاع البرج (**B2 → Aqua Road**) ← امشي للوسط توصل مدينة **Aquarium (`아쿠아리움`)**."
      },
      {
        fromKr: "아쿠아리움 → 백초마을", fromEn: "Aquarium → Dolphin 10k → Herb Town → Red-Nose 1 → 2 · 3",
        fromMinimap: "assets/maps/aquarium_minimap.png",
        toMinimap: "assets/maps/red_nose_2_minimap.png",
        portalHint: "Dolphin بـ 10k في وسط Aquarium ← Herb Town ← البوابة اليسار 3 خرائط",
        toKr: "빨간코 해적단 소굴 2·3 (보물섬 ☆)", toEn: "Red-Nose Pirate Den 2·3 & Treasure Island ☆",
        text: "في وسط **Aquarium** كلّم **Dolphin (`돌고래`)** وادفع `10,000` ميزو ينقلك مباشرة لـ **Herb Town (`백초마을`)** *(أو من Orbis خد الطائر Crane لـ Mu Lung ثم 1,500 لـ Herb Town)*. في Herb Town اخرج **البوابة اليسار (أقصى الغرب)** وامشي خريطتين عبر 50/60-Year-Old Herb Fields لـ **Red-Nose Pirate Den 1 ← 2** (جوه الخريطة 2 تلاقي بوابة **☆ Treasure Island**) ← **3**!"
      }
    ]
  },

  "stage-4#2": {
    fromWhere: "من Sky Nest 2 / Leafre (لو حابب تلعب جروب 4 لاعبين عند Lv.71–100) ← Romeo & Juliet PQ",
    timeNote: "سفينة Orbis → Ariant + Camel Cab ← وسط Magatia تحت الساعة",
    steps: [
      {
        fromKr: "리프레 → 오르비스 → 아리안트", fromEn: "Leafre → Orbis → Ariant → Magatia",
        fromMinimap: "assets/maps/leafre_minimap.png",
        toMinimap: "assets/maps/magatia_town_minimap.png",
        portalHint: "سفينة Orbis ← سفينة Ariant ← Camel Cab بـ 1,500 ميزو لـ Magatia",
        toKr: "마가티아 마을", toEn: "Magatia Town",
        npcImg: "assets/npcs/camel_cab.png", npcName: "Camel Cab من Ariant يودّيك وسط Magatia",
        text: "من **Leafre** اركب سفينة **Orbis** ← انقل لرصيف **Ariant** ← كلّم الجمل **Camel Cab** يدخلك **Magatia Town**."
      },
      {
        fromKr: "마가티아 중앙", fromEn: "وسط مدينة Magatia → ممر Romeo & Juliet",
        fromMinimap: "assets/maps/magatia_town_minimap.png",
        toMinimap: "assets/maps/romeo_pq_render.png",
        portalHint: "انزل البوابة السرية في وسط المدينة بين مبنى Alcadno و Zenumist",
        toKr: "로미오와 줄리엣 파퀘 대기실", toEn: "Romeo & Juliet PQ Lobby",
        text: "في نص ساحة **Magatia** (بين مبنى Alcadno اليمين ومبنى Zenumist الشمال، بالظبط تحت المجسم الأوسط)، اضغط `(↑)` على البوابة المركزية تدخل صالة **Romeo & Juliet PQ** واجمع 4 لاعبين!"
      }
    ]
  },

  "stage-4#3": {
    fromWhere: "من El Nath Market (توك مخلّص التحول التالت عند Lv.70 ولسه M.ATT أقل من 626!) ← Magatia Lab 201 & 203",
    timeNote: "تمهيد آمن من Anti-Macro من Lv.70–74 لحد 626 M.ATT",
    steps: [
      {
        fromKr: "엘나스 → 오르비스 → 아리안트", fromEn: "El Nath → Orbis → Ariant → Magatia",
        fromMinimap: "assets/maps/el_nath_minimap.png",
        toMinimap: "assets/maps/magatia_town_minimap.png",
        portalHint: "اطلع Orbis Tower ← سفينة Ariant ← Camel Cab لـ Magatia",
        toKr: "마가티아 (Zenumist الشمال)", toEn: "Magatia → Zenumist Building",
        npcImg: "assets/npcs/camel_cab.png", npcName: "Camel Cab لوسط Magatia",
        text: "اطلع من **El Nath** عبر برج **Orbis Tower** لـ **Orbis Station** ← اركب سفينة **Ariant** ← كلّم **Camel Cab** يدخلك **Magatia**."
      },
      {
        fromKr: "제뉴미스트 연구소", fromEn: "Zenumist Building → Central Lab 201 & 203",
        fromMinimap: "assets/maps/magatia_town_minimap.png",
        toMinimap: "assets/maps/magatia_201_minimap.png",
        portalHint: "أقصى الشمال مبنى Zenumist ← الممر العلوي ← باب Lab 201 / 203",
        toKr: "제뉴미스트 연구소 201호 · 203호", toEn: "Magatia Lab Unit 201 & 203",
        text: "ادخل مبنى **Zenumist (`제뉴미스트`) أقصى شمال Magatia** واطلع للممر العلوي لباب **`Lab 201` (بدون Anti-Macro!)** و **`203`**. لفّل هنا 3–4 لفلات لحد ما ترفع **Ice Strike** وتوصل **M.ATT ≥ 626** ثم طير على **Sky Nest 2**!"
      }
    ]
  },

  // =========================================================================
  // STAGE 5 (Lv.85 - Lv.120)
  // =========================================================================
  "stage-5#0": {
    fromWhere: "من Sky Nest 2 (خطوتك السولو #1 أول ما تجيب Lv.85!) ← Valley of the Antelope (산양의 골짜기)",
    timeNote: "دقيقتين مشي في غابات شرق/جنوب Leafre بدون تكلفة",
    worldMap: "assets/worldmaps/WorldMap050.png",
    worldMapCaption: "خريطة Leafre (WorldMap050): من مدينة Leafre (نقطة 1) تخرج يمين وتنزل عبر Crossroad (نقطة 3) إلى Valley of the Antelope (نقطة 4)!",
    steps: [
      {
        fromKr: "하늘 둥지 2 → 리프레 마을", fromEn: "Sky Nest 2 → Leafre Town",
        fromMinimap: "assets/maps/sky_nest_2_minimap.png",
        toMinimap: "assets/maps/leafre_minimap.png",
        portalHint: "استعمل Return Scroll لـ Leafre (أو انزل من Sky Nest ← West Border ← شمال لـ Leafre)",
        toKr: "리프레 마을 (شرق المدينة)", toEn: "Leafre Town",
        text: "أول ما توصل **Lv.85** في **Sky Nest 2**: استعمل **Return Scroll** ينزلك وسط **Leafre Town** فوراً."
      },
      {
        fromKr: "리프레 → 숲의 서쪽/남쪽 → 산양의 골짜기", fromEn: "Leafre → West Border → Cranky/Crossroad → Valley of the Antelope",
        fromMinimap: "assets/maps/leafre_minimap.png",
        toMinimap: "assets/maps/antelope_valley_minimap.png",
        portalHint: "اخرج يمين من Leafre ← كمل للخرائط السفلى يمين (تعدّي Crossroad ← بوابة يمين تحت)",
        toKr: "산양의 골짜기 (버크 & 듀얼 버크)", toEn: "Valley of the Antelope (ضعف ثلج + Ilbi!)",
        text: "اخرج من بوابة **اليمين (أو اليمين فوق ← West Border)** وانزل في مسار غابات Minar لـ **Forest: Crossroad (`숲의 갈림길`)** ← ومن **Crossroad** انزل **البوابة اليمين السفلية** تدخلك مباشرة **Valley of the Antelope (`산양의 골짜기`)**! (خلي بالك لاحقاً عند Lv.120: نفس الشجرة اللي فوق يمين هنا هي بوابة التحول الرابع!)."
      }
    ]
  },

  "stage-5#1": {
    fromWhere: "من Valley of the Antelope / Leafre (لو لقيت بارتي قوي للـ Lv.85–105 بدل السولو) ← Forest of Crossroad (숲갈)",
    timeNote: "بوابة واحدة لفوق يسار من Antelope Valley!",
    steps: [
      {
        fromKr: "산양의 골짜기 / 리프레", fromEn: "Valley of the Antelope → Forest: Crossroad",
        fromMinimap: "assets/maps/valley_antelope_minimap.png",
        toMinimap: "assets/maps/forest_crossroad_minimap.png",
        portalHint: "البوابة اليسار/العلوية في Antelope Valley (أو يمين غابة Leafre)",
        toKr: "숲의 갈림길 (숲갈 — بارتي 2.45M/hr)", toEn: "Forest: Crossroad (2F / 3F)",
        text: "من **Valley of the Antelope** اخرج البوابة **اليسار العلوية** ترجعك خطوة واحدة إلى **Forest: Crossroad (`숲의 갈림길`)** — امسك الدور التاني أو التالت مع بارتي (أو ارجع سولو لـ Antelope Valley لو البارتي مش مكتمل)."
      }
    ]
  },

  "stage-5#2": {
    fromWhere: "من Valley of the Antelope / Leafre (خطوتك السولو التانية الأفضل عند Lv.94–120!) ← ماليزيا: Baichrola & Gallopera",
    timeNote: "Spinel بـ 3,000 ميزو + 5 دقايق مشي يمين لـ Kampung ثم انزل للحديقة",
    worldMap: "assets/worldmaps/WorldMap166.png",
    worldMapCaption: "خريطة ماليزيا (WorldMap166): Spinel ينزلك Trend Zone (1) ← امشي يمين 5 خرائط لـ Kampung (3) ← انزل يمين لـ Theme Park 3 (4) و Spooky Ent (5)!",
    steps: [
      {
        fromKr: "산양의 골짜기 → 리프레 (스피넬)", fromEn: "Antelope Valley → Leafre Town (عند Spinel)",
        fromMinimap: "assets/maps/leafre_minimap.png",
        toMinimap: "assets/maps/malaysia_trend_minimap.png",
        portalHint: "Return Scroll لـ Leafre ← كلّم Spinel بـ 3,000 ميزو ← Malaysia",
        toKr: "트렌드 존 메트로폴리스", toEn: "Trend Zone Metropolis (وصول Spinel)",
        npcImg: "assets/npcs/spinel.png", npcName: "Spinel (في وسط Leafre أو أي مدينة — 3,000 ميزو)",
        text: "استعمل **Return Scroll** من Antelope Valley لـ **Leafre Town** ← دور في يسار/وسط القرية على مرشدة السياحة **Spinel (`스피넬`)** ← ادفع **3,000 ميزو** واختار **Malaysia (`말레이시아`)** هتنزلك في مدينة **Trend Zone Metropolis**."
      },
      {
        fromKr: "트렌드 존 → 캄풍 마을", fromEn: "Trend Zone → Muddy Banks 1→3 → Kampung Village",
        fromMinimap: "assets/maps/malaysia_trend_minimap.png",
        toMinimap: "assets/maps/malaysia_kampung_minimap.png",
        portalHint: "اخرج أقصى اليمين ← امشي يمين 5 خرائط ورا بعض لـ Kampung Village",
        toKr: "캄풍 마을 (عند Ram للكويستات)", toEn: "Kampung Village (مقر Ram)",
        text: "في **Trend Zone** اجري **أقصى اليمين** وافضل ماشي في كل بوابة يمين 5 خرائط ورا بعض (`Metropolis Suburbs → Muddy Banks 1 → 2 → 3 → 4`) لحد ما توصل قرية **Kampung Village (`캄풍 마을`)** (هنا تلاقي **Ram** تاخد منه كويستات Targa/Scarlion بالمرة + في **Malek** بيديك +10 Fame لو 95+!)."
      },
      {
        fromKr: "캄풍 마을 → 판타지 테마파크 3 → 스푸키 월드 입구", fromEn: "Kampung → Hibiscus Road → Theme Park 3 (Baichrola) → Spooky Ent (Gallopera)",
        fromMinimap: "assets/maps/malaysia_kampung_minimap.png",
        toMinimap: "assets/maps/malaysia_spooky_ent_minimap.png",
        portalHint: "بوابة يمين/تحت Kampung (Hibiscus Road 1→2) ← كمل يسار لـ Theme Park 3 ← Spooky World Ent.",
        toKr: "스푸키 월드 입구 (갤러페라 Lv.94!)", toEn: "Spooky World Entrance (Gallopera)",
        text: "من **يمين Kampung Village** انزل البوابة السفلية على طريق الزهور (**Hibiscus Road 1 ← 2**) ← كمل البوابات للداخل توصل **Fantasy Theme Park 1 → 2 → 3** (`Baichrola Lv.87 — Steely!`) ← ومن آخر خريطة 3 ادخل **Spooky World Entrance (`스푸키 월드 입구`)** بتاعت **Gallopera (Lv.94 — GFA & Cape INT 10%)** وقعد فيها لحد **Lv.120**!"
      }
    ],
    extraShots: [
      { src: "assets/blog/1610_1.png", caption: "شكل قرية Kampung Village (عند Spinel و Ram) — من يمين القرية دي تنزل لبوابة الحديقة لـ Gallopera" }
    ]
  },

  "stage-5#3": {
    fromWhere: "من ماليزيا (Spooky World / Kampung) أو Leafre (بدائل 100–120 لكويست Nanuk GFA 10% أو بارتي Fire) ← Squids & Fire/Darkness",
    timeNote: "Spinel يرجعك من Kampung ← Orbis B2 ← Aquarium | أو Leafre شرق",
    worldMap: "assets/worldmaps/WorldMap040.png",
    worldMapCaption: "للـ Squids وكويست Nanuk: من Aquarium (1) اخرج أقصى اليمين من تحت لـ East Sea ← Deep Sea Gorge 1 (2) ← Deep Sea Gorge 2 (3)!",
    steps: [
      {
        fromKr: "말레이시아 → 오르비스 → 아쿠아리움", fromEn: "Malaysia → Orbis → Aquarium → Deep Sea Gorge 2",
        fromMinimap: "assets/maps/malaysia_kampung_minimap.png",
        toMinimap: "assets/maps/dangerous_gorge_2_minimap.png",
        portalHint: "Spinel من Kampung → Orbis → Orbis Tower B2 → Aquarium → أقصى اليمين تحت",
        toKr: "위험한 바다 협곡 2 (Squids + Nanuk GFA 10%)", toEn: "Deep Sea Gorge 2 (Squids 100+)",
        npcImg: "assets/npcs/spinel.png", npcName: "كلّم Spinel في Kampung Village يرجعك لـ Orbis/Leafre بـ 3,000 ميزو!",
        text: "لـ **Squids (ولمهمة Nanuk Lv.95 لـ GFA 10% مضمون)**: ارجع **Kampung** وكلم **Spinel** ترجع **Orbis** ← انزل **Orbis Tower B2** لقاع البحر ← امشي للوسط لمدينة **Aquarium** ← اخرج **أقصى اليمين تحت** إلى East Sea → Gorge 1 → **Deep Sea Gorge 2**!"
      },
      {
        fromKr: "리프레 → 숲의 갈림길 → 불과 어둠의 전장", fromEn: "Leafre → Crossroad → Fire & Darkness Left 2",
        fromMinimap: "assets/maps/leafre_minimap.png",
        toMinimap: "assets/maps/fire_darkness_minimap.png",
        portalHint: "من Crossroad البوابة الشمال-يمين لخرائط Kentaurus → 좌2",
        toKr: "불과 어둠의 전장 (좌2)", toEn: "Battlefield of Fire & Darkness Left 2",
        text: "ولـ **Fire & Darkness Left 2 (`불어전 좌2`)**: من **Leafre** امشي لـ **Crossroad** ← خد الطريق الشمال-يمين لمناطق الـ Kentaurus (**Battlefield of Fire & Darkness**) والمنصة الشمال (`좌2`)."
      }
    ]
  },

  "stage-5#4": {
    fromWhere: "من Forest of Crossroad / Leafre (بديل 30 غرفة فاضية للـ Red Kentaurus عند Lv.88–112) ← Round Table (☆)",
    timeNote: "من Crossroad البوابة شمال يمين ← بوابة النجمة ☆",
    steps: [
      {
        fromKr: "숲의 갈림길 → 불과 물의 전장", fromEn: "Forest: Crossroad → Battlefield of Fire & Water → Round Table ☆",
        fromMinimap: "assets/maps/forest_crossroad_minimap.png",
        toMinimap: "assets/maps/round_table_minimap.png",
        portalHint: "البوابة الشمال/يمين في Crossroad ← Battlefield of Fire & Water ← بوابة ☆ (↑)",
        toKr: "켄타우로스의 원탁 (☆ — 30 غرفة)", toEn: "Round Table Minidungeon (☆)",
        text: "من **Forest: Crossroad** اطلع من **البوابة الشمال-يمين** تدخل **Battlefield of Fire & Water** ← دور على بوابة **☆ Minidungeon** المضيئة واضغط `(↑)`! (احذر الدور التاني فيه Blue Kentaurus مقاوم للثلج — ركّز على Red & Black فقط)."
      }
    ]
  },

  // =========================================================================
  // STAGE 6 (Lv.120 - Lv.140)
  // =========================================================================
  "stage-6#0": {
    fromWhere: "من ماليزيا (Gallopera عند Lv.120) ← التحول الرابع الكامل (El Nath → Eos 44F 10M → Tatamo → Gritto) ← Corba إلى ToT: Road of Regrets 3 & 4",
    timeNote: "جهّز 10M ميزو عشان تشتري Secret Spell Scroll من Eos 44F + كويستات 333 ToT",
    worldMap: "assets/worldmaps/WorldMap080.png",
    worldMapCaption: "خريطة Temple of Time (WorldMap080): من Corba (1) ← Three Doors (2) ← Memory Lane 1~5 (3) ← Road of Regrets 3·4 (4)!",
    steps: [
      {
        fromKr: "말레이시아 → 엘나스 (로베이라) → 에오스탑 44층", fromEn: "Malaysia → El Nath (Robeira) → Ludibrium Eos 44F (Mirgel 10M)",
        fromMinimap: "assets/maps/malaysia_kampung_minimap.png",
        toMinimap: "assets/maps/eos_44_minimap.png",
        portalHint: "Spinel → Orbis → El Nath (Robeira) ← سافر Ludibrium → Eos Tower 44F (Mirgel بـ 10M!)",
        toKr: "에오스 탑 44층 (미르겔 — 10,000,000 ميزو)", toEn: "Eos Tower 44F (Secret Spell Scroll 10M)",
        npcImg: "assets/npcs/spinel.png", npcName: "ماتروحش 66F! Mirgel في الدور 44F (باستعمال Activation Scrolls عند 71F ثم 41F)!",
        text: "**1) بداية التحول الرابع (Lv.120):** ارجع بالـ **Spinel** من Kampung لـ **Orbis** ← انزل لـ **El Nath** وكلم **Robeira**! بعدها سافر **Ludibrium** ← ادخل **Eos Tower 100F** وانزل باستعمال Activation Scrolls عند حجر `71F` و `41F` واطلع 3 أدوار لـ **الدور `44F` عند Mirgel** (صورة 1 بالأسفل) واشتري **`Secret Spell Scroll` بـ 10,000,000 ميزو** *(بدل ما تلف تدور على Manon & Griffey!)*."
      },
      {
        fromKr: "리프레 (촌장 타타모) → 산양의 골짜기", fromEn: "Leafre (Tatamo) → Valley of the Antelope → شجرة Gritto",
        fromMinimap: "assets/maps/valley_antelope_minimap.png",
        toMinimap: "assets/maps/forest_priest_minimap.png",
        portalHint: "سافر Leafre → بدّل عند العمدة Tatamo ← روح Antelope Valley فوق يمين أعلى الشجرة (↑)",
        toKr: "사제의 숲 (그리토 — 4차 전직!)", toEn: "Forest of the Priest (Arch Mage I/L!)",
        npcImg: "assets/npcs/tatamo.png", npcName: "لازم تكلّم العمدة Tatamo في وسط Leafre الأول قبل ما تطلع لـ Gritto!",
        text: "**2) التحول إلى Arch Mage:** سافر من Orbis لـ **Leafre** ← كلّم العمدة **Tatamo (`타타모` في نص المدينة — صورة 2)** يبدّل لك السكرول إلى `Heroic Pentagon` & `Heroic Star`! ← اخرج يمين تحت لـ **Valley of the Antelope (`산양의 골짜기`)** ← اتسلق **أعلى فرع شجرة أقصى اليمين** (صورة 3) واضغط `(↑)` تدخل **Forest of the Priest** ← كلّم **Gritto (`그리토` صورة 4)** ومبروك **Arch Mage + Maple Warrior + Blizzard**!"
      },
      {
        fromKr: "리프레 정거장 (코르바) → 세 개의 문", fromEn: "Leafre Station (Corba) → Temple of Time: Three Doors",
        fromMinimap: "assets/maps/leafre_minimap.png",
        toMinimap: "assets/maps/tot_three_doors_minimap.png",
        portalHint: "Return Scroll لـ Leafre ← أقصى يمين محطة السفينة ← كلّم التنين Corba",
        toKr: "시간의 신전: 세 개의 문", toEn: "Temple of Time (Three Doors)",
        npcImg: "assets/npcs/corba.png", npcName: "التنين Corba في محطة Leafre يحوّلك ويسوقك في السماء إلى ToT!",
        text: "**3) السفر إلى Temple of Time:** استعمل Return Scroll ترجع **Leafre** ← امشي **أقصى يمين محطة سفينة Leafre** وكلّم التنين **Corba (`코르바`)** ← هيسوقك طيران في السماء لحد **Temple of Time: Three Doors (`세 개의 문`)**!"
      },
      {
        fromKr: "추억의 길 1~5 → 후회의 길 3·4", fromEn: "Memory Lane 1~5 (333 Quests) → Road of Regrets 3 & 4",
        fromMinimap: "assets/maps/tot_memory_1_minimap.png",
        toMinimap: "assets/maps/tot_regrets_3_minimap.png",
        portalHint: "الباب الأزرق الشمال (Memory 1→5 تخلص كويستات 333) ← تتفتح بوابة Regrets 1→2→3→4",
        toKr: "후회의 길 3 · 4 (143 Magic Acc!)", toEn: "Road of Regrets 3 & 4",
        text: "في **Three Doors**: ادخل الباب **الأزرق الشمال** لـ **Memory Lane 1 → 5** وخلص مهام قتل **333** وحش في كل خريطة عند `Temple Keeper` (ومعاك Dodo / بوس Memory 5 لو مطلوب) ← بمجرد تسليم **Memory 5**، تطلع للباب الأوسط / الممر العلوي اللي بيوديك **Road of Regrets 1 → 2 → 3 & 4**! (اتأكد من دقة **Magic Accuracy ≥ 143** قبل Regrets 3!)."
      }
    ],
    extraShots: [
      { src: "assets/blog/1377_3.png", caption: "1) Mirgel في Eos Tower 44F — بتشتري منه Secret Spell Scroll بـ 10M (مش 66F!)" },
      { src: "assets/blog/1377_4.png", caption: "2) العمدة Tatamo في نص Leafre — استبدل عنده السكرول أولاً للنجوم" },
      { src: "assets/blog/1375_2.png", caption: "3) الفتحة السرية أعلى شجرة يمين Valley of the Antelope لـ Forest of the Priest" },
      { src: "assets/blog/1375_3.png", caption: "4) مدرب الـ 4th Job (Gritto) جوه Forest of the Priest!" }
    ]
  },

  "stage-6#1": {
    fromWhere: "من Temple of Time / Leafre (خيار الجروب فقط لو معاك Big Bang Lv.20 + 940 M.ATT و Speed Gear) ← Deep Sea Gorge 2 (깊바협2!)",
    timeNote: "Corba ← Leafre ← سفينة Orbis ← انزل Orbis Tower B2 ← Aquarium ← Gorge 1 → 2",
    worldMap: "assets/worldmaps/WorldMap040.png",
    worldMapCaption: "Aqua Road (WorldMap040): من Aquarium (1) اخرج أقصى اليمين من الأسفل إلى Gorge 1 (2) ثم Deep Sea Gorge 2 (3)!",
    steps: [
      {
        fromKr: "시간의 신전 → 리프레 → 오르비스", fromEn: "Temple of Time → Leafre → Orbis Tower B2",
        fromMinimap: "assets/maps/tot_regrets_3_minimap.png",
        toMinimap: "assets/maps/aquarium_minimap.png",
        portalHint: "Three Doors → Corba لـ Leafre ← سفينة Orbis ← برج B2 ← Aquarium",
        toKr: "아쿠아리움 (Aquarium)", toEn: "Aquarium Town",
        text: "ارجع من **Three Doors** عند Corba إلى **Leafre** ← اركب سفينة **Orbis Station** ← انزل **Orbis Tower B2** لقاع البحر ← امشي للوسط لمدينة **Aquarium** *(أو استعمل VIP Teleport Rock على عضو في البارتي جوه مباشرة!)*."
      },
      {
        fromKr: "아쿠아리움 → 위험한 바다 협곡 1 → 2", fromEn: "Aquarium → East Sea → Gorge 1 → Deep Sea Gorge 2",
        fromMinimap: "assets/maps/aquarium_minimap.png",
        toMinimap: "assets/maps/dangerous_gorge_2_minimap.png",
        portalHint: "أقصى اليمين من أسفل Aquarium ← East Sea ← البوابة تحت لـ Gorge 1 ← Gorge 2",
        toKr: "깊은 바다 협곡 2 (깊바협2)", toEn: "Deep Sea Gorge 2 (BB 20 + 940 M.ATT)",
        text: "في **Aquarium** اسبح لبوابة **أقصى اليمين في القاع** (`East Sea Fork`) ← انزل البوابة السفلية لـ **Dangerous Sea Gorge 1** ← كمل للبوابة اليمين/السفلية تدخل **Deep Sea Gorge 2 (`깊바협2`)** لبارتي الـ Gobies!"
      }
    ]
  },

  "stage-6#2": {
    fromWhere: "من Road of Regrets 4 (بديل إضافي لما تفتح طريق Dodo عند Lv.135–140) أو Leafre ← Oblivion 1·2 & Restoring Memory (☆)",
    timeNote: "كمل يمين بعد Dodo لـ Oblivion 1·2 | أو من غابة التنانين لـ Restoring Memory ☆",
    steps: [
      {
        fromKr: "후회의 길 4 → 잊혀진 회랑 (도도)", fromEn: "Regrets 4 → Broken Corridor (Dodo Boss) → Oblivion 1·2",
        fromMinimap: "assets/maps/tot_regrets_4_minimap.png",
        toMinimap: "assets/maps/tot_oblivion_2_minimap.png",
        portalHint: "كمل يمين لـ Regrets 5 ← اقتل Dodo + خد التصريح ← ادخل Oblivion 1 → 2",
        toKr: "망각의 길 1 · 2 (ضعف ثلج!)", toEn: "Road to Oblivion 1 & 2",
        text: "من **Road of Regrets 4** كمل يمين لخريطة **Regrets 5** (اقتل البوس **Dodo** وسلّم الكويست عند `Record Keeper`) فيتفتحلك طريق **Road to Oblivion 1 → 2** (وكلها ضعف ثلج خالص!)."
      },
      {
        fromKr: "리프레 (غابة التنانين) → 남겨진 용의 둥지", fromEn: "Leafre East Dragons → Left Behind Dragon Nest → Restoring Memory ☆",
        fromMinimap: "assets/maps/left_behind_minimap.png",
        toMinimap: "assets/maps/restoring_memory_minimap.png",
        portalHint: "من شرق غابات التنانين في Leafre ← Left Behind ← اضغط ↑ على ☆",
        toKr: "부활하는 기억 (☆ — 30 غرفة Skelegon)", toEn: "Restoring Memory (☆ في Leafre!)",
        text: "خريطة **Restoring Memory ☆** موجودة في **Leafre** (مش جوه ToT!): من مدينة **Leafre** اجري شرق داخل غابات التنانين لحد **Left Behind Dragon Nest (`남겨진 용의 둥지`)** واقف في بوابة **☆ Minidungeon** واضغط `(↑)` (30 غرفة فاضية للـ Skelegons)!"
      }
    ]
  },

  "stage-6#3": {
    fromWhere: "من أي مدينة (إضافي عند Lv.132–143+ لـ Raids/Bosses تحديث 27 نوفمبر فقط) ← Neo Tokyo Part 1",
    timeNote: "Spinel بـ 3,000 ميزو → Mushroom Shrine → Asia (Kamuna)",
    worldMap: "assets/worldmaps/WorldMap161.png",
    worldMapCaption: "خريطة Zipangu: Spinel بينزلك Mushroom Shrine وتتكلم مع Asia (بوابة Kamuna) عشان تدخل مراحل Neo Tokyo!",
    steps: [
      {
        fromKr: "리프레 / أي مدينة (스피넬)", fromEn: "أي مدينة بها Spinel → Zipangu Mushroom Shrine",
        fromMinimap: "assets/maps/leafre_minimap.png",
        toMinimap: "assets/maps/showa_minimap.png",
        portalHint: "Spinel بـ 3,000 ميزو ← Zipangu / Mushroom Shrine ← كلّم NPC Asia",
        toKr: "지팡구 버섯신사 → 네오도쿄 파트 1", toEn: "Mushroom Shrine → Neo Tokyo Part 1",
        npcImg: "assets/npcs/spinel.png", npcName: "Spinel (3,000 ميزو لـ Zipangu / 버섯신사)",
        text: "في أي مدينة كلّم **Spinel** وادفع **3,000 ميزو** واختار **Zipangu / Mushroom Shrine (`일본 - 버섯신사`)** ← دور في المدينة على الـ NPC **Asia (`아시아`)** للوصول إلى مهمات و Raids **Neo Tokyo Part 1** (للبوسات والعملات الفضية مش للتلفيل المستمر)."
      }
    ]
  },

  // =========================================================================
  // STAGE 7 (Lv.140 - Lv.200)
  // =========================================================================
  "stage-7#0": {
    fromWhere: "من Road of Regrets 3 & 4 (خطوتك الأخيرة من Lv.140 لحد Lv.200!) ← Road to Oblivion 2·4 & Beyond Memory (☆)",
    timeNote: "بعد تسليم Dodo & كويستات Oblivion 1–3 توصل Oblivion 4 وبوابة ☆ الخاصة (172+ Acc)",
    worldMap: "assets/worldmaps/WorldMap080.png",
    worldMapCaption: "خريطة Temple of Time الكاملة (WorldMap080): من Regrets 4 (نقطة 4) تكمل عبر Oblivion 1·2 (نقطة 5) حتى Oblivion 4 وبوابة Beyond Memory ☆ (نقطة 6)!",
    steps: [
      {
        fromKr: "후회의 길 4 → 잊혀진 회랑 (도도)", fromEn: "Regrets 4 → Dodo (Regrets 5) → Oblivion 1 → 2 → 3",
        fromMinimap: "assets/maps/tot_regrets_4_minimap.png",
        toMinimap: "assets/maps/tot_oblivion_2_minimap.png",
        portalHint: "كمل لـ Regrets 5 واقتل Dodo + خلّص كويستات 333 في Oblivion 1 → 2 → 3",
        toKr: "망각의 길 2 · 3 (Oblivion 2·3)", toEn: "Road to Oblivion 2 & 3 (Ice Weakness!)",
        npcImg: "assets/npcs/corba.png", npcName: "استعمل Hidden Portal الدور التالت جوه Three Doors للرجوع السريع!",
        text: "من **Road of Regrets 4** كمل للبوس **Dodo** وسلّم الكويست عند `Record Keeper` ← اتفتحلك طريق **Oblivion 1 → 2 → 3**! خلّص مهام الـ 333 السريعة (كل الحراس هناك **ضعف ثلج لـ Blizzard**!). وبمجرد ما تفتح الدور التالت، تقدر تستخدم **البوابة المخفية فوق في Three Doors** عشان تتنطط لهناك في ثانية!"
      },
      {
        fromKr: "망각의 길 3 → 망각의 길 4 → 기억이 닿지 않는 곳 (☆)", fromEn: "Oblivion 3 → Oblivion 4 → Beyond Memory ☆ (Lv.140–200)",
        fromMinimap: "assets/maps/tot_oblivion_2_minimap.png",
        toMinimap: "assets/maps/tot_oblivion_4_minimap.png",
        portalHint: "البوابة اليمين لـ Oblivion 4 (172 Magic Acc!) ← جوه الماب بوابة ☆ (↑)",
        toKr: "망각의 길 4 / 기억이 닿지 않는 곳 (☆)", toEn: "Road to Oblivion 4 & Beyond Memory ☆",
        text: "ادخل البوابة اليمين من Oblivion 3 إلى **Road to Oblivion 4 (`망각의 길 4`)** (اتأكد إن **Magic Accuracy ≥ 172**!). لو القنوات زحمة أو عايز غرفة خاصة 100% لوحدك للـ End-Game لحد **Lv.200**، امشي لنص/طرف الخريطة واقف على بوابة **☆ Minidungeon** المضيئة (**`기억이 닿지 않는 곳 ☆`**) واضغط `(↑)`!"
      }
    ],
    extraShots: [
      { src: "assets/blog/1610_3.png", caption: "اقف على بوابة النجمة السداسية ☆ جوه Oblivion 4 واضغط (↑) للدخول لـ Beyond Memory ☆ حتى Lv.200!" }
    ]
  },

  "stage-7#1": {
    fromWhere: "من Oblivion 4 / ToT (خيار الجروب الهادي فقط لتوفير Elixir بـ Big Bang 30 + 940 M.ATT) ← Deep Sea Gorge 2 (깊바협2)",
    timeNote: "Corba ← Leafre ← Orbis Tower B2 ← Aquarium ← يمين تحت",
    worldMap: "assets/worldmaps/WorldMap040.png",
    worldMapCaption: "Aqua Road (WorldMap040): من Aquarium (1) اسبح يمين القاع لـ Gorge 1 (2) ← Deep Sea Gorge 2 (3)!",
    steps: [
      {
        fromKr: "망각의 길 4 → 리프레 → 오르비스 → 아쿠아리움", fromEn: "Oblivion 4 → Three Doors → Corba → Leafre → Aquarium",
        fromMinimap: "assets/maps/tot_oblivion_4_minimap.png",
        toMinimap: "assets/maps/aquarium_minimap.png",
        portalHint: "Return + Corba لـ Leafre ← سفينة Orbis ← برج B2 ← Aquarium (أو VIP Rock)",
        toKr: "아쿠아리움 (Aquarium)", toEn: "Aquarium Town",
        text: "اخرج من ToT عبر **Three Doors → Corba** إلى **Leafre** ← اركب سفينة **Orbis** ← انزل **Orbis Tower B2** لقاع البحر ← امشي للوسط لـ **Aquarium** *(أو اضغط Teleport Rock على عضو بارتي جوه)*."
      },
      {
        fromKr: "아쿠아리움 → 위험한 바다 협곡 2", fromEn: "Aquarium → East Sea → Gorge 1 → Deep Sea Gorge 2",
        fromMinimap: "assets/maps/aquarium_minimap.png",
        toMinimap: "assets/maps/dangerous_gorge_2_minimap.png",
        portalHint: "أقصى يمين القاع في Aquarium ← East Sea ← Gorge 1 ← Gorge 2",
        toKr: "위험한 바다 협곡 2 (깊바협2 — BB 30)", toEn: "Deep Sea Gorge 2 (Big Bang 30)",
        text: "من **Aquarium** اخرج **أقصى اليمين من الأسفل** ← **East Sea** ← انزل لـ **Gorge 1** ← **Deep Sea Gorge 2 (`깊바협2`)** والعب بـ Big Bang 20/30 مع Speed تحت المية!"
      }
    ]
  },

  "stage-7#2": {
    fromWhere: "من Oblivion 4 (بوس Lyka لـ Chaos 60%) أو Leafre (Minidungeon فارم ☆) ← Oblivion 5 & Restoring / Newt ☆",
    timeNote: "بوابة يمين Oblivion 4 → 5 | أو شرق غابة التنانين في Leafre",
    worldMap: "assets/worldmaps/WorldMap050.png",
    worldMapCaption: "خريطة Leafre (نقطة 5 فوق): في غابة التنانين شرق Leafre تلاقي Restoring Memory ☆ (Left Behind) و Newt Zone ☆ (Destroyed Nest)!",
    steps: [
      {
        fromKr: "망각의 길 4 → 망각의 길 5 (라이카)", fromEn: "Oblivion 4 → Oblivion 5 (Boss Lyka)",
        fromMinimap: "assets/maps/tot_oblivion_4_minimap.png",
        toMinimap: "assets/maps/tot_oblivion_5_render.png",
        portalHint: "بعد تسليم كويست Oblivion 4 ← البوابة اليمين/العلوية لـ Oblivion 5",
        toKr: "망각의 길 5 (라이카 Boss!)", toEn: "Road to Oblivion 5 (Lyka Chaos 60%)",
        text: "للبوس **Lyka (`라이카`)** وفرصة **Chaos Scroll 60% / Mastery Books**: من **Oblivion 4** (بعد كويست الـ 333) ادخل البوابة اليمين/العلوية تدخلك **Road to Oblivion 5 (`망5`)**."
      },
      {
        fromKr: "리프레 (غابة التنانين الشرقية)", fromEn: "Leafre → Left Behind / Destroyed Dragon Nest → ☆",
        fromMinimap: "assets/maps/left_behind_minimap.png",
        toMinimap: "assets/maps/newt_zone_minimap.png",
        portalHint: "Left Behind لـ Restoring ☆ | أو Destroyed Nest لـ Newt Protected Zone ☆ (↑)",
        toKr: "부활하는 기억 (☆) / 뉴트 보호구역 (☆)", toEn: "Restoring Memory ☆ & Newt Protected Zone ☆",
        text: "وللميني دنجن المربح في **Leafre**: اخرج من غابات التنانين شرق Leafre إلى **Left Behind Dragon Nest** واضغط `(↑)` على **Restoring Memory ☆**، أو كمل يمين لـ **Destroyed Dragon Nest** لدخول **Newt Protected Zone (`뉴트 보호구역 ☆`)**!"
      }
    ]
  }
};
