// 6-sinf. Qadimgi dunyo tarixi — V bo'lim: Qadimgi Rim (§43–50)
COURSES["6-qad"].topics.push(
{
  id: 37, num: "43",
  title: ["Древняя Италия и её жители", "Qadimgi Italiya va uning aholisi"],
  sub: ["Этруски, Ромул и Рем, начало республики", "Etrusklar, Romul va Rem, respublika boshlanishi"],
  slides: [
    { type: "points", title: ["«Страна телят»", "«Buzoqlar mamlakati»"], items: [
      { h: ["Природа", "Tabiat"], t: ["Апеннинский полуостров: тёплый климат, без засух и морозов; самая крупная река — По.", "Apennin yarim oroli: iliq iqlim, qurg'oqchilik va sovuqsiz; eng katta daryo — Po."] },
      { h: ["Название", "Nomi"], t: ["Греки-колонисты нашли тут прекрасные пастбища — «Италия» значит «страна телят».", "Yunon ko'chmanchilari bu yerda ajoyib yaylovlar topgan — «Italiya» «buzoqlar mamlakati» degani."] },
      { h: ["Италики и этруски", "Italiklar va etrusklar"], t: ["Все племена — италики; на северо-западе — этруски, в VIII в. до н. э. создали союз 12 городов.", "Barcha qabilalar — italiklar; shimoli-g'arbda — etrusklar, mil. avv. VIII asrda 12 shahar ittifoqini tuzgan."] },
      { h: ["Карфаген", "Karfagen"], t: ["Финикийская колония в Африке вместе с этрусками воевала с греками, но греки победили на суше и на море.", "Afrikadagi Finikiya koloniyasi etrusklar bilan birga yunonlarga qarshi urushgan, ammo yunonlar quruqlikda ham, dengizda ham g'alaba qilgan."] }
    ]},
    { type: "relic", kind: "muhr", name: ["Капитолийская волчица", "Kapitoliy bo'risi"], what: ["Эмблема Рима", "Rim timsoli"], facts: [
      ["Близнецов Ромула и Рема бросили в корзине в Тибр; волчица вскормила их, потом их нашёл пастух.", "Egizaklar Romul va Remni savatda Tibrga tashlashgan; ularni bo'ri emizgan, so'ng cho'pon topib olgan."],
      ["По легенде, Рим основан в 753 г. до н. э. на семи холмах у Тибра.", "Rivoyatga ko'ra, Rim mil. avv. 753-yilda Tibr bo'yidagi yetti tepalikda qurilgan."],
      ["На Капитолийском холме построили крепость.", "Kapitoliy tepaligida qal'a qurilgan."]
    ]},
    { type: "timeline", title: ["От царей к республике", "Shohlardan respublikaga"], events: [
      { y: ["753 г. до н. э.", "mil. avv. 753-yil"], t: ["Основание Рима", "Rimga asos solinishi"] },
      { y: ["До 509 г. до н. э.", "mil. avv. 509-yilgacha"], t: ["Римляне избирали правителей — военачальников, судей и жрецов", "Rimliklar sarkarda, hakam va kohin bo'lgan hukmdorlarni saylagan"] },
      { y: ["509 г. до н. э.", "mil. avv. 509-yil"], t: ["Тарквиний Гордый захватил власть — его изгнали; начало Римской республики", "Mag'rur Tarkviniy hokimiyatni egalladi — uni quvishdi; Rim respublikasi boshlandi"] }
    ]}
  ],
  recap: [
    { h: ["753 г. до н. э.", "mil. avv. 753-yil"], t: ["Основание Рима.", "Rimning asos solinishi."] },
    { h: ["509 г. до н. э.", "mil. avv. 509-yil"], t: ["Начало республики.", "Respublika boshlanishi."] }
  ],
  qa: [
    { q: ["Почему символ Рима — волчица?", "Nega Rim timsoli — bo'ri?"], a: ["По легенде, она вскормила основателей — Ромула и Рема.", "Rivoyatga ko'ra, u asoschilar — Romul va Remni emizgan."] },
    { q: ["Почему римляне изгнали Тарквиния?", "Rimliklar Tarkviniyni nega quvgan?"], a: ["Он захватил власть, убив избранного правителя.", "U saylangan hukmdorni o'ldirib, hokimiyatni egallagan."] }
  ],
  quiz: [
    { q: ["На скольких холмах возник Рим?", "Rim nechta tepalikda paydo bo'lgan?"], o: ["3", "5", "7", "12"], a: 2 },
    { q: ["Река Рима:", "Rim daryosi:"], o: [["По", "Po"], ["Тибр", "Tibr"], ["Нил", "Nil"], ["Дунай", "Dunay"]], a: 1 },
    { q: ["Союз 12 городов создали:", "12 shahar ittifoqini kim tuzgan?"], o: [["Этруски", "Etrusklar"], ["Греки", "Yunonlar"], ["Карфагеняне", "Karfagenliklar"], ["Галлы", "Gallar"]], a: 0 }
  ],
  cards: [
    { f: ["Италики", "Italiklar"], b: ["Племена Апеннинского полуострова", "Apennin yarim oroli qabilalari"] },
    { f: ["Капитолий", "Kapitoliy"], b: ["Холм с крепостью в Риме", "Rimdagi qal'ali tepalik"] }
  ],
  homework: ["Пересказать легенду о Ромуле и Реме.", "Romul va Rem rivoyatini aytib berish."]
},
{
  id: 38, num: "44",
  title: ["Римская республика", "Rim respublikasi"],
  sub: ["Консулы, Сенат, трибуны, законы 12 таблиц", "Konsullar, Senat, tribunlar, 12 jadval qonunlari"],
  slides: [
    { type: "pyramid", title: ["Общество Рима", "Rim jamiyati"], items: [
      { h: ["Патриции", "Patritsiylar"], t: ["Коренные жители Рима, вся власть", "Rimning tub aholisi, butun hokimiyat"] },
      { h: ["Плебеи", "Plebeylar"], t: ["Переселенцы из других областей", "Boshqa viloyatlardan ko'chib kelganlar"] },
      { h: ["Вольноотпущенники", "Ozod qilinganlar"], t: ["Бывшие рабы", "Sobiq qullar"] },
      { h: ["Рабы", "Qullar"], t: ["Без прав", "Huquqsiz"] }
    ]},
    { type: "points", title: ["«Республика» — «общее дело»", "«Respublika» — «umumiy ish»"], items: [
      { h: ["2 консула", "2 konsul"], t: ["Избирались на год, советовались друг с другом (отсюда «консультироваться»); судили, командовали войском, отчитывались перед собранием.", "Bir yilga saylanib, bir-biri bilan maslahatlashgan («konsultatsiya» shundan); sud qilgan, qo'shinni boshqargan, majlis oldida hisobot bergan."] },
      { h: ["Сенат", "Senat"], t: ["«Совет старейшин» из 300 человек; ни один закон без его обсуждения.", "300 kishilik «oqsoqollar kengashi»; uning muhokamasisiz birorta qonun qabul qilinmagan."] },
      { h: ["Диктатор", "Diktator"], t: ["При войне или восстании — неограниченная власть, но не дольше полугода.", "Urush yoki qo'zg'olonda — cheksiz hokimiyat, ammo yarim yildan ortiq emas."] },
      { h: ["Народный трибун", "Xalq tribuni"], t: ["Защищал бедноту; мог сказать «вето» — «запрещаю», и закон не принимался.", "Kambag'allarni himoya qilgan; «veto» — «taqiqlayman» desa, qonun qabul qilinmagan."] }
    ]},
    { type: "relic", kind: "qilich", name: ["Фасции ликторов", "Liktorlar fassiyasi"], what: ["Связка прутьев с топором", "Bolta qistirilgan novdalar bog'lami"], facts: [
      ["Консула сопровождали 12 ликторов — знак, что он может наказывать преступников.", "Konsulni 12 liktor kuzatgan — u jinoyatchilarni jazolay olishi belgisi."],
      ["Кандидат надевал белый плащ «кандида» — совесть чиста, как плащ. Отсюда слово «кандидат».", "Nomzod oq «kandida» plashini kiygan — vijdoni plashdek toza. «Kandidat» so'zi shundan."]
    ]},
    { type: "relic", kind: "yorliq", name: ["Законы 12 таблиц", "12 jadval qonunlari"], what: ["12 медных досок на форуме", "Forumdagi 12 mis taxta"], facts: [
      ["Раньше законы были устными, судьи-патриции судили несправедливо.", "Ilgari qonunlar og'zaki bo'lib, patritsiy hakamlar adolatsiz hukm chiqargan."],
      ["Войско плебеев ушло на Священную гору и пригрозило основать свой город — патриции уступили.", "Plebeylar qo'shini Muqaddas tog'ga chiqib, o'z shahrini qurishga tahdid qildi — patritsiylar yon berdi."],
      ["Законы записали на 12 медных досках для всех; частная собственность стала неприкосновенной.", "Qonunlar hamma uchun 12 mis taxtaga yozildi; xususiy mulk daxlsiz bo'ldi."],
      ["В III в. до н. э. все граждане стали равны перед законом.", "Mil. avv. III asrda barcha fuqarolar qonun oldida teng bo'ldi."]
    ]}
  ],
  recap: [
    { h: ["Вето", "Veto"], t: ["«Запрещаю» трибуна.", "Tribunning «taqiqlayman»i."] },
    { h: ["Сенат", "Senat"], t: ["300 человек.", "300 kishi."] }
  ],
  qa: [
    { q: ["Откуда слово «кандидат»?", "«Kandidat» so'zi qayerdan kelgan?"], a: ["От белого плаща «кандида».", "Oq «kandida» plashidan."] },
    { q: ["Почему консулов было двое?", "Nega konsullar ikkita bo'lgan?"], a: ["Чтобы власть не сосредоточилась в одних руках.", "Hokimiyat bir qo'lda to'planmasligi uchun."] },
    { q: ["Как плебеи добились законов 12 таблиц?", "Plebeylar 12 jadval qonunlariga qanday erishgan?"], a: ["Ушли на Священную гору и пригрозили основать свой город.", "Muqaddas tog'ga ketib, o'z shahrini qurishga tahdid qilgan."] }
  ],
  quiz: [
    { q: ["Сколько ликторов у консула?", "Konsulning nechta liktori bo'lgan?"], o: ["2", "6", "12", "300"], a: 2 },
    { q: ["Срок диктатора:", "Diktator muddati:"], o: [["1 месяц", "1 oy"], ["Полгода", "Yarim yil"], ["5 лет", "5 yil"], ["Пожизненно", "Umrbod"]], a: 1 },
    { q: ["Кто мог наложить «вето»?", "Kim «veto» qo'ya olgan?"], o: [["Консул", "Konsul"], ["Сенатор", "Senator"], ["Народный трибун", "Xalq tribuni"], ["Ликтор", "Liktor"]], a: 2 }
  ],
  cards: [
    { f: ["Патриции", "Patritsiylar"], b: ["Коренная знать Рима", "Rimning tub zodagonlari"] },
    { f: ["Плебеи", "Plebeylar"], b: ["Переселенцы, простой народ", "Ko'chib kelganlar, oddiy xalq"] },
    { f: ["Консул", "Konsul"], b: ["Один из двух ежегодных правителей", "Har yili saylanadigan ikki hukmdordan biri"] }
  ],
  match: [[["Консул", "Konsul"], ["Правит год", "Bir yil boshqaradi"]], [["Сенат", "Senat"], ["Совет старейшин", "Oqsoqollar kengashi"]], [["Трибун", "Tribun"], ["Вето", "Veto"]], [["Ликтор", "Liktor"], ["Стража консула", "Konsul soqchisi"]]],
  homework: ["Почему Рим назвали республикой? Ответить письменно.", "Nega Rim respublika deb atalgan? Yozma javob berish."]
},
{
  id: 39, num: "45",
  title: ["Жизнь населения Римской республики", "Rim respublikasi aholisining hayoti"],
  sub: ["Города, одежда и боги", "Shaharlar, kiyim va xudolar"],
  slides: [
    { type: "points", title: ["Римский город", "Rim shahri"], items: [
      { h: ["По плану", "Reja asosida"], t: ["Храмы, бани, лавки, аптеки; дома в 2–3 этажа.", "Ibodatxonalar, hammomlar, do'konlar, dorixonalar; 2–3 qavatli uylar."] },
      { h: ["Дом богача", "Boy uyi"], t: ["Тёплые полы, вода по трубам, мозаика из стекла и камня, фрески по сырой штукатурке.", "Isitiladigan pollar, quvurlarda suv, shisha va toshdan mozaika, ho'l suvoqqa freskalar."] },
      { h: ["Тога", "Toga"], t: ["Мальчики до 14 лет — тога с пурпурной полосой, потом — белая, как у сенаторов.", "14 yoshgacha o'g'il bolalar — binafsha yo'lli toga, keyin — senatorlarnikidek oq toga."] }
    ]},
    { type: "pyramid", title: ["Боги римлян", "Rimliklar xudolari"], items: [
      { h: ["Юпитер", "Yupiter"], t: ["Владыка неба, грома и молний", "Osmon, momaqaldiroq va chaqmoq hukmdori"] },
      { h: ["Марс · Нептун", "Mars · Neptun"], t: ["Война · море", "Urush · dengiz"] },
      { h: ["Меркурий · Вулкан", "Merkuriy · Vulqon"], t: ["Торговля · огонь и кузнецы", "Savdo · olov va temirchilar"] },
      { h: ["Диана · Веста", "Diana · Vesta"], t: ["Охота · домашний очаг", "Ov · uy o'chog'i"] }
    ]},
    { type: "relic", kind: "olov", name: ["Огонь Весты", "Vesta olovi"], what: ["Священный огонь Рима", "Rimning muqaddas olovi"], facts: [
      ["В храме Весты огонь горел постоянно.", "Vesta ibodatxonasida olov doimo yonib turgan."],
      ["Понтифики (5–15 жрецов во главе с Великим понтификом) составляли календари праздников и правила обрядов.", "Pontifiklar (Buyuk pontifik boshchiligida 5–15 kohin) bayram taqvimlari va marosim qoidalarini tuzgan."],
      ["Авгуры гадали по полёту птиц, грому и молнии; при плохих приметах дело откладывали.", "Avgurlar qushlar uchishi, momaqaldiroq va chaqmoqqa qarab fol ochgan; yomon belgida ish qoldirilgan."]
    ]}
  ],
  recap: [
    { h: ["Юпитер", "Yupiter"], t: ["Верховный бог.", "Oliy xudo."] },
    { h: ["Авгуры", "Avgurlar"], t: ["Гадатели по птицам.", "Qushlarga qarab fol ochuvchilar."] }
  ],
  qa: [
    { q: ["Чем похожи и чем отличаются боги римлян и греков?", "Rim va yunon xudolari nimasi bilan o'xshash va farqli?"], a: ["Похожи по ролям (Юпитер — Зевс, Нептун — Посейдон), но имена другие.", "Vazifasi o'xshash (Yupiter — Zevs, Neptun — Poseydon), ammo nomlari boshqa."] },
    { q: ["Что такое фреска?", "Freska nima?"], a: ["Рисунок по сырой штукатурке.", "Ho'l suvoqqa chizilgan rasm."] }
  ],
  quiz: [
    { q: ["Богиня домашнего очага:", "Uy o'chog'i ma'budasi:"], o: [["Диана", "Diana"], ["Веста", "Vesta"], ["Венера", "Venera"], ["Минерва", "Minerva"]], a: 1 },
    { q: ["С какого возраста белая тога?", "Necha yoshdan oq toga kiyilgan?"], o: ["7", "14", "20", "30"], a: 1 },
    { q: ["Бог войны:", "Urush xudosi:"], o: [["Марс", "Mars"], ["Меркурий", "Merkuriy"], ["Вулкан", "Vulqon"], ["Нептун", "Neptun"]], a: 0 }
  ],
  cards: [
    { f: ["Мозаика", "Mozaika"], b: ["Картина из кусочков стекла и камня", "Shisha va tosh bo'laklaridan rasm"] },
    { f: ["Понтифик", "Pontifik"], b: ["Римский жрец, следил за обрядами", "Marosimlarni kuzatgan Rim kohini"] }
  ],
  match: [[["Юпитер", "Yupiter"], ["Гром", "Momaqaldiroq"]], [["Нептун", "Neptun"], ["Море", "Dengiz"]], [["Меркурий", "Merkuriy"], ["Торговля", "Savdo"]], [["Диана", "Diana"], ["Охота", "Ov"]]],
  homework: ["Сравнить богов Рима и Греции в таблице.", "Rim va Yunon xudolarini jadvalda solishtirish."]
},
{
  id: 40, num: "46",
  title: ["Рабы и гладиаторы", "Qullar va gladiatorlar"],
  sub: ["Колизей и восстание Спартака", "Kolizey va Spartak qo'zg'oloni"],
  slides: [
    { type: "points", title: ["Рабство в Риме", "Rimda qullik"], items: [
      { h: ["Раб — вещь", "Qul — buyum"], t: ["Таких масс рабов не было ни в Египте, ни в Греции; войны давали всё новых.", "Bunchalik ko'p qul na Misrda, na Yunonistonda bo'lgan; urushlar yangilarini keltirgan."] },
      { h: ["Невыгодный труд", "Foydasiz mehnat"], t: ["Рабам ничего не доставалось — они не берегли скот и орудия.", "Qullarga hech narsa tegmagan — ular chorva va asboblarni asramagan."] },
      { h: ["Колоны", "Kolonlar"], t: ["Хозяева стали сдавать землю мелким арендаторам и «рабам с хижинами».", "Xo'jayinlar yerni mayda ijarachilar va «kulbali qullar»ga bera boshlagan."] }
    ]},
    { type: "relic", kind: "qalqon", name: ["Гладиатор", "Gladiator"], what: ["Бои в амфитеатре", "Amfiteatrdagi janglar"], facts: [
      ["Рабы и преступники учились в школах-тюрьмах и бились ради развлечения зрителей.", "Qullar va jinoyatchilar maktab-qamoqxonalarda o'qib, tomoshabinlar ko'ngilxushligi uchun jang qilgan."],
      ["У одного — щит и меч, у другого — сеть и трезубец; бились и со львами, пантерами, быками.", "Birida — qalqon va qilich, ikkinchisida — to'r va uch tishli nayza; sherlar, qoplonlar, buqalar bilan ham olishgan."],
      ["Палец вверх — жить, вниз — смерть. Победителя не освобождали.", "Barmoq yuqoriga — yashaydi, pastga — o'lim. G'olib ozod qilinmagan."],
      ["Колизей вмещал 50 тысяч зрителей.", "Kolizey 50 ming tomoshabinni sig'dirgan."]
    ]},
    { type: "person", name: ["Спартак", "Spartak"], years: ["† 71 г. до н. э.", "† mil. avv. 71-yil"], role: ["Раб из Фракии, вождь восстания", "Frakiyalik qul, qo'zg'olon rahbari"], look: { hat: "helmet", beard: "short", robe: "#7a3b2a", robe2: "#b08d57", hair: "#3a2a1a", beardColor: "#3a2a1a" }, facts: [
      ["Продан в гладиаторскую школу Капуи за отказ служить в римском войске.", "Rim qo'shinida xizmat qilishdan bosh tortgani uchun Kapuyadagi gladiatorlar maktabiga sotilgan."],
      ["74 г. до н. э.: с ~200 товарищами прорвался и укрылся на вершине Везувия.", "Mil. avv. 74-yil: ~200 safdoshi bilan yorib chiqib, Vezuviy cho'qqisiga yashirindi."],
      ["Сплели лестницу из виноградных лоз, спустились незаметно и ударили в тыл 3-тысячному отряду.", "Tok novdalaridan narvon to'qib, sezdirmay tushdilar va 3 minglik otryadning ortidan zarba berdilar."],
      ["Весной 71 г. до н. э. Марк Красс разбил восставших; Спартак погиб в бою.", "Mil. avv. 71-yil bahorida Mark Krass qo'zg'olonchilarni yengdi; Spartak jangda halok bo'ldi."]
    ]}
  ],
  recap: [
    { h: ["74–71 гг. до н. э.", "mil. avv. 74–71-yillar"], t: ["Восстание Спартака.", "Spartak qo'zg'oloni."] },
    { h: ["Колизей", "Kolizey"], t: ["50 тыс. зрителей.", "50 ming tomoshabin."] }
  ],
  qa: [
    { q: ["Почему труд рабов был невыгоден?", "Qul mehnati nega foydasiz bo'lgan?"], a: ["Рабы не были заинтересованы в результате.", "Qullar natijadan manfaatdor emas edi."] },
    { q: ["Как Спартак вырвался с Везувия?", "Spartak Vezuviydan qanday chiqib ketgan?"], a: ["По лестнице из виноградных лоз, ударив римлянам в тыл.", "Tok novdasidan narvon bilan tushib, rimliklarga ortdan zarba bergan."] },
    { q: ["Почему восставшие не смогли победить?", "Qo'zg'olonchilar nega yenga olmadi?"], a: ["Против них бросили огромную опытную армию Красса.", "Ularga qarshi Krassning katta tajribali qo'shini tashlandi."] }
  ],
  quiz: [
    { q: ["Откуда был Спартак?", "Spartak qayerlik bo'lgan?"], o: [["Галлия", "Galliya"], ["Фракия", "Frakiya"], ["Египет", "Misr"], ["Сирия", "Suriya"]], a: 1 },
    { q: ["Кто подавил восстание?", "Qo'zg'olonni kim bostirgan?"], o: [["Цезарь", "Sezar"], ["Помпей", "Pompey"], ["Марк Красс", "Mark Krass"], ["Брут", "Brut"]], a: 2 },
    { q: ["Знак «жить» у зрителей:", "Tomoshabinlarning «yashasin» belgisi:"], o: [["Палец вверх", "Barmoq yuqoriga"], ["Палец вниз", "Barmoq pastga"], ["Хлопок", "Qarsak"], ["Свист", "Hushtak"]], a: 0 }
  ],
  cards: [
    { f: ["Амфитеатр", "Amfiteatr"], b: ["Арена без крыши с местами вокруг", "Atrofi o'rindiqli tomsiz arena"] },
    { f: ["Колоны", "Kolonlar"], b: ["Мелкие арендаторы земли", "Mayda yer ijarachilari"] }
  ],
  homework: ["Рассказать о восстании Спартака по плану.", "Spartak qo'zg'oloni haqida reja asosida so'zlab berish."]
},
{
  id: 41, num: "47",
  title: ["Падение Римской республики", "Rim respublikasining qulashi"],
  sub: ["Цезарь, Октавиан Август, Траян", "Sezar, Oktavian Avgust, Trayan"],
  slides: [
    { type: "person", name: ["Юлий Цезарь", "Yuliy Sezar"], years: ["† 44 г. до н. э.", "† mil. avv. 44-yil"], role: ["Полководец, диктатор Рима", "Sarkarda, Rim diktatori"], look: { hat: "none", beard: "none", robe: "#f1ece0", robe2: "#7a1f2b", hair: "#3b2f25" }, facts: [
      ["После Спартака за власть боролись Красс и Помпей; Красс погиб на войне.", "Spartakdan keyin hokimiyat uchun Krass va Pompey kurashdi; Krass urushda halok bo'ldi."],
      ["49 г. до н. э.: после Галлии перешёл Рубикон — «Жребий брошен!»", "Mil. avv. 49-yil: Galliyadan so'ng Rubikonni kechib o'tdi — «Qur'a tashlandi!»"],
      ["Стал диктатором и «императором» — его воля стала законом.", "Diktator va «imperator» bo'ldi — uning irodasi qonunga aylandi."],
      ["44 г. до н. э.: заговорщики во главе с другом Брутом закололи его кинжалами в Сенате.", "Mil. avv. 44-yil: do'sti Brut boshchiligidagi fitnachilar uni Senatda xanjarlar bilan o'ldirdi."]
    ]},
    { type: "map", title: ["Гражданская война", "Fuqarolar urushi"], steps: [
      { view: [-5, 25, 40, 50], year: ["После 44 г. до н. э.", "mil. avv. 44-yildan keyin"], text: ["Октавиан (племянник Цезаря) и Марк Антоний разбили армию Брута на севере Греции; Октавиан получил Запад, Антоний — Восток.", "Oktavian (Sezarning jiyani) va Mark Antoniy Shimoliy Yunonistonda Brut qo'shinini yengdi; Oktavianga G'arb, Antoniyga Sharq tegdi."], marks: [{ c: "rim", t: ["Октавиан", "Oktavian"] }, { c: "iskandariya", t: ["Антоний и Клеопатра", "Antoniy va Kleopatra"] }] },
      { view: [-5, 25, 40, 50], year: ["Морская битва", "Dengiz jangi"], text: ["У берегов Греции флот Октавиана разбил флот Антония; Антоний и Клеопатра бежали в Александрию.", "Yunoniston qirg'og'ida Oktavian floti Antoniy flotini yengdi; Antoniy va Kleopatra Iskandariyaga qochdi."], routes: [["rim", "iskandariya"]] },
      { view: [-5, 25, 40, 50], year: ["29 г. до н. э.", "mil. avv. 29-yil"], text: ["Египет — римская провинция. Октавиан получил звание императора и титул Август — «возвеличенный богами».", "Misr — Rim viloyati. Oktavian imperator unvoni va Avgust — «xudolar ulug'lagan» degan nomni oldi."] }
    ]},
    { type: "relic", kind: "ustun", name: ["Колонна Траяна", "Trayan ustuni"], what: ["40 метров рельефов", "40 metrlik relyeflar"], facts: [
      ["После Августа при Калигуле и Нероне — кризис; во II в. н. э. — «золотой век» империи.", "Avgustdan keyin Kaligula va Neron davrida — inqiroz; milodiy II asrda — imperiyaning «oltin asri»."],
      ["98 г. н. э. император Траян: война с даками на Дунае, победы над Парфией, Сирия и Месопотамия — провинции.", "Milodiy 98-yil imperator Trayan: Dunaydagi daklarga qarshi urush, Parfiya ustidan g'alabalar, Suriya va Mesopotamiya — viloyatlar."],
      ["При Траяне прекратились казни по ложным доносам.", "Trayan davrida yolg'on chaqimlar bo'yicha qatllar to'xtagan."]
    ]}
  ],
  recap: [
    { h: ["«Жребий брошен!»", "«Qur'a tashlandi!»"], t: ["Цезарь у Рубикона.", "Sezar Rubikon yonida."] },
    { h: ["Август", "Avgust"], t: ["Первый император.", "Birinchi imperator."] }
  ],
  qa: [
    { q: ["Почему республика пала?", "Respublika nega quladi?"], a: ["Рабовладельцы хотели сильной власти, а реальной силой стали полководцы с наёмными армиями.", "Quldorlar kuchli hokimiyat istadi, haqiqiy kuch esa yollanma qo'shinli sarkardalar bo'lib qoldi."] },
    { q: ["Что значит «перейти Рубикон»?", "«Rubikonni kechib o'tish» nimani anglatadi?"], a: ["Принять решение, после которого пути назад нет.", "Ortga yo'l yo'q qaror qabul qilish."] }
  ],
  quiz: [
    { q: ["Кто возглавил заговор против Цезаря?", "Sezarga qarshi fitnani kim boshqargan?"], o: [["Брут", "Brut"], ["Антоний", "Antoniy"], ["Красс", "Krass"], ["Октавиан", "Oktavian"]], a: 0 },
    { q: ["«Август» значит:", "«Avgust» ma'nosi:"], o: [["Сильный", "Kuchli"], ["Возвеличенный богами", "Xudolar ulug'lagan"], ["Победитель", "G'olib"], ["Отец", "Ota"]], a: 1 },
    { q: ["Когда убит Цезарь?", "Sezar qachon o'ldirilgan?"], o: [["49 г. до н. э.", "mil. avv. 49-yil"], ["44 г. до н. э.", "mil. avv. 44-yil"], ["29 г. до н. э.", "mil. avv. 29-yil"], ["98 г. н. э.", "milodiy 98-yil"]], a: 1 }
  ],
  cards: [
    { f: ["Император", "Imperator"], b: ["С латинского — правитель", "Lotinchadan — hukmdor"] },
    { f: ["Клеопатра", "Kleopatra"], b: ["Царица Египта, жена Антония", "Misr malikasi, Antoniy xotini"] }
  ],
  order: [["Цезарь переходит Рубикон", "Sezar Rubikonni kechadi"], ["Убийство Цезаря", "Sezarning o'ldirilishi"], ["Разгром Брута", "Brutning yengilishi"], ["Октавиан — Август", "Oktavian — Avgust"], ["Траян — император", "Trayan — imperator"]],
  orderTitle: ["Порядок событий", "Voqealar tartibi"],
  homework: ["Объяснить выражения «Жребий брошен» и «перейти Рубикон».", "«Qur'a tashlandi» va «Rubikonni kechish» iboralarini tushuntirish."]
},
{
  id: 42, num: "48",
  title: ["Упадок и гибель Римской империи", "Rim imperiyasining tanazzuli va halokati"],
  sub: ["Константинополь, готы, гунны, 476 год", "Konstantinopol, gotlar, hunlar, 476-yil"],
  slides: [
    { type: "points", title: ["Причины упадка (III в.)", "Tanazzul sabablari (III asr)"], items: [
      { h: ["Армия выбирает", "Qo'shin saylaydi"], t: ["Императоров ставила армия, внутри неё шла борьба групп.", "Imperatorlarni qo'shin tayinlagan, uning ichida guruhlar kurashi bo'lgan."] },
      { h: ["Варвары", "Varvarlar"], t: ["С севера и востока — воинственные племена; на границах держали большие армии.", "Shimol va sharqdan — jangari qabilalar; chegaralarda katta qo'shin saqlangan."] }
    ]},
    { type: "map", title: ["Гибель Западной империи", "G'arbiy imperiya halokati"], steps: [
      { view: [-12, 25, 45, 56], year: ["330 г.", "330-yil"], text: ["Император Константин перенёс столицу в Византий — Константинополь.", "Imperator Konstantin poytaxtni Vizantiyga — Konstantinopolga ko'chirdi."], marks: [{ c: "konstantinopol", t: ["Константинополь", "Konstantinopol"] }] },
      { view: [-12, 25, 45, 56], year: ["395 г.", "395-yil"], text: ["После Феодосия: Западная (Италия, Европа, Северная Африка) и Восточная (Балканы, Малая Азия, Египет) империи.", "Feodosiydan keyin: G'arbiy (Italiya, Yevropa, Shimoliy Afrika) va Sharqiy (Bolqon, Kichik Osiyo, Misr) imperiyalar."], marks: [{ c: "rim", t: ["Запад", "G'arb"] }, { c: "konstantinopol", t: ["Восток", "Sharq"] }] },
      { view: [-12, 25, 45, 56], year: ["410 г.", "410-yil"], text: ["Готы Алариха: ночью рабы открыли ворота, 3 дня грабили «вечный город».", "Alarix gotlari: kechasi qullar darvozani ochdi, «abadiy shahar» 3 kun talandi."], battles: [{ c: "rim" }] },
      { view: [-12, 25, 45, 56], year: ["452–455 гг.", "452–455-yillar"], text: ["Гунны Аттилы нападают на империю; вандалы 2 недели грабят Рим.", "Attila hunlari imperiyaga hujum qiladi; vandallar Rimni 2 hafta talaydi."], routes: [["karfagen", "rim"]] },
      { view: [-12, 25, 45, 56], year: ["476 г.", "476-yil"], text: ["Одоакр сверг последнего императора Ромула и отослал корону в Константинополь — конец Западной Римской империи, начало Средних веков.", "Odoakr oxirgi imperator Romulni taxtdan tushirib, tojni Konstantinopolga jo'natdi — G'arbiy Rim imperiyasi tugadi, O'rta asrlar boshlandi."] }
    ]}
  ],
  recap: [
    { h: ["395 г.", "395-yil"], t: ["Раздел империи.", "Imperiyaning bo'linishi."] },
    { h: ["476 г.", "476-yil"], t: ["Падение Западной Римской империи.", "G'arbiy Rim imperiyasining qulashi."] }
  ],
  qa: [
    { q: ["Почему Рим называли «вечным городом»?", "Rimni nega «abadiy shahar» deyishgan?"], a: ["Сотни лет он побеждал всех врагов, и казалось, что он вечен.", "Yuzlab yillar barcha dushmanlarni yengib, go'yo abadiy tuyulgan."] },
    { q: ["Кто был последним императором Запада?", "G'arbning oxirgi imperatori kim?"], a: ["Ромул, свергнутый Одоакром.", "Odoakr taxtdan tushirgan Romul."] }
  ],
  quiz: [
    { q: ["Вождь готов:", "Gotlar boshlig'i:"], o: [["Аттила", "Attila"], ["Аларих", "Alarix"], ["Одоакр", "Odoakr"], ["Феодосий", "Feodosiy"]], a: 1 },
    { q: ["Новая столица Константина:", "Konstantinning yangi poytaxti:"], o: [["Равенна", "Ravenna"], ["Константинополь", "Konstantinopol"], ["Александрия", "Iskandariya"], ["Милан", "Milan"]], a: 1 },
    { q: ["Год падения Западной Римской империи:", "G'arbiy Rim imperiyasi qulagan yil:"], o: ["330", "395", "410", "476"], a: 3 }
  ],
  cards: [
    { f: ["Варвары", "Varvarlar"], b: ["Так римляне называли «нецивилизованные» народы", "Rimliklar «madaniyatsiz» xalqlarni shunday atagan"] },
    { f: ["Аттила", "Attila"], b: ["Вождь гуннов", "Hunlar boshlig'i"] }
  ],
  order: [["Столица в Константинополе", "Poytaxt Konstantinopolda"], ["Раздел империи", "Imperiya bo'linishi"], ["Готы взяли Рим", "Gotlar Rimni oldi"], ["Вандалы грабят Рим", "Vandallar Rimni talaydi"], ["Одоакр свергает императора", "Odoakr imperatorni ag'daradi"]],
  orderTitle: ["Порядок событий", "Voqealar tartibi"],
  homework: ["Почему Рим держал на границах большую армию?", "Rim nega chegaralarda katta qo'shin saqlagan?"]
},
{
  id: 43, num: "49–50",
  title: ["Культура Древнего Рима", "Qadimgi Rim madaniyati"],
  sub: ["Термы, акведуки, бетон и христианство", "Termalar, akveduklar, beton va xristianlik"],
  slides: [
    { type: "points", title: ["Быт и учёба", "Turmush va o'qish"], items: [
      { h: ["Термы", "Termalar"], t: ["Бани за небольшую плату: бассейны, залы; от греч. «тёплый» — отсюда «термос».", "Arzon hammomlar: hovuzlar, zallar; yunoncha «iliq»dan — «termos» shundan."] },
      { h: ["Школа", "Maktab"], t: ["Дети бедных не учились; богатые — с 6 лет, стилем на восковых дощечках.", "Kambag'al bolalar o'qimagan; boylar — 6 yoshdan, mumli taxtachalarga stil bilan."] },
      { h: ["Грамматика", "Grammatika"], t: ["Средняя школа: история, география, геометрия, музыка, астрономия.", "O'rta maktab: tarix, geografiya, geometriya, musiqa, astronomiya."] }
    ]},
    { type: "relic", kind: "ustun", name: ["Акведук", "Akveduk"], what: ["Мост-водопровод", "Ko'prik-suv quvuri"], facts: [
      ["Водопроводы шли под уклоном — вода самотёком текла из горных источников.", "Suv quvurlari nishablik bilan qurilgan — suv tog' buloqlaridan o'z-o'zidan oqqan."],
      ["Через овраги и долины канал вели по верху многоэтажного моста — акведука.", "Jarlik va vodiylardan kanal ko'p qavatli ko'prik — akveduk ustidan o'tkazilgan."],
      ["«Все дороги ведут в Рим»: тысячи рабов прокладывали дороги через леса, горы и болота.", "«Barcha yo'llar Rimga olib boradi»: minglab qullar o'rmon, tog' va botqoqlardan yo'l solgan."]
    ]},
    { type: "relic", kind: "madrasa", name: ["Пантеон", "Panteon"], what: ["«Храм всех богов» из бетона", "Betondan «barcha xudolar ibodatxonasi»"], facts: [
      ["Римляне изобрели бетон — застывая, он крепче камня.", "Rimliklar betonni ixtiro qilgan — qotgach, toshdan ham mustahkam."],
      ["С бетоном появились купола без колонн — так построили Пантеон.", "Beton bilan ustunsiz gumbazlar paydo bo'lgan — Panteon shunday qurilgan."],
      ["Сохранился и Колизей; строили цирки, театры, триумфальные арки.", "Kolizey ham saqlangan; sirklar, teatrlar, zafar arkalari qurilgan."]
    ]},
    { type: "points", title: ["Историки Рима", "Rim tarixchilari"], items: [
      { h: ["Тит Ливий", "Tit Liviy"], t: ["«Римская история».", "«Rim tarixi»."] },
      { h: ["Тацит", "Tatsit"], t: ["«История».", "«Tarix»."] },
      { h: ["Плутарх", "Plutarx"], t: ["«Параллельные жизнеописания» греков и римлян.", "Yunon va rimliklarning «Qiyosiy tarjimai hollari»."] },
      { h: ["Квинт Курций Руф", "Kvint Kursiy Ruf"], t: ["«История Александра Македонского».", "«Iskandar Zulqarnayn tarixi»."] }
    ]},
    { type: "timeline", title: ["Возникновение христианства", "Xristianlikning paydo bo'lishi"], events: [
      { y: ["I в. н. э.", "milodiy I asr"], t: ["В Палестине — рассказы об Иисусе Христе, рождённом в Вифлееме; 12 учеников-апостолов", "Falastinda — Baytlahmda tug'ilgan Iso Masih haqidagi hikoyalar; 12 shogird-havoriy"] },
      { y: ["I в. н. э.", "milodiy I asr"], t: ["Наместник Понтий Пилат утвердил казнь; учение — «Евангелие» («добрая весть»); общинами правят епископы", "Noib Pontiy Pilat qatlni tasdiqladi; ta'limot — «Injil» («xushxabar»); jamoalarni episkoplar boshqaradi"] },
      { y: ["Гонения", "Ta'qiblar"], t: ["Римские правители бросали христиан на растерзание зверям", "Rim hukmdorlari xristianlarni yirtqichlarga tashlagan"] },
      { y: ["313 г.", "313-yil"], t: ["Указ Константина: христианство равно другим религиям, можно строить храмы", "Konstantin farmoni: xristianlik boshqa dinlarga teng, ibodatxona qurish mumkin"] }
    ]}
  ],
  recap: [
    { h: ["Бетон", "Beton"], t: ["Изобретение римлян.", "Rimliklar ixtirosi."] },
    { h: ["313 г.", "313-yil"], t: ["Указ Константина.", "Konstantin farmoni."] }
  ],
  qa: [
    { q: ["Что такое акведук?", "Akveduk nima?"], a: ["Мост с каналом наверху, по которому вода шла в город.", "Ustida kanal bo'lgan ko'prik, u orqali suv shaharga kelgan."] },
    { q: ["Что значит «Пантеон»?", "«Panteon» ma'nosi nima?"], a: ["«Храм всех богов».", "«Barcha xudolar ibodatxonasi»."] },
    { q: ["Чем отличался Рим от современных городов?", "Rim hozirgi shaharlardan nimasi bilan farq qilgan?"], a: ["Не было электричества и транспорта, но были водопровод, термы, дороги.", "Elektr va transport yo'q edi, ammo suv quvuri, termalar, yo'llar bor edi."] }
  ],
  quiz: [
    { q: ["Строительный материал, изобретённый римлянами:", "Rimliklar ixtiro qilgan qurilish materiali:"], o: [["Кирпич", "G'isht"], ["Бетон", "Beton"], ["Мрамор", "Marmar"], ["Стекло", "Shisha"]], a: 1 },
    { q: ["«Евангелие» значит:", "«Injil» ma'nosi:"], o: [["Добрая весть", "Xushxabar"], ["Закон", "Qonun"], ["Молитва", "Ibodat"], ["Храм", "Ibodatxona"]], a: 0 },
    { q: ["Кто написал «Параллельные жизнеописания»?", "«Qiyosiy tarjimai hollar»ni kim yozgan?"], o: [["Тацит", "Tatsit"], ["Тит Ливий", "Tit Liviy"], ["Плутарх", "Plutarx"], ["Геродот", "Gerodot"]], a: 2 }
  ],
  cards: [
    { f: ["Термы", "Termalar"], b: ["Общественные бани", "Jamoat hammomlari"] },
    { f: ["Форум", "Forum"], b: ["Центр города: собрания и рынок", "Shahar markazi: yig'in va bozor"] },
    { f: ["Апостолы", "Havoriylar"], b: ["Ученики Иисуса", "Iso shogirdlari"] }
  ],
  match: [[["Акведук", "Akveduk"], ["Вода", "Suv"]], [["Пантеон", "Panteon"], ["Купол", "Gumbaz"]], [["Колизей", "Kolizey"], ["Гладиаторы", "Gladiatorlar"]], [["Термы", "Termalar"], ["Бани", "Hammomlar"]]],
  homework: ["«Путешествие по Риму»: рассказ по параграфу.", "«Rim bo'ylab sayohat»: mavzu bo'yicha hikoya."]
}
);
