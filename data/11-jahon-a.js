// 11-sinf. Jahon tarixi — I–III bo'lim: XX asr oxiri — XXI asr boshida xalqaro munosabatlar, MDH, G'arb
COURSES["11-jahon"].topics.push(
{
  id: 1, num: "1",
  title: ["Международные отношения в конце XX — первой четверти XXI века", "XX asr oxiri — XXI asrning birinchi choragida xalqaro munosabatlar"],
  sub: ["От двухполярного мира к многополярному", "Ikki qutbli dunyodan ko'p qutbli dunyoga"],
  slides: [
    { type: "timeline", title: ["Главные вехи", "Asosiy bosqichlar"], events: [
      { y: "1989", t: ["Встреча на Мальте: Горбачёв и Буш заявили о конце «холодной войны»", "Maltadagi uchrashuv: Gorbachyov va Bush «sovuq urush» tugaganini bildirdi"] },
      { y: "2001", t: ["Создана Шанхайская организация сотрудничества; теракт 11 сентября в США", "Shanxay hamkorlik tashkiloti tuzildi; AQShda 11-sentabr terakti"] },
      { y: "2008", t: ["Мировой финансовый кризис; первый саммит «Большой двадцатки»", "Jahon moliyaviy inqirozi; «Katta yigirmatalik»ning birinchi sammiti"] },
      { y: "2009", t: ["Первый саммит БРИК (с 2011 — БРИКС)", "BRIKning birinchi sammiti (2011-yildan — BRIKS)"] },
      { y: "2020", t: ["Пандемия COVID-19", "COVID-19 pandemiyasi"] },
      { y: "2022", t: ["Война России против Украины — крупнейший конфликт в Европе после 1945 г.", "Rossiyaning Ukrainaga qarshi urushi — 1945-yildan keyin Yevropadagi eng yirik mojaro"] }
    ]},
    { type: "points", title: ["Новый мировой порядок", "Yangi dunyo tartibi"], items: [
      { h: ["Однополярность", "Bir qutblilik"], t: ["1990-е: США — единственная сверхдержава.", "1990-yillar: AQSh — yagona super davlat."] },
      { h: ["Многополярность", "Ko'p qutblilik"], t: ["Рост Китая, Индии, ЕС, региональных держав.", "Xitoy, Hindiston, YeI, mintaqaviy davlatlarning yuksalishi."] },
      { h: ["ООН", "BMT"], t: ["193 государства-члена; Узбекистан — член ООН с 2 марта 1992 г.", "193 a'zo davlat; O'zbekiston 1992-yil 2-martdan BMT a'zosi."] }
    ]},
    { type: "map", title: ["Центры силы", "Kuch markazlari"], steps: [
      { view: [-130, -40, 150, 65], year: ["XXI в.", "XXI asr"], text: ["США, ЕС, Китай, Россия, Индия, Япония — крупнейшие игроки.", "AQSh, YeI, Xitoy, Rossiya, Hindiston, Yaponiya — yirik o'yinchilar."], marks: [{ c: "vashington", t: ["США", "AQSh"] }, { c: "bryussel", t: ["ЕС", "YeI"] }, { c: "pekin", t: ["Китай", "Xitoy"] }, { c: "moskva", t: ["Россия", "Rossiya"] }, { c: "dehli", t: ["Индия", "Hindiston"] }, { c: "tokio", t: ["Япония", "Yaponiya"] }] },
      { view: [-130, -40, 150, 65], year: "2001", text: ["ШОС — штаб-квартира в Пекине; Региональная антитеррористическая структура — в Ташкенте.", "ShHT — qarorgohi Pekinda; Mintaqaviy aksilterror tuzilmasi — Toshkentda."], marks: [{ c: "shanxay", t: ["Шанхай, 2001", "Shanxay, 2001"] }, { c: "toshkent", t: ["РАТС ШОС", "ShHT MATT"] }] }
    ]}
  ],
  recap: [
    { h: ["1989", "1989"], t: ["Конец «холодной войны».", "«Sovuq urush» tugashi."] },
    { h: ["2001", "2001"], t: ["ШОС.", "ShHT."] }
  ],
  qa: [
    { q: ["Что такое многополярный мир?", "Ko'p qutbli dunyo nima?"], a: ["Мир нескольких центров силы вместо одного или двух.", "Bir yoki ikki emas, bir nechta kuch markazli dunyo."] },
    { q: ["Почему возникли новые объединения (G20, БРИКС, ШОС)?", "Yangi birlashmalar (G20, BRIKS, ShHT) nega paydo bo'ldi?"], a: ["Глобальные проблемы требуют участия многих стран.", "Global muammolar ko'p davlatlar ishtirokini talab qiladi."] }
  ],
  quiz: [
    { q: ["Узбекистан стал членом ООН…", "O'zbekiston BMT a'zosi bo'lgan…"], o: [["2 марта 1992", "1992-yil 2-mart"], ["31 августа 1991", "1991-yil 31-avgust"], ["8 декабря 1992", "1992-yil 8-dekabr"], ["2001", "2001"]], a: 0 },
    { q: ["ШОС создана в…", "ShHT tuzilgan yil…"], o: ["1991", "1996", "2001", "2009"], a: 2 }
  ],
  cards: [
    { f: ["Глобализация", "Globallashuv"], b: ["Сближение экономик и культур мира", "Dunyo iqtisodiyoti va madaniyatlarining yaqinlashuvi"] },
    { f: ["G20", "G20"], b: ["«Большая двадцатка» экономик", "Iqtisodiyotlarning «Katta yigirmatalig'i»"] }
  ],
  homework: ["Членом каких организаций является Узбекистан?", "O'zbekiston qaysi tashkilotlar a'zosi?"]
},
{
  id: 2, num: "2",
  title: ["Демократические революции в странах Восточной Европы и распад социалистического лагеря", "Sharqiy Yevropa mamlakatlarida demokratik inqiloblar va sotsialistik lagerning parchalanishi"],
  sub: ["1989–1991", "1989–1991"],
  slides: [
    { type: "timeline", title: ["Конец лагеря", "Lagerning tugashi"], events: [
      { y: "1989", t: ["Революции в Польше, Венгрии, ГДР, Чехословакии, Болгарии, Румынии", "Polsha, Vengriya, GDR, Chexoslovakiya, Bolgariya, Ruminiyada inqiloblar"] },
      { y: "3.10.1990", t: ["Объединение Германии", "Germaniyaning birlashuvi"] },
      { y: ["июнь 1991", "1991-yil iyun"], t: ["Распущен Совет экономической взаимопомощи (СЭВ)", "O'zaro iqtisodiy yordam kengashi (O'IYoK) tarqatildi"] },
      { y: "1.07.1991", t: ["Распущен Варшавский договор", "Varshava shartnomasi tarqatildi"] },
      { y: "1993", t: ["Мирный «развод» Чехии и Словакии", "Chexiya va Slovakiyaning tinch «ajrashuvi»"] }
    ]},
    { type: "map", title: ["Новая карта", "Yangi xarita"], steps: [
      { view: [5, 38, 35, 58], year: "1989–1990", text: ["Стена пала — Германия едина.", "Devor quladi — Germaniya yagona."], marks: [{ c: "berlin", t: ["Берлин", "Berlin"] }] },
      { view: [5, 38, 35, 58], year: "1991–1992", text: ["Распад Югославии: Словения, Хорватия, Босния, Македония.", "Yugoslaviyaning parchalanishi: Sloveniya, Xorvatiya, Bosniya, Makedoniya."], marks: [{ c: "belgrad", t: ["Сербия", "Serbiya"] }, { c: "sarayevo", t: ["Босния", "Bosniya"] }] }
    ]},
    { type: "points", title: ["Причины", "Sabablar"], items: [
      { h: ["Экономика", "Iqtisodiyot"], t: ["Отставание плановой системы от Запада.", "Rejali tizimning G'arbdan ortda qolishi."] },
      { h: ["Свобода", "Erkinlik"], t: ["Желание людей выбирать власть.", "Odamlarning hokimiyatni saylash istagi."] },
      { h: ["Перестройка", "Qayta qurish"], t: ["СССР отказался от силового вмешательства.", "SSSR kuch bilan aralashuvdan voz kechdi."] }
    ]}
  ],
  recap: [
    { h: ["1991", "1991"], t: ["Конец Варшавского договора.", "Varshava shartnomasi tugashi."] },
    { h: ["1993", "1993"], t: ["Чехия и Словакия.", "Chexiya va Slovakiya."] }
  ],
  qa: [
    { q: ["Почему соцлагерь распался почти без войны?", "Sotsialistik lager nega deyarli urushsiz parchalandi?"], a: ["Москва не стала вмешиваться, а люди вышли на мирные протесты.", "Moskva aralashmadi, odamlar esa tinch noroziliklarga chiqdi."] },
    { q: ["Где распад прошёл кроваво?", "Parchalanish qayerda qonli o'tdi?"], a: ["В Югославии и Румынии.", "Yugoslaviya va Ruminiyada."] }
  ],
  quiz: [
    { q: ["Варшавский договор распущен в…", "Varshava shartnomasi tarqatilgan yil…"], o: ["1989", "1990", "1991", "1993"], a: 2 },
    { q: ["Мирно разделились…", "Tinch ajralganlar…"], o: [["Чехия и Словакия", "Chexiya va Slovakiya"], ["Сербия и Хорватия", "Serbiya va Xorvatiya"], ["ГДР и ФРГ", "GDR va GFR"], ["Польша и Литва", "Polsha va Litva"]], a: 0 }
  ],
  cards: [
    { f: ["СЭВ", "O'IYoK"], b: ["Экономический союз соцстран", "Sotsialistik davlatlar iqtisodiy ittifoqi"] },
    { f: ["Бархатный развод", "Baxmal ajrashuv"], b: ["Раздел Чехословакии, 1993", "Chexoslovakiyaning bo'linishi, 1993"] }
  ],
  homework: ["Карта Европы 1988 и 1993 гг.: что изменилось?", "1988 va 1993-yillar Yevropa xaritasi: nima o'zgardi?"]
},
{
  id: 3, num: "3",
  title: ["Распад СССР и провозглашение независимости в постсоветских республиках", "SSSRning parchalanishi va postsovet respublikalarida mustaqillik e'lon qilinishi"],
  sub: ["Рождение новых государств", "Yangi davlatlarning tug'ilishi"],
  slides: [
    { type: "timeline", title: ["1990–1992", "1990–1992"], events: [
      { y: "11.03.1990", t: ["Литва первой объявила независимость", "Litva birinchi bo'lib mustaqillik e'lon qildi"] },
      { y: "31.08.1991", t: ["Независимость Республики Узбекистан", "O'zbekiston Respublikasi mustaqilligi"] },
      { y: "8.12.1991", t: ["Беловежские соглашения: Россия, Украина, Беларусь", "Belovej kelishuvlari: Rossiya, Ukraina, Belarus"] },
      { y: "21.12.1991", t: ["Алма-Ата: создано СНГ (11 государств)", "Olma-Ota: MDH tuzildi (11 davlat)"] },
      { y: "29.12.1991", t: ["Первые президентские выборы в Узбекистане", "O'zbekistonda birinchi prezidentlik saylovi"] },
      { y: "8.12.1992", t: ["Принята Конституция Узбекистана", "O'zbekiston Konstitutsiyasi qabul qilindi"] }
    ]},
    { type: "map", title: ["Пространство СНГ", "MDH hududi"], steps: [
      { view: [20, 35, 100, 62], year: "1991", text: ["Беловежье — Алма-Ата: вместо СССР — Содружество.", "Belovej — Olma-Ota: SSSR o'rniga — Hamdo'stlik."], marks: [{ c: "minsk", t: ["Беловежье", "Belovej"] }, { c: "almati", t: ["Алма-Ата", "Olma-Ota"] }] },
      { view: [20, 35, 100, 62], year: "1991", text: ["Столицы Центральной Азии стали столицами независимых государств.", "Markaziy Osiyo poytaxtlari mustaqil davlatlar poytaxtlariga aylandi."], marks: [{ c: "toshkent", t: ["Ташкент", "Toshkent"] }, { c: "dushanbe", t: ["Душанбе", "Dushanbe"] }, { c: "ashxobod", t: ["Ашхабад", "Ashxobod"] }, { c: "bishkek", t: ["Бишкек", "Bishkek"] }] }
    ]},
    { type: "relic", kind: "kitob", name: ["Конституция Узбекистана", "O'zbekiston Konstitutsiyasi"], what: ["8 декабря 1992; новая редакция — 30 апреля 2023", "1992-yil 8-dekabr; yangi tahriri — 2023-yil 30-aprel"], facts: [
      ["Узбекистан — суверенная демократическая, правовая, социальная, светская республика.", "O'zbekiston — suveren demokratik, huquqiy, ijtimoiy, dunyoviy respublika."],
      ["8 декабря — День Конституции.", "8-dekabr — Konstitutsiya kuni."],
      ["Новая редакция принята на всенародном референдуме 2023 г.", "Yangi tahriri 2023-yilgi umumxalq referendumida qabul qilingan."]
    ]}
  ],
  recap: [
    { h: ["31.08.1991", "31.08.1991"], t: ["Независимость.", "Mustaqillik."] },
    { h: ["21.12.1991", "21.12.1991"], t: ["СНГ.", "MDH."] }
  ],
  qa: [
    { q: ["Чем СНГ отличается от СССР?", "MDH SSSRdan nimasi bilan farq qiladi?"], a: ["Это союз независимых государств, а не единое государство.", "Bu yagona davlat emas, mustaqil davlatlar ittifoqi."] },
    { q: ["Почему 1 сентября — День независимости?", "Nega 1-sentabr — Mustaqillik kuni?"], a: ["Закон о независимости принят 31 августа; праздник отмечается 1 сентября.", "Mustaqillik qonuni 31-avgustda qabul qilingan; bayram 1-sentabrda nishonlanadi."] }
  ],
  quiz: [
    { q: ["СНГ создано в…", "MDH qayerda tuzilgan?"], o: [["Алма-Ате", "Olma-Ota"], ["Минске", "Minsk"], ["Москве", "Moskva"], ["Ташкенте", "Toshkent"]], a: 0 },
    { q: ["Конституция Узбекистана принята…", "O'zbekiston Konstitutsiyasi qabul qilingan…"], o: [["8 декабря 1992", "1992-yil 8-dekabr"], ["31 августа 1991", "1991-yil 31-avgust"], ["2 марта 1992", "1992-yil 2-mart"], ["29 декабря 1991", "1991-yil 29-dekabr"]], a: 0 }
  ],
  cards: [
    { f: ["Суверенитет", "Suverenitet"], b: ["Независимость государства", "Davlat mustaqilligi"] },
    { f: ["Референдум", "Referendum"], b: ["Всенародное голосование", "Umumxalq ovoz berishi"] }
  ],
  homework: ["Выучить 3 статьи Конституции.", "Konstitutsiyaning 3 moddasini yodlash."]
},
{
  id: 4, num: "4",
  title: ["Российская Федерация", "Rossiya Federatsiyasi"],
  sub: ["От Ельцина до наших дней", "Yeltsindan bugungacha"],
  slides: [
    { type: "timeline", title: ["Россия 1991–2025", "Rossiya 1991–2025"], events: [
      { y: "1991–1999", t: ["Борис Ельцин: «шоковая терапия», приватизация", "Boris Yeltsin: «shok terapiyasi», xususiylashtirish"] },
      { y: "1993", t: ["Конфликт с парламентом; новая Конституция", "Parlament bilan to'qnashuv; yangi Konstitutsiya"] },
      { y: "1994–1996, 1999–2009", t: ["Чеченские войны", "Chechen urushlari"] },
      { y: "1998", t: ["Дефолт — финансовый крах", "Defolt — moliyaviy halokat"] },
      { y: "2000", t: ["Президент Владимир Путин; рост за счёт нефти и газа", "Prezident Vladimir Putin; neft va gaz hisobiga o'sish"] },
      { y: "2014; 2022", t: ["Аннексия Крыма; полномасштабное вторжение в Украину и санкции", "Qrimning anneksiyasi; Ukrainaga keng ko'lamli bostirib kirish va sanksiyalar"] }
    ]},
    { type: "points", title: ["Особенности", "O'ziga xosliklar"], items: [
      { h: ["Ресурсы", "Resurslar"], t: ["Нефть и газ — основа бюджета.", "Neft va gaz — byudjet asosi."] },
      { h: ["Власть", "Hokimiyat"], t: ["Сильная президентская вертикаль.", "Kuchli prezidentlik vertikali."] },
      { h: ["Связи с Узбекистаном", "O'zbekiston bilan aloqalar"], t: ["Торговля, трудовая миграция, энергетика.", "Savdo, mehnat migratsiyasi, energetika."] }
    ]},
    { type: "map", title: ["Россия", "Rossiya"], steps: [
      { view: [20, 38, 140, 70], year: ["XXI в.", "XXI asr"], text: ["Крупнейшая по площади страна мира — 17 млн км².", "Maydoni bo'yicha dunyodagi eng katta davlat — 17 mln km²."], marks: [{ c: "moskva", t: ["Москва", "Moskva"] }, { c: "peterburg", t: ["Санкт-Петербург", "Sankt-Peterburg"] }, { c: "vladivostok", t: ["Владивосток", "Vladivostok"] }] }
    ]}
  ],
  recap: [
    { h: ["1993", "1993"], t: ["Конституция РФ.", "RF Konstitutsiyasi."] },
    { h: ["1998", "1998"], t: ["Дефолт.", "Defolt."] }
  ],
  qa: [
    { q: ["Что такое дефолт?", "Defolt nima?"], a: ["Отказ государства платить по долгам.", "Davlatning qarzlarini to'lashdan bosh tortishi."] },
    { q: ["Почему экономика России зависит от цен на нефть?", "Rossiya iqtisodiyoti nega neft narxiga bog'liq?"], a: ["Большая часть экспорта и бюджета — энергоносители.", "Eksport va byudjetning katta qismi — energiya tashuvchilar."] }
  ],
  quiz: [
    { q: ["Первый президент России:", "Rossiyaning birinchi prezidenti:"], o: [["Ельцин", "Yeltsin"], ["Горбачёв", "Gorbachyov"], ["Путин", "Putin"], ["Медведев", "Medvedev"]], a: 0 },
    { q: ["Дефолт в России:", "Rossiyadagi defolt:"], o: ["1993", "1998", "2008", "2014"], a: 1 }
  ],
  cards: [
    { f: ["Приватизация", "Xususiylashtirish"], b: ["Передача госсобственности в частные руки", "Davlat mulkini xususiy qo'llarga berish"] },
    { f: ["Санкции", "Sanksiyalar"], b: ["Экономические ограничения", "Iqtisodiy cheklovlar"] }
  ],
  homework: ["Связи Узбекистана и России сегодня.", "Bugungi O'zbekiston va Rossiya aloqalari."]
},
{
  id: 5, num: "5",
  title: ["Украина, Беларусь и Молдова", "Ukraina, Belarus va Moldova"],
  sub: ["Между Востоком и Западом", "Sharq va G'arb o'rtasida"],
  slides: [
    { type: "timeline", title: ["Украина", "Ukraina"], events: [
      { y: "24.08.1991", t: ["Независимость; референдум 1 декабря — 90% «за»", "Mustaqillik; 1-dekabr referendumi — 90% «yoqlab»"] },
      { y: "2004", t: ["«Оранжевая революция»", "«To'q sariq inqilob»"] },
      { y: "2013–2014", t: ["Евромайдан; аннексия Крыма, война на Донбассе", "Yevromaydan; Qrim anneksiyasi, Donbassdagi urush"] },
      { y: "24.02.2022", t: ["Полномасштабное вторжение России", "Rossiyaning keng ko'lamli bostirib kirishi"] }
    ]},
    { type: "points", title: ["Беларусь и Молдова", "Belarus va Moldova"], items: [
      { h: ["Беларусь", "Belarus"], t: ["С 1994 г. — президент Лукашенко; Союзное государство с Россией.", "1994-yildan — prezident Lukashenko; Rossiya bilan Ittifoq davlati."] },
      { h: ["Молдова", "Moldova"], t: ["Конфликт в Приднестровье (1992); курс на ЕС, кандидат с 2022 г.", "Dnestrbo'yidagi mojaro (1992); YeI sari yo'l, 2022-yildan nomzod."] }
    ]},
    { type: "map", title: ["Три республики", "Uch respublika"], steps: [
      { view: [20, 43, 42, 57], year: "1991", text: ["Киев, Минск, Кишинёв — столицы новых государств.", "Kiyev, Minsk, Kishinyov — yangi davlatlar poytaxtlari."], marks: [{ c: "kiyev", t: ["Украина", "Ukraina"] }, { c: "minsk", t: ["Беларусь", "Belarus"] }, { c: "kishinyov", t: ["Молдова", "Moldova"] }] },
      { view: [20, 43, 42, 57], year: "2014–2022", text: ["Крым и восток Украины — зона войны.", "Qrim va Ukraina sharqi — urush hududi."], battles: [{ c: "sevastopol" }] }
    ]}
  ],
  recap: [
    { h: ["1991", "1991"], t: ["Независимость.", "Mustaqillik."] },
    { h: ["2022", "2022"], t: ["Война в Украине.", "Ukrainadagi urush."] }
  ],
  qa: [
    { q: ["Почему эти страны называют «между Востоком и Западом»?", "Bu davlatlarni nega «Sharq va G'arb o'rtasida» deyishadi?"], a: ["Они выбирают между союзом с Россией и сближением с ЕС.", "Ular Rossiya bilan ittifoq va YeI bilan yaqinlashuv orasida tanlov qiladi."] },
    { q: ["Что такое «замороженный конфликт»?", "«Muzlatilgan mojaro» nima?"], a: ["Война остановлена, но не решена (Приднестровье).", "Urush to'xtagan, lekin hal qilinmagan (Dnestrbo'yi)."] }
  ],
  quiz: [
    { q: ["Президент Беларуси с 1994 г.:", "1994-yildan Belarus prezidenti:"], o: [["Лукашенко", "Lukashenko"], ["Кравчук", "Kravchuk"], ["Шушкевич", "Shushkevich"], ["Воронин", "Voronin"]], a: 0 },
    { q: ["Независимость Украины:", "Ukraina mustaqilligi:"], o: [["24 августа 1991", "1991-yil 24-avgust"], ["1 сентября 1991", "1991-yil 1-sentabr"], ["2004", "2004"], ["2014", "2014"]], a: 0 }
  ],
  cards: [
    { f: ["Приднестровье", "Dnestrbo'yi"], b: ["Непризнанная область Молдовы", "Moldovaning tan olinmagan hududi"] },
    { f: ["Евромайдан", "Yevromaydan"], b: ["Протесты в Киеве 2013–2014", "Kiyevdagi 2013–2014 noroziliklari"] }
  ],
  homework: ["Сравнить пути развития трёх республик.", "Uch respublikaning taraqqiyot yo'llarini taqqoslash."]
},
{
  id: 6, num: "6",
  title: ["Государства Закавказья", "Kavkazorti davlatlari"],
  sub: ["Грузия, Армения, Азербайджан", "Gruziya, Armaniston, Ozarbayjon"],
  slides: [
    { type: "map", title: ["Южный Кавказ", "Janubiy Kavkaz"], steps: [
      { view: [38, 36, 52, 45], year: "1991", text: ["Три независимых государства.", "Uchta mustaqil davlat."], marks: [{ c: "tiflis", t: ["Грузия", "Gruziya"] }, { c: "yerevan", t: ["Армения", "Armaniston"] }, { c: "boku", t: ["Азербайджан", "Ozarbayjon"] }] },
      { view: [38, 36, 52, 45], year: "2005", text: ["Нефтепровод Баку — Тбилиси — Джейхан.", "Boku — Tbilisi — Jeyxan neft quvuri."], routes: [["boku", "tiflis", "anqara"]] }
    ]},
    { type: "timeline", title: ["Конфликты и реформы", "Mojarolar va islohotlar"], events: [
      { y: "1988–1994", t: ["Карабахский конфликт между Арменией и Азербайджаном", "Armaniston va Ozarbayjon o'rtasidagi Qorabog' mojarosi"] },
      { y: "2003", t: ["Грузия: «Революция роз»", "Gruziya: «Atirgullar inqilobi»"] },
      { y: "2008", t: ["Российско-грузинская война", "Rossiya-Gruziya urushi"] },
      { y: "2020; 2023", t: ["Азербайджан восстановил контроль над Карабахом", "Ozarbayjon Qorabog' ustidan nazoratni tikladi"] }
    ]},
    { type: "points", title: ["Экономика", "Iqtisodiyot"], items: [
      { h: ["Азербайджан", "Ozarbayjon"], t: ["Нефть и газ Каспия.", "Kaspiy nefti va gazi."] },
      { h: ["Грузия", "Gruziya"], t: ["Туризм, транзит, реформы против коррупции.", "Turizm, tranzit, korrupsiyaga qarshi islohotlar."] },
      { h: ["Армения", "Armaniston"], t: ["IT, горнодобыча, диаспора.", "IT, tog'-kon sanoati, diaspora."] }
    ]}
  ],
  recap: [
    { h: ["2003", "2003"], t: ["Революция роз.", "Atirgullar inqilobi."] },
    { h: ["Карабах", "Qorabog'"], t: ["Долгий конфликт.", "Uzoq mojaro."] }
  ],
  qa: [
    { q: ["Почему Южный Кавказ важен для Узбекистана?", "Janubiy Kavkaz O'zbekiston uchun nega muhim?"], a: ["Через него идут транспортные коридоры к Турции и Европе.", "U orqali Turkiya va Yevropaga transport yo'laklari o'tadi."] },
    { q: ["Что дал нефтепровод БТД?", "BTJ neft quvuri nima berdi?"], a: ["Вывоз каспийской нефти в обход России.", "Kaspiy neftini Rossiyani chetlab eksport qilish."] }
  ],
  quiz: [
    { q: ["«Революция роз» — в…", "«Atirgullar inqilobi» — qayerda?"], o: [["Грузии", "Gruziya"], ["Армении", "Armaniston"], ["Украине", "Ukraina"], ["Азербайджане", "Ozarbayjon"]], a: 0 },
    { q: ["Столица Азербайджана:", "Ozarbayjon poytaxti:"], o: [["Баку", "Boku"], ["Ереван", "Yerevan"], ["Тбилиси", "Tbilisi"], ["Гянджа", "Ganja"]], a: 0 }
  ],
  cards: [
    { f: ["БТД", "BTJ"], b: ["Нефтепровод Баку — Тбилиси — Джейхан", "Boku — Tbilisi — Jeyxan neft quvuri"] },
    { f: ["Транзит", "Tranzit"], b: ["Перевозка грузов через страну", "Yuklarni mamlakat orqali tashish"] }
  ],
  homework: ["Транспортные коридоры из Узбекистана через Кавказ.", "O'zbekistondan Kavkaz orqali transport yo'laklari."]
},
{
  id: 7, num: "7",
  title: ["Государства Центральной Азии", "Markaziy Osiyo davlatlari"],
  sub: ["Пять республик — общий регион", "Besh respublika — umumiy mintaqa"],
  slides: [
    { type: "map", title: ["Центральная Азия", "Markaziy Osiyo"], steps: [
      { view: [48, 34, 88, 55], year: "1991", text: ["Узбекистан, Казахстан, Кыргызстан, Таджикистан, Туркменистан.", "O'zbekiston, Qozog'iston, Qirg'iziston, Tojikiston, Turkmaniston."], marks: [{ c: "toshkent", t: ["Ташкент", "Toshkent"] }, { c: "astana", t: ["Астана (с 1997)", "Astana (1997-yildan)"] }, { c: "bishkek", t: ["Бишкек", "Bishkek"] }, { c: "dushanbe", t: ["Душанбе", "Dushanbe"] }, { c: "ashxobod", t: ["Ашхабад", "Ashxobod"] }] },
      { view: [48, 34, 88, 55], year: "2018", text: ["Первая Консультативная встреча глав государств региона (Астана); инициатива Узбекистана.", "Mintaqa davlat rahbarlarining birinchi Maslahat uchrashuvi (Astana); O'zbekiston tashabbusi."], routes: [["toshkent", "astana"], ["toshkent", "bishkek"], ["toshkent", "dushanbe"], ["toshkent", "ashxobod"]] }
    ]},
    { type: "timeline", title: ["Важные события", "Muhim voqealar"], events: [
      { y: "1992–1997", t: ["Гражданская война в Таджикистане", "Tojikistondagi fuqarolar urushi"] },
      { y: "1995", t: ["Постоянный нейтралитет Туркменистана признан ООН", "Turkmanistonning doimiy betarafligi BMT tomonidan tan olindi"] },
      { y: "2006", t: ["Договор о зоне, свободной от ядерного оружия (Семипалатинск)", "Yadro qurolidan xoli zona shartnomasi (Semipalatinsk)"] },
      { y: "2016–2017", t: ["Новая политика добрососедства Узбекистана: открыты границы", "O'zbekistonning yangi yaxshi qo'shnichilik siyosati: chegaralar ochildi"] }
    ]},
    { type: "points", title: ["Общие задачи", "Umumiy vazifalar"], items: [
      { h: ["Вода", "Suv"], t: ["Справедливое использование Амударьи и Сырдарьи; спасение Арала.", "Amudaryo va Sirdaryodan adolatli foydalanish; Orolni qutqarish."] },
      { h: ["Транспорт", "Transport"], t: ["Железные дороги в Китай, Афганистан, к портам.", "Xitoy, Afg'oniston va portlarga temir yo'llar."] },
      { h: ["Безопасность", "Xavfsizlik"], t: ["Борьба с терроризмом и наркотрафиком.", "Terrorizm va narkotrafikka qarshi kurash."] }
    ]}
  ],
  recap: [
    { h: ["1991", "1991"], t: ["Пять независимых государств.", "Beshta mustaqil davlat."] },
    { h: ["2018", "2018"], t: ["Консультативные встречи.", "Maslahat uchrashuvlari."] }
  ],
  qa: [
    { q: ["Почему регион нуждается в сотрудничестве?", "Mintaqaga hamkorlik nega kerak?"], a: ["Общие реки, дороги, история, угрозы и рынки.", "Umumiy daryolar, yo'llar, tarix, xavflar va bozorlar."] },
    { q: ["Что изменилось после 2016 г.?", "2016-yildan keyin nima o'zgardi?"], a: ["Открыты границы, решены пограничные вопросы, выросла торговля.", "Chegaralar ochildi, chegara masalalari hal qilindi, savdo o'sdi."] }
  ],
  quiz: [
    { q: ["Нейтральная страна региона:", "Mintaqaning betaraf davlati:"], o: [["Туркменистан", "Turkmaniston"], ["Кыргызстан", "Qirg'iziston"], ["Таджикистан", "Tojikiston"], ["Казахстан", "Qozog'iston"]], a: 0 },
    { q: ["Гражданская война 1992–1997 гг. — в…", "1992–1997-yillardagi fuqarolar urushi — …"], o: [["Таджикистане", "Tojikistonda"], ["Кыргызстане", "Qirg'izistonda"], ["Казахстане", "Qozog'istonda"], ["Туркменистане", "Turkmanistonda"]], a: 0 }
  ],
  cards: [
    { f: ["Арал", "Orol"], b: ["Экологическая катастрофа региона", "Mintaqaning ekologik halokati"] },
    { f: ["Добрососедство", "Yaxshi qo'shnichilik"], b: ["Политика открытых границ", "Ochiq chegaralar siyosati"] }
  ],
  homework: ["Схема сотрудничества стран Центральной Азии.", "Markaziy Osiyo davlatlari hamkorligi chizmasi."]
},
{
  id: 8, num: "8",
  title: ["Ускорение интеграционных процессов в западных странах", "G'arb mamlakatlarida integratsiya jarayonlarining tezlashuvi"],
  sub: ["Расширение ЕС и НАТО", "YeI va NATOning kengayishi"],
  slides: [
    { type: "timeline", title: ["ЕС", "YeI"], events: [
      { y: "1993", t: ["Вступил в силу Маастрихтский договор", "Maastrixt shartnomasi kuchga kirdi"] },
      { y: "2002", t: ["Наличный евро", "Naqd yevro"] },
      { y: "2004", t: ["Крупнейшее расширение: +10 стран", "Eng katta kengayish: +10 davlat"] },
      { y: "2009", t: ["Лиссабонский договор", "Lissabon shartnomasi"] },
      { y: "31.01.2020", t: ["Великобритания вышла из ЕС (Брексит)", "Buyuk Britaniya YeIdan chiqdi (Breksit)"] }
    ]},
    { type: "map", title: ["Европа XXI века", "XXI asr Yevropasi"], steps: [
      { view: [-12, 34, 35, 66], year: "2004–2013", text: ["ЕС вырос до 28 стран: Польша, Чехия, Венгрия, страны Балтии, Румыния, Болгария, Хорватия.", "YeI 28 davlatgacha o'sdi: Polsha, Chexiya, Vengriya, Boltiqbo'yi, Ruminiya, Bolgariya, Xorvatiya."], marks: [{ c: "bryussel", t: ["Брюссель", "Bryussel"] }, { c: "varshava", t: ["2004", "2004"] }, { c: "buxarest", t: ["2007", "2007"] }] },
      { view: [-12, 34, 35, 66], year: "2023–2024", text: ["В НАТО вступили Финляндия и Швеция.", "NATOga Finlyandiya va Shvetsiya qo'shildi."], marks: [{ c: "xelsinki", t: ["2023", "2023"] }, { c: "stokgolm", t: ["2024", "2024"] }] }
    ]},
    { type: "points", title: ["Вызовы", "Muammolar"], items: [
      { h: ["Кризис евро", "Yevro inqirozi"], t: ["2010-е: долги Греции.", "2010-yillar: Gretsiya qarzlari."] },
      { h: ["Миграция", "Migratsiya"], t: ["2015: более 1 млн беженцев.", "2015: 1 mln dan ortiq qochqin."] },
      { h: ["Брексит", "Breksit"], t: ["Первый выход страны из ЕС.", "Davlatning YeIdan birinchi chiqishi."] }
    ]}
  ],
  recap: [
    { h: ["2004", "2004"], t: ["+10 стран ЕС.", "YeIga +10 davlat."] },
    { h: ["2020", "2020"], t: ["Брексит.", "Breksit."] }
  ],
  qa: [
    { q: ["Почему страны Восточной Европы стремились в ЕС?", "Sharqiy Yevropa davlatlari nega YeIga intildi?"], a: ["Рынок, инвестиции, свобода передвижения, безопасность.", "Bozor, investitsiyalar, harakat erkinligi, xavfsizlik."] },
    { q: ["Почему британцы проголосовали за выход?", "Britaniyaliklar nega chiqishga ovoz berdi?"], a: ["Миграция, суверенитет, недовольство правилами Брюсселя.", "Migratsiya, suverenitet, Bryussel qoidalaridan norozilik."] }
  ],
  quiz: [
    { q: ["Крупнейшее расширение ЕС:", "YeIning eng katta kengayishi:"], o: ["1995", "2004", "2007", "2013"], a: 1 },
    { q: ["Брексит завершился в…", "Breksit yakunlangan yil…"], o: ["2016", "2019", "2020", "2022"], a: 2 }
  ],
  cards: [
    { f: ["Брексит", "Breksit"], b: ["Выход Британии из ЕС", "Britaniyaning YeIdan chiqishi"] },
    { f: ["Еврозона", "Yevrozona"], b: ["Страны с валютой евро", "Yevro valyutali davlatlar"] }
  ],
  homework: ["Карта ЕС: страны и годы вступления.", "YeI xaritasi: davlatlar va qo'shilish yillari."]
},
{
  id: 9, num: "9",
  title: ["Соединённые Штаты Америки", "Amerika Qo'shma Shtatlari"],
  sub: ["Единственная сверхдержава и её вызовы", "Yagona super davlat va uning muammolari"],
  slides: [
    { type: "timeline", title: ["Президенты и события", "Prezidentlar va voqealar"], events: [
      { y: "1993–2001", t: ["Билл Клинтон: экономический подъём, интернет-бум", "Bill Klinton: iqtisodiy yuksalish, internet-bum"] },
      { y: "11.09.2001", t: ["Теракт: разрушены башни Всемирного торгового центра", "Terakt: Jahon savdo markazi minoralari qulatildi"] },
      { y: "2001; 2003", t: ["Войны в Афганистане и Ираке (Дж. Буш)", "Afg'oniston va Iroqdagi urushlar (J. Bush)"] },
      { y: "2008", t: ["Ипотечный кризис → мировой кризис", "Ipoteka inqirozi → jahon inqirozi"] },
      { y: "2009–2017", t: ["Барак Обама — первый темнокожий президент", "Barak Obama — birinchi qora tanli prezident"] },
      { y: "2017–2021; 2021–2025; 2025", t: ["Дональд Трамп; Джо Байден; снова Трамп", "Donald Tramp; Jo Bayden; yana Tramp"] }
    ]},
    { type: "map", title: ["11 сентября", "11-sentabr"], steps: [
      { view: [-90, 30, -65, 46], year: "2001", text: ["Нью-Йорк и Вашингтон атакованы — почти 3000 погибших.", "Nyu-York va Vashingtonga hujum — qariyb 3000 halok."], battles: [{ c: "nyuyork" }, { c: "vashington" }] }
    ]},
    { type: "points", title: ["Сила США", "AQSh kuchi"], items: [
      { h: ["Экономика", "Iqtisodiyot"], t: ["Крупнейший ВВП; Кремниевая долина — Apple, Google, Microsoft.", "Eng katta YaIM; Kremniy vodiysi — Apple, Google, Microsoft."] },
      { h: ["Наука", "Fan"], t: ["Лучшие университеты, NASA, SpaceX.", "Eng yaxshi universitetlar, NASA, SpaceX."] },
      { h: ["Проблемы", "Muammolar"], t: ["Раскол общества, госдолг, миграция.", "Jamiyatning bo'linishi, davlat qarzi, migratsiya."] }
    ]}
  ],
  recap: [
    { h: ["2001", "2001"], t: ["11 сентября.", "11-sentabr."] },
    { h: ["2009", "2009"], t: ["Обама.", "Obama."] }
  ],
  qa: [
    { q: ["Как теракт 11 сентября изменил мир?", "11-sentabr terakti dunyoni qanday o'zgartirdi?"], a: ["Началась «война с терроризмом», ужесточилась безопасность.", "«Terrorizmga qarshi urush» boshlandi, xavfsizlik kuchaytirildi."] },
    { q: ["Откуда начался кризис 2008 г.?", "2008-yil inqirozi qayerdan boshlandi?"], a: ["С рынка ипотечных кредитов США.", "AQShning ipoteka kreditlari bozoridan."] }
  ],
  quiz: [
    { q: ["Первый темнокожий президент США:", "AQShning birinchi qora tanli prezidenti:"], o: [["Обама", "Obama"], ["Клинтон", "Klinton"], ["Буш", "Bush"], ["Байден", "Bayden"]], a: 0 },
    { q: ["Теракт в Нью-Йорке:", "Nyu-Yorkdagi terakt:"], o: ["1993", "2001", "2003", "2008"], a: 1 }
  ],
  cards: [
    { f: ["Кремниевая долина", "Kremniy vodiysi"], b: ["Центр IT-компаний в Калифорнии", "Kaliforniyadagi IT-kompaniyalar markazi"] },
    { f: ["Ипотека", "Ipoteka"], b: ["Кредит под залог жилья", "Uy-joy garoviga kredit"] }
  ],
  homework: ["Почему США остаются лидером науки?", "AQSh nega fanda yetakchi bo'lib qolmoqda?"]
},
{
  id: 10, num: "10",
  title: ["Федеративная Республика Германия", "Germaniya Federativ Respublikasi"],
  sub: ["Объединённая Германия — мотор Европы", "Birlashgan Germaniya — Yevropa motori"],
  slides: [
    { type: "timeline", title: ["Германия после 1990", "1990-yildan keyingi Germaniya"], events: [
      { y: "1990", t: ["Объединение; канцлер Гельмут Коль", "Birlashuv; kansler Gelmut Kol"] },
      { y: "1999", t: ["Столица снова Берлин", "Poytaxt yana Berlin"] },
      { y: "1998–2005", t: ["Герхард Шрёдер: реформа рынка труда «Агенда 2010»", "Gerxard Shryoder: mehnat bozori islohoti «Agenda 2010»"] },
      { y: "2005–2021", t: ["Ангела Меркель — первая женщина-канцлер", "Angela Merkel — birinchi ayol kansler"] },
      { y: "2015", t: ["Приём более 1 млн беженцев", "1 mln dan ortiq qochqinni qabul qilish"] }
    ]},
    { type: "person", name: ["Ангела Меркель", "Angela Merkel"], years: "р. 1954", role: ["Федеральный канцлер (2005–2021)", "Federal kansler (2005–2021)"], look: { hat: "none", beard: "none", robe: "#2a3f8f", robe2: "#5a6a9a", hair: "#c8a870" }, facts: [
      ["Выросла в ГДР, физик по образованию.", "GDRda o'sgan, ma'lumoti bo'yicha fizik."],
      ["16 лет у власти; провела Германию через кризисы 2008 и 2015 гг.", "16 yil hokimiyatda; Germaniyani 2008 va 2015 inqirozlaridan olib o'tgan."],
      ["Её называли «самой влиятельной женщиной мира».", "Uni «dunyodagi eng nufuzli ayol» deyishgan."]
    ]},
    { type: "points", title: ["Экономика", "Iqtisodiyot"], items: [
      { h: ["Экспорт", "Eksport"], t: ["Автомобили (VW, BMW, Mercedes), станки, химия.", "Avtomobillar (VW, BMW, Mercedes), dastgohlar, kimyo."] },
      { h: ["Дуальное образование", "Dual ta'lim"], t: ["Учёба в колледже + практика на заводе.", "Kollejda o'qish + zavodda amaliyot."] },
      { h: ["Энергетика", "Energetika"], t: ["Отказ от АЭС, переход к «зелёной» энергии.", "AESdan voz kechish, «yashil» energiyaga o'tish."] }
    ]}
  ],
  recap: [
    { h: ["1990", "1990"], t: ["Объединение.", "Birlashuv."] },
    { h: ["Меркель", "Merkel"], t: ["2005–2021.", "2005–2021."] }
  ],
  qa: [
    { q: ["Почему объединение было дорогим?", "Birlashuv nega qimmatga tushdi?"], a: ["Восток отставал — нужны были огромные вложения.", "Sharq ortda edi — ulkan sarmoyalar kerak bo'ldi."] },
    { q: ["Что такое дуальное образование?", "Dual ta'lim nima?"], a: ["Сочетание учёбы и работы на предприятии.", "O'qish va korxonada ishlashning uyg'unligi."] }
  ],
  quiz: [
    { q: ["Первая женщина-канцлер Германии:", "Germaniyaning birinchi ayol kansleri:"], o: [["Меркель", "Merkel"], ["Тэтчер", "Tetcher"], ["фон дер Ляйен", "fon der Lyayen"], ["Шольц", "Sholts"]], a: 0 },
    { q: ["Канцлер объединения:", "Birlashuv kansleri:"], o: [["Коль", "Kol"], ["Шрёдер", "Shryoder"], ["Аденауэр", "Adenauer"], ["Брандт", "Brandt"]], a: 0 }
  ],
  cards: [
    { f: ["Бундестаг", "Bundestag"], b: ["Парламент Германии", "Germaniya parlamenti"] },
    { f: ["Канцлер", "Kansler"], b: ["Глава правительства ФРГ", "GFR hukumati boshlig'i"] }
  ],
  homework: ["Что Узбекистан может взять из немецкого опыта?", "O'zbekiston nemis tajribasidan nimani olishi mumkin?"]
},
{
  id: 11, num: "11",
  title: ["Великобритания", "Buyuk Britaniya"],
  sub: ["От Блэра до Брексита", "Blerdan Breksitgacha"],
  slides: [
    { type: "timeline", title: ["События", "Voqealar"], events: [
      { y: "1997–2007", t: ["Тони Блэр — «новый лейборизм»", "Toni Bler — «yangi leyborizm»"] },
      { y: "1998–1999", t: ["Мир в Северной Ирландии; парламенты Шотландии и Уэльса", "Shimoliy Irlandiyada tinchlik; Shotlandiya va Uels parlamentlari"] },
      { y: "2014", t: ["Референдум: Шотландия осталась в составе королевства", "Referendum: Shotlandiya qirollik tarkibida qoldi"] },
      { y: "23.06.2016", t: ["Референдум о выходе из ЕС — 52% «за»", "YeIdan chiqish referendumi — 52% «yoqlab»"] },
      { y: "2022", t: ["Скончалась Елизавета II (70 лет на троне); король Карл III", "Yelizaveta II vafot etdi (70 yil taxtda); qirol Karl III"] }
    ]},
    { type: "relic", kind: "toj", name: ["Корона и парламент", "Toj va parlament"], what: ["Конституционная монархия", "Konstitutsiyaviy monarxiya"], facts: [
      ["Нет единой писаной конституции — законы и традиции.", "Yagona yozma konstitutsiya yo'q — qonunlar va an'analar."],
      ["Монарх «царствует, но не правит»; правит премьер-министр.", "Monarx «hukm suradi, lekin boshqarmaydi»; bosh vazir boshqaradi."],
      ["Содружество — 56 государств, бывшие колонии.", "Hamdo'stlik — 56 davlat, sobiq mustamlakalar."]
    ]},
    { type: "points", title: ["Экономика", "Iqtisodiyot"], items: [
      { h: ["Лондонский Сити", "London Siti"], t: ["Один из главных финансовых центров мира.", "Dunyoning asosiy moliyaviy markazlaridan biri."] },
      { h: ["Образование", "Ta'lim"], t: ["Оксфорд и Кембридж; британские вузы есть и в Ташкенте (Вестминстерский).", "Oksford va Kembrij; Toshkentda ham ingliz universiteti bor (Vestminster)."] }
    ]}
  ],
  recap: [
    { h: ["2016", "2016"], t: ["Референдум о Брексите.", "Breksit referendumi."] },
    { h: ["2022", "2022"], t: ["Король Карл III.", "Qirol Karl III."] }
  ],
  qa: [
    { q: ["Что такое Содружество наций?", "Millatlar Hamdo'stligi nima?"], a: ["Объединение Британии и бывших колоний.", "Britaniya va sobiq mustamlakalar birlashmasi."] },
    { q: ["Почему Шотландия проводит референдумы?", "Shotlandiya nega referendum o'tkazadi?"], a: ["Часть шотландцев хочет независимости.", "Shotlandlarning bir qismi mustaqillikni xohlaydi."] }
  ],
  quiz: [
    { q: ["Референдум о Брексите:", "Breksit referendumi:"], o: ["2014", "2016", "2020", "2022"], a: 1 },
    { q: ["Король Великобритании с 2022 г.:", "2022-yildan Buyuk Britaniya qiroli:"], o: [["Карл III", "Karl III"], ["Уильям", "Uilyam"], ["Георг VI", "Georg VI"], ["Эдуард", "Eduard"]], a: 0 }
  ],
  cards: [
    { f: ["Сити", "Siti"], b: ["Финансовый район Лондона", "Londonning moliyaviy tumani"] },
    { f: ["Деволюция", "Devolyutsiya"], b: ["Передача власти регионам", "Hokimiyatni hududlarga berish"] }
  ],
  homework: ["Плюсы и минусы Брексита.", "Breksitning ijobiy va salbiy tomonlari."]
},
{
  id: 12, num: "12",
  title: ["Франция", "Fransiya"],
  sub: ["Пятая республика в XXI веке", "XXI asrda Beshinchi respublika"],
  slides: [
    { type: "timeline", title: ["Президенты", "Prezidentlar"], events: [
      { y: "1981–1995", t: ["Франсуа Миттеран", "Fransua Mitteran"] },
      { y: "1995–2007", t: ["Жак Ширак", "Jak Shirak"] },
      { y: "2007–2017", t: ["Саркози, Олланд", "Sarkozi, Olland"] },
      { y: "2015", t: ["Теракты в Париже; Парижское соглашение по климату", "Parijdagi teraktlar; Iqlim bo'yicha Parij kelishuvi"] },
      { y: "2017", t: ["Эмманюэль Макрон — самый молодой президент", "Emmanuel Makron — eng yosh prezident"] },
      { y: "2024", t: ["Олимпийские игры в Париже", "Parijdagi Olimpiya o'yinlari"] }
    ]},
    { type: "points", title: ["Особенности", "O'ziga xosliklar"], items: [
      { h: ["Атом", "Atom"], t: ["70% электричества — с АЭС.", "Elektrning 70% — AESdan."] },
      { h: ["Протесты", "Noroziliklar"], t: ["«Жёлтые жилеты» (2018) против налогов на топливо.", "«Sariq jiletlar» (2018) yoqilg'i soliqlariga qarshi."] },
      { h: ["Культура", "Madaniyat"], t: ["Лувр — самый посещаемый музей мира; франкофония.", "Luvr — dunyoning eng ko'p tashrif buyuriladigan muzeyi; frankofoniya."] }
    ]},
    { type: "map", title: ["Франция в Европе", "Yevropadagi Fransiya"], steps: [
      { view: [-6, 41, 10, 52], year: ["XXI в.", "XXI asr"], text: ["Париж, Страсбург (Европарламент), Лион, Марсель.", "Parij, Strasburg (Yevroparlament), Lion, Marsel."], marks: [{ c: "parij", t: ["Париж", "Parij"] }, { c: "strasburg", t: ["Страсбург", "Strasburg"] }, { c: "marsel", t: ["Марсель", "Marsel"] }] }
    ]}
  ],
  recap: [
    { h: ["2015", "2015"], t: ["Парижское соглашение.", "Parij kelishuvi."] },
    { h: ["2017", "2017"], t: ["Макрон.", "Makron."] }
  ],
  qa: [
    { q: ["О чём Парижское соглашение?", "Parij kelishuvi nima haqida?"], a: ["Удержать потепление ниже 2 °C, сокращая выбросы.", "Chiqindilarni kamaytirib, isishni 2 °C dan past ushlab turish."] },
    { q: ["Почему Франция ставит на атомную энергию?", "Fransiya nega atom energiyasiga tayanadi?"], a: ["Мало нефти и газа, атом даёт независимость и мало CO₂.", "Neft va gaz kam, atom mustaqillik va kam CO₂ beradi."] }
  ],
  quiz: [
    { q: ["Президент Франции с 2017 г.:", "2017-yildan Fransiya prezidenti:"], o: [["Макрон", "Makron"], ["Олланд", "Olland"], ["Саркози", "Sarkozi"], ["Ширак", "Shirak"]], a: 0 },
    { q: ["Олимпиада в Париже:", "Parijdagi Olimpiada:"], o: ["2016", "2020", "2024", "2028"], a: 2 }
  ],
  cards: [
    { f: ["Франкофония", "Frankofoniya"], b: ["Сообщество франкоязычных стран", "Fransuz tilli davlatlar hamjamiyati"] },
    { f: ["«Жёлтые жилеты»", "«Sariq jiletlar»"], b: ["Протестное движение 2018 г.", "2018-yilgi norozilik harakati"] }
  ],
  homework: ["Связи Узбекистана и Франции (Лувр, выставки).", "O'zbekiston va Fransiya aloqalari (Luvr, ko'rgazmalar)."]
},
{
  id: 13, num: "13",
  title: ["Италия", "Italiya"],
  sub: ["Политика, экономика, культура", "Siyosat, iqtisodiyot, madaniyat"],
  slides: [
    { type: "timeline", title: ["События", "Voqealar"], events: [
      { y: "1992–1994", t: ["Операция «Чистые руки» против коррупции", "Korrupsiyaga qarshi «Toza qo'llar» operatsiyasi"] },
      { y: "1994–2011", t: ["Сильвио Берлускони — 4 раза премьер", "Silvio Berluskoni — 4 marta bosh vazir"] },
      { y: "2002", t: ["Евро вместо лиры", "Lira o'rniga yevro"] },
      { y: "2020", t: ["Первая в Европе тяжело пострадала от COVID-19", "COVID-19dan Yevropada birinchi bo'lib og'ir zarar ko'rdi"] },
      { y: "2022", t: ["Джорджа Мелони — первая женщина-премьер", "Jorja Meloni — birinchi ayol bosh vazir"] }
    ]},
    { type: "points", title: ["Экономика", "Iqtisodiyot"], items: [
      { h: ["Север и Юг", "Shimol va Janub"], t: ["Промышленный Милан и Турин против бедного Юга.", "Sanoatlashgan Milan va Turin kambag'al Janubga qarshi."] },
      { h: ["Бренды", "Brendlar"], t: ["Мода (Милан), Ferrari, Fiat, дизайн, кухня.", "Moda (Milan), Ferrari, Fiat, dizayn, oshxona."] },
      { h: ["Туризм", "Turizm"], t: ["Больше всего объектов ЮНЕСКО в мире.", "Dunyoda eng ko'p YUNESKO obyektlari."] }
    ]},
    { type: "map", title: ["Италия", "Italiya"], steps: [
      { view: [5, 36, 20, 47.5], year: ["XXI в.", "XXI asr"], text: ["Рим — столица; Ватикан — государство внутри города.", "Rim — poytaxt; Vatikan — shahar ichidagi davlat."], marks: [{ c: "rim", t: ["Рим и Ватикан", "Rim va Vatikan"] }, { c: "milan", t: ["Милан", "Milan"] }, { c: "neapol", t: ["Неаполь", "Neapol"] }, { c: "venetsiya", t: ["Венеция", "Venetsiya"] }] }
    ]}
  ],
  recap: [
    { h: ["«Чистые руки»", "«Toza qo'llar»"], t: ["1992–1994.", "1992–1994."] },
    { h: ["2022", "2022"], t: ["Мелони.", "Meloni."] }
  ],
  qa: [
    { q: ["Почему в Италии часто меняются правительства?", "Italiyada hukumatlar nega tez-tez almashadi?"], a: ["Много партий, слабые коалиции.", "Partiyalar ko'p, koalitsiyalar zaif."] },
    { q: ["Что такое Ватикан?", "Vatikan nima?"], a: ["Самое маленькое государство мира, резиденция Папы Римского.", "Dunyodagi eng kichik davlat, Rim Papasi qarorgohi."] }
  ],
  quiz: [
    { q: ["Первая женщина-премьер Италии:", "Italiyaning birinchi ayol bosh vaziri:"], o: [["Мелони", "Meloni"], ["Меркель", "Merkel"], ["Тэтчер", "Tetcher"], ["Лагард", "Lagard"]], a: 0 },
    { q: ["Операция против коррупции:", "Korrupsiyaga qarshi operatsiya:"], o: [["«Чистые руки»", "«Toza qo'llar»"], ["«Буря в пустыне»", "«Cho'l bo'roni»"], ["«Уран»", "«Uran»"], ["«Барбаросса»", "«Barbarossa»"]], a: 0 }
  ],
  cards: [
    { f: ["Ватикан", "Vatikan"], b: ["Государство Папы Римского", "Rim Papasi davlati"] },
    { f: ["Мафия", "Mafiya"], b: ["Организованная преступность", "Uyushgan jinoyatchilik"] }
  ],
  homework: ["Сравнить Италию и Францию.", "Italiya va Fransiyani taqqoslash."]
}
);
