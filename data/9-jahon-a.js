// 9-sinf. Jahon tarixi — I–II bob: Yangi davr boshlanishi, XVI–XVIII asrlarda Yevropa
COURSES["9-jahon"].topics.push(
{
  id: 1, num: "1",
  title: ["Великие географические открытия. Формирование колониальной системы", "Buyuk geografik kashfiyotlar. Mustamlaka tizimining shakllanishi"],
  sub: ["Каравеллы открывают мир", "Karavellalar dunyoni kashf etadi"],
  slides: [
    { type: "map", title: ["Великие плавания", "Buyuk sayohatlar"], steps: [
      { view: [-100, -45, 80, 50], year: "1488", text: ["Бартоломеу Диаш обогнул мыс Доброй Надежды.", "Bartolomeu Dias Umid burnini aylanib o'tdi."], routes: [["lissabon", "dakar", "umidburni"]] },
      { view: [-100, -45, 80, 50], year: "1492", text: ["Христофор Колумб пересёк Атлантику и достиг Багамских островов.", "Xristofor Kolumb Atlantikani kesib o'tib, Bagama orollariga yetdi."], routes: [["sevilya", "sansalvador"]], marks: [{ c: "kuba", t: ["Куба", "Kuba"] }] },
      { view: [-20, -45, 90, 45], year: "1498", text: ["Васко да Гама открыл морской путь в Индию — Каликут.", "Vasko da Gama Hindistonga dengiz yo'lini ochdi — Kalikut."], routes: [["lissabon", "umidburni", "mozambik", "kalikut"]] },
      { view: [-160, -56, 180, 50], year: "1519–1522", text: ["Экспедиция Магеллана — первое кругосветное плавание.", "Magellan ekspeditsiyasi — dunyo bo'ylab birinchi sayohat."], routes: [["sevilya", "rio", "magellan"], ["manila", "umidburni", "sevilya"]], marks: [{ c: "manila", t: ["Филиппины: Магеллан погиб (1521)", "Filippin: Magellan halok bo'ldi (1521)"] }] }
    ]},
    { type: "person", name: ["Христофор Колумб", "Xristofor Kolumb"], years: "1451–1506", role: ["Мореплаватель из Генуи на службе Испании", "Ispaniya xizmatidagi genuyalik dengizchi"], look: { hat: "none", beard: "none", robe: "#2a3a5a", robe2: "#c0a060", hair: "#d8d2c4" }, facts: [
      ["Искал западный путь в Индию — открыл Америку (1492).", "Hindistonga g'arbiy yo'l izlab — Amerikani kashf etdi (1492)."],
      ["Три корабля: «Санта-Мария», «Пинта», «Нинья».", "Uch kema: «Santa-Mariya», «Pinta», «Ninya»."],
      ["Совершил 4 плавания и до смерти верил, что был в Азии.", "4 sayohat qilgan va o'limigacha Osiyoda bo'lganiga ishongan."]
    ]},
    { type: "points", title: ["Колониальная система", "Mustamlaka tizimi"], items: [
      { h: ["Тордесильяс, 1494", "Tordesilyas, 1494"], t: ["Папа разделил мир между Испанией и Португалией.", "Papa dunyoni Ispaniya va Portugaliya o'rtasida bo'ldi."] },
      { h: ["Конкистадоры", "Konkistadorlar"], t: ["Кортес разгромил ацтеков (1521), Писарро — инков (1532).", "Kortes atsteklarni (1521), Pisarro — inklarni (1532) tor-mor etdi."] },
      { h: ["«Революция цен»", "«Narxlar inqilobi»"], t: ["Золото и серебро Америки обесценили деньги в Европе.", "Amerika oltin-kumushi Yevropada pulni qadrsizlantirdi."] }
    ]}
  ],
  recap: [
    { h: ["1492", "1492"], t: ["Открытие Америки.", "Amerikaning kashf etilishi."] },
    { h: ["1519–1522", "1519–1522"], t: ["Кругосветка Магеллана.", "Magellanning dunyo aylanishi."] }
  ],
  qa: [
    { q: ["Почему европейцы искали морской путь на Восток?", "Yevropaliklar nega Sharqqa dengiz yo'lini izladi?"], a: ["Османы перекрыли сухопутные пути, пряности стали очень дорогими.", "Usmonlilar quruqlik yo'llarini to'sdi, ziravorlar juda qimmatlashdi."] },
    { q: ["Почему Америка названа не в честь Колумба?", "Amerika nega Kolumb nomi bilan atalmagan?"], a: ["Америго Веспуччи первым понял, что это новый материк.", "Amerigo Vespuchchi birinchi bo'lib bu yangi qit'a ekanini tushungan."] }
  ],
  quiz: [
    { q: ["Кто открыл морской путь в Индию?", "Hindistonga dengiz yo'lini kim ochdi?"], o: [["Колумб", "Kolumb"], ["Васко да Гама", "Vasko da Gama"], ["Магеллан", "Magellan"], ["Диаш", "Dias"]], a: 1 },
    { q: ["Империю ацтеков разгромил…", "Atsteklar imperiyasini tor-mor etgan…"], o: [["Писарро", "Pisarro"], ["Кортес", "Kortes"], ["Колумб", "Kolumb"], ["Веспуччи", "Vespuchchi"]], a: 1 },
    { q: ["Первое кругосветное плавание завершилось в…", "Dunyo bo'ylab birinchi sayohat yakunlangan yil…"], o: ["1492", "1498", "1522", "1588"], a: 2 }
  ],
  cards: [
    { f: ["Конкистадор", "Konkistador"], b: ["Испанский завоеватель Америки", "Amerikaning ispan bosqinchisi"] },
    { f: ["Колония", "Mustamlaka"], b: ["Зависимая заморская территория", "Qaram dengizorti hududi"] }
  ],
  order: [["Диаш", "Dias"], ["Колумб", "Kolumb"], ["Васко да Гама", "Vasko da Gama"], ["Кортес", "Kortes"], ["Писарро", "Pisarro"]],
  orderTitle: ["Хронология открытий", "Kashfiyotlar xronologiyasi"],
  homework: ["Последствия открытий для Европы и Америки.", "Kashfiyotlarning Yevropa va Amerika uchun oqibatlari."]
},
{
  id: 2, num: "2",
  title: ["Формирование индустриального общества в странах Западной Европы", "G'arbiy Yevropada industrial jamiyatning shakllanishi"],
  sub: ["Мануфактуры, буржуазия, рынок", "Manufakturalar, burjuaziya, bozor"],
  slides: [
    { type: "points", title: ["Традиционное и индустриальное общество", "An'anaviy va industrial jamiyat"], items: [
      { h: ["Традиционное", "An'anaviy"], t: ["Сельское хозяйство, ручной труд, сословия, обычаи.", "Qishloq xo'jaligi, qo'l mehnati, tabaqalar, urf-odatlar."] },
      { h: ["Индустриальное", "Industrial"], t: ["Фабрики, машины, города, рынок, права личности.", "Fabrikalar, mashinalar, shaharlar, bozor, shaxs huquqlari."] },
      { h: ["Капитал", "Kapital"], t: ["Деньги, вложенные в дело ради прибыли.", "Foyda uchun ishga solingan pul."] }
    ]},
    { type: "relic", kind: "dastgoh", name: ["Рассеянная и централизованная мануфактура", "Tarqoq va markazlashgan manufaktura"], what: ["XVI–XVIII вв.", "XVI–XVIII asrlar"], facts: [
      ["Рассеянная: купец раздаёт сырьё ткачам на дом.", "Tarqoq: savdogar xomashyoni to'quvchilarga uyga tarqatadi."],
      ["Централизованная: сотни рабочих под одной крышей, каждый делает одну операцию.", "Markazlashgan: yuzlab ishchilar bir tom ostida, har biri bitta amal bajaradi."],
      ["Производительность выросла в разы.", "Mehnat unumdorligi bir necha baravar oshdi."]
    ]},
    { type: "timeline", title: ["Новые явления", "Yangi hodisalar"], events: [
      { y: ["XVI в.", "XVI asr"], t: ["Огораживание в Англии: «овцы съели людей» (Томас Мор)", "Angliyada o'rab olish: «qo'ylar odamlarni yedi» (Tomas Mor)"] },
      { y: "1602", t: ["Голландская Ост-Индская компания — первая акционерная", "Gollandiya Ost-Indiya kompaniyasi — birinchi aksiyadorlik"] },
      { y: "1609", t: ["Амстердамский банк и биржа", "Amsterdam banki va birjasi"] },
      { y: "1694", t: ["Банк Англии", "Angliya banki"] }
    ]}
  ],
  recap: [
    { h: ["Мануфактура", "Manufaktura"], t: ["Разделение труда.", "Mehnat taqsimoti."] },
    { h: ["Биржа", "Birja"], t: ["Торговля ценными бумагами.", "Qimmatli qog'ozlar savdosi."] }
  ],
  qa: [
    { q: ["Кто такие буржуа?", "Burjua kimlar?"], a: ["Владельцы капитала: купцы, банкиры, мануфактуристы.", "Kapital egalari: savdogar, bankir, manufakturachilar."] },
    { q: ["Что дало огораживание?", "O'rab olish nima berdi?"], a: ["Шерсть для мануфактур и дешёвые рабочие руки.", "Manufakturalar uchun jun va arzon ishchi kuchi."] }
  ],
  quiz: [
    { q: ["Первая акционерная компания —", "Birinchi aksiyadorlik kompaniyasi —"], o: [["Голландская Ост-Индская", "Gollandiya Ost-Indiya"], ["Ганза", "Ganza"], ["Банк Англии", "Angliya banki"], ["Медичи", "Medichi"]], a: 0 },
    { q: ["«Овцы съели людей» — сказал…", "«Qo'ylar odamlarni yedi» — kim aytgan?"], o: [["Томас Мор", "Tomas Mor"], ["Лютер", "Lyuter"], ["Шекспир", "Shekspir"], ["Кромвель", "Kromvel"]], a: 0 }
  ],
  cards: [
    { f: ["Акция", "Aksiya"], b: ["Доля в капитале компании", "Kompaniya kapitalidagi ulush"] },
    { f: ["Буржуазия", "Burjuaziya"], b: ["Класс владельцев капитала", "Kapital egalari sinfi"] }
  ],
  homework: ["Таблица «Традиционное и индустриальное общество».", "«An'anaviy va industrial jamiyat» jadvali."]
},
{
  id: 3, num: "3",
  title: ["Гуманизм: культура и наука Нового времени в Западной Европе", "Gumanizm: G'arbiy Yevropada Yangi davr madaniyati va fani"],
  sub: ["Высокое Возрождение и научная революция", "Yuksak Uyg'onish va ilmiy inqilob"],
  slides: [
    { type: "person", name: ["Леонардо да Винчи", "Leonardo da Vinchi"], years: "1452–1519", role: ["Художник, инженер, учёный", "Rassom, muhandis, olim"], look: { hat: "scholar", beard: "long", robe: "#5a3a2a", robe2: "#c0a060", hair: "#cfc8b8", beardColor: "#d8d2c4", old: true }, facts: [
      ["«Мона Лиза» и «Тайная вечеря».", "«Mona Liza» va «Sirli kechki ovqat»."],
      ["Проекты летательного аппарата, парашюта, танка.", "Uchish apparati, parashyut, tank loyihalari."],
      ["7000 страниц записей зеркальным почерком.", "Oynaviy yozuvda 7000 sahifa qaydlar."]
    ]},
    { type: "points", title: ["Титаны Возрождения", "Uyg'onish titanlari"], items: [
      { h: ["Микеланджело", "Mikelanjelo"], t: ["«Давид», роспись Сикстинской капеллы.", "«Dovud», Sikstin kapellasi devoriy rasmi."] },
      { h: ["Рафаэль", "Rafael"], t: ["«Сикстинская мадонна», «Афинская школа».", "«Sikstin madonnasi», «Afina maktabi»."] },
      { h: ["Шекспир и Сервантес", "Shekspir va Servantes"], t: ["«Гамлет», «Ромео и Джульетта»; «Дон Кихот».", "«Gamlet», «Romeo va Juletta»; «Don Kixot»."] }
    ]},
    { type: "relic", kind: "astrolab", name: ["Гелиоцентрическая система", "Geliotsentrik tizim"], what: ["Коперник, 1543", "Kopernik, 1543"], facts: [
      ["Николай Коперник: Земля вращается вокруг Солнца.", "Nikolay Kopernik: Yer Quyosh atrofida aylanadi."],
      ["Джордано Бруно сожжён (1600) за идею бесконечной Вселенной.", "Jordano Bruno cheksiz Olam g'oyasi uchun yoqilgan (1600)."],
      ["Галилей направил телескоп в небо (1609) — спутники Юпитера.", "Galiley teleskopni osmonga qaratdi (1609) — Yupiter yo'ldoshlari."]
    ]}
  ],
  recap: [
    { h: ["1543", "1543"], t: ["Книга Коперника.", "Kopernik kitobi."] },
    { h: ["Леонардо", "Leonardo"], t: ["Гений Возрождения.", "Uyg'onish dahosi."] }
  ],
  qa: [
    { q: ["Почему церковь преследовала учёных?", "Cherkov nega olimlarni ta'qib qilgan?"], a: ["Их открытия противоречили учению церкви о мире.", "Kashfiyotlari cherkovning olam haqidagi ta'limotiga zid edi."] },
    { q: ["Кого называют «титанами Возрождения»?", "Kimlarni «Uyg'onish titanlari» deyishadi?"], a: ["Леонардо, Микеланджело, Рафаэля.", "Leonardo, Mikelanjelo, Rafaelni."] }
  ],
  quiz: [
    { q: ["Автор «Дон Кихота»:", "«Don Kixot» muallifi:"], o: [["Шекспир", "Shekspir"], ["Сервантес", "Servantes"], ["Рабле", "Rable"], ["Эразм", "Erazm"]], a: 1 },
    { q: ["Гелиоцентрическую систему предложил…", "Geliotsentrik tizimni taklif qilgan…"], o: [["Коперник", "Kopernik"], ["Птолемей", "Ptolemey"], ["Ньютон", "Nyuton"], ["Кеплер", "Kepler"]], a: 0 }
  ],
  cards: [
    { f: ["Гуманизм", "Gumanizm"], b: ["Взгляд, ставящий человека в центр", "Insonni markazga qo'yuvchi qarash"] },
    { f: ["Телескоп", "Teleskop"], b: ["Галилей, 1609", "Galiley, 1609"] }
  ],
  match: [[["«Мона Лиза»", "«Mona Liza»"], ["Леонардо", "Leonardo"]], [["«Давид»", "«Dovud»"], ["Микеланджело", "Mikelanjelo"]], [["«Гамлет»", "«Gamlet»"], ["Шекспир", "Shekspir"]], [["Телескоп", "Teleskop"], ["Галилей", "Galiley"]]],
  homework: ["Сообщение об одном титане Возрождения.", "Uyg'onish titanlaridan biri haqida axborot."]
},
{
  id: 4, num: "4",
  title: ["Реформация в Европе: формирование ценностей Нового времени", "Yevropada Reformatsiya: Yangi davr qadriyatlarining shakllanishi"],
  sub: ["Лютер, Кальвин, Тридцатилетняя война", "Lyuter, Kalvin, O'ttiz yillik urush"],
  slides: [
    { type: "person", name: ["Мартин Лютер", "Martin Lyuter"], years: "1483–1546", role: ["Монах, профессор, отец Реформации", "Rohib, professor, Reformatsiya otasi"], look: { hat: "scholar", beard: "none", robe: "#1a1a1a", robe2: "#4a4a4a", hair: "#3a2a1a" }, facts: [
      ["31 октября 1517 г. — 95 тезисов против индульгенций в Виттенберге.", "1517-yil 31-oktabr — Vittenbergda indulgensiyalarga qarshi 95 tezis."],
      ["Спасение — верой, а не деньгами; главный авторитет — Библия.", "Najot — pul bilan emas, e'tiqod bilan; asosiy manba — Injil."],
      ["Перевёл Библию на немецкий язык.", "Injilni nemis tiliga tarjima qildi."]
    ]},
    { type: "timeline", title: ["Ход Реформации", "Reformatsiya borishi"], events: [
      { y: "1517", t: ["Тезисы Лютера", "Lyuter tezislari"] },
      { y: "1534", t: ["Генрих VIII — глава Англиканской церкви", "Genrix VIII — Anglikan cherkovi boshlig'i"] },
      { y: "1540", t: ["Орден иезуитов — Контрреформация", "Iyezuitlar ordeni — Kontrreformatsiya"] },
      { y: "1541", t: ["Кальвин в Женеве", "Kalvin Jenevada"] },
      { y: "1555", t: ["Аугсбургский мир: «чья власть, того и вера»", "Augsburg sulhi: «kimning hokimiyati, uning dini»"] },
      { y: "1618–1648", t: ["Тридцатилетняя война; Вестфальский мир", "O'ttiz yillik urush; Vestfaliya sulhi"] }
    ]},
    { type: "map", title: ["Центры Реформации", "Reformatsiya markazlari"], steps: [
      { view: [-8, 40, 25, 58], year: "1517–1541", text: ["Виттенберг — Лютер, Женева — Кальвин, Лондон — англиканство.", "Vittenberg — Lyuter, Jeneva — Kalvin, London — anglikanlik."], marks: [{ c: "vittenberg", t: ["Лютер", "Lyuter"] }, { c: "jeneva", t: ["Кальвин", "Kalvin"] }, { c: "london", t: ["Англиканство", "Anglikanlik"] }, { c: "rim", t: ["Католицизм", "Katoliklik"] }] },
      { view: [-8, 40, 25, 58], year: "1648", text: ["Вестфальский мир (Мюнстер) — начало системы суверенных государств.", "Vestfaliya sulhi (Myunster) — suveren davlatlar tizimi boshlanishi."], marks: [{ c: "myunster", t: ["Вестфальский мир", "Vestfaliya sulhi"] }] }
    ]}
  ],
  recap: [
    { h: ["1517", "1517"], t: ["95 тезисов.", "95 tezis."] },
    { h: ["1648", "1648"], t: ["Вестфальский мир.", "Vestfaliya sulhi."] }
  ],
  qa: [
    { q: ["Что такое индульгенция?", "Indulgensiya nima?"], a: ["Грамота о прощении грехов за деньги.", "Pul evaziga gunohlarni kechirish haqidagi yorliq."] },
    { q: ["Какие ценности принесла Реформация?", "Reformatsiya qanday qadriyatlarni olib keldi?"], a: ["Трудолюбие, бережливость, грамотность, личная ответственность.", "Mehnatsevarlik, tejamkorlik, savodxonlik, shaxsiy mas'uliyat."] }
  ],
  quiz: [
    { q: ["Начало Реформации:", "Reformatsiya boshlanishi:"], o: ["1492", "1517", "1555", "1648"], a: 1 },
    { q: ["Принцип Аугсбургского мира:", "Augsburg sulhi tamoyili:"], o: [["«Чья власть, того и вера»", "«Kimning hokimiyati, uning dini»"], ["«Свобода всем»", "«Hammaga erkinlik»"], ["«Одна церковь»", "«Bitta cherkov»"], ["«Государство — это я»", "«Davlat — bu men»"]], a: 0 }
  ],
  cards: [
    { f: ["Протестанты", "Protestantlar"], b: ["Сторонники Реформации", "Reformatsiya tarafdorlari"] },
    { f: ["Иезуиты", "Iyezuitlar"], b: ["Орден Контрреформации", "Kontrreformatsiya ordeni"] }
  ],
  homework: ["Сравнить католиков и протестантов.", "Katoliklar va protestantlarni taqqoslash."]
},
{
  id: 5, num: "5",
  title: ["Усиление королевской власти в Англии. Абсолютизм", "Angliyada qirol hokimiyatining kuchayishi. Absolyutizm"],
  sub: ["Тюдоры и «золотой век» Елизаветы", "Tyudorlar va Yelizavetaning «oltin asri»"],
  slides: [
    { type: "person", name: ["Елизавета I", "Yelizaveta I"], years: "1533–1603", role: ["Королева Англии (1558–1603)", "Angliya qirolichasi (1558–1603)"], look: { hat: "crown", beard: "none", robe: "#f1e6d0", robe2: "#a01f2a", hair: "#c8502a" }, facts: [
      ["Дочь Генриха VIII; «королева-девственница».", "Genrix VIII qizi; «turmushga chiqmagan qirolicha»."],
      ["Поощряла пиратов — Фрэнсис Дрейк обошёл мир (1577–1580).", "Qaroqchilarni qo'llab-quvvatladi — Frensis Dreyk dunyoni aylandi (1577–1580)."],
      ["Эпоха Шекспира — «елизаветинская эпоха».", "Shekspir davri — «Yelizaveta davri»."]
    ]},
    { type: "battle", title: ["Разгром Непобедимой армады", "«Yengilmas armada»ning tor-mor etilishi"], year: ["1588", "1588"], place: ["Ла-Манш", "La-Mansh"], terrain: "river",
      a: { n: ["Английский флот", "Ingliz floti"], c: "gold", k: "inf" }, b: { n: ["Испанская армада", "Ispan armadasi"], c: "red", k: "inf" },
      phases: [
        { t: ["130 тяжёлых испанских кораблей идут полумесяцем.", "130 ta og'ir ispan kemasi yarim oy shaklida keladi."], a: [[40, 30], [35, 55], [40, 80]], b: [[150, 15], [140, 35], [135, 55], [140, 75], [150, 92]] },
        { t: ["Лёгкие английские суда бьют издалека; ночью пущены брандеры — горящие корабли.", "Yengil ingliz kemalari uzoqdan uradi; tunda yonuvchi kemalar yuboriladi."], a: [[80, 30], [75, 55], [80, 80]], b: [[130, 15], [125, 35], [120, 55], [125, 75], [130, 92]], fx: "clash" },
        { t: ["Буря довершила разгром; Англия становится морской державой.", "Bo'ron mag'lubiyatni yakunladi; Angliya dengiz davlatiga aylanadi."], a: [[100, 30], [95, 55], [100, 80]], b: [[175, 10], null, [170, 55], null, null], fx: "fleeB" }
      ]
    },
    { type: "points", title: ["Английский абсолютизм", "Ingliz absolyutizmi"], items: [
      { h: ["Генрих VIII", "Genrix VIII"], t: ["Порвал с Римом, закрыл монастыри, забрал их земли.", "Rim bilan aloqani uzdi, monastirlarni yopib, yerlarini oldi."] },
      { h: ["Парламент", "Parlament"], t: ["Сохранился и утверждал налоги — абсолютизм «неполный».", "Saqlanib, soliqlarni tasdiqlagan — absolyutizm «to'liq emas»."] },
      { h: ["Флот", "Flot"], t: ["Основа силы — торговля и колонии.", "Kuch asosi — savdo va mustamlakalar."] }
    ]}
  ],
  recap: [
    { h: ["1588", "1588"], t: ["Гибель Армады.", "Armada halokati."] },
    { h: ["1558–1603", "1558–1603"], t: ["Правление Елизаветы.", "Yelizaveta hukmronligi."] }
  ],
  qa: [
    { q: ["Что такое абсолютизм?", "Absolyutizm nima?"], a: ["Неограниченная власть монарха.", "Monarxning cheklanmagan hokimiyati."] },
    { q: ["Почему проиграла Армада?", "Armada nega yutqazdi?"], a: ["Тяжёлые корабли, манёвренные английские суда, брандеры и буря.", "Og'ir kemalar, chaqqon ingliz kemalari, yonuvchi kemalar va bo'ron."] }
  ],
  quiz: [
    { q: ["Непобедимая армада разгромлена в…", "«Yengilmas armada» tor-mor etilgan yil…"], o: ["1534", "1558", "1588", "1603"], a: 2 },
    { q: ["Кто обошёл мир при Елизавете?", "Yelizaveta davrida dunyoni kim aylandi?"], o: [["Дрейк", "Dreyk"], ["Магеллан", "Magellan"], ["Кук", "Kuk"], ["Рэли", "Reli"]], a: 0 }
  ],
  cards: [
    { f: ["Армада", "Armada"], b: ["Испанский военный флот", "Ispan harbiy floti"] },
    { f: ["Абсолютизм", "Absolyutizm"], b: ["Неограниченная монархия", "Cheklanmagan monarxiya"] }
  ],
  homework: ["Почему XVI век назван «золотым веком» Англии?", "XVI asr nega Angliyaning «oltin asri» deyiladi?"]
},
{
  id: 6, num: "6",
  title: ["Великобритания: империя в лучах восходящего солнца", "Buyuk Britaniya: quyosh botmas imperiya"],
  sub: ["Английская революция и парламентская монархия", "Ingliz inqilobi va parlamentar monarxiya"],
  slides: [
    { type: "timeline", title: ["От революции к империи", "Inqilobdan imperiyaga"], events: [
      { y: "1640", t: ["Карл I созвал Долгий парламент — начало революции", "Karl I Uzoq parlamentni chaqirdi — inqilob boshlandi"] },
      { y: "1649", t: ["Казнь Карла I; Англия — республика", "Karl I qatl etildi; Angliya — respublika"] },
      { y: "1653–1658", t: ["Оливер Кромвель — лорд-протектор", "Oliver Kromvel — lord-protektor"] },
      { y: "1688–1689", t: ["«Славная революция», Билль о правах", "«Shonli inqilob», Huquqlar to'g'risidagi bill"] },
      { y: "1707", t: ["Англия + Шотландия = Великобритания", "Angliya + Shotlandiya = Buyuk Britaniya"] },
      { y: "1763", t: ["Победа над Францией: Канада и Индия", "Fransiya ustidan g'alaba: Kanada va Hindiston"] }
    ]},
    { type: "person", name: ["Оливер Кромвель", "Oliver Kromvel"], years: "1599–1658", role: ["Вождь революции, лорд-протектор", "Inqilob rahbari, lord-protektor"], look: { hat: "helmet", beard: "none", robe: "#5a4a3a", robe2: "#8a7a5a", hair: "#4a3020" }, facts: [
      ["Создал «армию нового образца» — «железнобокие».", "«Yangi namunadagi armiya» — «temir yonlilar»ni tuzdi."],
      ["Разбил короля при Нейзби (1645).", "Qirolni Neyzbi yonida yengdi (1645)."],
      ["Распустил парламент и правил единолично.", "Parlamentni tarqatib, yakka hukmronlik qildi."]
    ]},
    { type: "relic", kind: "yorliq", name: ["Билль о правах", "Huquqlar to'g'risidagi bill"], what: ["1689", "1689"], facts: [
      ["Король не может без парламента вводить налоги и держать армию.", "Qirol parlamentsiz soliq joriy qila olmaydi va armiya saqlay olmaydi."],
      ["Свобода слова в парламенте, регулярные выборы.", "Parlamentda so'z erkinligi, muntazam saylovlar."],
      ["Начало конституционной монархии: «король царствует, но не правит».", "Konstitutsiyaviy monarxiya boshlanishi: «qirol hukm suradi, lekin boshqarmaydi»."]
    ]}
  ],
  recap: [
    { h: ["1649", "1649"], t: ["Казнь короля.", "Qirol qatli."] },
    { h: ["1689", "1689"], t: ["Билль о правах.", "Huquqlar bill."] }
  ],
  qa: [
    { q: ["Почему революцию 1688 г. назвали «славной»?", "1688-yil inqilobi nega «shonli» deb ataldi?"], a: ["Власть сменилась почти без крови.", "Hokimiyat deyarli qonsiz almashdi."] },
    { q: ["Почему «над империей не заходит солнце»?", "Nega «imperiya ustida quyosh botmaydi»?"], a: ["Колонии были на всех континентах.", "Mustamlakalar barcha qit'alarda edi."] }
  ],
  quiz: [
    { q: ["Лорд-протектор Англии:", "Angliya lord-protektori:"], o: [["Кромвель", "Kromvel"], ["Карл I", "Karl I"], ["Вильгельм III", "Vilgelm III"], ["Питт", "Pitt"]], a: 0 },
    { q: ["Великобритания образована в…", "Buyuk Britaniya tashkil topgan yil…"], o: ["1649", "1689", "1707", "1763"], a: 2 }
  ],
  cards: [
    { f: ["Конституционная монархия", "Konstitutsiyaviy monarxiya"], b: ["Власть монарха ограничена законом", "Monarx hokimiyati qonun bilan cheklangan"] },
    { f: ["Виги и тори", "Viglar va torilar"], b: ["Первые партии Англии", "Angliyaning birinchi partiyalari"] }
  ],
  homework: ["Схема «Король — парламент» до и после 1689 г.", "1689-yilgacha va keyin «Qirol — parlament» chizmasi."]
},
{
  id: 7, num: "7",
  title: ["«Государство — это я!»: абсолютная монархия во Франции", "«Davlat — bu men!»: Fransiyada mutlaq monarxiya"],
  sub: ["От Генриха IV до Людовика XIV", "Genrix IV dan Lyudovik XIV gacha"],
  slides: [
    { type: "timeline", title: ["Путь абсолютизма", "Absolyutizm yo'li"], events: [
      { y: "1572", t: ["Варфоломеевская ночь — резня гугенотов", "Varfolomey kechasi — gugenotlar qirg'ini"] },
      { y: "1598", t: ["Нантский эдикт Генриха IV — свобода вероисповедания", "Genrix IV ning Nant farmoni — e'tiqod erkinligi"] },
      { y: "1624–1642", t: ["Кардинал Ришелье укрепил власть короля", "Kardinal Rishelye qirol hokimiyatini mustahkamladi"] },
      { y: "1643–1715", t: ["Людовик XIV — «король-солнце», 72 года на троне", "Lyudovik XIV — «quyosh-qirol», 72 yil taxtda"] },
      { y: "1685", t: ["Отмена Нантского эдикта — бегство гугенотов", "Nant farmonining bekor qilinishi — gugenotlarning qochishi"] }
    ]},
    { type: "person", name: ["Людовик XIV", "Lyudovik XIV"], years: "1638–1715", role: ["«Король-солнце»", "«Quyosh-qirol»"], look: { hat: "none", beard: "none", robe: "#2a3f8f", robe2: "#d4af37", hair: "#3a2a1a" }, facts: [
      ["Приписывают фразу «Государство — это я».", "«Davlat — bu men» iborasi unga nisbat beriladi."],
      ["Не созывал Генеральные штаты; министр Кольбер развивал мануфактуры.", "General shtatlarni chaqirmagan; vazir Kolber manufakturalarni rivojlantirgan."],
      ["Бесконечные войны истощили казну.", "Cheksiz urushlar xazinani bo'shatdi."]
    ]},
    { type: "relic", kind: "qala", name: ["Версаль", "Versal"], what: ["Дворец под Парижем, 1661–1710", "Parij yonidagi saroy, 1661–1710"], facts: [
      ["Зеркальная галерея — 357 зеркал.", "Oynali galereya — 357 ta oyna."],
      ["Здесь жили до 10 000 придворных под надзором короля.", "Bu yerda qirol nazoratida 10 000 gacha saroy ahli yashagan."],
      ["Образец для дворцов всей Европы.", "Butun Yevropa saroylari uchun namuna."]
    ]}
  ],
  recap: [
    { h: ["1598", "1598"], t: ["Нантский эдикт.", "Nant farmoni."] },
    { h: ["Версаль", "Versal"], t: ["Дворец «короля-солнца».", "«Quyosh-qirol» saroyi."] }
  ],
  qa: [
    { q: ["Зачем Людовик XIV держал знать в Версале?", "Lyudovik XIV zodagonlarni nega Versalda ushlab turgan?"], a: ["Чтобы она не бунтовала и зависела от милостей короля.", "Isyon ko'tarmasliklari va qirol iltifotiga bog'liq bo'lishlari uchun."] },
    { q: ["Что такое меркантилизм Кольбера?", "Kolber merkantilizmi nima?"], a: ["Больше продавать за границу, меньше покупать; пошлины на ввоз.", "Chet elga ko'p sotish, kam sotib olish; import bojlari."] }
  ],
  quiz: [
    { q: ["«Король-солнце»:", "«Quyosh-qirol»:"], o: [["Людовик XIV", "Lyudovik XIV"], ["Генрих IV", "Genrix IV"], ["Людовик XVI", "Lyudovik XVI"], ["Карл IX", "Karl IX"]], a: 0 },
    { q: ["Нантский эдикт дал гугенотам…", "Nant farmoni gugenotlarga berdi…"], o: [["свободу веры", "e'tiqod erkinligi"], ["землю", "yer"], ["трон", "taxt"], ["флот", "flot"]], a: 0 }
  ],
  cards: [
    { f: ["Гугеноты", "Gugenotlar"], b: ["Французские протестанты", "Fransuz protestantlari"] },
    { f: ["Ришелье", "Rishelye"], b: ["Кардинал-министр Людовика XIII", "Lyudovik XIII kardinal-vaziri"] }
  ],
  homework: ["Описать один день в Версале.", "Versaldagi bir kunni tasvirlash."]
},
{
  id: 8, num: "8",
  title: ["Французская буржуазная революция", "Fransuz burjua inqilobi"],
  sub: ["1789–1799: от Бастилии до Бонапарта", "1789–1799: Bastiliyadan Bonapartgacha"],
  slides: [
    { type: "timeline", title: ["Ход революции", "Inqilob borishi"], events: [
      { y: "5.05.1789", t: ["Созыв Генеральных штатов; третье сословие объявило себя Национальным собранием", "General shtatlar chaqirildi; uchinchi tabaqa o'zini Milliy majlis deb e'lon qildi"] },
      { y: "14.07.1789", t: ["Взятие Бастилии — национальный праздник Франции", "Bastiliyaning olinishi — Fransiya milliy bayrami"] },
      { y: "26.08.1789", t: ["Декларация прав человека и гражданина", "Inson va fuqaro huquqlari deklaratsiyasi"] },
      { y: "1792", t: ["Свержение монархии, Франция — республика", "Monarxiya ag'darildi, Fransiya — respublika"] },
      { y: "1793–1794", t: ["Якобинская диктатура Робеспьера, террор", "Robespyer yakobinlar diktaturasi, terror"] },
      { y: "9.11.1799", t: ["Переворот Наполеона Бонапарта", "Napoleon Bonapart to'ntarishi"] }
    ]},
    { type: "relic", kind: "qala", name: ["Бастилия", "Bastiliya"], what: ["Крепость-тюрьма в Париже", "Parijdagi qal'a-qamoqxona"], facts: [
      ["Символ произвола короля: сажали без суда по «письму с печатью».", "Qirol o'zboshimchaligi ramzi: «muhrli xat» bilan sudsiz qamashgan."],
      ["14 июля 1789 г. взята восставшими парижанами; там было 7 узников.", "1789-yil 14-iyulda qo'zg'olonchi parijliklar oldi; u yerda 7 mahbus bor edi."],
      ["Крепость разобрали по камню.", "Qal'a toshma-tosh buzib tashlandi."]
    ]},
    { type: "quote", text: ["Люди рождаются и остаются свободными и равными в правах.", "Odamlar erkin va huquqda teng bo'lib tug'iladi va shunday qoladi."], by: ["Декларация прав человека и гражданина, ст. 1", "Inson va fuqaro huquqlari deklaratsiyasi, 1-modda"] }
  ],
  recap: [
    { h: ["14.07.1789", "14.07.1789"], t: ["Взятие Бастилии.", "Bastiliya olinishi."] },
    { h: ["1792", "1792"], t: ["Республика.", "Respublika."] }
  ],
  qa: [
    { q: ["Каковы причины революции?", "Inqilob sabablari qanday?"], a: ["Финансовый кризис, бесправие третьего сословия, идеи Просвещения, голод.", "Moliyaviy inqiroz, uchinchi tabaqaning huquqsizligi, Ma'rifat g'oyalari, ochlik."] },
    { q: ["Чем закончился якобинский террор?", "Yakobin terrori qanday tugadi?"], a: ["Робеспьер сам казнён в 1794 г.", "Robespyerning o'zi 1794-yilda qatl etildi."] }
  ],
  quiz: [
    { q: ["Национальный праздник Франции:", "Fransiya milliy bayrami:"], o: [["14 июля", "14-iyul"], ["4 июля", "4-iyul"], ["9 ноября", "9-noyabr"], ["1 мая", "1-may"]], a: 0 },
    { q: ["Глава якобинцев:", "Yakobinlar boshlig'i:"], o: [["Робеспьер", "Robespyer"], ["Наполеон", "Napoleon"], ["Мирабо", "Mirabo"], ["Людовик XVI", "Lyudovik XVI"]], a: 0 }
  ],
  cards: [
    { f: ["Третье сословие", "Uchinchi tabaqa"], b: ["Все, кроме духовенства и дворян", "Ruhoniy va zodagonlardan tashqari hamma"] },
    { f: ["Якобинцы", "Yakobinlar"], b: ["Радикальные революционеры", "Radikal inqilobchilar"] }
  ],
  order: [["Генеральные штаты", "General shtatlar"], ["Бастилия", "Bastiliya"], ["Декларация прав", "Huquqlar deklaratsiyasi"], ["Республика", "Respublika"], ["Террор", "Terror"], ["Переворот Бонапарта", "Bonapart to'ntarishi"]],
  orderTitle: ["Этапы революции", "Inqilob bosqichlari"],
  homework: ["Как Декларация 1789 г. связана с правами человека сегодня?", "1789-yil Deklaratsiyasi bugungi inson huquqlari bilan qanday bog'liq?"]
},
{
  id: 9, num: "9",
  title: ["Политические и экономические процессы в Германской империи", "Germaniya imperiyasida siyosiy va iqtisodiy jarayonlar"],
  sub: ["После Тридцатилетней войны: Пруссия и Австрия", "O'ttiz yillik urushdan keyin: Prussiya va Avstriya"],
  slides: [
    { type: "points", title: ["Итоги Тридцатилетней войны", "O'ttiz yillik urush natijalari"], items: [
      { h: ["Разорение", "Vayronalik"], t: ["Германия потеряла до трети населения.", "Germaniya aholisining uchdan bir qismigacha yo'qotdi."] },
      { h: ["Раздробленность", "Tarqoqlik"], t: ["Около 300 княжеств почти независимы.", "300 ga yaqin knyazlik deyarli mustaqil."] },
      { h: ["Соперники", "Raqiblar"], t: ["Австрия (Габсбурги) и Пруссия (Гогенцоллерны).", "Avstriya (Gabsburglar) va Prussiya (Gogentsollernlar)."] }
    ]},
    { type: "person", name: ["Фридрих II Великий", "Buyuk Fridrix II"], years: "1712–1786", role: ["Король Пруссии (1740–1786)", "Prussiya qiroli (1740–1786)"], look: { hat: "none", beard: "none", robe: "#1f2a5a", robe2: "#c0a060", hair: "#d8d2c4" }, facts: [
      ["«Просвещённый абсолютизм»: «король — первый слуга государства».", "«Ma'rifatparvar absolyutizm»: «qirol — davlatning birinchi xizmatkori»."],
      ["Отнял у Австрии Силезию.", "Avstriyadan Sileziyani tortib oldi."],
      ["Ввёл картофель, начальные школы; переписывался с Вольтером.", "Kartoshka, boshlang'ich maktablar joriy qildi; Volter bilan yozishgan."]
    ]},
    { type: "timeline", title: ["Главные даты", "Asosiy sanalar"], events: [
      { y: "1701", t: ["Пруссия стала королевством", "Prussiya qirollikka aylandi"] },
      { y: "1740–1780", t: ["Мария Терезия в Австрии — реформы", "Avstriyada Mariya Tereziya — islohotlar"] },
      { y: "1756–1763", t: ["Семилетняя война", "Yetti yillik urush"] },
      { y: "1806", t: ["Наполеон упразднил Священную Римскую империю", "Napoleon Muqaddas Rim imperiyasini tugatdi"] }
    ]}
  ],
  recap: [
    { h: ["Пруссия", "Prussiya"], t: ["Королевство с 1701 г.", "1701-yildan qirollik."] },
    { h: ["1806", "1806"], t: ["Конец империи.", "Imperiya tugashi."] }
  ],
  qa: [
    { q: ["Что такое «просвещённый абсолютизм»?", "«Ma'rifatparvar absolyutizm» nima?"], a: ["Монарх проводит реформы по идеям Просвещения, сохраняя всю власть.", "Monarx barcha hokimiyatni saqlagan holda Ma'rifat g'oyalari asosida islohot qiladi."] },
    { q: ["Почему Пруссия усилилась?", "Prussiya nega kuchaydi?"], a: ["Сильная армия, дисциплина чиновников, экономия казны.", "Kuchli armiya, amaldorlar intizomi, xazinani tejash."] }
  ],
  quiz: [
    { q: ["Фридрих II отнял у Австрии…", "Fridrix II Avstriyadan tortib olgan…"], o: [["Силезию", "Sileziya"], ["Баварию", "Bavariya"], ["Чехию", "Chexiya"], ["Венгрию", "Vengriya"]], a: 0 },
    { q: ["Священная Римская империя прекратила существование в…", "Muqaddas Rim imperiyasi tugagan yil…"], o: ["1648", "1701", "1763", "1806"], a: 3 }
  ],
  cards: [
    { f: ["Гогенцоллерны", "Gogentsollernlar"], b: ["Династия Пруссии", "Prussiya sulolasi"] },
    { f: ["Мария Терезия", "Mariya Tereziya"], b: ["Императрица-реформатор Австрии", "Avstriyaning islohotchi imperatritsasi"] }
  ],
  homework: ["Сравнить Пруссию и Австрию XVIII в.", "XVIII asr Prussiya va Avstriyasini taqqoslash."]
},
{
  id: 10, num: "10",
  title: ["Россия: от Великого княжества до империи", "Rossiya: Buyuk knyazlikdan imperiyagacha"],
  sub: ["Иван Грозный, Пётр I, Екатерина II", "Ivan Grozniy, Pyotr I, Yekaterina II"],
  slides: [
    { type: "timeline", title: ["Этапы", "Bosqichlar"], events: [
      { y: "1547", t: ["Иван IV венчался на царство", "Ivan IV podsho deb taxtga o'tqazildi"] },
      { y: "1552–1556", t: ["Взяты Казанское и Астраханское ханства", "Qozon va Astraxan xonliklari bosib olindi"] },
      { y: "1598–1613", t: ["Смутное время", "Notinch davr (Smuta)"] },
      { y: "1613", t: ["Михаил Романов — начало династии", "Mixail Romanov — sulola boshlanishi"] },
      { y: "1721", t: ["Пётр I провозглашён императором — Российская империя", "Pyotr I imperator deb e'lon qilindi — Rossiya imperiyasi"] },
      { y: "1762–1796", t: ["Екатерина II: Крым, Причерноморье, разделы Польши", "Yekaterina II: Qrim, Qora dengiz bo'yi, Polshaning bo'linishi"] }
    ]},
    { type: "battle", title: ["Полтавская битва", "Poltava jangi"], year: ["27 июня 1709", "1709-yil 27-iyun"], place: ["Под Полтавой", "Poltava yonida"], terrain: "steppe",
      a: { n: ["Пётр I", "Pyotr I"], c: "gold", k: "inf" }, b: { n: ["Карл XII", "Karl XII"], c: "red", k: "inf" },
      phases: [
        { t: ["Русские построили редуты; шведы атакуют на рассвете.", "Ruslar redutlar qurdi; shvedlar tongda hujum qiladi."], a: [[40, 20], [45, 45], [40, 70], [60, 50]], b: [[150, 25], [155, 50], [150, 75]] },
        { t: ["Шведская пехота прорвалась через редуты под огнём.", "Shved piyodalari o'q ostida redutlardan o'tdi."], a: [[40, 20], [45, 45], [40, 70], [60, 50]], b: [[95, 25], [90, 50], [95, 75]], fx: "clash" },
        { t: ["Русская армия разгромила шведов — Россия выходит к Балтике.", "Rus armiyasi shvedlarni tor-mor etdi — Rossiya Boltiqqa chiqadi."], a: [[100, 20], [105, 45], [100, 70], [110, 50]], b: [[170, 25], null, [175, 75]], fx: "fleeB" }
      ]
    },
    { type: "person", name: ["Пётр I Великий", "Buyuk Pyotr I"], years: "1672–1725", role: ["Царь, первый российский император", "Podsho, Rossiyaning birinchi imperatori"], look: { hat: "none", beard: "none", robe: "#1f4a2a", robe2: "#c0a060", hair: "#2a1a10" }, facts: [
      ["«Великое посольство» в Европу — сам работал плотником в Голландии.", "Yevropaga «Buyuk elchilik» — Gollandiyada o'zi duradgor bo'lib ishlagan."],
      ["Основал Санкт-Петербург (1703), создал флот и регулярную армию.", "Sankt-Peterburgni asosladi (1703), flot va muntazam armiya tuzdi."],
      ["Табель о рангах: служба по заслугам, а не по роду.", "Mansablar jadvali: xizmat nasl bo'yicha emas, xizmatga ko'ra."]
    ]}
  ],
  recap: [
    { h: ["1709", "1709"], t: ["Полтава.", "Poltava."] },
    { h: ["1721", "1721"], t: ["Российская империя.", "Rossiya imperiyasi."] }
  ],
  qa: [
    { q: ["Зачем Петру был нужен выход к морю?", "Pyotrga dengizga chiqish nega kerak edi?"], a: ["Для торговли с Европой и создания флота.", "Yevropa bilan savdo va flot yaratish uchun."] },
    { q: ["Что изменили реформы Петра?", "Pyotr islohotlari nimani o'zgartirdi?"], a: ["Армию, флот, управление (Сенат, коллегии), быт и образование.", "Armiya, flot, boshqaruv (Senat, kollegiyalar), turmush va ta'limni."] }
  ],
  quiz: [
    { q: ["Санкт-Петербург основан в…", "Sankt-Peterburg asoslangan yil…"], o: ["1613", "1703", "1709", "1721"], a: 1 },
    { q: ["Первый царь из Романовых:", "Romanovlardan birinchi podsho:"], o: [["Михаил", "Mixail"], ["Пётр", "Pyotr"], ["Алексей", "Aleksey"], ["Иван", "Ivan"]], a: 0 }
  ],
  cards: [
    { f: ["Смута", "Smuta"], b: ["Кризис 1598–1613 гг.", "1598–1613-yillar inqirozi"] },
    { f: ["Табель о рангах", "Mansablar jadvali"], b: ["14 чинов службы, 1722", "Xizmatning 14 darajasi, 1722"] }
  ],
  homework: ["Карта роста России XVI–XVIII вв.", "XVI–XVIII asrlarda Rossiyaning kengayish xaritasi."]
}
);
