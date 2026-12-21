// 9-sinf. O'zbekiston tarixi — III bo'lim: Xiva xonligi va Qoraqalpoqlar (§17–25)
COURSES["9-uzb"].topics.push(
{
  id: 16, num: "17",
  title: ["Образование Хивинского ханства", "Xiva xonligining tashkil topishi"],
  sub: ["Арабшахиды и Кунграты", "Arabshohiylar va Qo'ng'irotlar"],
  slides: [
    { type: "timeline", title: ["Второе узбекское государство", "Ikkinchi o'zbek davlati"], events: [
      { y: "1505", t: ["Шейбани-хан взял Ургенч — конец Темуридов в Хорезме", "Shayboniyxon Urganchni oldi — Xorazmda Temuriylar tugadi"] },
      { y: "1510", t: ["Хорезм захватили Сефевиды", "Xorazmni Safaviylar bosib oldi"] },
      { y: "1511", t: ["Восстание кази Вазира шейха Умара; потомки Шейха-Ота позвали Эльбарс-хана — начало Арабшахидов", "Vazir qozisi shayx Umar qo'zg'oloni; Shayx Ota avlodlari Elbarsxonni chaqirdi — Arabshohiylar boshlanishi"] },
      { y: "1538", t: ["Дин Мухаммад изгнал бухарского наместника Абдулазиза", "Din Muhammad Buxoro noibi Abdulazizni quvib chiqardi"] },
      { y: "1575 / 1593", t: ["Абдулла-хан II захватывал Ургенч и Хорезм; после его смерти (1598) Арабшахиды вернулись", "Abdullaxon II Urganch va Xorazmni egalladi; vafotidan (1598) so'ng Arabshohiylar qaytdi"] },
      { y: "1740", t: ["Нашествие Надиршаха; затем на трон сажают марионеточных ханов", "Nodirshoh bosqini; so'ng taxtga qo'g'irchoq xonlar o'tqaziladi"] },
      { y: "1770", t: ["Глава кунгратов Мухаммад Амин инак взял власть — династия Кунгратов", "Qo'ng'irotlar boshlig'i Muhammad Amin inoq hokimiyatni oldi — Qo'ng'irotlar sulolasi"] }
    ]},
    { type: "map", title: ["Хивинское ханство", "Xiva xonligi"], steps: [
      { view: [50, 34, 66, 47], year: ["Эльбарс-хан", "Elbarsxon"], text: ["Изгнал иранцев из Хивы, Хазараспа, Ургенча; земли от Каспия до Арала и до Атрека.", "Eronliklarni Xiva, Hazorasp, Urganchdan quvdi; yerlar Kaspiydan Orolgacha va Atrekkacha."], marks: [{ c: "xiva", t: ["Хива", "Xiva"] }, { c: "urganch", t: ["Ургенч", "Urganch"] }] },
      { view: [50, 34, 66, 47], year: ["С 1558 г.", "1558-yildan"], text: ["Стабильность; растёт значение Хивы как столицы.", "Barqarorlik; Xivaning poytaxt sifatidagi ahamiyati oshadi."], marks: [{ c: "xiva", t: ["Столица", "Poytaxt"] }] }
    ]},
    { type: "points", title: ["Управление", "Boshqaruv"], items: [
      { h: ["Хан", "Xon"], t: ["Вся власть у хана; наследник — колхон, члены семьи — султаны; города делились между родичами.", "Butun hokimiyat xonda; valiahd — qalg'a, oila a'zolari — sultonlar; shaharlar qarindoshlarga bo'lingan."] },
      { h: ["4 группы племён", "4 qabila guruhi"], t: ["Уйгур-найманская, кият-кунгратская, нукус-мангытская, канглы-кипчакская.", "Uyg'ur-nayman, qiyot-qo'ng'irot, nukus-mang'it, qang'li-qipchoq."] },
      { h: ["Реформа Мухаммада Рахим-хана I", "Muhammad Rahimxon I islohoti"], t: ["Должностей с 360 до 100; бекства во главе с хокимами; Высший и Малый советы; диванхона; внизу — аксакал.", "Mansablar 360 dan 100 ga; hokimlar boshqargan bekliklar; Oliy va Kichik kengashlar; devonxona; quyida — oqsoqol."] }
    ]}
  ],
  recap: [
    { h: ["1511", "1511"], t: ["Начало Хивинского ханства.", "Xiva xonligi boshlanishi."] },
    { h: ["1770", "1770"], t: ["Кунграты у власти.", "Qo'ng'irotlar hokimiyatda."] }
  ],
  qa: [
    { q: ["Кто пригласил Эльбарс-хана?", "Elbarsxonni kim taklif qilgan?"], a: ["Потомки шейха Шейха-Ота после восстания против Сефевидов.", "Safaviylarga qarshi qo'zg'olondan so'ng Shayx Ota avlodlari."] },
    { q: ["Зачем Мухаммад Рахим-хан I сократил должности?", "Muhammad Rahimxon I mansablarni nega qisqartirdi?"], a: ["Чтобы укрепить центральную власть и упростить управление.", "Markaziy hokimiyatni kuchaytirish va boshqaruvni soddalashtirish uchun."] }
  ],
  quiz: [
    { q: ["Основатель династии Арабшахидов в Хорезме:", "Xorazmdagi Arabshohiylar sulolasi asoschisi:"], o: [["Эльбарс-хан", "Elbarsxon"], ["Абулгази", "Abulg'ozi"], ["Ануша-хан", "Anushaxon"], ["Шергази-хан", "Sherg'ozixon"]], a: 0 },
    { q: ["До скольких сократили должности?", "Mansablar nechtagacha qisqartirildi?"], o: ["50", "100", "200", "360"], a: 1 }
  ],
  cards: [
    { f: ["Инак", "Inoq"], b: ["Высокая должность; Мухаммад Амин инак — основатель Кунгратов", "Oliy mansab; Muhammad Amin inoq — Qo'ng'irotlar asoschisi"] },
    { f: ["Хоким", "Hokim"], b: ["Наместник бекства", "Beklik noibi"] }
  ],
  order: [["Эльбарс-хан", "Elbarsxon"], ["Стабильность с 1558", "1558-yildan barqarorlik"], ["Нашествие Надиршаха", "Nodirshoh bosqini"], ["Кунграты у власти", "Qo'ng'irotlar hokimiyatda"]],
  orderTitle: ["Порядок событий", "Voqealar tartibi"],
  homework: ["Сравнить управление Мангытов и Кунгратов.", "Mang'itlar va Qo'ng'irotlar boshqaruvini solishtirish."]
},
{
  id: 17, num: "18",
  title: ["Внешняя политика Хивинского ханства", "Xiva xonligining tashqi siyosati"],
  sub: ["Россия, Иран, Османы, казахи", "Rossiya, Eron, Usmonlilar, qozoqlar"],
  slides: [
    { type: "points", title: ["Русские походы", "Rus yurishlari"], items: [
      { h: ["Пётр I", "Pyotr I"], t: ["Цель — интересы в Туране и путь в Индию.", "Maqsad — Turondagi manfaatlar va Hindistonga yo'l."] },
      { h: ["1714–1717", "1714–1717"], t: ["Отряд Бековича-Черкасского; Шергази-хан военной хитростью разгромил его.", "Bekovich-Cherkasskiy otryadi; Sherg'ozixon harbiy hiyla bilan uni tor-mor qildi."] },
      { h: ["Казаки", "Kazaklar"], t: ["При Араб Мухаммад-хане тысяча уральских казаков дошла до Ургенча (Абулгази).", "Arab Muhammadxon davrida mingta Ural kazagi Urganchgacha yetib kelgan (Abulg'ozi)."] },
      { h: ["1839", "1839"], t: ["5-тысячное войско из Оренбурга; суровая зима и снег сорвали поход.", "Orenburgdan 5 minglik qo'shin; qattiq qish va qor yurishni barbod qildi."] }
    ]},
    { type: "map", title: ["Дипломатия Хивы", "Xiva diplomatiyasi"], steps: [
      { view: [35, 28, 80, 58], year: ["Россия", "Rossiya"], text: ["50 посольств из Хивы в Россию (XVI–XIX вв.); беспошлинная торговля, возврат товаров, борьба с разбоем.", "Xivadan Rossiyaga 50 elchilik (XVI–XIX asrlar); bojsiz savdo, mollarni qaytarish, qaroqchilikka qarshi kurash."], routes: [["xiva", "orenburg"]] },
      { view: [35, 28, 80, 58], year: ["Иран", "Eron"], text: ["При Каджарах (1795–1925) переговоры об освобождении пленников и запрете работорговли (1812–1852).", "Qojarlar (1795–1925) bilan asirlarni ozod qilish va qul savdosini taqiqlash muzokaralari (1812–1852)."], routes: [["xiva", "mashhad"]] },
      { view: [35, 28, 80, 58], year: ["Османы и Индия", "Usmonlilar va Hindiston"], text: ["Хива — транзит для турецких путников; Араб Мухаммад-хан обменивался послами с Бабуридами.", "Xiva — turk sayyohlari uchun tranzit; Arab Muhammadxon Boburiylar bilan elchi almashgan."], routes: [["konstantinopol", "xiva"], ["xiva", "agra"]] }
    ]},
    { type: "points", title: ["Казахские жузы", "Qozoq juzlari"], items: [
      { h: ["Подданство", "Fuqarolik"], t: ["Младший жуз и часть племён у Сырдарьи приняли подданство России — споры с Хивой.", "Kichik juz va Sirdaryo bo'yidagi ba'zi qabilalar Rossiya fuqaroligini oldi — Xiva bilan nizolar."] },
      { h: ["Освободительные движения", "Ozodlik harakatlari"], t: ["Казахские султаны видели в Хиве опору против России.", "Qozoq sultonlari Xivani Rossiyaga qarshi tayanch deb bilgan."] }
    ]}
  ],
  recap: [
    { h: ["1717", "1717"], t: ["Разгром отряда Бековича.", "Bekovich otryadining tor-mor etilishi."] },
    { h: ["1839", "1839"], t: ["Неудача Оренбургского похода.", "Orenburg yurishining muvaffaqiyatsizligi."] }
  ],
  qa: [
    { q: ["Что хотел Пётр I от Хивы?", "Pyotr I Xivadan nima istagan?"], a: ["Влияния в Туране и пути в Индию.", "Turonda ta'sir va Hindistonga yo'l."] },
    { q: ["Почему провалился поход 1839 г.?", "1839-yilgi yurish nega muvaffaqiyatsiz bo'ldi?"], a: ["Суровая зима и снег.", "Qattiq qish va qor."] }
  ],
  quiz: [
    { q: ["Кто разгромил отряд Бековича?", "Bekovich otryadini kim tor-mor qildi?"], o: [["Шергази-хан", "Sherg'ozixon"], ["Аллакули-хан", "Olloqulixon"], ["Абулгази", "Abulg'ozi"], ["Эльтузар", "Eltuzar"]], a: 0 },
    { q: ["Сколько посольств Хива отправила в Россию?", "Xiva Rossiyaga nechta elchilik yuborgan?"], o: ["10", "25", "50", "100"], a: 2 }
  ],
  cards: [
    { f: ["Каджары", "Qojarlar"], b: ["Династия Ирана 1795–1925", "Eron sulolasi 1795–1925"] },
    { f: ["Младший жуз", "Kichik juz"], b: ["Казахское объединение, принявшее подданство России", "Rossiya fuqaroligini olgan qozoq birlashmasi"] }
  ],
  homework: ["Какие условия торговли обсуждали Хива и Россия?", "Xiva va Rossiya qanday savdo shartlarini muhokama qilgan?"]
},
{
  id: 18, num: "19",
  title: ["Социально-экономическая жизнь при Кунгратах", "Qo'ng'irotlar davrida ijtimoiy-iqtisodiy hayot"],
  sub: ["Дыни, кони, чигири и корабли", "Qovunlar, otlar, chig'irlar va kemalar"],
  slides: [
    { type: "points", title: ["Земля Хорезма", "Xorazm zamini"], items: [
      { h: ["Две части", "Ikki qism"], t: ["Сув-буи (у Амударьи) и Тог-буи (предгорья Копетдага), разделённые пустыней.", "Suv bo'yi (Amudaryo yonida) va Tog' bo'yi (Ko'pettog' etaklari), sahro bilan ajralgan."] },
      { h: ["Население", "Aholi"], t: ["Потомки древних оседлых; кипчакские племена XVI–XVII вв.; каракалпаки в дельте; туркмены с XVII в.", "Qadimgi o'troqlar avlodi; XVI–XVII asr qipchoq qabilalari; deltada qoraqalpoqlar; XVII asrdan turkmanlar."] },
      { h: ["93%", "93%"], t: ["Освоенных земель — на юге, всё на искусственном орошении; севооборот.", "O'zlashtirilgan yerlar janubda, hammasi sun'iy sug'orishda; almashlab ekish."] }
    ]},
    { type: "quote", text: ["«Как на Востоке, так и на Западе нет дынь, подобных хорезмским». Сушёные дыни продавали даже в Индии и Китае.", "«Sharqda ham, G'arbda ham Xorazm qovunlariga tengi yo'q». Quritilgan qovun hatto Hindiston va Xitoyda sotilgan."], by: ["Источники о Хорезме", "Xorazm haqidagi manbalar"] },
    { type: "relic", kind: "chigir", name: ["Хорезмский чигирь", "Xorazm chig'iri"], what: ["Мастера водяных колёс", "Suv g'ildiragi ustalari"], facts: [
      ["Орошение сделало изготовление чигиров важным ремеслом.", "Sug'orish chig'ir yasashni muhim hunarga aylantirgan."],
      ["Три главные части: кувшины-чашки на колесе, горизонтальное зубчатое колесо и вал.", "Uch asosiy qism: g'ildirakdagi ko'zachalar, yotiq tishli g'ildirak va o'q."],
      ["Лошадь — главная рабочая сила; туркменская — для езды, казахская — для работы.", "Ot — asosiy ish kuchi; turkman oti — minish uchun, qozoq oti — ish uchun."]
    ]},
    { type: "relic", kind: "kema", name: ["Корабли на Амударье", "Amudaryo kemalari"], what: ["Судостроение Хорезма", "Xorazm kemasozligi"], facts: [
      ["Торговля и судоходство по Амударье; мастера строили лодки и большие суда.", "Amudaryo bo'ylab savdo va kemachilik; ustalar qayiq va katta kemalar qurgan."],
      ["Ещё ремёсла: сёдла и уздечки, кигиз-намат (войлочный ковёр), чугурма (каракулевая шапка), ткани.", "Boshqa hunarlar: egar-jabduq, kigiz-namat, chug'irma (qorako'l telpak), matolar."]
    ]},
    { type: "points", title: ["Земля и школа", "Yer va maktab"], items: [
      { h: ["Собственность", "Mulk"], t: ["Государственные, частные и вакфные земли.", "Davlat, xususiy va vaqf yerlari."] },
      { h: ["Фрукты", "Mevalar"], t: ["Яблоки Хазараспа, груши и виноград Хивы — лучше, чем в Иране, Турции, Европе.", "Hazorasp olmasi, Xiva noki va uzumi — Eron, Turkiya, Yevropadagidan yaxshi."] },
      { h: ["Учёба", "Ta'lim"], t: ["Школа с 6 лет почти в каждой махалле; медресе в Хиве, Ургенче, Шахабаде, Хазараспе.", "Deyarli har mahallada 6 yoshdan maktab; Xiva, Urganch, Shohobod, Hazoraspda madrasalar."] }
    ]}
  ],
  recap: [
    { h: ["Сув-буи / Тог-буи", "Suv bo'yi / Tog' bo'yi"], t: ["Две части ханства.", "Xonlikning ikki qismi."] },
    { h: ["Чигирь", "Chig'ir"], t: ["Ключ к полям Хорезма.", "Xorazm dalalarining kaliti."] }
  ],
  qa: [
    { q: ["Чем Хорезм был известен в мире?", "Xorazm dunyoda nimasi bilan mashhur edi?"], a: ["Дынями, фруктами, конями.", "Qovunlari, mevalari, otlari bilan."] },
    { q: ["Почему развилось судостроение?", "Kemasozlik nega rivojlangan?"], a: ["Торговля шла по Амударье.", "Savdo Amudaryo orqali bo'lgan."] }
  ],
  quiz: [
    { q: ["Какая доля земель была на юге ханства?", "Xonlik yerlarining qancha qismi janubda edi?"], o: [["50%", "50%"], ["70%", "70%"], ["93%", "93%"], ["100%", "100%"]], a: 2 },
    { q: ["Чугурма — это…", "Chug'irma — bu…"], o: [["Ковёр", "Gilam"], ["Каракулевая шапка", "Qorako'l telpak"], ["Седло", "Egar"], ["Лодка", "Qayiq"]], a: 1 }
  ],
  cards: [
    { f: ["Кигиз-намат", "Kigiz-namat"], b: ["Толстый войлочный ковёр", "Qalin kigiz gilam"] },
    { f: ["Коктарнай", "Ko'ktarnov"], b: ["Сорт хорезмской дыни", "Xorazm qovuni navi"] }
  ],
  homework: ["Какими продуктами Хорезм был известен в мире?", "Xorazm qaysi mahsulotlari bilan dunyoga mashhur?"]
},
{
  id: 19, num: "20",
  title: ["Архитектура Хивы при Кунгратах", "Qo'ng'irotlar davrida Xiva me'morchiligi"],
  sub: ["Ичан-Кала, Калта-Минор, хаммам Ануша-хана", "Ichan qal'a, Kalta minor, Anushaxon hammomi"],
  slides: [
    { type: "relic", kind: "qala", name: ["Ичан-Кала", "Ichan qal'a"], what: ["Город-музей, 26 гектаров", "Shahar-muzey, 26 gektar"], facts: [
      ["После Надиршаха (1740) в Хиве осталось лишь 40 семей; в XIX в. город возродился.", "Nodirshohdan (1740) so'ng Xivada atigi 40 oila qolgan; XIX asrda shahar qayta tiklandi."],
      ["Стены 8–10 м с зубцами для стрельбы, ров с водой; внешний город — Дишан-Кала.", "8–10 m devorlar o'q otish tishli, suvli xandaq; tashqi shahar — Dishan qal'a."],
      ["1842: новая стена вокруг Хивы — 6 км и 6 ворот.", "1842: Xiva atrofida yangi devor — 6 km va 6 darvoza."],
      ["Восточные ворота (1806, Эльтузар-хан) охраняли 7 воинов и миршаб.", "Sharqiy darvoza (1806, Eltuzarxon)ni 7 askar va mirshab qo'riqlagan."]
    ]},
    { type: "relic", kind: "minora", name: ["Калта-Минор", "Kalta minor"], what: ["Недостроенный «Голубой минарет»", "Chala qolgan «Ko'k minor»"], facts: [
      ["Мухаммад Амин-хан задумал минарет 70–80 м — самый высокий в мусульманском мире.", "Muhammad Aminxon 70–80 m li — musulmon dunyosidagi eng baland minorani o'ylagan."],
      ["1855: хан погиб в войне с Ираном — стройка остановилась.", "1855: xon Eron bilan urushda halok bo'ldi — qurilish to'xtadi."],
      ["Единственный минарет, полностью покрытый глазурью; стихи Огахи на плитках.", "To'liq sirlangan yagona minora; koshinlarda Ogahiy she'rlari."],
      ["Легенда: мастер, узнав об опасности, сделал крылья и улетел.", "Rivoyat: usta xavfni bilib, qanot yasab uchib ketgan."]
    ]},
    { type: "points", title: ["Памятники Ичан-Калы", "Ichan qal'a yodgorliklari"], items: [
      { h: ["Медресе Араб Мухаммад-хана", "Arab Muhammadxon madrasasi"], t: ["1616, перестроено 1838; хан перенёс столицу в Хиву из-за пересыхания Амударьи у Ургенча.", "1616, 1838-yilda qayta qurilgan; xon Urganch yonida Amudaryo qurigani uchun poytaxtni Xivaga ko'chirdi."] },
      { h: ["Медресе Шергази-хана", "Sherg'ozixon madrasasi"], t: ["1719–1726; здесь учились Ажинияз и другие поэты.", "1719–1726; bu yerda Ajiniyoz va boshqa shoirlar o'qigan."] },
      { h: ["XIX век", "XIX asr"], t: ["Мавзолей Пахлаван Махмуда, ансамбль Аллакули-хана, медресе Мухаммад Амин-хана, Куня-Арк.", "Pahlavon Mahmud maqbarasi, Olloqulixon majmuasi, Muhammad Aminxon madrasasi, Ko'hna Ark."] }
    ]},
    { type: "relic", kind: "olov", name: ["Хаммам Ануша-хана", "Anushaxon hammomi"], what: ["1657–1664, баня-лечебница", "1657–1664, hammom-shifoxona"], facts: [
      ["Абулгази-хан построил в честь сына, спасшего его в бою с бухарцами (1657).", "Abulg'ozixon buxoroliklar bilan jangda (1657) uni qutqargan o'g'li sharafiga qurdirgan."],
      ["Комнаты под землёй — снаружи видны только купола; топка-гулах, вода из колодцев по каналу.", "Xonalar yer ostida — tashqaridan faqat gumbazlar ko'rinadi; gulxan o'txona, quduqlardan kanal orqali suv."],
      ["Массаж и пар лечили суставы и подагру.", "Uqalash va bug' bo'g'im va podagrani davolagan."]
    ]},
    { type: "points", title: ["Историки Хивы", "Xiva tarixchilari"], items: [
      { h: ["Абулгази Бахадур-хан", "Abulg'ozi Bahodirxon"], t: ["«Шаджара-и тюрк» — родословная тюрков.", "«Shajarai turk» — turklar shajarasi."] },
      { h: ["Мунис Хорезми", "Munis Xorazmiy"], t: ["Поэт, каллиграф; «Фирдавс уль-икбол» — история Хорезма.", "Shoir, xattot; «Firdavs ul-iqbol» — Xorazm tarixi."] },
      { h: ["Огахи", "Ogahiy"], t: ["Мухаммад Риза Эрниязбек оглы продолжил труд Муниса.", "Muhammad Rizo Erniyozbek o'g'li Munis ishini davom ettirgan."] }
    ]}
  ],
  recap: [
    { h: ["Калта-Минор", "Kalta minor"], t: ["Не достроен в 1855 г.", "1855-yilda chala qolgan."] },
    { h: ["Ичан-Кала", "Ichan qal'a"], t: ["26 га, стены 8–10 м.", "26 ga, devorlar 8–10 m."] }
  ],
  qa: [
    { q: ["Почему Калта-Минор остался недостроенным?", "Kalta minor nega chala qolgan?"], a: ["Мухаммад Амин-хан погиб в войне с Ираном в 1855 г.", "Muhammad Aminxon 1855-yilda Eron bilan urushda halok bo'lgan."] },
    { q: ["Чем хаммам Ануша-хана был необычен?", "Anushaxon hammomi nimasi bilan g'aroyib edi?"], a: ["Подземные комнаты и лечебные процедуры.", "Yer osti xonalari va davolash muolajalari."] }
  ],
  quiz: [
    { q: ["Площадь Ичан-Калы:", "Ichan qal'a maydoni:"], o: [["6 га", "6 ga"], ["26 га", "26 ga"], ["60 га", "60 ga"], ["100 га", "100 ga"]], a: 1 },
    { q: ["Автор «Фирдавс уль-икбол»:", "«Firdavs ul-iqbol» muallifi:"], o: [["Огахи", "Ogahiy"], ["Мунис", "Munis"], ["Абулгази", "Abulg'ozi"], ["Бердах", "Berdaq"]], a: 1 },
    { q: ["Планируемая высота Калта-Минора:", "Kalta minorning rejadagi balandligi:"], o: [["29 м", "29 m"], ["45 м", "45 m"], ["70–80 м", "70–80 m"], ["120 м", "120 m"]], a: 2 }
  ],
  cards: [
    { f: ["Дишан-Кала", "Dishan qal'a"], b: ["Внешний город Хивы", "Xivaning tashqi shahri"] },
    { f: ["Пахса", "Paxsa"], b: ["Глинобитная стена", "Loydan urilgan devor"] }
  ],
  match: [[["Калта-Минор", "Kalta minor"], ["Мухаммад Амин-хан", "Muhammad Aminxon"]], [["Хаммам", "Hammom"], ["Ануша-хан", "Anushaxon"]], [["Медресе 1719–1726", "1719–1726 madrasasi"], ["Шергази-хан", "Sherg'ozixon"]], [["«Шаджара-и тюрк»", "«Shajarai turk»"], ["Абулгази", "Abulg'ozi"]]],
  homework: ["Виртуальная экскурсия по Ичан-Кале.", "Ichan qal'a bo'ylab virtual sayohat."]
},
{
  id: 20, num: "21",
  title: ["Каракалпаки в XVI – первой половине XIX века", "XVI – XIX asr birinchi yarmida qoraqalpoqlar"],
  sub: ["«Чёрные шапки» и государство Эшим-хана", "«Qora qalpoqlar» va Eshimxon davlati"],
  slides: [
    { type: "relic", kind: "doppi", name: ["«Каракалпак» — «чёрная шапка»", "«Qoraqalpoq» — «qora qalpoq»"], what: ["Происхождение названия", "Nomning kelib chiqishi"], facts: [
      ["Предки — массагеты у Арала; народ сложился на основе печенегов к XI в.", "Ajdodlari — Orol bo'yidagi massagetlar; xalq pecheneglar asosida XI asrgacha shakllangan."],
      ["В русских источниках XII в. — «чёрные клобуки»; у Эн-Нувейри — «люди в чёрных шапках».", "XII asr rus manbalarida — «qora klobuklar»; an-Nuvayriyda — «qora qalpoqli odamlar»."],
      ["Первое точное упоминание — грамота Абдулла-хана II 1598 г. мавзолею Зиятдина в Сыгнаке.", "Birinchi aniq tilga olinishi — Abdullaxon II ning 1598-yilgi Sig'noqdagi Ziyovuddin maqbarasiga yorlig'i."]
    ]},
    { type: "timeline", title: ["Путь народа", "Xalq yo'li"], events: [
      { y: ["XIV в.", "XIV asr"], t: ["Под властью Золотой Орды, часть — у Волги в Ногайском улусе", "Oltin O'rda hukmida, bir qismi — Volga bo'yidagi No'g'ay ulusida"] },
      { y: "1557–1558", t: ["Распри ногаев, неурожай и голод — переселение к Сырдарье", "No'g'aylar nizosi, hosilsizlik va ochlik — Sirdaryoga ko'chish"] },
      { y: ["XVII в.", "XVII asr"], t: ["Амударья вернулась в Арал; вместе с узбеками основали государство Арал на севере Хивы", "Amudaryo Orolga qaytdi; o'zbeklar bilan Xiva shimolida Orol davlatini tuzdi"] },
      { y: "1714", t: ["Каракалпаки у Сырдарьи объединились в государство Эшмухаммада (Эшим-хана)", "Sirdaryo bo'yidagi qoraqalpoqlar Eshmuhammad (Eshimxon) davlatiga birlashdi"] },
      { y: "1723", t: ["Нашествие джунгаров — народ разделился на три группы", "Jung'orlar bosqini — xalq uch guruhga bo'lindi"] }
    ]},
    { type: "quote", text: ["«Буквы, которыми писалась история этого народа, — костры… Перо — плуги и ярма… Чернила — слёзы женщин и детей».", "«Bu xalq tarixi yozilgan harflar — gulxanlar… Qalam — omoch va bo'yinturuq… Siyoh — ayollar va bolalar ko'z yoshi»."], by: ["Тулепберген Каипбергенов, «Каракалпак-наме»", "To'lepbergen Qayipbergenov, «Qoraqalpoqnoma»"] }
  ],
  recap: [
    { h: ["XI в.", "XI asr"], t: ["Сложение народа.", "Xalqning shakllanishi."] },
    { h: ["1714", "1714"], t: ["Государство Эшим-хана.", "Eshimxon davlati."] }
  ],
  qa: [
    { q: ["Откуда название «каракалпак»?", "«Qoraqalpoq» nomi qayerdan?"], a: ["От формы и цвета головного убора — чёрной шапки (кипчакский язык).", "Bosh kiyimining shakli va rangidan — qora qalpoq (qipchoq tili)."] },
    { q: ["Что случилось в 1723 г.?", "1723-yilda nima bo'ldi?"], a: ["Нашествие джунгаров разделило народ на три группы.", "Jung'or bosqini xalqni uch guruhga bo'ldi."] }
  ],
  quiz: [
    { q: ["Предки каракалпаков в древности:", "Qadimda qoraqalpoqlarning ajdodlari:"], o: [["Массагеты", "Massagetlar"], ["Греки", "Yunonlar"], ["Хунну", "Xunnlar"], ["Арабы", "Arablar"]], a: 0 },
    { q: ["Лидер каракалпаков в 1714 г.:", "1714-yilda qoraqalpoqlar yo'lboshchisi:"], o: [["Маман-бий", "Mamanbiy"], ["Эшим-хан", "Eshimxon"], ["Ойдустбий", "Oydo'stbiy"], ["Бердах", "Berdaq"]], a: 1 }
  ],
  cards: [
    { f: ["Чёрные клобуки", "Qora klobuklar"], b: ["Каракалпаки в русских летописях XII в.", "XII asr rus yilnomalarida qoraqalpoqlar"] },
    { f: ["Джунгары", "Jung'orlar"], b: ["Западные монголы (1635–1758)", "G'arbiy mo'g'ullar (1635–1758)"] }
  ],
  homework: ["Пересказать путь каракалпаков по ленте времени.", "Vaqt chizig'i bo'yicha qoraqalpoqlar yo'lini aytib berish."]
},
{
  id: 21, num: "22",
  title: ["Отношения каракалпаков с соседями", "Qoraqalpoqlarning qo'shnilar bilan munosabatlari"],
  sub: ["Россия, казахи, Хива, восстание Ойдустбия", "Rossiya, qozoqlar, Xiva, Oydo'stbiy qo'zg'oloni"],
  slides: [
    { type: "points", title: ["Почему к России", "Nega Rossiyaga"], items: [
      { h: ["Торговля", "Savdo"], t: ["Расширить связи с Татарстаном и Башкортостаном.", "Tatariston va Boshqirdiston bilan aloqani kengaytirish."] },
      { h: ["Угроза джунгаров", "Jung'or xavfi"], t: ["Нужна защита.", "Himoya kerak edi."] },
      { h: ["Караваны", "Karvonlar"], t: ["Русские караваны шли через земли каракалпаков, они охраняли пути.", "Rus karvonlari qoraqalpoq yerlari orqali o'tgan, ular yo'llarni qo'riqlagan."] }
    ]},
    { type: "timeline", title: ["Дипломатия и борьба", "Diplomatiya va kurash"], events: [
      { y: "1721", t: ["Посольство Эшмухаммед-хана в Россию", "Eshmuhammadxonning Rossiyaga elchiligi"] },
      { y: "1731", t: ["Тевкелев у казахского Абулхайр-хана; Младший жуз принял подданство", "Tevkelev qozoq Abulxayrxon huzurida; Kichik juz fuqarolikni qabul qildi"] },
      { y: "1743", t: ["Батыр Маман-бий получил в Петербурге грамоту, но её забыли; Абулхайр снова подчинил каракалпаков", "Botir Mamanbiy Peterburgda yorliq oldi, ammo u unutildi; Abulxayr qoraqalpoqlarni yana bo'ysundirdi"] },
      { y: ["1770–1790", "1770–1790"], t: ["При Мухаммаде Амине инаке каракалпаки добровольно переходят под власть Хивы; освоение Янгидарьи", "Muhammad Amin inoq davrida qoraqalpoqlar ixtiyoriy Xiva tobeligiga o'tadi; Yangidaryoning o'zlashtirilishi"] },
      { y: "1827", t: ["Восстание Ойдустбия против роста налогов; разгромлено войсками Аллакули-хана", "Oydo'stbiyning soliqlar oshishiga qarshi qo'zg'oloni; Olloqulixon qo'shini tor-mor qildi"] }
    ]},
    { type: "person", name: ["Ойдустбий", "Oydo'stbiy"], years: ["† 1827", "† 1827"], role: ["Глава биев, вождь восстания", "Biylar boshlig'i, qo'zg'olon rahbari"], look: { hat: "fur", beard: "long", robe: "#3a3a3a", robe2: "#8a6a3a", hair: "#2a2018", beardColor: "#cfc8b8", old: true }, facts: [
      ["Мухаммад Рахим-хан I звал его «бий-бобо» и щедро одаривал.", "Muhammad Rahimxon I uni «biy bobo» deb atab, saxiy sovg'alar bergan."],
      ["Почувствовав унижение, в 1827 г. поднял народ, возмущённый налогами.", "Kamsitilganini his qilib, 1827-yilda soliqlardan norozi xalqni ko'tardi."],
      ["Разбит у Кунграда; окружён и погиб с сыновьями. Бердах воспел его в стихах.", "Qo'ng'irotda yengildi; qurshovda o'g'illari bilan halok bo'ldi. Berdaq uni she'rda kuyladi."]
    ]}
  ],
  recap: [
    { h: ["1743", "1743"], t: ["Маман-бий в Петербурге.", "Mamanbiy Peterburgda."] },
    { h: ["1827", "1827"], t: ["Восстание Ойдустбия.", "Oydo'stbiy qo'zg'oloni."] }
  ],
  qa: [
    { q: ["Почему каракалпаки сблизились с узбеками-кунгратами?", "Qoraqalpoqlar nega o'zbek-qo'ng'irotlar bilan yaqinlashdi?"], a: ["Жили рядом у Арала и вместе сопротивлялись гнёту.", "Orol bo'yida yonma-yon yashab, zulmga birga qarshilik ko'rsatdi."] },
    { q: ["Почему грамота 1743 г. не помогла?", "1743-yilgi yorliq nega yordam bermadi?"], a: ["Из-за дворцовых распрей в России её забыли.", "Rossiya saroyidagi nizolar tufayli unutildi."] }
  ],
  quiz: [
    { q: ["Кто ездил в Петербург в 1743 г.?", "1743-yilda Peterburgga kim borgan?"], o: [["Маман-бий", "Mamanbiy"], ["Ойдустбий", "Oydo'stbiy"], ["Эшим-хан", "Eshimxon"], ["Бердах", "Berdaq"]], a: 0 },
    { q: ["При каком хане подавлено восстание 1827 г.?", "1827-yilgi qo'zg'olon qaysi xon davrida bostirildi?"], o: [["Аллакули-хан", "Olloqulixon"], ["Шергази-хан", "Sherg'ozixon"], ["Ануша-хан", "Anushaxon"], ["Мухаммад Амин-хан", "Muhammad Aminxon"]], a: 0 }
  ],
  cards: [
    { f: ["Янгидарья", "Yangidaryo"], b: ["Ирригация, памятник труду каракалпаков", "Sug'orish tizimi, qoraqalpoq mehnati yodgorligi"] },
    { f: ["Бий-бобо", "Biy bobo"], b: ["Почётное имя Ойдустбия", "Oydo'stbiyning faxriy nomi"] }
  ],
  homework: ["Оценить причины восстания Ойдустбия.", "Oydo'stbiy qo'zg'oloni sabablarini baholash."]
},
{
  id: 22, num: "23",
  title: ["Образ жизни каракалпаков", "Qoraqalpoqlarning turmush tarzi"],
  sub: ["Бии, батыры, кара уй", "Biylar, botirlar, qora uy"],
  slides: [
    { type: "points", title: ["Общество", "Jamiyat"], items: [
      { h: ["Бии и батыры", "Biylar va botirlar"], t: ["Родами правили бии, войсками — батыры; шейхи и ходжи уважаемы.", "Urug'larni biylar, qo'shinni botirlar boshqargan; shayx va xo'jalar hurmatda."] },
      { h: ["Назначение", "Tayinlash"], t: ["Раньше биев избирали, после Хивы главного бия назначал хан.", "Avval biylar saylangan, Xivaga qo'shilgach bosh biyni xon tayinlagan."] },
      { h: ["Налоги", "Soliqlar"], t: ["Сальгут (земля), закят (скот), ушур (духовенству) + рытьё каналов.", "Solg'ut (yer), zakot (chorva), ushr (ruhoniylarga) + kanal qazish."] }
    ]},
    { type: "relic", kind: "otov", name: ["Кара уй", "Qora uy"], what: ["Юрта — «чёрный дом»", "O'tov — «qora uy»"], facts: [
      ["Самое удобное жилище для любого климата.", "Har qanday iqlimga eng qulay uy."],
      ["У зажиточных — дворы из пахсы, окружённые стеной.", "Badavlatlarda — paxsa devor bilan o'ralgan hovlilar."]
    ]},
    { type: "points", title: ["Хозяйство", "Xo'jalik"], items: [
      { h: ["Земледелие", "Dehqonchilik"], t: ["Пшеница, ячмень, просо; каналы на Янгидарье и Кувандарье; оазисы Калликуль, Кегайли, Чимбай, Кунград.", "Bug'doy, arpa, tariq; Yangidaryo va Quvondaryo kanallari; Qalliko'l, Kegayli, Chimboy, Qo'ng'irot vohalari."] },
      { h: ["Скот и рыба", "Chorva va baliq"], t: ["Скот, овцы, кони, верблюды; рыболовство на Арале — особая отрасль.", "Qoramol, qo'y, ot, tuya; Orolda baliqchilik — alohida soha."] },
      { h: ["Ремёсла", "Hunarlar"], t: ["Плотники, кузнецы, седельники (седло из 8 частей на форме «оторка»), ткачихи на станке «оурмак».", "Duradgor, temirchi, egarchi (8 qismli egar «o'torka» qolipida), «o'rmak» dastgohida to'quvchi ayollar."] }
    ]}
  ],
  recap: [
    { h: ["Кара уй", "Qora uy"], t: ["Юрта каракалпаков.", "Qoraqalpoq o'tovi."] },
    { h: ["Сальгут", "Solg'ut"], t: ["Земельный налог.", "Yer solig'i."] }
  ],
  qa: [
    { q: ["Чем занимались каракалпаки?", "Qoraqalpoqlar nima bilan shug'ullangan?"], a: ["Земледелием, скотоводством, рыболовством и ремёслами.", "Dehqonchilik, chorvachilik, baliqchilik va hunarmandchilik bilan."] },
    { q: ["Как изменилось избрание биев?", "Biylarni saylash qanday o'zgardi?"], a: ["Главного бия стал назначать хивинский хан.", "Bosh biyni Xiva xoni tayinlay boshladi."] }
  ],
  quiz: [
    { q: ["Налог со скотоводов:", "Chorvadorlar solig'i:"], o: [["Сальгут", "Solg'ut"], ["Закят", "Zakot"], ["Ушур", "Ushr"], ["Харадж", "Xiroj"]], a: 1 },
    { q: ["Станок для ковров:", "Gilam to'qish dastgohi:"], o: [["Оторка", "O'torka"], ["Оурмак", "O'rmak"], ["Чигирь", "Chig'ir"], ["Кобыз", "Qobiz"]], a: 1 }
  ],
  cards: [
    { f: ["Батыр", "Botir"], b: ["Военный предводитель", "Harbiy boshliq"] },
    { f: ["Оторка", "O'torka"], b: ["Форма для сборки седла", "Egar yig'ish qolipi"] }
  ],
  homework: ["Описать один день в каракалпакском ауле.", "Qoraqalpoq ovulidagi bir kunni tasvirlash."]
},
{
  id: 23, num: "24",
  title: ["Культурная жизнь каракалпаков", "Qoraqalpoqlarning madaniy hayoti"],
  sub: ["Жировы, эпосы, Ажинияз и Бердах", "Jiravlar, dostonlar, Ajiniyoz va Berdaq"],
  slides: [
    { type: "points", title: ["Фольклор", "Folklor"], items: [
      { h: ["Сказители", "Hikoyachilar"], t: ["Жировы, бахши, кыссахоны — разные эпосы, стили и инструменты.", "Jirovlar, baxshilar, qissaxonlar — turli dostonlar, uslub va cholg'ular."] },
      { h: ["Эпосы", "Dostonlar"], t: ["«Кырк кыз», «Алпамыс», «Кублан», «Мастпошшо», «Едигей» (о Темуре и Тохтамыше).", "«Qirq qiz», «Alpomish», «Qoblan», «Mastposhsho», «Edigey» (Temur va To'xtamish haqida)."] },
      { h: ["Умирбек-лакки", "O'mirbek laqqi"], t: ["Как узбекский Афанди: высмеивал нечестных чиновников и лицемеров.", "O'zbek Afandisidek: insofsiz amaldor va riyokorlarni kulgi qilgan."] },
      { h: ["Искусство", "San'at"], t: ["Узоры-волны (жизнь у воды); резьба кадама; инструменты кобыз, дутар, гиджак, сурнай, ногара.", "To'lqin naqshlar (suv bo'yidagi hayot); qadama o'ymakorligi; qobiz, dutor, g'ijjak, surnay, nog'ora."] }
    ]},
    { type: "person", name: ["Бердах (Бердымурад Каргабай улы)", "Berdaq (Berdimurod Qarg'aboy o'g'li)"], years: "1827–1900", role: ["Основоположник каракалпакской литературы", "Qoraqalpoq adabiyoti asoschisi"], look: { hat: "fur", beard: "long", robe: "#3a4a5a", robe2: "#a08050", hair: "#2a2018", beardColor: "#d8d2c4", old: true }, facts: [
      ["Учился в ауле и медресе; знал Навои, Физули, Махтумкули, Кунходжу.", "Ovul maktabi va madrasada o'qigan; Navoiy, Fuzuliy, Maxtumquli, Kunxojani bilgan."],
      ["С 18–19 лет пел стихи под домбру; к 25 годам прославился.", "18–19 yoshidan do'mbira chalib she'r aytgan; 25 yoshida mashhur bo'lgan."],
      ["«Не бывало», «Моя жизнь», «Сыну»; исторические — «Поколения», «Ойдустбий», «Эрназарбий».", "«Bo'lmadi», «Mening umrim», «O'g'limga»; tarixiy — «Shajara», «Oydo'stbiy», «Ernazarbiy»."]
    ]},
    { type: "points", title: ["Поэты", "Shoirlar"], items: [
      { h: ["Жиен Жиров", "Jiyen jirov"], t: ["1730–1784, бахши и сатирик.", "1730–1784, baxshi va satirik."] },
      { h: ["Кунходжа", "Kunxoja"], t: ["1799–1880: «Жнецы», «Чабаны», «С народом».", "1799–1880: «O'roqchilar», «Cho'ponlar», «Xalq bilan»."] },
      { h: ["Ажинияз (Зевар)", "Ajiniyoz (Zevar)"], t: ["1824–1878; учился в медресе Шергази-хана; «Бозатау», «Айтыс с Менгеш»; 200-летие — 2024 г.", "1824–1878; Sherg'ozixon madrasasida o'qigan; «Bo'zatov», «Mengesh qiz bilan aytishuv»; 200 yilligi — 2024."] }
    ]}
  ],
  recap: [
    { h: ["Бердах", "Berdaq"], t: ["Основоположник литературы.", "Adabiyot asoschisi."] },
    { h: ["Ажинияз", "Ajiniyoz"], t: ["«Бозатау».", "«Bo'zatov»."] }
  ],
  qa: [
    { q: ["Кто такие жировы?", "Jirovlar kimlar?"], a: ["Сказители-исполнители героических эпосов.", "Qahramonlik dostonlarini ijro etuvchilar."] },
    { q: ["О чём эпос «Едигей»?", "«Edigey» dostoni nima haqida?"], a: ["О событиях эпохи Амира Темура и Тохтамыша.", "Amir Temur va To'xtamish davri voqealari haqida."] }
  ],
  quiz: [
    { q: ["Псевдоним Ажинияза:", "Ajiniyozning taxallusi:"], o: [["Бердах", "Berdaq"], ["Зевар", "Zevar"], ["Огахи", "Ogahiy"], ["Мунис", "Munis"]], a: 1 },
    { q: ["Струнно-смычковый инструмент тюрков:", "Turkiylarning kamonli torli cholg'usi:"], o: [["Сурнай", "Surnay"], ["Ногара", "Nog'ora"], ["Кобыз", "Qobiz"], ["Дойра", "Doira"]], a: 2 }
  ],
  cards: [
    { f: ["Кыссахон", "Qissaxon"], b: ["Читал эпосы по рукописи или наизусть", "Dostonlarni qo'lyozmadan yoki yoddan o'qigan"] },
    { f: ["«Кырк кыз»", "«Qirq qiz»"], b: ["Эпос о сорока девушках-воинах", "Qirq qiz-jangchi haqidagi doston"] }
  ],
  homework: ["Выучить отрывок из стихотворения Бердаха.", "Berdaq she'ridan parcha yodlash."]
},
{
  id: 24, num: "25",
  title: ["Национальная одежда каракалпаков", "Qoraqalpoqlarning milliy kiyimi"],
  sub: ["Одежда — украшение человека", "Kiyim — inson ziynati"],
  slides: [
    { type: "relic", kind: "dastgoh", name: ["Ткани", "Matolar"], what: ["Алаша, шатраш, верблюжья шерсть", "Olacha, shatrash, tuya juni"], facts: [
      ["Полосатая алаша — для верхней одежды, клетчатый шатраш — для женских платьев.", "Yo'l-yo'l olacha — ustki kiyim uchun, katakli shatrash — ayollar ko'ylagi uchun."],
      ["Из тонкой верблюжьей шерсти делали сукно.", "Ingichka tuya junidan movut qilingan."]
    ]},
    { type: "points", title: ["Мужская одежда", "Erkaklar kiyimi"], items: [
      { h: ["Комплект", "To'plam"], t: ["Рубаха, шаровары, длинный дамбал; шаровары заправляли в сапоги.", "Ko'ylak, ishton, uzun dambal; ishtonni etikka tiqishgan."] },
      { h: ["Обувь", "Poyabzal"], t: ["Мягкие махси, галоши, сапоги, зимой — шерстяные носки.", "Yumshoq mahsi, kalish, etik, qishda — jun paypoq."] },
      { h: ["Возраст", "Yosh"], t: ["У пожилых — шире и длиннее.", "Keksalarniki — kengroq va uzunroq."] }
    ]},
    { type: "relic", kind: "doppi", name: ["Женская одежда", "Ayollar kiyimi"], what: ["Жегде, женгсе, хайкель", "Jegde, jengse, haykel"], facts: [
      ["Платье, штаны, жилет, чапан без рукавов; тюбетейка и платок.", "Ko'ylak, ishton, nimcha, yengsiz chopon; do'ppi va ro'mol."],
      ["Ак жегде — верхняя накидка; женгсе — красный узорчатый нарукавник.", "Oq jegde — ustki yopinchiq; jengse — qizil naqshli yengcha."],
      ["Сары койлек — жёлтое платье; серей гевиш — женская обувь; хайкель — украшение.", "Sariq ko'ylak; serey kevish — ayollar poyabzali; haykel — taqinchoq."]
    ]}
  ],
  recap: [
    { h: ["Жегде", "Jegde"], t: ["Женская накидка.", "Ayollar yopinchig'i."] },
    { h: ["Махси", "Mahsi"], t: ["Мягкие сапоги.", "Yumshoq etik."] }
  ],
  qa: [
    { q: ["Чем мужская одежда каракалпаков похожа на хорезмскую?", "Qoraqalpoq erkaklar kiyimi Xorazmnikiga qanday o'xshaydi?"], a: ["Рубаха, шаровары, дамбал — одинаковый крой.", "Ko'ylak, ishton, dambal — bir xil bichim."] },
    { q: ["Что такое женгсе?", "Jengse nima?"], a: ["Красный узорчатый нарукавник.", "Qizil naqshli yengcha."] }
  ],
  quiz: [
    { q: ["Клетчатая ткань для платьев:", "Ko'ylak uchun katakli mato:"], o: [["Алаша", "Olacha"], ["Шатраш", "Shatrash"], ["Бязь", "Bo'z"], ["Атлас", "Atlas"]], a: 1 },
    { q: ["Детская верхняя одежда:", "Bolalar ustki kiyimi:"], o: [["Бала шапан", "Bala shapan"], ["Жегде", "Jegde"], ["Дамбал", "Dambal"], ["Махси", "Mahsi"]], a: 0 }
  ],
  cards: [
    { f: ["Турме", "Turme"], b: ["Полосы ткани для головы", "Boshga o'raladigan mato"] },
    { f: ["Хайкель", "Haykel"], b: ["Женское украшение", "Ayollar taqinchog'i"] }
  ],
  homework: ["Презентация «Дни каракалпакской культуры».", "«Qoraqalpoq madaniyati kunlari» taqdimoti."]
}
);
