// 5-sinf. Tarixdan hikoyalar (A. Ziyo, S. Xolxo'jayev, 2026) — 27 mavzu, 16 dars
COURSES["5-hik"].topics.push(
{
  id: 1, num: "1–2",
  title: ["Первый шаг на урок истории. Независимость. Родина. Знания", "Tarix darsiga ilk qadam. Mustaqillik. Vatan. Bilim"],
  sub: ["Один народ — одно государство", "Bir xalq — bir davlat"],
  slides: [
    { type: "points", title: ["Зачем нужна история?", "Tarix fani nega kerak?"], items: [
      { h: ["Путеводная звезда", "Yo'lchi yulduz"], t: ["История показывает, откуда мы, как родились государственность, традиции и ценности.", "Tarix qayerdan kelganimizni, davlatchilik, an'ana va qadriyatlar qanday tug'ilganini ko'rsatadi."] },
      { h: ["Слово «тарих»", "«Tarix» so'zi"], t: ["Арабское слово: время, год, месяц, день, эпоха, прошлое.", "Arabcha so'z: vaqt, yil, oy, kun, davr, o'tmish."] },
      { h: ["3000 лет", "3000 yil"], t: ["Уже 3000 лет мы — один народ, одно государство.", "3000 yildan beri biz — bir xalq, bir davlatmiz."] }
    ]},
    { type: "pyramid", title: ["Четыре понятия историка", "Tarixchining to'rt tushunchasi"], items: [
      { h: ["Исторические сведения", "Tarixiy ma'lumotlar"], t: ["Достоверные, предположительные, вымышленные, ложные.", "Ishonchli, taxminiy, to'qima, yolg'on."] },
      { h: ["Исторический факт", "Tarixiy fakt"], t: ["Подтверждён надёжными источниками: Хорезми — основатель десятичного счёта.", "Ishonchli manbalar bilan tasdiqlangan: Xorazmiy — o'nlik sanoq asoschisi."] },
      { h: ["Историческое событие", "Tarixiy voqea"], t: ["Строительство Аксарая началось в 1380 году.", "Oqsaroy qurilishi 1380-yilda boshlangan."] },
      { h: ["Историческая личность", "Tarixiy shaxs"], t: ["Амир Темур, Беруни, Ибн Сина, Бехбуди.", "Amir Temur, Beruniy, Ibn Sino, Behbudiy."] }
    ]},
    { type: "person", name: ["Абу Райхан Беруни", "Abu Rayhon Beruniy"], years: "973–1048", role: ["Великий учёный-энциклопедист", "Buyuk qomusiy olim"], look: { hat: "turban", beard: "long", robe: "#2c5f8a", robe2: "#d4af37", old: true }, facts: [
      ["Родился в 973 г. в Кяте (ныне Беруни) в Хорезме.", "973-yilda Xorazmning Kat (hozirgi Beruniy) shahrida tug'ilgan."],
      ["В 1030 г. предсказал существование суши за океаном — Америки.", "1030-yilda okean ortida quruqlik — Amerika borligini bashorat qilgan."],
      ["Скончался в 1048 г. в Газне (Афганистан).", "1048-yilda G'aznada (Afg'oniston) vafot etgan."]
    ]},
    { type: "timeline", title: ["День независимости", "Mustaqillik kuni"], events: [
      { y: "31.08.1991", t: ["Провозглашена государственная независимость", "Davlat mustaqilligi e'lon qilindi"] },
      { y: ["1 сентября", "1-sentabr"], t: ["Великий праздник — День независимости", "Buyuk bayram — Mustaqillik kuni"] },
      { y: "8.09.2016", t: ["Начало исторического этапа Нового Узбекистана", "Yangi O'zbekiston tarixiy bosqichining boshlanishi"] }
    ]}
  ],
  recap: [
    { h: ["История", "Tarix"], t: ["Путеводная звезда народа.", "Xalqning yo'lchi yulduzi."] },
    { h: ["1 сентября", "1-sentabr"], t: ["День независимости.", "Mustaqillik kuni."] }
  ],
  qa: [
    { q: ["Чем факт отличается от сведения?", "Fakt ma'lumotdan nimasi bilan farq qiladi?"], a: ["Факт подтверждён надёжными источниками, а сведение может быть и ложным.", "Fakt ishonchli manbalar bilan tasdiqlangan, ma'lumot esa yolg'on ham bo'lishi mumkin."] },
    { q: ["Как беречь независимость?", "Mustaqillikni qanday asrash kerak?"], a: ["Любить Родину, знать её историю, хорошо учиться, чтить флаг, герб и гимн.", "Vatanni sevish, tarixini bilish, yaxshi o'qish, bayroq, gerb va madhiyani hurmat qilish."] },
    { q: ["Как слушают гимн?", "Madhiya qanday tinglanadi?"], a: ["Стоя, приложив правую руку к груди.", "Tik turib, o'ng qo'lni ko'krakka qo'yib."] }
  ],
  quiz: [
    { q: ["День независимости Узбекистана:", "O'zbekiston Mustaqillik kuni:"], o: [["1 сентября", "1-sentabr"], ["8 декабря", "8-dekabr"], ["21 марта", "21-mart"], ["9 мая", "9-may"]], a: 0 },
    { q: ["Беруни предсказал существование…", "Beruniy nimaning mavjudligini bashorat qilgan?"], o: [["Америки", "Amerika"], ["Австралии", "Avstraliya"], ["Антарктиды", "Antarktida"], ["Луны", "Oy"]], a: 0 },
    { q: ["Слово «тарих» — из какого языка?", "«Tarix» so'zi qaysi tildan?"], o: [["арабского", "arab"], ["персидского", "fors"], ["греческого", "yunon"], ["русского", "rus"]], a: 0 }
  ],
  cards: [
    { f: ["Сахибкиран", "Sohibqiron"], b: ["Почётный титул Амира Темура", "Amir Temurning faxriy unvoni"] },
    { f: ["Родина", "Vatan"], b: ["Дом, махалля, село, город, край", "Uy, mahalla, qishloq, shahar, o'lka"] }
  ],
  match: [[["Хорезми", "Xorazmiy"], ["Десятичный счёт", "O'nlik sanoq"]], [["Навои", "Navoiy"], ["«Хамса»", "«Xamsa»"]], [["Беруни", "Beruniy"], ["Америка", "Amerika"]], [["Амир Темур", "Amir Temur"], ["Аксарай", "Oqsaroy"]]],
  homework: ["Выписать 3 исторические личности, 3 факта и 3 события.", "3 ta tarixiy shaxs, 3 ta fakt va 3 ta voqeani yozib chiqish."]
},
{
  id: 2, num: "3–4",
  title: ["Знаем ли мы своё прошлое?", "O'tmishimizni bilamizmi?"],
  sub: ["Семья, родословная, памятники, община", "Oila, shajara, yodgorliklar, jamoa"],
  slides: [
    { type: "points", title: ["Моя семья", "Mening oilam"], items: [
      { h: ["Родина начинается с семьи", "Vatan oiladan boshlanadi"], t: ["Народ Узбекистана — единое объединение миллионов семей.", "O'zbekiston xalqi — millionlab oilalarning yagona birlashmasi."] },
      { h: ["Биография", "Tarjimai hol"], t: ["Ф. И. О., дата и место рождения, профессия.", "F. I. Sh., tug'ilgan sana va joy, kasb."] },
      { h: ["Шаджара", "Shajara"], t: ["Родословная — дерево: корни — предки, ветви — дети и внуки.", "Shajara — daraxt: ildizlar — ajdodlar, shoxlar — farzand va nevaralar."] }
    ]},
    { type: "relic", kind: "toshqurol", name: ["От пещер к уютным домам", "G'ordan shinam uygacha"], what: ["Этапы жилища", "Uy-joy bosqichlari"], facts: [
      ["1. Природные укрытия — гроты (унгур) и расщелины.", "1. Tabiiy panohlar — g'orlar (ungur) va yoriqlar."],
      ["2. Шалаши и землянки из веток, костей и шкур.", "2. Shox, suyak va terilardan chaylalar va yerto'lalar."],
      ["3. Прочные дома из пахсы, гували и камня; в Самарканде найдено жилище 16 000–33 000-летней давности.", "3. Paxsa, guvala va toshdan mustahkam uylar; Samarqandda 16 000–33 000 yillik turar joy topilgan."],
      ["4. Кварталы-махалли — благородная ценность узбеков.", "4. Mahallalar — o'zbeklarning oliy qadriyati."]
    ]},
    { type: "points", title: ["Историко-культурные памятники", "Tarixiy-madaniy yodgorliklar"], items: [
      { h: ["Археологические", "Arxeologik"], t: ["Остатки древних городов и крепостей.", "Qadimiy shahar va qal'alar qoldiqlari."] },
      { h: ["Исторические сооружения", "Tarixiy inshootlar"], t: ["Дворцы, медресе, мечети, минареты, мосты.", "Saroylar, madrasalar, masjidlar, minoralar, ko'priklar."] },
      { h: ["Культурные ценности", "Madaniy boyliklar"], t: ["Посуда, оружие, украшения, книги в музеях.", "Muzeylardagi idishlar, qurollar, taqinchoqlar, kitoblar."] },
      { h: ["Достопримечательности", "Diqqatga sazovor joylar"], t: ["Места, которые все стремятся увидеть.", "Hamma ko'rishga intiladigan joylar."] }
    ]},
    { type: "pyramid", title: ["Человеческие общности", "Insoniy jamoalar"], items: [
      { h: ["Малая", "Kichik"], t: ["Семья, махалля, село.", "Oila, mahalla, qishloq."] },
      { h: ["Крупная", "Katta"], t: ["Народ, нация (узбекский народ).", "Xalq, millat (o'zbek xalqi)."] },
      { h: ["Общечеловеческая", "Umuminsoniy"], t: ["Всё человечество.", "Butun insoniyat."] }
    ]}
  ],
  recap: [
    { h: ["Шаджара", "Shajara"], t: ["Родословное древо.", "Nasl-nasab daraxti."] },
    { h: ["Махалля", "Mahalla"], t: ["Малая родина.", "Kichik vatan."] }
  ],
  qa: [
    { q: ["Почему древние люди жили общиной?", "Qadimgi odamlar nega jamoa bo'lib yashagan?"], a: ["В одиночку не выжить перед хищниками и стихией.", "Yirtqichlar va tabiat ofatlari oldida yolg'iz omon qolib bo'lmaydi."] },
    { q: ["Что такое «Добродетельное общество» Фараби?", "Forobiyning «Fozil odamlar jamiyati» nima?"], a: ["Общество знающих, честных, трудолюбивых, отзывчивых людей, любящих Родину.", "Bilimli, halol, mehnatsevar, mehribon, Vatanni sevuvchi odamlar jamiyati."] }
  ],
  quiz: [
    { q: ["Родословная по-узбекски:", "Nasl-nasab o'zbekcha:"], o: [["шаджара", "shajara"], ["тамга", "tamg'a"], ["туг", "tug'"], ["зидж", "zij"]], a: 0 },
    { q: ["Пахса — это…", "Paxsa — bu…"], o: [["стена из слоёв глины", "loy qatlamlaridan devor"], ["пещера", "g'or"], ["шалаш", "chayla"], ["ковёр", "gilam"]], a: 0 }
  ],
  cards: [
    { f: ["Археолог", "Arxeolog"], b: ["Изучает прошлое по находкам из земли", "O'tmishni yer ostidan topilmalar orqali o'rganadi"] },
    { f: ["Эль, юрт", "El, yurt"], b: ["Народ, государство; Родина, дом", "Xalq, davlat; Vatan, uy"] }
  ],
  order: [["Гроты и пещеры", "G'orlar"], ["Шалаши и землянки", "Chayla va yerto'lalar"], ["Дома из пахсы и гували", "Paxsa va guvala uylar"], ["Махалли", "Mahallalar"]],
  orderTitle: ["Как менялось жилище", "Uy-joy qanday o'zgargan"],
  homework: ["Составить с родителями шаджару своей семьи.", "Ota-ona bilan oilaviy shajarani tuzish."]
},
{
  id: 3, num: "5",
  title: ["Взгляд на историю через карты", "Xaritalar orqali tarixga nazar"],
  sub: ["Как появились карты?", "Xaritalar qanday paydo bo'lgan?"],
  slides: [
    { type: "map", title: ["Первые карты", "Ilk xaritalar"], steps: [
      { view: [-12, 25, 80, 58], year: ["27 000 лет назад", "27 000 yil oldin"], text: ["Село Павлов (Чехия): карта на бивне мамонта — ручьи, горы, дороги.", "Pavlov qishlog'i (Chexiya): mamont tishidagi xarita — soylar, tog'lar, yo'llar."], marks: [{ c: "pavlov", t: ["Павлов", "Pavlov"] }] },
      { view: [-12, 25, 80, 58], year: ["4000–5000 лет назад", "4000–5000 yil oldin"], text: ["Саймалы-Таш (Фергана): наскальный план дома или селения.", "Saymalitosh (Farg'ona): uy yoki qishloq rejasi tasviri."], marks: [{ c: "andijon", t: ["Саймалы-Таш", "Saymalitosh"] }] }
    ]},
    { type: "points", title: ["Открытия наших предков", "Ajdodlarimiz kashfiyotlari"], items: [
      { h: ["Мухаммад Хорезми (IX в.)", "Muhammad Xorazmiy (IX asr)"], t: ["«Картина Земли»: координаты 2402 городов, рек, морей и гор.", "«Surat al-arz»: 2402 shahar, daryo, dengiz va tog'larning o'rni."] },
      { h: ["Абу Райхан Беруни", "Abu Rayhon Beruniy"], t: ["Радиус Земли 6490 км (сегодня 6371) — ошибка всего 119 км!", "Yer radiusi 6490 km (bugun 6371) — xato atigi 119 km!"] },
      { h: ["Махмуд Кашгари (XI в.)", "Mahmud Koshg'ariy (XI asr)"], t: ["Одна из первых цветных карт мира; в центре — Туран.", "Dunyoning ilk rangli xaritalaridan biri; markazda — Turon."] }
    ]},
    { type: "map", title: ["Держава Амира Темура", "Amir Temur davlati"], steps: [
      { view: [20, 20, 90, 58], year: "1405", text: ["От Средиземного моря до Китая, от Москвы до Дели.", "O'rta dengizdan Xitoygacha, Moskvadan Dehligacha."], marks: [{ c: "samarqand", t: ["Самарканд — столица", "Samarqand — poytaxt"] }, { c: "dehli", t: ["Дели", "Dehli"] }, { c: "moskva", t: ["Москва", "Moskva"] }, { c: "damashq", t: ["Дамаск", "Damashq"] }] },
      { view: [55, 36, 74, 46], year: ["Сегодня", "Bugun"], text: ["Узбекистан: 12 областей, Каракалпакстан и город Ташкент.", "O'zbekiston: 12 viloyat, Qoraqalpog'iston va Toshkent shahri."], marks: [{ c: "toshkent", t: ["Ташкент", "Toshkent"] }, { c: "nukus", t: ["Нукус", "Nukus"] }, { c: "termiz", t: ["Термез", "Termiz"] }, { c: "andijon", t: ["Андижан", "Andijon"] }] }
    ]}
  ],
  recap: [
    { h: ["Павлов", "Pavlov"], t: ["Карта на бивне мамонта.", "Mamont tishidagi xarita."] },
    { h: ["Кашгари", "Koshg'ariy"], t: ["Цветная карта, в центре Туран.", "Rangli xarita, markazda Turon."] }
  ],
  qa: [
    { q: ["Кому больше всего были нужны карты?", "Xaritalar kimlarga eng ko'p kerak bo'lgan?"], a: ["Купцам, путешественникам, паломникам и полководцам.", "Savdogarlar, sayyohlar, ziyoratchilar va sarkardalarga."] },
    { q: ["Какие цвета на карте Кашгари?", "Koshg'ariy xaritasida qanday ranglar bor?"], a: ["Моря и реки — синие, горы — красные, пустыни — жёлтые.", "Dengiz va daryolar — ko'k, tog'lar — qizil, cho'llar — sariq."] }
  ],
  quiz: [
    { q: ["Радиус Земли по Беруни:", "Beruniy bo'yicha Yer radiusi:"], o: ["5000 км", "6490 км", "7000 км", "12 742 км"], a: 1 },
    { q: ["Сколько областей в Узбекистане?", "O'zbekistonda nechta viloyat bor?"], o: ["10", "12", "14", "15"], a: 1 },
    { q: ["Что в центре карты Кашгари?", "Koshg'ariy xaritasi markazida nima?"], o: [["Туран", "Turon"], ["Китай", "Xitoy"], ["Египет", "Misr"], ["Америка", "Amerika"]], a: 0 }
  ],
  cards: [
    { f: ["Харита", "Xarita"], b: ["Арабское слово — карта", "Arabcha so'z — karta"] },
    { f: ["Ориентирование", "Mo'ljal olish"], b: ["По Солнцу, звёздам, горам", "Quyosh, yulduzlar, tog'lar bo'yicha"] }
  ],
  homework: ["Нарисовать план пути от дома до школы.", "Uydan maktabgacha yo'l rejasini chizish."]
},
{
  id: 4, num: "6–7",
  title: ["Древнейшие люди", "Eng qadimgi odamlar"],
  sub: ["Туран — край древних людей", "Turon — qadimgi odamlar yurti"],
  slides: [
    { type: "map", title: ["Стоянки Турана", "Turon manzilgohlari"], steps: [
      { view: [62, 36, 74, 43.5], year: ["1 млн лет назад", "1 mln yil oldin"], text: ["Пещера Селунгур (Фергана): кости «человека прямоходящего».", "Selung'ur g'ori (Farg'ona): «tik yuruvchi odam» suyaklari."], marks: [{ c: "selungur", t: ["Селунгур", "Selung'ur"] }] },
      { view: [62, 36, 74, 43.5], year: ["800 000–40 000 лет", "800 000–40 000 yil"], text: ["Кульбулак, Обирахмат (Ташкент), Аманкутан (Самарканд), Тешик-Таш (Сурхандарья).", "Ko'lbuloq, Obirahmat (Toshkent), Omonqo'ton (Samarqand), Teshiktosh (Surxondaryo)."], marks: [{ c: "obirahmat", t: ["Обирахмат", "Obirahmat"] }, { c: "samarqand", t: ["Аманкутан", "Omonqo'ton"] }, { c: "teshiktosh", t: ["Тешик-Таш", "Teshiktosh"] }] },
      { view: [62, 36, 74, 43.5], year: ["14 000 лет назад", "14 000 yil oldin"], text: ["Зараутсай: охотники с луками — лук изобретён в Туране не менее 10 000 лет назад.", "Zarautsoy: kamonli ovchilar — kamon Turonda kamida 10 000 yil oldin ixtiro qilingan."], marks: [{ c: "zarautsoy", t: ["Зараутсай", "Zarautsoy"] }] }
    ]},
    { type: "relic", kind: "olov", name: ["Огонь", "Olov"], what: ["Первое великое открытие", "Birinchi buyuk kashfiyot"], facts: [
      ["1,5 млн лет назад люди научились сохранять огонь от молний и пожаров.", "1,5 mln yil oldin odamlar chaqmoq va yong'indan olovni saqlashni o'rgangan."],
      ["400 000 лет назад научились добывать огонь сами — искрой от камня или трением палки.", "400 000 yil oldin olovni o'zlari olishni o'rgangan — toshdan uchqun yoki tayoq ishqalab."],
      ["Огонь грел, освещал, жарил мясо, отпугивал зверей и помог заселить холодные земли.", "Olov isitgan, yoritgan, go'sht pishirgan, hayvonlarni qo'rqitgan va sovuq yerlarni o'zlashtirishga yordam bergan."]
    ]},
    { type: "timeline", title: ["Эпохи", "Davrlar"], events: [
      { y: ["2,6 млн – 6000 лет назад", "2,6 mln – 6000 yil oldin"], t: ["Каменный век — орудия из камня", "Tosh davri — toshdan qurollar"] },
      { y: ["≈ 7000 лет назад", "≈ 7000 yil oldin"], t: ["Начали обрабатывать медь", "Misga ishlov berish boshlandi"] },
      { y: ["5000–3000 лет назад", "5000–3000 yil oldin"], t: ["Бронзовый век: медь + олово = бронза", "Bronza davri: mis + qalay = bronza"] },
      { y: ["≈ 3000 лет назад", "≈ 3000 yil oldin"], t: ["Железный век", "Temir davri"] }
    ]},
    { type: "relic", kind: "kamon", name: ["Лук и стрелы", "Kamon va o'q"], what: ["Зараутсай, Сурхандарья", "Zarautsoy, Surxondaryo"], facts: [
      ["Позволили охотиться издалека, не приближаясь к зверю.", "Hayvonga yaqinlashmay, uzoqdan ov qilish imkonini bergan."],
      ["Сберегли жизни охотников и сделали охоту добычливее.", "Ovchilar hayotini saqlab, ovni samaraliroq qilgan."],
      ["Первые орудия: рубило, нож, скребок, шило, игла, наконечники.", "Ilk qurollar: chopqi, pichoq, qirg'ich, bigiz, igna, uchliklar."]
    ]}
  ],
  recap: [
    { h: ["Селунгур", "Selung'ur"], t: ["1 млн лет.", "1 mln yil."] },
    { h: ["Огонь", "Olov"], t: ["400 000 лет назад — добыт сам.", "400 000 yil oldin — o'zi olingan."] }
  ],
  qa: [
    { q: ["Почему эпохи названы по материалам?", "Davrlar nega materiallar nomi bilan atalgan?"], a: ["По тому, из чего делали орудия: камень, бронза, железо.", "Qurollar nimadan yasalganiga ko'ra: tosh, bronza, temir."] },
    { q: ["Чем металл лучше камня?", "Metall toshdan nimasi bilan yaxshi?"], a: ["Прочнее, его можно переплавить и сделать новое орудие.", "Mustahkamroq, uni qayta eritib yangi qurol yasash mumkin."] },
    { q: ["Чем прославился Махмуд Чагмини?", "Mahmud Chag'miniy nima bilan mashhur?"], a: ["Изучал «неделимую частицу» — атом; погиб, защищая Ургенч в 1221 г.", "«Bo'linmas zarra» — atomni o'rgangan; 1221-yilda Urganchni himoya qilib halok bo'lgan."] }
  ],
  quiz: [
    { q: ["Бронза — это сплав меди и…", "Bronza — mis va … qotishmasi"], o: [["олова", "qalay"], ["железа", "temir"], ["золота", "oltin"], ["серебра", "kumush"]], a: 0 },
    { q: ["Самая древняя стоянка Узбекистана:", "O'zbekistonning eng qadimgi manzilgohi:"], o: [["Селунгур", "Selung'ur"], ["Сополлитепа", "Sopollitepa"], ["Афрасиаб", "Afrosiyob"], ["Топраккала", "Tuproqqal'a"]], a: 0 },
    { q: ["Искусственно добывать огонь научились…", "Olovni sun'iy olishni o'rganishgan…"], o: [["400 000 лет назад", "400 000 yil oldin"], ["10 000 лет назад", "10 000 yil oldin"], ["3000 лет назад", "3000 yil oldin"], ["2 млн лет назад", "2 mln yil oldin"]], a: 0 }
  ],
  cards: [
    { f: ["Собирательство", "Termachilik"], b: ["Сбор плодов и корней", "Meva va ildizlarni terish"] },
    { f: ["Туран", "Turon"], b: ["Древнее название Центральной Азии (до 1924)", "Markaziy Osiyoning qadimiy nomi (1924-yilgacha)"] }
  ],
  order: [["Каменный век", "Tosh davri"], ["Медь", "Mis"], ["Бронзовый век", "Bronza davri"], ["Железный век", "Temir davri"]],
  orderTitle: ["Эпохи по порядку", "Davrlar tartibi"],
  homework: ["Нарисовать орудия каменного века.", "Tosh davri qurollarini chizish."]
},
{
  id: 5, num: "8–9",
  title: ["Культура: начало оседлой жизни и городов", "Madaniyat: o'troq hayot va shaharlarning boshlanishi"],
  sub: ["Земледелие, вода, города", "Dehqonchilik, suv, shaharlar"],
  slides: [
    { type: "map", title: ["Очаги земледелия", "Dehqonchilik o'choqlari"], steps: [
      { view: [25, 22, 75, 45], year: ["11 000–12 000 лет назад", "11 000–12 000 yil oldin"], text: ["«Плодородный полумесяц»: Нил, Тигр, Евфрат — первые земледельцы.", "«Unumdor yarim oy»: Nil, Dajla, Furot — ilk dehqonlar."], marks: [{ c: "memfis", t: ["Мемфис", "Memfis"] }, { c: "ur", t: ["Ур", "Ur"] }, { c: "quddus", t: ["Иерихон", "Iyerixon"] }] },
      { view: [25, 22, 75, 45], year: ["≈ 8000 лет назад", "≈ 8000 yil oldin"], text: ["Туран: пшеница и ячмень в долинах Амударьи, Сырдарьи, Зарафшана.", "Turon: Amudaryo, Sirdaryo, Zarafshon vodiylarida bug'doy va arpa."], marks: [{ c: "sopollitepa", t: ["Сополлитепа", "Sopollitepa"] }, { c: "jarqoton", t: ["Джаркутан", "Jarqo'ton"] }, { c: "dalvarzin", t: ["Дальварзин", "Dalvarzin"] }] }
    ]},
    { type: "relic", kind: "chigir", name: ["Вода — источник жизни", "Suv — hayot manbai"], what: ["Орошаемое земледелие Турана", "Turonning sug'orma dehqonchiligi"], facts: [
      ["Искусственное орошение в Туране — уже 6000 лет назад.", "Turonda sun'iy sug'orish — 6000 yil oldin."],
      ["Арык Джаркутан (Сурхан) — 2700–3500 лет; Кюзелигыр в Хорезме — до 50 км.", "Jarqo'ton arig'i (Surxon) — 2700–3500 yil; Xorazmdagi Ko'zaliqir — 50 km gacha."],
      ["Плотины от наводнений и водохранилища на засуху.", "Toshqindan to'g'onlar, qurg'oqchilikka suv omborlari."],
      ["Загрязнявших воду строго наказывали.", "Suvni ifloslantirganlar qattiq jazolangan."]
    ]},
    { type: "points", title: ["От поля к городу", "Daladan shaharga"], items: [
      { h: ["Ремёсла", "Hunarlar"], t: ["Гончарное дело, обработка меди.", "Kulolchilik, misga ishlov berish."] },
      { h: ["Обмен", "Ayirboshlash"], t: ["Зерно на нож — так началась торговля.", "Donni pichoqqa — savdo shunday boshlangan."] },
      { h: ["Стены", "Devorlar"], t: ["«Спокоен край — спокоен народ»: крепости и ворота.", "«Yurt tinch — sen tinch»: qal'alar va darvozalar."] },
      { h: ["Туран — 4000 лет назад", "Turon — 4000 yil oldin"], t: ["Хлопок, шёлк, виноград, миндаль, инжир.", "Paxta, ipak, uzum, bodom, anjir."] }
    ]},
    { type: "timeline", title: ["Возраст наших городов", "Shaharlarimiz yoshi"], events: [
      { y: "3000", t: ["Самарканд", "Samarqand"] },
      { y: "2700", t: ["Карши, Шахрисабз", "Qarshi, Shahrisabz"] },
      { y: "2500", t: ["Бухара, Хива, Термез", "Buxoro, Xiva, Termiz"] },
      { y: "2300", t: ["Джизак", "Jizzax"] },
      { y: "2200", t: ["Ташкент", "Toshkent"] },
      { y: "2000", t: ["Маргилан, Коканд", "Marg'ilon, Qo'qon"] }
    ]}
  ],
  recap: [
    { h: ["Плодородный полумесяц", "Unumdor yarim oy"], t: ["Первое земледелие.", "Ilk dehqonchilik."] },
    { h: ["Самарканд", "Samarqand"], t: ["3000 лет.", "3000 yil."] }
  ],
  qa: [
    { q: ["Почему поселения строили у рек?", "Qishloqlar nega daryo bo'yida qurilgan?"], a: ["Вода нужна для полей, скота и жизни.", "Suv dala, chorva va hayot uchun kerak."] },
    { q: ["Что изменило земледелие?", "Dehqonchilik nimani o'zgartirdi?"], a: ["Люди осели, появились склады, ремёсла, обмен и города.", "Odamlar o'troqlashdi, omborlar, hunarlar, ayirboshlash va shaharlar paydo bo'ldi."] }
  ],
  quiz: [
    { q: ["Земледелие появилось…", "Dehqonchilik paydo bo'lgan…"], o: [["11 000–12 000 лет назад", "11 000–12 000 yil oldin"], ["1 млн лет назад", "1 mln yil oldin"], ["500 лет назад", "500 yil oldin"], ["100 000 лет назад", "100 000 yil oldin"]], a: 0 },
    { q: ["Возраст Ташкента:", "Toshkentning yoshi:"], o: ["2000", "2200", "2500", "3000"], a: 1 },
    { q: ["Орошение в Туране началось…", "Turonda sug'orish boshlangan…"], o: [["6000 лет назад", "6000 yil oldin"], ["600 лет назад", "600 yil oldin"], ["60 000 лет назад", "60 000 yil oldin"], ["1000 лет назад", "1000 yil oldin"]], a: 0 }
  ],
  cards: [
    { f: ["Оседлая культура", "O'troq madaniyat"], b: ["Жизнь на одном месте", "Bir joyda yashash"] },
    { f: ["Скотоводство", "Chorvachilik"], b: ["Разведение скота", "Mol boqish"] }
  ],
  match: [[["Самарканд", "Samarqand"], ["3000", "3000"]], [["Бухара", "Buxoro"], ["2500", "2500"]], [["Ташкент", "Toshkent"], ["2200", "2200"]], [["Коканд", "Qo'qon"], ["2000", "2000"]]],
  homework: ["Узнать возраст своего города или района.", "O'z shahri yoki tumanining yoshini bilish."]
},
{
  id: 6, num: "10",
  title: ["Образование в истории", "Tarixda ta'lim"],
  sub: ["Уважение к наставникам. Джадиды", "Ustozlarga hurmat. Jadidlar"],
  slides: [
    { type: "points", title: ["Поучительные истории", "Ibratli hikoyalar"], items: [
      { h: ["Завещание Амира Темура", "Amir Temur vasiyati"], t: ["«Похороните меня в ногах моего наставника» — Сайида Бараки.", "«Meni ustozim — Sayyid Baraka oyog'i ostiga dafn eting»."] },
      { h: ["Улугбек", "Ulug'bek"], t: ["Через 50 лет узнал своего детского учителя Арифа Азари и щедро одарил.", "50 yildan keyin bolalikdagi ustozi Orif Ozariyni tanib, sovg'alar bergan."] },
      { h: ["Навои и Лутфи", "Navoiy va Lutfiy"], t: ["Навои назвал Лутфи «Султаном царства слова».", "Navoiy Lutfiyni «So'z mulkining sultoni» deb atagan."] },
      { h: ["Бухари и Термези", "Buxoriy va Termiziy"], t: ["Когда умер наставник, Термези от скорби ослеп.", "Ustozi vafot etganda Termiziy qayg'udan ko'r bo'lib qolgan."] }
    ]},
    { type: "relic", kind: "madrasa", name: ["Древние университеты", "Qadimiy universitetlar"], what: ["Бухара и Самарканд", "Buxoro va Samarqand"], facts: [
      ["Медресе Фарджак в Бухаре — одно из первых в мире; сгорело в 937 г.", "Buxorodagi Farjak madrasasi — dunyodagi ilk madrasalardan; 937-yilda yonib ketgan."],
      ["В XI веке в одном Самарканде — 17 медресе; Оксфорд (1096) и Кембридж (1209) ещё не было.", "XI asrda birgina Samarqandda 17 madrasa; Oksford (1096) va Kembrij (1209) hali yo'q edi."],
      ["Предметы: математика, астрономия, география, медицина, история, логика.", "Fanlar: matematika, astronomiya, geografiya, tibbiyot, tarix, mantiq."],
      ["Регистан — три вуза на одной площади: Улугбек, Шердор, Тилля-Кари.", "Registon — bir maydonda uch oliy o'quv yurti: Ulug'bek, Sherdor, Tillakori."]
    ]},
    { type: "person", name: ["Абдулла Авлони", "Abdulla Avloniy"], years: "1878–1934", role: ["Джадид, просветитель", "Jadid, ma'rifatparvar"], look: { hat: "kalpak", beard: "short", robe: "#3a3a4a", robe2: "#8a7a5a" }, facts: [
      ["«Воспитание для нас — вопрос жизни или смерти».", "«Tarbiya biz uchun yo hayot — yo mamot masalasidir»."],
      ["Открывал новые школы, писал учебники.", "Yangi maktablar ochgan, darsliklar yozgan."],
      ["Ввёл перемены между уроками и переводные экзамены.", "Darslar orasida tanaffus va ko'chirish imtihonlarini joriy qilgan."]
    ]},
    { type: "points", title: ["Кто такие джадиды?", "Jadidlar kimlar?"], items: [
      { h: ["«Джадид» — новый", "«Jadid» — yangi"], t: ["Хотели обновить управление, школу, хозяйство, семью.", "Boshqaruv, maktab, xo'jalik, oilani yangilashni istaganlar."] },
      { h: ["Девиз", "Shior"], t: ["«Спасение — в образовании, спасение — в воспитании!»", "«Najot — ta'limda, najot — tarbiyada!»"] },
      { h: ["Жертва", "Qurbonlik"], t: ["Бехбуди, Мунавваркары, Фитрат, Авлони, Чулпан — репрессированы советской властью.", "Behbudiy, Munavvarqori, Fitrat, Avloniy, Cho'lpon — sovet hokimiyati qatag'on qilgan."] }
    ]}
  ],
  recap: [
    { h: ["Фарджак", "Farjak"], t: ["Древнейшее медресе.", "Eng qadimiy madrasa."] },
    { h: ["Джадиды", "Jadidlar"], t: ["Спасение — в образовании.", "Najot — ta'limda."] }
  ],
  qa: [
    { q: ["Что хотел сказать Амир Темур своим завещанием?", "Amir Temur vasiyati bilan nima demoqchi bo'lgan?"], a: ["Что наставник выше ученика даже после смерти.", "Ustoz o'limdan keyin ham shogirddan yuqori turadi."] },
    { q: ["Как джадиды помогали молодёжи?", "Jadidlar yoshlarga qanday yordam bergan?"], a: ["Открывали новометодные школы, отправляли учиться в Германию и Турцию.", "Usuli jadid maktablari ochgan, Germaniya va Turkiyaga o'qishga yuborgan."] }
  ],
  quiz: [
    { q: ["День учителей и наставников:", "O'qituvchi va murabbiylar kuni:"], o: [["1 октября", "1-oktabr"], ["1 сентября", "1-sentabr"], ["8 марта", "8-mart"], ["9 мая", "9-may"]], a: 0 },
    { q: ["«Джадид» означает…", "«Jadid» degani…"], o: [["новый", "yangi"], ["старый", "eski"], ["учитель", "o'qituvchi"], ["книга", "kitob"]], a: 0 },
    { q: ["Наставник Амира Темура:", "Amir Temurning ustozi:"], o: [["Сайид Барака", "Sayyid Baraka"], ["Лутфи", "Lutfiy"], ["Ариф Азари", "Orif Ozariy"], ["Бухари", "Buxoriy"]], a: 0 }
  ],
  cards: [
    { f: ["Медресе", "Madrasa"], b: ["Высшая школа прошлого", "O'tmishning oliy maktabi"] },
    { f: ["Репрессия", "Qatag'on"], b: ["Несправедливое преследование", "Nohaq ta'qib"] }
  ],
  match: [[["Темур", "Temur"], ["Сайид Барака", "Sayyid Baraka"]], [["Улугбек", "Ulug'bek"], ["Ариф Азари", "Orif Ozariy"]], [["Навои", "Navoiy"], ["Лутфи", "Lutfiy"]], [["Термези", "Termiziy"], ["Бухари", "Buxoriy"]]],
  homework: ["Написать письмо благодарности своему учителю.", "O'z ustoziga minnatdorlik maktubi yozish."]
},
{
  id: 7, num: "11–12",
  title: ["История государственности", "Davlatchilik tarixi"],
  sub: ["Узбекское государство, Алп Эр Тонга, Туранская цивилизация", "O'zbek davlati, Alp Er To'nga, Turon sivilizatsiyasi"],
  slides: [
    { type: "points", title: ["Государство — как дом", "Davlat — uy kabi"], items: [
      { h: ["7000 и 195", "7000 va 195"], t: ["Народов в мире более 7000, а государств — 195.", "Dunyoda 7000 dan ortiq xalq, davlat esa 195 ta."] },
      { h: ["Узбекистан", "O'zbekiston"], t: ["448 978 км², 39 млн человек, граница 7090 км, сум, столица Ташкент.", "448 978 km², 39 mln aholi, chegara 7090 km, so'm, poytaxt Toshkent."] },
      { h: ["Фараби", "Forobiy"], t: ["«Задача государства — вести людей к счастью через науку и нравственность».", "«Davlat vazifasi — odamlarni ilm va axloq orqali saodatga yetaklash»."] }
    ]},
    { type: "map", title: ["Первые государства", "Ilk davlatlar"], steps: [
      { view: [25, 15, 120, 50], year: ["5100–3700 лет назад", "5100–3700 yil oldin"], text: ["Египет (5100), Ирак (4900), Иран (4700), Индия (4600), Китай (3700).", "Misr (5100), Iroq (4900), Eron (4700), Hindiston (4600), Xitoy (3700)."], marks: [{ c: "memfis", t: ["Египет", "Misr"] }, { c: "ur", t: ["Ирак", "Iroq"] }, { c: "dehli", t: ["Индия", "Hindiston"] }, { c: "pekin", t: ["Китай", "Xitoy"] }] },
      { view: [60, 34, 74, 44], year: ["3500–4000 лет назад", "3500–4000 yil oldin"], text: ["Города-государства Турана: Сополлитепа, Джаркутан, Дальварзин. Национальная государственность — 3000 лет.", "Turon shahar-davlatlari: Sopollitepa, Jarqo'ton, Dalvarzin. Milliy davlatchilik — 3000 yil."], marks: [{ c: "sopollitepa", t: ["Сополлитепа", "Sopollitepa"] }, { c: "jarqoton", t: ["Джаркутан", "Jarqo'ton"] }, { c: "dalvarzin", t: ["Дальварзин", "Dalvarzin"] }] }
    ]},
    { type: "person", name: ["Алп Эр Тонга (Афрасиаб)", "Alp Er To'nga (Afrosiyob)"], years: ["Древность", "Qadimgi davr"], role: ["Один из первых правителей Турана", "Turonning ilk hukmdorlaridan"], look: { hat: "helmet", beard: "short", robe: "#7a2a1a", robe2: "#d4af37" }, facts: [
      ["«Алп» — богатырь, «эр» — мужчина, «тонга» — барс (тигр).", "«Alp» — botir, «er» — erkak, «to'nga» — qoplon (yo'lbars)."],
      ["По Наршахи, он основал Бухару.", "Narshaxiyga ko'ra, u Buxoroni bunyod etgan."],
      ["Кашгари сохранил плач: «Алп Эр Тўнга ўлдиму?..»", "Koshg'ariy marsiyani saqlagan: «Alp Er To'nga o'ldimu?..»"]
    ]}
  ],
  recap: [
    { h: ["3000 лет", "3000 yil"], t: ["Узбекская государственность.", "O'zbek davlatchiligi."] },
    { h: ["Алп Эр Тонга", "Alp Er To'nga"], t: ["Барс-богатырь.", "Qoplon-botir."] }
  ],
  qa: [
    { q: ["Почему государство похоже на дом?", "Davlat nega uyga o'xshaydi?"], a: ["У него есть хозяин, границы-стены, казна, законы и традиции.", "Uning egasi, chegara-devorlari, xazinasi, qonun va an'analari bor."] },
    { q: ["Что такое цивилизация?", "Sivilizatsiya nima?"], a: ["Всесторонний подъём: земледелие, города, ремёсла, государство, письменность.", "Har tomonlama yuksalish: dehqonchilik, shaharlar, hunarlar, davlat, yozuv."] }
  ],
  quiz: [
    { q: ["Сколько государств в мире?", "Dunyoda nechta davlat bor?"], o: ["95", "195", "500", "7000"], a: 1 },
    { q: ["«Тонга» означает…", "«To'nga» degani…"], o: [["барс", "qoplon"], ["волк", "bo'ri"], ["орёл", "burgut"], ["конь", "ot"]], a: 0 },
    { q: ["Валюта Узбекистана:", "O'zbekiston valyutasi:"], o: [["сум", "so'm"], ["тенге", "tenge"], ["манат", "manat"], ["сом", "som"]], a: 0 }
  ],
  cards: [
    { f: ["Город-государство", "Shahar-davlat"], b: ["Государство из одного города", "Bir shahardan iborat davlat"] },
    { f: ["Марсия", "Marsiya"], b: ["Погребальная песнь", "Motam qo'shig'i"] }
  ],
  homework: ["Выучить основные сведения о Республике Узбекистан.", "O'zbekiston Respublikasi haqidagi asosiy ma'lumotlarni yodlash."]
},
{
  id: 8, num: "13",
  title: ["История узбекского языка", "O'zbek tili tarixi"],
  sub: ["Язык — слово нации", "Til — millat ko'zgusi"],
  slides: [
    { type: "timeline", title: ["Путь языка и письма", "Til va yozuv yo'li"], events: [
      { y: ["50 000–70 000 лет назад", "50 000–70 000 yil oldin"], t: ["Люди обрели речь; появились наскальные рисунки", "Odamlar nutqqa ega bo'ldi; qoyatosh rasmlari paydo bo'ldi"] },
      { y: ["≈ 10 000 лет назад", "≈ 10 000 yil oldin"], t: ["Сложились языковые семьи (сейчас более 200)", "Til oilalari shakllandi (hozir 200 dan ortiq)"] },
      { y: ["12 000 лет назад", "12 000 yil oldin"], t: ["Сийпантош (Кашкадарья): 824 петроглифа", "Siypantosh (Qashqadaryo): 824 petroglif"] },
      { y: ["4000 лет назад", "4000 yil oldin"], t: ["Первые пиктограммы в Сополлитепа и Джаркутане", "Sopollitepa va Jarqo'tonda ilk piktogrammalar"] },
      { y: "21.10.1989", t: ["Закон «О государственном языке»", "«Davlat tili to'g'risida»gi qonun"] }
    ]},
    { type: "relic", kind: "mixxat", name: ["Пиктография", "Piktografiya"], what: ["Рисуночное письмо", "Rasmli yozuv"], facts: [
      ["Шумеры: «птица» — рисунок птицы, «плакать» — глаз и капля.", "Shumerlar: «qush» — qush rasmi, «yig'lamoq» — ko'z va tomchi."],
      ["Петроглифы — изображения на скалах и камнях.", "Petrogliflar — qoya va toshlardagi tasvirlar."],
      ["Наше письмо было разным: арабское, сейчас — латинская графика.", "Yozuvimiz turlicha bo'lgan: arab, hozir — lotin grafikasi."]
    ]},
    { type: "points", title: ["Тюркская семья языков", "Turkiy tillar oilasi"], items: [
      { h: ["Более 35 языков", "35 dan ortiq til"], t: ["Узбекский, казахский, киргизский, туркменский, турецкий, уйгурский, татарский.", "O'zbek, qozoq, qirg'iz, turkman, turk, uyg'ur, tatar."] },
      { h: ["Бехбуди", "Behbudiy"], t: ["«Нужны не два, а четыре языка».", "«Ikki emas, to'rt til lozim»."] },
      { h: ["Беречь язык", "Tilni asrash"], t: ["Каждые две недели в мире исчезает один язык.", "Dunyoda har ikki haftada bitta til yo'qoladi."] }
    ]}
  ],
  recap: [
    { h: ["21.10.1989", "21.10.1989"], t: ["Государственный язык.", "Davlat tili."] },
    { h: ["Тюркская семья", "Turkiy oila"], t: ["35+ языков.", "35+ til."] }
  ],
  qa: [
    { q: ["Почему мы понимаем казахов и турок?", "Nega qozoq va turklarni tushunamiz?"], a: ["Наши языки входят в одну тюркскую семью.", "Tillarimiz bitta turkiy oilaga kiradi."] },
    { q: ["Зачем знать государственный язык?", "Davlat tilini bilish nega kerak?"], a: ["Чтобы общаться с представителями 130+ народов страны и учреждениями.", "Mamlakatdagi 130+ millat vakillari va idoralar bilan muloqot qilish uchun."] }
  ],
  quiz: [
    { q: ["Закон о государственном языке принят…", "Davlat tili qonuni qabul qilingan…"], o: [["21 октября 1989", "1989-yil 21-oktabr"], ["1 сентября 1991", "1991-yil 1-sentabr"], ["8 декабря 1992", "1992-yil 8-dekabr"], ["1924", "1924"]], a: 0 },
    { q: ["Сколько рисунков на скалах Сийпантош?", "Siypantosh qoyalarida nechta rasm bor?"], o: ["124", "424", "824", "6000"], a: 2 }
  ],
  cards: [
    { f: ["Петроглиф", "Petroglif"], b: ["Рисунок на скале", "Qoyadagi rasm"] },
    { f: ["Языковая семья", "Til oilasi"], b: ["Родственные языки", "Qarindosh tillar"] }
  ],
  homework: ["Найти 10 общих слов в узбекском и турецком языках.", "O'zbek va turk tillarida 10 ta umumiy so'z topish."]
},
{
  id: 9, num: "14–16",
  title: ["Самаркандская, Бухарская и Навоийская области", "Samarqand, Buxoro va Navoiy viloyatlari"],
  sub: ["Сияние лика земли, край знаний", "Ro'yi zaminning sayqali, ilm yurti"],
  slides: [
    { type: "map", title: ["Зарафшанская долина", "Zarafshon vodiysi"], steps: [
      { view: [63, 38.8, 68, 41], year: ["3000 лет назад", "3000 yil oldin"], text: ["Коктепа → Афрасиаб → Самарканд («Семизкент» — изобильный город).", "Ko'ktepa → Afrosiyob → Samarqand («Semizkent» — serob shahar)."], marks: [{ c: "samarqand", t: ["Самарканд", "Samarqand"] }] },
      { view: [63, 38.8, 68, 41], year: ["2500 лет", "2500 yil"], text: ["Бухара — «край знаний»; рядом Пайкенд — «Город купцов», погибший без воды.", "Buxoro — «ilm yurti»; yonida Poykent — suvsiz qolib halok bo'lgan «Savdogarlar shahri»."], marks: [{ c: "buxoro", t: ["Бухара", "Buxoro"] }, { c: "boykent", t: ["Пайкенд", "Poykent"] }] },
      { view: [63, 38.8, 68, 41], year: "1982", text: ["Навоийская область названа в честь Алишера Навои; Кармана, Сармышсай.", "Navoiy viloyati Alisher Navoiy sharafiga nomlangan; Karmana, Sarmishsoy."], marks: [{ c: "karmana", t: ["Кармана", "Karmana"] }, { c: "sarmishsoy", t: ["Сармышсай", "Sarmishsoy"] }] }
    ]},
    { type: "relic", kind: "astrolab", name: ["Обсерватория Улугбека", "Ulug'bek rasadxonasi"], what: ["1424–1428, холм Чупаната", "1424–1428, Cho'ponota tepaligi"], facts: [
      ["Трёхэтажная — самое сложное научное здание своего времени.", "Uch qavatli — o'z davrining eng murakkab ilmiy binosi."],
      ["Академия Улугбека — более 200 учёных.", "Ulug'bek akademiyasi — 200 dan ortiq olim."],
      ["«Зиджи Улугбек» (1444): положение 1018 звёзд.", "«Ziji Ulug'bek» (1444): 1018 yulduzning o'rni."]
    ]},
    { type: "points", title: ["Жемчужины Самарканда", "Samarqand durdonalari"], items: [
      { h: ["Гур-Эмир", "Go'ri Amir"], t: ["1403–1424: Амир Темур, Сайид Барака, Шахрух, Улугбек.", "1403–1424: Amir Temur, Sayyid Baraka, Shohrux, Ulug'bek."] },
      { h: ["Биби-Ханым", "Bibixonim"], t: ["1399–1404: купол 40 м, 480 колонн, 400 малых куполов.", "1399–1404: gumbaz 40 m, 480 ustun, 400 kichik gumbaz."] },
      { h: ["Регистан", "Registon"], t: ["Медресе Улугбека, Шердор, Тилля-Кари — «драгоценность земли».", "Ulug'bek, Sherdor, Tillakori madrasalari — «zamin gavhari»."] },
      { h: ["1404", "1404"], t: ["Темур принимает посла Испании Клавихо — Самарканд столица мира.", "Temur Ispaniya elchisi Klavixoni qabul qiladi — Samarqand dunyo poytaxti."] }
    ]},
    { type: "relic", kind: "minora", name: ["Минарет Калян (Арслан-хана)", "Kalon (Arslonxon) minorasi"], what: ["Бухара, 1127", "Buxoro, 1127"], facts: [
      ["Высота почти 50 м, внутри 104 винтовые ступени.", "Balandligi qariyb 50 m, ichida 104 aylanma zina."],
      ["Мавзолей Самани (X в.) — узоры из жжёного кирпича.", "Somoniylar maqbarasi (X asr) — pishiq g'ishtdan naqshlar."],
      ["В Бухаре более 300 памятников — «музей под открытым небом».", "Buxoroda 300 dan ortiq yodgorlik — «ochiq osmon ostidagi muzey»."]
    ]},
    { type: "points", title: ["Жемчужины Навои", "Navoiy durdonalari"], items: [
      { h: ["Джаракудук", "Jaroqquduq"], t: ["Окаменевший лес: рыбы, акулы, черепахи, динозавры древнего океана.", "Toshga aylangan o'rmon: qadimgi okeanning baliq, akula, toshbaqa, dinozavrlari."] },
      { h: ["Сармышсай", "Sarmishsoy"], t: ["Более 6000 рисунков; повозка с двугорбым верблюдом.", "6000 dan ortiq rasm; ikki o'rkachli tuya qo'shilgan arava."] },
      { h: ["Рабати Малик и сардоба", "Raboti Malik va sardoba"], t: ["Сардоба глубиной 18 м — «холодильник в пустыне».", "Chuqurligi 18 m sardoba — «cho'ldagi muzlatkich»."] }
    ]}
  ],
  recap: [
    { h: ["Регистан", "Registon"], t: ["Три медресе.", "Uch madrasa."] },
    { h: ["Бухара", "Buxoro"], t: ["Купол ислама.", "Qubbatul Islom."] }
  ],
  qa: [
    { q: ["Почему погиб Пайкенд?", "Poykent nega halok bo'ldi?"], a: ["Пересохли протоки Зарафшана — люди ушли без воды.", "Zarafshon irmoqlari qurib qoldi — odamlar suvsiz ketishdi."] },
    { q: ["Чем знаменит Имам Бухари?", "Imom Buxoriy nima bilan mashhur?"], a: ["Сборником хадисов «Сахих аль-Бухари».", "«Sahihi Buxoriy» hadislar to'plami bilan."] },
    { q: ["Как сардоба сохраняла воду?", "Sardoba suvni qanday saqlagan?"], a: ["Глубина держала холод, фильтры из угля и верблюжьей шерсти чистили воду.", "Chuqurlik salqinlikni saqlagan, ko'mir va tuya junidan filtrlar suvni tozalagan."] }
  ],
  quiz: [
    { q: ["Сколько звёзд в «Зидже» Улугбека?", "Ulug'bek «Ziji»da nechta yulduz?"], o: ["108", "1018", "2402", "6000"], a: 1 },
    { q: ["Высота минарета Калян:", "Kalon minorasi balandligi:"], o: [["≈ 50 м", "≈ 50 m"], ["≈ 20 м", "≈ 20 m"], ["≈ 100 м", "≈ 100 m"], ["≈ 30 м", "≈ 30 m"]], a: 0 },
    { q: ["Ткань, прославившая Бухару:", "Buxoroni mashhur qilgan mato:"], o: [["занданачи", "zandanachi"], ["атлас", "atlas"], ["бархат", "baxmal"], ["ситец", "chit"]], a: 0 }
  ],
  cards: [
    { f: ["Зидж", "Zij"], b: ["Таблица движения светил", "Yoritgichlar harakati jadvali"] },
    { f: ["Сардоба", "Sardoba"], b: ["Подземное водохранилище", "Yer osti suv ombori"] },
    { f: ["Каравансарай", "Karvonsaroy"], b: ["Постоялый двор для купцов", "Savdogarlar uchun mehmonxona"] }
  ],
  match: [[["Регистан", "Registon"], ["Самарканд", "Samarqand"]], [["Калян", "Kalon"], ["Бухара", "Buxoro"]], [["Рабати Малик", "Raboti Malik"], ["Навои", "Navoiy"]], [["Обсерватория", "Rasadxona"], ["Улугбек", "Ulug'bek"]]],
  homework: ["Виртуальная экскурсия по одному памятнику.", "Bitta yodgorlik bo'ylab virtual sayohat."]
},
{
  id: 10, num: "17–18",
  title: ["Государственный флаг", "Davlat bayrog'i"],
  sub: ["История государственных символов", "Davlat ramzlari tarixi"],
  slides: [
    { type: "timeline", title: ["Знамёна сквозь века", "Asrlar osha bayroqlar"], events: [
      { y: ["4000 лет назад", "4000 yil oldin"], t: ["Тамги Сополлитепы и Джаркутана: солнце-розетка и 8-конечная звезда", "Sopollitepa va Jarqo'ton tamg'alari: quyosh-rozetka va 8 qirrali yulduz"] },
      { y: ["Кангюй, Кушаны", "Qang', Kushonlar"], t: ["Тамги на знамёнах", "Bayroqlardagi tamg'alar"] },
      { y: ["Тюркский каганат", "Turk xoqonligi"], t: ["Волк на знамени ашина", "Ashina bayrog'ida bo'ri"] },
      { y: "1370–1405", t: ["Знамя Темура: треугольное, белое со львом; тамга из трёх колец", "Temur bayrog'i: uchburchak, oq, sherli; uch halqali tamg'a"] },
      { y: "18.11.1991", t: ["Закон о Государственном флаге Республики Узбекистан", "O'zbekiston Respublikasi Davlat bayrog'i to'g'risidagi qonun"] }
    ]},
    { type: "relic", kind: "tanga", name: ["Золотая монета Амира Темура", "Amir Temurning oltin tangasi"], what: ["Самарканд, 1392", "Samarqand, 1392"], facts: [
      ["В центре — тамга из трёх колец.", "Markazda — uch halqali tamg'a."],
      ["Три кольца — три части света: Азия, Европа, Африка.", "Uch halqa — dunyoning uch qismi: Osiyo, Yevropa, Afrika."],
      ["Надписи «зарб» и «Самарканд» — отчеканено в Самарканде.", "«Zarb» va «Samarqand» yozuvlari — Samarqandda zarb etilgan."]
    ]},
    { type: "points", title: ["Наш флаг", "Bayrog'imiz"], items: [
      { h: ["Голубой", "Moviy"], t: ["Вечное небо, чистая вода.", "Mangu osmon, musaffo suv."] },
      { h: ["Белый", "Oq"], t: ["Мир и чистота.", "Tinchlik va poklik."] },
      { h: ["Зелёный", "Yashil"], t: ["Природа и обновление.", "Tabiat va yangilanish."] },
      { h: ["Полумесяц и 12 звёзд", "Yarim oy va 12 yulduz"], t: ["Возрождение и 12-месячный год; звёзды — древние знаки Турана.", "Uyg'onish va 12 oylik yil; yulduzlar — Turonning qadimiy belgilari."] }
    ]}
  ],
  recap: [
    { h: ["18.11.1991", "18.11.1991"], t: ["Закон о флаге.", "Bayroq qonuni."] },
    { h: ["Три кольца", "Uch halqa"], t: ["Тамга Темура.", "Temur tamg'asi."] }
  ],
  qa: [
    { q: ["Почему Темур почитал льва?", "Temur nega sherni ulug'lagan?"], a: ["Лев — царь зверей, символ храбрости и мощи.", "Sher — hayvonlar shohi, jasorat va qudrat ramzi."] },
    { q: ["Что такое туг?", "Tug' nima?"], a: ["Древний знак войска: копьё с хвостом или фигуркой животного.", "Qo'shinning qadimiy belgisi: dumli yoki hayvon shaklli nayza."] }
  ],
  quiz: [
    { q: ["Закон о флаге принят…", "Bayroq qonuni qabul qilingan…"], o: [["18 ноября 1991", "1991-yil 18-noyabr"], ["1 сентября 1991", "1991-yil 1-sentabr"], ["8 декабря 1992", "1992-yil 8-dekabr"], ["10 декабря 1992", "1992-yil 10-dekabr"]], a: 0 },
    { q: ["Сколько звёзд на флаге?", "Bayroqda nechta yulduz?"], o: ["7", "10", "12", "15"], a: 2 },
    { q: ["Что было на знамени тюркских каганов?", "Turk xoqonlari bayrog'ida nima bo'lgan?"], o: [["волк", "bo'ri"], ["лев", "sher"], ["орёл", "burgut"], ["дракон", "ajdar"]], a: 0 }
  ],
  cards: [
    { f: ["Тамга", "Tamg'a"], b: ["Знак рода, страны, государства", "Urug', yurt, davlat belgisi"] },
    { f: ["Пештак", "Peshtoq"], b: ["Главный арочный вход", "Asosiy ravoqli kirish"] }
  ],
  homework: ["Нарисовать флаг и объяснить его цвета.", "Bayroqni chizib, ranglarini tushuntirish."]
},
{
  id: 11, num: "19–20",
  title: ["Кашкадарьинская и Сурхандарьинская области", "Qashqadaryo va Surxondaryo viloyatlari"],
  sub: ["Земля Кеш и южные ворота Родины", "Kesh zamini va Vatanning janubiy darvozasi"],
  slides: [
    { type: "map", title: ["Кашкадарья", "Qashqadaryo"], steps: [
      { view: [64, 37, 69, 40.5], year: ["2700 лет", "2700 yil"], text: ["Еркурган → Нахшаб → Насаф → Карши («Дворец кагана»).", "Yerqo'rg'on → Naxshab → Nasaf → Qarshi («Xoqon saroyi»)."], marks: [{ c: "qarshi", t: ["Карши", "Qarshi"] }] },
      { view: [64, 37, 69, 40.5], year: "1380", text: ["Шахрисабз (Кеш — «колчан»): Амир Темур строит Аксарай.", "Shahrisabz (Kesh — «sadoq»): Amir Temur Oqsaroyni quradi."], marks: [{ c: "kesh", t: ["Аксарай", "Oqsaroy"] }] }
    ]},
    { type: "relic", kind: "qala", name: ["Аксарай — Белый дворец", "Oqsaroy — Oq saroy"], what: ["Шахрисабз, с 1380 г.", "Shahrisabz, 1380-yildan"], facts: [
      ["Главный пештак — 50 м; большой двор 250 × 125 м.", "Bosh peshtoq — 50 m; katta hovli 250 × 125 m."],
      ["Водоём на крыше, вода с перевала Тахтакарача по свинцовым трубам.", "Tomdagi hovuz, suv Taxtaqoracha dovonidan qo'rg'oshin quvurlarda."],
      ["Надпись: «Если сомневаешься в нашем могуществе — взгляни на наши постройки».", "Yozuv: «Qudratimizga shubhang bo'lsa — binolarimizga boq»."]
    ]},
    { type: "map", title: ["Сурхандарья", "Surxondaryo"], steps: [
      { view: [65.5, 36.9, 69, 39], year: ["4000 лет", "4000 yil"], text: ["Сополлитепа: 3 ряда стен, 8 ворот — лишь одни настоящие; семена хлопка и шёлк. Джаркутан — первый город-государство.", "Sopollitepa: 3 qator devor, 8 darvoza — faqat bittasi haqiqiy; paxta urug'i va ipak. Jarqo'ton — ilk shahar-davlat."], marks: [{ c: "sopollitepa", t: ["Сополлитепа", "Sopollitepa"] }, { c: "jarqoton", t: ["Джаркутан", "Jarqo'ton"] }] },
      { view: [65.5, 36.9, 69, 39], year: ["Кушаны", "Kushonlar"], text: ["Дальверзинтепа — клад из 115 золотых изделий (браслет 873 г); Халчаян — росписи; Термез — 2500 лет.", "Dalvarzintepa — 115 ta oltin buyum xazinasi (bilaguzuk 873 g); Xolchayon — devoriy rasmlar; Termiz — 2500 yil."], marks: [{ c: "dalvarzin", t: ["Дальверзин", "Dalvarzin"] }, { c: "xolchayon", t: ["Халчаян", "Xolchayon"] }, { c: "termiz", t: ["Термез", "Termiz"] }] },
      { view: [65.5, 36.9, 69, 39], year: ["VII в.; 1404", "VII asr; 1404"], text: ["Железные ворота в горах Байсуна — путь в Индию и Иран (Сюаньцзан, Клавихо).", "Boysun tog'laridagi Temir darvoza — Hindiston va Eronga yo'l (Syuan Szan, Klavixo)."], routes: [["temirdarvoza", "termiz"]], marks: [{ c: "temirdarvoza", t: ["Темир дарвоза", "Temir darvoza"] }] }
    ]},
    { type: "points", title: ["Святыни Термеза", "Termiz ziyoratgohlari"], items: [
      { h: ["Хаким Термизи", "Hakim Termiziy"], t: ["Комплекс с IX века.", "IX asrdan boshlangan majmua."] },
      { h: ["Имам Термизи", "Imom Termiziy"], t: ["Близ Шерабада, IX век.", "Sherobod yaqinida, IX asr."] },
      { h: ["Султан Саодат", "Sulton Saodat"], t: ["Около 20 мавзолеев сейидов.", "Sayyidlarning 20 ga yaqin maqbarasi."] },
      { h: ["Джаркурганский минарет", "Jarqo'rg'on minorasi"], t: ["1108–1109: «16 колонн», было 54 м, сейчас 21,6 м.", "1108–1109: «16 ustun», 54 m bo'lgan, hozir 21,6 m."] }
    ]}
  ],
  recap: [
    { h: ["Аксарай", "Oqsaroy"], t: ["1380, Шахрисабз.", "1380, Shahrisabz."] },
    { h: ["Сополлитепа", "Sopollitepa"], t: ["8 ворот, одни настоящие.", "8 darvoza, bittasi haqiqiy."] }
  ],
  qa: [
    { q: ["Почему у Сополлитепы ложные ворота?", "Sopollitepada nega soxta darvozalar bor?"], a: ["Чтобы запутать врага и защитить крепость.", "Dushmanni chalg'itib, qal'ani himoya qilish uchun."] },
    { q: ["Что говорят находки Сополлитепы о хлопке?", "Sopollitepa topilmalari paxta haqida nima deydi?"], a: ["Узбекистан — один из древнейших очагов хлопководства и шелководства.", "O'zbekiston — paxtachilik va ipakchilikning eng qadimiy o'choqlaridan biri."] }
  ],
  quiz: [
    { q: ["«Карши» означает…", "«Qarshi» degani…"], o: [["Дворец кагана", "Xoqon saroyi"], ["Зелёный город", "Yashil shahar"], ["Колчан", "Sadoq"], ["Красная вода", "Qizil suv"]], a: 0 },
    { q: ["Вес золотого браслета из Дальверзина:", "Dalvarzin oltin bilaguzugi og'irligi:"], o: [["873 г", "873 g"], ["115 г", "115 g"], ["1 кг", "1 kg"], ["50 г", "50 g"]], a: 0 },
    { q: ["Кто восстановил Термез после монголов?", "Mo'g'ullardan keyin Termizni kim tikladi?"], o: [["Амир Темур", "Amir Temur"], ["Улугбек", "Ulug'bek"], ["Бабур", "Bobur"], ["Чингисхан", "Chingizxon"]], a: 0 }
  ],
  cards: [
    { f: ["Кашкадарья", "Qashqadaryo"], b: ["Прозрачная река края Кеш", "Kesh yurtining tiniq daryosi"] },
    { f: ["Сурхандарья", "Surxondaryo"], b: ["От «Кызылсув» — красная вода", "«Qizilsuv» — qizil suvdan"] }
  ],
  homework: ["Рассказ «Я в Аксарае в 1404 году».", "«Men 1404-yilda Oqsaroyda» hikoyasi."]
},
{
  id: 12, num: "21",
  title: ["Несбывшаяся мечта: Туркестанская автономия", "Ushalmagan orzu: Turkiston muxtoriyati"],
  sub: ["72 дня свободной жизни", "Erkin hayotning 72 kuni"],
  slides: [
    { type: "timeline", title: ["72 дня", "72 kun"], events: [
      { y: "1.11.1917", t: ["Большевики силой захватили Ташкент", "Bolsheviklar Toshkentni kuch bilan egalladi"] },
      { y: "27.11.1917", t: ["Курултай в Коканде провозгласил Туркестанскую автономию", "Qo'qondagi qurultoy Turkiston muxtoriyatini e'lon qildi"] },
      { y: ["Зима 1917–1918", "1917–1918 qishi"], t: ["Правительство и Национальное собрание — все народы края", "Hukumat va Millat majlisi — o'lkaning barcha xalqlari"] },
      { y: "19–22.02.1918", t: ["Коканд разрушен пушками, десятки тысяч убиты", "Qo'qon to'plardan vayron qilindi, o'n minglab odam o'ldirildi"] }
    ]},
    { type: "map", title: ["Коканд", "Qo'qon"], steps: [
      { view: [66, 38.5, 74, 43], year: "27.11.1917", text: ["Коканд — центр автономии.", "Qo'qon — muxtoriyat markazi."], marks: [{ c: "qoqon", t: ["Курултай", "Qurultoy"] }, { c: "toshkent", t: ["Большевики", "Bolsheviklar"] }] },
      { view: [66, 38.5, 74, 43], year: "02.1918", text: ["Войска из Ташкента подавили автономию.", "Toshkentdan kelgan qo'shinlar muxtoriyatni bostirdi."], routes: [["toshkent", "qoqon"]], battles: [{ c: "qoqon" }] }
    ]},
    { type: "person", name: ["Махмудходжа Бехбуди", "Mahmudxo'ja Behbudiy"], years: "1874–1919", role: ["Лидер джадидов", "Jadidlar yetakchisi"], look: { hat: "turban", beard: "short", robe: "#2a3a4a", robe2: "#c0a060" }, facts: [
      ["«Право берётся, а не даётся!» — девиз джадидов.", "«Haq olinur, berilmas!» — jadidlar shiori."],
      ["Основал узбекский национальный театр (1914), писал учебники.", "O'zbek milliy teatrini asos solgan (1914), darsliklar yozgan."],
      ["Убит в 1919 г. в Карши; могила неизвестна.", "1919-yilda Qarshida o'ldirilgan; qabri noma'lum."]
    ]},
    { type: "quote", text: ["«Свобода — наше знамя, справедливость — наш спутник» — Чулпан, «Праздник свободных тюрков».", "«Hurriyat — bizning bayroq, adolat — yo'ldoshimiz» — Cho'lpon, «Ozod turk bayrami»."], by: ["Чулпан", "Cho'lpon"] }
  ],
  recap: [
    { h: ["27.11.1917", "27.11.1917"], t: ["Автономия.", "Muxtoriyat."] },
    { h: ["72 дня", "72 kun"], t: ["Короткий, но славный путь.", "Qisqa, ammo shonli yo'l."] }
  ],
  qa: [
    { q: ["Какова цель автономии?", "Muxtoriyat maqsadi nima edi?"], a: ["Самим управлять своей страной после 50 лет колониализма.", "50 yillik mustamlakadan so'ng o'z yurtini o'zi boshqarish."] },
    { q: ["Почему автономия важна, хоть и жила 72 дня?", "Muxtoriyat 72 kun yashasa ham nega muhim?"], a: ["Народы края показали готовность к независимой жизни.", "O'lka xalqlari mustaqil hayotga tayyorligini ko'rsatdi."] }
  ],
  quiz: [
    { q: ["Где провозглашена автономия?", "Muxtoriyat qayerda e'lon qilingan?"], o: [["Коканд", "Qo'qon"], ["Ташкент", "Toshkent"], ["Самарканд", "Samarqand"], ["Бухара", "Buxoro"]], a: 0 },
    { q: ["Сколько дней жила автономия?", "Muxtoriyat necha kun yashagan?"], o: ["27", "72", "100", "365"], a: 1 },
    { q: ["Автор «Праздника свободных тюрков»:", "«Ozod turk bayrami» muallifi:"], o: [["Чулпан", "Cho'lpon"], ["Фитрат", "Fitrat"], ["Авлони", "Avloniy"], ["Бехбуди", "Behbudiy"]], a: 0 }
  ],
  cards: [
    { f: ["Автономия", "Muxtoriyat"], b: ["Право самому решать свою судьбу", "O'z taqdirini o'zi hal qilish huquqi"] },
    { f: ["Курултай", "Qurultoy"], b: ["Общенародное собрание", "Umumxalq yig'ini"] }
  ],
  homework: ["Выучить отрывок из стихотворения Чулпана.", "Cho'lpon she'ridan parcha yodlash."]
},
{
  id: 13, num: "22–23",
  title: ["Хорезмская область и Каракалпакстан", "Xorazm viloyati va Qoraqalpog'iston"],
  sub: ["Страна солнца и трагедия Арала", "Quyosh yurti va Orol fojiasi"],
  slides: [
    { type: "battle", title: ["Томир Хотун против Кира", "To'maris Xotun Kirga qarshi"], year: ["530 г. до н. э.", "mil. avv. 530-yil"], place: ["Туран", "Turon"], terrain: "steppe",
      a: { n: ["Массагеты — Томир", "Massagetlar — To'maris"], c: "gold", k: "cav" }, b: { n: ["Персы — царь Кир", "Forslar — shoh Kir"], c: "red", k: "inf" },
      phases: [
        { t: ["Кир вторгся в Туран и хитростью захватил лагерь.", "Kir Turonga bostirib kirib, hiyla bilan qarorgohni egalladi."], a: [[30, 30], [30, 50], [30, 70]], b: [[110, 30], [110, 50], [110, 70]] },
        { t: ["Царица Томир собрала всё войско и ударила.", "Malika To'maris butun qo'shinni to'plab zarba berdi."], a: [[70, 30], [70, 50], [70, 70]], b: [[100, 30], [100, 50], [100, 70]], fx: "clash" },
        { t: ["Персы разбиты, Кир погиб — Туран отстоял свободу.", "Forslar tor-mor bo'ldi, Kir halok — Turon ozodligini saqlab qoldi."], a: [[120, 35], [120, 65], [100, 50]], b: [[170, 40], null, null], fx: "fleeB" }
      ]
    },
    { type: "map", title: ["Жемчужины Хорезма", "Xorazm durdonalari"], steps: [
      { view: [58, 40.5, 63, 43.5], year: ["2700–2400 лет", "2700–2400 yil"], text: ["Кюзелигыр, Хумбузтепа, Кой-Крылган-кала (обсерватория?), Хазарасп — «живой город».", "Ko'zaliqir, Xumbuztepa, Qo'yqirilganqal'a (rasadxona?), Hazorasp — «tirik shahar»."], marks: [{ c: "qoyqirilgan", t: ["Кой-Крылган", "Qo'yqirilgan"] }, { c: "xazorasp", t: ["Хазарасп", "Hazorasp"] }, { c: "xiva", t: ["Хива", "Xiva"] }] },
      { view: [58, 40.5, 63, 43.5], year: "1221", text: ["Чингисхан 7 месяцев осаждал Куня-Ургенч и затопил его, разрушив плотину.", "Chingizxon Ko'hna Urganchni 7 oy qamal qilib, to'g'onni buzib suvga bostirdi."], battles: [{ c: "kohnaurganch" }] },
      { view: [58, 40.5, 63, 43.5], year: ["2000–2400 лет", "2000–2400 yil"], text: ["Каракалпакстан: Джанбас-кала (стены 13 м толщиной), Топраккала — дворец каганов.", "Qoraqalpog'iston: Jonbosqal'a (devor qalinligi 13 m), Tuproqqal'a — xoqonlar saroyi."], marks: [{ c: "janbasqala", t: ["Джанбас-кала", "Jonbosqal'a"] }, { c: "tuproqqala", t: ["Топраккала", "Tuproqqal'a"] }, { c: "nukus", t: ["Музей Савицкого", "Savitskiy muzeyi"] }] }
    ]},
    { type: "points", title: ["Хива — Ичан-Кала", "Xiva — Ichan qal'a"], items: [
      { h: ["«Хей вах!»", "«Xeyvaq!»"], t: ["Легенда о колодце со сладкой водой.", "Shirin suvli quduq haqidagi rivoyat."] },
      { h: ["ЮНЕСКО, 1990", "YUNESKO, 1990"], t: ["Стены 2200 м × 8 м, более 60 памятников.", "Devorlar 2200 m × 8 m, 60 dan ortiq yodgorlik."] },
      { h: ["Кальта-Минор и Ислам-Ходжа", "Kalta minor va Islomxo'ja"], t: ["Задумано 100 м — построено 29 м; Ислам-Ходжа — 44,6 м.", "100 m rejalangan — 29 m qurilgan; Islomxo'ja — 44,6 m."] },
      { h: ["Джума-мечеть", "Juma masjidi"], t: ["227 деревянных колонн.", "227 yog'och ustun."] }
    ]},
    { type: "person", name: ["Джалаладдин Мангуберди", "Jaloliddin Manguberdi"], years: "1198–1231", role: ["Последний каган Ануштегинидов, национальный герой", "Anushteginiylarning so'nggi xoqoni, milliy qahramon"], look: { hat: "helmet", beard: "short", robe: "#3a2a1a", robe2: "#c0392b" }, facts: [
      ["Родился в Куня-Ургенче; прозвище — от родинки (манк) на носу.", "Ko'hna Urganchda tug'ilgan; laqabi burnidagi xoldan (mank)."],
      ["Много раз громил войска Чингисхана, развеял миф об их непобедимости.", "Chingizxon qo'shinlarini ko'p marta tor-mor qilgan, yengilmaslik afsonasini puchga chiqargan."],
      ["Памятник в Ургенче открыт 29 августа 2022 г.", "Urganchdagi haykali 2022-yil 29-avgustda ochilgan."]
    ]},
    { type: "map", title: ["Трагедия Арала", "Orol fojiasi"], steps: [
      { view: [56, 42, 63, 47], year: "1960", text: ["Арал: 70 000 км², глубина 68 м, 38 видов рыб, 1 млн сайгаков.", "Orol: 70 000 km², chuqurligi 68 m, 38 tur baliq, 1 mln sayg'oq."], marks: [{ c: "moynoq", t: ["Муйнак — порт", "Mo'ynoq — port"] }] },
      { view: [56, 42, 63, 47], year: "2026", text: ["Около 7000 км² — в 10 раз меньше; Аралкум, «Кладбище кораблей». Зелёные леса на дне моря.", "7000 km² ga yaqin — 10 baravar kam; Orolqum, «Kemalar qabristoni». Dengiz tubida yashil o'rmonlar."], marks: [{ c: "moynoq", t: ["Кладбище кораблей", "Kemalar qabristoni"] }] }
    ]}
  ],
  recap: [
    { h: ["Томир", "To'maris"], t: ["Победила Кира, 530 до н. э.", "Kirni yengdi, mil. avv. 530."] },
    { h: ["Ичан-Кала", "Ichan qal'a"], t: ["ЮНЕСКО, 1990.", "YUNESKO, 1990."] }
  ],
  qa: [
    { q: ["Почему высох Арал?", "Orol nega qurib qoldi?"], a: ["Воду Амударьи и Сырдарьи забрали на хлопковые поля — советская власть заставляла расширять посевы.", "Amudaryo va Sirdaryo suvi paxta dalalariga olindi — sovet hokimiyati ekin maydonlarini kengaytirishga majbur qilgan."] },
    { q: ["Чем отличались кочевники от оседлых?", "Ko'chmanchilar o'troqlardan nimasi bilan farq qilgan?"], a: ["Оседлые — земледелие и города, кочевники — скотоводство в степях.", "O'troqlar — dehqonchilik va shaharlar, ko'chmanchilar — dashtlarda chorvachilik."] },
    { q: ["Что хранит музей Савицкого?", "Savitskiy muzeyida nima saqlanadi?"], a: ["Около 90 тыс. экспонатов: ювелирные изделия, вышивка, находки Хорезма, картины.", "90 mingga yaqin eksponat: zargarlik, kashtalar, Xorazm topilmalari, rasmlar."] }
  ],
  quiz: [
    { q: ["«Хорезм» означает…", "«Xorazm» degani…"], o: [["Страна солнца", "Quyosh yurti"], ["Край знаний", "Ilm yurti"], ["Зелёный город", "Yashil shahar"], ["Белый дворец", "Oq saroy"]], a: 0 },
    { q: ["Какого царя победила Томир?", "To'maris qaysi shohni yengdi?"], o: [["Кира", "Kir"], ["Дария", "Doro"], ["Александра", "Iskandar"], ["Ксеркса", "Kserks"]], a: 0 },
    { q: ["Ичан-Кала в списке ЮНЕСКО с…", "Ichan qal'a YUNESKO ro'yxatida…"], o: ["1966", "1990", "1991", "2022"], a: 1 }
  ],
  cards: [
    { f: ["Бахши", "Baxshi"], b: ["Сказитель дастанов", "Doston ijrochisi"] },
    { f: ["Аралкум", "Orolqum"], b: ["Пустыня на дне Арала", "Orol tubidagi cho'l"] },
    { f: ["Бердах", "Berdaq"], b: ["Великий каракалпакский поэт (1827–1900)", "Buyuk qoraqalpoq shoiri (1827–1900)"] }
  ],
  homework: ["Что каждый может сделать для спасения Приаралья?", "Orolbo'yini qutqarish uchun har kim nima qila oladi?"]
},
{
  id: 14, num: "24",
  title: ["Наш Основной закон — Конституция Узбекистана", "Asosiy qonunimiz — O'zbekiston Konstitutsiyasi"],
  sub: ["Закон законов", "Qonunlar qonuni"],
  slides: [
    { type: "timeline", title: ["История Конституции", "Konstitutsiya tarixi"], events: [
      { y: "8.12.1992", t: ["Принята первая Конституция независимого Узбекистана", "Mustaqil O'zbekistonning birinchi Konstitutsiyasi qabul qilindi"] },
      { y: ["8 декабря", "8-dekabr"], t: ["День Конституции — государственный праздник", "Konstitutsiya kuni — davlat bayrami"] },
      { y: "30.04.2023", t: ["Всенародный референдум принял новую редакцию", "Umumxalq referendumi yangi tahrirni qabul qildi"] }
    ]},
    { type: "relic", kind: "kitob", name: ["Конституция", "Konstitutsiya"], what: ["Основной закон", "Asosiy qonun"], facts: [
      ["Высшая юридическая сила: все законы ей соответствуют.", "Eng oliy yuridik kuch: barcha qonunlar unga mos bo'ladi."],
      ["Узбекистан — суверенная демократическая, правовая, социальная, светская республика.", "O'zbekiston — suveren demokratik, huquqiy, ijtimoiy, dunyoviy respublika."],
      ["Человек, его права и свободы — высшая ценность.", "Inson, uning huquq va erkinliklari — oliy qadriyat."]
    ]},
    { type: "points", title: ["Права и обязанности ребёнка", "Bolaning huquq va burchlari"], items: [
      { h: ["Право на образование", "Ta'lim olish huquqi"], t: ["Государство гарантирует бесплатное общее образование.", "Davlat bepul umumiy ta'limni kafolatlaydi."] },
      { h: ["Защита детей", "Bolalarni himoya qilish"], t: ["Семья, общество и государство заботятся о детях.", "Oila, jamiyat va davlat bolalar haqida g'amxo'rlik qiladi."] },
      { h: ["Обязанности", "Burchlar"], t: ["Уважать законы, беречь природу и памятники, почитать родителей.", "Qonunlarni hurmat qilish, tabiat va yodgorliklarni asrash, ota-onani e'zozlash."] }
    ]}
  ],
  recap: [
    { h: ["8.12.1992", "8.12.1992"], t: ["Первая Конституция.", "Birinchi Konstitutsiya."] },
    { h: ["30.04.2023", "30.04.2023"], t: ["Новая редакция.", "Yangi tahrir."] }
  ],
  qa: [
    { q: ["Почему Конституцию называют «законом законов»?", "Konstitutsiyani nega «qonunlar qonuni» deyishadi?"], a: ["Все остальные законы должны ей соответствовать.", "Boshqa barcha qonunlar unga mos bo'lishi shart."] },
    { q: ["Что такое референдум?", "Referendum nima?"], a: ["Всенародное голосование по важнейшему вопросу.", "Eng muhim masala bo'yicha umumxalq ovoz berishi."] }
  ],
  quiz: [
    { q: ["День Конституции:", "Konstitutsiya kuni:"], o: [["8 декабря", "8-dekabr"], ["1 сентября", "1-sentabr"], ["18 ноября", "18-noyabr"], ["21 октября", "21-oktabr"]], a: 0 },
    { q: ["Новая редакция принята…", "Yangi tahrir qabul qilingan…"], o: ["1992", "2016", "2023", "2026"], a: 2 }
  ],
  cards: [
    { f: ["Конституция", "Konstitutsiya"], b: ["Основной закон государства", "Davlatning Asosiy qonuni"] },
    { f: ["Гражданин", "Fuqaro"], b: ["Человек, принадлежащий государству", "Davlatga mansub inson"] }
  ],
  homework: ["Выписать 3 права и 3 обязанности школьника.", "O'quvchining 3 ta huquqi va 3 ta burchini yozish."]
},
{
  id: 15, num: "25",
  title: ["Гимн Родины", "Vatan madhiyasi"],
  sub: ["История гимнов и наш национальный гимн", "Madhiyalar tarixi va milliy madhiyamiz"],
  slides: [
    { type: "points", title: ["История гимнов", "Madhiyalar tarixi"], items: [
      { h: ["Древность", "Qadimiyat"], t: ["Торжественные песни в честь богов, героев и побед.", "Xudolar, qahramonlar va g'alabalar sharafiga tantanali qo'shiqlar."] },
      { h: ["Песнь Алп Эр Тонге", "Alp Er To'ngaga qo'shiq"], t: ["Народ Турана слагал песни о своих героях.", "Turon xalqi qahramonlari haqida qo'shiqlar to'qigan."] },
      { h: ["1917", "1917"], t: ["Стихи Чулпана — неофициальный гимн Туркестанской автономии.", "Cho'lpon she'ri — Turkiston muxtoriyatining norasmiy madhiyasi."] }
    ]},
    { type: "timeline", title: ["Наш гимн", "Madhiyamiz"], events: [
      { y: "10.12.1992", t: ["Принят закон о Государственном гимне", "Davlat madhiyasi to'g'risidagi qonun qabul qilindi"] },
      { y: ["Слова", "So'zlari"], t: ["Народный поэт Абдулла Арипов", "Xalq shoiri Abdulla Oripov"] },
      { y: ["Музыка", "Musiqasi"], t: ["Композитор Мутал Бурханов", "Bastakor Mutal Burhonov"] }
    ]},
    { type: "quote", text: ["«Серкуёш, хур ўлкам, элга бахт, нажот, / Сен ўзинг дўстларга йўлдош, меҳрибон!»", "«Serquyosh, hur o'lkam, elga baxt, najot, / Sen o'zing do'stlarga yo'ldosh, mehribon!»"], by: ["Абдулла Арипов", "Abdulla Oripov"] }
  ],
  recap: [
    { h: ["10.12.1992", "10.12.1992"], t: ["Закон о гимне.", "Madhiya qonuni."] },
    { h: ["Арипов", "Oripov"], t: ["Автор слов.", "So'z muallifi."] }
  ],
  qa: [
    { q: ["Как слушать гимн?", "Madhiyani qanday tinglash kerak?"], a: ["Стоя, приложив правую руку к груди.", "Tik turib, o'ng qo'lni ko'krakka qo'yib."] },
    { q: ["Когда звучит гимн?", "Madhiya qachon yangraydi?"], a: ["На праздниках, церемониях, при поднятии флага, в честь побед спортсменов.", "Bayramlarda, marosimlarda, bayroq ko'tarilganda, sportchilar g'alabasida."] }
  ],
  quiz: [
    { q: ["Автор слов гимна:", "Madhiya so'zlari muallifi:"], o: [["Абдулла Арипов", "Abdulla Oripov"], ["Эркин Вахидов", "Erkin Vohidov"], ["Чулпан", "Cho'lpon"], ["Навои", "Navoiy"]], a: 0 },
    { q: ["Композитор гимна:", "Madhiya bastakori:"], o: [["Мутал Бурханов", "Mutal Burhonov"], ["Юнус Раджаби", "Yunus Rajabiy"], ["Табиб Садыков", "Tabib Sodiqov"], ["Мухтар Ашрафи", "Muxtor Ashrafiy"]], a: 0 }
  ],
  cards: [
    { f: ["Гимн", "Madhiya"], b: ["Торжественная песнь государства", "Davlatning tantanali qo'shig'i"] },
    { f: ["Герб", "Gerb"], b: ["Хумо, солнце, колосья и хлопок", "Humo, quyosh, boshoq va paxta"] }
  ],
  homework: ["Выучить гимн наизусть.", "Madhiyani yod olish."]
},
{
  id: 16, num: "26–27",
  title: ["Счёт лет, месяцев и дней", "Yil, oy va kunlar hisobi"],
  sub: ["История исчисления времени", "Vaqt hisobi tarixi"],
  slides: [
    { type: "relic", kind: "toshqurol", name: ["Лунный календарь Сийпантоша", "Siypantoshning oy taqvimi"], what: ["Куруксай, 14 000 лет назад", "Quruqsoy, 14 000 yil oldin"], facts: [
      ["На скале 28–30 одинаковых линий.", "Qoyada 28–30 ta bir xil chiziq."],
      ["Учёные считают их счётом лунного месяца — одним из древнейших календарей мира.", "Olimlar ularni oy oyi hisobi — dunyodagi eng qadimiy taqvimlardan biri deb hisoblaydi."],
      ["Кой-Крылган-кала, возможно, наблюдала Солнце и звёзды.", "Qo'yqirilganqal'ada, ehtimol, Quyosh va yulduzlar kuzatilgan."]
    ]},
    { type: "points", title: ["Календари", "Taqvimlar"], items: [
      { h: ["Солнечный год", "Quyosh yili"], t: ["365 дней — Земля обходит Солнце; Навруз 21 марта.", "365 kun — Yer Quyosh atrofini aylanadi; Navro'z 21-mart."] },
      { h: ["Лунный (хиджри)", "Oy (hijriy)"], t: ["354 дня; счёт с 622 г. — переселения пророка в Медину.", "354 kun; hisob 622-yildan — payg'ambar Madinaga hijrat qilgan yil."] },
      { h: ["Мучал", "Muchal"], t: ["12-летний цикл животных: мышь, корова, барс, заяц…", "12 yillik hayvonlar davri: sichqon, sigir, yo'lbars, quyon…"] },
      { h: ["Наша эра", "Milodiy yil"], t: ["До н. э. годы считаются назад, н. э. — вперёд.", "Miloddan avvalgi yillar orqaga, milodiy — oldinga sanaladi."] }
    ]},
    { type: "points", title: ["Учёные и время", "Olimlar va vaqt"], items: [
      { h: ["Ахмад Фергани", "Ahmad Farg'oniy"], t: ["Самый короткий день — 22 декабря, длинный — 22 июня.", "Eng qisqa kun — 22-dekabr, eng uzun — 22-iyun."] },
      { h: ["Беруни", "Beruniy"], t: ["«Памятники минувших поколений» — календари всех народов.", "«Qadimgi xalqlardan qolgan yodgorliklar» — barcha xalqlar taqvimlari."] },
      { h: ["Улугбек", "Ulug'bek"], t: ["Вычислил длину звёздного года с ошибкой меньше минуты.", "Yulduz yili uzunligini bir daqiqadan kam xato bilan hisoblagan."] }
    ]}
  ],
  recap: [
    { h: ["365 / 354", "365 / 354"], t: ["Солнечный и лунный год.", "Quyosh va oy yili."] },
    { h: ["Мучал", "Muchal"], t: ["12 лет.", "12 yil."] }
  ],
  qa: [
    { q: ["Сколько лет в веке?", "Asrda necha yil bor?"], a: ["100 лет; XXI век начался в 2001 году.", "100 yil; XXI asr 2001-yilda boshlangan."] },
    { q: ["Что было раньше: 500 г. до н. э. или 300 г. до н. э.?", "Qaysi biri oldin: mil. avv. 500 yoki mil. avv. 300?"], a: ["500 г. до н. э. — до нашей эры годы идут назад.", "Mil. avv. 500 — miloddan avvalgi yillar orqaga sanaladi."] }
  ],
  quiz: [
    { q: ["Самый длинный день по Фергани:", "Farg'oniy bo'yicha eng uzun kun:"], o: [["22 июня", "22-iyun"], ["22 декабря", "22-dekabr"], ["21 марта", "21-mart"], ["1 января", "1-yanvar"]], a: 0 },
    { q: ["Сколько лет в цикле мучал?", "Muchal davri necha yil?"], o: ["7", "10", "12", "100"], a: 2 },
    { q: ["Навруз празднуется…", "Navro'z nishonlanadi…"], o: [["21 марта", "21-mart"], ["1 сентября", "1-sentabr"], ["8 декабря", "8-dekabr"], ["1 октября", "1-oktabr"]], a: 0 }
  ],
  cards: [
    { f: ["Век", "Asr"], b: ["100 лет", "100 yil"] },
    { f: ["Тысячелетие", "Ming yillik"], b: ["1000 лет", "1000 yil"] },
    { f: ["Хиджри", "Hijriy"], b: ["Лунный календарь с 622 г.", "622-yildan oy taqvimi"] }
  ],
  order: [["Сийпантош — 14 000 лет назад", "Siypantosh — 14 000 yil oldin"], ["Самарканд — 3000 лет назад", "Samarqand — 3000 yil oldin"], ["Томир и Кир — 530 г. до н. э.", "To'maris va Kir — mil. avv. 530"], ["Хиджра — 622 г.", "Hijrat — 622-yil"], ["Независимость — 1991 г.", "Mustaqillik — 1991-yil"]],
  orderTitle: ["Лента времени", "Vaqt tasmasi"],
  homework: ["Узнать свой год по мучалу и мучал родных.", "O'z va yaqinlarining muchalini bilish."]
}
);
