window.IL_TRAVEL_ATLAS = [
  {
    id: "tr-world-overview",
    region: "1. النظرة الشاملة: خريطة عالم MapleLand 2.0 (سفينة Ellinia ↔ Orbis والتفرعات كلها)",
    krRegion: "메이플 월드 전체 지도 · 대륙 간 이동 루트",
    annotatedMaps: [
      {
        title: "خريطة العالم الرئيسية (WorldMap) — مسار ساحر الثلج والبرق من Lv.0 لـ Lv.200",
        subtitle: "من جزيرة البداية لـ Ellinia (التحول 1 & 2) ← محطة Orbis المركزية لكل القارات ← Leafre & Temple of Time",
        image: "assets/worldmaps/WorldMap.png",
        width: 640,
        height: 470,
        paths: [
          { points: [[142, 66], [90, 168], [116, 142], [405, 207], [269, 242]], color: "#38bdf8", dashed: false },
          { points: [[405, 207], [315, 410], [417, 346]], color: "#fbbf24", dashed: true },
          { points: [[405, 207], [208, 404], [52, 356]], color: "#10b981", dashed: false }
        ],
        nodes: [
          { num: 1, x: 142, y: 66, kr: "메이플 아일랜드", en: "Maple Island (Lv.0–8 بس للساحر!)", color: "#fbbf24", dx: 25, dy: -22 },
          { num: 2, x: 116, y: 142, kr: "엘리니아", en: "Ellinia (التحول 1 & 2 + Elmos + سفينة Orbis!)", color: "#38bdf8", dx: 55, dy: 24 },
          { num: 3, x: 47, y: 136, kr: "커닝시티", en: "Kerning (قطار NLC + مترو)", color: "#a855f7", dx: -20, dy: -22 },
          { num: 4, x: 405, y: 207, kr: "오르비스 / 엘나스", en: "Orbis (المركز) & El Nath (3rd Job!)", color: "#fbbf24", dx: 15, dy: -28 },
          { num: 5, x: 269, y: 242, kr: "루디브리엄", en: "Ludibrium (Eos 44F Mirgel & Elin PQ)", color: "#a855f7", dx: -40, dy: -26 },
          { num: 6, x: 315, y: 410, kr: "아리안트 / 마가티아", en: "Magatia (Lab 103, B-1, C-2, 201, 202)", color: "#38bdf8", dx: 25, dy: 26 },
          { num: 7, x: 208, y: 404, kr: "리프레", en: "Leafre (Sky Nest 2 + 4th Job + Antelope)", color: "#10b981", dx: 0, dy: 28 },
          { num: 8, x: 52, y: 356, kr: "시간의 신전", en: "Temple of Time (Regrets 3·4 & Oblivion 1–5)", color: "#10b981", dx: 65, dy: -22 }
        ]
      }
    ],
    extraImages: [
      { src: "assets/blog/1610_3.png", caption: "شكل البوابة المضيئة الزرقاء وبوابات الـ Minidungeon ☆ — اقف في نصها واضغط سهم لفوق (↑)" }
    ],
    routes: [
      {
        title: "إزاي العالم متوصل ببعضه بالظبط (من غير ما تتوه بين القارات)",
        summaryTime: "أهم 3 مراكز نقل: Ellinia ↔ Orbis ↔ Spinel",
        steps: [
          {
            fromKr: "메이플 아일랜드", fromEn: "Maple Island (0→8)",
            fromMinimap: "assets/maps/maple_amherst_minimap.png",
            toMinimap: "assets/maps/maple_southperry_minimap.png",
            portalHint: "دايماً يمين ← سفينة Southperry",
            toKr: "리스항구 → 엘리니아", toEn: "Lith Harbor → Ellinia",
            npcImg: "assets/npcs/shanks.png", npcName: "Shanks (ميناء Southperry)",
            text: "على عكس باقي الوظائف، الساحر بيمشي عند **Lv.8 + INT 20** بالظبط! اركب السفينة من Southperry لـ Lith Harbor ← اركب التاكسي العادي لـ **Ellinia**."
          },
          {
            fromKr: "엘리니아 정거장", fromEn: "Ellinia Station",
            fromMinimap: "assets/maps/ellinia_station_minimap.png",
            toMinimap: "assets/maps/orbis_station_minimap.png",
            portalHint: "سفينة Orbis (المحور المركزي!)",
            toKr: "오르비스 정거장", toEn: "Orbis Hub",
            npcImg: "assets/mobs/crimson_balrog.png", npcName: "استخبى جوه الكابينة لو تحت Lv.70!",
            text: "أعلى يمين Ellinia تركب السفينة لـ Orbis. لو لفلك أقل من 70 ادخل باب الكابينة (Cabin) أول ما السفينة تطلع عشان الـ Crimson Balrog ميقتلكش في السكة!"
          },
          {
            fromKr: "أي مدينة", fromEn: "Spinel السفر السريع",
            fromMinimap: "assets/maps/henesys_minimap.png",
            toMinimap: "assets/maps/malaysia_trend_minimap.png",
            portalHint: "3,000 ميزو فقط",
            toKr: "말레이시아 / 태국 / 일본", toEn: "Malaysia / Thailand / Zipangu",
            npcImg: "assets/npcs/spinel.png", npcName: "Spinel",
            text: "ماليزيا (85–120) وتايلاند (+3 Fame) واليابان (Showa + Neo Tokyo) بتروحلهم من أي مدينة بكلام **Spinel** بـ 3,000 ميزو رايح جاي."
          }
        ]
      }
    ]
  },
  {
    id: "tr-victoria-mage",
    region: "2. قارة Victoria Island (طريق السحرة: Ellinia · Elmos · التحول 2 · الشر 2 · Ant Tunnel Park)",
    krRegion: "엘리니아 (하인즈 · 엘모스 · 솟아오른나무 1 · 사악한 기운의 숲 2) · 개미굴 광장",
    annotatedMaps: [
      {
        title: "خريطة Victoria Island الكاملة — كل تحركات الساحر من Lv.8 لحد التحول التالت",
        subtitle: "كل المدن متصلة بالتكاسي العادية والأسود (VIP Cab 10k)، و Ellinia هي بيت السحرة الرئيسي",
        image: "assets/worldmaps/WorldMap010.png",
        width: 640,
        height: 470,
        paths: [
          { points: [[101, 375], [292, 377], [444, 255], [506, 224]], color: "#38bdf8", dashed: false },
          { points: [[444, 255], [472, 168], [462, 118]], color: "#fbbf24", dashed: false },
          { points: [[444, 255], [273, 261]], color: "#10b981", dashed: true },
          { points: [[96, 184], [119, 221]], color: "#a855f7", dashed: true }
        ],
        nodes: [
          { num: 1, x: 101, y: 375, kr: "리스항구", en: "Lith Harbor (Jane GFA & VIP Cab)", color: "#fbbf24", dx: 45, dy: 24 },
          { num: 2, x: 292, y: 377, kr: "헤네시스", en: "Henesys (HHG1 شمال / Pig Farm ☆ شرق)", color: "#38bdf8", dx: 0, dy: 28 },
          { num: 3, x: 444, y: 255, kr: "엘리니아", en: "Ellinia (Grendel أعلى الشجرة + Evil Energy شرق!)", color: "#38bdf8", dx: -35, dy: -24 },
          { num: 4, x: 472, y: 168, kr: "솟아오른나무 1 → 3", en: "شمال Ellinia (التحول 2 في 1 + Elmos في 3!)", color: "#fbbf24", dx: 70, dy: -16 },
          { num: 5, x: 273, y: 261, kr: "개미굴 2 / 광장", en: "Ant Tunnel 2 ☆ & VIP Cab (10k)", color: "#10b981", dx: 10, dy: -26 },
          { num: 6, x: 96, y: 184, kr: "커닝시티", en: "Kerning (قطار NLC + Icarus + Caution Falling)", color: "#a855f7", dx: -10, dy: -28 }
        ]
      },
      {
        title: "خريطة كهف Sleepywood & Ant Tunnel (المشي 9 خرائط vs التاكسي الأسود 10k)",
        subtitle: "Ant Tunnel 2 فيها Mushroom Growing Cave ☆ (أفضل سولو 20–30!) و VIP Cab بينزلك في Ant Tunnel Park",
        image: "assets/worldmaps/WorldMap012.png",
        width: 640,
        height: 470,
        paths: [
          { points: [[216, 141], [214, 243], [234, 255], [245, 271], [236, 288], [261, 339], [277, 356], [302, 363]], color: "#fbbf24", dashed: false }
        ],
        nodes: [
          { num: 1, x: 216, y: 141, kr: "슬리피우드", en: "Sleepywood (مركز التسليم عند The Rememberer)", color: "#fbbf24", dx: 55, dy: -16 },
          { num: 2, x: 234, y: 255, kr: "개미굴 2 (버섯 ☆)", en: "Ant Tunnel 2 (Mushroom Cave ☆ Lv.20–30)", color: "#38bdf8", dx: 85, dy: -14 },
          { num: 3, x: 302, y: 363, kr: "개미굴 광장 → 이블아이", en: "Ant Tunnel Park (VIP Cab 10k ← تحت لـ Evil Eye Cave 1!)", color: "#10b981", dx: 55, dy: 26 }
        ]
      }
    ],
    extraImages: [
      { src: "assets/blog/1014_1.png", caption: "فتحة الشجرة في Forest Up North 1 (شمال Ellinia) المؤدية لـ مدرب التحول التاني" },
      { src: "assets/blog/868_2.png", caption: "أعلى Forest Up North 3 — فتحة الشجرة عند Elmos (Wand/Earring INT 100%)" },
      { src: "assets/blog/552_1.png", caption: "مسار الخروج من شرق Ellinia لـ Evil Energy Forest 1 & 2" },
      { src: "assets/blog/552_2.png", caption: "مكان Dimension Door للتحول التالت جوه Evil Energy Forest 2" }
    ],
    routes: [
      {
        title: "طريق تاجر السحرة السري Elmos + طريق التحول التاني (Forest Up North)",
        summaryTime: "مخرج شمال Ellinia ← شجرة عمودية 1 لـ 3",
        steps: [
          {
            fromKr: "엘리니아", fromEn: "Ellinia (البوابة الشمال)",
            fromMinimap: "assets/maps/ellinia_minimap.png",
            toMinimap: "assets/maps/slime_tree_minimap.png",
            portalHint: "اطلع أقصى الشمال في Ellinia",
            toKr: "솟아오른나무 1 → 3", toEn: "The Tree That Grew 1 → 3",
            text: "اخرج من بوابة شمال Ellinia تدخل Tree Dungeon ← ادخل Forest Up North 1 (شمال Ellinia) (التحول التاني في فتحة الدور التاني!) ← كمل لفوق لـ 2 ← 3 وادخل الفتحة العلوية خالص بالضغط على (↑) تلاقي **Elmos** (Wand M.ATT 100% بـ 70k و Earring INT 100% بـ 35k!)."
          },
          {
            fromKr: "엘리니아 / 리스항구", fromEn: "Ellinia أو Lith Harbor",
            fromMinimap: "assets/maps/sleepywood_minimap.png",
            toMinimap: "assets/maps/ant_park_minimap.png",
            portalHint: "VIP Cab الأسود بـ 10,000 ميزو",
            toKr: "개미굴 광장 → 이블아이 굴 2", toEn: "Ant Tunnel Park → Evil Eye Cave 2",
            npcImg: "assets/npcs/vip_cab.png", npcName: "VIP Cab (10k ميزو)",
            text: "لو رايح مهمة **Evil Eye 99** (عشان 100 Mana Elixir) اركب الـ VIP Cab من Ellinia ينزلك في Ant Tunnel Park ← انزل البوابة تحت (الساعة 7) تدخل Evil Eye Cave 1 (خد مهمة `!` 99 من اللوحة) ← ادخل Cave 2 للـ 41 رسبون!"
          }
        ]
      }
    ]
  },
  {
    id: "tr-orbis-elnath",
    region: "3. قارة Ossyria (Orbis Red Light 2 / Cloud Park 4 & El Nath Bullet Taxi → Holy Ground)",
    krRegion: "오르비스 (붉정2 · 904 · 14층 바른) · 엘나스 (로베이라 · 알케스터 · 45k 총알택시 · 성스러운 돌)",
    annotatedMaps: [
      {
        title: "خريطة 1: Orbis والسحاب (904 و Red Light 2) والنزول عبر Orbis Tower لـ El Nath",
        subtitle: "كل تحركات Lv.45–75 في Ossyria — من محطة Orbis تنزل للبرج أو تدخل حدائق السحاب",
        image: "assets/worldmaps/WorldMap020.png",
        width: 640,
        height: 470,
        paths: [
          { points: [[172, 58], [127, 94], [133, 161], [133, 235], [133, 296], [132, 361], [163, 334], [230, 355]], color: "#fbbf24", dashed: false },
          { points: [[230, 355], [506, 347], [565, 330]], color: "#10b981", dashed: true },
          { points: [[127, 94], [237, 97], [378, 227], [529, 201]], color: "#38bdf8", dashed: true }
        ],
        nodes: [
          { num: 1, x: 172, y: 58, kr: "오르비스 정거장", en: "Orbis Station (سفن Ludi, Ariant, Leafre, Mu Lung)", color: "#fbbf24", dx: 55, dy: -16 },
          { num: 2, x: 127, y: 94, kr: "오르비스 (붉정2 / 정원)", en: "Orbis → Red Light Garden 2 (مكسب 50–70!)", color: "#fbbf24", dx: -40, dy: 18 },
          { num: 3, x: 529, y: 201, kr: "구름공원 4 (904)", en: "Cloud Park 4 (Yellow Umbrella! تحذير من 6)", color: "#38bdf8", dx: -40, dy: -24 },
          { num: 4, x: 133, y: 235, kr: "오르비스 탑 14층 (바른)", en: "Orbis Tower 14F (تاجر 100% Barun)", color: "#a855f7", dx: 65, dy: -10 },
          { num: 5, x: 230, y: 355, kr: "엘나스", en: "El Nath (Robeira + Alcaster + تاكسي 45k!)", color: "#10b981", dx: 0, dy: -26 },
          { num: 6, x: 506, y: 347, kr: "얼음골짜기 2 (제프)", en: "Ice Valley 2 (موقف التاكسي + Jeff!)", color: "#10b981", dx: -30, dy: 28 }
        ]
      },
      {
        title: "خريطة 2: الجرف الجليدي — Sharp Cliff 2 و باب Holy Ground at the Snowfield (امتحان الـ 3rd Job!)",
        subtitle: "اتأكد معاك Eisen Speed (ممنوع الزحلقة!) و 2 Refined Dark Crystals قبل ما تدخل عند Jeff",
        image: "assets/worldmaps/WorldMap021.png",
        width: 640,
        height: 470,
        paths: [
          { points: [[99, 111], [124, 132]], color: "#10b981", dashed: false },
          { points: [[150, 378], [199, 400], [240, 431], [300, 416]], color: "#a855f7", dashed: true }
        ],
        nodes: [
          { num: 1, x: 99, y: 111, kr: "날카로운 절벽 1", en: "Sharp Cliff 1 (بعد عبور Jeff)", color: "#38bdf8", dx: 95, dy: -16 },
          { num: 2, x: 124, y: 132, kr: "날카로운 절벽 2 (설원의 성지)", en: "Sharp Cliff 2 → الباب الخشبي فوق يمين (Holy Stone!)", color: "#10b981", dx: 125, dy: 24 },
          { num: 3, x: 199, y: 400, kr: "죽은 나무의 숲 2·4", en: "Dead Trees 2–4 (لو داخل Alcaster / Zombies)", color: "#a855f7", dx: 70, dy: -20 }
        ]
      }
    ],
    extraImages: [
      { src: "assets/blog/848_1.jpg", caption: "باب الخشب السري في Sharp Cliff 2 فوق يمين المؤدي لـ Holy Ground (امتحان التحول التالت)" },
      { src: "assets/blog/868_3.png", caption: "مكان Barun في Orbis Tower 14F" }
    ],
    routes: [
      {
        title: "طريق التحول التالت لـ Ice/Lightning + طريق Red Light Garden 2",
        summaryTime: "Bullet Taxi 45k + Jeff + Eisen",
        steps: [
          {
            fromKr: "오르비스 (마을)", fromEn: "Orbis Town",
            fromMinimap: "assets/maps/orbis_minimap.png",
            toMinimap: "assets/maps/red_light_2_minimap.png",
            portalHint: "Three-Color Garden ← البوابة الحمراء يمين",
            toKr: "붉은 빛의 정원 2 (붉정2)", toEn: "Red Light Garden 2 (50–70 مكسب!)",
            text: "من Orbis ادخل Cloud Park 1 ← امشي فوق لبوابة Walkway/Three-Color Garden ← ادخل البوابة الحمراء توصل Red Light Garden 1 ← 2 (مكسب مانا 100% للـ Ice/Lightning!)."
          },
          {
            fromKr: "엘나스", fromEn: "El Nath (يمين المدينة)",
            fromMinimap: "assets/maps/el_nath_minimap.png",
            toMinimap: "assets/maps/ice_valley_2_minimap.png",
            portalHint: "Bullet Taxi 45,000 ميزو",
            toKr: "얼음골짜기 2 (제프)", toEn: "Ice Valley 2",
            npcImg: "assets/npcs/danger_taxi.png", npcName: "Bullet Taxi (45k ميزو)",
            text: "اركب Bullet Taxi أقصى يمين El Nath ينزلك في Ice Valley 2. اطلع الحبل فوق شمال كلم **Jeff** يعدّيك لـ Sharp Cliff 1!"
          },
          {
            fromKr: "날카로운 절벽 1 → 2", fromEn: "Sharp Cliff 1 → 2",
            fromMinimap: "assets/maps/sharp_cliff_1_minimap.png",
            toMinimap: "assets/maps/sharp_cliff_2_minimap.png",
            portalHint: "أقصى اليمين فوق خالص ← باب خشب (↑)",
            toKr: "설원의 성지 (성스러운 돌)", toEn: "Holy Ground (5 أسئلة)",
            npcImg: "assets/npcs/jeff.png", npcName: "Jeff + البس Eisen عشان التلج!",
            text: "امشي يمين لحد Sharp Cliff 2، وفوق أقصى اليمين خالص اضغط (↑) على الباب الخشبي تدخل Holy Ground ← انزل للقاع عند Holy Stone وحل 5 أسئلة باستعمال أداتنا!"
          }
        ]
      }
    ]
  },
  {
    id: "tr-ludi-omega",
    region: "4. قارة Ludus Lake (Eos Tower 100F·94F·44F Mirgel & Helios Tower → Elin Forest PQ)",
    krRegion: "루디브리엄 · 에오스탑 (100층 · 94층 · 44층 미르겔) · 지구방위본부 · 엘린숲 파퀘",
    annotatedMaps: [
      {
        title: "خريطة 1: Ludibrium و Eos Tower (مقر Marcel و Doll's House و Mirgel 44F الأرخص!)",
        subtitle: "كل برجي الساعة: البرج الشمال Eos (100F → 44F Mirgel → 1F Omega) و البرج اليمين Helios (Elin Forest PQ!)",
        image: "assets/worldmaps/WorldMap030.png",
        width: 640,
        height: 470,
        paths: [
          { points: [[340, 120], [185, 130], [160, 200], [160, 275], [160, 355]], color: "#fbbf24", dashed: false },
          { points: [[340, 120], [495, 135], [495, 250]], color: "#38bdf8", dashed: true }
        ],
        nodes: [
          { num: 1, x: 340, y: 120, kr: "루디브리엄", en: "Ludibrium (سفينة Orbis)", color: "#fbbf24", dx: 0, dy: -26 },
          { num: 2, x: 185, y: 130, kr: "에오스 탑 100층/94층", en: "Eos 100F & 94F (Doll's House + فارم 30–40)", color: "#38bdf8", dx: -40, dy: -24 },
          { num: 3, x: 160, y: 275, kr: "에오스 탑 44층 (미르겔!)", en: "Eos 44F Mirgel (34k + Secret Scroll 10M!)", color: "#fbbf24", dx: 85, dy: 0 },
          { num: 4, x: 160, y: 355, kr: "지구방위본부", en: "Omega Sector (Dr. Kim +7 Fame)", color: "#a855f7", dx: 70, dy: 16 },
          { num: 5, x: 495, y: 250, kr: "헬리오스 탑 → 엘린숲", en: "Helios Tower → Elin Forest PQ (45–70!)", color: "#10b981", dx: -45, dy: 24 }
        ]
      }
    ],
    extraImages: [
      { src: "assets/blog/868_4.png", caption: "Mirgel في Eos Tower 44F — أرخص تاجر 100% + Secret Spell Scroll (انتبه 44F مش 66F!)" },
      { src: "assets/blog/957_5.png", caption: "أكرة الباب في مهمة Doll's House 60% Weapon Scroll" }
    ],
    routes: [
      {
        title: "طريق Eos Tower 44F (Mirgel الأرخص) و Helios Tower (Poisonous Mist PQ)",
        summaryTime: "Eos Activation Scrolls بتختصر 80% من البرج",
        steps: [
          {
            fromKr: "루디브리엄", fromEn: "Ludibrium (شمال المدينة)",
            fromMinimap: "assets/maps/ludibrium_minimap.png",
            toMinimap: "assets/maps/eos_44_minimap.png",
            portalHint: "انزل من 100F + استعمل Scroll عند 71F & 41F!",
            toKr: "에오스 탑 44층 (미르겔)", toEn: "Eos Tower 44F (Mirgel)",
            text: "ادخل Eos 100F شمال المدينة ← انزل بـ Activation Scrolls عند الحجر في **71F** ثم **41F** واطلع 3 أدوار تلاقي **Mirgel في 44F**! بيبيع 100% Scrolls بخصم 1,000 ميزو + Secret Spell Scroll (10M)."
          },
          {
            fromKr: "루디브리엄", fromEn: "Ludibrium (يمين المدينة)",
            fromMinimap: "assets/maps/ludibrium_minimap.png",
            toMinimap: "assets/maps/forest_golem_minimap.png",
            portalHint: "Helios Tower ← بوابة الزمن لـ Elin Forest",
            toKr: "엘린숲 (독안개의 숲 파퀘)", toEn: "Poisonous Mist PQ (45–70)",
            text: "عشان تدخل أفضل PQ دائم للـ 45–70 (`70k EXP + Altaire`)، ادخل برج **Helios Tower** أقصى يمين Ludibrium وانزل للمكتبة الزمنية لـ Altaire Camp!"
          }
        ]
      }
    ]
  },
  {
    id: "tr-nihal-aqua-herb",
    region: "5. صحراء Ariant/Magatia (103, B-1, C-2, 201, 202) + قاع البحر (Deep Sea Gorge 2 &)",
    krRegion: "마가티아 (103호 · B-1 · C-2 · 201 · 202 · 로미오) · 아쿠아리움 (스퀴드 · 깊바협2) · 백초마을 (빨코2·3)",
    annotatedMaps: [
      {
        title: "خريطة 1: Nihal Desert كاملة (WorldMap070) — من Ariant بالـ Camel Cab لـ معامل Magatia كلها",
        subtitle: "مبنى Alcadno عاليمين (B-1 & C-2) ومبنى Zenumist عالشمال (103 & 201 & 202) وبينهم Romeo PQ!",
        image: "assets/worldmaps/WorldMap070.png",
        width: 640,
        height: 470,
        paths: [
          { points: [[162, 275], [99, 193], [134, 160], [189, 165], [245, 168], [284, 139], [322, 106], [368, 97], [424, 92], [511, 94]], color: "#fbbf24", dashed: false },
          { points: [[511, 94], [481, 280], [530, 280]], color: "#10b981", dashed: false },
          { points: [[511, 94], [438, 345], [390, 384], [438, 424]], color: "#38bdf8", dashed: false }
        ],
        nodes: [
          { num: 1, x: 162, y: 275, kr: "아리안트", en: "Ariant (سفينة Orbis أو Camel Cab)", color: "#fbbf24", dx: 0, dy: 28 },
          { num: 2, x: 368, y: 97, kr: "사헬지대 2", en: "Sahel 2 ☆ (Lv.21–30)", color: "#fbbf24", dx: -25, dy: -26 },
          { num: 3, x: 511, y: 94, kr: "마가티아", en: "Magatia Town (وصلت بالـ Camel Cab!)", color: "#10b981", dx: 10, dy: -26 },
          { num: 4, x: 530, y: 280, kr: "알카드노 B-1 / C-2", en: "Alcadno (يمين المدينة: B-1 38–45 & C-2 53–70!)", color: "#10b981", dx: 10, dy: -22 },
          { num: 5, x: 390, y: 384, kr: "제뉴미스트 103 · 201 · 202", en: "Zenumist (شمال المدينة: 103 لـ 30–42 & 201/202 لـ 55–75!)", color: "#38bdf8", dx: -45, dy: 24 }
        ]
      },
      {
        title: "خريطة 2: Aqua Road (WorldMap040) — طريق Squids & Deep Sea Gorge 2",
        subtitle: "من Orbis Tower B2 تنزل للميه لحد Aquarium ومن البوابة اللي تحت يمين لـ Gorge 1 ← 2!",
        image: "assets/worldmaps/WorldMap040.png",
        width: 640,
        height: 470,
        paths: [
          { points: [[319, 188], [476, 179], [516, 251], [439, 249], [437, 319]], color: "#38bdf8", dashed: false }
        ],
        nodes: [
          { num: 1, x: 319, y: 188, kr: "아쿠아리움", en: "Aquarium (Dolphin لـ Herb Town بـ 10k!)", color: "#fbbf24", dx: 0, dy: -26 },
          { num: 2, x: 439, y: 249, kr: "위험한 바다 협곡 1", en: "Dangerous Sea Gorge 1", color: "#a855f7", dx: -65, dy: -16 },
          { num: 3, x: 437, y: 319, kr: "위험한 바다 협곡 2 (깊바협2)", en: "Deep Sea Gorge 2 (Squids 100+ & BB 20 120+!)", color: "#10b981", dx: -55, dy: 28 }
        ]
      },
      {
        title: "خريطة 3: Mu Lung & Herb Town (WorldMap060) — طريق Red-Nose 2·3 & Treasure Island ☆",
        subtitle: "توصل Herb Town بالدولفين (10k) أو من Mu Lung، وتمشي يسار على طول لـ Red-Nose 2 و 3",
        image: "assets/worldmaps/WorldMap060.png",
        width: 640,
        height: 470,
        paths: [
          { points: [[458, 134], [498, 360], [339, 371], [238, 351], [173, 414], [143, 406], [118, 390]], color: "#10b981", dashed: false }
        ],
        nodes: [
          { num: 1, x: 458, y: 134, kr: "무릉", en: "Mu Lung (بالون من Orbis + كويستات +32 Fame)", color: "#fbbf24", dx: 0, dy: -26 },
          { num: 2, x: 498, y: 360, kr: "백초마을", en: "Herb Town (تبدأ من هنا ويمين لـ Red-Nose!)", color: "#38bdf8", dx: 20, dy: 28 },
          { num: 3, x: 143, y: 406, kr: "빨간코 해적단 소굴 2", en: "Red-Nose 2 (M.ATT 650+ & Treasure ☆)", color: "#10b981", dx: 60, dy: -26 },
          { num: 4, x: 118, y: 390, kr: "빨간코 해적단 소굴 3", en: "Red-Nose 3 (12 Captain Chaos!)", color: "#10b981", dx: -10, dy: -26 }
        ]
      }
    ],
    extraImages: [],
    routes: [
      {
        title: "الطريق بالتفصيل: معامل Magatia + Red-Nose 2·3 + Deep Sea Gorge 2",
        summaryTime: "Camel Cab للجمل و Dolphin للقاع في ثواني",
        steps: [
          {
            fromKr: "아리안트 / 사헬", fromEn: "Ariant / Sahel",
            fromMinimap: "assets/maps/sahel_1_minimap.png",
            toMinimap: "assets/maps/magatia_town_minimap.png",
            portalHint: "كلّم Camel Cab (تاكسي الجمل)",
            toKr: "마가티아 (103 · B-1 · C-2 · 201 · 202)", toEn: "Magatia Town & Labs",
            npcImg: "assets/npcs/camel_cab.png", npcName: "Camel Cab (الجمل في الصحراء)",
            text: "أول ما تدخل Magatia: المبنى الشمال (**Zenumist**) فيه **103** (30–42) و **201 / 202** (53–73). والمبنى اليمين (**Alcadno**) فيه **B-1 / B-3** (38–45) و **C-2** (53–70)! وفي النص الممر السري لـ **Romeo PQ**."
          },
          {
            fromKr: "아쿠아리움", fromEn: "Aquarium Town",
            fromMinimap: "assets/maps/aquarium_minimap.png",
            toMinimap: "assets/maps/red_nose_2_minimap.png",
            portalHint: "Dolphin (10,000 ميزو) ← يمين 3 خرائط",
            toKr: "빨코 2·3 / 깊바협 2", toEn: "Red-Nose 2·3 & Deep Sea Gorge 2",
            text: "لـ **Red-Nose 2·3**: ادفع 10k للدولفين ينزلك Herb Town ← امشي لحد Red-Nose 2 & 3! ولـ **Deep Sea Gorge 2**: من Aquarium اطلع يمين تحت ← East Sea ← Gorge 1 ← **Gorge 2** (Squids عند 100+ و Gobies بـ BB20 عند 120+)."
          }
        ]
      }
    ]
  },
  {
    id: "tr-leafre-tot",
    region: "6. قارة Leafre (Sky Nest 2, Antelope, Crossroad, 4th Job) + Temple of Time (حتى Lv.200!)",
    krRegion: "리프레 (하둥2 · 산양의 골짜기 · 숲갈 · 사제의 숲) · 시간의 신전 (후3·4 / 망1·2·4·5)",
    annotatedMaps: [
      {
        title: "خريطة 1: Minar Forest / Leafre (WorldMap050) — Sky Nest 2, 4th Job Gritto, Crossroad, Kentaurus",
        subtitle: "كل مناطق Lv.73–120 والتحول الرابع على خريطة واحدة: فوق لـ Sky Nest 2، وتحت يمين للـ Antelope و 4th Job!",
        image: "assets/worldmaps/WorldMap050.png",
        width: 640,
        height: 470,
        paths: [
          { points: [[477, 75], [369, 100], [352, 173], [454, 155]], color: "#a855f7", dashed: false },
          { points: [[352, 173], [364, 238], [368, 297], [357, 354], [428, 394]], color: "#10b981", dashed: false },
          { points: [[357, 354], [312, 377], [203, 396], [146, 384], [57, 373], [65, 280], [137, 284], [92, 194], [172, 167]], color: "#fbbf24", dashed: true }
        ],
        nodes: [
          { num: 1, x: 477, y: 75, kr: "리프레 (하둥2 방향)", en: "Leafre (Tatamo + Corba + طريق Sky Nest 2 يمين فوق!)", color: "#fbbf24", dx: -30, dy: -24 },
          { num: 2, x: 454, y: 155, kr: "불과 물의 전장 (원탁 ☆)", en: "Fire & Water → Round Table ☆ (Red Kentaurus)", color: "#a855f7", dx: 40, dy: -20 },
          { num: 3, x: 357, y: 354, kr: "숲의 갈림길 (숲갈)", en: "Forest: Crossroad (بارتي 2.45M/hr!)", color: "#10b981", dx: -25, dy: 26 },
          { num: 4, x: 428, y: 394, kr: "산양의 골짜기 → 사제의 숲", en: "Valley Antelope (Ilbi!) → شجرة Gritto 4th Job!", color: "#10b981", dx: 55, dy: -24 },
          { num: 5, x: 172, y: 167, kr: "남겨진 용의 둥지 (부활 ☆)", en: "Left Behind → Restoring Memory ☆ (110–140!)", color: "#fbbf24", dx: 65, dy: -22 }
        ]
      },
      {
        title: "خريطة 2: Temple of Time الرسمية (WorldMap080) — Memory Lane → Regrets 3·4 → Oblivion 4 (☆)",
        subtitle: "ابدأ الـ 999 عند Lv.90 مع Corba! دقة Regrets 3 = 143 ودقة Oblivion 4 = 172!",
        image: "assets/worldmaps/WorldMap080.png",
        width: 640,
        height: 470,
        paths: [
          { points: [[61, 400], [149, 320], [281, 274], [346, 286], [410, 289], [468, 317], [512, 275], [459, 255], [390, 238], [263, 193], [175, 187], [164, 143], [229, 113], [315, 134], [396, 141], [449, 167]], color: "#38bdf8", dashed: false }
        ],
        nodes: [
          { num: 1, x: 61, y: 400, kr: "시간의 신전 입구", en: "Entrance (من Corba في Leafre)", color: "#fbbf24", dx: 65, dy: -16 },
          { num: 2, x: 149, y: 320, kr: "세 개의 문", en: "Three Doors", color: "#38bdf8", dx: -35, dy: -26 },
          { num: 3, x: 346, y: 286, kr: "추억의 길 1~5", en: "Memory Lane 1→5 (كويستات 999 الأولى)", color: "#a855f7", dx: 0, dy: 28 },
          { num: 4, x: 390, y: 238, kr: "후회의 길 3·4", en: "Regrets 3·4 (143 Acc! Blizzard 120–140)", color: "#38bdf8", dx: 0, dy: -26 },
          { num: 5, x: 315, y: 134, kr: "망각의 길 1~2", en: "Oblivion 1–2 (ضعف ثلج!)", color: "#10b981", dx: -30, dy: -26 },
          { num: 6, x: 449, y: 167, kr: "망각의 길 4 (기억 ☆) / 망5", en: "Oblivion 4 (172 Acc) & Beyond Memory ☆ (→ 200!)", color: "#10b981", dx: 35, dy: 28 }
        ]
      }
    ],
    extraImages: [
      { src: "assets/blog/1375_2.png", caption: "البوابة السرية للـ 4th Job (Forest of the Priest / Gritto) أعلى شجرة Valley of the Antelope" },
      { src: "assets/blog/1377_1.png", caption: "أماكن Manon & Griffey على خريطة Leafre (لو هتجيب Heroic Stars بدون 10M)" },
      { src: "assets/blog/1377_3.png", caption: "Mirgel في Eos Tower 44F (شراء Secret Spell Scroll بـ 10M)" },
      { src: "assets/blog/868_5.png", caption: "Norman في مدخل Sky Nest (قبل Sky Nest 1 و 2!)" }
    ],
    routes: [
      {
        title: "دخول Sky Nest 2، التحول الرابع عند Gritto (120)، والطيران لـ Temple of Time",
        summaryTime: "ابدأ عند Robeira في El Nath الأول للـ 4th Job!",
        steps: [
          {
            fromKr: "리프레", fromEn: "Leafre (يمين فوق)",
            fromMinimap: "assets/maps/leafre_minimap.png",
            toMinimap: "assets/maps/sky_nest_2_minimap.png",
            portalHint: "West Border ← Entrance of Sky Nest ← Sky Nest 1 → 2",
            toKr: "하늘 둥지 2 (하둥2)", toEn: "Sky Nest 2 (M.ATT 626+)",
            text: "للـ **Sky Nest 2** (Lv.73–88): اخرج من يمين فوق Leafre ← West Border ← اطلع منصة الخشب فوق في Entrance to Sky Nest ← 1 ← **2**! (ولـ **Antelope**: كمل في نفس الغابة لتحت يمين)."
          },
          {
            fromKr: "산양의 골짜기", fromEn: "Valley of the Antelope",
            fromMinimap: "assets/maps/valley_antelope_minimap.png",
            toMinimap: "assets/maps/forest_priest_minimap.png",
            portalHint: "فوق أقصى اليمين أعلى الشجرة (↑)",
            toKr: "사제의 숲 (그리토)", toEn: "Forest of the Priest (4th Job)",
            npcImg: "assets/npcs/tatamo.png", npcName: "Tatamo في Leafre (بديل 10M!)",
            text: "أولاً كلم **Robeira** في El Nath عند Lv.120! ثم روح Antelope Valley ← اطلع أعلى شجرة اليمين تدخل **Gritto** ← اشتري Secret Spell Scroll من Mirgel (44F بـ 10M) وبدّله عند **Tatamo** في Leafre وارجع لـ Gritto!"
          },
          {
            fromKr: "리프레 (정거장)", fromEn: "Leafre Station (Corba)",
            fromMinimap: "assets/maps/leafre_minimap.png",
            toMinimap: "assets/maps/tot_three_doors_minimap.png",
            portalHint: "كلّم Corba يطيرك لمدخل الوقت",
            toKr: "시간의 신전 (후3·망4)", toEn: "Temple of Time",
            npcImg: "assets/npcs/corba.png", npcName: "Corba (من Lv.90+)",
            text: "أقصى يمين محطة Leafre كلم **Corba** يطيرك لـ Temple of Time. استعمل الـ Hidden Portals في نص الدور 1 و 3 لتتخطى الممرات بسرعة!"
          }
        ]
      }
    ]
  },
  {
    id: "tr-spinel-worldtour",
    region: "7. السفر العالمي عبر Spinel (ماليزيا Lv.85–120، تايلاند، Showa، و Neo Tokyo Part 1)",
    krRegion: "스피넬 3,000메소 (말레이시아 바이크롤라·갤러페라 · 쇼와 · 네오도쿄 파트 1)",
    annotatedMaps: [
      {
        title: "خريطة ماليزيا كاملة (WorldMap166) — كل خطوة من Spinel لحد Baichrola & Gallopera",
        subtitle: "اتبع السهم من Trend Zone يمين 5 خرائط لـ Kampung ثم انزل للـ Theme Park 3 و Spooky World Ent.",
        image: "assets/worldmaps/WorldMap166.png",
        width: 640,
        height: 470,
        paths: [
          { points: [[102, 246], [344, 136], [381, 113], [423, 108], [469, 110], [512, 128], [538, 161], [529, 253], [477, 271], [389, 275], [340, 307], [399, 355]], color: "#fbbf24", dashed: false }
        ],
        nodes: [
          { num: 1, x: 102, y: 246, kr: "트렌드 존 메트로폴리스", en: "Trend Zone (وصول Spinel 3k!)", color: "#fbbf24", dx: 45, dy: -26 },
          { num: 2, x: 423, y: 108, kr: "진흙강 1·2·3", en: "Muddy Banks 1→3 (+10 Fame Malek!)", color: "#38bdf8", dx: -20, dy: -24 },
          { num: 3, x: 512, y: 128, kr: "캄풍 마을", en: "Kampung Village (Ram الـ 5 كويستات)", color: "#a855f7", dx: 0, dy: -24 },
          { num: 4, x: 340, y: 307, kr: "판타지 테마파크 3", en: "Theme Park 3 (Baichrola — 뇌전 수리검!)", color: "#10b981", dx: -75, dy: 24 },
          { num: 5, x: 399, y: 355, kr: "스푸키 월드 입구", en: "Spooky World Ent. (Gallopera — GFA & 망지!)", color: "#10b981", dx: 80, dy: 26 }
        ]
      }
    ],
    extraImages: [
      { src: "assets/worldmaps/WorldMap161.png", caption: "خريطة Zipangu (Mushroom Shrine): مدخل Neo Tokyo Part 1 (27 نوفمبر) من Spinel!" },
      { src: "assets/worldmaps/WorldMap162.png", caption: "خريطة Showa Town: متجر الأسلحة (Golden Staff 51 بـ 2M) + كويست Sakura (GFA 10%)" },
      { src: "assets/blog/1610_1.png", caption: "Kampung Village في ماليزيا — Spinel & Ram" }
    ],
    routes: [
      {
        title: "استخدام Spinel (ماليزيا 85–120 و اليابان Neo Tokyo / Showa و تايلاند)",
        summaryTime: "3,000 ميزو فقط رايح جاي من أي مدينة!",
        steps: [
          {
            fromKr: "أي مدينة", fromEn: "Spinel (بـ 3,000 ميزو)",
            fromMinimap: "assets/maps/malaysia_trend_minimap.png",
            toMinimap: "assets/maps/malaysia_fantasy_3_minimap.png",
            portalHint: "يمين لـ Kampung ← انزل تحت يسار",
            toKr: "테마파크 3 / 스푸키 월드 입구", toEn: "Baichrola (87) & Gallopera (94)",
            npcImg: "assets/npcs/spinel.png", npcName: "Spinel",
            text: "كلم **Spinel** واختار ماليزيا ← امشي يمين عبر Muddy Banks (خُد +10 Fame عند Malek في 95!) لـ Kampung Village ← انزل يمين تحت Hibiscus ← يسار لـ **Fantasy Theme Park 3 (Baichrola)** و **Spooky World Ent. (Gallopera)**!"
          },
          {
            fromKr: "지팡구 (버섯신사)", fromEn: "Mushroom Shrine",
            fromMinimap: "assets/maps/showa_minimap.png",
            toMinimap: "assets/maps/herb_town_minimap.png",
            portalHint: "Spinel → Zipangu أو Thailand",
            toKr: "쇼와마을 / 네오도쿄 / 태국", toEn: "Showa / Neo Tokyo 1 / Thailand",
            text: "لو اخترت Zipangu من Spinel: توصل Mushroom Shrine (فيها بوابة **Neo Tokyo Part 1** لـ Lv.132+ للـ Raids)، ولو مشيت يمين بالغابة توصل **Showa Town** (Sakura GFA 10% + Golden Staff 51). ولو اخترت Thailand تاخد **+3 Fame** مجاناً في Lv.10!"
          }
        ]
      }
    ]
  }
];
