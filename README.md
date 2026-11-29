# دليل Ice/Lightning Arch Mage الكامل — MapleLand 2.0 (Lv.0 → Lv.200)

دليل تفاعلي كامل **باللهجة المصرية** لتلفيل ساحر الثلج والبرق (`아크메이지(썬,콜)` / Ice/Lightning Mage) في سيرفر **MapleLand 2.0** استناداً لأحدث بيانات مدونة [`tamagotch.tistory.com`](https://tamagotch.tistory.com/category/Game/%EB%A9%94%EC%9D%B4%ED%94%8C%EB%9E%9C%EB%93%9C) (مُحدّث حتى **29 نوفمبر 2026**).

## المميزات الموجودة في الدليل

- **8 مراحل تلفيل كاملة (Lv.0 → Lv.200):**
  - بداية مبكرة عند **Lv.8** في Ellinia (عشان نقط `Improved MaxMP Increase` من بدري!).
  - مسارات 1st Job (`67 SP`), 2nd Job (`121 SP` Thunderbolt Meta), 3rd Job (`151 SP` Element Amp 150% + Ice Strike), و 4th Job (`Blizzard`, `Ifrit` بعد `Ice Demon 5`, `Chain Lightning`, `Big Bang 20`, و `Maple Warrior 19 = 20`).
  - كل خريطة صيد معاها صورة الخريطة الفعلية، الميني ماب، بوابات الـ Minidungeon (`☆`)، وحواجز الـ M.ATT الفعلية (`하둥2 626+`, `빨코2 650+`, `깊바협2 940+ + Big Bang 20`).
- **أطلس التنقل بين القارات والخرائط (بالصور والتفصيل):**
  - Victoria Island (VIP Cab + تاجر السحرة السري **Elmos**).
  - Orbis / El Nath (`20F→1F`, Bullet Taxi 45k, Sharp Cliff 2).
  - Ludibrium / Eos Tower (**Mirgel 44F** خصم + Secret Spell Scroll) / Helios Tower / Omega.
  - Nihal Desert (Ariant → Magatia Camel Cab) & Aqua Road (`깊바협2` / Herb Town `빨코2·3`).
  - Leafre (Sky Nest 2 / Antelope / Forest of the Priest) & **Temple of Time (`후3·4 / 망1·2·4`)**.
  - **Spinel World Tour**: ماليزيا (`Baichrola / Gallopera / Targa`) + تايلاند (`+3 Fame`) + **Zipangu / Neo Tokyo Part 1** (تحديث 27 نوفمبر).
- **الجير والـ Scrolls:** مقارنة `All-INT` vs `Normal-INT`، قاعدة `Over-LUK`، جدول الأسلحة الكامل من Wooden Wand لـ **Reverse Aeas Hand (`123 LUK`)**، وأماكن تجار الـ 100% Scrolls بالصور (بما فيهم تعديل 28 أكتوبر على `Earring INT 100% = +1 M.ATT`).
- **سجل المهمات الـ Checklist + جدول Charlie (25 صنف) + طريق الـ Fame (+92 أساسي حتى +137):** محفوظ تلقائياً في `localStorage`.
- **حاسبات وأدوات تفاعلية للساحر:**
  1. حاسبة الـ EXP من `Lv.1` إلى `Lv.200` مبنية على خرائط التلفيل الدائمة في MapleLand 2.0.
  2. حاسبة تحويل `All-INT → Normal-INT` وحساب الـ `Base LUK` الصافي مع `Horntail (+22)` + `Naricain (+5)` + `MW 19`.
  3. حاسبة دقة السحر (`Magic Accuracy 2.0`: `143` لـ Regrets 3 و `172` لـ Oblivion 4).
  4. حاسبة اختبار الـ 5/10 دقائق ومعادلة وقت الانتظار `w/60` + مقارنات البارتي والـ Leech.
  5. بنك الـ 60 سؤال لامتحان التحول التالت (`Holy Stone`) ببحث فوري بالعربي والكوري.

## التشغيل محلياً

```bash
cd "d:\level up ice mage"
python -m http.server 8080
```

ثم افتح المتصفح على `http://localhost:8080`.
