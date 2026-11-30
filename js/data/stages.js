window.IL_STAGES = [
  // =========================================================================
  // STAGE 0: Lv.0 - Lv.8 (Maple Island -> Ellinia)
  // =========================================================================
  {
    id: "stage-0",
    levelRange: "Lv.0 – Lv.8",
    minLevel: 0,
    maxLevel: 8,
    shortTitle: "المرحلة 0: جزيرة المبتدئين (0→8)",
    fullTitle: "من لفل 0 لحد لفل 8 — بداية الساحر على Maple Island والتحول الأول بدري في Ellinia!",
    jobTitle: "Beginner (التجهيز للتحول الأول)",
    krJob: "초보자 → Lv.8 마법사 전직",
    icon: "assets/items/wand_wood.png",
    kpis: [
      { label: "أهم رقم مطلوب", val: "Lv.8 + INT 20+ (أول تحول في اللعبة!)" },
      { label: "مكان البداية", val: "Maple Island → Southperry" },
      { label: "وجهة التحول", val: "Ellinia Magic Library" }
    ],
    build: {
      statRule: "على عكس كل الوظائف التانية اللي بتستنى لـ Lv.10، الساحر بيتحوّل بدري عند **Lv.8**! عشان كده من لفل 1 لحد لفل 8: أول ما توصل لفل 8 اتأكد إن الـ **INT الأساسي (Base INT) بتاعك 20 على الأقل** (ولو ماشي All-INT حط كل نقطك في INT وسيب STR و DEX على 4 و LUK على 4!). خد بالك متضغطش Auto-Assign عشان ميحطلكش في STR أو DEX!",
      allLukWarning: "تحذير مهم للـ 1st Job (مذكور في مقالة 827): إوعى تقعد في جزيرة المبتدئين لحد لفل 9 أو 10! لو استنيت للفل 10 بتضيع على نفسك نقط MaxMP مهمة جداً من مهارة Improved MaxMP Increase! اتحوّل أول ما تلمس لفل 8 بالظبط!",
      skillRoutes: [
        {
          name: "سكيلات الـ Beginner (Lv.1–8)",
          desc: "أنت في الجزيرة هتلم 6 نقط Beginner SP (منفصلة تماماً ومبتروحش للـ Magician):",
          sequence: [
            { skill: "Recovery / Nimble Feet", sp: "اختياري للحركة" },
            { skill: "Three Snails", sp: "3 (لو عايز تضرب من بعيد بصدف القواقع)" }
          ]
        }
      ],
      skillExplanations: [
        "نقط الـ Beginner SP مبتتحسبش في سكيلات الـ Magician، فوزّعهم براحتك على Three Snails و Nimble Feet عشان تخلص الجزيرة في دقائق.",
        "حافظ على كل نقطة AP في **INT** بس (لحد 20+ عند Lv.8، وسيب STR/DEX = 4 و LUK = 4 إلا لو عامل حساب Normal-INT من البداية — وبرضه يفضّل تبتدي All-INT في 1–30!)."
      ],
      patch20Alerts: [
        "في MapleLand 2.0 الـ EXP لـ Lv.1→8 سريع جداً: Lv.1→2 محتاج 15 EXP بس، و Lv.7→8 محتاج 560 EXP فقط!",
        "تقدر تخلّص كويستات Mai و Lucas الدائمة في Amherst في 10 دقايق عشان تاخد مصروفك الأول وبوشنات مجانية."
      ]
    },
    maps: {
      moveRuleSummary: "🥇 خطة البداية السولو الوحيدة (من لفل 0 إلى لفل 8): امشي يمين على طول من Mushroom Town لحد Southperry واقتل القواقع والعيش الغراب، وأول ما توصل لفل 8 ومعاك Base INT 20 اركب السفينة فوراً!",
      huntingSpots: [
        {
          tier: "solo",
          soloOrder: "الخطوة رقم (1) الوحيدة — من لفل 1 إلى لفل 8 (أول مرحلة سولو)",
          name: "من لفل 1 إلى 8: حقول Amherst وغرب Southperry",
          krName: "암허스트 / 사우스페리 서쪽 필드",
          levelRec: "Lv.1 – Lv.8",
          badge: "بداية سريعة",
          badgeType: "primary",
          render: "assets/maps/maple_southperry_render.png",
          minimap: "assets/maps/maple_amherst_minimap.png",
          mobs: "Snail (Lv.1), Blue Snail (Lv.2), Shroom (Lv.3), Red Snail (Lv.4)",
          why: "أسرع وحوش تجيبلك Lv.8 بـ 560 EXP بس من غير خسارة بوشنات. ولو وقعتلك Red Snail Shells أو صدفة ملونة اعمل كويستات Amherst السريعة.",
          moveSignal: "أول ما تشوف كلمة Lv.8 + معاك 20+ INT، اركب السفينة من Southperry فوراً!"
        }
      ],
      minidungeons: []
    },
    travel: {
      overview: "رحلة البداية المصورة من Mushroom Village لميناء Southperry، ثم السفينة لقارة Victoria Island، ثم التاكسي لمدينة السحرة Ellinia للتحول الأول عند Lv.8!",
      annotatedMaps: [
        {
          title: "خريطة جزيرة المبتدئين (WorldMap000) — دايماً اتحرك لليمين لحد Southperry!",
          subtitle: "الساحر بيتحوّل عند Lv.8 + INT 20+ (قبل كل الوظائف التانية بلفلين!)",
          image: "assets/worldmaps/WorldMap000.png",
          width: 640,
          height: 452,
          paths: [
            { points: [[140, 146], [189, 137], [301, 220], [370, 263], [396, 300]], color: "#38bdf8", dashed: false }
          ],
          nodes: [
            { num: 1, x: 140, y: 146, kr: "버섯마을", en: "Mushroom Town (البداية)", color: "#fbbf24", dx: 45, dy: -26 },
            { num: 2, x: 189, y: 137, kr: "달팽이 사냥터", en: "Snail Fields (Lv.1–5)", color: "#38bdf8", dx: 70, dy: -16 },
            { num: 3, x: 301, y: 220, kr: "암허스트", en: "Amherst (وسط الجزيرة + كويست Mai)", color: "#a855f7", dx: -10, dy: -32 },
            { num: 4, x: 396, y: 300, kr: "사우스페리", en: "Southperry Port (السفينة عند Lv.8!)", color: "#10b981", dx: 20, dy: 28 }
          ]
        }
      ],
      extraImages: [
        { src: "assets/blog/827_1.jpg", caption: "مدخل مكتبة السحرة Magic Library أعلى شجرة Ellinia عند Grendel" }
      ],
      routes: [
        {
          title: "الطريق بالتفصيل: من Mushroom Town → Southperry → Ellinia Magic Library (عند Lv.8)",
          summaryTime: "تتحرك لليمين دايماً في الجزيرة — وفي Victoria تاخد Regular Cab لـ Ellinia",
          steps: [
            {
              fromKr: "버섯마을 → 암허스트", fromEn: "Mushroom Town → Amherst",
              fromMinimap: "assets/maps/maple_amherst_minimap.png",
              toMinimap: "assets/maps/maple_southperry_minimap.png",
              portalHint: "البوابات اليمين على طول ← الميناء",
              toKr: "사우스페리 (사선항구)", toEn: "Southperry Port (عند Lv.8)",
              npcImg: "assets/npcs/shanks.png", npcName: "Shanks (قبطان السفينة في Southperry)",
              text: "اقتل القواقع وانت ماشي لليمين لحد Amherst ← كمّل يمين لميناء Southperry. أول ما توصل **Lv.8 + Base INT 20+** كلّم الكابتن Shanks واركب السفينة لـ Lith Harbor!"
            },
            {
              fromKr: "리스항구", fromEn: "Lith Harbor",
              fromMinimap: "assets/maps/lith_harbor_minimap.png",
              toMinimap: "assets/maps/ellinia_minimap.png",
              portalHint: "Regular Cab (التاكسي العادي الأصفر)",
              toKr: "엘리니아 (마법도서관)", toEn: "Ellinia Magic Library (Grendel)",
              npcImg: "assets/npcs/regular_cab.png", npcName: "Regular Cab (في نص Lith Harbor)",
              text: "أول ما تنزل الميناء كلّم التاكسي العادي واختار **Ellinia**. جوه المدينة اطلع فوق قمة الشجرة في النص وادخل **Magic Library** ← كلّم **Grendel** وتحوّل لـ Magician!"
            }
          ]
        }
      ]
    },
    gear: {
      priorityTip: "ماتشتريش أي لبس من المتاجر في الجزيرة! أول ما تتحول Magician عند Lv.8 هتاخد أول Wood Wand (أو اشتريه من متجر Ellinia بـ ~500 ميزو) وأول HP/MP Potions.",
      items: [
        { slot: "سلاح Lv.8", name: "Wooden Wand / Hardwood Wand", icon: "assets/items/wand_wood.png", desc: "أول سلاح ساحر عند Lv.8 — تقدر تشتريه من متجر Ellinia وتسيبه معاك لحد Lv.30–40 لو مسكرل M.ATT 100% عند Elmos." },
        { slot: "الدرع الواقي", name: "معدات المبتدئين → Pan Lid (عند Lv.10+)", icon: "assets/items/shield_pan_lid.png", desc: "أول ما تنزل Victoria ابدأ جمع/اشتري Pan Lid (Lv.10 Common Shield بدون شروط!)." }
      ]
    },
    questIds: ["q-maple-island-start", "q-1st-job-mage"]
  },

  // =========================================================================
  // STAGE 1: Lv.8 - Lv.30 (1st Job: Magician)
  // =========================================================================
  {
    id: "stage-1",
    levelRange: "Lv.8 – Lv.30",
    minLevel: 8,
    maxLevel: 30,
    shortTitle: "المرحلة 1: Magician (8→30)",
    fullTitle: "من لفل 8 لحد لفل 30 — تأسيس الساحر (MP Increase قبل Claw)، خطة All-INT، وأول أرباح",
    jobTitle: "Magician (الساحر — التحول الأول)",
    krJob: "1차 전직 매지션 (67 SP)",
    icon: "assets/items/weapon_paintbrush.png",
    kpis: [
      { label: "ترتيب الـ SP الإجباري", val: "EB 1 → MP Rec 5 → MaxMP 10 → Claw 20" },
      { label: "الـ Build الأفضل", val: "All-INT (LUK = 4, الباقي كله INT!)" },
      { label: "المهمات الذهبية", val: "تايلاند +3 Fame + Alex + Evil Eye 99" }
    ],
    build: {
      statRule: "حسب أحدث تحديث في مقالة 827 و 685 (نوفمبر 2026): **ابدأ All-INT**! يعني حط كل الـ AP في **INT** وسيب LUK = 4 و STR/DEX = 4. ليه؟ لأن في 1–40 كل نقطة INT بتساوي 1 M.ATT، فكل نقطة تحطها في LUK بدري هي خسارة صافية في الضرب! (حتى لو عايز تحوّل Normal-INT بعدين عشان أسلحة Lv.50–70، هتحوّل لما تجيب Zakum Helmet أو بدروع الـ LUK مش دلوقتي!).",
      allLukWarning: "قاعدة ذهبية في Lv.8–30: إوعى ترفع Magic Claw قبل ما تمكس Improved MaxMP Increase! لأن Improved MaxMP Increase بيزوّد الـ MP اللي بتاخده في كل Level-Up من ساعة ما تمكسه — لو أخّرته هتخسر مئات من الـ MaxMP للأبد!",
      skillRoutes: [
        {
          name: "المسار القياسي الدائم الوحيد المعتمد (67 SP — يكمّل معاك لحد Lv.200!)",
          desc: "ترتيب الـ 67 نقطة في 1st Job (مؤكد من مقالة 827 و 436 — من غير الحاجة لأي SP Reset):",
          sequence: [
            { skill: "Energy Bolt", sp: "1" },
            { skill: "Improved MP Recovery", sp: "5 (شرط MaxMP!)" },
            { skill: "Improved MaxMP Increase", sp: "10 (MAX — أولوية قصوى!)" },
            { skill: "Magic Claw", sp: "20 (MAX — ضربتك الأساسية لـ Lv.30)" },
            { skill: "Improved MP Recovery", sp: "16 (MAX)" },
            { skill: "Magic Guard", sp: "20 (MAX — أساسي للبقاء لـ Lv.200!)" }
          ]
        }
      ],
      skillExplanations: [
        "ليه بنبدأ بـ Energy Bolt 1 بس؟ عشان نفتح بيها Lv.8–14 بسرعة لحد ما نمكس Improved MaxMP Increase 10 وبعدها Magic Claw 20 (الضربة المزدوجة اللي هتعوّضك عن أي تأخير!).",
        "إزاي تشغّل Magic Guard بذكاء (مقالة 827): Magic Guard بيحمي دمك بنسبة 80% على حساب الـ MP. في الخرائط اللي بتموت فيها الوحوش بضربة واحدة وسهلة، **اطفِ Magic Guard** عشان متصرفش MP Potions غالية على الفاضي؛ وشغّله دايماً قدام الوحوش التقيلة وفي الـ Bosses وفي التحولات!",
        "قبل ما توصل Lv.30 لازم تصرف الـ **67 SP كلهم (الباقي = 0)** عشان Grendel يرضى يديك رسالة التحول التاني!"
      ],
      patch20Alerts: [
        "صيغة دقة السحر (Magic Accuracy) في MapleLand 2.0: `{ trunc(Total INT / 10) + trunc(Total LUK / 10) } × 5`. بفضل الـ INT العالي في All-INT، الساحر تقريباً مش بيجيب MISS على Evil Eye حتى عند Lv.25!",
        "تقدر تجيب أول Earrings مسكرلة +5 M.ATT ببلاش تقريباً: أي حلق رخيص + 5x Earring INT 100% (عند Elmos في Ellinia بـ 175k) = **+5 M.ATT ثابت** (لأن باتش 28 أكتوبر خلا الـ Earring INT 100% يدي M.ATT +1!)."
      ]
    },
    maps: {
      moveRuleSummary: "🥇 خطة السولو بالترتيب الصحيح (خطوة 1 ← 2 ← 3 بدون أي تشتيت): أول خطوة من لفل 8 لـ 15 اقعد في **Slime Tree** ← أول ما توصل لفل 15 انقل لـ **Caution Falling Down** لحد لفل 20 ← ومن لفل 20 لـ 30 استقر في **Ant Tunnel 2 / Mushroom Cave ☆** لحد التحول الثاني! (خيار البارتي Kerning PQ تحت لو معاك 4 أفراد).",
      huntingSpots: [
        {
          tier: "solo",
          soloOrder: "الخطوة رقم (1) — من لفل 8 إلى لفل 15 (ابدأ هنا فور التحول الأول)",
          name: "من لفل 8 إلى 15: Slime Tree (بداية الساحر)",
          krName: "남쪽숲 나무던전 1 (슬라임굴) — البداية السولو الأفضل",
          levelRec: "Lv.8 – Lv.15",
          badge: "سولو #1 (Lv.8–15)",
          badgeType: "primary",
          render: "assets/maps/slime_tree_render.png",
          minimap: "assets/maps/slime_tree_minimap.png",
          mobs: "Slime (Lv.6 — أسهل وحش سولو بـ 1–2 ضربة)",
          why: "أفضل خريطة سولو من Lv.8 لـ 15 جنب مدينة السحرة Ellinia مباشرة: الوحش الوحيد هو Slime، بتجيب 1–2 ضربة بـ Energy Bolt / Magic Claw، وتجمع Squishy Liquid و Slime Bubble لكويست Icarus وممكن يقعلك Cape DEX 100% أو Sapphire Ores. اقف على طرف المنصة وانت بتضرب Energy Bolt عشان متخبطش في المنصة!",
          moveSignal: "أول ما تجيب Lv.15 وتبدأ تموّت Slimes بضربة واحدة، انقل فوراً للخطوة السولو التانية (Caution Falling Down)."
        },
        {
          tier: "extra",
          name: "بديل Lv.13–20 (Minidungeon): Henesys East Grass & Pig Farm (☆)",
          krName: "헤네시스 동쪽 풀숲 / 돼지 농장 (☆ — 30 غرفة!)",
          levelRec: "Lv.13 – Lv.20",
          badge: "Minidungeon 30 غرفة",
          badgeType: "mini",
          render: "assets/maps/pig_beach_render.png",
          minimap: "assets/maps/pig_beach_minimap.png",
          mobs: "Pig (Lv.7), Ribbon Pig (Lv.10)",
          why: "حسب مقالة 1192 و 827: Pig's Head مطلوبة لكويست الـ Sauna Robe وميثريل أور (Mithril Ore) مطلوبة لدخول Horntail فبتتباع بسعر حلو للميزانية! ممتازة كبديل فاضي لو عايز تجمّع Pig's Heads قبل 20.",
          moveSignal: "عند Lv.20–21 ادخل Ant Tunnel 2 / Mushroom Cave ☆!"
        },
        {
          tier: "solo",
          soloOrder: "الخطوة رقم (2) — من لفل 15 إلى لفل 21 (انقل هنا أول ما توصل لفل 15)",
          name: "من لفل 15 إلى 21: Caution Falling Down",
          krName: "추락주의 (히든스트리트)",
          levelRec: "Lv.15 – Lv.21",
          badge: "سولو #1 (Lv.15–21)",
          badgeType: "primary",
          render: "assets/maps/caution_falling_render.png",
          minimap: "assets/maps/caution_falling_minimap.png",
          mobs: "Octopus (Lv.12), Blue Mushroom (Lv.20)",
          why: "خريطة منصات مثالية لـ Magic Claw: بتضرب من فوق بأمان من غير ما تلمس وحوش (توفير HP Potions بالكامل!)، وتجمّع فيها 60 Blue Mushroom Cap لكويست Pia (`Helm DEF 60%`) في طريقك لـ Lv.20!",
          moveSignal: "أول ما توصل Lv.20–21 انقل فوراً للخطوة التالتة (Ant Tunnel 2 / Mushroom Growing Cave ☆)!"
        },
        {
          tier: "solo",
          soloOrder: "الخطوة رقم (3) — من لفل 20 إلى لفل 30 (الخطوة الأخيرة للتحول الثاني)",
          name: "من لفل 20 إلى 30: Ant Tunnel 2 وميني دنجن Mushroom Cave ☆",
          krName: "개미굴 2 / 버섯이 자라는 굴 (☆ — 30 غرفة!)",
          levelRec: "Lv.20 – Lv.30",
          badge: "أفضل Solo لـ Lv.20–30",
          badgeType: "mini",
          render: "assets/maps/ant_tunnel_1_render.png",
          minimap: "assets/maps/ant_tunnel_2_minimap.png",
          mobs: "Horny Mushroom (Lv.22), Zombie Mushroom (Lv.24 — Spear ATT 10%, Chaos 60%, Mithril/Emerald!)",
          expensiveDrops: [
            { name: "Chaos Scroll 60%", krName: "혼돈의 주문서 60%", icon: "assets/items/scroll_chaos.png", note: "أغلى دروب في Lv.20–30 (ملايين من Zombie Mushroom!)" },
            { name: "Spear ATT 10%", krName: "창 공격력 주문서 10%", icon: "assets/items/scroll_gfa_10.png", note: "دروب غالي جداً ومطلوب للفرسان" }
          ],
          why: "على عكس الـ Night Lord اللي بيتعب في Mushroom Cave (☆)، الساحر معاه Magic Claw يضرب من فوق وينزل يلم الزومبي المتجمعين تحت بكل سهولة! فيها 30 غرفة خاصة بدون زحمة وبتوقع Spear 10% و Chaos Scroll 60% بملايين.",
          moveSignal: "خليك هنا لحد Lv.30 (0 SP باقي) ← ارجع Ellinia للتحول التاني!"
        },
        {
          tier: "party",
          name: "Lv.21–30: Kerning City PQ (4 أفراد — خيار جروب)",
          krName: "커닝시티 파티 퀘스트 (من Lv.21 لحد 30)",
          levelRec: "Lv.21 – Lv.30",
          badge: "خيار الجروب (Lv.21+)",
          badgeType: "party",
          render: "assets/maps/kerning_city_minimap.png",
          minimap: "assets/maps/kerning_city_minimap.png",
          mobs: "بارتي 4 لاعبين من Lakelis في نص Kerning City",
          why: "لو معاك 3 صحاب أو عايز لعب جماعي يوفر لك بوشنات، Kerning PQ بيفتح من Lv.21 لـ 30 وبيدي سكرولات/أحذية ومشروبات — بس افتكر إن السولو في Mushroom Growing Cave (☆) فوق أسرع وأكسب ومفهوش انتظار بارتي!",
          moveSignal: "لو انتظار البارتي زاد عن 5 دقايق، ارجع سولو لـ Ant Tunnel 2 ☆ فوراً!"
        },
        {
          tier: "extra",
          name: "بديل Lv.21–30: Sahel 2 / Hill of Sandstorms (☆) & HHG1",
          krName: "사헬지대 2·3 / 모래바람 부는 언덕(☆ 35 غرفة) / 헤사 1",
          levelRec: "Lv.21 – Lv.30",
          badge: "بديل سولو إضافي",
          badgeType: "mini",
          render: "assets/maps/sahel_2_render.png",
          minimap: "assets/maps/sand_hills_minimap.png",
          mobs: "Sand Rat (Lv.24), Scorpion (Lv.29) — 3 أدوار مسطحة",
          why: "Sahel 2 و Hill of Sandstorms ☆ (35 غرفة) أرض مسطحة تماماً قليل صرف البوشنات ومفيدة لو حابب تقرب من Magatia بدري قبل Lv.30، أو HHG1 شمال-غرب Henesys لأول 8–12.",
          moveSignal: "أول ما توصل Lv.30 وتتأكد إن باقي SP = 0، روح لـ Grendel في Ellinia فوراً!"
        }
      ],
      minidungeons: [
        { name: "Henesys Pig Farm ☆", entrance: "Henesys East Grass", level: "7 / 10", rooms: "30 غرفة", verdict: "ممتاز Lv.13–20 — بتلم Pig's Head & Mithril Ore" },
        { name: "Mushroom Growing Cave ☆", entrance: "Ant Tunnel 2", level: "22 / 24", rooms: "30 غرفة", verdict: "ممتاز جداً للسحرة (الزومبي بيتجمع تحت وتنزل تمسحهم بـ Magic Claw!)" },
        { name: "Hill of Sandstorms ☆", entrance: "Sahel 2", level: "24 / 29", rooms: "35 غرفة", verdict: "3 أدوار، ممتاز كبديل لما Ant Tunnel تكون زحمة" }
      ]
    },
    travel: {
      overview: "ازاي تروح خرائط Lv.8–30 جوه Victoria Island (Slime Tree, Elmos, Ant Tunnel ☆) وطريق سفينة Sahel 2:",
      annotatedMaps: [
        {
          title: "خريطة 1: Victoria Island للسحرة (Ellinia + Elmos + Pig Farm ☆ + Ant Tunnel 2 ☆)",
          subtitle: "اضغط للتكبير وشوف أماكن Elmos و Slime Tree و VIP Cab (10k) لـ Ant Tunnel!",
          image: "assets/worldmaps/WorldMap010.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[444, 255], [472, 168], [462, 118]], color: "#fbbf24", dashed: false },
            { points: [[444, 255], [506, 224]], color: "#38bdf8", dashed: false },
            { points: [[444, 255], [273, 261]], color: "#10b981", dashed: true },
            { points: [[292, 377], [342, 376]], color: "#a855f7", dashed: false }
          ],
          nodes: [
            { num: 1, x: 444, y: 255, kr: "엘리니아", en: "Ellinia (Grendel + VIP Cab 10k)", color: "#38bdf8", dx: -30, dy: -24 },
            { num: 2, x: 472, y: 168, kr: "솟아오른나무 3 (엘모스) & 슬라임굴", en: "Slime Tree (8–15) + تاجر 100% Elmos أعلى 3!", color: "#fbbf24", dx: 70, dy: -16 },
            { num: 3, x: 342, y: 376, kr: "돼지 농장 (☆)", en: "East Grass → Pig Farm ☆ (Lv.13–20)", color: "#a855f7", dx: 45, dy: 24 },
            { num: 4, x: 273, y: 261, kr: "개미굴 2 (버섯 ☆) / 광장", en: "Ant Tunnel 2 ☆ (Lv.20–30) & VIP Cab", color: "#10b981", dx: 10, dy: -26 },
            { num: 5, x: 506, y: 224, kr: "엘리니아 정거장 → 오르비스", en: "Station (سفينة Orbis ثم Ariant ← Sahel 2!)", color: "#38bdf8", dx: 10, dy: -28 }
          ]
        },
        {
          title: "خريطة 2: خريطة كهوف Sleepywood & Ant Tunnel Park (VIP Cab 10k بيوصّلك لنقطة 3 فوراً!)",
          subtitle: "في Ant Tunnel 2 تلاقي بوابة Mushroom Growing Cave ☆، وفي Park تنزل الساعة 7 لـ Evil Eye 99!",
          image: "assets/worldmaps/WorldMap012.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[216, 141], [214, 243], [234, 255], [245, 271], [236, 288], [261, 339], [277, 356], [302, 363]], color: "#fbbf24", dashed: false }
          ],
          nodes: [
            { num: 1, x: 216, y: 141, kr: "슬리피우드", en: "Sleepywood (تسليم Evil Eye 99)", color: "#fbbf24", dx: 55, dy: -16 },
            { num: 2, x: 234, y: 255, kr: "개미굴 2 (버섯이 자라는 굴 ☆)", en: "Ant Tunnel 2 (Mushroom Cave ☆ Lv.20–30)", color: "#38bdf8", dx: 85, dy: -14 },
            { num: 3, x: 302, y: 363, kr: "개미굴 광장 (VIP 택시)", en: "Ant Tunnel Park → نزل تحت لـ Evil Eye 1·2!", color: "#10b981", dx: 55, dy: 26 }
          ]
        }
      ],
      extraImages: [
        { src: "assets/blog/868_2.png", caption: "فتحة الشجرة في قمة Forest Up North 3 المؤدية لتاجر السحرة السري Elmos" },
        { src: "assets/blog/1160_1.jpg", caption: "فرق المشي 9 خرائط مقابل VIP Cab بـ 10k لـ Ant Tunnel Park و Evil Eye 99" }
      ],
      routes: [
        {
          title: "طريق Slime Tree و تاجر السحرة Elmos (Earring INT 100% بـ 35k)",
          summaryTime: "أخرج من البوابة الشمالية فوق في Ellinia",
          steps: [
            {
              fromKr: "엘리니아", fromEn: "Ellinia (البوابة الشمال)",
              fromMinimap: "assets/maps/ellinia_minimap.png",
              toMinimap: "assets/maps/slime_tree_minimap.png",
              portalHint: "شمال Ellinia ← Tree Dungeon 1 → Slime Tree",
              toKr: "남쪽숲 나무던전 1 / 솟아오른나무 3", toEn: "Slime Tree & Elmos",
              text: "لـ **Slime Tree**: اخرج من بوابة Ellinia الشمال وادخل فتحة الشجرة في Tree Dungeon Forest Up North 1. ولـ **Elmos**: كمل لفوق داخل Forest Up North 1 (شمال Ellinia) ← 2 ← **3**، في القمة فوق خالص ادخل الفتحة واضغط (↑) تشتري Wand M.ATT 100% (70k) و Earring INT 100% (35k)!"
            },
            {
              fromKr: "엘리니아 / 슬리피우드", fromEn: "Ellinia أو Sleepywood",
              fromMinimap: "assets/maps/sleepywood_minimap.png",
              toMinimap: "assets/maps/ant_tunnel_2_minimap.png",
              portalHint: "VIP Cab (10k) لـ Park أو مشي لـ Ant Tunnel 2",
              toKr: "개미굴 2 (버섯 ☆) / 이블아이 굴", toEn: "Ant Tunnel 2 & Evil Eye Cave",
              npcImg: "assets/npcs/vip_cab.png", npcName: "VIP Cab الأسود (10,000 ميزو)",
              text: "للـ Farm في **Ant Tunnel 2 (Mushroom Cave ☆)**: ادخل بوابة يمين Sleepywood (Ant Tunnel 1 → **2**). ولـ **Evil Eye 99 (100 Mana Elixir)**: اركب VIP Cab بـ 10k من Ellinia ينزلك في Park ← انزل تحت لـ Cave 1 (اللوحة) ← Cave 2!"
            },
            {
              fromKr: "엘리니아 정거장", fromEn: "Ellinia Station",
              fromMinimap: "assets/maps/ellinia_station_minimap.png",
              toMinimap: "assets/maps/sahel_2_minimap.png",
              portalHint: "سفينة Orbis (اقعد جوه Cabin!) ← Ariant ← يمين لـ Sahel 2",
              toKr: "사헬지대 2 (언덕 ☆)", toEn: "Sahel 2 (Ariant Desert)",
              npcImg: "assets/mobs/crimson_balrog.png", npcName: "تحذير: ادخل Cabin في السفينة!",
              text: "من أعلى يمين Ellinia اركب سفينة Orbis (واستخبى جوه الكابينة) ← من Orbis اركب سفينة Ariant ← اخرج شمال يمين توصل **Sahel 2** وبوابة Sand Hills ☆!"
            }
          ]
        }
      ]
    },
    gear: {
      priorityTip: "مقولة مقالة 685 و 711: وأنت All-INT في Lv.8–30 ركّز فلوسك على سلاح بدون LUK (Wood Wand مسكرل +5~7 M.ATT) + أي حلق مسكرل 5x Earring INT 100% (+5 M.ATT بـ 175k عند Elmos) + Brown Bamboo Hat (+3 INT) + Pan Lid!",
      items: [
        { slot: "Wand Lv.8–39", name: "Wooden Wand (مسكرل 100% عند Elmos)", icon: "assets/items/wand_wood.png", desc: "أول سلاح للـ All-INT — تسكيرله بـ 7x Wand M.ATT 100% بيكلف ~490k (أو اشتري جاهز رخيص من السوق) ويكمل معاك لـ Lv.30–40!" },
        { slot: "Wand Lv.30 (اختياري)", name: "Paintbrush (Lv.30, +45 M.ATT!)", icon: "assets/items/weapon_paintbrush.png", desc: "سلاح سري ممتاز جداً لـ Lv.30 بدون شرط LUK (محتاج 5 STR بس — تعوضه بـ +1 All Stat أو قليل جداً، والماركة 45 M.ATT عالية!)." },
        { slot: "Hat Lv.15–25", name: "Metal Gear / Brown Bamboo Hat", icon: "assets/items/hat_brown_bamboo.png", desc: "Brown Bamboo Hat عند Lv.25 بيدّيك +3 INT/+3 LUK من غير شروط وبتجيبه من كويست Showa أو السوق!" },
        { slot: "Overall Lv.20–30", name: "Blue/Red Sauna Robe أو Bathrobe", icon: "assets/items/robe_blue_sauna.png", desc: "بدل DEX، ابحث في السوق عن Sauna Robe / Bathrobe فيه INT أو Speed، أو خليك بـ Bathrobe +10 Speed للحركة!" },
        { slot: "Shield Lv.10", name: "Pan Lid أو Maple Shield", icon: "assets/items/shield_pan_lid.png", desc: "بدون شروط Stats، أفضل درع مجاني لـ Lv.10–60 لحد ما تشتري مسكرل INT." },
        { slot: "Gloves", name: "Work Gloves (نوجادا — INT مسكرل أو عادي)", icon: "assets/items/gloves_work.png", desc: "ماتصرفش في Gloves غالية دلوقتي — وأجّل بيع سكرولات GFA بتاعت الكويستات عشان تمول بيها جيرك!" },
        { slot: "Earrings Lv.15–30", name: "أي حلق + 5x Earring INT 100% (+5 M.ATT!)", icon: "assets/items/scroll_ear_int.png", desc: "أهم ترقية رخيصة في 2026: حلق رخيص + 5 سكرولات من Elmos (175k) أو Mirgel (170k) = +5 M.ATT ثابتة!" }
      ]
    },
    questIds: ["q-1st-job-mage", "q-thai-guard", "q-moon-bunny-pq", "q-pia-blue-mushroom", "q-alex-earrings", "q-leaf-earrings-23", "q-jane-wildboar", "q-evileye-99", "q-ponla-slippers", "q-icarus-pre"]
  },

  // =========================================================================
  // STAGE 2: Lv.30 - Lv.45 (2nd Job: Ice/Lightning Wizard — Thunderbolt Meta)
  // =========================================================================
  {
    id: "stage-2",
    levelRange: "Lv.30 – Lv.45",
    minLevel: 30,
    maxLevel: 45,
    shortTitle: "المرحلة 2: Wizard I/L (30→45)",
    fullTitle: "من لفل 30 لحد لفل 45 — التحول لـ Wizard (Ice/Lightning)، صواعق Thunderbolt الجماعية وموسم الكويستات!",
    jobTitle: "Wizard (Ice/Lightning — التحول الثاني)",
    krJob: "2차 전직 위자드(썬·콜)",
    icon: "assets/items/weapon_yellow_umbrella.png",
    kpis: [
      { label: "الضربة الملكة", val: "Thunderbolt 30 (ضرب 6 وحوش في 2.0!)" },
      { label: "الـ M.ATT المطلوب", val: "350–450 M.ATT لـ Unit 103 و B-1" },
      { label: "سلاح Lv.40", val: "Yellow Umbrella (0 LUK, +52 M.ATT!)" }
    ],
    build: {
      statRule: "كمّل على خطة **All-INT** في Lv.30–45: كل الـ AP في **INT**! عند Lv.40 بتلبس **Yellow Umbrella** الدائمة (بتقع من Lunar Pixie أو تشتريها من الماركت، 0 LUK و +52 M.ATT!). (خيار جانبي من الماركت لو لقيت سعر حلو: **Maple Staff Lv.35** اللي باتش 27 أكتوبر نزّل شرط الـ LUK بتاعها من 33 لـ 23، لكن لو مش في الماركت أو مش عايز تضيع LUK بدري خليك Paintbrush ثم Yellow Umbrella!).",
      allLukWarning: "تحذير من مقالة 827: إوعى تمكس Cold Beam قبل Thunderbolt إلا لو عايز تتعب! و في Monster Carnival 1 (Lv.30–50) خد بالك إن وحوش الكارنيفال في MapleStory عندها **مقاومة للكهرباء (Lightning Resistance)** فـ Thunderbolt ضربها بيقل جامد هناك — الصيد الفردي في Unit 103 و Eos 100F و B-1 أسرع وأضمن للـ Ice/Lightning!",
      skillRoutes: [
        {
          name: "التوزيعة الذهبية الشاملة (Thunderbolt First — 121 SP)",
          desc: "حسب مقالة 827 (نوفمبر 2026): نقطة في Teleport ثم MP Eater 1 ثم املا Thunderbolt عشان الضرب الجماعي يولّع الخريطة:",
          sequence: [
            { skill: "Teleport", sp: "1 (بتغيّر حركتك فوراً!)" },
            { skill: "MP Eater", sp: "1" },
            { skill: "Thunderbolt", sp: "30 (MAX — 6 وحوش!)" },
            { skill: "Teleport", sp: "20 (MAX — مسافة أطول و MP أقل!)" },
            { skill: "Meditation", sp: "20 (MAX — +20 M.ATT ليك وللبارتي!)" },
            { skill: "MP Eater", sp: "20 (MAX — توفير مانا خرافي!)" },
            { skill: "Cold Beam", sp: "30 (MAX)" },
            { skill: "Slow", sp: "1" }
          ]
        },
        {
          name: "تعديل للي ممعاهوش ميزو للبوشنات (MP Eater بدري)",
          desc: "لو بتصرف مانا بوشنات كتير، اعكس Teleport 20 و MP Eater 20:",
          sequence: [
            { skill: "Teleport 1 → MP Eater 1 → Thunderbolt 30", sp: "32 SP" },
            { skill: "MP Eater 20 → Meditation 20 → Teleport 20 → Cold Beam 30 → Slow 1", sp: "باقي الـ 121 SP" }
          ]
        }
      ],
      skillExplanations: [
        "نقطة Teleport 1 عند لفل 30 هي اللي بتنقلك من ساحر بطيء لمحترف! بس استعملها بحذر متدخلش بيها جوة جسم الوحش وانت مطفي Magic Guard.",
        "في MapleLand 2.0 مدى **Thunderbolt** ممتاز جداً، وشرط الخريطة الصح إنك تموّت الوحوش في **2–3 ضربات بالكتير** — لو لقيت نفسك بتضرب 4 ضربات ارجع خريطة أقل لحد ما Thunderbolt يعلى.",
        "متنساش تشغّل **Meditation (+20 M.ATT)** دايماً أول ما تمكسها عشان تقلل عدد الضربات في Unit 103 و B-1 و Red Light Garden 2."
      ],
      patch20Alerts: [
        "رغم إن الساحر مش بيستعمل قفازات ATT لنفسه، اعمل كويستات الـ GFA (Subani Lv.36 + Jane Lv.40 + Marcel Lv.40 + Sakura Lv.45) وبيع السكرولات في السوق بـ 2M–6M عشان تموّل بيهم Yellow Umbrella مسكرلة، Sauna/Robe، و B. Potions!",
        "كويست Icarus Cape عند Lv.42 (بـ 400k ميزو وقت قليل وجمع 20 Witchgrass) مهم جداً للساحر لو طلعلك **+10 Speed** لأن سرعة المشي بتفرق مع Teleport في لمّ الدروب!"
      ]
    },
    maps: {
      moveRuleSummary: "🥇 خطة السولو بالترتيب الصحيح (خطوة 1 ← 2 بدون تشتيت): ابدأ من لفل 30 لـ 38 في **Magatia Lab - Unit 103** (فيها مكان آمن ودروب Earring INT 10%) ← أول ما توصل لفل 38 انقل للمعمل اللي جنبه **Area B-1 & B-3** وكمل فيه لحد لفل 45–50. خيار بارتي Ludi PQ تحت لو حابب.",
      huntingSpots: [
        {
          tier: "solo",
          soloOrder: "الخطوة رقم (1) — من لفل 30 إلى لفل 38 (ابدأ هنا بعد التحول الثاني)",
          name: "من لفل 30 إلى 38: Magatia Lab - Unit 103 (الماب الذهبي!)",
          krName: "마가티아 제뉴미스트 연구소 103호",
          levelRec: "Lv.30 – Lv.42",
          badge: "الأفضل #1 سولو (30–38)",
          badgeType: "primary",
          render: "assets/maps/lab_103_render.png",
          minimap: "assets/maps/lab_103_minimap.png",
          mobs: "Rumo (Lv.35 — Bow ATT 10%), Triple Rumo (Lv.38 — Earring INT 10%!)",
          expensiveDrops: [
            { name: "Earring INT 10%", krName: "귀 장식 지력 주문서 10%", icon: "assets/items/scroll_ear_int_10.png", note: "سعرها عالي جداً عشان بتدي INT + M.ATT للحلقان!" },
            { name: "Bow ATT 10%", krName: "활 공격력 주문서 10%", icon: "assets/items/scroll_gfa_10.png", note: "من Rumo العادي — يتباع في الماركت" }
          ],
          why: "حسب مقالة 1192 (تحديث 29 نوفمبر 2026): أقوى خريطة سولو 30–38 للـ Ice/Lightning في 2.0! فيها Spawn ضخم من Rumo & Triple Rumo وكمان Safe Spot تضرب منه بـ Thunderbolt بأقل صرف بوشنات، ومع دروب Earring INT 10% الغالي!",
          moveSignal: "شرطك هنا M.ATT 350–450 و Thunderbolt 2–3 ضربات (عند Lv.38–40 انقل لـ Lab B-1 في نفس المدينة!)."
        },
        {
          tier: "extra",
          name: "بديل Lv.30–40: Eos Tower 100F & 94F",
          krName: "에오스탑 100층 (블록퍼스) · 94층 (트릭스터/블랙라츠)",
          levelRec: "Lv.30 – Lv.40",
          badge: "بديل + كويستات",
          badgeType: "primary",
          render: "assets/maps/eos_100_render.png",
          minimap: "assets/maps/eos_100_minimap.png",
          mobs: "Blockpus (Lv.35 — Cape LUK 10%), Trickster & Black Ratz (94F)",
          expensiveDrops: [
            { name: "Cape LUK 10%", krName: "망토 행운 주문서 10%", icon: "assets/items/scroll_cape_int_10.png", note: "من Blockpus في 100F (غالي للـ Sin وللسحرة اللي محتاجين LUK!)" }
          ],
          why: "استعملها فقط لو Unit 103 زحمة أوي أو وانت رايح Eos Tower تخلص كويستات Marcel & Doll's House و Mirgel 44F (فيها Blockpus و Black Ratz حلوين لـ Thunderbolt).",
          moveSignal: "بعد كويستات Ludi ارجع سولو لـ Magatia B-1."
        },
        {
          tier: "solo",
          soloOrder: "الخطوة رقم (2) — من لفل 38 إلى لفل 45 (انقل هنا عند لفل 38)",
          name: "من لفل 38 إلى 45: Magatia Lab Area B-1 & B-3",
          krName: "알카드노 연구소 B-1 · B-3 구역",
          levelRec: "Lv.38 – Lv.45",
          badge: "الأفضل #1 سولو (38–45)",
          badgeType: "primary",
          render: "assets/maps/lab_b1_render.png",
          minimap: "assets/maps/lab_b1_minimap.png",
          mobs: "Iron Mutae (Lv.41 — Cape DEX 60% & 10%!), Reinforced Iron Mutae (B-3)",
          expensiveDrops: [
            { name: "Cape DEX 60%", krName: "망토 민첩 주문서 60%", icon: "assets/items/scroll_cape_dex_60.png", note: "سعر ممتاز للـ Bowmen و الـ Thieves!" }
          ],
          why: "حسب مقالة 1192 و 827: على بعد 30 ثانية مشي من Unit 103! في B-1 (وبديله B-3) الـ Iron Mutae بيترسبن بسرعة صاروخية في مسار مسطح مثالي لـ Thunderbolt ضربتين (M.ATT 350–420). انتبه بس من وحش Anti-Macro (Rurumo)!",
          moveSignal: "أول ما تجيب Lv.45–50 و M.ATT 450+ سافر Orbis على Red Light Garden 2 فوراً!"
        },
        {
          tier: "party",
          name: "Lv.35–50: Ludibrium PQ (101F — خيار جروب)",
          krName: "루디브리엄 파티 퀘스트 (Broken Glasses!)",
          levelRec: "Lv.35 – Lv.50",
          badge: "خيار الجروب (Ludi PQ)",
          badgeType: "party",
          render: "assets/maps/eos_94_render.png",
          minimap: "assets/maps/eos_100_minimap.png",
          mobs: "بارتي 6 لاعبين في Eos Tower 101F — مكافأة Cracked Glasses بعد 35 Run",
          why: "لو عايز تلعب جروب أو تجيب Cracked Glasses (+1 All Stats, 20 LUK/Accuracy مفيدة)، ادخل Ludi PQ من 101F — لكن للتلفيل الصافي والميزو السولو في Lab 103 & B-1 أسرع وأكسب بكتير!",
          moveSignal: "لو البارتي بطيء ارجع Magatia B-1 فوراً."
        },
        {
          tier: "extra",
          name: "بدائل Lv.30–40: East Rocky Mountain 6 & Drumming Bunny (☆)",
          krName: "동쪽바위산 6 / 북치는 토끼의 은신처(☆ — 25 غرفة)",
          levelRec: "Lv.30 – Lv.45",
          badge: "بديل / Minidungeon",
          badgeType: "mini",
          render: "assets/maps/eos_94_render.png",
          minimap: "assets/maps/east_rocky_6_minimap.png",
          mobs: "Dark Axe Stump, Drumming Bunny (Eos 76–90F ☆ — Chaos 60%!)",
          expensiveDrops: [
            { name: "Chaos Scroll 60%", krName: "혼돈의 주문서 60%", icon: "assets/items/scroll_chaos.png", note: "من غرف Drumming Bunny ☆ السرية" }
          ],
          why: "East Rocky 6 غالباً زحمة من القاطعين والليش، فخليك في Lab 103 & B-1 سولو. لو كل القنوات مليانة جرب Drumming Bunny ☆ (Eos 76–90F) فيها 25 غرفة فاضية وفرصة Chaos 60%.",
          moveSignal: "عند Lv.45–50 روح المرحلة الجاية (Orbis Red Light 2 ثم Magatia 202)."
        }
      ],
      minidungeons: [
        { name: "Drumming Bunny Hideout ☆", entrance: "Eos Tower 76–90F", level: "30", rooms: "25 غرفة", verdict: "بديل هادي لـ 94F/100F وفيه Chaos Scroll 60%" }
      ]
    },
    travel: {
      overview: "ازاي توصل لمعامل Magatia (103, B-1, B-3) و أبراج Ludibrium (100F, 94F, Mirgel 44F) وطريق التحول التاني في Ellinia North Forest:",
      annotatedMaps: [
        {
          title: "خريطة 1: Nihal Desert (WorldMap070) — طريق الجمل (Camel Cab) لـ Lab 103 و B-1/B-3",
          subtitle: "في Magatia: المبنى الشمال Zenumist فيه Lab 103، والمبنى اليمين Alcadno فيه B-1 & B-3!",
          image: "assets/worldmaps/WorldMap070.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[162, 275], [368, 97], [511, 94]], color: "#fbbf24", dashed: true },
            { points: [[511, 94], [481, 280], [530, 280]], color: "#10b981", dashed: false },
            { points: [[511, 94], [438, 345], [390, 384]], color: "#38bdf8", dashed: false }
          ],
          nodes: [
            { num: 1, x: 162, y: 275, kr: "아리안트", en: "Ariant (سفينة Orbis ← Camel Cab!)", color: "#fbbf24", dx: 0, dy: 28 },
            { num: 2, x: 511, y: 94, kr: "마가티아", en: "Magatia Town (وصلت بالـ Camel Cab!)", color: "#fbbf24", dx: -30, dy: -26 },
            { num: 3, x: 390, y: 384, kr: "제뉴미스트 103호", en: "Zenumist 103 (الأفضل لـ 30–42!)", color: "#38bdf8", dx: -45, dy: 24 },
            { num: 4, x: 530, y: 280, kr: "알카드노 B-1 · B-3", en: "Alcadno B-1/B-3 (38–45!)", color: "#10b981", dx: 10, dy: -22 }
          ]
        },
        {
          title: "خريطة 2: Ludus Lake (WorldMap030) — Eos Tower 100F/94F + Mirgel 44F + NLC",
          subtitle: "من شمال Ludibrium تدخل Eos Tower — استعمل Eos Activation Scrolls عند 71F & 41F توصل Mirgel 44F في ثانية!",
          image: "assets/worldmaps/WorldMap030.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[340, 120], [185, 130], [160, 200], [160, 275], [160, 355]], color: "#fbbf24", dashed: false }
          ],
          nodes: [
            { num: 1, x: 340, y: 120, kr: "루디브리엄", en: "Ludibrium (سفينة Orbis)", color: "#fbbf24", dx: 0, dy: -26 },
            { num: 2, x: 185, y: 130, kr: "에오스 탑 100층/94층", en: "Eos 100F & 94F (Doll's House + فارم!)", color: "#38bdf8", dx: -40, dy: -24 },
            { num: 3, x: 160, y: 275, kr: "에오스 탑 44층 (미르겔)", en: "Eos 44F (Mirgel 34k! مش 66F!)", color: "#a855f7", dx: 85, dy: 0 },
            { num: 4, x: 160, y: 355, kr: "지구방위본부", en: "Omega Sector (Dr. Kim Lv.35)", color: "#10b981", dx: 70, dy: 16 }
          ]
        }
      ],
      extraImages: [
        { src: "assets/blog/1014_1.png", caption: "باب التحول التاني جوه Forest Up North 1 (شمال Ellinia) (بعد خروج شمال Ellinia)" },
        { src: "assets/blog/868_4.png", caption: "Mirgel في Eos Tower 44F (أرخص تاجر Shoes Speed 100% و Earring INT 100%!)" }
      ],
      routes: [
        {
          title: "طريق التحول التاني + طريق Magatia (103, B-1) + Eos 44F + NLC",
          summaryTime: "تأكد إن 67 SP للـ 1st Job خلصانين (0 SP) قبل كلام Grendel!",
          steps: [
            {
              fromKr: "엘리니아 마법도서관", fromEn: "Ellinia Library (Grendel)",
              fromMinimap: "assets/maps/ellinia_minimap.png",
              toMinimap: "assets/maps/slime_tree_minimap.png",
              portalHint: "شمال Ellinia ← Forest Up North 1 (شمال Ellinia) ← فتحة الشجرة",
              toKr: "엘리니아 북쪽숲 (2차 전직)", toEn: "Ellinia North Forest (30 Marbles)",
              text: "خد الرسالة من **Grendel** ← اخرج شمال Ellinia ← ادخل **Forest Up North 1 (شمال Ellinia)** ← فتحة الشجرة بالدور التاني ← جمع 30 Dark Marble ← ارجع لـ Grendel اختار **Wizard (Ice/Lightning)**!"
            },
            {
              fromKr: "아리안트 / 사헬", fromEn: "Ariant أو Sahel",
              fromMinimap: "assets/maps/sahel_1_minimap.png",
              toMinimap: "assets/maps/lab_103_minimap.png",
              portalHint: "Camel Cab → Magatia (شمال Zenumist = 103 | يمين = B-1)",
              toKr: "연구소 103호 / B-1", toEn: "Lab 103 (30–42) & Lab B-1 (38–45)",
              npcImg: "assets/npcs/camel_cab.png", npcName: "Camel Cab (الجمل)",
              text: "كلّم الجمل **Camel Cab** ينزلك Magatia! المبنى الشمال **Zenumist** جواه **Lab 103** (فيها مكان آمن)، والمبنى اليمين **Alcadno** جواه **Lab B-1 & B-3**!"
            },
            {
              fromKr: "커닝시티 / 루디브리엄", fromEn: "Kerning / Ludibrium",
              fromMinimap: "assets/maps/kerning_city_minimap.png",
              toMinimap: "assets/maps/nlc_minimap.png",
              portalHint: "تذكرة مترو Kerning → NLC | و Eos 71F/41F → 44F",
              toKr: "뉴리프시티 (NLC) / 44층", toEn: "NLC (GFA 60%) & Eos 44F (Mirgel)",
              text: "من محطة مترو Kerning City اشترى تذكرة **NLC** لمهمة Subani (`GFA 60%` مضمون = 5~6.5M!). وفي Ludibrium انزل Eos Tower من 100F بالـ Activation Scrolls لحد **Mirgel في 44F**!"
            }
          ]
        }
      ]
    },
    gear: {
      priorityTip: "عند Lv.35 لو معاك Maple Staff (بـ 23 LUK بعد باتش 27 أكتوبر) أو عند Lv.40 بتاخد **Yellow Umbrella (0 LUK, +52 M.ATT)** و **Icarus Cape**! وماتنساش تجيب **Eisen / Red Snowshoes** مسكرلة Speed 100% من Mirgel (44F) بـ 170k–238k عشان سرعتك تبقى طيارة مع Teleport!",
      items: [
        { slot: "Weapon Lv.35 (اختياري من الماركت)", name: "Maple Staff (23 LUK!)", icon: "assets/items/staff_maple.png", desc: "باتش 27 أكتوبر نزّل شرطها من 33 LUK لـ 23 LUK — اختيارية لو لقيتها رخيصة في الماركت، بس مش أساسية!" },
        { slot: "Weapon Lv.40 (الأساسي)", name: "Yellow Umbrella (0 LUK!)", icon: "assets/items/weapon_yellow_umbrella.png", desc: "أهم سلاح All-INT: بدون شروط Stats، +52 M.ATT وسريعة! (خلي بالك: بتتلبس من Lv.40 وبتتباع غالية شوية — دور على سعر حلو في السوق)." },
        { slot: "Overall Lv.20–40", name: "Blue/Red Sauna Robe (INT / Speed) أو Bathrobe", icon: "assets/items/bathrobe.png", desc: "Sauna Robe +INT أو Bathrobe +10 Speed عشان تلم الدروبات بسرعة." },
        { slot: "Shoes Lv.35–40", name: "Eisen / Snowshoes + 5x Speed 100%", icon: "assets/items/shoes_red_snowshoes.png", desc: "تتسكرل عند Mirgel (44F) بـ 170k — بتمنع الزحلقة في El Nath وبتزود +5~7 Speed!" },
        { slot: "Cape Lv.42", name: "Icarus Cape (+10 Speed / +INT)", icon: "assets/items/cape_icarus.png", desc: "مضمونة من كويست Icarus Lv.42 (جمع 20 Witchgrass من المجاري) — أروع نسخة للساحر هي +10 Speed!" },
        { slot: "Earrings Lv.40", name: "Blue Moon (كويست Lisa) + Earring INT", icon: "assets/items/ear_blue_moon.png", desc: "20 M.DEF من كويست Orbis Lisa — وسكرلها 5x INT 100% (+5 M.ATT) أو اشتري +5/+6 M.ATT جاهز." }
      ]
    },
    questIds: ["q-2nd-job-wizard", "q-subani-gfa60", "q-dolls-house-scroll60", "q-dr-kim-message", "q-jane-gfa", "q-marcel-gfa", "q-icarus-cape-42", "q-sakura-gfa10", "q-lisa-bluemoon"]
  },

  // =========================================================================
  // STAGE 3: Lv.45 - Lv.70 (Late Wizard: 붉정2, C-2, 202 & Poisonous Mist PQ)
  // =========================================================================
  {
    id: "stage-3",
    levelRange: "Lv.45 – Lv.70",
    minLevel: 45,
    maxLevel: 70,
    shortTitle: "المرحلة 3: Late Wizard (45→70)",
    fullTitle: "من لفل 45 لحد لفل 70 — كنز Red Light Garden 2 (مكسب صافي)، Lab C-2/202، ومفترق التحول لـ Normal-INT!",
    jobTitle: "Wizard (أواخر 2nd Job)",
    krJob: "위자드 후반 · 정석 전환 체크",
    icon: "assets/items/hat_zakum.png",
    kpis: [
      { label: "أفضل خريطة مانا/ميزو", val: "Red Light Garden 2 (Red Light Garden 2 — 450+ M.ATT)" },
      { label: "أسرع بارتي دائم 45–70", val: "Poisonous Mist PQ (70k EXP + Altaire)" },
      { label: "نقطة التحول (Normal-INT)", val: "Zakum Helm (+15 All Stats) + حساب السلاح!" }
    ],
    build: {
      statRule: "هنا أهم قرار في مسيرة الساحر (مقالة 685 و 827 و 767): **متى تحوّل من All-INT لـ Normal-INT؟** القاعدة الذهبية: متقلّبش عند لفل ثابت! احسبها بالمعادلة: `Base LUK المطلوب = شرط LUK للسلاح المستهدف - (LUK من Zakum Helm +15 + اللبس + الحلق + الباندانت)`، وتتحوّل فقط لما: **(1) تجيب Zakum Helmet (+15 All Stats)** و **(2) تلاقي السلاح الجديد (زي Evil Wings 68 LUK أو Raydon 78 LUK أو Kage 88 LUK) بمجموع M.ATT + INT أعلى من Yellow Umbrella بعد خصم الـ LUK!** غير كده خليك All-INT مرتاح!",
      allLukWarning: "تحذير مقالة 827 لـ Lv.50–70: من Lv.57 أول مرة بتعدي مليون EXP في اللفل! لو كنت All-INT وقررت تتحول Normal-INT من غير ما تصرف ميزو على AP Reset من الماركت، احتفظ بـ LUK = 4 لحد ما تمسك Zakum Helm ودرع LUK وبعدها حط نقط الليفلات الجديدة في LUK فقط (على قد السلاح في الحاسبة)! ومتنساش تخلص **كويست Alcaster Lv.60** قبل Lv.70 لفتح متجر Summoning/Magic Rocks & All Cure!",
      skillRoutes: [
        {
          name: "استكمال 2nd Job SP قبل Lv.70 (121 SP بالكامل)",
          desc: "تأكد قبل Lv.70 إن باقي SP في 1st و 2nd = 0 تماماً وإلا Robeira في El Nath مش هتفتحلك التحول التالت!",
          sequence: [
            { skill: "Thunderbolt", sp: "30 (MAX)" },
            { skill: "Teleport", sp: "20 (MAX)" },
            { skill: "Meditation", sp: "20 (MAX)" },
            { skill: "MP Eater", sp: "20 (MAX)" },
            { skill: "Cold Beam", sp: "30 (MAX — ممتاز هنا مع الوحوش الفردية!)" },
            { skill: "Slow", sp: "1 (الباقي = 0!)" }
          ]
        }
      ],
      skillExplanations: [
        "في Lv.50–70 لما تمكس **Cold Beam 30** + **MP Eater 20** + **Meditation 20**، تقدر تجمّد الوحوش الغلسة وتسرق منها MP ببلاش — عشان كده Jr. Cellions في Red Light Garden 2 بتخلي الساحر يطلع بمكسب 100% من غير شراء مانا!",
        "تذكير مهم في Lv.51–70: لو دخلت **Monster Carnival 2 (إضافة 13 نوفمبر)**، ممنوع تستعمل مهارات 3rd/4th Job ووحوش كتير عندها مقاومة كهرباء، فاعمل 5 دقايق اختبار وقارنه بـ Poisonous Mist PQ أو C-2/Red Light Garden 2."
      ],
      patch20Alerts: [
        "استعمل **سوق Free Market 2.0** (باسم الأداة الكوري بالظبط!) عشان تقارن أسعار اللبس المسكرل قبل ما تتحول Normal-INT في Lv.50–70.",
        "إياك تصرف فلوسك في Lv.50–70 على لبس متوسط — جمّع فلوسك لـ **Zakum Helmet (Lv.50 — متاحة دايماً!)** وسلاح 3rd Job قوي + دروب **Helm INT 60%** من Lab 202!"
      ]
    },
    maps: {
      moveRuleSummary: "🥇 خطة السولو بالترتيب الصحيح (خطوة 1 ← 2 من لفل 45 لـ 70): ابدأ من لفل 48 لـ 55+ في **Red Light Garden 2** (أعلى مكسب صافي ومانا ببلاش، ولو ميزانيتك محدودة كمل فيها لـ 70) ← ومن لفل 53 لـ 70 انقل إلى **Magatia Lab Unit 202 / Area C-2** لأسرع خبرة ودروب GFA 60% و Helm INT 60%.",
      huntingSpots: [
        {
          tier: "solo",
          soloOrder: "الخطوة رقم (1) — من لفل 48 إلى لفل 55+ (مكسب ميزو ومانا ببلاش)",
          name: "من لفل 48 إلى 55+: Red Light Garden 2 (Orbis)",
          krName: "오르비스: 붉은 빛의 정원 2 (붉정2 — 450~600 M.ATT)",
          levelRec: "Lv.48 – Lv.70",
          badge: "سولو #1 — المكسب الصافي",
          badgeType: "primary",
          render: "assets/maps/red_light_2_render.png",
          minimap: "assets/maps/red_light_2_minimap.png",
          mobs: "Jr. Cellion (Lv.53 — MP عالي = MP Eater خرافي!), Cellion",
          why: "حسب مقالة 1192 و 827: أشهر خريطة ربح (ربح صافي) للـ Ice/Lightning في 50–70! الـ Jr. Cellion عندهم MaxMP عالي جداً فـ MP Eater 20 بيرجعلك مانا أكتر من اللي بتصرفها! وبتحقق 1–2 ضربة بـ Thunderbolt / Cold Beam عند M.ATT 450–600 بدون خسارة بوشنات تماماً.",
          moveSignal: "أول ما تجيب Lv.53–55 ومعاك M.ATT حلو، انقل للخطوة السولو التانية (Magatia 202 / C-2) لسرعة EXP ودروبات أغلى!"
        },
        {
          tier: "extra",
          name: "بديل Lv.45–53: Cloud Park 4 (Map 904) — وتجنّب Cloud Park 6!",
          krName: "오르비스 구름공원 4 (루나픽시) — تحذير من 906!",
          levelRec: "Lv.45 – Lv.55",
          badge: "بديل أوائل 50 + Jump 10%",
          badgeType: "primary",
          render: "assets/maps/cloud_park_4_render.png",
          minimap: "assets/maps/cloud_park_4_minimap.png",
          mobs: "Lunar Pixie (Lv.45 — بيوقع Yellow Umbrella, Sapphire, Shoes Jump 10%!)",
          expensiveDrops: [
            { name: "Yellow Umbrella (Lv.40)", krName: "노란색 우산", icon: "assets/items/weapon_yellow_umbrella.png", note: "سلاح All-INT الدائم الأشهر (+52 M.ATT, 0 LUK)!" },
            { name: "Shoes Jump 10%", krName: "신발 점프력 주문서 10%", icon: "assets/items/scroll_shoe_speed.png", note: "غالية جداً (~1.6M+!) ومطلوبة طول الوقت" }
          ],
          why: "بديل ممتاز لو M.ATT لسه قليل في Lv.45–50 قبل Red Light 2 أو عايز تفرم Yellow Umbrella / Shoes Jump 10%. **تحذير مقالة 1192:** إياك تروح Cloud Park 6 عشان Luster Pixie مقاومة لكل العناصر!",
          moveSignal: "أول ما توصل Lv.50 انقل Red Light Garden 2 أو Magatia 202."
        },
        {
          tier: "solo",
          soloOrder: "الخطوة رقم (2) — من لفل 53 إلى لفل 70 (أسرع خبرة حتى التحول الثالث)",
          name: "من لفل 53 إلى 70: Magatia Lab Unit 202 & Area C-2 (وفرع 201)",
          krName: "마가티아 202호 (투지 60%) · C-2 (장공 60%) · 201호 (آمنة)",
          levelRec: "Lv.53 – Lv.73",
          badge: "الأفضل #1 سولو (53–70)",
          badgeType: "primary",
          render: "assets/maps/magatia_c2_render.png",
          minimap: "assets/maps/magatia_202_minimap.png",
          mobs: "Homunculus (65 — Helm INT 60% في 202!), Roid (54), Neo Huroid (58 — GFA 60% في C-2!), Saitie (68)",
          expensiveDrops: [
            { name: "Gloves ATT 60% (GFA 60%)", krName: "장갑 공격력 주문서 60%", icon: "assets/items/scroll_gfa_60.png", note: "من Neo Huroid في C-2 (~5–6.5M ميزو!)" },
            { name: "Helmet INT 60%", krName: "투구 지력 주문서 60%", icon: "assets/items/scroll_helm_int_60.png", note: "من Homunculus في 202 — مطلوب لـ Zakum/Targa!" },
            { name: "Chaos Scroll 60%", krName: "혼돈의 주문서 60%", icon: "assets/items/scroll_chaos.png", note: "بتقع في Lab 201 (مؤكد في مقالة 596)!" },
            { name: "Earring LUK 10%", krName: "귀 장식 행운 주문서 10%", icon: "assets/items/scroll_ear_int_10.png", note: "من وحوش C-2" }
          ],
          why: "أقوى خريطة سولو من Lv.53 لـ 70 للـ Ice/Lightning! **Lab 202** عليها Homunculus صافي بـ EXP ضخم + دروب Helmet INT 60%، و **C-2** مسطحة لـ GFA 60%؛ ولو الاتنين زحمة، **Lab 201** بدون وحوش Anti-Macro وبيدي Chaos 60% و 540k–580k EXP/hr لحد Lv.73!",
          moveSignal: "أول ما تجيب Lv.70 انقل على 3rd Job — ولو لسه M.ATT < 626 كمل في 201 لـ Lv.73."
        },
        {
          tier: "party",
          name: "Lv.45–70: Poisonous Mist Forest PQ (ميتا 2.0 الدائمة!)",
          krName: "엘린숲 파티 퀘스트 (7만 EXP/Run + حلق Altaire دائم!)",
          levelRec: "Lv.45 – Lv.70",
          badge: "خيار الجروب (بارتي 2.0)",
          badgeType: "party",
          render: "assets/maps/forest_golem_render.png",
          minimap: "assets/maps/forest_golem_minimap.png",
          mobs: "3–6 لاعبين (الـ Run بتاخد 5 دقايق — محتاجين Mage للوحوش الـ Physical Immune!)",
          why: "خيار الجروب المفضل في MapleLand 2.0 (70,000 EXP/Run + Altaire Earrings الدائمة من 20/30 Fragment). بس السولو في Red Light Garden 2 و Magatia 202 أحسن وأضمن لو بتحب تلفّل لوحدك من غير انتظار بارتي!",
          moveSignal: "لو لقيت بارتي جاهز ادخله — لو استنيت أكتر من 5 دقايق ارجع سولو 202 أو Red Light Garden 2."
        },
        {
          tier: "extra",
          name: "بدائل 52–70: Collapsed Golem Castle (☆ 40 غرفة) & Forest of Golem",
          krName: "골렘의 숲 / 무너진 골렘의 성터 (☆ — 40 غرفة!) / 차가운 요람(☆)",
          levelRec: "Lv.54 – Lv.70",
          badge: "Minidungeon 40 غرفة",
          badgeType: "mini",
          render: "assets/maps/dead_trees_2_render.png",
          minimap: "assets/maps/golem_ruins_minimap.png",
          mobs: "Dark Stone Golem, Mix Golem (GFA 60%!)",
          expensiveDrops: [
            { name: "Gloves ATT 60% (GFA 60%)", krName: "장갑 공격력 주문서 60%", icon: "assets/items/scroll_gfa_60.png", note: "دروب ذهبي من Mix Golem جوه غرفة خاصة فاضية!" }
          ],
          why: "حسب مقالة 670: Mix Golem بتوقع **GFA 60%** و Collapsed Golem Castle (☆) فيها **40 غرفة** دايماً فاضية! تنفع فقط لما كل غرف Magatia C-2/202/201 و Red Light Garden 2 تكون مقفولة.",
          moveSignal: "انتبه من ضربة الـ Golem القوية — شغّل Magic Guard 20 هناك!"
        }
      ],
      minidungeons: [
        { name: "Collapsed Golem Castle ☆", entrance: "Sleepy Dungeon 4", level: "55 / 59", rooms: "40 غرفة", verdict: "واسعة وفاضية دايماً وممتازة لدروب GFA 60%" },
        { name: "Fatal Error ☆", entrance: "Magatia Area C-1", level: "54", rooms: "1 غرفة", verdict: "غرفة واحدة بس — لو فاضية ممتازة، لو مليانة روح C-2" }
      ]
    },
    travel: {
      overview: "ازاي توصل Orbis (Red Light Garden 2 & Cloud Park 4) و Magatia (C-2/201/202) و El Nath (Alcaster) و Elin Forest PQ بالصور:",
      annotatedMaps: [
        {
          title: "خريطة 1: Orbis و El Nath (WorldMap020) — Red Light 2 (Red Light Garden 2) و Cloud Park 4 و Alcaster",
          subtitle: "اضغط للتكبير: Orbis فيها حدائق السحاب فوق، وبرج 20F→1F ينزلك لـ El Nath عند Alcaster!",
          image: "assets/worldmaps/WorldMap020.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[172, 58], [127, 94], [133, 161], [133, 235], [133, 296], [132, 361], [163, 334], [230, 355]], color: "#fbbf24", dashed: false },
            { points: [[127, 94], [237, 97], [378, 227], [529, 201]], color: "#38bdf8", dashed: true }
          ],
          nodes: [
            { num: 1, x: 172, y: 58, kr: "오르비스 정거장", en: "Orbis Station", color: "#fbbf24", dx: 55, dy: -16 },
            { num: 2, x: 127, y: 94, kr: "오르비스 → 붉정 2", en: "Orbis → Red Light Garden 2 (مكسب صافي 50–70!)", color: "#fbbf24", dx: -40, dy: 18 },
            { num: 3, x: 529, y: 201, kr: "구름공원 4 (904)", en: "Cloud Park 4 (دروب Yellow Umbrella!)", color: "#38bdf8", dx: -40, dy: -24 },
            { num: 4, x: 230, y: 355, kr: "엘나스 (알케스터)", en: "El Nath (كويست Alcaster Lv.60 + Robeira!)", color: "#10b981", dx: 0, dy: -26 }
          ]
        },
        {
          title: "خريطة 2: Nihal Desert (WorldMap070) — طريق معامل C-2 & 201 & 202 في Magatia",
          subtitle: "الخط الأخضر لـ Alcadno (C-2 بتاعت GFA 60%) والأزرق لـ Zenumist (201/202 بتاعت Helm INT 60% & Chaos!)",
          image: "assets/worldmaps/WorldMap070.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[162, 275], [368, 97], [511, 94]], color: "#fbbf24", dashed: true },
            { points: [[511, 94], [481, 280], [530, 280]], color: "#10b981", dashed: false },
            { points: [[511, 94], [438, 345], [390, 384], [438, 424]], color: "#38bdf8", dashed: false }
          ],
          nodes: [
            { num: 1, x: 162, y: 275, kr: "아리안트", en: "Ariant (أو Camel Cab من Sahel 2)", color: "#fbbf24", dx: 0, dy: 28 },
            { num: 2, x: 511, y: 94, kr: "마가티아", en: "Magatia Town", color: "#fbbf24", dx: -30, dy: -26 },
            { num: 3, x: 530, y: 280, kr: "알카드노 C-2", en: "Lab C-2 (يمين المدينة — GFA 60%!)", color: "#10b981", dx: 15, dy: -24 },
            { num: 4, x: 390, y: 384, kr: "제뉴미스트 201 · 202호", en: "Lab 201 & 202 (شمال المدينة — 투지 60%!)", color: "#38bdf8", dx: -50, dy: 24 }
          ]
        }
      ],
      extraImages: [
        { src: "assets/blog/775_1.png", caption: "مسار Alcaster في El Nath Market (أنهيها عند Lv.60 عشان All Cure & Magic Rock!)" }
      ],
      routes: [
        {
          title: "طريق Red Light Garden 2 و المعامل (C-2) و Alcaster & Elin PQ",
          summaryTime: "Orbis في النص للوصول لكل أماكن 45–70",
          steps: [
            {
              fromKr: "오르비스", fromEn: "Orbis Town",
              fromMinimap: "assets/maps/orbis_minimap.png",
              toMinimap: "assets/maps/red_light_2_minimap.png",
              portalHint: "Walkway → Three-Color → البوابة الحمراء (أو Cloud Park 4 لـ 904)",
              toKr: "붉은 빛의 정원 2 / 구름공원 4", toEn: "Red Light Garden 2 & Cloud Park 4",
              text: "لـ **Red Light Garden 2**: اخرج من Orbis لـ Three-Color Garden ← ادخل البوابة الحمراء ← 1 ← **2**! ولـ **Cloud Park 4**: انزل سحاب Cloud Park 1 → 2 → 3 → **4** (تحتها بيت Spiruna لكويست Alcaster!)."
            },
            {
              fromKr: "오르비스 → 엘나스", fromEn: "Orbis Tower 20F → El Nath",
              fromMinimap: "assets/maps/orbis_minimap.png",
              toMinimap: "assets/maps/el_nath_minimap.png",
              portalHint: "انزل برج Orbis (Activation Scrolls عند 16F/8F)",
              toKr: "엘나스 시장 (알케스터)", toEn: "El Nath Market (Alcaster Lv.60)",
              npcImg: "assets/npcs/alcaster.png", npcName: "Alcaster (يبيع All Cure بـ 400!)",
              text: "انزل Orbis Tower من 20F لـ 1F توصل El Nath. خلّص **كويست Alcaster Lv.60** عشان تفتح متجره الدائم للـ **All Cure & Summoning/Magic Rocks**!"
            },
            {
              fromKr: "마가티아 / 루디브리엄", fromEn: "Magatia / Ludibrium",
              fromMinimap: "assets/maps/magatia_town_minimap.png",
              toMinimap: "assets/maps/magatia_c2_minimap.png",
              portalHint: "Alcadno (يمين C-2) · Zenumist (شمال 201/202) · Helios (Elin PQ)",
              toKr: "C-2 / 201·202 / 엘린숲 파퀘", toEn: "Magatia Labs & Poisonous Mist PQ",
              text: "لـ **Poisonous Mist PQ (45–70)**: من أقصى يمين Ludibrium ادخل **Helios Tower** وانزل للمكتبة الزمنية. وللمعامل: **Alcadno (C-2)** و **Zenumist (201/202)** في Magatia."
            }
          ]
        }
      ]
    },
    gear: {
      priorityTip: "في Lv.45–70 القرار كله حوالين **Zakum Helmet (Lv.50 — +15 All Stats)**: لو جبتها (أو ناوي تجيبها)، مع White Belt/Cracked Glasses تقدر تنزل شرط الـ LUK المطلوب لأسلحة 48–68 LUK بأقل خسارة INT! ولو معكش ميزو لـ Zakum، خليك بالـ Yellow Umbrella أو Maple Staff (23 LUK) لحد 3rd Job!",
      items: [
        { slot: "Hat Lv.50 (الأهم!)", name: "Zakum Helmet (+15 All Stats)", icon: "assets/items/hat_zakum.png", desc: "أهم نقطة تحول في 2026: بيدّيك +15 INT و +15 LUK في نفس الوقت! وبتوفر لك 15 AP كاملة لو حولت Normal-INT!" },
        { slot: "Weapon (All-INT)", name: "Yellow Umbrella (+52 M.ATT, 0 LUK)", icon: "assets/items/weapon_yellow_umbrella.png", desc: "تكمل معاك لحد 60–70 مرتاح لو لسه محوّلتش Normal-INT." },
        { slot: "Staff Lv.45–58 (Normal-INT)", name: "Arc Staff / Golden Staff / Bane Wings", icon: "assets/items/staff_golden.png", desc: "Golden Staff (Lv.51, 55 LUK, 67 M.ATT) بتتباع في متجر Showa بـ 2M! و Bane Wings (Lv.58 — 0 INT, 68 LUK, 82 M.ATT, Fast) ممتازة بس نادرة." },
        { slot: "Wand/Staff Lv.55–65", name: "Thorns (55) / Evil Tailor (60) / Evil Wings (65)", icon: "assets/items/staff_evil_wings.png", desc: "Evil Wings (Lv.65 — 68 LUK, 80 M.ATT, Fast) هي السلاح الشعبي للـ Normal-INT عند 65–75!" },
        { slot: "Overall Lv.58–68", name: "Starlight / Moonlight / Anakamoon", icon: "assets/items/overall_blue_starlight.png", desc: "للـ Normal-INT اللي حوّل: Starlight/Moonlight بتتبدّل مع LUK Scrolls لتقليل Base LUK." },
        { slot: "Accessories", name: "Altaire Earrings (PQ) / Cracked Glasses (Ludi PQ)", icon: "assets/items/ear_holy_crossring.png", desc: "من Poisonous Mist PQ (30 قطعة = Shining Altaire) ومن 55 تقدر تاخد Holy Crossring من Foxes!" }
      ]
    },
    questIds: ["q-mulung-combo", "q-alcaster-book", "q-shammos-resurrection", "q-charlie-exchange", "q-poisonous-mist-pq"]
  },

  // =========================================================================
  // STAGE 4: Lv.70 - Lv.85 (3rd Job: Mage I/L — Ice Strike, Sky Nest 2, Red-Nose 2/3, Romeo PQ)
  // =========================================================================
  {
    id: "stage-4",
    levelRange: "Lv.70 – Lv.85",
    minLevel: 70,
    maxLevel: 85,
    shortTitle: "المرحلة 4: Mage I/L (70→85)",
    fullTitle: "من لفل 70 لحد لفل 85 — التحول التالت، عصر Ice Strike الذهبي، Sky Nest 2 (Ilbi!) و Red-Nose 2·3 و Romeo PQ!",
    jobTitle: "Mage (Ice/Lightning — التحول الثالث)",
    krJob: "3차 전직 메이지(썬·콜) (151 SP)",
    icon: "assets/items/staff_evil_wings.png",
    kpis: [
      { label: "مقياس الضرب (مقالة 1192)", val: "Sky Nest 2: 626+ | Red-Nose 2: 650+" },
      { label: "أسرع بارتي دائم 71–100", val: "Romeo & Juliet PQ (1.8M–2.2M EXP/ساعة)" },
      { label: "أقوى دروب في المرحلة", val: "Steely + Chaos Scroll!" }
    ],
    build: {
      statRule: "في Lv.70–85 الساحر يبدأ يدخل مرحلة الأسلحة القوية (Evil Wings 68 LUK / Raydon Staff 78 LUK / Phoenix Wand 80 LUK / Kage 88 LUK). احسب دايماً: `Base LUK = شرط السلاح - (Zakum +15 + Necklace + Cape/Shoes/Overall LUK)`. وخد بالك: لو أسلحة +70 LUK هتكلفك LUK زيادة من غير ما ترفع الـ **Total M.ATT** أكتر من سلاحك الحالي + INT المفقود، استنى شوية لحد Lv.85 (Kage) أو Lv.100 (Crimson Arcanon)!",
      allLukWarning: "تحذير مهم في Lv.70–85 (مقالة 1192): لو دخلت Red-Nose 2 أو Sky Nest 2 وانت لسه بتقتل بـ **3 ضربات أو أكتر**، متتكسفش وارجع Lab 201 أو العب **Romeo & Juliet PQ** (بارتي 4 بيجيب 1.8M–2.2M/hr!) لحد ما تكسر حاجز **626–650 M.ATT** مع Ice Strike Max!",
      skillRoutes: [
        {
          name: "بيلد الـ Ice/Lightning القياسي (3rd Job — 151 SP)",
          desc: "حسب نظام MapleLand 2.0 (Element Amplification ON/OFF 150%، وتعظيم Ice Strike + Spell Booster 11 بأسرع وقت):",
          sequence: [
            { skill: "Element Amplification", sp: "1 (أو Ice Strike 1)" },
            { skill: "Ice Strike", sp: "29 (أو 30 — ضربة التجميد 6 وحوش!)" },
            { skill: "Element Amplification", sp: "3 (شرط Spell Booster!)" },
            { skill: "Spell Booster", sp: "11 (سرعة إلقاء السحر!)" },
            { skill: "Ice Strike", sp: "30 (MAX)" },
            { skill: "Element Amplification", sp: "30 (MAX — +150% ضرر، ON/OFF في 2.0!)" },
            { skill: "Spell Booster", sp: "20 (MAX)" },
            { skill: "Seal", sp: "20 (MAX)" },
            { skill: "Partial Resistance", sp: "20 (MAX)" },
            { skill: "Element Composition", sp: "30 (MAX — ضربة ثنائية ثلج+برق!)" },
            { skill: "Thunder Spear", sp: "1" }
          ]
        }
      ],
      skillExplanations: [
        "ليه بنوقف Ice Strike لحظة عند 29 عشان نجيب Element Amp 3 + Spell Booster 11؟ لأن في MapleLand (نفس نظام F/P في 436.txt) لو رفعت Ice Strike لـ 30 على طول هتتأخر نقطة على Booster 11 اللي بيفرّق في سرعة الصيد بنسبة 20%+! (وطبعاً تقدر ترفع Ice Strike 30 وبعدين Amp 3 ← Booster 11 برضه شغال!).",
        "**قوة Ice Strike:** بتضرب 6 وحوش وتجمّدهم مكانهم! في Sky Nest 2 و Red-Nose 2 ده معناه إن الوحوش مبتتحركش ومبتلمسكش — يعني صيد نضيف ومكسب صافي!",
        "**ليه بنبعد عن Saitgil 1؟** مذكور صراحة في مقالة 1192: الـ Yellow Bubbletea عنده مقاومة للكهرباء و Ice Strike ضربتها لسه أضعف على الـ Yeti Machines فالبارتي مش بيحب ياخد Ice/Lightning هناك — روح Sky Nest 2 أو Red-Nose 2 أو Romeo PQ أسرع بمراحل!"
      ],
      patch20Alerts: [
        "نسبة السقوط في Sky Nest 2: Blood Harp و Harp الاتنين بيوقعوا **Steely Throwing-Knives** و Blood Harp بيوقع **Raydon Staff** و **Earring DEX 100%** و **Helm INT 10%** — منجم ذهب حرفياً!",
        "تعديل 2.0 على **Element Amplification**: بقى بيدي 150% ومهارة **ON/OFF** — خليه ON طول الوقت في 3rd Job مع Ice Strike لأنها رخيصة نسبياً و MP Eater بيعوّضها."
      ]
    },
    maps: {
      moveRuleSummary: "🥇 خطة السولو الأفضل (من لفل 70 لـ 85): طريقك السولو الوحيد الأفضل هو **Sky Nest 2** (من 1.5M لـ 1.8M خبرة في الساعة + دروب Steely Throwing-Knives!). ولو عند لفل 70 الماجيك أتاك لسه أقل من 626، الفلف 3–4 لفلات أولاً في Magatia Lab 201 ثم اطلع فوراً على Sky Nest 2.",
      huntingSpots: [
        {
          tier: "solo",
          soloOrder: "الخطوة رقم (1) الوحيدة — من لفل 73 إلى لفل 85+ (الماب السولو رقم #1)",
          name: "من لفل 73 إلى 85+: Sky Nest 2 (Leafre)",
          krName: "리프레: 하늘 둥지 2 (M.ATT 626+ للـ 2-hit Ice Strike!)",
          levelRec: "Lv.73 – Lv.88",
          badge: "الأفضل #1 سولو (73–85)",
          badgeType: "primary",
          render: "assets/maps/sky_nest_2_render.png",
          minimap: "assets/maps/sky_nest_2_minimap.png",
          mobs: "Harp (Lv.80), Blood Harp (Lv.83 — الاتنين بيوقعوا Steely Throwing-Knives! + Raydon Staff + Helm DEX 10%)",
          expensiveDrops: [
            { name: "Steely Throwing-Knives", krName: "뇌전 수리검", icon: "assets/items/star_steely.png", note: "من Harp & Blood Harp — ملايين الميزو في الماركت!" },
            { name: "Raydon Staff (Lv.75)", krName: "레이든 스태프", icon: "assets/items/staff_raydon.png", note: "من Blood Harp — تقدر تلبسه أو تبيعه!" },
            { name: "Helmet DEX 10% (투지 10%)", krName: "투구 민첩 주문서 10%", icon: "assets/items/scroll_helm_int_60.png", note: "دروب غالي من Blood Harp في ها둥2" }
          ],
          why: "حسب مقالة 1192: جنة الـ Ice/Lightning Solo بدون أي منافسة! عند M.ATT ~626+ و Ice Strike بتجيب 1–2 ضربة وتجمّدهم في الجو قبل ما يعملولك Darkness أو Weak! بتطلع **1.5M–1.8M EXP/ساعة** لوحدك ومعاها أرباح Steely Throwing-Knives (Steely) وسكرولات تغطي كل مصاريفك وزيادة!",
          moveSignal: "حط All Cure في الاختصارات (لو الـ Harp عملك Darkness). ولو لسه M.ATT تحت 626 وبتضرب 3–4 ضربات، خلّص 3 لفلات الأول في Lab 201 (تحت في البدائل) ثم ارجع هنا!"
        },
        {
          tier: "extra",
          name: "بديل سولو Lv.75–85+: Red-Nose Pirate Den 2·3 & Treasure Island (☆)",
          krName: "백초마을: 빨간코 해적단 소굴 2·3 / 보물섬의 약탈(☆ — 1 غرفة)",
          levelRec: "Lv.72 – Lv.86",
          badge: "بديل Chaos Scroll (M.ATT 650+)",
          badgeType: "primary",
          render: "assets/maps/red_nose_2_render.png",
          minimap: "assets/maps/red_nose_3_minimap.png",
          mobs: "Kruv (Lv.68 — Dagger ATT 10%), Captain (Lv.70 — Chaos Scroll!)",
          expensiveDrops: [
            { name: "Chaos Scroll (혼줌)", krName: "혼돈의 주문서", icon: "assets/items/scroll_chaos.png", note: "دروب Captain الخرافي (وفي Treasure Island ☆ كمان!)" },
            { name: "Dagger ATT 10%", krName: "단검 공격력 주문서 10%", icon: "assets/items/scroll_gfa_10.png", note: "من Kruv — مطلوب للـ Shadower!" }
          ],
          why: "بعد رفع الـ EXP بتاع Kruv و Captain في MapleLand 2.0، الخريطة 2 و 3 سريعة جداً بشرط **M.ATT ~650+ (ضربتين)**! استعملها كبديل لو Sky Nest 2 زحمة أو نفسك تفرم Chaos Scroll بدل Steely.",
          moveSignal: "لو بتاخد 3+ ضربات لقتل Captain، ارجع Sky Nest 2 أو Lab 201!"
        },
        {
          tier: "party",
          name: "Lv.71–100: Romeo & Juliet PQ (Magatia — خيار جروب)",
          krName: "마가티아: 로미오와 줄리엣 파티 퀘스트 (4 أفراد)",
          levelRec: "Lv.71 – Lv.100",
          badge: "خيار الجروب (1.8M–2.2M/hr)",
          badgeType: "party",
          render: "assets/maps/romeo_pq_render.png",
          minimap: "assets/maps/magatia_201_minimap.png",
          mobs: "بارتي 4 لاعبين (45 دقيقة — 20+ Run متتالية في الساعة)",
          why: "حسب مقالة 1192: خيار الجروب الأعلى سرعة (1.8M–2.2M EXP/ساعة) لو Sky Nest 2 زحمة أو حابب تلعب مع 3 لاعبين؛ لكنه بدون دروبات الملايين بتاعة Sky Nest 2، فالسولو فوق أحسن للمكسب والحرية.",
          moveSignal: "لو انتظار البارتي عدّى 10 دقايق ارجع سولو لـ Sky Nest 2 أو Lab 201 فوراً."
        },
        {
          tier: "extra",
          name: "تمهيد Lv.70–74 فقط (لو M.ATT لسه أقل من 626): Magatia Lab 201 & 203",
          krName: "마가티아 제뉴미스트 연구소 201호 · 203호 (بدون Anti-Macro!)",
          levelRec: "Lv.70 – Lv.75",
          badge: "تحضير قبل Sky Nest 2",
          badgeType: "primary",
          render: "assets/maps/lab_201_render.png",
          minimap: "assets/maps/magatia_201_minimap.png",
          mobs: "Homunculus (65), Saitie (68 — بدون Anti-Macro في 201!)",
          why: "تروحها مؤقتاً أول ما تبقى 70–74 لو لسه بتجمع نقط Ice Strike ولسه M.ATT تحت 626 (540k–580k EXP/ساعة نظيفة بدون Anti-Macro لحد ما تجهز لـ Sky Nest 2)!",
          moveSignal: "أول ما تجيب M.ATT 626+ و Ice Strike عالية انقل فوراً لـ Sky Nest 2!"
        }
      ],
      minidungeons: [
        { name: "Plunder of Treasure Island ☆", entrance: "Red-Nose Pirate Den 2", level: "70", rooms: "1 غرفة", verdict: "Captains فقط لفرصة Chaos Scroll — لو فاضية ممتازة، بس غرفة واحدة!" }
      ]
    },
    travel: {
      overview: "التنقل في Lv.70–85 بيشمل طريق التحول التالت المصور (Ellinia Evil Energy Forest 2 + Bullet Taxi 45k لـ Sharp Cliff 2 Holy Ground)، ثم السفر لـ Sky Nest 2 و Red-Nose 2·3:",
      annotatedMaps: [
        {
          title: "خريطة 1: الجرف الجليدي Sharp Cliff 2 (WorldMap021) — مكان Holy Stone للـ 3rd Job!",
          subtitle: "بعد Bullet Taxi (45k) لـ Ice Valley 2 وكلام Jeff: امشي لـ Sharp Cliff 2 واضغط (↑) على الباب الخشبي فوق يمين!",
          image: "assets/worldmaps/WorldMap021.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[99, 111], [124, 132]], color: "#10b981", dashed: false }
          ],
          nodes: [
            { num: 1, x: 99, y: 111, kr: "날카로운 절벽 1 (제프 후)", en: "Sharp Cliff 1 (بعد عبور Jeff)", color: "#38bdf8", dx: 95, dy: -16 },
            { num: 2, x: 124, y: 132, kr: "날카로운 절벽 2 (설원의 성지)", en: "Sharp Cliff 2 → الباب الخشبي فوق يمين (Holy Stone!)", color: "#10b981", dx: 125, dy: 24 }
          ]
        },
        {
          title: "خريطة 2: Leafre (WorldMap050) — طريق Sky Nest 2 & Mu Lung/Herb Town (WorldMap060)",
          subtitle: "من Orbis Station رصيف <To Leafre> ← يمين فوق توصل Entrance of Sky Nest ← Sky Nest 1 ← 2 (Steely Throwing-Knives!)",
          image: "assets/worldmaps/WorldMap050.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[477, 75], [369, 100], [352, 173]], color: "#fbbf24", dashed: false }
          ],
          nodes: [
            { num: 1, x: 477, y: 75, kr: "리프레 (정거장)", en: "Leafre Town (من سفينة Orbis)", color: "#fbbf24", dx: -30, dy: -24 },
            { num: 2, x: 369, y: 100, kr: "하늘 둥지 입구 (노만) → 하둥 2", en: "Entrance to Sky Nest (Norman) ← Sky Nest 1 → 2!", color: "#38bdf8", dx: -35, dy: 26 }
          ]
        },
        {
          title: "خريطة 3: طريق Red-Nose 2·3 & Treasure Island ☆ في Herb Town (WorldMap060)",
          subtitle: "بالدولفين (10k من Aquarium) تنزل Herb Town وتمشي يسار على طول لحد Red-Nose 2 و 3!",
          image: "assets/worldmaps/WorldMap060.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[458, 134], [498, 360], [339, 371], [238, 351], [173, 414], [143, 406], [118, 390]], color: "#fbbf24", dashed: false }
          ],
          nodes: [
            { num: 1, x: 498, y: 360, kr: "백초마을 (돌고래 10k)", en: "Herb Town (Dolphin من Aquarium)", color: "#38bdf8", dx: 20, dy: 28 },
            { num: 2, x: 143, y: 406, kr: "빨간코 해적단 소굴 2 (보물섬 ☆)", en: "Red-Nose 2 + Treasure ☆ (Chaos!)", color: "#10b981", dx: 60, dy: -26 },
            { num: 3, x: 118, y: 390, kr: "빨간코 해적단 소굴 3", en: "Red-Nose 3 (12 Captain!)", color: "#10b981", dx: -10, dy: -26 }
          ]
        }
      ],
      extraImages: [
        { src: "assets/blog/552_1.png", caption: "1) طريق الخروج من شرق Ellinia لـ Evil Energy Forest 1 ← 2" },
        { src: "assets/blog/552_2.png", caption: "2) مكان Dimension Door في Evil Energy Forest 2 لقتال Grendel Clone!" },
        { src: "assets/blog/848_1.jpg", caption: "3) الباب الخشبي في Sharp Cliff 2 فوق يمين المؤدي لـ Holy Ground!" },
        { src: "assets/blog/868_5.png", caption: "مكان Norman في مدخل Sky Nest وانت طالع لـ Sky Nest 2" }
      ],
      routes: [
        {
          title: "خطوة بخطوة: التحول التالت عند Grendel Clone (Evil Forest 2) + Holy Ground",
          summaryTime: "اتأكد إن معاك 2× Refined Dark Crystal + 45k تاكسي + All Cures!",
          steps: [
            {
              fromKr: "엘리니아 (동쪽 숲)", fromEn: "Ellinia (Robeira → Grendel)",
              fromMinimap: "assets/maps/ellinia_minimap.png",
              toMinimap: "assets/maps/sharp_cliff_1_minimap.png",
              portalHint: "Evil Energy Forest 2 (Dimension Door — Magic Guard ON!)",
              toKr: "사악한 기운의 숲 2 (검은 부적)", toEn: "Grendel Clone 90k HP → Black Charm",
              text: "ابدأ عند **Robeira** في El Nath ← انزل لـ **Grendel** في Ellinia ← اخرج للـ **Evil Energy Forest 2** ← ادخل Dimension Door ← اقتل Grendel Clone وخد Black Charm ورجّعه لـ Grendel تاخد Necklace of Strength!"
            },
            {
              fromKr: "엘나스 → 얼음골짜기 2", fromEn: "El Nath Bullet Taxi 45k",
              fromMinimap: "assets/maps/el_nath_minimap.png",
              toMinimap: "assets/maps/ice_valley_2_minimap.png",
              portalHint: "Bullet Taxi (45k) ← حبل شمال فوق عند Jeff",
              toKr: "날카로운 절벽 2 (설원의 성지)", toEn: "Sharp Cliff 2 → Holy Ground",
              npcImg: "assets/npcs/danger_taxi.png", npcName: "Bullet Taxi 45k → Jeff",
              text: "في El Nath اركب التاكسي بـ 45k لـ Ice Valley 2 ← اطلع عند Jeff ← كمل لـ Sharp Cliff 2 واضغط (↑) على الباب الخشبي فوق يمين ← سلّم Dark Crystal لـ Holy Stone واستعمل أداة الـ Quiz الـ 60 سؤال في موقعنا!"
            },
            {
              fromKr: "리프레 / 아쿠아리움", fromEn: "Leafre / Aquarium",
              fromMinimap: "assets/maps/leafre_minimap.png",
              toMinimap: "assets/maps/sky_nest_2_minimap.png",
              portalHint: "Leafre يمين فوق ← Sky Nest 2 | Dolphin 10k ← Red-Nose 2",
              toKr: "하늘 둥지 2 / 빨코 2·3", toEn: "Sky Nest 2 & Red-Nose Pirates",
              text: "لـ **Sky Nest 2**: من Leafre يمين فوق ← West Border ← Entrance to Sky Nest ← 1 ← **2**! ولـ **Red-Nose 2·3**: ادفع 10k للدولفين من Aquarium ينزلك Herb Town ← امشي يسار/يمين الكهوف لحد Den 2·3!"
            }
          ]
        }
      ]
    },
    gear: {
      priorityTip: "في Lv.70–85 هدفك تكسر حاجز **626 M.ATT** (لـ Sky Nest 2) و **650+ M.ATT** (لـ Red-Nose 2) بـ Ice Strike + Meditation + Booster 11! ده بييجي من Evil Wings / Raydon Staff / Phoenix Wand + Zakum Helm + حلق +6~10 M.ATT + Cape INT + Bathrobe/Overall INT!",
      items: [
        { slot: "Staff Lv.65–75", name: "Evil Wings (65) → Raydon Staff (75) / Phoenix Wand (78)", icon: "assets/items/staff_raydon.png", desc: "Raydon Staff (78 LUK) بتقع من Blood Harps في Sky Nest 2 نفسه! و Evil Wings (68 LUK) ممتازة بفضل سرعتها (Fast)." },
        { slot: "Hat Lv.50 / 70", name: "Zakum Helmet / Blue Seraphis", icon: "assets/items/hat_zakum.png", desc: "Zakum Helm بتشيلك في الـ LUK والـ INT والـ HP/MP لحد Lv.90–120!" },
        { slot: "Shield Lv.10–70", name: "Pan Lid / Esther Shield (+INT مسكرل)", icon: "assets/items/shield_esther.png", desc: "Esther Shield أو Pan Lid مسكرل INT/M.ATT بيدي دفاع و INT حلوين." },
        { slot: "Cape & Earrings", name: "Icarus Cape (+10 Speed / +INT) + Holy Crossring (55) / Pink Flower (60)", icon: "assets/items/ear_holy_crossring.png", desc: "Holy Crossring (0.07% من Foxes) و Pink Flower Earrings (0.06% من Zombie Mushmom) + M.ATT Scrolls." },
        { slot: "Potions & Consumables", name: "Melting Cheese / Mana Elixirs + All Cures", icon: "assets/items/mana_elixir.png", desc: "دايماً خلي معاك All Cures عشان Darkness & Seal في Sky Nest 2 والـ 3rd Job!" }
      ]
    },
    questIds: ["q-3rd-job-mage", "q-kenta-mount", "q-mulung-70-fame", "q-romeo-juliet-pq"]
  },

  // =========================================================================
  // STAGE 5: Lv.85 - Lv.120 (Late 3rd Job: Leafre Ice-Weakness, Malaysia, Squids, ToT 999)
  // =========================================================================
  {
    id: "stage-5",
    levelRange: "Lv.85 – Lv.120",
    minLevel: 85,
    maxLevel: 120,
    shortTitle: "المرحلة 5: أواخر 3rd Job (85→120)",
    fullTitle: "من لفل 85 لحد لفل 120 — مملكة Leafre (وحوش ضعف الثلج!)، ماليزيا، الـ Squids، وفتح طريق Temple of Time!",
    jobTitle: "Mage (تأهيل الـ 4th Job)",
    krJob: "메이지 후반 · 빙결 약점 · 4차 준비",
    icon: "assets/items/staff_crimson_arcanon.png",
    kpis: [
      { label: "ملوك الثلج (85–100)", val: "Valley of the Antelope & Forest Crossroad" },
      { label: "ميتا 100–120 الدائمة", val: "Gallopera & Squids (مدخل Deep Sea Gorge)" },
      { label: "أغلى الدروبات (85–120)", val: "Ilbi · Steely · Daimon · GFA 60%!" }
    ],
    build: {
      statRule: "في المرحلة دي السحرة الـ Normal-INT بيستعدوا لأقوى سلاح شعبي قبل Lv.120: **Crimson Arcanon (Lv.100, 98 LUK)** أو **Kage / Magicoras (Lv.85–88, 88–90 LUK)**! خد بالك من **باتش 27 أكتوبر (توسيع الـ Pendant لـ 2 Slots):** لما تركب **Horntail Necklace (+22 All Stats)** مع **Mark of Naricain (+5 All Stats)** هتاخد +27 LUK زيادة، فاحسب الـ Base LUK بدقة عشان ميجيلكش Over-LUK يضيع INT!",
      allLukWarning: "تحذير مقالة 1192 & 436 بخصوص **Battlefield of Fire & Water / Round Table (☆)**: خريطة Red Kentaurus كلها **ضعف ثلج** وممتازة، لكن في **Round Table (☆) الدور التاني** بيظهر **Blue Kentaurus (مقاومة ثلج!)** فلو السبيك بتاعك لسه متوسط، خليك في **Valley of the Antelope** و **Forest of Crossroad** أحسن وأريح!",
      skillRoutes: [
        {
          name: "استكمال الـ 151 SP بتاعة 3rd Job قبل Lv.120",
          desc: "أنهي باقي النقط في مهارات الأمان والمقاومة والضرب الثنائي قبل التحول الرابع:",
          sequence: [
            { skill: "Ice Strike", sp: "30 (MAX)" },
            { skill: "Element Amplification", sp: "30 (MAX)" },
            { skill: "Spell Booster", sp: "20 (MAX)" },
            { skill: "Seal", sp: "20 (MAX — يسكت ضربات السحر الخطيرة!)" },
            { skill: "Partial Resistance", sp: "20 (MAX — يقلل ضرر الثلج والبرق!)" },
            { skill: "Element Composition", sp: "30 (MAX — ضربة فردية ثلج+برق)" },
            { skill: "Thunder Spear", sp: "1 (إجمالي 151 SP — الباقي 0 قبل Lv.120!)" }
          ]
        }
      ],
      skillExplanations: [
        "**Seal 20** في خرائط Leafre وماليزيا و Temple of Time مهم جداً لأن فيه وحوش بتضرب Magic Attack عالي — لما تعملها Seal و Freeze بـ Ice Strike بتاخد صفر ضرر تقريباً!",
        "في **Valley of the Antelope**: وحش Dual Birk لما تضربه بيعمل Buff رفع دفاع فيزيائي، بس انت بتجمّده بـ Ice Strike وبتضرب بسحر ملوش علاقة بالدفاع الفيزيائي — يعني الـ Ice/Lightning ملوك الماب ده (وبيقع منه **Ilbi** و **Daimon's Wand**!)."
      ],
      patch20Alerts: [
        "من Lv.90 بيفتحلك **Temple of Time** عند **Corba** في Leafre! ابدأ خلّص كويستات الـ **999 وحش** بالتدريج في بارتي عشان عند Lv.120 تدخل Road of Regrets فوراً.",
        "كويست **Nanuk (Lv.95)** في Aquarium + كويستات **Ram الـ 5** في ماليزيا لبوس **Targa/Scarlion** يرفعوا الميزانية والخوذة بشكل دائم طول السنة!"
      ]
    },
    maps: {
      moveRuleSummary: "🥇 خطة السولو بالترتيب الصحيح (خطوة 1 ← 2 من لفل 85 لـ 120): أول خطوة من لفل 85 لـ 100 استقر سولو في **Valley of the Antelope** (ضعف ثلج + دروب نجوم Ilbi الغالية!) ← الخطوة التانية من لفل 94 لـ 120 روح ماليزيا **Gallopera و Baichrola** لأعلى خبرة ودروبات حتى التحول الرابع.",
      huntingSpots: [
        {
          tier: "solo",
          soloOrder: "الخطوة رقم (1) — من لفل 85 إلى لفل 100 (ضعف ثلج + دروب Ilbi الغالي)",
          name: "من لفل 85 إلى 100: Valley of the Antelope (Leafre)",
          krName: "리프레: 산양의 골짜기 (버크 & 듀얼 버크)",
          levelRec: "Lv.85 – Lv.100",
          badge: "سولو #1 (Lv.85–100)",
          badgeType: "primary",
          render: "assets/maps/antelope_valley_render.png",
          minimap: "assets/maps/antelope_valley_minimap.png",
          mobs: "Birk (Lv.85 — Ice Weakness!), Dual Birk (Lv.88 — Ilbi, Pinaka, Daimon's Wand!)",
          expensiveDrops: [
            { name: "Ilbi Throwing-Stars", krName: "일비 표창", icon: "assets/items/star_ilbi.png", note: "أشهر وأغلى نجمة في اللعبة — بتقع من Dual Birk!" },
            { name: "Daimon's Wand (Lv.100)", krName: "다이몬의 완드", icon: "assets/items/wand_daimon.png", note: "سلاح ساحر Lv.100 غالي!" },
            { name: "Pinaka (Lv.110 Polearm)", krName: "피나카", icon: "assets/items/weapon_pinaka.png", note: "سلاح Dark Knight Lv.110 مطلوب في الماركت" }
          ],
          why: "حسب مقالة 1192: أفضل سولو 85–100! الـ Birk عنده ضعف ثلج، و Dual Birk مش بيلحق يتحرك ولا يضربك مع تجميد Ice Strike! ومعك فرصة دروبات ضخمة زي **Ilbi Throwing-Stars** و **Daimon's Wand** و **Pinaka**.",
          moveSignal: "من Lv.94–100 سافر بالـ Spinel لماليزيا (الخطوة السولو التانية) لحد Lv.120!"
        },
        {
          tier: "party",
          name: "Lv.85–105: Forest of Crossroad (بارتي)",
          krName: "숲의 갈림길 (1.6M~2.45M/hr بارتي متكامل)",
          levelRec: "Lv.85 – Lv.105",
          badge: "خيار الجروب (2.45M EXP/hr)",
          badgeType: "party",
          render: "assets/maps/forest_crossroad_render.png",
          minimap: "assets/maps/forest_crossroad_minimap.png",
          mobs: "Birk & Dual Birk في الأدوار المسطحة (2F / 3F — Ice Weakness!)",
          why: "خيار الجروب ممتاز لو معاك بارتي في الأدوار المسطحة التاني والتالت (بيجيب 1.6M–2.45M EXP/ساعة) — بس لو لوحدك، Antelope Valley فوق بتديك نفس الوحوش سولو ومن غير مشاركة دروب Ilbi!",
          moveSignal: "لو البارتي اتفك انزل Antelope Valley أو طير ماليزيا."
        },
        {
          tier: "solo",
          soloOrder: "الخطوة رقم (2) — من لفل 94 إلى لفل 120 (ماليزيا لحد التحول الرابع)",
          name: "من لفل 94 إلى 120: ماليزيا — Gallopera & Baichrola",
          krName: "말레이시아: 스푸키 월드 입구 (갤러페라) / 판타지 테마파크 3 (바이크롤라)",
          levelRec: "Lv.87 – Lv.120",
          badge: "الأفضل #1 سولو (94–120)",
          badgeType: "primary",
          render: "assets/maps/malaysia_fantasy_3_render.png",
          minimap: "assets/maps/malaysia_spooky_ent_minimap.png",
          mobs: "Baichrola (Lv.87 — EXP 2,000, Steely!), Gallopera (Lv.94 — EXP 2,500, GFA 60%/10% & Cape INT 10%!)",
          expensiveDrops: [
            { name: "Steely Throwing-Knives", krName: "뇌전 수리검", icon: "assets/items/star_steely.png", note: "من Baichrola (مؤكد في مقالة 1144 & 1610!)" },
            { name: "Gloves ATT 10%/60% (GFA)", krName: "장갑 공격력 주문서", icon: "assets/items/scroll_gfa_10.png", note: "من Gallopera في Spooky World Ent." },
            { name: "Cape INT 10%", krName: "망토 지력 주문서 10%", icon: "assets/items/scroll_cape_int_10.png", note: "كنز السحرة من Gallopera!" },
            { name: "Dark Pachone & Nelly Shoes", krName: "다크 파쵸네 / 넬리 슈즈", icon: "assets/items/gloves_dark_pachone.png", note: "دروع وجلفز السحرة Lv.98!" }
          ],
          why: "حسب مقالة 1192 و 1610: أقوى ميتا سولو في MapleLand 2.0 لـ 94→120! نسبة HP/EXP لـ Baichrola و Gallopera أحسن بكتير من Dual Pirates، وفيها أماكن وقوف آمنة في Spooky World Ent. مع دروبات GFA + Cape INT 10% وبتجهزك بالمرة لكويستات Targa/Scarlion!",
          moveSignal: "خليك في Gallopera لحد Lv.120 + جهز 10M ميزو ← انطلق للـ 4th Job!"
        },
        {
          tier: "extra",
          name: "بدائل 100–120: Dangerous Sea Gorge 2 (Squids) & Fire & Darkness Left 2",
          krName: "위험한 바다 협곡 2 (오징어 초입) / 불과 어둠의 전장 좌2",
          levelRec: "Lv.100 – Lv.120",
          badge: "بديل + كويست Nanuk GFA 10%",
          badgeType: "party",
          render: "assets/maps/dangerous_gorge_2_render.png",
          minimap: "assets/maps/fire_darkness_minimap.png",
          mobs: "Squid & Risel Squid (Lv.97 — Ink Bottle لكويست Nanuk GFA 10%!)",
          expensiveDrops: [
            { name: "GFA 10% (عبر كويست Nanuk 95)", krName: "장갑 공격력 10% (나누크)", icon: "assets/items/scroll_gfa_10.png", note: "بتجمع 150 Ink Bottle من Squids وتسلمهم لـ Nanuk تاخدها 100%!" }
          ],
          why: "ممتازة عند Lv.95–105 تروح بس تخلص كويست Nanuk (GFA 10% مضمون) أو لو لقيت بارتي Fire & Darkness مع Bishop — لكن للتلفيل السولو Gallopera أفضل.",
          moveSignal: "بعد ما تخلص كويست Nanuk ارجع Gallopera أو روح 4th Job عند Lv.120."
        },
        {
          tier: "extra",
          name: "بديل Minidungeon 88–110: The Round Table of Kentaurus (Round Table ☆)",
          krName: "켄타우로스의 원탁 (☆ — 30 غرفة خاصة لـ Red Kentaurus!)",
          levelRec: "Lv.88 – Lv.112",
          badge: "Minidungeon 30 غرفة",
          badgeType: "mini",
          render: "assets/maps/forest_crossroad_render.png",
          minimap: "assets/maps/round_table_minimap.png",
          mobs: "Red Kentaurus (ضعف ثلج!), Blue Kentaurus (تحذير: مقاوم للثلج في الدور التاني)",
          why: "بديل فاضي من 30 غرفة لو Gallopera و Antelope زحمة جداً — ركّز على أدوار الـ Red/Black Kentaurus بس وابعد عن الأزرق، وانتبه من الضرر العالي بدون HP عالية.",
          moveSignal: "لو استهلاك الـ HP عالي ارجع Gallopera أو Antelope Valley."
        }
      ],
      minidungeons: [
        { name: "The Round Table of Kentaurus ☆", entrance: "Battlefield of Fire & Water", level: "88", rooms: "30 غرفة", verdict: "ممتاز لو تمسك Red/Black Kentaurus — انتبه إن الدور التاني فيه Blue Kentaurus مقاوم للثلج!" },
        { name: "Newt Secured Zone (Newt Protected Zone ☆)", entrance: "Destroyed Dragon Nest", level: "100 / 105 / 110", rooms: "30 غرفة", verdict: "خيار جيد لـ 105+ لو رايح بارتي" },
        { name: "The Restoring Memory ☆", entrance: "Dragon Nest Left Behind", level: "110 / 113", rooms: "30 غرفة", verdict: "Skelegons — ممتازة في 110+ أو 4th Job!" }
      ]
    },
    travel: {
      overview: "التنقل في Lv.85–120 بالصور والأسهم: Leafre (Antelope Valley, Crossroad, Round Table ☆)، ماليزيا عبر Spinel (Baichrola & Gallopera)، قاع Aqua Road (Squids)، و Corba لـ Temple of Time!",
      annotatedMaps: [
        {
          title: "خريطة 1: Leafre (WorldMap050) — Antelope Valley & Crossroad & Round Table ☆",
          subtitle: "يمين/تحت لـ Forest of Crossroad (2.45M/hr!) و Valley of the Antelope (Ilbi!) و فوق يمين لـ Round Table ☆",
          image: "assets/worldmaps/WorldMap050.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[477, 75], [369, 100], [352, 173], [454, 155]], color: "#a855f7", dashed: false },
            { points: [[352, 173], [364, 238], [368, 297], [357, 354], [428, 394]], color: "#10b981", dashed: false }
          ],
          nodes: [
            { num: 1, x: 477, y: 75, kr: "리프레 (코르바 Lv.90+)", en: "Leafre (Corba يدخلك Temple of Time من 90+!)", color: "#fbbf24", dx: -30, dy: -24 },
            { num: 2, x: 454, y: 155, kr: "불과 물의 전장 (원탁 ☆)", en: "Fire & Water → Round Table ☆ (Red Kentaurus!)", color: "#a855f7", dx: 40, dy: -20 },
            { num: 3, x: 357, y: 354, kr: "숲의 갈림길 (숲갈)", en: "Forest: Crossroad (2.45M/hr بارتي!)", color: "#10b981", dx: -25, dy: 26 },
            { num: 4, x: 428, y: 394, kr: "산양의 골짜기 (일비!)", en: "Valley of the Antelope (Ilbi + Daimon + Pinaka!)", color: "#10b981", dx: 55, dy: -24 }
          ]
        },
        {
          title: "خريطة 2: ماليزيا (WorldMap166) — عبر Spinel 3,000 ميزو لـ Baichrola & Gallopera!",
          subtitle: "من Trend Zone يمين لـ Kampung (Ram لـ Targa) ثم انزل للـ Theme Park 3 و Spooky World Ent.",
          image: "assets/worldmaps/WorldMap166.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[102, 246], [344, 136], [381, 113], [423, 108], [469, 110], [512, 128], [538, 161], [529, 253], [477, 271], [389, 275], [340, 307], [399, 355]], color: "#fbbf24", dashed: false }
          ],
          nodes: [
            { num: 1, x: 102, y: 246, kr: "트렌드 존 메트로폴리스", en: "Trend Zone (Spinel 3k)", color: "#fbbf24", dx: 45, dy: -26 },
            { num: 2, x: 512, y: 128, kr: "캄풍 마을 (Ram)", en: "Kampung Village (5 كويستات Targa/Scarlion)", color: "#a855f7", dx: 0, dy: -24 },
            { num: 3, x: 340, y: 307, kr: "판타지 테마파크 3", en: "Baichrola (Lv.87 — 뇌전 수리검!)", color: "#10b981", dx: -75, dy: 24 },
            { num: 4, x: 399, y: 355, kr: "스푸키 월드 입구", en: "Gallopera (Lv.94 — GFA & 망지 10%!)", color: "#10b981", dx: 80, dy: 26 }
          ]
        },
        {
          title: "خريطة 3: قاع Aqua Road (WorldMap040) — طريق Squids في Deep Sea Gorge 2!",
          subtitle: "من Orbis Tower للبحر ← Aquarium يمين تحت ← Gorge 1 ← 2 (Squids + كويست Nanuk GFA 10%!)",
          image: "assets/worldmaps/WorldMap040.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[319, 188], [476, 179], [516, 251], [439, 249], [437, 319]], color: "#38bdf8", dashed: false }
          ],
          nodes: [
            { num: 1, x: 319, y: 188, kr: "아쿠아리움", en: "Aquarium Town (و Nanuk فوق شمال)", color: "#fbbf24", dx: -20, dy: -26 },
            { num: 2, x: 437, y: 319, kr: "위험한 바다 협곡 2", en: "Deep Sea Gorge 2 (Squids 100–120!)", color: "#38bdf8", dx: -55, dy: 28 }
          ]
        }
      ],
      extraImages: [
        { src: "assets/blog/1610_1.png", caption: "Spinel & Ram في Kampung Village بماليزيا" }
      ],
      routes: [
        {
          title: "مسارات Lv.85–120 بالخطوات والميني ماب (Leafre + ماليزيا + Squids + Corba)",
          summaryTime: "احفظ الـ 3 طرق دول — هتقضي فيهم من 85 لحد 120!",
          steps: [
            {
              fromKr: "리프레", fromEn: "Leafre",
              fromMinimap: "assets/maps/leafre_minimap.png",
              toMinimap: "assets/maps/valley_antelope_minimap.png",
              portalHint: "يمين/تحت ← Minar Forest ← Antelope / Crossroad",
              toKr: "산양의 골짜기 / 숲갈 / 원탁 ☆", toEn: "Antelope · Crossroad · Round Table ☆",
              text: "من Leafre اخرج لـ **Forest of Crossroad** أو كمل للـ **Valley of the Antelope** (و من فوق تلاقي **Battlefield of Fire & Water** مدخل Round Table ☆)!"
            },
            {
              fromKr: "أي مدينة (Spinel 3k)", fromEn: "Spinel → Malaysia",
              fromMinimap: "assets/maps/malaysia_kampung_minimap.png",
              toMinimap: "assets/maps/malaysia_spooky_ent_minimap.png",
              portalHint: "يمين لـ Kampung ← انزل للـ Theme Park 3 ← Spooky",
              toKr: "바이크롤라 (87) / 갤러페라 (94)", toEn: "Baichrola & Gallopera",
              npcImg: "assets/npcs/spinel.png", npcName: "Spinel (بـ 3,000 ميزو)",
              text: "كلم **Spinel** لـ ماليزيا ← امشي يمين عبر Muddy Banks (اعمل كويست Malek +10 Fame في 95!) ← Kampung (Ram) ← Theme Park 3 (`Baichrola`) ← Spooky World Ent. (`Gallopera`)!"
            },
            {
              fromKr: "아쿠아리움 / 리프레", fromEn: "Aquarium & Leafre (Corba Lv.90+)",
              fromMinimap: "assets/maps/aquarium_minimap.png",
              toMinimap: "assets/maps/tot_three_doors_minimap.png",
              portalHint: "تحت يمين Aquarium لـ Gorge 2 | Corba لـ ToT!",
              toKr: "깊바협 2 / 시간의 신전", toEn: "Deep Sea Gorge 2 & Temple of Time",
              npcImg: "assets/npcs/corba.png", npcName: "Corba (التنين في Leafre عند Lv.90+)",
              text: "لـ **Squids**: اسبح من Aquarium يمين لتحت لـ Deep Sea Gorge 2 (ولم 150 Ink لكويست Nanuk Lv.95). ولـ **Temple of Time**: كلم **Corba** في محطة Leafre عند 90+ وابدأ الـ 999!"
            }
          ]
        }
      ]
    },
    gear: {
      priorityTip: "في Lv.85–100 بتجهّز **Kage (Lv.85 — 88 LUK)** أو **Magicoras (Lv.88 — 90 LUK)** ثم القفزة الكبيرة عند Lv.100 بـ **Crimson Arcanon (98 LUK)** أو **Daimon's Wand**! وماتنساش تركب بوس Targa (Lv.90+) عشان خوذة Targa Hat أقوى من Zakum Helm!",
      items: [
        { slot: "Staff Lv.85–90", name: "Kage (88 LUK) / Magicoras (90 LUK)", icon: "assets/items/staff_kage.png", desc: "أسلحة 1.0/2.0 الشعبية ورخيصة نسبياً في السوق ومتوفرة بـ M.ATT عالي." },
        { slot: "Staff Lv.100 (الأساسي!)", name: "Crimson Arcanon (98 LUK) / Daimon's Wand (100 LUK)", icon: "assets/items/staff_crimson_arcanon.png", desc: "حسب مقالة 436: Crimson Arcanon (Speed 6) هي السلاح الشعبي الأول للـ Lv.100–120! لو عملتله ترصيع الكريستالات (Maker) (+5 LUK من Advanced Luck Crystal) بيفكلك قيود الدروع كمان!" },
        { slot: "Hat Lv.90+", name: "Targa / Scarlion Hat (من ماليزيا!)", icon: "assets/items/hat_targa.png", desc: "أقوى من Zakum Helm العادية — افتح كويستات Ram من Lv.85 عشان تروح Raid كل 7 أيام من Lv.90!" },
        { slot: "Armor Lv.88–100", name: "Chrysis → Gyeonrangpo (90–98) + Dark Pachone + Nelly Shoes", icon: "assets/items/overall_dark_gyeonrangpo.png", desc: "طقم Lv.98–100 الشهير: دايماً اتأكد إن `شرط LUK السلاح ≥ شرط LUK الدروع` عشان متقلعش فجأة لو بدلت حاجة!" },
        { slot: "Pendants (باتش 27 أكتوبر!)", name: "Horntail Necklace (+22 All Stats) + Mark of Naricain (+5)", icon: "assets/items/pendant_naricain.png", desc: "من 27 أكتوبر تقدر تلبس الاتنين سوا — احسب +27 LUK في حاسبة موقعنا قبل ما ترفع Base LUK!" }
      ]
    },
    questIds: ["q-malaysia-targa", "q-malaysia-95-115", "q-nanuk-gfa10", "q-tot-roadclear", "q-papulatus-fame"]
  },

  // =========================================================================
  // STAGE 6: Lv.120 - Lv.140 (4th Job: Arch Mage I/L — Regrets 3/4, Gorge 2, Neo Tokyo)
  // =========================================================================
  {
    id: "stage-6",
    levelRange: "Lv.120 – Lv.140",
    minLevel: 120,
    maxLevel: 140,
    shortTitle: "المرحلة 6: Arch Mage (120→140)",
    fullTitle: "من لفل 120 لحد لفل 140 — التحول الرابع، اختيار مسار الـ 4th Job، دخول Road of Regrets 3·4 و Deep Sea Gorge 2!",
    jobTitle: "Arch Mage (Ice/Lightning — التحول الرابع)",
    krJob: "4차 전직 아크메이지(썬·콜)",
    icon: "assets/items/staff_dragon.png",
    kpis: [
      { label: "أهم 3 أرقام (مقالة 1192)", val: "Regrets 3 Acc: 143 | Gorge 2: Big Bang 20 + 940 M.ATT" },
      { label: "أغلى الدروبات هنا", val: "Piece of Time + Red Craven + Cape LUK 60%" },
      { label: "أهم تنبيه 4th Job", val: "ابدأ من Robeira في El Nath (مش Leafre!)" }
    ],
    build: {
      statRule: "في المرحلة الرابعة عند Lv.108–120 عندك ترقيتين كبار: **Dragon Staff/Wand (Lv.108–110 — 110/113 LUK، قابل للتبادل!)** ثم سلاح الـ End-Game **Reverse Aeas Hand (Lv.120، 123 LUK، Speed 4 سريع، بس Untradeable أول ما يتصنع!)**. احسب بالظبط هتاخد كام LUK من `Maple Warrior 19 (+10% Base LUK)` + `Horntail Necklace (+22)` + `Naricain (+5)` + `Zakum/Targa` عشان متضيعش ولا نقطة INT!",
      allLukWarning: "تحذير مهم عن **Blizzard** و **Element Amplification** في 2.0 (مقالة 1192): Blizzard بتستهلك MP ضخم جداً! ارفع Blizzard فقط للفل اللي يخليك تقتل وحوش **Road of Regrets 3·4** في **1–2 ضربة** واحسب تكلفة البوشنات! ولو المانا بتتشفط جامد ومش محتاج الزيادة، **اطفِ Element Amplification (ON/OFF)**! وكمان: **Road of Regrets 3 محتاجة Magic Accuracy 143** عشان متجيبش MISS!",
      skillRoutes: [
        {
          name: "المسار A — أسرع تلفيل ممكن بالـ Blizzard (مقالة 1192)",
          desc: "لو معاك ميزانية مانا وهدفك تلفّل طيارة في Regrets 3·4 و Oblivion 1·2:",
          sequence: [
            { skill: "Blizzard", sp: "20 → 30 (ارفعه على قد 1–2 ضربة وحافظ على ربح البوشن!)" },
            { skill: "Infinity", sp: "1 → 30 (40 ثانية بدون استهلاك MP!)" },
            { skill: "Maple Warrior", sp: "19 (+10% Stats، ووفر 11 SP!)" },
            { skill: "Chain Lightning", sp: "30 (MAX)" },
            { skill: "Ice Demon 5 → Ifrit", sp: "30 (MAX)" }
          ]
        },
        {
          name: "المسار B — توازن الفارم والبوسات (مقالة 1192)",
          desc: "لو معكش ميزانية حرق بوشنات Blizzard وعايز مكسب صافي 100% ومقاومة عناصر:",
          sequence: [
            { skill: "Chain Lightning", sp: "1 → 30 (MAX — كهرباء متسلسلة مجانية تقريباً!)" },
            { skill: "Ice Demon", sp: "5–7 (شرط استدعاء Ifrit وتحويل العنصر!)" },
            { skill: "Ifrit", sp: "30 (MAX — مستدعى ناري يكسر وحوش الثلج!)" },
            { skill: "Maple Warrior", sp: "19 (+10% Stats)" },
            { skill: "Blizzard / Big Bang / Infinity", sp: "30 (MAX حسب الميزانية)" }
          ]
        },
        {
          name: "المسار C — مخصص بارتي Deep Sea Gorge 2 بالـ Big Bang (مقالة 1192)",
          desc: "لو هدفك تدخل بارتي Bonefish/Gobies في Deep Sea Gorge 2 بأقوى AOE اقتصادي:",
          sequence: [
            { skill: "Big Bang", sp: "20 (مع تجهيز 940+ M.ATT لـ 1–2 ضربة!)" },
            { skill: "Maple Warrior", sp: "19 (+10% Stats)" },
            { skill: "Chain Lightning / Ifrit / Blizzard", sp: "باقي النقط" }
          ]
        }
      ],
      skillExplanations: [
        "**ملاحظة Ifrit vs Elquines في MapleLand:** ساحر الـ Fire/Poison بياخد Elquines (ثلج)، أما ساحر الـ **Ice/Lightning بياخد Ifrit (نار)** عشان يساعدك ضد الوحوش اللي عندها Ice Resistance! والشرط بتاعه تحط 5–7 نقط في Ice Demon.",
        "**ليه Maple Warrior 19 مش 20؟** في MapleLand 2.0 لفل 19 ولفل 20 الاتنين بيدوا **+10% All Stats** بالظبط والفرق 30 ثانية مدة بس — الوقوف عند 19 بيوفر 11 SP!",
        "**مفاجأة Battle-Mage/Viper Speed في 2.0 (مقالة 436):** مهارة Wind Booster بتاعة الـ Viper/Striker بقت بتسرّع كمان إلقاء السحر (Magic Attack Speed)! فلو معاك في البارتي Viper أو Striker مع Spell Booster 20، الـ Chain Lightning و Big Bang سرعتهم بتطير!"
      ],
      patch20Alerts: [
        "نزل يوم **27 نوفمبر 2026** باتش **Neo Tokyo Part 1 (Lv.132–143+)** (Overload, Protoload, Afterload, Irubata, Maverick) — لكن مقالة 1192 بتحذر: معظم الوحوش هناك عندها Elemental Resistances و Debuffs غلسة، فمش مكان تلفيل سريع للـ Ice/Lightning، روحه بس لو داخل Boss Raids أو تجمّع Silver Coins & Materials.",
        "في MapleLand 2.0 ربح **Piece of Time** من **Temple of Time (Regrets 3·4 و Oblivion 1·2·4)** بيغطي مصاريف بوشنات Blizzard ويزود أرباحك في Lv.120+!"
      ]
    },
    maps: {
      moveRuleSummary: "🥇 خطة السولو الأفضل (من لفل 120 لـ 140): مكانك السولو الأساسي بضربة Blizzard هو **Road of Regrets 3 & 4** بشرط دقة سحر **143 فأكثر** (بتوقع Piece of Time و Red Craven). وعند لفل 135–140 ودقة **172** تفتح Oblivion. خيار بارتي Deep Sea Gorge 2 تحت لو معاك Big Bang 20 و 940 M.ATT.",
      huntingSpots: [
        {
          tier: "solo",
          soloOrder: "الخطوة رقم (1) الوحيدة — من لفل 120 إلى لفل 140 (أفضل ماب Blizzard سولو)",
          name: "من لفل 120 إلى 140+: Road of Regrets 3 & 4 (Temple of Time)",
          krName: "시간의 신전: 후회의 길 3·4 (دقة مطلوبة لـ 후3 = 143 Magic Acc!)",
          levelRec: "Lv.120 – Lv.145",
          badge: "الأفضل #1 سولو (120–140)",
          badgeType: "primary",
          render: "assets/maps/tot_regrets_3_render.png",
          minimap: "assets/maps/tot_regrets_3_minimap.png",
          mobs: "Regret Guardian (Lv.113), Chief Regret Guardian (Lv.116 — Red Craven & Piece of Time!)",
          expensiveDrops: [
            { name: "Piece of Time (시조)", krName: "시간의 조각", icon: "assets/items/item_piece_of_time.png", note: "أساس تصنيع طقم Reverse Lv.120 — أغلى فارم ثابت في 2.0!" },
            { name: "Red Craven (Lv.100 Claw)", krName: "레드 크리븐", icon: "assets/items/claw_red_craven.png", note: "سلاح Night Lord الأهم قبل Reverse — سعره ضخم!" }
          ],
          why: "حسب مقالة 1192 و 1313: Road of Regrets 3 هي الماب الذهبي للـ Ice/Lightning Solo من 120–140+! بتجيب **Blizzard 2–3 ضربات** وتوقع **Piece of Time** اللي بيتباع غالي جداً! بس لازم تتأكد إن الـ **Magic Accuracy ≥ 143** قبل ما تدخل عشان متجبش MISS!",
          moveSignal: "انتبه من الضربة السحرية للـ Guardian — حافظ على Magic Guard 20 شغال لحد ما تفتح طريق Oblivion!"
        },
        {
          tier: "party",
          name: "Lv.120–140+: Deep Sea Gorge 2",
          krName: "아쿠아로드: 깊은 바다 협곡 2 (Big Bang 20 + 940 M.ATT!)",
          levelRec: "Lv.120 – Lv.160+",
          badge: "خيار الجروب (بارتي BB20 + 940 M.ATT)",
          badgeType: "party",
          render: "assets/maps/dangerous_gorge_2_render.png",
          minimap: "assets/maps/dangerous_gorge_2_minimap.png",
          mobs: "Gobies, Goby House, Bonefish",
          why: "خيار الجروب الأعلى سرعة: لو معاك **Big Bang Lv.20 + M.ATT 940+** ولبس Speed تحت المية، تقدر تدخل بارتي Deep Sea Gorge 2 وتفرم Gobies بـ 1–2 ضربة؛ لكن السولو في Regrets 3 أحسن لأنه مفتوح من غير 940 M.ATT وبيديك Piece of Time وبيكمل كويستات ToT!",
          moveSignal: "لو معكش 940 M.ATT لسه، خليك في سولو Regrets 3·4."
        },
        {
          tier: "extra",
          name: "بديل التقدم 135–140: Road to Oblivion 1·2 & Restoring Memory (☆)",
          krName: "망각의 길 1·2 / 부활하는 기억 (☆ 30 غرفة دائمة)",
          levelRec: "Lv.120 – Lv.140",
          badge: "بداية Oblivion & Minidungeon",
          badgeType: "mini",
          render: "assets/maps/tot_oblivion_2_render.png",
          minimap: "assets/maps/tot_oblivion_1_minimap.png",
          mobs: "Oblivion Monk (121), Oblivion Priest (124 — Cape LUK 60% & Piece of Time), Skelegon/Skelos",
          expensiveDrops: [
            { name: "Piece of Time (시조)", krName: "시간의 조각", icon: "assets/items/item_piece_of_time.png", note: "دروب أساسي في كل خرائط Oblivion 1·2" },
            { name: "Cape LUK 60% & Mastery Books", krName: "망토 행운 60% · 마스터리북", icon: "assets/items/mastery_book.png", note: "من Oblivion Priest و Skelegons!" }
          ],
          why: "أول ما تخلص كويستات Regrets وتعدي للـ Oblivion، وحوش **Oblivion 1·2** عندها **ضعف ثلج (Ice Weakness)!** ولو المابات مليانة، ادخل **Restoring Memory ☆** (30 غرفة Skelegons) من غير منافسة.",
          moveSignal: "عند Lv.140+ و 172 Magic Accuracy بتنتقل لـ Oblivion 4 & Beyond Memory ☆!"
        },
        {
          tier: "extra",
          name: "إضافي (تحديث 27 نوفمبر): Neo Tokyo Part 1 (Lv.132–143+ للـ Raids)",
          krName: "네오도쿄 파트 1 (오버로드·프로토로드·애프터로드·이루바타·매버릭)",
          levelRec: "Lv.132 – Lv.143+",
          badge: "للبوسات/الريد فقط",
          badgeType: "party",
          render: "assets/maps/showa_minimap.png",
          minimap: "assets/maps/showa_minimap.png",
          mobs: "Overload, Protoload, Afterload, Irubata, Maverick",
          why: "حسب مقالة 1192: وحوشها عليها Elemental Resistance فمش للتلفيل السولو الأساسي — بس روحها مع جروب لما تحب تجمّع Silver Coins وماتريالات البوسات.",
          moveSignal: "للتلفيل الأساسي خليك في Regrets 3·4 لحد Lv.140."
        }
      ],
      minidungeons: [
        { name: "The Restoring Memory ☆", entrance: "Dragon Nest Left Behind", level: "110 / 113", rooms: "30 غرفة", verdict: "بديل ممتاز وآمن لـ 110–135 من غير حجز ماب" }
      ]
    },
    travel: {
      overview: "طريق التحول الرابع (4th Job) المصوّر: ابدأ من Robeira في El Nath ← Antelope Valley ← شجرة Gritto ← Eos 44F/Tatamo + التنقل جوه Temple of Time (Regrets 3·4) & Neo Tokyo:",
      annotatedMaps: [
        {
          title: "خريطة 1: Leafre (WorldMap050) — طريق Valley of the Antelope → شجرة Gritto (4th Job)",
          subtitle: "تحذير: لازم تكلم Robeira في El Nath الأول عند Lv.120 قبل ما تطلع الشجرة في Antelope Valley!",
          image: "assets/worldmaps/WorldMap050.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[477, 75], [369, 100], [352, 173], [364, 238], [368, 297], [357, 354], [428, 394]], color: "#10b981", dashed: false },
            { points: [[357, 354], [172, 167]], color: "#fbbf24", dashed: true }
          ],
          nodes: [
            { num: 1, x: 477, y: 75, kr: "리프레 (타타모 & 코르바)", en: "Leafre (Tatamo 10M استبدال + Corba للـ ToT!)", color: "#fbbf24", dx: -30, dy: -24 },
            { num: 2, x: 428, y: 394, kr: "산양의 골짜기 → 사제의 숲", en: "Valley Antelope (الشجرة فوق يمين) → Gritto!", color: "#10b981", dx: 55, dy: -24 },
            { num: 3, x: 172, y: 167, kr: "남겨진 용의 둥지 (부활 ☆)", en: "Restoring Memory ☆ (Skelegons 30 غرفة!)", color: "#fbbf24", dx: 65, dy: -22 }
          ]
        },
        {
          title: "خريطة 2: Temple of Time (WorldMap080) — طريقك من Memory لـ Regrets 3·4 و Oblivion 1·2",
          subtitle: "تأكد من Magic Accuracy ≥ 143 لـ Regrets 3 و استخدم البوابات السرية في الأدوار!",
          image: "assets/worldmaps/WorldMap080.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[61, 400], [149, 320], [281, 274], [346, 286], [410, 289], [468, 317], [512, 275], [459, 255], [390, 238], [263, 193], [175, 187], [164, 143], [229, 113], [315, 134]], color: "#38bdf8", dashed: false }
          ],
          nodes: [
            { num: 1, x: 61, y: 400, kr: "시간의 신전 입구", en: "Entrance (من Corba)", color: "#fbbf24", dx: 65, dy: -16 },
            { num: 2, x: 346, y: 286, kr: "추억의 길 1~5", en: "Memory Lane 1→5", color: "#a855f7", dx: 0, dy: 28 },
            { num: 3, x: 390, y: 238, kr: "후회의 길 3·4 (명중 143!)", en: "Regrets 3·4 (Blizzard + Piece of Time + Red Craven)", color: "#38bdf8", dx: 0, dy: -26 },
            { num: 4, x: 315, y: 134, kr: "망각의 길 1~2", en: "Oblivion 1–2 (ضعف ثلج!)", color: "#10b981", dx: -30, dy: -26 }
          ]
        }
      ],
      extraImages: [
        { src: "assets/blog/1375_2.png", caption: "1) الفتحة السرية أعلى شجرة Valley of the Antelope المؤدية لـ Forest of the Priest (Gritto)" },
        { src: "assets/blog/1375_3.png", caption: "2) Gritto جوه Forest of the Priest (مدرب الـ 4th Job للـ Arch Mage!)" },
        { src: "assets/blog/1377_3.png", caption: "3) Mirgel في Eos Tower 44F (شراء Secret Spell Scroll بـ 10M — مش 66F!)" },
        { src: "assets/blog/1377_4.png", caption: "4) العمدة Tatamo في Leafre (تحوّل Secret Spell Scroll إلى Heroic Pentagon & Star)" }
      ],
      routes: [
        {
          title: "خطوة بخطوة: التحول الرابع Arch Mage (Robeira → Gritto → Mirgel 44F → Tatamo → Gritto!)",
          summaryTime: "أهم تنبيه: متنساش Robeira في El Nath الأول و Tatamo قبل الرجوع لـ Gritto!",
          steps: [
            {
              fromKr: "엘나스 장로의 관저 (로베이라)", fromEn: "El Nath Chief's Residence (Robeira)",
              fromMinimap: "assets/maps/el_nath_minimap.png",
              toMinimap: "assets/maps/valley_antelope_minimap.png",
              portalHint: "خد التوصية من Robeira ← سافر Leafre ← Valley of Antelope",
              toKr: "사제의 숲 (그리토)", toEn: "Forest of the Priest (Gritto)",
              text: "1) اتأكد إن 151 SP للـ 3rd Job كلهم متوزعين (0 SP باقي) ← كلم **Robeira** في El Nath ← سافر Leafre ← ادخل Valley of the Antelope واطلع أعلى شجرة اليمين فوق ادخل **Forest of the Priest** وكلم **Gritto**!"
            },
            {
              fromKr: "에오스 탑 44층 (미르겔)", fromEn: "Eos Tower 44F (Mirgel 10M)",
              fromMinimap: "assets/maps/eos_44_minimap.png",
              toMinimap: "assets/maps/leafre_minimap.png",
              portalHint: "اشتري Secret Spell Scroll (10M) ← بدّل عند Tatamo",
              toKr: "타타모 (리프레) → 그리토", toEn: "Tatamo → ارجع لـ Gritto!",
              npcImg: "assets/npcs/tatamo.png", npcName: "Tatamo (عمدة Leafre) — استبدل عنده الأول!",
              text: "2) انزل Ludibrium Eos Tower **44F** (استعمل Activation Scroll عند 41F!) اشتري Secret Spell Scroll من Mirgel بـ **10,000,000 ميزو** (أو اقتل Manon/Griffey) ← بدّلها عند **Tatamo** في Leafre ← ارجع لـ **Gritto** ومبروك بقيت **Arch Mage**!"
            },
            {
              fromKr: "시간의 신전 / 쇼와", fromEn: "Temple of Time / Mushroom Shrine",
              fromMinimap: "assets/maps/tot_regrets_3_minimap.png",
              toMinimap: "assets/maps/showa_minimap.png",
              portalHint: "Hidden Portals (ToT) / Spinel → Zipangu (Neo Tokyo 1)",
              toKr: "후3·4 / 망1·2 / 네오도쿄", toEn: "Regrets 3·4 · Oblivion 1·2 · Neo Tokyo",
              npcImg: "assets/npcs/spinel.png", npcName: "Spinel → Zipangu لـ Neo Tokyo Part 1 (27 نوفمبر)",
              text: "في Temple of Time استعمل الـ **Hidden Portals** في نص الدور 1 و 3 لتتخطى الممرات الضخمة. ولـ **Neo Tokyo Part 1** (للبوسات والـ Silver Coins فقط): كلم Spinel روح Zipangu (Mushroom Shrine)!"
            }
          ]
        }
      ]
    },
    gear: {
      priorityTip: "عند Lv.120 أرخص وأذكى استثمار: هات **Dragon Staff/Wand (108–110)** أو **Crimson Arcanon (Lv.100)** مسكرل كويس، وافتح **Blizzard / Chain Lightning / Big Bang**! وماتصنعش **Reverse Aeas Hand** غير لما تضمن الفلوس والـ ترصيع الكريستالات (Maker) بتاعها لأنها بتقفل Untradeable أول ما تتصنع!",
      items: [
        { slot: "Staff/Wand Lv.108–110", name: "Dragon Wand (110 LUK) / Dragon Staff (113 LUK)", icon: "assets/items/staff_dragon.png", desc: "أقوى أسلحة قابلة للتداول (Tradeable) قبل Reverse Aeas Hand — بس انتبه لـ +113 LUK." },
        { slot: "Overall & Gear Lv.100–120", name: "Gyeonrangpo → Baruna/Vajra + Siar + Var Shoes", icon: "assets/items/overall_blue_baruna.png", desc: "طقم Lv.120 النهائي للمشي مع Reverse Staff." },
        { slot: "Pendants (2 Slots!)", name: "Horntail Necklace (+22) + Mark of Naricain (+5)", icon: "assets/items/pendant_horntail.png", desc: "بعد باتش 27 أكتوبر الاتنين مع بعض يدوك +27 All Stats وماتريال M.ATT عظيم!" },
        { slot: "4th Job Books", name: "Blizzard 20/30 · Chain Lightning 20/30 · Infinity · MW 20", icon: "assets/items/mastery_book.png", desc: "في 2.0 الـ Mastery Books بتتداول مرة واحدة (1-time trade) — افتح السكيل الأساسي لنوع لعبك الأول!" }
      ]
    },
    questIds: ["q-4th-job-archmage", "q-4th-mage-skills", "q-4th-skill-icedemon-ifrit", "q-4th-skill-infinity-mw-will", "q-tot-roadclear"]
  },

  // =========================================================================
  // STAGE 7: Lv.140 - Lv.200 (End-Game: Oblivion 2·4, Beyond Memory ☆, Leech Business & Reverse)
  // =========================================================================
  {
    id: "stage-7",
    levelRange: "Lv.140 – Lv.200",
    minLevel: 140,
    maxLevel: 200,
    shortTitle: "المرحلة 7: End-Game (140→200)",
    fullTitle: "من لفل 140 لحد لفل 200 — مملكة Road to Oblivion 2·4 و Beyond Memory (☆)، Blizzard Leech (تدريب بفلوس)، وسلاح Reverse!",
    jobTitle: "Arch Mage I/L (End-Game · Lv.200)",
    krJob: "망각의 길 · 기억이 닿지 않는 곳(☆) · 만렙",
    icon: "assets/items/staff_reverse_aeas.png",
    kpis: [
      { label: "شرط Oblivion 4 (مقالة 1192)", val: "172 Magic Accuracy! (+ Magic Guard)" },
      { label: "بيزنس الميزو (150+)", val: "Blizzard 30 Leech (تدريب بفلوس) في Oblivion 2·4!" },
      { label: "السلاح النهائي", val: "Reverse Aeas Hand (123 LUK, Speed 4)" }
    ],
    build: {
      statRule: "في Lv.140–200، سلاحك النهائي هو **Reverse Aeas Hand (Lv.120، 123 LUK، Speed 4 سريع!)** مع طقم Lv.120 (`Baruna / Vajra + Siar + Var Shoes`) أو طقم لفل 100. دايماً اعمل حساب إن **Horntail Necklace (+22) + Naricain (+5) + Chaos Zakum Helm (+21) + MW 19 (+10% Base LUK)** ممكن يعلى لك الـ LUK جامد — فأي AP زيادة يتحط في **INT فقط**!",
      allLukWarning: "تحذير الـ End-Game (مقالة 1192 و 1313): في **Road to Oblivion 4** ضرب الوحوش تقيل جداً واللفل بتاعها 131 وشرط الـ **Magic Accuracy = 172**! لازم Magic Guard 20 شغال طول الثانية ومعاك رصيد Potions عالي. ومن Lv.150+ تقدر تدفع تكاليف Blizzard 30 عن طريق عمل **Blizzard Leech** للاعبين في Oblivion 2·4 وكمان بتلم **Piece of Time** كل 10–15 ساعة!",
      skillRoutes: [
        {
          name: "اكتمال شجرة الـ Arch Mage (Lv.140 → Lv.200)",
          desc: "تكميل كل السكيلات الهجومية والـ Utility عشان تفرم أي خريطة في اللعبة:",
          sequence: [
            { skill: "Blizzard", sp: "30 (MAX — شاشة كاملة بثلج قاتل في Oblivion!)" },
            { skill: "Infinity", sp: "30 (MAX — 40 ثانية بدون MP لـ Blizzard!)" },
            { skill: "Chain Lightning", sp: "30 (MAX — للوحوش القليلة والـ Bosses)" },
            { skill: "Maple Warrior", sp: "19 (أو 30 لو عايز +15%، بس الـ 19 بيعمل +10% بالظبط)" },
            { skill: "Big Bang", sp: "30 (MAX — 6 وحوش بضربة سريعة جداً)" },
            { skill: "Ifrit & Ice Demon", sp: "30 (MAX — ضرر مستمر + إزالة مقاومة)" },
            { skill: "Mana Reflection & Hero's Will", sp: "حسب الحاجة في البوسات" }
          ]
        }
      ],
      skillExplanations: [
        "**Cygnus Blessing (Cygnus Blessing — مقالة 1313):** لو عندك وقت فاضي، لفّل شخصية Flame Wizard لـ Lv.120 في نفس الحساب — هتديك **+24 M.ATT و +10% HP/MP** لكل شخصيات الحساب ومنهم ساحر الثلج بتاعك!",
        "**استغلال Maker & ترصيع الكريستالات (Maker) في 2.0 (مقالة 767 و 436):** تقدر تركب على الأسلحة واللبس أحجار الـ Maker (زي Advanced Wisdom/Luck Crystal) عشان تزوّد M.ATT و LUK، بس ركّز إن الحاجة أول ما تتعمل Maker/Reverse بتتحول Untradeable!"
      ],
      patch20Alerts: [
        "أقوى مكان في Lv.140–200 هو **Road to Oblivion 2·4** والـ Minidungeon الخاص بتاعها **Beyond Memory ☆** اللي بتدخله من Oblivion 4!",
        "من Lv.143 الـ EXP للفل الواحد بيعدي 100 مليون (`101,367,883`) وعند Lv.186 بيعدي المليار (`1,005,114,529`) وعند Lv.199→200 محتاج **2,011,069,705 EXP** — شوف حاسبة الـ 1–200 في تبويب الأدوات!"
      ]
    },
    maps: {
      moveRuleSummary: "🥇 خطة السولو الأفضل للـ End-Game (من لفل 140 لـ 200): مقرك النهائي هو **Road to Oblivion 2·4** وميني دنجن **Beyond Memory ☆**! كل الوحوش هناك عليها ضعف ثلج وبتجمع Piece of Time و Mastery Books، ولو القنوات زحمة ادخل غرفتك الخاصة أو اعمل Blizzard Leech من لفل 150+!",
      huntingSpots: [
        {
          tier: "solo",
          soloOrder: "الخطوة رقم (1) الوحيدة — من لفل 140 إلى لفل 200 (المقر النهائي السولو)",
          name: "من لفل 140 إلى 200: Road to Oblivion 2·4 & Beyond Memory ☆",
          krName: "시간의 신전: 망각의 길 2·4 / 기억이 닿지 않는 곳 (☆ — 172 Magic Acc!)",
          levelRec: "Lv.140 – Lv.200",
          badge: "الأفضل #1 سولو (حتى Lv.200)",
          badgeType: "mini",
          render: "assets/maps/tot_oblivion_4_render.png",
          minimap: "assets/maps/tot_oblivion_4_minimap.png",
          mobs: "Oblivion Guardian (128), Chief Oblivion Guardian (131 — Ice Weakness!)",
          expensiveDrops: [
            { name: "Piece of Time (시조)", krName: "시간의 조각", icon: "assets/items/item_piece_of_time.png", note: "فارم ثابت كل 10–15 ساعة + بيع بسعر عالي!" },
            { name: "4th Job Mastery Books", krName: "마스터리북 20/30", icon: "assets/items/mastery_book.png", note: "ماستري بوكس الـ End-Game المطلوبة في الماركت" }
          ],
          why: "حسب مقالة 1192 و 1313: حراس الـ Oblivion كلهم عندهم **ضعف ثلج (Ice Weakness)** فـ **Blizzard** بتضرب أرقام خرافية هناك! في Oblivion 2 & 4 تعمل أسرع EXP سولو (أو تفتح Blizzard Leech Leech وتكسب ملايين + **Piece of Time**!). ولو الماب زحمة، ادخل Minidungeon **Beyond Memory (☆)** من جوه Oblivion 4 والعب لوحدك 100%!",
          moveSignal: "تأكد من Magic Accuracy ≥ 172 قبل Oblivion 4 وشغّل Magic Guard دايماً!"
        },
        {
          tier: "party",
          name: "Lv.140–200: Deep Sea Gorge 2 (Deep Sea Gorge 2 — Big Bang 20/30 + 940+ M.ATT!)",
          krName: "위험한 바다 협곡 2 (망둥이·본피쉬 1–2방컷 파티!)",
          levelRec: "Lv.140 – Lv.200",
          badge: "خيار الجروب (توفير Elixir)",
          badgeType: "party",
          render: "assets/maps/dangerous_gorge_2_render.png",
          minimap: "assets/maps/dangerous_gorge_2_minimap.png",
          mobs: "Gobies, Goby House, Bonefish",
          why: "خيار الجروب الهادي: لو عايز تلفّل في بارتي بمصاريف MP أقل بكتير من Blizzard، استعمل Big Bang 30 + M.ATT 940+ مع سرعة تحت المية في Deep Sea Gorge 2 — غير كده Oblivion 4 سولو أعلى قيمة ودروبات.",
          moveSignal: "متنساش تفضل حافظ على سرعة المشي تحت المية."
        },
        {
          tier: "extra",
          name: "إضافي Lv.140–200: Road to Oblivion 5 (Oblivion 5 — بوس Lyka!) & Restoring Memory (☆)",
          krName: "망각의 길 5 (라이카) / 부활하는 기억 (☆) / 뉴트 보호구역 (☆)",
          levelRec: "Lv.140 – Lv.200",
          badge: "بوس Lyka (Chaos 60%) + بدائل ☆",
          badgeType: "primary",
          render: "assets/maps/tot_oblivion_5_render.png",
          minimap: "assets/maps/restoring_memory_minimap.png",
          mobs: "Lyka Boss (Chaos Scroll 60%!), Skelegon, Skelos",
          expensiveDrops: [
            { name: "Chaos Scroll 60%", krName: "혼돈의 주문서 60%", icon: "assets/items/scroll_chaos.png", note: "دروب Lyka في Oblivion 5!" },
            { name: "4th Job Mastery Books", krName: "마스터리북 20/30", icon: "assets/items/mastery_book.png", note: "من Lyka و Skelegons في Restoring Memory ☆" }
          ],
          why: "تروحها لما تصيد بوس **Lyka** لفرصة Chaos Scroll 60% و Mastery Books، أو كبديل ربح في Restoring Memory ☆ (30 غرفة) و Newt Zone ☆.",
          moveSignal: "تابع مواعيد الـ Guild Bosses (Chaos Zakum, Horntail, Pink Bean) بس افتكر إن الـ I/L ملك التلفيل والفارم في Oblivion 4."
        }
      ],
      minidungeons: [
        { name: "Beyond Memory ☆", entrance: "Road to Oblivion 4", level: "128 / 131", rooms: "Instance خاص", verdict: "المقر النهائي للـ End-Game (Lv.140–200) من غير منافسة على المكان!" },
        { name: "The Restoring Memory ☆", entrance: "Dragon Nest Left Behind", level: "110 / 113", rooms: "30 غرفة", verdict: "بديل هادي وفارم GFA 10% في أي وقت" }
      ]
    },
    travel: {
      overview: "ازاي تدخل Beyond Memory (☆) من Oblivion 4، وتتأكد من أسرع مسارات Temple of Time & Deep Sea Gorge 2 للـ Lv.200:",
      annotatedMaps: [
        {
          title: "خريطة End-Game (WorldMap080) — طريقك للـ Lv.200 في Oblivion 2 · 4 · Beyond Memory ☆ · 5 (Lyka!)",
          subtitle: "شرط Oblivion 4 هو 172 Magic Accuracy! وبوابة Beyond Memory ☆ جوه Oblivion 4 تديك Instance خاص بدون زحمة!",
          image: "assets/worldmaps/WorldMap080.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[315, 134], [396, 141], [449, 167], [512, 165]], color: "#10b981", dashed: false }
          ],
          nodes: [
            { num: 1, x: 315, y: 134, kr: "망각의 길 1~2", en: "Oblivion 1–2 (ضعف ثلج + Piece of Time)", color: "#38bdf8", dx: -35, dy: -26 },
            { num: 2, x: 449, y: 167, kr: "망각의 길 4 (기억이 닿지 않는 곳 ☆)", en: "Oblivion 4 (172 Acc!) & مدخل Beyond Memory ☆", color: "#10b981", dx: 20, dy: 28 },
            { num: 3, x: 512, y: 165, kr: "망각의 길 5 (라이카 Boss)", en: "Oblivion 5 (Lyka Boss — Chaos 60%!)", color: "#fbbf24", dx: 45, dy: -22 }
          ]
        },
        {
          title: "خريطة 2: Aqua Road (WorldMap040) — بديل Big Bang 20 + 940 M.ATT في Deep Sea Gorge 2",
          subtitle: "من Aquarium يمين لتحت توصل Deep Sea Gorge 2 (بارتي Gobies & Bonefish بأقل صرف MP!)",
          image: "assets/worldmaps/WorldMap040.png",
          width: 640,
          height: 470,
          paths: [
            { points: [[319, 188], [476, 179], [516, 251], [439, 249], [437, 319]], color: "#38bdf8", dashed: false }
          ],
          nodes: [
            { num: 1, x: 319, y: 188, kr: "아쿠아리움", en: "Aquarium Town", color: "#fbbf24", dx: -20, dy: -26 },
            { num: 2, x: 437, y: 319, kr: "위험한 바다 협곡 2 (깊바협2)", en: "Deep Sea Gorge 2 (Big Bang 20 + 940 M.ATT!)", color: "#38bdf8", dx: -55, dy: 28 }
          ]
        }
      ],
      routes: [
        {
          title: "دخول Beyond Memory (☆) من Oblivion 4 + اختصار Teleport Rock & Deep Sea Gorge 2",
          summaryTime: "أنتهى مشوار الـ 999 هنا — افتح Teleport Rock و Mystic Door!",
          steps: [
            {
              fromKr: "망각의 길 1~3", fromEn: "Oblivion 1–3 (بعد الـ 999)",
              fromMinimap: "assets/maps/tot_oblivion_1_minimap.png",
              toMinimap: "assets/maps/tot_oblivion_4_minimap.png",
              portalHint: "بوابة Beyond Memory ☆ جوه Oblivion 4",
              toKr: "망각의 길 4 / 기억이 닿지 않는 곳 ☆", toEn: "Oblivion 4 & Beyond Memory ☆",
              npcImg: "assets/npcs/corba.png", npcName: "Corba / Priest Mystic Door / Teleport Rock",
              text: "بعد ما تخلص الـ 999 في Oblivion 1–3 وتجيب 172 Magic Acc، ادخل **Oblivion 4** (أو بوابة **Beyond Memory ☆** الخاصة اللي جواها) واعمل Blizzard Solo/Leech لحد Lv.200!"
            },
            {
              fromKr: "아쿠아리움", fromEn: "Aquarium Town",
              fromMinimap: "assets/maps/aquarium_minimap.png",
              toMinimap: "assets/maps/dangerous_gorge_2_minimap.png",
              portalHint: "يمين تحت East Sea ← Gorge 1 → 2 (بسرعة تحت المية)",
              toKr: "위험한 바다 협곡 2 (깊바협2)", toEn: "Deep Sea Gorge 2 (Big Bang 20)",
              text: "لـ **Deep Sea Gorge 2**: البس Speed Gear واسبح من Aquarium يمين لتحت لحد Deep Sea Gorge 2 واستمتع بالبارتي لو معاك **Big Bang 20 + 940 M.ATT**!"
            }
          ]
        }
      ]
    },
    gear: {
      priorityTip: "في الـ End-Game هدفك **Reverse Aeas Hand (Speed 4 — Fast!)** + **Chaos Zakum Helmet (+21 All Stats, +10% HP/MP)** + **Horntail Necklace (+22) + Naricain (+5)** + رفع إجمالي الـ **M.ATT فوق 940–1100+**!",
      items: [
        { slot: "End-Game Staff (Lv.120)", name: "Reverse Aeas Hand (123 LUK, Speed 4 Fast!)", icon: "assets/items/staff_reverse_aeas.png", desc: "أقوى سلاح في MapleLand 2.0 (سرعة Fast بتفرّق جامد في Big Bang و Chain Lightning!). تحذير: Untradeable بمجرد التصنيع!" },
        { slot: "End-Game Hat", name: "Chaos Zakum Helmet (+21 All Stats, +10% HP/MP)", icon: "assets/items/hat_zakum.png", desc: "أقوى خوذة للـ HP و M.ATT و LUK في End-Game 2026!" },
        { slot: "End-Game Armor (Lv.120)", name: "Baruna/Vajra + Siar Gloves + Var Shoes", icon: "assets/items/overall_blue_baruna.png", desc: "طقم Lv.120 مع Maker ترصيع الكريستالات (Maker) و Pink Cape +INT/M.ATT." },
        { slot: "Pendants (Dual Slot)", name: "Horntail Necklace + Mark of Naricain", icon: "assets/items/pendant_horntail.png", desc: "الاتنين مع بعض بيغطوا 27 LUK تلقائياً ويزودوا الـ M.ATT والـ HP!" },
        { slot: "Account Buff", name: "Empress's Blessing Lv.24 (شخصية Cygnus Lv.120)", icon: "assets/items/shield_esther.png", desc: "ارفع Flame Wizard لـ Lv.120 في نفس الحساب تاخد +24 M.ATT و +10% HP/MP مجانية!" }
      ]
    },
    questIds: ["q-tot-roadclear", "q-4th-mage-skills", "q-4th-skill-icedemon-ifrit", "q-4th-skill-infinity-mw-will", "q-cygnus-blessing"]
  }
];
