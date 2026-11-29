window.IL_MAP_ROUTES = {
  // =========================================================================
  // STAGE 0 (Lv.0 - Lv.8)
  // =========================================================================
  "stage-0#0": {
    fromWhere: "من أول ما تفتح الشخصية (Mushroom Town) ← حقول Amherst وغرب Southperry",
    timeNote: "5–10 دقايق مشي يمين على طول",
    worldMap: "assets/worldmaps/WorldMap000.png",
    worldMapCaption: "مسارك على خريطة جزيرة المبتدئين (WorldMap000): من Mushroom Town يمين على طول لـ Southperry!",
    steps: [
      {
        fromKr: "버섯마을", fromEn: "Mushroom Town (البداية)",
        fromMinimap: "assets/maps/maple_amherst_minimap.png",
        toMinimap: "assets/maps/maple_southperry_minimap.png",
        portalHint: "دايماً ادخل البوابات اليمين ← Amherst ثم غرب Southperry",
        toKr: "암허스트 → 사우스페리 서쪽", toEn: "Amherst & West Southperry",
        npcImg: "assets/npcs/heena.png", npcName: "Heena & Mai (أول الجزيرة)",
        text: "أول ما تنزل **Mushroom Town** كلّم **Heena/Sera** وخد البوابة **اليمين** واقتل القواقع في طريقك لحد قرية **Amherst** (خلّص كويستات Mai لمصروف وبوشنات مجانية) ← كمّل يمين لغرب Southperry لحد ما تجيب **Lv.8 + Base INT 20**!"
      },
      {
        fromKr: "사우스페리", fromEn: "Southperry Port (عند Lv.8)",
        fromMinimap: "assets/maps/maple_southperry_minimap.png",
        toMinimap: "assets/maps/ellinia_minimap.png",
        portalHint: "كابتن Shanks ← سفينة Lith Harbor ← Regular Cab لـ Ellinia",
        toKr: "리스항구 → 엘리니아 마법도서관", toEn: "Lith Harbor → Ellinia Library",
        npcImg: "assets/npcs/shanks.png", npcName: "Shanks (السفينة عند Lv.8 + INT 20!)",
        text: "أول ما توصل **Lv.8 + Base INT 20** ادخل الميناء وكلّم **Shanks** يركّبك السفينة لـ Lith Harbor ← اركب التاكسي الأصفر لـ **Ellinia** واطلع قمة الشجرة في النص عند **Grendel** للتحول الأول!"
      }
    ],
    extraShot: "assets/blog/827_1.jpg",
    extraCaption: "بعد ما توصل Ellinia بالتاكسي الأصفر: اطلع قمة الشجرة في نص المدينة لـ Magic Library عند Grendel!"
  },

  // =========================================================================
  // STAGE 1 (Lv.8 - Lv.30)
  // =========================================================================
  "stage-1#0": {
    fromWhere: "من مكتبة Ellinia Magic Library (بعد التحول الأول Lv.8 عند Grendel) ← Slime Tree & HHG1",
    timeNote: "دقيقة مشي من المكتبة أو Regular Cab بـ 1,200",
    worldMap: "assets/worldmaps/WorldMap010.png",
    worldMapCaption: "Slime Tree فوق شمال Ellinia مباشرة، و HHG1 شمال-غرب مدينة Henesys",
    steps: [
      {
        fromKr: "엘리니아 (마법도서관)", fromEn: "Ellinia Magic Library",
        fromMinimap: "assets/maps/ellinia_minimap.png",
        toMinimap: "assets/maps/slime_tree_minimap.png",
        portalHint: "انزل من المكتبة ← اخرج البوابة الشمال (أعلى Ellinia)",
        toKr: "남쪽숲 나무던전 1 (슬라임굴)", toEn: "Slime Tree (شمال Ellinia)",
        text: "بعد التحول Magician عند Grendel، انزل للمدينة واخرج البوابة **الشمال** لـ Tree Dungeon 1 ← ادخل فتحة الشجرة المضيئة تلاقي **Slime Tree** (مليانة Slimes للفل 8–15)!"
      },
      {
        fromKr: "엘리니아 (بديل HHG1)", fromEn: "أو بالتاكسي العادي ← Henesys",
        fromMinimap: "assets/maps/henesys_minimap.png",
        toMinimap: "assets/maps/hhg1_minimap.png",
        portalHint: "Regular Cab → Henesys ← البوابة الشمال-غرب",
        toKr: "헤네시스 사냥터 1 (HHG1)", toEn: "Henesys Hunting Ground 1",
        npcImg: "assets/npcs/regular_cab.png", npcName: "Regular Cab (التاكسي الأصفر)",
        text: "لو Slime Tree زحمة وعايز تروّح **HHG1**: اركب **Regular Cab** لمدينة **Henesys** ← اخرج البوابة **اليسار/الشمال الغربي** تدخل HHG1 على طول!"
      }
    ]
  },

  "stage-1#1": {
    fromWhere: "من Slime Tree أو HHG1 (عند Lv.13) ← Henesys East Grass & Pig Farm (☆)",
    timeNote: "دقيقتين مشي لشرق Henesys ← بوابة ☆",
    steps: [
      {
        fromKr: "헤네시스 사냥터 1 / 엘리니아", fromEn: "HHG1 أو Ellinia",
        fromMinimap: "assets/maps/hhg1_minimap.png",
        toMinimap: "assets/maps/henesys_minimap.png",
        portalHint: "ارجع لمدينة Henesys (Return Scroll أو Regular Cab)",
        toKr: "헤네시스 (Henesys Town)", toEn: "وسط مدينة Henesys",
        text: "ارجع لمدينة **Henesys** (بـ Return Scroll أو من HHG1 يمين، أو Regular Cab من Ellinia) ← امشي في Henesys **أقصى اليمين (الشرق)** وادخل بوابة **Henesys East Grass**."
      },
      {
        fromKr: "헤네시스 동쪽 풀숲", fromEn: "Henesys East Grass",
        fromMinimap: "assets/maps/henesys_minimap.png",
        toMinimap: "assets/maps/pig_beach_minimap.png",
        portalHint: "اقف على بوابة Minidungeon (☆) واضغط ↑",
        toKr: "돼지 농장 (☆ — 30 غرفة)", toEn: "Henesys Pig Farm (☆)",
        text: "جوه **Henesys East Grass** هتلاقي بوابة النجمة السداسية **☆ Minidungeon** المضيئة في النص — اضغط سهم لفوق `(↑)` تدخل غرفة خاصة بـ 30 نسخة لتجميع Pig's Head و Mithril Ore!"
      }
    ],
    extraShot: "assets/blog/1610_3.png",
    extraCaption: "شكل بوابات Minidungeon (☆) اللي بتلاقيها في خرائط Victoria و Magatia و Leafre و Temple of Time"
  },

  "stage-1#2": {
    fromWhere: "من Pig Farm / Henesys (عند Lv.15) ← Caution Falling Down (추락주의)",
    timeNote: "دقيقة بالتاكسي Regular Cab لـ Kerning City",
    steps: [
      {
        fromKr: "헤네시스 (동쪽 풀숲)", fromEn: "Henesys Town",
        fromMinimap: "assets/maps/pig_beach_minimap.png",
        toMinimap: "assets/maps/kerning_city_minimap.png",
        portalHint: "Regular Cab (التاكسي الأصفر) → Kerning City",
        toKr: "커닝시티", toEn: "Kerning City",
        npcImg: "assets/npcs/regular_cab.png", npcName: "Regular Cab → Kerning City",
        text: "اخرج من Pig Farm لمدينة **Henesys** ← اركب التاكسي الأصفر **Regular Cab** واختار **Kerning City (`커닝시티`)**."
      },
      {
        fromKr: "커닝시티 → 공사장", fromEn: "Kerning Construction Site",
        fromMinimap: "assets/maps/kerning_construction_minimap.png",
        toMinimap: "assets/maps/caution_falling_minimap.png",
        portalHint: "شمال/يمين Kerning ← تحت أعلى بوابة على السقالة (↑)",
        toKr: "추락주의 (히든스트리트)", toEn: "Caution Falling Down",
        text: "في **Kerning City** اطلع لـ **Construction Site (`커닝시티 공사장`)** ← في نص الخريطة عالسقالات تحت البوابة العلوية، اضغط `(↑)` على البوابة المخفية تدخل **Caution Falling Down**!"
      }
    ]
  },

  "stage-1#3": {
    fromWhere: "من Caution Falling Down / Kerning City (عند Lv.20) ← Ant Tunnel 2 & Mushroom Growing Cave (☆)",
    timeNote: "VIP Cab الأسود بـ 10,000 ميزو أو مشي من Sleepywood",
    worldMap: "assets/worldmaps/WorldMap012.png",
    worldMapCaption: "خريطة كهوف Sleepywood: VIP Cab بـ 10k بيختصر 9 خرائط وينزلك في Ant Tunnel Park مباشرة!",
    steps: [
      {
        fromKr: "커닝시티 / 엘리니아", fromEn: "Kerning أو Ellinia",
        fromMinimap: "assets/maps/kerning_city_minimap.png",
        toMinimap: "assets/maps/ant_park_minimap.png",
        portalHint: "VIP Cab الأسود (10k ميزو) لـ Ant Tunnel Park",
        toKr: "개미굴 광장 (أو Sleepywood)", toEn: "Ant Tunnel Park",
        npcImg: "assets/npcs/vip_cab.png", npcName: "VIP Cab الأسود (10,000 ميزو)",
        text: "الأسرع: كلّم **VIP Cab (التاكسي الأسود)** في Kerning أو Ellinia بـ 10k ينزلك فوراً في **Ant Tunnel Park**، ومنه اطلع بوابتين لفوق! (أو امشي عبر **Sleepywood** لبوابة اليمين)."
      },
      {
        fromKr: "개미굴 1 / 광장", fromEn: "Ant Tunnel 1 / Park",
        fromMinimap: "assets/maps/ant_tunnel_1_minimap.png",
        toMinimap: "assets/maps/ant_tunnel_2_minimap.png",
        portalHint: "Ant Tunnel 1 ← يمين لـ Ant Tunnel 2 ثم بوابة ☆",
        toKr: "개미굴 2 / 버섯이 자라는 굴 (☆)", toEn: "Ant Tunnel 2 & Mushroom Growing Cave ☆",
        text: "امشي لـ **Ant Tunnel 2 (`개미굴 2`)** — في الدور الأرضي تلاقي بوابة **☆ Minidungeon** المضيئة (**`버섯이 자라는 굴 ☆`** = 30 غرفة فاضية للـ Zombie & Horned Mushrooms)!"
      }
    ],
    extraShot: "assets/blog/1160_1.jpg",
    extraCaption: "الفرق بين المشي 9 خرائط في الكهف وبين نزلة التاكسي الأسود VIP Cab بـ 10k!"
  },

  "stage-1#4": {
    fromWhere: "من Ant Tunnel 2 / Victoria Island (لو حابب جروب عند Lv.21–30) ← Kerning City PQ",
    timeNote: "Regular Cab لـ Kerning City عند Lakelis",
    steps: [
      {
        fromKr: "개미굴 / 헤네시스 / 엘리니아", fromEn: "Ant Tunnel أو أي مدينة في Victoria",
        fromMinimap: "assets/maps/ant_tunnel_2_minimap.png",
        toMinimap: "assets/maps/kerning_city_minimap.png",
        portalHint: "Return Scroll ← Regular Cab → Kerning City ← Lakelis",
        toKr: "커닝시티 파티 퀘스트 (Lakelis)", toEn: "Kerning City PQ (Lv.21–30)",
        npcImg: "assets/npcs/regular_cab.png", npcName: "Regular Cab لـ Kerning City (في النص عند Lakelis)",
        text: "ارجع Victoria بـ Return Scroll ← اركب **Regular Cab** لمدينة **Kerning City** ← اجمع بارتي 4 لاعبين من Lv.21 لـ 30 وكلم **Lakelis** في وسط المدينة!"
      }
    ]
  },

  "stage-1#5": {
    fromWhere: "من Ant Tunnel 2 / Ellinia (بديل إضافي Lv.21–30 لو السيرفر زحمة) ← Sahel 2 & Sand Hills (☆)",
    timeNote: "سفينة Orbis (جوه الكابينة!) ← Ariant",
    steps: [
      {
        fromKr: "개미굴 → 엘리니아 정거장", fromEn: "Ant Tunnel → Ellinia Station",
        fromMinimap: "assets/maps/ellinia_station_minimap.png",
        toMinimap: "assets/maps/orbis_station_minimap.png",
        portalHint: "سفينة Orbis (ادخل Cabin!) ← رصيف Ariant",
        toKr: "오르비스 정거장 → 아리안트", toEn: "Orbis → Ariant Port",
        npcImg: "assets/mobs/crimson_balrog.png", npcName: "تحذير مهم: استخبى جوه الـ Cabin في السفينة!",
        text: "ارجع لـ **Ellinia** ← اطلع يمين فوق لـ **Ellinia Station** ← اركب سفينة **Orbis** (*وأول ما تطلع ادخل باب الكابينة `Cabin` عشان Crimson Balrog مايقتلكش!*) ← في **Orbis** اركب سفينة **Ariant**."
      },
      {
        fromKr: "아리안트 → 사헬지대 1", fromEn: "Ariant Town → Sahel 1",
        fromMinimap: "assets/maps/sahel_1_minimap.png",
        toMinimap: "assets/maps/sahel_2_minimap.png",
        portalHint: "أقصى يمين Ariant ← الصحراء ← يمين لـ Sahel 2 (وبوابة ☆)",
        toKr: "사헬지대 2 / 모래바람 부는 언덕 (☆)", toEn: "Sahel 2 & Hill of Sandstorms ☆",
        text: "من **Ariant** اخرج يمين للصحراء لـ **Sahel 1 ← Sahel 2** (وفوق المنصة بوابة **☆ Hill of Sandstorms** — 35 غرفة فاضية)."
      }
    ]
  },

  // =========================================================================
  // STAGE 2 (Lv.30 - Lv.45)
  // =========================================================================
  "stage-2#0": {
    fromWhere: "من Ellinia بعد التحول التاني Lv.30 (أو من Sahel 2 لو في الصحراء) ← Magatia Lab - Unit 103",
    timeNote: "سفينة Orbis→Ariant + Camel Cab لـ Magatia",
    worldMap: "assets/worldmaps/WorldMap070.png",
    worldMapCaption: "خريطة Nihal Desert: في Ariant/Sahel ركوب Camel Cab بينزلك جوه Magatia، ومبنى Zenumist على شمالك!",
    steps: [
      {
        fromKr: "엘리니아 (2차 전직 후)", fromEn: "Ellinia (بعد التحول 2nd Job)",
        fromMinimap: "assets/maps/ellinia_minimap.png",
        toMinimap: "assets/maps/ariant_minimap.png",
        portalHint: "أعلى يمين Ellinia ← سفينة Orbis (Cabin!) ← سفينة Ariant",
        toKr: "아리안트 / 사헬지대 1", toEn: "Ariant / Sahel 1",
        npcImg: "assets/mobs/crimson_balrog.png", npcName: "استخبى جوه Cabin طول رحلة Orbis!",
        text: "بعد ما تاخد **Wizard (Ice/Lightning)** من Grendel: اركب سفينة **Orbis** (اقعد جوه الكابينة!) ثم من **Orbis Station** انقل لسفينة **Ariant**. (ولو انت أصلاً في **Sahel 2** كمل الخطوة الجاية فوراً!)."
      },
      {
        fromKr: "아리안트 / 사헬지대 1", fromEn: "Ariant / Sahel 1",
        fromMinimap: "assets/maps/sahel_1_minimap.png",
        toMinimap: "assets/maps/lab_103_minimap.png",
        portalHint: "كلّم Camel Cab (تاكسي الجمل) ← Zenumist الشمال",
        toKr: "마가티아 제뉴미스트 연구소 103호", toEn: "Magatia Town → Lab Unit 103",
        npcImg: "assets/npcs/camel_cab.png", npcName: "Camel Cab (في Ariant أو Sahel 1)",
        text: "كلّم الجمل **Camel Cab** يودّيك **Magatia** علطول! جوه Magatia امشي **شمال** وادخل مبنى **Zenumist Society (`제뉴미스트`)** ← ادخل الممر الأرضي شمال وافتح باب **Unit 103 (`연구소 103호`)**!"
      }
    ],
    extraShot: "assets/blog/1014_1.png",
    extraCaption: "صورة فتحة الشجرة في 솟아오른나무 1 شمال Ellinia اللي بتعمل فيها التحول التاني عند Lv.30 قبل ما تسافر لـ Magatia"
  },

  "stage-2#1": {
    fromWhere: "من Magatia أو Ellinia (عند Lv.30–40) ← Eos Tower 100F & 94F",
    timeNote: "سفينة Orbis → رصيف Ludibrium ← شمال المدينة",
    worldMap: "assets/worldmaps/WorldMap030.png",
    worldMapCaption: "Eos Tower موجود شمال-غرب مدينة Ludibrium (نقطة 2)، و Mirgel في الدور 44F (نقطة 3)!",
    steps: [
      {
        fromKr: "마가티아 / 엘리니아", fromEn: "Magatia أو Ellinia",
        fromMinimap: "assets/maps/magatia_town_minimap.png",
        toMinimap: "assets/maps/ludibrium_minimap.png",
        portalHint: "Camel Cab → Ariant → سفينة Orbis → رصيف Ludibrium",
        toKr: "루디브리엄", toEn: "Ludibrium Town",
        npcImg: "assets/npcs/camel_cab.png", npcName: "من Magatia: الجمل يرجّعك Ariant لميناء Orbis",
        text: "ارجع **Orbis Station** (سفينة من Ariant أو من Ellinia جوه الكابينة) ← انقل في محطة Orbis لرصيف **Ludibrium (`루디브리엄행`)** واركب السفينة لمدينة الألعاب."
      },
      {
        fromKr: "루디브리엄", fromEn: "Ludibrium Town (شمال غرب)",
        fromMinimap: "assets/maps/ludibrium_minimap.png",
        toMinimap: "assets/maps/eos_100_minimap.png",
        portalHint: "اخرج شمال غرب المدينة ← مدخل Eos Tower 100F ← انزل لـ 94F",
        toKr: "에오스탑 100층 → 94층", toEn: "Eos Tower 100F & 94F",
        text: "في مدينة **Ludibrium** امشي **أقصى اليسار/الشمال الغربي** لبوابة **Eos Tower Entrance** تدخل **100F** (خريطة Blockpus — تحفة لـ Thunderbolt!). وانزل بالسلم 6 أدوار لتحت توصل **94F**!"
      }
    ]
  },

  "stage-2#2": {
    fromWhere: "من Magatia Lab 103 (أو بعد ما توصل Lv.38 من Eos Tower) ← Lab Area B-1 & B-3",
    timeNote: "30 ثانية مشي داخل Magatia من الشمال لليمين!",
    steps: [
      {
        fromKr: "제뉴미스트 연구소 103호", fromEn: "Zenumist Lab 103",
        fromMinimap: "assets/maps/lab_103_minimap.png",
        toMinimap: "assets/maps/lab_b1_minimap.png",
        portalHint: "اخرج لوسط Magatia ← المبنى أقصى اليمين (Alcadno)",
        toKr: "마가티아 → 알카드노 B-1", toEn: "Magatia → Alcadno Area B-1",
        npcImg: "assets/npcs/camel_cab.png", npcName: "لو جاي من Ludibrium: سفينة Ariant + Camel Cab",
        text: "لو كنت في **Lab 103**: اخرج لوسط **Magatia** وامشي **أقصى اليمين** وادخل مبنى **Alcadno Society (`알카드노`)** ← انزل للممر السفلي وادخل البوابة الأولى **Area B-1 (`B-1 구역`)**!"
      },
      {
        fromKr: "알카드노 B-1 구역", fromEn: "Magatia Area B-1",
        fromMinimap: "assets/maps/lab_b1_minimap.png",
        toMinimap: "assets/maps/lab_b3_minimap.png",
        portalHint: "لو B-1 زحمة: كمّل البوابة اليمين → B-3",
        toKr: "알카드노 B-3 구역", toEn: "Magatia Area B-3",
        text: "في **B-1** هتلاقي Iron Mutae مسطح وسهل جداً مع Thunderbolt (ضربتين!). ولو لقيتها مشغولة، كمّل عبر الممر لـ **B-3 (`B-3 구역`)**!"
      }
    ]
  },

  "stage-2#3": {
    fromWhere: "من Magatia / Eos Tower (لو حابب جروب Ludi PQ عند Lv.35–50) ← Eos Tower 101F",
    timeNote: "سفينة Orbis → Ludibrium ← Eos Tower أعلى دور 101F",
    steps: [
      {
        fromKr: "마가티아 / 루디브리엄", fromEn: "Magatia / Ludibrium",
        fromMinimap: "assets/maps/ludibrium_minimap.png",
        toMinimap: "assets/maps/eos_100_minimap.png",
        portalHint: "شمال غرب Ludibrium ← Eos 100F ← اطلع البوابة اليمين فوق لـ 101F",
        toKr: "에오스탑 101층 (루디 파퀘)", toEn: "Eos Tower 101F (Ludi PQ)",
        text: "من **Ludibrium Town** امشي شمال غرب لـ **Eos Tower 100F** ← اطلع المنصة فوق يمين تدخل صالة **101F (Ludi PQ)** واجمع 6 لاعبين Lv.35–50!"
      }
    ]
  },

  "stage-2#4": {
    fromWhere: "من Victoria Island أو Eos Tower (بديل إضافي لو 103/B-1 زحمة) ← East Rocky 6 / Drumming Bunny ☆",
    timeNote: "تحت 94F لـ Bunny ☆ / أو Regular Cab لـ Perion",
    steps: [
      {
        fromKr: "에오스탑 94층 / 100층", fromEn: "Eos Tower 94F",
        fromMinimap: "assets/maps/eos_94_minimap.png",
        toMinimap: "assets/maps/eos_100_minimap.png",
        portalHint: "انزل أدوار 76~90F ← بوابة ☆ Minidungeon (↑)",
        toKr: "북치는 토끼의 은신처 (☆ — 25 غرفة)", toEn: "Drumming Bunny Hideout (☆)",
        text: "انزل تحت 94F لمسار 76–90F في **Eos Tower** واضغط `(↑)` على بوابة **☆ Minidungeon** لدخول 25 غرفة خاصة للـ Drumming Bunny (Chaos 60%)!"
      },
      {
        fromKr: "페리온 (فيكتوريا)", fromEn: "Perion (Victoria Island)",
        fromMinimap: "assets/maps/henesys_minimap.png",
        toMinimap: "assets/maps/east_rocky_6_minimap.png",
        portalHint: "Regular Cab لـ Perion ← اخرج البوابة اليمين لـ East Rocky 1 → 6",
        toKr: "동쪽바위산 6", toEn: "East Rocky Mountain 6",
        npcImg: "assets/npcs/regular_cab.png", npcName: "Regular Cab → Perion",
        text: "ولو في Victoria وعايز **East Rocky Mountain 6**: اركب **Regular Cab** لمدينة **Perion** ← اخرج البوابة **اليمين** وامشي عبر East Rocky 1→5 لـ **East Rocky Mountain 6**!"
      }
    ]
  },

  // =========================================================================
  // STAGE 3 (Lv.45 - Lv.70)
  // =========================================================================
  "stage-3#0": {
    fromWhere: "من Magatia Lab B-1/B-3 أو Ludibrium (عند Lv.50) ← Red Light Garden 2 (붉정2!)",
    timeNote: "سفينة لـ Orbis + 2 دقيقة مشي بالبوابة الحمراء",
    worldMap: "assets/worldmaps/WorldMap020.png",
    worldMapCaption: "من مدينة Orbis تطلع لـ Stairway to the Sky → Three-Color Garden → البوابة الحمراء (Red Light 1 → 2)!",
    steps: [
      {
        fromKr: "마가티아 / 루디브리엄", fromEn: "Magatia أو Ludibrium",
        fromMinimap: "assets/maps/magatia_town_minimap.png",
        toMinimap: "assets/maps/orbis_minimap.png",
        portalHint: "Camel Cab لـ Ariant (أو سفينة Ludi) ← Orbis Station",
        toKr: "오르비스 (마을)", toEn: "Orbis Town",
        npcImg: "assets/npcs/camel_cab.png", npcName: "ارجع Orbis (بـ Camel Cab + السفينة)",
        text: "ارجع من Magatia بالـ **Camel Cab** لـ **Ariant** ← السفينة لـ **Orbis** (أو لو في Ludibrium اركب السفينة مباشرة لـ Orbis) وانزل مدينة **Orbis Town (`오르비스`)**."
      },
      {
        fromKr: "오르비스 → 세가지 빛의 정원", fromEn: "Orbis → Three-Color Garden",
        fromMinimap: "assets/maps/orbis_minimap.png",
        toMinimap: "assets/maps/red_light_2_minimap.png",
        portalHint: "Cloud Park 1 ← أعلى Stairway لـ Three-Color ← البوابة الحمراء",
        toKr: "붉은 빛의 정원 2 (붉정2)", toEn: "Red Light Garden 2",
        text: "من **Orbis Town** اخرج بوابة السحاب **أسفل يمين/فوق** لـ Cloud Park 1 ← اطلع البوابة الوسطى لـ **Three-Color Garden (`세가지 빛의 정원`)** ← اختار البوابة **الحمراء** (**Red Light 1**) ← كمّل لـ **Red Light Garden 2 (`붉정2`)**!"
      }
    ]
  },

  "stage-3#1": {
    fromWhere: "من Orbis Town أو Red Light Garden (عند Lv.45–55) ← Cloud Park 4 (904)",
    timeNote: "دقيقتين نزول في حدائق السحاب 1→2→3→4",
    steps: [
      {
        fromKr: "오르비스 / 붉은 빛의 정원", fromEn: "Orbis / Three-Color",
        fromMinimap: "assets/maps/red_light_2_minimap.png",
        toMinimap: "assets/maps/orbis_minimap.png",
        portalHint: "استعمل Return Scroll لـ Orbis Town ← بوابة السحاب يمين",
        toKr: "오르비스 → 구름공원 1", toEn: "Orbis Town → Cloud Park 1",
        text: "استعمل Return Scroll لـ **Orbis Town** ← اخرج البوابة **يمين أسفل** المدينة تدخل **Cloud Park 1**."
      },
      {
        fromKr: "구름공원 1 → 2 → 3", fromEn: "Cloud Park 1 → 3",
        fromMinimap: "assets/maps/orbis_minimap.png",
        toMinimap: "assets/maps/cloud_park_4_minimap.png",
        portalHint: "البوابة اليمين/سفلي عبر 2 → 3 ← توصل 4 (وتجنّب 6!)",
        toKr: "구름공원 4 (904 — 루나픽시)", toEn: "Cloud Park 4 (تحتها بيت Spiruna!)",
        text: "امشي عبر البوابات الرئيسية من **Cloud Park 1 → 2 → 3 → Cloud Park 4 (`구름공원 4`)** (ماب 26 Lunar Pixie اللي بتوقع Yellow Umbrella — وإوعى تكمل لـ 6!)."
      }
    ]
  },

  "stage-3#2": {
    fromWhere: "من Orbis (Red Light 2 / Cloud Park 4) عند Lv.53–70 ← Magatia Area C-2 & Lab 201 / 202",
    timeNote: "سفينة Ariant + Camel Cab لـ Magatia",
    worldMap: "assets/worldmaps/WorldMap070.png",
    worldMapCaption: "خريطة Magatia: Alcadno يمين المدينة (C-1 → C-2) و Zenumist شمال المدينة (201 → 202)!",
    steps: [
      {
        fromKr: "오르비스 (붉정2)", fromEn: "Orbis (من Red Light 2)",
        fromMinimap: "assets/maps/red_light_2_minimap.png",
        toMinimap: "assets/maps/magatia_town_minimap.png",
        portalHint: "Return Scroll ← Orbis Station ← سفينة Ariant + الجمل",
        toKr: "마가티아 (마을)", toEn: "Magatia Town",
        npcImg: "assets/npcs/camel_cab.png", npcName: "سفينة Ariant ← Camel Cab → Magatia",
        text: "استعمل Return Scroll لـ **Orbis** ← ادخل **Orbis Station** لرصيف **Ariant** ← من Ariant/Sahel اركب **Camel Cab** ينزلك وسط **Magatia**."
      },
      {
        fromKr: "마가티아 마을", fromEn: "Magatia (يمين لـ C-2 / شمال لـ 201·202)",
        fromMinimap: "assets/maps/magatia_town_minimap.png",
        toMinimap: "assets/maps/magatia_c2_minimap.png",
        portalHint: "Alcadno يمين (C-1→C-2) | Zenumist شمال (201→202)",
        toKr: "C-2 / 201호 · 202호 (투지 60%!)", toEn: "Lab Area C-2 & Unit 201 / 202",
        text: "لماب **C-2** (الـ GFA 60%): ادخل مبنى **Alcadno** يمين المدينة ← C-1 ← **C-2**. ولماب **Lab 201 / 202** (بدون Anti-Macro / Helm INT 60%): ادخل مبنى **Zenumist** شمال المدينة واطلع الممر التاني لـ **201 → 202**!"
      }
    ]
  },

  "stage-3#3": {
    fromWhere: "من Orbis أو Magatia (عند Lv.45–70) ← Poisonous Mist Forest PQ (독안개의 숲)",
    timeNote: "سفينة Ludibrium ← برج Helios يمين المدينة ← بوابة الزمن",
    worldMap: "assets/worldmaps/WorldMap030.png",
    worldMapCaption: "برج Helios (نقطة 5) موجود أقصى يمين Ludibrium وبيوديك لبوابة الزمن في Ellin Forest (Altaire Camp)!",
    steps: [
      {
        fromKr: "오르비스 / 마가티아", fromEn: "Orbis أو Magatia",
        fromMinimap: "assets/maps/orbis_station_minimap.png",
        toMinimap: "assets/maps/ludibrium_minimap.png",
        portalHint: "سفينة Ludibrium ← امشي أقصى اليمين لبرج Helios",
        toKr: "루디브리엄 → 헬리오스 탑", toEn: "Ludibrium → Helios Tower",
        text: "ارجع لـ **Orbis Station** واركب سفينة **Ludibrium** ← في مدينة **Ludibrium** امشي **أقصى اليمين (الشرق)** وادخل برج **Helios Tower (`헬리오스 탑`)**!"
      },
      {
        fromKr: "헬리오스 탑 (Time Control)", fromEn: "Helios Tower (المصعد للأسفل)",
        fromMinimap: "assets/maps/ludibrium_minimap.png",
        toMinimap: "assets/maps/forest_golem_minimap.png",
        portalHint: "انزل المصعد لـ Time Control Room ← بوابة الزمن لـ Ellin Forest",
        toKr: "엘린숲 알테어 캠프 (독안개의 숲 파퀘)", toEn: "Altaire Camp → Poisonous Mist PQ",
        text: "جوه **Helios Tower** انزل بالمصعد لقاعة التحكم بالزمن (**Time Control Room**) ← ادخل البوابة الزرقاء تدخلك **Ellin Forest: Altaire Camp** ← اجمع بارتي 4 لاعبين وكلم **Elin** للـ PQ!"
      }
    ]
  },

  "stage-3#4": {
    fromWhere: "من Victoria Island (Henesys / Sleepywood) أو بعد الخروج من Ellin PQ ← Collapsed Golem Castle (☆) & Forest of Golem",
    timeNote: "2 دقيقة من Henesys شرق أو Sleepy Dungeon 4",
    steps: [
      {
        fromKr: "헤네시스 (شرق)", fromEn: "Henesys Town",
        fromMinimap: "assets/maps/henesys_minimap.png",
        toMinimap: "assets/maps/forest_golem_minimap.png",
        portalHint: "شرق Henesys ← Golem Temple → Forest of Golem",
        toKr: "골렘의 숲 (Forest of Golem)", toEn: "Forest of Golem",
        text: "لـ **Forest of Golem**: من مدينة **Henesys** اخرج من البوابة **اليمين (الشرق)** واكمل عبر Golem Temple Entrance حتى **Forest of Golem**."
      },
      {
        fromKr: "슬리피우드 → 슬리피던전 4", fromEn: "Sleepywood → Sleepy Dungeon 4",
        fromMinimap: "assets/maps/sleepywood_minimap.png",
        toMinimap: "assets/maps/golem_ruins_minimap.png",
        portalHint: "ادخل كهف Sleepywood → Sleepy Dungeon 4 → بوابة ☆ (↑)",
        toKr: "무너진 골렘의 성터 (☆ — 40 غرفة)", toEn: "Collapsed Golem Castle (☆)",
        text: "لـ **Collapsed Golem Castle ☆** (40 غرفة دايماً فاضية لـ GFA 60%!): من **Sleepywood** ادخل بوابة الكهف لتحت لحد **Sleepy Dungeon 4** ← اقف في بوابة **☆ Minidungeon** واضغط `(↑)`!"
      }
    ],
    extraShot: "assets/blog/1610_3.png",
    extraCaption: "بوابة ☆ جوه Sleepy Dungeon 4 هتدخلك على طول غرفة Collapsed Golem Castle الفاضية"
  },

  // =========================================================================
  // STAGE 4 (Lv.70 - Lv.85)
  // =========================================================================
  "stage-4#0": {
    fromWhere: "من El Nath (بعد التحول التالت 3rd Job) أو من Magatia Lab 201 (عند 626+ M.ATT) ← Sky Nest 2 (하둥2!)",
    timeNote: "سفينة Orbis → Leafre + 3 خرائط فوق عند Norman",
    worldMap: "assets/worldmaps/WorldMap050.png",
    worldMapCaption: "من محطة Leafre تخرج يمين فوق لـ West Border → Entrance to Sky Nest (عند Norman) → Sky Nest 1 → 2!",
    steps: [
      {
        fromKr: "엘나스 / 마가티아", fromEn: "El Nath أو Magatia 201",
        fromMinimap: "assets/maps/el_nath_minimap.png",
        toMinimap: "assets/maps/leafre_minimap.png",
        portalHint: "ارجع Orbis Station ← رصيف <To Leafre> (리프레행)",
        toKr: "리프레 마을", toEn: "Leafre Town",
        npcImg: "assets/npcs/alcaster.png", npcName: "تذكير قبل السفر: اشتري All Cure من Alcaster في El Nath!",
        text: "لو خلصت 3rd Job في **El Nath** (أو في Magatia 201 وجبت M.ATT 626+): اطلع برج Orbis لـ **Orbis Station** ← خد سفينة **Leafre (`리프레행`)** ومعاك All Cure للـ Darkness!"
      },
      {
        fromKr: "리프레 → 하늘 둥지 입구", fromEn: "Leafre → Entrance to Sky Nest",
        fromMinimap: "assets/maps/leafre_minimap.png",
        toMinimap: "assets/maps/sky_nest_2_minimap.png",
        portalHint: "يمين فوق في غابة Leafre ← منصة الخشب عند Norman ← 1 → 2",
        toKr: "하늘 둥지 2 (하둥2 — 뇌전 수리검!)", toEn: "Sky Nest 2",
        text: "من **Leafre Town** اخرج البوابة **اليمين فوق** لـ **West Border** ← امشي لمنصة الخشب فوق عند **Norman** (بوابة **Entrance to Sky Nest**) ← ادخل **Sky Nest 1** ← كمّل للبوابة اللي بعدها تدخل **Sky Nest 2 (`하둥2`)**!"
      }
    ],
    extraShot: "assets/blog/868_5.png",
    extraCaption: "شكل المكان عند Norman في مدخل Sky Nest — اطلع البوابة من المنصة الخشب توصل 1 ← 2!"
  },

  "stage-4#1": {
    fromWhere: "من Sky Nest 2 / Leafre (أو Orbis Station) ← Red-Nose Pirate Den 2·3 & Treasure Island (☆)",
    timeNote: "دولفين بـ 10k من Aquarium (أو طائر Crane) + 3 خرائط يسار",
    worldMap: "assets/worldmaps/WorldMap060.png",
    worldMapCaption: "من Herb Town (نقطة 1 بالدولفين) تخرج يسار 3 خرائط لـ Red-Nose 1 → 2 (بوابة ☆ Treasure Island) → 3!",
    steps: [
      {
        fromKr: "리프레 / 오르비스", fromEn: "Leafre → Orbis → Aquarium",
        fromMinimap: "assets/maps/sky_nest_2_minimap.png",
        toMinimap: "assets/maps/aquarium_minimap.png",
        portalHint: "Return Scroll لـ Leafre ← سفينة Orbis ← انزل Orbis Tower B2 لقاع البحر",
        toKr: "아쿠아리움 (Dolphin 10k)", toEn: "Aquarium Town",
        text: "استعمل Return Scroll لـ **Leafre** ← اركب السفينة لـ **Orbis** ← انزل **Orbis Tower** بالـ Scrolls لحد تحت المية (**B2 → Aqua Road**) وامشي للوسط لمدينة **Aquarium (`아쿠아리움`)**."
      },
      {
        fromKr: "아쿠아리움 → 백초마을", fromEn: "Aquarium → Herb Town",
        fromMinimap: "assets/maps/aquarium_minimap.png",
        toMinimap: "assets/maps/red_nose_2_minimap.png",
        portalHint: "Dolphin بـ 10k لـ Herb Town ← امشي أقصى اليسار 3 خرائط",
        toKr: "빨간코 해적단 소굴 2·3 / 보물섬 (☆)", toEn: "Red-Nose 2·3 & Treasure Island ☆",
        text: "كلّم **Dolphin** (الدولفين في وسط Aquarium بـ 10,000 ميزو) يوصلك **Herb Town (`백초마을`)** ← اخرج البوابة **أقصى اليسار (الغرب)** وامشي لـ **Red-Nose 1 → 2** (جوه 2 بوابة **☆ Treasure Island**) ← **Red-Nose 3**!"
      }
    ]
  },

  "stage-4#2": {
    fromWhere: "من Sky Nest 2 / Leafre / Herb Town (لو الخرائط زحمة وعند Lv.71–100) ← Romeo & Juliet PQ",
    timeNote: "سفينة Orbis → Ariant + Camel Cab لوسط Magatia",
    steps: [
      {
        fromKr: "리프레 / 백초마을", fromEn: "Leafre أو Herb Town",
        fromMinimap: "assets/maps/leafre_minimap.png",
        toMinimap: "assets/maps/magatia_town_minimap.png",
        portalHint: "ارجع Orbis ← سفينة Ariant ← Camel Cab لـ Magatia",
        toKr: "마가티아 마을", toEn: "Magatia Town",
        npcImg: "assets/npcs/camel_cab.png", npcName: "Camel Cab من Ariant لوسط Magatia",
        text: "ارجع **Orbis Station** (من Leafre بالسفينة، أو من Herb Town بالدولفين لـ Aquarium واطلع Orbis Tower) ← اركب سفينة **Ariant** ← كلّم **Camel Cab** ينزلك وسط **Magatia**."
      },
      {
        fromKr: "마가티아 중앙", fromEn: "وسط مدينة Magatia",
        fromMinimap: "assets/maps/magatia_town_minimap.png",
        toMinimap: "assets/maps/romeo_pq_render.png",
        portalHint: "ادخل مبنى المنتصف تحت الساعة بين Alcadno و Zenumist",
        toKr: "로미오와 줄리엣 파퀘 대기실", toEn: "Romeo & Juliet PQ Lobby",
        text: "في وسط مدينة **Magatia** بالظبط (بين مبنى Alcadno عاليمين ومبنى Zenumist عالشمال)، ادخل الباب المركزي على رصيف **Romeo & Juliet PQ (`로미오/줄리엣`)** واجمع بارتي 4 لاعبين!"
      }
    ]
  },

  "stage-4#3": {
    fromWhere: "من Sharp Cliff 2 / El Nath (توك خلصت 3rd Job عند Lv.70 ولسه M.ATT تحت 626!) ← Magatia Lab 201 & 203",
    timeNote: "آمن من الـ Anti-Macro أول ما تجيب Lv.70!",
    steps: [
      {
        fromKr: "날카로운 절벽 2 → 엘나스", fromEn: "Sharp Cliff 2 → El Nath",
        fromMinimap: "assets/maps/sharp_cliff_2_minimap.png",
        toMinimap: "assets/maps/orbis_station_minimap.png",
        portalHint: "Return Scroll لـ El Nath ← اطلع Orbis Tower → سفينة Ariant",
        toKr: "오르비스 정거장 → 아리안트", toEn: "El Nath → Orbis → Ariant",
        npcImg: "assets/npcs/alcaster.png", npcName: "ماتنساش All Cure من Alcaster لو مخلّص كويست Lv.60!",
        text: "أول ما تخلّص التحول التالت في **Holy Ground / Robeira**: استعمل Return Scroll لـ **El Nath** ← اطلع برج **Orbis Tower** (بالـ Activation Scrolls) ← اركب سفينة **Ariant**."
      },
      {
        fromKr: "아리안트 → 마가티아", fromEn: "Ariant → Magatia (Zenumist)",
        fromMinimap: "assets/maps/magatia_town_minimap.png",
        toMinimap: "assets/maps/magatia_201_minimap.png",
        portalHint: "Camel Cab ← ادخل مبنى Zenumist الشمال ← الدور التاني",
        toKr: "제뉴미스트 연구소 201호 · 203호", toEn: "Magatia Lab Unit 201 & 203",
        npcImg: "assets/npcs/camel_cab.png", npcName: "Camel Cab لـ Magatia",
        text: "كلّم **Camel Cab** ينزلك **Magatia** ← ادخل مبنى **Zenumist (`제뉴미스트`)** في الشمال واطلع البوابة العلوية للممر التاني تدخل **Lab 201 (`201호` بدون Anti-Macro!)** و **203**!"
      }
    ]
  },

  // =========================================================================
  // STAGE 5 (Lv.85 - Lv.120)
  // =========================================================================
  "stage-5#0": {
    fromWhere: "من Sky Nest 2 أو Leafre Town (عند Lv.85+) ← Valley of the Antelope (산양의 골짜기)",
    timeNote: "دقيقتين مشي داخل غابات Minar شرق Leafre!",
    worldMap: "assets/worldmaps/WorldMap050.png",
    worldMapCaption: "من Leafre (نقطة 1) تخرج يمين وتكمل نزول جنوب-شرق (نقطة 4) توصل Valley of the Antelope!",
    steps: [
      {
        fromKr: "하늘 둥지 2 / 리프레", fromEn: "Sky Nest 2 أو Leafre",
        fromMinimap: "assets/maps/sky_nest_2_minimap.png",
        toMinimap: "assets/maps/leafre_minimap.png",
        portalHint: "Return Scroll لـ Leafre (أو انزل من Sky Nest لـ West Border)",
        toKr: "리프레 마을", toEn: "Leafre Town",
        text: "لو أنت في **Sky Nest 2**: استعمل Return Scroll لمدينة **Leafre** (أو انزل لـ Entrance to Sky Nest ثم يمين لـ West Border)."
      },
      {
        fromKr: "리프레 (동쪽 문)", fromEn: "Leafre (البوابة اليمين/السفلى)",
        fromMinimap: "assets/maps/leafre_minimap.png",
        toMinimap: "assets/maps/antelope_valley_minimap.png",
        portalHint: "انزل غابة Minar يمين تحت عبر Crossroad → Valley of the Antelope",
        toKr: "산양의 골짜기 (버크 & 듀얼 버크)", toEn: "Valley of the Antelope (Ilbi!)",
        text: "امشي في غابة Minar **تحت-يمين** من Leafre عبر West/East Forest حتى **Valley of the Antelope (`산양의 골짜기`)** (ضعف ثلج + Ilbi!)."
      }
    ]
  },

  "stage-5#1": {
    fromWhere: "من Valley of the Antelope أو Leafre Town (لو حابب جروب/بارتي) ← Forest of Crossroad (숲갈)",
    timeNote: "خريطة أو اتنين في غابة Minar!",
    steps: [
      {
        fromKr: "산양의 골짜기 / 리프레", fromEn: "Valley of the Antelope أو Leafre",
        fromMinimap: "assets/maps/valley_antelope_minimap.png",
        toMinimap: "assets/maps/forest_crossroad_minimap.png",
        portalHint: "اطلع يسار/فوق من Antelope Valley (أو يمين تحت من Leafre)",
        toKr: "숲의 갈림길 (숲갈 — بارتي 2.45M/hr)", toEn: "Forest: Crossroad (숲갈)",
        text: "لو أنت في **Valley of the Antelope**: اخرج من البوابة **اليسار/العلوية** ترجع مباشرة لـ **Forest: Crossroad (`숲의 갈림길`)** وانضم لبارتي في الدور التاني والتالت!"
      }
    ]
  },

  "stage-5#2": {
    fromWhere: "من أي مدينة (Leafre / Orbis / Victoria) عند Lv.85–118 ← ماليزيا: Baichrola (87) & Gallopera (94)",
    timeNote: "Spinel بـ 3,000 ميزو + 5 دقايق مشي يمين لـ Kampung ثم تحت",
    worldMap: "assets/worldmaps/WorldMap166.png",
    worldMapCaption: "خريطة ماليزيا كاملة: بتنزل عند Spinel في Trend Zone (1) ← تمشي يمين لـ Kampung (3) ← تنزل للـ Theme Park 3 (4) و Spooky World Ent (5)!",
    steps: [
      {
        fromKr: "리프레 / أي مدينة", fromEn: "Leafre (أو أي مدينة فيها Spinel)",
        fromMinimap: "assets/maps/leafre_minimap.png",
        toMinimap: "assets/maps/malaysia_trend_minimap.png",
        portalHint: "كلّم Spinel (3,000 ميزو) ← Malaysia (말레이시아)",
        toKr: "트렌드 존 메트로폴리스", toEn: "Trend Zone Metropolis",
        npcImg: "assets/npcs/spinel.png", npcName: "Spinel (بـ 3,000 ميزو)",
        text: "في وسط **Leafre** (أو أي مدينة) كلّم **Spinel (`스피넬`)** ← ادفع 3,000 ميزو واختار **Malaysia (`말레이시아`)** تنزل في مدينة **Trend Zone Metropolis**."
      },
      {
        fromKr: "트렌드 존 → 캄풍 마을", fromEn: "Trend Zone → Kampung Village",
        fromMinimap: "assets/maps/malaysia_trend_minimap.png",
        toMinimap: "assets/maps/malaysia_spooky_ent_minimap.png",
        portalHint: "امشي يمين 5 خرائط (Muddy Banks) لـ Kampung ← انزل يمين تحت",
        toKr: "판타지 테마파크 3 / 스푸키 월드 입구", toEn: "Theme Park 3 (Baichrola) & Spooky Ent. (Gallopera)",
        text: "امشي **يمين 5 خرائط** عبر Muddy Banks 1→2→3 توصل **Kampung Village** ← من يمين Kampung انزل لتحت (**Hibiscus Road**) وكمّل **يسار** توصل **Fantasy Theme Park 3** (`Baichrola`) ومن نهايته لـ **Spooky World Entrance** (`Gallopera Lv.94`)!"
      }
    ],
    extraShot: "assets/blog/1610_1.png",
    extraCaption: "صورة قرية Kampung Village (السفر بالرجوع عند Spinel وإكمال السكة لبوابة Hibiscus من اليمين)"
  },

  "stage-5#3": {
    fromWhere: "من ماليزيا (Spooky World / Kampung) أو Leafre عند Lv.100–120 ← Deep Sea Gorge 2 (Squids) & Fire & Darkness Left 2",
    timeNote: "Spinel للرجوع + Aquarium أو غابة Fire في Leafre",
    worldMap: "assets/worldmaps/WorldMap040.png",
    worldMapCaption: "للـ Squids: من Aquarium (1) تخرج يمين تحت لـ East Sea → Deep Sea Gorge 1 (2) → 2 (3)!",
    steps: [
      {
        fromKr: "말레이시아 → 오르비스 → 아쿠아리움", fromEn: "Malaysia → Orbis → Aquarium",
        fromMinimap: "assets/maps/malaysia_kampung_minimap.png",
        toMinimap: "assets/maps/dangerous_gorge_2_minimap.png",
        portalHint: "Spinel يرجّعك ← Orbis Tower B2 ← Aquarium ← أقصى اليمين تحت",
        toKr: "위험한 바다 협곡 2 (오징어 초입)", toEn: "Deep Sea Gorge 2 (Squids 100+)",
        npcImg: "assets/npcs/spinel.png", npcName: "Spinel يرجّعك من ماليزيا على طول!",
        text: "لـ **Squids (Deep Sea Gorge 2)**: ارجع بالـ **Spinel** في Kampung لـ **Orbis** ← انزل برج **Orbis Tower B2** لقاع البحر ← امشي للوسط لـ **Aquarium** ← اخرج **أقصى اليمين تحت** لـ East Sea → Gorge 1 → **Deep Sea Gorge 2**!"
      },
      {
        fromKr: "리프레 (بديل النار والظلام)", fromEn: "Leafre → Fire & Darkness",
        fromMinimap: "assets/maps/leafre_minimap.png",
        toMinimap: "assets/maps/fire_darkness_minimap.png",
        portalHint: "من Crossroad شمال-يمين نحو Red/Dark Kentaurus → 좌2",
        toKr: "불과 어둠의 전장 (좌2)", toEn: "Battlefield of Fire & Darkness Left 2",
        text: "لو أنت في **Leafre** وعايز **Fire & Darkness Left 2 (`불어전 좌2`)**: امشي من Crossroad جهة مناطق الـ Kentaurus (**Battlefield of Fire & Darkness**) وخُد المنصة الشمال (`좌2`)!"
      }
    ]
  },

  "stage-5#4": {
    fromWhere: "من Forest of Crossroad / Leafre (بديل 30 غرفة فاضية) ← Round Table of Kentaurus (☆)",
    timeNote: "بوابة شمال يمين من Crossroad ← Battlefield of Fire & Water",
    steps: [
      {
        fromKr: "숲의 갈림길", fromEn: "Forest: Crossroad",
        fromMinimap: "assets/maps/forest_crossroad_minimap.png",
        toMinimap: "assets/maps/round_table_minimap.png",
        portalHint: "الفرع الشمال/يمين لـ Battlefield of Fire & Water ← بوابة ☆ (↑)",
        toKr: "켄타우로스의 원탁 (☆ — 30 غرفة)", toEn: "Round Table Minidungeon (☆)",
        text: "من **Forest: Crossroad** خد البوابة اللي بتطلع **شمال-يمين** لـ **Battlefield of Fire & Water** ومنها اقف في بوابة النجمة **☆ Minidungeon** واضغط `(↑)`! (خليك في دور Red/Black Kentaurus فقط)."
      }
    ]
  },

  // =========================================================================
  // STAGE 6 (Lv.120 - Lv.140)
  // =========================================================================
  "stage-6#0": {
    fromWhere: "من Forest of the Priest (بعد التحول الرابع Lv.120 عند Gritto في Leafre) ← Temple of Time: Road of Regrets 3 & 4",
    timeNote: "تطير بـ Corba في محطة Leafre + تفتح كويستات 999",
    worldMap: "assets/worldmaps/WorldMap080.png",
    worldMapCaption: "مسار Temple of Time: من Corba لمدخل الوقت (1) ← Three Doors (2) ← Memory 1~5 (3) ← Regrets 3·4 (4)!",
    steps: [
      {
        fromKr: "사제의 숲 → 리프레 정거장", fromEn: "Forest of Priest → Leafre Station",
        fromMinimap: "assets/maps/forest_priest_minimap.png",
        toMinimap: "assets/maps/tot_three_doors_minimap.png",
        portalHint: "Return Scroll لـ Leafre ← أقصى يمين المحطة عند Corba",
        toKr: "시간의 신전: 세 개의 문", toEn: "Temple of Time (Three Doors)",
        npcImg: "assets/npcs/corba.png", npcName: "التنين Corba في محطة Leafre (لازم تكون Lv.90+)",
        text: "أول ما تخلص الـ 4th Job عند **Gritto**: استعمل Return Scroll لـ **Leafre** ← امشي **أقصى يمين محطة السفينة** وكلم التنين **Corba (`코르바`)** يحولك ويطيرك في السماء لـ **Temple of Time: Three Doors**!"
      },
      {
        fromKr: "세 개의 문 → 추억 1~5", fromEn: "Three Doors → Memory 1~5 → Regrets 3·4",
        fromMinimap: "assets/maps/tot_memory_1_minimap.png",
        toMinimap: "assets/maps/tot_regrets_3_minimap.png",
        portalHint: "خلّص كويستات 333 Memory عند Temple Keeper ← بوابة Regrets يمين فوق",
        toKr: "후회의 길 3 · 4 (143 Magic Acc!)", toEn: "Road of Regrets 3 & 4",
        text: "من **Three Doors** ادخل الباب الأزرق (**Memory Lane 1→5**) وخلص كويستات قتل 333 لكل خريطة (أو استخدم Mystic Door / Hidden Portals لو مخلصهم من Lv.90!) ← بعد تسليم Memory 5 بتفتح بوابة **Road of Regrets 1 → 2 → 3 → 4** (دقة Regrets 3 المطلوبة = **143 Magic Acc**)!"
      }
    ],
    extraShot: "assets/blog/1375_3.png",
    extraCaption: "قبل السفر بـ Corba: أتأكد إنك أخدت Arch Mage (Ice/Lightning) + Blizzard من Gritto جوه Forest of the Priest!"
  },

  "stage-6#1": {
    fromWhere: "من Temple of Time / Leafre (لو معاك Big Bang Lv.20 + 940 M.ATT) ← Deep Sea Gorge 2 (깊바협2!)",
    timeNote: "رجوع من Corba لـ Leafre ← سفينة Orbis ← Aquarium",
    worldMap: "assets/worldmaps/WorldMap040.png",
    worldMapCaption: "نفس طريق Aqua Road: انزل من Orbis لـ Aquarium (1) ثم البوابة يمين تحت → Gorge 1 (2) → Deep Sea Gorge 2 (3)!",
    steps: [
      {
        fromKr: "시간의 신전 / 리프레", fromEn: "Temple of Time → Leafre → Orbis",
        fromMinimap: "assets/maps/tot_regrets_3_minimap.png",
        toMinimap: "assets/maps/aquarium_minimap.png",
        portalHint: "ارجع Leafre (Three Doors ← Corba) ← سفينة Orbis ← برج B2",
        toKr: "오르비스 탑 B2 → 아쿠아리움", toEn: "Orbis Tower B2 → Aquarium",
        text: "ارجع لمدينة **Leafre** (عن طريق Three Doors/Corba أو VIP Teleport Rock على لاعب في Aquarium) ← اركب سفينة **Orbis** وانزل **Orbis Tower B2** لقاع البحر ← امشي للوسط لمدينة **Aquarium**."
      },
      {
        fromKr: "아쿠아리움", fromEn: "Aquarium (يمين تحت)",
        fromMinimap: "assets/maps/aquarium_minimap.png",
        toMinimap: "assets/maps/dangerous_gorge_2_minimap.png",
        portalHint: "أقصى يمين تحت ← East Sea Fork ← Gorge 1 → Gorge 2",
        toKr: "깊은 바다 협곡 2 (깊바협2)", toEn: "Deep Sea Gorge 2 (BB 20 + 940 M.ATT)",
        text: "من مدينة **Aquarium** اخرج **أقصى اليمين من الأسفل** لـ **East Sea** ← انزل البوابة السفلية لـ **Dangerous Sea Gorge 1** ← كمّل للبوابة الأخيرة تدخل **Deep Sea Gorge 2 (`깊바협2`)** لبارتي الـ Gobies!"
      }
    ]
  },

  "stage-6#2": {
    fromWhere: "من Road of Regrets 4 (بعد تصفية كويستاتها و Dodo) أو Leafre ← Road to Oblivion 1·2 & Restoring Memory (☆)",
    timeNote: "مواصلة داخل ToT بعد Dodo، أو من غابة التنانين في Leafre",
    steps: [
      {
        fromKr: "후회의 길 4 → 잊혀진 회랑", fromEn: "Regrets 4 → Broken Corridor (Dodo)",
        fromMinimap: "assets/maps/tot_regrets_4_minimap.png",
        toMinimap: "assets/maps/tot_oblivion_2_minimap.png",
        portalHint: "كمل لـ Regrets 5 (Dodo) ← بعد الموافقة ادخل Oblivion 1 → 2",
        toKr: "망각의 길 1 · 2 (ضعف ثلج!)", toEn: "Road to Oblivion 1 & 2",
        text: "لـ **Oblivion 1·2**: من **Regrets 4** كمل يمين لـ **Regrets 5** (اقتل البوس **Dodo** واكمل الكويست عند Record Keeper عشان يديك تصريح العبور!) ← تدخل **Road to Oblivion 1 → 2** (أو من الـ Hidden Portal في أعلى Three Doors بمجرد الفتح!)."
      },
      {
        fromKr: "리프레 (غابة التنانين)", fromEn: "Leafre → Left Behind Dragon Nest",
        fromMinimap: "assets/maps/left_behind_minimap.png",
        toMinimap: "assets/maps/restoring_memory_minimap.png",
        portalHint: "من غابة التنانين شرق Leafre لـ Left Behind ← اضغط ↑ على ☆",
        toKr: "부활하는 기억 (☆ — 30 غرفة دائمة)", toEn: "Restoring Memory (☆ في Leafre!)",
        text: "تنبيه مهم: **Restoring Memory (☆)** موجودة في **Leafre** مش في Temple of Time! من **Leafre** امشي شرق في خرائط التنانين لحد **Left Behind Dragon Nest (`남겨진 용의 둥지`)** واضغط `(↑)` على بوابة **☆ Minidungeon**!"
      }
    ]
  },

  "stage-6#3": {
    fromWhere: "من أي مدينة (بعد Lv.132+ للـ Bosses والـ Raids الجديدة 27 نوفمبر) ← Neo Tokyo Part 1",
    timeNote: "Spinel بـ 3,000 ميزو → Mushroom Shrine (Zipangu)",
    worldMap: "assets/worldmaps/WorldMap161.png",
    worldMapCaption: "Spinel بينزلك عند Mushroom Shrine في Zipangu — ومن هناك تتكلم مع Asia تدخلك منطقة Neo Tokyo!",
    steps: [
      {
        fromKr: "리프레 / أي مدينة", fromEn: "أي مدينة بها Spinel",
        fromMinimap: "assets/maps/leafre_minimap.png",
        toMinimap: "assets/maps/showa_minimap.png",
        portalHint: "كلّم Spinel (3,000 ميزو) ← اختار Zipangu / Mushroom Shrine",
        toKr: "지팡구: 버섯신사 (Asia → Neo Tokyo)", toEn: "Mushroom Shrine → Neo Tokyo 1",
        npcImg: "assets/npcs/spinel.png", npcName: "Spinel (3,000 ميزو لـ Zipangu)",
        text: "في أي مدينة كلّم **Spinel (`스피넬`)** وادفع **3,000 ميزو** واختار **Zipangu / Mushroom Shrine (`일본 - 버섯신사`)** ← ثم كلّم NPC **Asia (`아시아`)** لدخول مهام و Raids **Neo Tokyo Part 1** عند Lv.132–143+!"
      }
    ]
  },

  // =========================================================================
  // STAGE 7 (Lv.140 - Lv.200)
  // =========================================================================
  "stage-7#0": {
    fromWhere: "من Road to Oblivion 1·2 (أو Three Doors) عند Lv.140+ ← Oblivion 2·4 & Beyond Memory (☆)",
    timeNote: "بوابة مخفية من Three Doors أو مشي من Oblivion 1→4",
    worldMap: "assets/worldmaps/WorldMap080.png",
    worldMapCaption: "مسارك للأندجيم (نقطة 5→6): من Oblivion 1→2→3 توصل Oblivion 4 وبوابة ☆ Beyond Memory (تحتاج 172 دقة سحرية)!",
    steps: [
      {
        fromKr: "망각의 길 1·2 / 세 개의 문", fromEn: "Oblivion 1·2 أو Three Doors",
        fromMinimap: "assets/maps/tot_oblivion_1_minimap.png",
        toMinimap: "assets/maps/tot_oblivion_4_minimap.png",
        portalHint: "كمل يمين 2→3→4 (أو Hidden Portal العلوي في Three Doors)",
        toKr: "망각의 길 4 (망4 — 172 Magic Acc!)", toEn: "Road to Oblivion 4 (Chief Oblivion)",
        npcImg: "assets/npcs/corba.png", npcName: "اختصار: Hidden Portal الدور العلوي في Three Doors أو VIP Rock",
        text: "من **Oblivion 1→2** كمل البوابات اليمين لـ **Oblivion 3 → Oblivion 4 (`망각의 길 4`)** (أو استخدم البوابة المخفية للدور التالت جوه Three Doors بمجرد فتحها — واتأكد معاك **172+ Magic Acc** قبل الدخول!)."
      },
      {
        fromKr: "망각의 길 4", fromEn: "Inside Oblivion 4",
        fromMinimap: "assets/maps/tot_oblivion_2_minimap.png",
        toMinimap: "assets/maps/tot_oblivion_4_minimap.png",
        portalHint: "اقف على بوابة ☆ Minidungeon في Oblivion 4 واضغط ↑",
        toKr: "기억이 닿지 않는 곳 (☆ — حتى Lv.200!)", toEn: "Beyond Memory (☆ Minidungeon)",
        text: "لو لقيت **Oblivion 4** زحمة أو عايز خريطة خاصة 100% للـ End-Game لحد **Lv.200**: اقف على بوابة **☆ Minidungeon** المضيئة (**`기억이 닿지 않는 곳 ☆`**) واضغط `(↑)`!"
      }
    ],
    extraShot: "assets/blog/1610_3.png",
    extraCaption: "نفس شكل بوابة ☆ المضيئة — اضغط (↑) جوه Oblivion 4 للدخول لـ Beyond Memory ☆!"
  },

  "stage-7#1": {
    fromWhere: "من Oblivion 4 / Temple of Time (لو عايز Big Bang 30 هادي بمصاريف MP قليلة) ← Deep Sea Gorge 2",
    timeNote: "Return + Corba ← Leafre ← Orbis ← Aquarium (أو Teleport Rock!)",
    worldMap: "assets/worldmaps/WorldMap040.png",
    worldMapCaption: "Aqua Road (WorldMap040): من Aquarium (1) تخرج يمين تحت لـ Deep Sea Gorge 1 (2) → 2 (3)!",
    steps: [
      {
        fromKr: "망각의 길 4 → 리프레", fromEn: "Oblivion 4 → Leafre Town",
        fromMinimap: "assets/maps/tot_oblivion_4_minimap.png",
        toMinimap: "assets/maps/aquarium_minimap.png",
        portalHint: "Three Doors + Corba يرجعك Leafre ← سفينة Orbis ← برج B2",
        toKr: "리프레 → 오르비스 → 아쿠아리움", toEn: "Leafre → Orbis → Aquarium",
        text: "اطلع من ToT عبر **Three Doors → Corba** لـ **Leafre** ← اركب سفينة **Orbis** وانزل **Orbis Tower B2** لـ **Aquarium** (أو استعمل **Teleport Rock** على زميلك في البارتي هناك في ثانية!)."
      },
      {
        fromKr: "아쿠아리움", fromEn: "Aquarium Town",
        fromMinimap: "assets/maps/aquarium_minimap.png",
        toMinimap: "assets/maps/dangerous_gorge_2_minimap.png",
        portalHint: "يمين تحت من Aquarium ← Gorge 1 ← Deep Sea Gorge 2",
        toKr: "위험한 바다 협곡 2 (깊바협2 — BB 30)", toEn: "Deep Sea Gorge 2 (Big Bang 30)",
        text: "اخرج **أقصى اليمين تحت** في **Aquarium** ← **East Sea** ← **Gorge 1** ← **Deep Sea Gorge 2 (`깊바협2`)** وتمتع بـ Big Bang 20/30 بـ 940+ M.ATT مع بارتي هادي بدون حرق Elixir!"
      }
    ]
  },

  "stage-7#2": {
    fromWhere: "من Oblivion 4 (أو من Leafre لو هتفارم ☆ Newt / Restoring Memory) ← Oblivion 5 (Lyka!) & Leafre Minidungeons",
    timeNote: "بوابة يمين من Oblivion 4 ← 5، أو شرق التنانين في Leafre",
    worldMap: "assets/worldmaps/WorldMap050.png",
    worldMapCaption: "خريطة Leafre (نقطة 5 فوق): في غابة التنانين تلاقي Restoring Memory ☆ (Left Behind) و Newt Zone ☆!",
    steps: [
      {
        fromKr: "망각의 길 4", fromEn: "Road to Oblivion 4",
        fromMinimap: "assets/maps/tot_oblivion_4_minimap.png",
        toMinimap: "assets/maps/tot_oblivion_5_render.png",
        portalHint: "البوابة اليمين/العلوية بعد استلام تصريح Oblivion 4 → 5",
        toKr: "망각의 길 5 (라이카 — Lyka!)", toEn: "Road to Oblivion 5 (Boss Lyka + Chaos 60%)",
        text: "للبوس **Lyka (라이카)** و **Mastery Books / Chaos 60%**: من **Oblivion 4** (بعد كويست الـ 333) ادخل البوابة اليمين/العلوية توصل **Oblivion 5 (`망5`)**."
      },
      {
        fromKr: "리프레 (غابات التنانين)", fromEn: "Leafre → Dragon Forests",
        fromMinimap: "assets/maps/left_behind_minimap.png",
        toMinimap: "assets/maps/newt_zone_minimap.png",
        portalHint: "Left Behind لـ Restoring ☆ | أو Destroyed Nest لـ Newt Zone ☆",
        toKr: "부활하는 기억 (☆) / 뉴트 보호구역 (☆)", toEn: "Restoring Memory ☆ & Newt Protected Zone ☆",
        text: "للميني دنجن المربح في **Leafre**: اخرج من غابة التنانين يمين فوق لـ **Left Behind Dragon Nest** واضغط `(↑)` على **Restoring Memory ☆**، أو كمّل يمين لـ **Destroyed Nest** للدخول لـ **Newt Protected Zone (`뉴트 보호구역 ☆`)**!"
      }
    ]
  }
};
