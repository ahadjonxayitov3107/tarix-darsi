// 9-sinf. O'zbekiston tarixi — I bo'lim: Shayboniylar davri (§1–9)
COURSES["9-uzb"].topics.push(
{
  id: 1, num: "1–2",
  title: ["Политическая обстановка в Дашти Кипчаке и Мавераннахре", "Dashti Qipchoq va Movarounnahrdagi siyosiy vaziyat"],
  sub: ["Абулхайрхан, Темуриды и Бабур", "Abulxayrxon, Temuriylar va Bobur"],
  slides: [
    { type: "person", name: ["Абулхайрхан", "Abulxayrxon"], years: "1412–1468", role: ["Хан узбекского улуса (Восточный Дашти Кипчак)", "O'zbek ulusi xoni (Sharqiy Dashti Qipchoq)"], look: { hat: "fur", beard: "long", robe: "#2f4f6f", robe2: "#c9a227", hair: "#2a2018", beardColor: "#2a2018" }, facts: [
      ["Из рода Шейбана — пятого сына Джучи, старшего сына Чингисхана; отсюда имя династии Шейбанидов.", "Chingizxonning to'ng'ich o'g'li Jo'chining beshinchi o'g'li Shayban avlodidan; Shayboniylar nomi shundan."],
      ["Рано осиротел; в 16 лет попал в плен, освобождён мангытскими биями; объединил улус при поддержке 200 полководцев.", "Erta yetim qolgan; 16 yoshida asir tushib, mang'it biylari qarori bilan ozod bo'lgan; 200 sarkarda madadi bilan ulusni birlashtirgan."],
      ["1428 — взял Туру (Сибирское ханство); 1430 — ненадолго Хорезм; 1446 — Сыгнак, Аккурган, Узген; столица — Сыгнак.", "1428 — Turani (Sibir xonligi) oldi; 1430 — qisqa muddat Xorazmni; 1446 — Sig'noq, Oqqo'rg'on, O'zgan; poytaxt — Sig'noq."],
      ["Женился на Рабии Султан-бегим, дочери Улугбека; их сын Кучкунджи 20 лет правил в Бухаре.", "Ulug'bekning qizi Robiya Sulton begimga uylangan; o'g'li Ko'chkunchi 20 yil Buxoroda hukm surgan."]
    ]},
    { type: "map", title: ["Государство Абулхайрхана", "Abulxayrxon davlati"], steps: [
      { view: [50, 36, 82, 60], year: "1428", text: ["Столица — Тура в Западной Сибири.", "Poytaxt — G'arbiy Sibirdagi Tura."], marks: [{ c: "tura", t: ["Тура", "Tura"] }] },
      { view: [50, 36, 82, 60], year: "1446", text: ["Взяты города Темуридов на Сырдарье; столица перенесена в Сыгнак.", "Sirdaryodagi Temuriylar shaharlari olindi; poytaxt Sig'noqqa ko'chirildi."], marks: [{ c: "signoq", t: ["Сыгнак", "Sig'noq"] }], routes: [["tura", "signoq"]] },
      { view: [50, 36, 82, 60], year: "1465–1466", text: ["Бежавшие султаны Гирей и Джанибек в Чуйской долине основали Казахское ханство. Владения хана — от Яика до Балхаша.", "Qochgan sultonlar Girey va Jonibek Chu vodiysida Qozoq xonligini tuzdi. Xon yerlari — Yoyiqdan Balxashgacha."], marks: [{ c: "talas", t: ["Казахское ханство", "Qozoq xonligi"] }] }
    ]},
    { type: "timeline", title: ["Темуриды во второй половине XV века", "XV asr ikkinchi yarmida Temuriylar"], events: [
      { y: ["После Улугбека", "Ulug'bekdan keyin"], t: ["Абу Саид с помощью Абулхайрхана занял трон Самарканда", "Abu Said Abulxayrxon yordamida Samarqand taxtini egalladi"] },
      { y: "1457", t: ["Абу Саид взял Герат и объединил обе части державы", "Abu Said Hirotni olib, davlatning ikki qismini birlashtirdi"] },
      { y: "1469", t: ["Хусейн Байкара занял Герат — держава разделилась на две части", "Husayn Boyqaro Hirotni egalladi — davlat ikkiga bo'lindi"] },
      { y: "1494", t: ["Умаршейх умер; правителем Ферганы стал 12-летний Бабур", "Umarshayx vafot etdi; Farg'ona hukmdori 12 yoshli Bobur bo'ldi"] },
      { y: "1497", t: ["Бабур после 7 месяцев осады взял Самарканд, но мятеж в Андижане заставил уйти", "Bobur 7 oylik qamaldan so'ng Samarqandni oldi, ammo Andijondagi isyon sabab ketdi"] }
    ]},
    { type: "person", name: ["Захириддин Мухаммад Бабур", "Zahiriddin Muhammad Bobur"], years: "1483–1530", role: ["Поэт, историк, полководец, основатель династии Бабуридов в Индии", "Shoir, tarixchi, sarkarda, Hindistondagi Boburiylar sulolasi asoschisi"], look: { hat: "turban", beard: "short", robe: "#1f5a4a", robe2: "#d4af37", hair: "#2b1d12", beardColor: "#2b1d12" }, facts: [
      ["Родился 14 февраля 1483 г. в Андижане; мать Кутлуг Нигар-ханум — дочь ташкентского Юнус-хана.", "1483-yil 14-fevralda Andijonda tug'ilgan; onasi Qutlug' Nigorxonim — Toshkent hokimi Yunusxonning qizi."],
      ["1501: после 4 месяцев осады и голода покинул Самарканд; 1504 — с 200–300 воинами через Гиссарские горы ушёл в Афганистан, взял Кабул и Газни.", "1501: 4 oylik qamal va ochlikdan so'ng Samarqandni tark etdi; 1504 — 200–300 navkar bilan Hisor tog'lari orqali Afg'onistonga o'tib, Kobul va G'aznani oldi."],
      ["«Бабур-наме» начал писать в 1518–1519 гг.; 119 газелей, 209 рубаи; переписывался с Навои; «Мубайин» (1521) — наставление сыновьям.", "«Boburnoma»ni 1518–1519-yillarda yoza boshlagan; 119 g'azal, 209 ruboiy; Navoiy bilan yozishgan; «Mubayyin» (1521) — o'g'illariga nasihat."]
    ]},
    { type: "battle", title: ["Битва при Панипате", "Panipat jangi"], year: "1526", place: ["Панипат, Индия", "Panipat, Hindiston"], terrain: "steppe",
      a: { n: ["Бабур (12 тыс.)", "Bobur (12 ming)"], c: "gold", k: "inf" }, b: { n: ["Ибрахим Лоди (100 тыс.)", "Ibrohim Lodi (100 ming)"], c: "red", k: "inf" },
      phases: [
        { t: ["Войско Ибрахима идёт прямо на строй Бабура и, увидев порядок, замедляется.", "Ibrohim qo'shini to'g'ri Bobur safiga yuradi va tartibni ko'rib, sekinlashadi."], a: [[40, 30], [40, 45], [40, 60]], b: [[140, 20], [140, 35], [140, 50], [140, 65]] },
        { t: ["Пушки Устада Али Кули и Мустафы бьют из центра; отряды обхода заходят в тыл.", "Ustod Ali Quli va Mustafo zambaraklari markazdan o'q uzadi; aylanma otryadlar ortga o'tadi."], a: [[50, 30], [45, 45], [50, 60]], b: [[100, 25], [100, 40], [100, 55], [100, 70]], fx: "clash" },
        { t: ["Враг окружён и засыпан стрелами. К полудню 100-тысячное войско разбито; Бабур взял Дели.", "Dushman qurshovda qolib, o'qqa tutiladi. Tushgacha 100 minglik qo'shin tor-mor bo'ldi; Bobur Dehlini oldi."], a: [[80, 30], [75, 45], [80, 60]], b: [[150, 20], [150, 70], null, null], fx: "fleeB" }
      ]
    },
    { type: "relic", kind: "kitob", name: ["«Бабур-наме»", "«Boburnoma»"], what: ["Мемуары Бабура с миниатюрами", "Boburning miniatyurali xotiralari"], facts: [
      ["Рассказ о жизни, походах, городах, природе Мавераннахра, Афганистана и Индии.", "Movarounnahr, Afg'oniston va Hindistonning hayoti, yurishlari, shaharlari, tabiati haqida."],
      ["Описание Панипата: «Призыв к бою — когда солнце поднялось на высоту копья… к полудню враги были побеждены».", "Panipat tasviri: «Quyosh nayza bo'yi ko'tarilganda jangga chorlandi… tushga borib dushman yengildi»."]
    ]}
  ],
  recap: [
    { h: ["1446", "1446"], t: ["Столица Абулхайрхана — Сыгнак.", "Abulxayrxon poytaxti — Sig'noq."] },
    { h: ["1526", "1526"], t: ["Панипат: Бабур взял Дели.", "Panipat: Bobur Dehlini oldi."] }
  ],
  qa: [
    { q: ["Откуда название «Шейбаниды»?", "«Shayboniylar» nomi qayerdan?"], a: ["От Шейбана, пятого сына Джучи-хана.", "Jo'chixonning beshinchi o'g'li Shaybandan."] },
    { q: ["Почему народ не поддержал Бабура в Фергане в 1501–1504 гг.?", "1501–1504-yillarda xalq nega Boburni qo'llamadi?"], a: ["Устал от бесконечных войн Темуридов и тяжёлых налогов.", "Temuriylarning tinimsiz urushlari va og'ir soliqlardan charchagan edi."] },
    { q: ["Почему Бабура помнят как талантливого полководца?", "Nega Bobur iste'dodli sarkarda sifatida eslanadi?"], a: ["Под Панипатом 12 тыс. разбили 100 тыс. благодаря порядку, пушкам и обходу.", "Panipatda 12 ming kishi tartib, zambarak va aylanib o'tish tufayli 100 mingni yengdi."] }
  ],
  quiz: [
    { q: ["Где родился Бабур?", "Bobur qayerda tug'ilgan?"], o: [["Самарканд", "Samarqand"], ["Андижан", "Andijon"], ["Кабул", "Kobul"], ["Герат", "Hirot"]], a: 1 },
    { q: ["Кто основал Казахское ханство?", "Qozoq xonligiga kim asos solgan?"], o: [["Гирей и Джанибек", "Girey va Jonibek"], ["Абулхайрхан", "Abulxayrxon"], ["Абу Саид", "Abu Said"], ["Юнус-хан", "Yunusxon"]], a: 0 },
    { q: ["Сколько лет было Бабуру, когда он стал правителем?", "Bobur hukmdor bo'lganda necha yoshda edi?"], o: ["10", "12", "16", "20"], a: 1 },
    { q: ["Кого разбил Бабур при Панипате?", "Bobur Panipatda kimni yengdi?"], o: [["Шейбани-хана", "Shayboniyxonni"], ["Ибрахима Лоди", "Ibrohim Lodini"], ["Шаха Исмаила", "Shoh Ismoilni"], ["Акбара", "Akbarni"]], a: 1 }
  ],
  cards: [
    { f: ["Дашти Кипчак", "Dashti Qipchoq"], b: ["Кипчакская степь", "Qipchoq dashti"] },
    { f: ["Бабуриды", "Boburiylar"], b: ["Династия Бабура в Индии", "Hindistondagi Bobur sulolasi"] },
    { f: ["Рубаи", "Ruboiy"], b: ["Четверостишие (у Бабура — 209)", "To'rtlik (Boburda — 209 ta)"] }
  ],
  order: [["Абулхайрхан берёт Туру", "Abulxayrxon Turani oladi"], ["Столица в Сыгнаке", "Poytaxt Sig'noqda"], ["Бабур — правитель Ферганы", "Bobur — Farg'ona hukmdori"], ["Бабур уходит в Кабул", "Bobur Kobulga ketadi"], ["Панипат", "Panipat"]],
  orderTitle: ["Порядок событий", "Voqealar tartibi"],
  homework: ["Составить инфографику жизни Бабура.", "Bobur hayoti bo'yicha infografika tuzish."]
},
{
  id: 2, num: "3",
  title: ["Установление власти Шейбанидов в Мавераннахре", "Movarounnahrda Shayboniylar hokimiyatining o'rnatilishi"],
  sub: ["Шейбани-хан, Бабур и Абдулла-хан II", "Shayboniyxon, Bobur va Abdullaxon II"],
  slides: [
    { type: "person", name: ["Мухаммад Шейбани-хан", "Muhammad Shayboniyxon"], years: "1451–1510", role: ["Основатель государства Шейбанидов, поэт «Шахбахт»", "Shayboniylar davlati asoschisi, shoir «Shohbaxt»"], look: { hat: "fur", beard: "long", robe: "#5a2a2a", robe2: "#d4af37", hair: "#1e1610", beardColor: "#1e1610" }, facts: [
      ["Внук Абулхайрхана, сын Шах-Будаг Султана; рос под опекой деда и Бай-шейха.", "Abulxayrxonning nabirasi, Shohbudoq Sultonning o'g'li; bobosi va Boyshayx tarbiyasida o'sgan."],
      ["Улус распался в 1468 г., но в 1480 г. он восстановил государство деда.", "Ulus 1468-yilda parchalangan, ammo u 1480-yilda bobosining davlatini tikladi."],
      ["Портрет его написал Камолиддин Бехзод.", "Uning portretini Kamoliddin Behzod chizgan."]
    ]},
    { type: "map", title: ["Походы Шейбани-хана", "Shayboniyxon yurishlari"], steps: [
      { view: [52, 33, 76, 46], year: "1500", text: ["Султан Али Мирза без боя сдал Самарканд; взята Бухара. Бабур в том же году вернул Самарканд.", "Sulton Ali Mirzo Samarqandni jangsiz topshirdi; Buxoro olindi. Bobur shu yili Samarqandni qaytarib oldi."], marks: [{ c: "samarqand", t: ["Самарканд", "Samarqand"] }, { c: "buxoro", t: ["Бухара", "Buxoro"] }] },
      { view: [52, 33, 76, 46], year: "1501", text: ["Битва у Сарипуля на Зарафшане — Бабур разбит; Самарканд снова у Шейбани-хана.", "Zarafshon bo'yidagi Saripul jangi — Bobur yengildi; Samarqand yana Shayboniyxonda."], battles: [{ c: "samarqand" }] },
      { view: [52, 33, 76, 46], year: "1503", text: ["На Сырдарье разбито войско Махмуд-хана, Бабура и калмыков.", "Sirdaryo bo'yida Mahmudxon, Bobur va qalmoqlar qo'shini tor-mor etildi."], battles: [{ c: "toshkent" }] },
      { view: [52, 33, 76, 46], year: "1505–1509", text: ["Ургенч, Балх, Герат, Мешхед, Астрабад — держава от Сырдарьи до Хорасана.", "Urganch, Balx, Hirot, Mashhad, Astrobod — Sirdaryodan Xurosongacha davlat."], marks: [{ c: "urganch", t: ["Ургенч", "Urganch"] }, { c: "balx", t: ["Балх", "Balx"] }, { c: "hirot", t: ["Герат", "Hirot"] }, { c: "mashhad", t: ["Мешхед", "Mashhad"] }], routes: [["samarqand", "balx", "hirot", "mashhad"]] },
      { view: [52, 33, 76, 46], year: "1510", text: ["Битва при Мерве: Шейбани-хан погиб в бою с шахом Исмаилом Сефевидом.", "Marv jangi: Shayboniyxon Safaviy shoh Ismoil bilan jangda halok bo'ldi."], battles: [{ c: "marv" }] },
      { view: [52, 33, 76, 46], year: "1511–1512", text: ["Бабур в союзе с шахом Исмаилом взял Гиссар, Бухару, Самарканд; но в ноябре 1512 г. разбит при Гиждуване и ушёл в Кабул навсегда.", "Bobur shoh Ismoil bilan ittifoqda Hisor, Buxoro, Samarqandni oldi; ammo 1512-yil noyabrda G'ijduvonda yengilib, Kobulga butunlay ketdi."], battles: [{ c: "gijduvon" }], routes: [["kobul", "hisor", "samarqand"]] }
    ]},
    { type: "timeline", title: ["Шейбаниды после Шейбани-хана", "Shayboniyxondan keyingi Shayboniylar"], events: [
      { y: "1533", t: ["Убайдулла-хан прекратил распри, дважды отбил Герат; столица перенесена из Самарканда в Бухару — Бухарское ханство", "Ubaydullaxon nizolarni to'xtatdi, Hirotni ikki marta qaytardi; poytaxt Samarqanddan Buxoroga ko'chirildi — Buxoro xonligi"] },
      { y: ["Двоевластие", "Ikki hokimiyatlilik"], t: ["В Бухаре — Абдулазиз-хан, в Самарканде — Абдулла-хан I и Абдуллатиф-хан", "Buxoroda — Abdulazizxon, Samarqandda — Abdullaxon I va Abdullatifxon"] },
      { y: "1557", t: ["Абдулла-хан II взял Бухару; затем объединил Балх, Самарканд, Ташкент, Фергану, Бадахшан, Хорасан, Хорезм", "Abdullaxon II Buxoroni oldi; so'ng Balx, Samarqand, Toshkent, Farg'ona, Badaxshon, Xuroson, Xorazmni birlashtirdi"] },
      { y: "1598", t: ["Смерть Абдулла-хана II; сын Абдулмумин правил полгода; последний Шейбанид — Пир Мухаммад-хан II", "Abdullaxon II vafoti; o'g'li Abdulmo'min yarim yil hukm surdi; so'nggi Shayboniy — Pirmuhammadxon II"] }
    ]},
    { type: "points", title: ["Книги эпохи", "Davr kitoblari"], items: [
      { h: ["«Абдулла-наме»", "«Abdullanoma»"], t: ["Хафиз Таниш Бухари (1584–1589).", "Hofiz Tanish Buxoriy (1584–1589)."] },
      { h: ["«Хафт иклим»", "«Haft iqlim»"], t: ["Амин Ахмад Рази (1593–1594).", "Amin Ahmad Roziy (1593–1594)."] },
      { h: ["«Тазкират уш-шуаро»", "«Tazkirat ush-shuaro»"], t: ["Мутриби, с картой мира (около 1593–1595).", "Mutribiy, dunyo xaritasi bilan (taxm. 1593–1595)."] },
      { h: ["Абдулла-хан II — поэт", "Abdullaxon II — shoir"], t: ["Писал на узбекском и персидском под псевдонимом «Хан».", "O'zbek va fors tillarida «Xon» taxallusi bilan yozgan."] }
    ]}
  ],
  recap: [
    { h: ["1510", "1510"], t: ["Гибель Шейбани-хана при Мерве.", "Shayboniyxonning Marvda halok bo'lishi."] },
    { h: ["1533", "1533"], t: ["Столица — Бухара.", "Poytaxt — Buxoro."] }
  ],
  qa: [
    { q: ["Почему самаркандцы были недовольны союзом Бабура с шахом Исмаилом?", "Samarqandliklar nega Boburning shoh Ismoil bilan ittifoqidan norozi bo'lgan?"], a: ["Сефевиды были шиитами, а население — суннитами.", "Safaviylar shia edi, aholi esa sunniy."] },
    { q: ["Что усилило мощь Шейбани-хана?", "Shayboniyxon qudratini nima oshirdi?"], a: ["Объединение земель от Сырдарьи до Хорасана в одно государство.", "Sirdaryodan Xurosongacha bo'lgan yerlarni bir davlatga birlashtirish."] }
  ],
  quiz: [
    { q: ["Где погиб Шейбани-хан?", "Shayboniyxon qayerda halok bo'lgan?"], o: [["При Гиждуване", "G'ijduvonda"], ["При Мерве", "Marvda"], ["При Сарипуле", "Saripulda"], ["При Панипате", "Panipatda"]], a: 1 },
    { q: ["Кто перенёс столицу в Бухару (1533)?", "Poytaxtni Buxoroga kim ko'chirgan (1533)?"], o: [["Абдулла-хан II", "Abdullaxon II"], ["Убайдулла-хан", "Ubaydullaxon"], ["Кучкунджи-хан", "Ko'chkunchixon"], ["Абдулазиз-хан", "Abdulazizxon"]], a: 1 },
    { q: ["Литературный псевдоним Шейбани-хана:", "Shayboniyxonning taxallusi:"], o: [["Хан", "Xon"], ["Шахбахт", "Shohbaxt"], ["Бабур", "Bobur"], ["Нисари", "Nisoriy"]], a: 1 }
  ],
  cards: [
    { f: ["Гиждуван, 1512", "G'ijduvon, 1512"], b: ["Последнее поражение Бабура в Мавераннахре", "Boburning Movarounnahrdagi so'nggi mag'lubiyati"] },
    { f: ["Двоевластие", "Ikki hokimiyatlilik"], b: ["Ханы в Бухаре и Самарканде одновременно", "Buxoro va Samarqandda bir vaqtda xonlar"] }
  ],
  order: [["Взятие Самарканда (1500)", "Samarqandning olinishi (1500)"], ["Сарипуль (1501)", "Saripul (1501)"], ["Мерв (1510)", "Marv (1510)"], ["Гиждуван (1512)", "G'ijduvon (1512)"], ["Столица — Бухара (1533)", "Poytaxt — Buxoro (1533)"]],
  orderTitle: ["Порядок событий", "Voqealar tartibi"],
  homework: ["Показать на карте земли, объединённые Шейбани-ханом.", "Shayboniyxon birlashtirgan yerlarni xaritada ko'rsatish."]
},
{
  id: 3, num: "4",
  title: ["Государственное управление в эпоху Шейбанидов", "Shayboniylar davrida davlat boshqaruvi"],
  sub: ["Даргох, хан на белом войлоке и чиновники", "Dargoh, oq kigizdagi xon va amaldorlar"],
  slides: [
    { type: "relic", kind: "toj", name: ["Хан на белом войлоке", "Oq kigizdagi xon"], what: ["Обряд возведения на престол", "Taxtga o'tqazish marosimi"], facts: [
      ["Четыре угла белого войлока держали знатные родичи хана, эмиры и улемы.", "Oq kigizning to'rt burchagini xonning nufuzli qarindoshlari, amirlar va ulamolar ushlagan."],
      ["Сначала трон переходил к старшему в роду Шейбанидов; при Абдулла-хане II — от отца к сыну.", "Avval taxt Shayboniylar urug'ining eng kattasiga o'tgan; Abdullaxon II davrida — otadan o'g'ilga."],
      ["Наследник назывался навваб, кольга или младший хан.", "Valiahd navvob, qalg'a yoki kichik xon deb atalgan."],
      ["На приёмах каждый сидел или стоял на строго своём месте по рангу.", "Qabullarda har kim mansabiga qarab qat'iy o'z joyida o'tirgan yoki turgan."]
    ]},
    { type: "pyramid", title: ["Даргох — высший орган", "Dargoh — oliy organ"], items: [
      { h: ["Хан", "Xon"], t: ["Верховный правитель", "Oliy hukmdor"] },
      { h: ["Накиб", "Naqib"], t: ["Ближайший советник, сидел рядом с ханом", "Eng yaqin maslahatchi, xon yonida o'tirgan"] },
      { h: ["Аталык · Парваначи · Додхох", "Otaliq · Parvonachi · Dodxoh"], t: ["Воспитатель наследников · передатчик указов · приём жалоб и послов", "Valiahdlar tarbiyachisi · farmonlarni yetkazuvchi · arz va elchilarni qabul qiluvchi"] },
      { h: ["Кукельдаш · Диванбеги", "Ko'kaldosh · Devonbegi"], t: ["Молочный брат династии · главный визирь (финансы, земля, вода)", "Sulolaning emikdoshi · bosh vazir (moliya, yer, suv)"] }
    ]},
    { type: "points", title: ["Другие должности", "Boshqa mansablar"], items: [
      { h: ["Дворец", "Saroy"], t: ["Эшик-агабаши (безопасность), мушриф (учёт и харадж), миршаб (ночной дозор), мирахур (конюшни), мехтар (распорядитель).", "Eshikog'aboshi (xavfsizlik), mushrif (hisob va xiroj), mirshab (tungi qo'riqchi), miroxur (otxona), mehtar (boshqaruvchi)."] },
      { h: ["Службы", "Xizmatlar"], t: ["Жибочи — курьер, жарчи — глашатай, китобдор — хранитель книг, мирзабоши — главный писарь, мухрдор — хранитель печати, хазиначи — казначей.", "Chopar, jarchi, kitobdor, mirzaboshi, muhrdor, xazinachi."] },
      { h: ["Суд и вера", "Sud va din"], t: ["Шейхуль-ислам, муфтий, кази; главный судья Бухары — казикалян; военный судья — кази-аскар.", "Shayxulislom, muftiy, qozi; Buxoro bosh qozisi — qozikalon; harbiy qozi — qoziaskar."] }
    ]},
    { type: "relic", kind: "zambarak", name: ["Войско Абдулла-хана II", "Abdullaxon II qo'shini"], what: ["Конница и пехота", "Otliq va piyoda"], facts: [
      ["Копья, сабли, катапульты, нафтандазы (огнемёты), штурмовые лестницы.", "Nayzalar, qilichlar, manjaniqlar, naftandozlar (o't otgichlar), hujum narvonlari."],
      ["Со второй половины XVI в. — фитильные мушкеты и пушки из Османской империи и России.", "XVI asr ikkinchi yarmidan — Usmonli imperiyasi va Rossiyadan pilikli miltiq va to'plar."],
      ["Границы — от Кашгара до Арала и Каспия, от Туркестана и Сайрама до Восточного Хорасана.", "Chegaralar — Qashqardan Orol va Kaspiygacha, Turkiston va Sayramdan Sharqiy Xurosongacha."]
    ]}
  ],
  recap: [
    { h: ["Даргох", "Dargoh"], t: ["Высший орган управления.", "Oliy boshqaruv organi."] },
    { h: ["Накиб", "Naqib"], t: ["Главный советник хана.", "Xonning bosh maslahatchisi."] }
  ],
  qa: [
    { q: ["Чем отличался порядок наследования до и при Абдулла-хане II?", "Abdullaxon II dan oldin va uning davrida taxt vorisligi qanday farqlangan?"], a: ["Сначала — старшему в роду, позже — от отца к сыну.", "Avval — urug'ning kattasiga, keyin — otadan o'g'ilga."] },
    { q: ["Кто такой додхох?", "Dodxoh kim?"], a: ["Чиновник, принимавший жалобы и послов.", "Arz-shikoyat va elchilarni qabul qiluvchi amaldor."] }
  ],
  quiz: [
    { q: ["Воспитатель наследников:", "Valiahdlar tarbiyachisi:"], o: [["Аталык", "Otaliq"], ["Накиб", "Naqib"], ["Миршаб", "Mirshab"], ["Мухрдор", "Muhrdor"]], a: 0 },
    { q: ["Главный судья Бухары:", "Buxoroning bosh qozisi:"], o: [["Кази-аскар", "Qoziaskar"], ["Казикалян", "Qozikalon"], ["Муфтий", "Muftiy"], ["Садр", "Sadr"]], a: 1 },
    { q: ["Хранитель печати:", "Muhr saqlovchi:"], o: [["Хазиначи", "Xazinachi"], ["Китобдор", "Kitobdor"], ["Мухрдор", "Muhrdor"], ["Жарчи", "Jarchi"]], a: 2 }
  ],
  cards: [
    { f: ["Парваначи", "Parvonachi"], b: ["Доводил указы хана; в войну командовал войском", "Xon farmonlarini yetkazgan; urushda qo'shinni boshqargan"] },
    { f: ["Нафтандаз", "Naftandoz"], b: ["Огнемёт", "O't otgich"] },
    { f: ["Кольга", "Qalg'a"], b: ["Наследник, младший хан", "Valiahd, kichik xon"] }
  ],
  match: [[["Миршаб", "Mirshab"], ["Ночной дозор", "Tungi qo'riqchi"]], [["Жарчи", "Jarchi"], ["Глашатай", "E'lonchi"]], [["Хазиначи", "Xazinachi"], ["Казна", "Xazina"]], [["Мирахур", "Miroxur"], ["Конюшни", "Otxona"]]],
  homework: ["Составить схему (иерархию) управления при Шейбанидах.", "Shayboniylar boshqaruvi ierarxiyasini chizish."]
},
{
  id: 4, num: "5",
  title: ["Социально-экономическая жизнь в эпоху Шейбанидов", "Shayboniylar davrida ijtimoiy-iqtisodiy hayot"],
  sub: ["Каналы, плотины, ремёсла", "Kanallar, to'g'onlar, hunarlar"],
  slides: [
    { type: "points", title: ["Население", "Aholi"], items: [
      { h: ["Слои", "Tabaqalar"], t: ["Хан, наследники, эмиры, чиновники, военные, собственники, духовенство, мударрисы, земледельцы, ремесленники, торговцы, беднота.", "Xon, valiahdlar, amirlar, amaldorlar, harbiylar, mulkdorlar, ruhoniylar, mudarrislar, dehqonlar, hunarmandlar, savdogarlar, kambag'allar."] },
      { h: ["Полукочевники", "Yarim ko'chmanchilar"], t: ["Абдалы, карлуки, канглы, барласы, джалаиры — на богаре земледелие и скотоводство.", "Abdallar, qarluqlar, qang'lilar, barloslar, jaloyirlar — lalmikorlikda dehqonchilik va chorvachilik."] },
      { h: ["Льготы", "Imtiyozlar"], t: ["Шейбани-хан возвращал бежавших крестьян, давая налоговые льготы.", "Shayboniyxon qochgan dehqonlarni soliq imtiyozi berib qaytargan."] }
    ]},
    { type: "relic", kind: "charxpalak", name: ["Водные сооружения", "Suv inshootlari"], what: ["Орошение — основа хозяйства", "Sug'orish — xo'jalik asosi"], facts: [
      ["Шейбани-хан построил водораспределитель там, где Зарафшан делится на Акдарью и Карадарью.", "Shayboniyxon Zarafshon Oqdaryo va Qoradaryoga bo'linadigan joyda suv taqsimlagich qurdirgan."],
      ["Абдулла-хан II — канал Туятартар от Зарафшана к Джизаку, водохранилище Хауз-хан на Мургабе, каналы к Чарджоу и Мерву.", "Abdullaxon II — Zarafshondan Jizzaxga Tuyatortar kanali, Murg'obda Hovuzxon suv ombori, Chorjo'y va Marvga kanallar."],
      ["Мосты: Пули Кармана, Пули Мехтара, Пули Джандора.", "Ko'priklar: Karmana ko'prigi, Mehtar ko'prigi, Jondor ko'prigi."]
    ]},
    { type: "relic", kind: "qala", name: ["Плотина Абдулла-хана", "Abdullaxon to'g'oni"], what: ["Ущелье Акчаб, Нурата, 1582", "Oqchob darasi, Nurota, 1582"], facts: [
      ["Весенняя вода каждый год пропадала зря — хан приказал перегородить ущелье.", "Bahorgi suv har yili behuda ketardi — xon darani to'sishni buyurgan."],
      ["Одно из крупнейших и сложных гидросооружений эпохи; сохранилось около 2/3.", "Davrning eng yirik va murakkab gidroinshootlaridan; taxminan 2/3 qismi saqlangan."],
      ["Ущелье Бекларсой у селения Эски Акчаб, Навоийская область.", "Navoiy viloyati, Eski Oqchob qishlog'i yonidagi Beklarsoy darasi."]
    ]},
    { type: "relic", kind: "dastgoh", name: ["Ткачество", "To'qimachilik"], what: ["Более 60 видов ремёсел", "60 dan ortiq hunar turi"], facts: [
      ["Бязь, алача, занданачи, ситец; шёлк, парча с золотом, атлас, бархат, камка, тафта, зарбаф.", "Bo'z, olacha, zandanachi, chit; ipak, zarli parcha, atlas, baxmal, kimxob, tafta, zarbof."],
      ["Бабур: «Самаркандский малиновый бархат вывозят во все края и страны».", "Bobur: «Samarqandning to'q qizil baxmali barcha yurtlarga olib ketiladi»."]
    ]},
    { type: "relic", kind: "qogoz", name: ["Самаркандская бумага", "Samarqand qog'ozi"], what: ["«Лучшая бумага в мире»", "«Dunyodagi eng yaxshi qog'oz»"], facts: [
      ["Бабур: вода для бумажных мельниц шла из Кан-и Гила.", "Bobur: qog'oz juvozlari uchun suv Konigildan kelgan."],
      ["Делали из шёлка, полушёлка и хлопка; бывала красная, синяя, жёлтая бумага.", "Ipak, yarim ipak va paxtadan qilingan; qizil, ko'k, sariq qog'oz ham bo'lgan."]
    ]},
    { type: "relic", kind: "kulol", name: ["Гончары и мастера", "Kulollar va ustalar"], what: ["Глазурованные ляганы, кувшины, плитки", "Sirlangan laganlar, ko'zalar, koshinlar"], facts: [
      ["Сосуды, тандыры, кирпич, плитка; медные кувшины, карандашницы, украшение-тумар.", "Idishlar, tandirlar, g'isht, koshin; mis ko'zalar, qalamdonlar, tumor taqinchog'i."],
      ["Также красильщики, портные, плотники, кораблестроители, кожевники, кузнецы.", "Shuningdek bo'yoqchilar, tikuvchilar, duradgorlar, kemasozlar, charmgarlar, temirchilar."]
    ]}
  ],
  recap: [
    { h: ["Туятартар", "Tuyatortar"], t: ["Канал Абдулла-хана II.", "Abdullaxon II kanali."] },
    { h: ["60+", "60+"], t: ["Видов ремёсел в Самарканде.", "Samarqanddagi hunar turlari."] }
  ],
  qa: [
    { q: ["Зачем Шейбани-хан давал крестьянам льготы?", "Shayboniyxon dehqonlarga nega imtiyoz bergan?"], a: ["Чтобы вернуть их и не терять налоги.", "Ularni qaytarib, soliqlarni yo'qotmaslik uchun."] },
    { q: ["Чем знаменит Самарканд в ремесле?", "Samarqand hunarmandchilikda nimasi bilan mashhur?"], a: ["Бумагой и малиновым бархатом.", "Qog'ozi va to'q qizil baxmali bilan."] }
  ],
  quiz: [
    { q: ["Где построена плотина Абдулла-хана?", "Abdullaxon to'g'oni qayerda qurilgan?"], o: [["Акчаб (Нурата)", "Oqchob (Nurota)"], ["Мерв", "Marv"], ["Ташкент", "Toshkent"], ["Хива", "Xiva"]], a: 0 },
    { q: ["На какие реки делится Зарафшан у водораспределителя?", "Suv taqsimlagich yonida Zarafshon qaysi daryolarga bo'linadi?"], o: [["Акдарья и Карадарья", "Oqdaryo va Qoradaryo"], ["Сырдарья и Амударья", "Sirdaryo va Amudaryo"], ["Чирчик и Ангрен", "Chirchiq va Ohangaron"], ["Вахш и Пяндж", "Vaxsh va Panj"]], a: 0 }
  ],
  cards: [
    { f: ["Богара", "Lalmikor"], b: ["Земли без полива", "Sug'orilmaydigan yerlar"] },
    { f: ["Зарбаф", "Zarbof"], b: ["Ткань с золотыми нитями", "Zar iplar qo'shilgan mato"] },
    { f: ["Сардоба", "Sardoba"], b: ["Крытое водохранилище", "Usti yopiq suv ombori"] }
  ],
  homework: ["Как стройка каналов и мостов влияет на экономику сегодня?", "Kanal va ko'prik qurilishi bugun iqtisodiyotga qanday ta'sir qiladi?"]
},
{
  id: 5, num: "6",
  title: ["Внутренняя и внешняя торговля в эпоху Шейбанидов", "Shayboniylar davrida ichki va tashqi savdo"],
  sub: ["Караваны, монеты, налоги", "Karvonlar, tangalar, soliqlar"],
  slides: [
    { type: "quote", text: ["«В городе Бухаре бывает ежегодный съезд купцов, приезжающих большими караванами из Индии, Персии, Балха, России и разных других стран».", "«Buxoro shahrida har yili Hindiston, Fors, Balx, Rossiya va boshqa yurtlardan katta karvonlar bilan keluvchi savdogarlar yig'ini bo'ladi»."], by: ["Антони Дженкинсон, английский дипломат XVI в.", "Antoni Jenkinson, XVI asr ingliz diplomati"] },
    { type: "relic", kind: "karvon", name: ["Товары из Индии", "Hindiston mollari"], what: ["Что привозили купцы", "Savdogarlar nima keltirgan"], facts: [
      ["Драгоценные камни, жемчуг, нашатырь, парча, батист, сандал, сахар, хна, шафран, агат, шали.", "Qimmatbaho toshlar, marvarid, novshadil, parcha, batist, sandal, shakar, xina, za'faron, aqiq, sholro'mollar."],
      ["Бабур о Самарканде: «Для каждого промысла отведён отдельный базар — прекрасный обычай».", "Bobur Samarqand haqida: «Har hunarning alohida bozori bor — ajoyib odat»."]
    ]},
    { type: "relic", kind: "tanga", name: ["Монеты Шейбанидов", "Shayboniylar tangalari"], what: ["Ашрафи, танга, динар, пуль", "Ashrafiy, tanga, dinor, pul"], facts: [
      ["Золото — ашрафи; серебро — танга, тангача, хани; медь — мис динар; самая мелкая медь — пуль.", "Oltin — ashrafiy; kumush — tanga, tangacha, xoniy; mis — mis dinor; eng mayda mis — pul."],
      ["Шейбани-хан ввёл монеты одинакового веса — 5,2 г.", "Shayboniyxon bir xil vazndagi — 5,2 g lik tangalar joriy qilgan."],
      ["Серебро дорожало и уходило за рубеж; Абдулла-хан II провёл реформу и чеканил мелкие золотые монеты.", "Kumush qimmatlashib, chetga chiqib ketgan; Abdullaxon II islohot o'tkazib, mayda oltin tangalar zarb qilgan."],
      ["Главный монетный двор — Бухара; также Балх, Самарканд, Ташкент.", "Asosiy zarbxona — Buxoro; shuningdek Balx, Samarqand, Toshkent."]
    ]},
    { type: "points", title: ["Налоги", "Soliqlar"], items: [
      { h: ["Харадж (мол)", "Xiroj (mol)"], t: ["Основной земельный налог.", "Asosiy yer solig'i."] },
      { h: ["Танаба, алуфа", "Tanob, alufa"], t: ["С садов и бахчей — танаба, с клеверника — алуфа (вместе — танабона).", "Bog' va poliz — tanob, bedazor — alufa (birga — tanobona)."] },
      { h: ["Ихраджат, закят", "Ixrojot, zakot"], t: ["Сборы на дворец и войско; закят — 1/40 дохода (у кочевников — 1 овца с 40).", "Saroy va qo'shin uchun yig'imlar; zakot — daromadning 1/40 qismi (ko'chmanchilarda — 40 qo'ydan 1)."] },
      { h: ["Повинности", "Majburiyatlar"], t: ["Строить и чистить каналы, чинить крепости и стены.", "Kanallarni qazish va tozalash, qal'a va devorlarni tuzatish."] }
    ]}
  ],
  recap: [
    { h: ["5,2 г", "5,2 g"], t: ["Единый вес монеты Шейбани-хана.", "Shayboniyxon tangasining yagona vazni."] },
    { h: ["Закят", "Zakot"], t: ["1/40 дохода.", "Daromadning 1/40 qismi."] }
  ],
  qa: [
    { q: ["Зачем Абдулла-хан II провёл денежную реформу?", "Abdullaxon II nega pul islohoti o'tkazdi?"], a: ["Серебро подорожало и уходило за рубеж; нужно было упорядочить чеканку.", "Kumush qimmatlashib chetga ketardi; zarbni tartibga solish kerak edi."] },
    { q: ["Может ли государство жить без налогов?", "Davlat soliqsiz yashay oladimi?"], a: ["Нет: налоги идут на войско, стройки, управление.", "Yo'q: soliqlar qo'shin, qurilish, boshqaruvga ketadi."] }
  ],
  quiz: [
    { q: ["Золотая монета Шейбанидов:", "Shayboniylarning oltin tangasi:"], o: [["Пуль", "Pul"], ["Ашрафи", "Ashrafiy"], ["Танга", "Tanga"], ["Динар", "Dinor"]], a: 1 },
    { q: ["Налог с клеверника:", "Bedazor solig'i:"], o: [["Харадж", "Xiroj"], ["Алуфа", "Alufa"], ["Закят", "Zakot"], ["Танаба", "Tanob"]], a: 1 },
    { q: ["Кто описал купцов Бухары в XVI в.?", "XVI asrda Buxoro savdogarlarini kim tasvirlagan?"], o: [["Дженкинсон", "Jenkinson"], ["Вамбери", "Vamberi"], ["Марко Поло", "Marko Polo"], ["Клавихо", "Klavixo"]], a: 0 }
  ],
  cards: [
    { f: ["Харадж", "Xiroj"], b: ["Главный земельный налог", "Asosiy yer solig'i"] },
    { f: ["Пуль", "Pul"], b: ["Самая мелкая медная монета", "Eng mayda mis tanga"] }
  ],
  match: [[["Ашрафи", "Ashrafiy"], ["Золото", "Oltin"]], [["Танга", "Tanga"], ["Серебро", "Kumush"]], [["Пуль", "Pul"], ["Медь", "Mis"]], [["Закят", "Zakot"], ["1/40", "1/40"]]],
  homework: ["Список налогов Шейбанидов и сравнение с эпохой Темура.", "Shayboniylar soliqlari ro'yxati va Temur davri bilan solishtirish."]
},
{
  id: 6, num: "7",
  title: ["Культурная жизнь в эпоху Шейбанидов", "Shayboniylar davrida madaniy hayot"],
  sub: ["Книги, миниатюры, медицина и школа", "Kitoblar, miniatyuralar, tibbiyot va maktab"],
  slides: [
    { type: "points", title: ["Центры культуры", "Madaniyat markazlari"], items: [
      { h: ["1000+ построек", "1000+ inshoot"], t: ["При Абдулла-хане II: медресе, мечети, ханака, рабаты, тимы, бани, сардобы, мосты.", "Abdullaxon II davrida: madrasa, masjid, xonaqoh, rabot, tim, hammom, sardoba, ko'priklar."] },
      { h: ["Бухара растёт", "Buxoro kengayadi"], t: ["Присоединено селение Сумитон, перестроены стены, новые ворота — Дарбазаи нав.", "Sumiton qishlog'i qo'shildi, devorlar qayta qurildi, yangi darvoza — Darvozai nav."] },
      { h: ["Ханы-поэты", "Shoir xonlar"], t: ["Шейбани-хан, Убайдулла-хан, Абдулла-хан II, Дуст Мухаммад писали стихи.", "Shayboniyxon, Ubaydullaxon, Abdullaxon II, Do'st Muhammad she'r yozgan."] }
    ]},
    { type: "relic", kind: "kitob", name: ["Книги эпохи", "Davr kitoblari"], what: ["История, поэзия, медицина", "Tarix, she'riyat, tibbiyot"], facts: [
      ["«Шейбани-наме» Мухаммада Салиха — в стихах, от рождения Шейбани-хана до 1505 г.", "Muhammad Solihning «Shayboniynoma»si — she'riy, Shayboniyxon tug'ilishidan 1505-yilgacha."],
      ["«Музаккир-и ахбаб» Хасанходжи Нисари — о поэтах Средней Азии, Ирана, Индии.", "Hasanxoja Nisoriyning «Muzakkiri ahbob»i — O'rta Osiyo, Eron, Hindiston shoirlari haqida."],
      ["Шейбани-хан — «Диван» и поэма «Бахр уль-худо»; на узбекский переведены «Зафар-наме» Язди.", "Shayboniyxon — «Devon» va «Bahr ul-huda» dostoni; Yazdiyning «Zafarnoma»si o'zbekchaga tarjima qilingan."],
      ["Врач Султан Али — «Дастур ал-илож» (руководство по лечению).", "Tabib Sulton Ali — «Dastur ul-iloj» (davolash qo'llanmasi)."]
    ]},
    { type: "points", title: ["Миниатюра и библиотеки", "Miniatyura va kutubxonalar"], items: [
      { h: ["Простые люди", "Oddiy odamlar"], t: ["В миниатюрах появились рыбаки, плотники, садовники; жанр портрета (Абдулла-хан II, 1570).", "Miniatyuralarda baliqchi, duradgor, bog'bonlar paydo bo'ldi; portret janri (Abdullaxon II, 1570)."] },
      { h: ["Влияния", "Ta'sirlar"], t: ["Из походов в Хорасан — сефевидская школа; из Индии — индийский стиль.", "Xuroson yurishlaridan — Safaviylar maktabi; Hindistondan — hind uslubi."] },
      { h: ["Библиотека Абдулазиз-хана", "Abdulazizxon kutubxonasi"], t: ["Каллиграфы и художники с золотыми узорами (1509–1550).", "Oltin naqshli xattot va musavvirlar (1509–1550)."] }
    ]},
    { type: "points", title: ["Школа и медресе", "Maktab va madrasa"], items: [
      { h: ["С 6 лет", "6 yoshdan"], t: ["2 года школы, затем медресе.", "2 yil maktab, so'ng madrasa."] },
      { h: ["3 ступени по 8 лет", "8 yillik 3 bosqich"], t: ["Всего обучение длилось 26 лет.", "Jami ta'lim 26 yil davom etgan."] },
      { h: ["Совет учёных", "Olimlar kengashi"], t: ["1502, Конигил: решили освоить заброшенные земли.", "1502, Konigil: tashlandiq yerlarni o'zlashtirishga qaror qilindi."] }
    ]}
  ],
  recap: [
    { h: ["26 лет", "26 yil"], t: ["Полный путь обучения.", "To'liq ta'lim yo'li."] },
    { h: ["«Шейбани-наме»", "«Shayboniynoma»"], t: ["Мухаммад Салих.", "Muhammad Solih."] }
  ],
  qa: [
    { q: ["Зачем Шейбани-хан реформировал образование?", "Shayboniyxon ta'limni nega isloh qildi?"], a: ["Нужны были грамотные чиновники и дипломаты.", "Savodli amaldor va diplomatlar kerak edi."] },
    { q: ["Что нового в миниатюрах XVI века?", "XVI asr miniatyuralarida nima yangilik?"], a: ["Простые люди и портреты.", "Oddiy odamlar va portretlar."] }
  ],
  quiz: [
    { q: ["Автор «Шейбани-наме»:", "«Shayboniynoma» muallifi:"], o: [["Мухаммад Салих", "Muhammad Solih"], ["Нисари", "Nisoriy"], ["Мутриби", "Mutribiy"], ["Бабур", "Bobur"]], a: 0 },
    { q: ["Со скольких лет принимали в школу?", "Maktabga necha yoshdan olingan?"], o: ["4", "6", "8", "10"], a: 1 },
    { q: ["Сколько построек при Абдулла-хане II?", "Abdullaxon II davrida nechta inshoot qurilgan?"], o: [["Около 100", "100 ga yaqin"], ["Более 1000", "1000 dan ortiq"], ["50", "50"], ["300", "300"]], a: 1 }
  ],
  cards: [
    { f: ["Ханака", "Xonaqoh"], b: ["Обитель дервишей", "Darveshlar maskani"] },
    { f: ["Тим", "Tim"], b: ["Крытый торговый ряд", "Usti yopiq savdo rastasi"] }
  ],
  homework: ["Какие меры для науки вы бы приняли на месте Шейбани-хана?", "Shayboniyxon o'rnida ilm uchun qanday chora ko'rardingiz?"]
},
{
  id: 7, num: "8",
  title: ["Архитектура эпохи Шейбанидов", "Shayboniylar davri me'morchiligi"],
  sub: ["Мир Араб, Кукельдаш, Токи Заргарон, бани Бухары", "Mir Arab, Ko'kaldosh, Toki Zargaron, Buxoro hammomlari"],
  slides: [
    { type: "relic", kind: "madrasa", name: ["Медресе Мир Араб (Бухара)", "Mir Arab madrasasi (Buxoro)"], what: ["Напротив минарета Калян", "Minorai Kalon qarshisida"], facts: [
      ["Два больших купола, 4 этажа, 114 комнат; вход под огромным порталом с запада.", "Ikki katta gumbaz, 4 qavat, 114 xona; g'arbdan ulkan peshtoq ostidan kirish."],
      ["Сайид Абдулла (Мир Араб) — ученик Ходжи Ахрора, наставник Убайдулла-хана; умер в 1536 г.", "Sayyid Abdulloh (Mir Arab) — Xoja Ahrorning shogirdi, Ubaydullaxon ustozi; 1536-yilda vafot etgan."],
      ["Учились от 10 до 40 лет; сегодня — 3 года, в ведении Управления мусульман Узбекистана.", "10 yoshdan 40 yoshgacha o'qishgan; bugun — 3 yil, O'zbekiston musulmonlari idorasi tasarrufida."]
    ]},
    { type: "relic", kind: "madrasa", name: ["Медресе Кукельдаш (Ташкент)", "Ko'kaldosh madrasasi (Toshkent)"], what: ["1551–1575, у Чорсу", "1551–1575, Chorsu yonida"], facts: [
      ["Изначально 3 этажа; слева мечеть, справа учебные комнаты; купола на пересекающихся арках.", "Dastlab 3 qavat; chapda masjid, o'ngda o'quv xonalari; kesishgan ravoqlardagi gumbazlar."],
      ["Портал с мозаикой «гирих» и резным кирпичом; по углам — башенки-гульдасты.", "«Girih» mozaikali va o'yma g'ishtli peshtoq; burchaklarda — guldastalar."]
    ]},
    { type: "relic", kind: "dukon", name: ["Токи Заргарон (Бухара)", "Toki Zargaron (Buxoro)"], what: ["Купол ювелиров на чорсу", "Chorsudagi zargarlar gumbazi"], facts: [
      ["На перекрёстке двух торговых улиц; вокруг маленькие купола лавок и мастерских.", "Ikki savdo ko'chasi chorrahasida; atrofida do'kon va ustaxonalarning kichik gumbazlari."],
      ["36 ювелирных мастерских: серьги, кольца, печати, бусы, украшения оружия.", "36 zargarlik ustaxonasi: zirak, uzuk, muhr, munchoq, qurol bezaklari."],
      ["Продавали китайский шёлк, кашемировые платки, египетские ткани, тибетские специи.", "Xitoy ipagi, kashmir ro'mollari, Misr matolari, Tibet ziravorlari sotilgan."]
    ]},
    { type: "points", title: ["Медресе Абдулла-хана и Модари-хана", "Abdullaxon va Modarixon madrasalari"], items: [
      { h: ["Кош", "Qo'sh"], t: ["Две медресе друг напротив друга — композиция «кош».", "Bir-biriga qarama-qarshi ikki madrasa — «qo'sh» kompozitsiyasi."] },
      { h: ["Материалы", "Materiallar"], t: ["Сырцовый и жжёный кирпич, глина, дерево, раствор «кир».", "Xom va pishiq g'isht, loy, yog'och, «qir» qorishmasi."] },
      { h: ["Уважение к матери", "Onaga hurmat"], t: ["Модари-хан — в честь матери хана; медресе хана стоит с лёгким наклоном к ней.", "Modarixon — xonning onasi sharafiga; xon madrasasi unga biroz qiyalab qurilgan."] },
      { h: ["Барак-хан (Ташкент)", "Baroqxon (Toshkent)"], t: ["1531–1532; два мавзолея внутри; голубой купол 22 м.", "1531–1532; ichida ikki maqbara; 22 metrlik ko'k gumbaz."] }
    ]},
    { type: "points", title: ["Бухарские бани", "Buxoro hammomlari"], items: [
      { h: ["Бозори Корд, Кунджак, Саррофон", "Bozori Kord, Kunjak, Sarrofon"], t: ["Бани XVI века работают до сих пор.", "XVI asr hammomlari hozir ham ishlaydi."] },
      { h: ["Отопление", "Isitish"], t: ["Топка «гулох» под землёй, горячий воздух по каналам под полом.", "Yer ostida «gulxan» o'txonasi, pol ostidagi kanallardan issiq havo."] },
      { h: ["7 комнат", "7 xona"], t: ["От «холодной» до парной; стены парных — двойные.", "«Sovuq»dan bug'xonagacha; bug'xona devorlari — ikki qavat."] },
      { h: ["Дженкинсон, 1558", "Jenkinson, 1558"], t: ["«Бани выстроены так искусно, что подобных им нет на свете».", "«Hammomlar shunchalik mohirona qurilganki, dunyoda tengi yo'q»."] }
    ]}
  ],
  recap: [
    { h: ["114 комнат", "114 xona"], t: ["Медресе Мир Араб.", "Mir Arab madrasasi."] },
    { h: ["Кош", "Qo'sh"], t: ["Парная композиция зданий.", "Binolarning juft kompozitsiyasi."] }
  ],
  qa: [
    { q: ["Что такое композиция «кош»?", "«Qo'sh» kompozitsiyasi nima?"], a: ["Два здания друг напротив друга (Абдулла-хан и Модари-хан).", "Bir-biriga qarama-qarshi ikki bino (Abdullaxon va Modarixon)."] },
    { q: ["Как обогревались бухарские бани?", "Buxoro hammomlari qanday isitilgan?"], a: ["Горячим воздухом из подземной топки по каналам под полом.", "Yer osti o'txonasidan pol ostidagi kanallar orqali issiq havo bilan."] }
  ],
  quiz: [
    { q: ["Где медресе Кукельдаш с 1551–1575 гг.?", "1551–1575-yillardagi Ko'kaldosh madrasasi qayerda?"], o: [["Бухара", "Buxoro"], ["Ташкент", "Toshkent"], ["Самарканд", "Samarqand"], ["Хива", "Xiva"]], a: 1 },
    { q: ["Сколько ювелирных мастерских было в Токи Заргарон?", "Toki Zargaronda nechta zargarlik ustaxonasi bo'lgan?"], o: ["12", "24", "36", "114"], a: 2 },
    { q: ["Высота купола медресе Барак-хана:", "Baroqxon madrasasi gumbazi balandligi:"], o: [["12 м", "12 m"], ["22 м", "22 m"], ["40 м", "40 m"], ["50 м", "50 m"]], a: 1 }
  ],
  cards: [
    { f: ["Гирих", "Girih"], b: ["Геометрический узор", "Geometrik naqsh"] },
    { f: ["Гульдаста", "Guldasta"], b: ["Угловая башенка фасада", "Peshtoq burchagidagi minoracha"] },
    { f: ["Чорсу", "Chorsu"], b: ["Перекрёсток торговых улиц", "Savdo ko'chalari chorrahasi"] }
  ],
  match: [[["Мир Араб", "Mir Arab"], ["Бухара", "Buxoro"]], [["Кукельдаш", "Ko'kaldosh"], ["Ташкент", "Toshkent"]], [["Токи Заргарон", "Toki Zargaron"], ["Ювелиры", "Zargarlar"]], [["Кунджак", "Kunjak"], ["Женская баня", "Ayollar hammomi"]]],
  homework: ["Презентация об одном памятнике XVI века вашего края.", "O'lkangizdagi XVI asr yodgorligi haqida taqdimot."]
},
{
  id: 8, num: "9",
  title: ["Внешняя политика Шейбанидов", "Shayboniylarning tashqi siyosati"],
  sub: ["Сефевиды, Бабуриды, Османы, Москва", "Safaviylar, Boburiylar, Usmonlilar, Moskva"],
  slides: [
    { type: "map", title: ["Соседи Шейбанидов", "Shayboniylar qo'shnilari"], steps: [
      { view: [25, 22, 85, 60], year: ["Хорасан", "Xuroson"], text: ["Главная точка спора трёх сил — Шейбанидов, Сефевидов (Иран) и Бабуридов (Индия): Герат и Балх.", "Uch kuch — Shayboniylar, Safaviylar (Eron) va Boburiylar (Hindiston) bahsining markazi: Hirot va Balx."], marks: [{ c: "hirot", t: ["Герат", "Hirot"] }, { c: "isfahon", t: ["Сефевиды", "Safaviylar"] }, { c: "agra", t: ["Бабуриды", "Boburiylar"] }] },
      { view: [25, 22, 85, 60], year: "1576", text: ["Османский султан Мурад III начал войну с Сефевидами — Абдулла-хан II взял Мешхед и Нишапур.", "Usmonli sultoni Murod III Safaviylarga urush boshladi — Abdullaxon II Mashhad va Nishopurni oldi."], marks: [{ c: "konstantinopol", t: ["Османы", "Usmonlilar"] }], battles: [{ c: "mashhad" }, { c: "nishopur" }], routes: [["buxoro", "mashhad"]] },
      { view: [25, 22, 85, 60], year: ["Север", "Shimol"], text: ["1563: Кучум-хан стал ханом Сибири при поддержке Абдулла-хана II; 1581–1585 — казаки Ермака против Кучума.", "1563: Ko'chumxon Abdullaxon II yordamida Sibir xoni bo'ldi; 1581–1585 — Yermak kazaklari Ko'chumga qarshi."], marks: [{ c: "sibir", t: ["Сибирское ханство", "Sibir xonligi"] }, { c: "qozon", t: ["Казань (1552)", "Qozon (1552)"] }, { c: "astraxan", t: ["Астрахань (1556)", "Astraxan (1556)"] }] }
    ]},
    { type: "points", title: ["Отношения", "Munosabatlar"], items: [
      { h: ["Сефевиды", "Safaviylar"], t: ["Главный соперник: шииты, борьба за Хорасан.", "Asosiy raqib: shialar, Xuroson uchun kurash."] },
      { h: ["Османы", "Usmonlilar"], t: ["Прочный союз: караваны, купцы, посольства; помощь против Сефевидов.", "Mustahkam ittifoq: karvonlar, savdogarlar, elchiliklar; Safaviylarga qarshi yordam."] },
      { h: ["Бабуриды", "Boburiylar"], t: ["Сдержанные отношения; посольство Мир-Курайша; в 1586 г. Акбар прислал послов Хакима Хумама и Садыр Джахана.", "Vazmin munosabat; Mir Quraysh elchiligi; 1586-yilda Akbar Hakim Humom va Sadr Jahon elchilarini yubordi."] },
      { h: ["Казахи", "Qozoqlar"], t: ["Набеги на Бухару и Самарканд; в 1509 г. Шейбани-хан нанёс им удары.", "Buxoro va Samarqandga bosqinlar; 1509-yilda Shayboniyxon ularga zarba berdi."] },
      { h: ["Москва и Китай", "Moskva va Xitoy"], t: ["Россия искала торговли с Бухарой; с Китаем — тёплые связи.", "Rossiya Buxoro bilan savdo izlagan; Xitoy bilan — iliq aloqalar."] }
    ]},
    { type: "quote", text: ["«Обе династии являются нашими предками… Мы — наследники их мощной государственности и культуры».", "«Ikkala sulola ham bizning ajdodlarimiz… Biz ularning qudratli davlatchiligi va madaniyatining merosxo'rlarimiz»."], by: ["Зиёдулла Мукимов, учёный-правовед", "Ziyodulla Muqimov, huquqshunos olim"] }
  ],
  recap: [
    { h: ["Хорасан", "Xuroson"], t: ["Яблоко раздора.", "Nizo olmasi."] },
    { h: ["Османы", "Usmonlilar"], t: ["Союзники.", "Ittifoqchilar."] }
  ],
  qa: [
    { q: ["Почему Бабуриды не вступили в союз против Сефевидов?", "Boburiylar nega Safaviylarga qarshi ittifoq tuzmadi?"], a: ["Им был выгоден мир с Ираном, а усиление Шейбанидов опасно.", "Ularga Eron bilan tinchlik foydali, Shayboniylar kuchayishi xavfli edi."] },
    { q: ["Почему Россия искала связей с Бухарой?", "Rossiya nega Buxoro bilan aloqa izlagan?"], a: ["Сибирским подданным нужны были купцы и товары.", "Sibirdagi fuqarolarga savdogarlar va mollar kerak edi."] }
  ],
  quiz: [
    { q: ["Кто начал войну с Сефевидами в 1576 г.?", "1576-yilda Safaviylarga kim urush boshladi?"], o: [["Акбар", "Akbar"], ["Мурад III", "Murod III"], ["Иван Грозный", "Ivan Grozniy"], ["Кучум", "Ko'chum"]], a: 1 },
    { q: ["Союзник Шейбанидов:", "Shayboniylar ittifoqchisi:"], o: [["Сефевиды", "Safaviylar"], ["Османская империя", "Usmonli imperiyasi"], ["Казахи", "Qozoqlar"], ["Калмыки", "Qalmoqlar"]], a: 1 },
    { q: ["Когда Москва взяла Казань?", "Moskva Qozonni qachon oldi?"], o: ["1552", "1556", "1563", "1581"], a: 0 }
  ],
  cards: [
    { f: ["Сефевиды", "Safaviylar"], b: ["Шиитская династия Ирана", "Eronning shia sulolasi"] },
    { f: ["Кучум-хан", "Ko'chumxon"], b: ["Хан Сибири, союзник Бухары", "Sibir xoni, Buxoro ittifoqchisi"] }
  ],
  homework: ["Почему Шейбаниды вступили в экономические отношения с Россией?", "Shayboniylar nega Rossiya bilan iqtisodiy aloqaga kirishgan?"]
}
);
