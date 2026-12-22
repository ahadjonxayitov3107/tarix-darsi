// 10-sinf. Jahon tarixi — III–IV bob: 1945–1991-yillarda Yevropa, Osiyo, Afrika va Lotin Amerikasi
COURSES["10-jahon"].topics.push(
{
  id: 21, num: "21",
  title: ["Страны Южной и Северной Европы: диктатура и демократия", "Janubiy va Shimoliy Yevropa mamlakatlari: diktatura va demokratiya"],
  sub: ["Испания, Португалия, Греция и «скандинавская модель»", "Ispaniya, Portugaliya, Gretsiya va «skandinav modeli»"],
  slides: [
    { type: "timeline", title: ["Конец диктатур на юге", "Janubdagi diktaturalar tugashi"], events: [
      { y: "1967–1974", t: ["Греция: режим «чёрных полковников»", "Gretsiya: «qora polkovniklar» tuzumi"] },
      { y: "25.04.1974", t: ["Португалия: «Революция гвоздик»", "Portugaliya: «Chinnigullar inqilobi»"] },
      { y: "1975", t: ["Смерть Франко; король Хуан Карлос I ведёт Испанию к демократии", "Franko vafoti; qirol Xuan Karlos I Ispaniyani demokratiyaga olib boradi"] },
      { y: "1978", t: ["Конституция Испании", "Ispaniya Konstitutsiyasi"] },
      { y: "1981–1986", t: ["Греция, Испания, Португалия вступили в ЕЭС", "Gretsiya, Ispaniya, Portugaliya YeIHga qo'shildi"] }
    ]},
    { type: "points", title: ["«Скандинавская модель»", "«Skandinav modeli»"], items: [
      { h: ["Швеция, Норвегия, Дания, Финляндия", "Shvetsiya, Norvegiya, Daniya, Finlyandiya"], t: ["Рыночная экономика + высокие налоги + сильная социальная защита.", "Bozor iqtisodiyoti + yuqori soliqlar + kuchli ijtimoiy himoya."] },
      { h: ["Равенство", "Tenglik"], t: ["Малый разрыв в доходах, бесплатное образование.", "Daromadlarda kichik farq, bepul ta'lim."] },
      { h: ["Нейтралитет", "Betaraflik"], t: ["Швеция и Финляндия не входили в блоки.", "Shvetsiya va Finlyandiya bloklarga kirmagan."] }
    ]},
    { type: "map", title: ["Юг и Север", "Janub va Shimol"], steps: [
      { view: [-12, 34, 32, 66], year: "1974–1975", text: ["Лиссабон, Афины, Мадрид — переход к демократии.", "Lissabon, Afina, Madrid — demokratiyaga o'tish."], marks: [{ c: "lissabon", t: ["1974", "1974"] }, { c: "madrid", t: ["1975", "1975"] }, { c: "afina", t: ["1974", "1974"] }] },
      { view: [-12, 34, 32, 66], year: ["XX в.", "XX asr"], text: ["Стокгольм, Осло, Копенгаген, Хельсинки — «государства всеобщего благосостояния».", "Stokgolm, Oslo, Kopengagen, Xelsinki — «umumiy farovonlik davlatlari»."], marks: [{ c: "stokgolm", t: ["Швеция", "Shvetsiya"] }, { c: "oslo", t: ["Норвегия", "Norvegiya"] }, { c: "xelsinki", t: ["Финляндия", "Finlyandiya"] }] }
    ]}
  ],
  recap: [
    { h: ["1974", "1974"], t: ["Революция гвоздик.", "Chinnigullar inqilobi."] },
    { h: ["1975", "1975"], t: ["Конец франкизма.", "Frankochilik tugashi."] }
  ],
  qa: [
    { q: ["Почему революция в Португалии — «гвоздик»?", "Portugaliya inqilobi nega «chinnigullar»?"], a: ["Люди вставляли гвоздики в стволы винтовок — переворот почти без крови.", "Odamlar miltiq og'ziga chinnigul qo'ygan — to'ntarish deyarli qonsiz."] },
    { q: ["В чём сила скандинавской модели?", "Skandinav modelining kuchi nimada?"], a: ["Сочетание свободного рынка и заботы о каждом человеке.", "Erkin bozor va har bir insonga g'amxo'rlikning uyg'unligi."] }
  ],
  quiz: [
    { q: ["Диктатор Испании до 1975 г.:", "1975-yilgacha Ispaniya diktatori:"], o: [["Франко", "Franko"], ["Салазар", "Salazar"], ["Муссолини", "Mussolini"], ["Хуан Карлос", "Xuan Karlos"]], a: 0 },
    { q: ["«Революция гвоздик» — в…", "«Chinnigullar inqilobi» — qayerda?"], o: [["Португалии", "Portugaliya"], ["Испании", "Ispaniya"], ["Греции", "Gretsiya"], ["Италии", "Italiya"]], a: 0 }
  ],
  cards: [
    { f: ["Нейтралитет", "Betaraflik"], b: ["Неучастие в блоках и войнах", "Bloklar va urushlarda qatnashmaslik"] },
    { f: ["Хуан Карлос I", "Xuan Karlos I"], b: ["Король — проводник демократии", "Demokratiya yo'lboshchisi qirol"] }
  ],
  homework: ["Как Испания перешла от диктатуры к демократии?", "Ispaniya diktaturadan demokratiyaga qanday o'tdi?"]
},
{
  id: 22, num: "22",
  title: ["Реформы и кризис в Советском Союзе: ликвидация империи", "Sovet Ittifoqida islohotlar va inqiroz: imperiyaning tugatilishi"],
  sub: ["Перестройка и распад СССР", "Qayta qurish va SSSRning parchalanishi"],
  slides: [
    { type: "timeline", title: ["1985–1991", "1985–1991"], events: [
      { y: "1985", t: ["Горбачёв: «перестройка», «гласность», «ускорение»", "Gorbachyov: «qayta qurish», «oshkoralik», «tezlashtirish»"] },
      { y: "26.04.1986", t: ["Авария на Чернобыльской АЭС", "Chernobil AESdagi avariya"] },
      { y: "1989", t: ["Вывод войск из Афганистана", "Afg'onistondan qo'shinlar olib chiqildi"] },
      { y: "20.06.1990", t: ["Декларация о независимости Узбекской ССР", "O'zbekiston SSR mustaqilligi to'g'risidagi Deklaratsiya"] },
      { y: "19–21.08.1991", t: ["Попытка путча ГКЧП провалилась", "DFQK puchi urinishi barbod bo'ldi"] },
      { y: "31.08.1991", t: ["Провозглашена государственная независимость Узбекистана", "O'zbekistonning davlat mustaqilligi e'lon qilindi"] },
      { y: "26.12.1991", t: ["СССР прекратил существование", "SSSR barham topdi"] }
    ]},
    { type: "points", title: ["Причины распада", "Parchalanish sabablari"], items: [
      { h: ["Экономика", "Iqtisodiyot"], t: ["Плановая система не работала, дефицит, падение цен на нефть.", "Rejali tizim ishlamadi, taqchillik, neft narxining tushishi."] },
      { h: ["Национальный вопрос", "Milliy masala"], t: ["Республики требовали суверенитета.", "Respublikalar suverenitet talab qildi."] },
      { h: ["Гонка вооружений", "Qurollanish poygasi"], t: ["Афганская война и военные расходы истощили страну.", "Afg'on urushi va harbiy xarajatlar mamlakatni holdan toydirdi."] }
    ]},
    { type: "map", title: ["15 независимых государств", "15 mustaqil davlat"], steps: [
      { view: [20, 35, 100, 62], year: "1991", text: ["На месте СССР — 15 независимых государств.", "SSSR o'rnida — 15 mustaqil davlat."], marks: [{ c: "toshkent", t: ["Узбекистан — 31.08.1991", "O'zbekiston — 31.08.1991"] }, { c: "moskva", t: ["Россия", "Rossiya"] }, { c: "kiyev", t: ["Украина", "Ukraina"] }, { c: "astana", t: ["Казахстан", "Qozog'iston"] }, { c: "minsk", t: ["Беларусь", "Belarus"] }] }
    ]}
  ],
  recap: [
    { h: ["31.08.1991", "31.08.1991"], t: ["Независимость Узбекистана.", "O'zbekiston mustaqilligi."] },
    { h: ["26.12.1991", "26.12.1991"], t: ["Конец СССР.", "SSSR tugashi."] }
  ],
  qa: [
    { q: ["Что такое гласность?", "Oshkoralik nima?"], a: ["Открытое обсуждение проблем, ослабление цензуры.", "Muammolarni ochiq muhokama qilish, senzurani yumshatish."] },
    { q: ["Почему распад был неизбежен?", "Parchalanish nega muqarrar edi?"], a: ["Империя держалась на силе; с её ослаблением народы выбрали свободу.", "Imperiya kuchga tayanardi; u zaiflashgach xalqlar erkinlikni tanladi."] }
  ],
  quiz: [
    { q: ["Независимость Узбекистана провозглашена…", "O'zbekiston mustaqilligi e'lon qilingan…"], o: [["31 августа 1991", "1991-yil 31-avgust"], ["1 сентября 1991", "1991-yil 1-sentabr"], ["26 декабря 1991", "1991-yil 26-dekabr"], ["20 июня 1990", "1990-yil 20-iyun"]], a: 0 },
    { q: ["Авария в Чернобыле:", "Chernobil avariyasi:"], o: ["1985", "1986", "1989", "1991"], a: 1 }
  ],
  cards: [
    { f: ["Перестройка", "Qayta qurish"], b: ["Реформы Горбачёва", "Gorbachyov islohotlari"] },
    { f: ["СНГ", "MDH"], b: ["Содружество Независимых Государств (1991)", "Mustaqil Davlatlar Hamdo'stligi (1991)"] }
  ],
  homework: ["Что значит независимость для моей семьи?", "Mustaqillik oilam uchun nimani anglatadi?"]
},
{
  id: 23, num: "23",
  title: ["Страны Центральной и Восточной Европы между тоталитаризмом и демократией", "Markaziy va Sharqiy Yevropa mamlakatlari totalitarizm va demokratiya o'rtasida"],
  sub: ["Бархатные революции 1989 года", "1989-yilgi baxmal inqiloblar"],
  slides: [
    { type: "timeline", title: ["«Осень народов» 1989", "1989-yil «Xalqlar kuzi»"], events: [
      { y: ["июнь 1989", "1989-yil iyun"], t: ["Польша: свободные выборы — победа «Солидарности»", "Polsha: erkin saylovlar — «Birdamlik» g'alabasi"] },
      { y: ["окт. 1989", "1989-yil oktabr"], t: ["Венгрия провозгласила республику", "Vengriya respublika e'lon qildi"] },
      { y: ["ноя. 1989", "1989-yil noyabr"], t: ["Падение Берлинской стены; «бархатная революция» в Праге (Вацлав Гавел)", "Berlin devorining qulashi; Pragada «baxmal inqilob» (Vatslav Gavel)"] },
      { y: ["дек. 1989", "1989-yil dekabr"], t: ["Румыния: свержение Чаушеску", "Ruminiya: Chaushesku ag'darildi"] },
      { y: "1991–1999", t: ["Распад Югославии и войны на Балканах", "Yugoslaviyaning parchalanishi va Bolqondagi urushlar"] }
    ]},
    { type: "map", title: ["Карта перемен", "O'zgarishlar xaritasi"], steps: [
      { view: [5, 38, 32, 58], year: "1989", text: ["Варшава, Будапешт, Берлин, Прага, Бухарест, София — смена режимов.", "Varshava, Budapesht, Berlin, Praga, Buxarest, Sofiya — tuzumlar almashdi."], marks: [{ c: "varshava", t: ["Польша", "Polsha"] }, { c: "budapesht", t: ["Венгрия", "Vengriya"] }, { c: "praga", t: ["Чехословакия", "Chexoslovakiya"] }, { c: "buxarest", t: ["Румыния", "Ruminiya"] }, { c: "sofiya", t: ["Болгария", "Bolgariya"] }] },
      { view: [5, 38, 32, 58], year: "1991–1995", text: ["Войны в Хорватии и Боснии; Сараево в осаде почти 4 года.", "Xorvatiya va Bosniyadagi urushlar; Sarayevo qariyb 4 yil qamalda."], battles: [{ c: "sarayevo" }] }
    ]},
    { type: "points", title: ["Путь в Европу", "Yevropaga yo'l"], items: [
      { h: ["Рынок", "Bozor"], t: ["«Шоковая терапия» и приватизация.", "«Shok terapiyasi» va xususiylashtirish."] },
      { h: ["НАТО и ЕС", "NATO va YeI"], t: ["Польша, Чехия, Венгрия — в НАТО (1999), в ЕС (2004).", "Polsha, Chexiya, Vengriya — NATOda (1999), YeIda (2004)."] }
    ]}
  ],
  recap: [
    { h: ["1989", "1989"], t: ["Бархатные революции.", "Baxmal inqiloblar."] },
    { h: ["Гавел", "Gavel"], t: ["Лидер Чехии.", "Chexiya yetakchisi."] }
  ],
  qa: [
    { q: ["Почему революции 1989 г. назвали «бархатными»?", "1989-yil inqiloblari nega «baxmal» deyiladi?"], a: ["Прошли мирно, без крови (кроме Румынии).", "Tinch, qonsiz o'tdi (Ruminiyadan tashqari)."] },
    { q: ["Почему Югославия распалась с войной?", "Yugoslaviya nega urush bilan parchalandi?"], a: ["Национальные противоречия и споры о границах.", "Milliy ziddiyatlar va chegaralar haqidagi nizolar."] }
  ],
  quiz: [
    { q: ["Лидер «бархатной революции» в Праге:", "Pragadagi «baxmal inqilob» yetakchisi:"], o: [["Вацлав Гавел", "Vatslav Gavel"], ["Лех Валенса", "Lex Valensa"], ["Чаушеску", "Chaushesku"], ["Тито", "Tito"]], a: 0 },
    { q: ["Профсоюз «Солидарность» — в…", "«Birdamlik» kasaba uyushmasi — …"], o: [["Польше", "Polshada"], ["Венгрии", "Vengriyada"], ["ГДР", "GDRda"], ["Румынии", "Ruminiyada"]], a: 0 }
  ],
  cards: [
    { f: ["Шоковая терапия", "Shok terapiyasi"], b: ["Быстрый переход к рынку", "Bozorga tez o'tish"] },
    { f: ["Люстрация", "Lyustratsiya"], b: ["Отстранение бывших функционеров", "Sobiq amaldorlarni chetlatish"] }
  ],
  homework: ["Сравнить «бархатные» революции разных стран.", "Turli mamlakatlar «baxmal» inqiloblarini taqqoslash."]
},
{
  id: 24, num: "24",
  title: ["Основные направления развития стран Азии, Африки и Латинской Америки", "Osiyo, Afrika va Lotin Amerikasi mamlakatlari taraqqiyotining asosiy yo'nalishlari"],
  sub: ["Деколонизация и Движение неприсоединения", "Dekolonizatsiya va Qo'shilmaslik harakati"],
  slides: [
    { type: "points", title: ["Пути развития", "Taraqqiyot yo'llari"], items: [
      { h: ["Капиталистический", "Kapitalistik"], t: ["Рынок и иностранные инвестиции (Южная Корея, Сингапур).", "Bozor va xorijiy investitsiyalar (Janubiy Koreya, Singapur)."] },
      { h: ["Социалистический", "Sotsialistik"], t: ["Опора на СССР (Куба, Вьетнам, Эфиопия).", "SSSRga tayanish (Kuba, Vyetnam, Efiopiya)."] },
      { h: ["Собственный", "O'ziga xos"], t: ["«Третий путь» — национальная модель (Индия, Египет).", "«Uchinchi yo'l» — milliy model (Hindiston, Misr)."] }
    ]},
    { type: "map", title: ["Неприсоединение", "Qo'shilmaslik"], steps: [
      { view: [-20, -20, 130, 50], year: "1955", text: ["Бандунгская конференция 29 стран Азии и Африки.", "Osiyo va Afrikaning 29 davlati Bandung konferensiyasi."], marks: [{ c: "bandung", t: ["Бандунг", "Bandung"] }] },
      { view: [-20, -20, 130, 50], year: "1961", text: ["Белград: Движение неприсоединения — Неру, Насер, Тито, Сукарно.", "Belgrad: Qo'shilmaslik harakati — Neru, Nosir, Tito, Sukarno."], marks: [{ c: "belgrad", t: ["Белград", "Belgrad"] }, { c: "dehli", t: ["Неру", "Neru"] }, { c: "qohira", t: ["Насер", "Nosir"] }] }
    ]},
    { type: "timeline", title: ["Деколонизация", "Dekolonizatsiya"], events: [
      { y: "1945–1949", t: ["Индонезия, Индия, Пакистан, Бирма", "Indoneziya, Hindiston, Pokiston, Birma"] },
      { y: "1960", t: ["«Год Африки» — 17 государств", "«Afrika yili» — 17 davlat"] },
      { y: "1975", t: ["Ангола и Мозамбик — конец португальской империи", "Angola va Mozambik — portugal imperiyasi tugashi"] }
    ]}
  ],
  recap: [
    { h: ["1955", "1955"], t: ["Бандунг.", "Bandung."] },
    { h: ["1960", "1960"], t: ["Год Африки.", "Afrika yili."] }
  ],
  qa: [
    { q: ["Что такое Движение неприсоединения?", "Qo'shilmaslik harakati nima?"], a: ["Страны, не вступившие ни в один из блоков «холодной войны».", "«Sovuq urush»ning hech bir blokiga kirmagan davlatlar."] },
    { q: ["Почему многие молодые страны остались бедными?", "Ko'p yosh davlatlar nega kambag'al qoldi?"], a: ["Сырьевая экономика, долги, конфликты, коррупция.", "Xomashyo iqtisodiyoti, qarzlar, nizolar, korrupsiya."] }
  ],
  quiz: [
    { q: ["«Год Африки»:", "«Afrika yili»:"], o: ["1955", "1957", "1960", "1975"], a: 2 },
    { q: ["Движение неприсоединения оформилось в…", "Qo'shilmaslik harakati qayerda shakllandi?"], o: [["Белграде", "Belgrad"], ["Бандунге", "Bandung"], ["Каире", "Qohira"], ["Дели", "Dehli"]], a: 0 }
  ],
  cards: [
    { f: ["Деколонизация", "Dekolonizatsiya"], b: ["Распад колониальных империй", "Mustamlaka imperiyalarining parchalanishi"] },
    { f: ["«Третий мир»", "«Uchinchi dunyo»"], b: ["Развивающиеся страны", "Rivojlanayotgan mamlakatlar"] }
  ],
  homework: ["Какой путь развития оказался успешнее?", "Qaysi taraqqiyot yo'li muvaffaqiyatliroq bo'ldi?"]
},
{
  id: 25, num: "25",
  title: ["Япония, Китай и Южная Корея: синтез азиатских ценностей и западных методов", "Yaponiya, Xitoy va Janubiy Koreya: Osiyo qadriyatlari va G'arb usullarining uyg'unligi"],
  sub: ["Азиатские «чудеса»", "Osiyo «mo'jizalari»"],
  slides: [
    { type: "timeline", title: ["Китай", "Xitoy"], events: [
      { y: "1.10.1949", t: ["Мао Цзэдун провозгласил КНР", "Mao Szedun XXRni e'lon qildi"] },
      { y: "1958–1962", t: ["«Большой скачок» — голод", "«Katta sakrash» — ochlik"] },
      { y: "1966–1976", t: ["«Культурная революция»", "«Madaniy inqilob»"] },
      { y: "1978", t: ["Дэн Сяопин: «реформы и открытость»", "Den Syaopin: «islohot va ochiqlik»"] }
    ]},
    { type: "points", title: ["Япония и Южная Корея", "Yaponiya va Janubiy Koreya"], items: [
      { h: ["Японское чудо", "Yapon mo'jizasi"], t: ["1950–1970-е: рост 10% в год; Sony, Toyota; качество и пожизненный найм.", "1950–1970-yillar: yiliga 10% o'sish; Sony, Toyota; sifat va umrbod ishga yollash."] },
      { h: ["Корейская война (1950–1953)", "Koreya urushi (1950–1953)"], t: ["Страна разделена по 38-й параллели.", "Mamlakat 38-parallel bo'yicha bo'lingan."] },
      { h: ["«Чудо на реке Ханган»", "«Xangan daryosidagi mo'jiza»"], t: ["Пак Чжон Хи: экспорт, Samsung, Hyundai.", "Pak Chjon Xi: eksport, Samsung, Hyundai."] }
    ]},
    { type: "map", title: ["Восточная Азия", "Sharqiy Osiyo"], steps: [
      { view: [100, 18, 145, 46], year: "1950–1953", text: ["Корейская война; граница по 38-й параллели.", "Koreya urushi; chegara 38-parallel bo'yicha."], marks: [{ c: "seul", t: ["Южная Корея", "Janubiy Koreya"] }, { c: "pxenyan", t: ["КНДР", "KXDR"] }] },
      { view: [100, 18, 145, 46], year: "1980", text: ["Особые экономические зоны Китая (Шэньчжэнь у Гонконга).", "Xitoyning maxsus iqtisodiy zonalari (Gonkong yonidagi Shenchjen)."], marks: [{ c: "gonkong", t: ["Шэньчжэнь", "Shenchjen"] }, { c: "shanxay", t: ["Шанхай", "Shanxay"] }, { c: "tokio", t: ["Токио", "Tokio"] }] }
    ]}
  ],
  recap: [
    { h: ["1949", "1949"], t: ["КНР.", "XXR."] },
    { h: ["1978", "1978"], t: ["Реформы Дэн Сяопина.", "Den Syaopin islohotlari."] }
  ],
  qa: [
    { q: ["В чём секрет азиатских «чудес»?", "Osiyo «mo'jizalari»ning siri nimada?"], a: ["Трудолюбие, образование, дисциплина, экспорт и западные технологии.", "Mehnatsevarlik, ta'lim, intizom, eksport va G'arb texnologiyalari."] },
    { q: ["Что сказал Дэн Сяопин о кошке?", "Den Syaopin mushuk haqida nima degan?"], a: ["«Неважно, какого цвета кошка, лишь бы ловила мышей».", "«Mushukning rangi muhim emas, sichqon tutsa bo'ldi»."] }
  ],
  quiz: [
    { q: ["КНР провозглашена в…", "XXR e'lon qilingan yil…"], o: ["1945", "1949", "1966", "1978"], a: 1 },
    { q: ["Корея разделена по…", "Koreya nima bo'yicha bo'lingan?"], o: [["38-й параллели", "38-parallel"], ["Амуру", "Amur"], ["Ялу", "Yalu"], ["экватору", "ekvator"]], a: 0 }
  ],
  cards: [
    { f: ["Особая экономическая зона", "Maxsus iqtisodiy zona"], b: ["Территория льгот для инвесторов", "Investorlar uchun imtiyozli hudud"] },
    { f: ["«Азиатские тигры»", "«Osiyo yo'lbarslari»"], b: ["Ю. Корея, Тайвань, Гонконг, Сингапур", "J. Koreya, Tayvan, Gonkong, Singapur"] }
  ],
  homework: ["Чему Узбекистан может научиться у Южной Кореи?", "O'zbekiston Janubiy Koreyadan nimani o'rganishi mumkin?"]
},
{
  id: 26, num: "26",
  title: ["Непростой путь к независимости Индии и Пакистана", "Hindiston va Pokistonning mustaqillikka og'ir yo'li"],
  sub: ["1947: раздел Британской Индии", "1947: Britaniya Hindistonining bo'linishi"],
  slides: [
    { type: "timeline", title: ["События", "Voqealar"], events: [
      { y: "14–15.08.1947", t: ["Независимость Пакистана и Индии; раздел — миграция 15 млн человек", "Pokiston va Hindiston mustaqilligi; bo'linish — 15 mln kishining ko'chishi"] },
      { y: "1948", t: ["Убийство Махатмы Ганди", "Maxatma Gandining o'ldirilishi"] },
      { y: "1947–1964", t: ["Неру — премьер-министр Индии", "Neru — Hindiston bosh vaziri"] },
      { y: "1966", t: ["Ташкентская встреча: Шастри и Айюб-хан подписали мир", "Toshkent uchrashuvi: Shastri va Ayubxon sulh imzoladi"] },
      { y: "1971", t: ["Восточный Пакистан стал Бангладеш", "Sharqiy Pokiston Bangladeshga aylandi"] }
    ]},
    { type: "map", title: ["Раздел 1947 г.", "1947-yilgi bo'linish"], steps: [
      { view: [58, 5, 96, 38], year: "1947", text: ["Индия (Дели) и Пакистан из двух частей: Западный (Карачи) и Восточный (Дакка).", "Hindiston (Dehli) va ikki qismdan iborat Pokiston: G'arbiy (Karachi) va Sharqiy (Dakka)."], marks: [{ c: "dehli", t: ["Индия", "Hindiston"] }, { c: "karachi", t: ["Пакистан", "Pokiston"] }, { c: "kalkutta", t: ["Бенгалия", "Bengaliya"] }] },
      { view: [58, 5, 96, 38], year: "1966", text: ["Ташкентская декларация завершила войну 1965 г.", "Toshkent deklaratsiyasi 1965-yilgi urushni yakunladi."], marks: [{ c: "toshkent", t: ["Ташкент, 1966", "Toshkent, 1966"] }] }
    ]},
    { type: "person", name: ["Джавахарлал Неру", "Javoharlal Neru"], years: "1889–1964", role: ["Первый премьер-министр Индии", "Hindistonning birinchi bosh vaziri"], look: { hat: "none", beard: "none", robe: "#f1ece0", robe2: "#d8d2c4", hair: "#9a9a9a" }, facts: [
      ["Соратник Ганди; 9 раз сидел в британских тюрьмах.", "Gandining safdoshi; ingliz qamoqxonalarida 9 marta o'tirgan."],
      ["Индустриализация, «зелёная революция», демократия.", "Industrlashtirish, «yashil inqilob», demokratiya."],
      ["Один из основателей Движения неприсоединения.", "Qo'shilmaslik harakati asoschilaridan biri."]
    ]}
  ],
  recap: [
    { h: ["1947", "1947"], t: ["Независимость и раздел.", "Mustaqillik va bo'linish."] },
    { h: ["1966", "1966"], t: ["Ташкентская встреча.", "Toshkent uchrashuvi."] }
  ],
  qa: [
    { q: ["Почему Британская Индия разделилась на два государства?", "Britaniya Hindistoni nega ikki davlatga bo'lindi?"], a: ["Противоречия индусов и мусульман; Мусульманская лига (Джинна) требовала своё государство.", "Hindu va musulmonlar ziddiyati; Musulmon ligasi (Jinna) o'z davlatini talab qildi."] },
    { q: ["Чем знаменит Ташкент 1966 г.?", "1966-yilgi Toshkent nima bilan mashhur?"], a: ["Здесь лидеры Индии и Пакистана подписали мир.", "Bu yerda Hindiston va Pokiston rahbarlari sulh imzolagan."] }
  ],
  quiz: [
    { q: ["Основатель Пакистана:", "Pokiston asoschisi:"], o: [["Мухаммад Али Джинна", "Muhammad Ali Jinna"], ["Неру", "Neru"], ["Ганди", "Gandi"], ["Айюб-хан", "Ayubxon"]], a: 0 },
    { q: ["Бангладеш образована в…", "Bangladesh tashkil topgan yil…"], o: ["1947", "1966", "1971", "1975"], a: 2 }
  ],
  cards: [
    { f: ["Мусульманская лига", "Musulmon ligasi"], b: ["Партия Джинны", "Jinna partiyasi"] },
    { f: ["Кашмир", "Kashmir"], b: ["Спорная область", "Bahsli hudud"] }
  ],
  homework: ["Почему встреча 1966 г. прошла в Ташкенте?", "1966-yilgi uchrashuv nega Toshkentda bo'lgan?"]
},
{
  id: 27, num: "27",
  title: ["Турция, Иран и Афганистан: религиозные ценности и проблемы современной цивилизации", "Turkiya, Eron va Afg'oniston: diniy qadriyatlar va zamonaviy sivilizatsiya muammolari"],
  sub: ["Три разных пути", "Uch xil yo'l"],
  slides: [
    { type: "points", title: ["Турция", "Turkiya"], items: [
      { h: ["Многопартийность", "Ko'ppartiyaviylik"], t: ["С 1946 г.; вступила в НАТО (1952).", "1946-yildan; NATOga kirgan (1952)."] },
      { h: ["Перевороты", "To'ntarishlar"], t: ["Армия вмешивалась в 1960, 1971, 1980 гг.", "Armiya 1960, 1971, 1980-yillarda aralashgan."] },
      { h: ["Тургут Озал", "Turgut O'zal"], t: ["1980-е: рыночные реформы, рост экспорта.", "1980-yillar: bozor islohotlari, eksport o'sishi."] }
    ]},
    { type: "timeline", title: ["Иран", "Eron"], events: [
      { y: "1951–1953", t: ["Мосаддык национализировал нефть; свергнут", "Musaddiq neftni milliylashtirdi; ag'darildi"] },
      { y: "1963", t: ["«Белая революция» шаха Мохаммеда Резы", "Shoh Muhammad Rizoning «Oq inqilobi»"] },
      { y: "1979", t: ["Исламская революция — аятолла Хомейни", "Islom inqilobi — oyatulloh Xumayniy"] },
      { y: "1980–1988", t: ["Ирано-иракская война", "Eron-Iroq urushi"] }
    ]},
    { type: "map", title: ["Афганистан", "Afg'oniston"], steps: [
      { view: [55, 25, 80, 42], year: "1973", text: ["Свержение монархии Захир-шаха.", "Zohirshoh monarxiyasining ag'darilishi."], marks: [{ c: "kobul", t: ["Кабул", "Kobul"] }] },
      { view: [55, 25, 80, 42], year: "1979–1989", text: ["Ввод советских войск через Термез; война унесла около 1 млн афганцев.", "Sovet qo'shinlarining Termiz orqali kiritilishi; urush 1 mlnga yaqin afg'onning hayotiga zomin bo'ldi."], routes: [["termiz", "kobul"]], battles: [{ c: "kobul" }] },
      { view: [55, 25, 80, 42], year: "15.02.1989", text: ["Последние советские войска ушли через мост Дружбы в Термезе.", "So'nggi sovet qo'shinlari Termizdagi Do'stlik ko'prigidan chiqib ketdi."], marks: [{ c: "termiz", t: ["Мост Дружбы", "Do'stlik ko'prigi"] }] }
    ]}
  ],
  recap: [
    { h: ["1979", "1979"], t: ["Исламская революция; ввод войск в Афганистан.", "Islom inqilobi; Afg'onistonga qo'shin kiritilishi."] },
    { h: ["1989", "1989"], t: ["Вывод войск.", "Qo'shinlarning olib chiqilishi."] }
  ],
  qa: [
    { q: ["Почему «белая революция» шаха провалилась?", "Shohning «oq inqilobi» nega muvaffaqiyatsiz bo'ldi?"], a: ["Быстрая вестернизация без свобод, коррупция, недовольство духовенства.", "Erkinliksiz tez g'arblashtirish, korrupsiya, ruhoniylar noroziligi."] },
    { q: ["Как афганская война затронула Узбекистан?", "Afg'on urushi O'zbekistonga qanday ta'sir qildi?"], a: ["Тысячи призывников из Узбекистана воевали, многие погибли.", "O'zbekistondan minglab chaqiriluvchilar urushdi, ko'pi halok bo'ldi."] }
  ],
  quiz: [
    { q: ["Исламская революция в Иране:", "Erondagi Islom inqilobi:"], o: ["1953", "1963", "1979", "1988"], a: 2 },
    { q: ["Турция вступила в НАТО в…", "Turkiya NATOga kirgan yil…"], o: ["1946", "1952", "1960", "1980"], a: 1 }
  ],
  cards: [
    { f: ["Аятолла", "Oyatulloh"], b: ["Высший шиитский богослов", "Oliy shia ulamosi"] },
    { f: ["Моджахеды", "Mujohidlar"], b: ["Афганские повстанцы", "Afg'on qo'zg'olonchilari"] }
  ],
  homework: ["Сравнить пути Турции и Ирана.", "Turkiya va Eron yo'llarini taqqoslash."]
},
{
  id: 28, num: "28",
  title: ["Сирия, Ирак и страны Юго-Западной Азии", "Suriya, Iroq va Janubi-G'arbiy Osiyo mamlakatlari"],
  sub: ["Израиль, арабо-израильские войны, нефть", "Isroil, arab-isroil urushlari, neft"],
  slides: [
    { type: "timeline", title: ["Ближний Восток", "Yaqin Sharq"], events: [
      { y: "1946", t: ["Независимость Сирии", "Suriya mustaqilligi"] },
      { y: "1948", t: ["Создание Израиля; первая арабо-израильская война", "Isroilning tashkil topishi; birinchi arab-isroil urushi"] },
      { y: "1956", t: ["Суэцкий кризис: Насер национализировал канал", "Suvaysh inqirozi: Nosir kanalni milliylashtirdi"] },
      { y: "1967", t: ["«Шестидневная война»", "«Olti kunlik urush»"] },
      { y: "1973", t: ["Война Судного дня; нефтяное эмбарго ОПЕК", "Qiyomat kuni urushi; OPEK neft embargosi"] },
      { y: "1990–1991", t: ["Ирак захватил Кувейт — «Буря в пустыне»", "Iroq Quvaytni bosib oldi — «Cho'l bo'roni»"] }
    ]},
    { type: "map", title: ["Очаги конфликтов", "Nizo o'choqlari"], steps: [
      { view: [28, 20, 60, 40], year: "1967", text: ["Израиль занял Синай, Голаны, Западный берег, Газу.", "Isroil Sinay, Golan, G'arbiy sohil, G'azoni egalladi."], marks: [{ c: "telaviv", t: ["Израиль", "Isroil"] }, { c: "quddus", t: ["Иерусалим", "Quddus"] }, { c: "damashq", t: ["Сирия", "Suriya"] }] },
      { view: [28, 20, 60, 40], year: "1980–1988", text: ["Ирано-иракская война — около 1 млн погибших.", "Eron-Iroq urushi — 1 mlnga yaqin halok bo'lgan."], battles: [{ c: "bagdod" }] },
      { view: [28, 20, 60, 40], year: "1991", text: ["Коалиция ООН освободила Кувейт.", "BMT koalitsiyasi Quvaytni ozod qildi."], battles: [{ c: "quvayt" }] }
    ]},
    { type: "points", title: ["Нефть", "Neft"], items: [
      { h: ["ОПЕК (1960)", "OPEK (1960)"], t: ["Иран, Ирак, Кувейт, Саудовская Аравия, Венесуэла.", "Eron, Iroq, Quvayt, Saudiya Arabistoni, Venesuela."] },
      { h: ["Партия Баас", "Baas partiyasi"], t: ["Правила в Сирии (Асад) и Ираке (Саддам Хусейн).", "Suriya (Asad) va Iroqda (Saddam Husayn) hukmronlik qilgan."] }
    ]}
  ],
  recap: [
    { h: ["1948", "1948"], t: ["Израиль.", "Isroil."] },
    { h: ["1960", "1960"], t: ["ОПЕК.", "OPEK."] }
  ],
  qa: [
    { q: ["Почему Ближний Восток — «горячая точка»?", "Yaqin Sharq nega «qaynoq nuqta»?"], a: ["Нефть, святыни трёх религий, споры о земле и границах.", "Neft, uch din muqaddas joylari, yer va chegaralar haqidagi nizolar."] },
    { q: ["Что такое нефтяное эмбарго 1973 г.?", "1973-yilgi neft embargosi nima?"], a: ["Арабы прекратили продажу нефти Западу — цены выросли вчетверо.", "Arablar G'arbga neft sotishni to'xtatdi — narxlar to'rt baravar oshdi."] }
  ],
  quiz: [
    { q: ["«Шестидневная война»:", "«Olti kunlik urush»:"], o: ["1948", "1956", "1967", "1973"], a: 2 },
    { q: ["ОПЕК создана в…", "OPEK tuzilgan yil…"], o: ["1948", "1960", "1973", "1980"], a: 1 }
  ],
  cards: [
    { f: ["ОПЕК", "OPEK"], b: ["Организация стран-экспортёров нефти", "Neft eksport qiluvchi davlatlar tashkiloti"] },
    { f: ["Насер", "Nosir"], b: ["Президент Египта, лидер арабов", "Misr prezidenti, arablar yetakchisi"] }
  ],
  homework: ["Карта конфликтов Ближнего Востока.", "Yaqin Sharq nizolari xaritasi."]
},
{
  id: 29, num: "29",
  title: ["Национальные реформы и другие пути развития в Латинской Америке", "Lotin Amerikasida milliy islohotlar va boshqa taraqqiyot yo'llari"],
  sub: ["Перон, Кастро, Альенде, Пиночет", "Peron, Kastro, Alyende, Pinochet"],
  slides: [
    { type: "timeline", title: ["Главные события", "Asosiy voqealar"], events: [
      { y: "1946–1955", t: ["Аргентина: Хуан Перон — «перонизм»", "Argentina: Xuan Peron — «peronizm»"] },
      { y: "1.01.1959", t: ["Кубинская революция — Фидель Кастро", "Kuba inqilobi — Fidel Kastro"] },
      { y: "1970", t: ["Чили: президент-социалист Альенде", "Chili: sotsialist prezident Alyende"] },
      { y: "1973", t: ["Переворот Пиночета", "Pinochet to'ntarishi"] },
      { y: ["1980-е", "1980-yillar"], t: ["Возврат к демократии в Аргентине, Бразилии, Чили", "Argentina, Braziliya, Chilida demokratiyaga qaytish"] }
    ]},
    { type: "map", title: ["Латинская Америка", "Lotin Amerikasi"], steps: [
      { view: [-110, -56, -30, 30], year: "1959", text: ["Куба — первая социалистическая страна Америки.", "Kuba — Amerikaning birinchi sotsialistik davlati."], marks: [{ c: "gavana", t: ["Гавана", "Gavana"] }] },
      { view: [-110, -56, -30, 30], year: "1973", text: ["Сантьяго: армия Пиночета свергла Альенде.", "Santyago: Pinochet armiyasi Alyendeni ag'dardi."], battles: [{ c: "santyago" }] },
      { view: [-110, -56, -30, 30], year: "1960", text: ["Бразилия перенесла столицу в новый город Бразилиа.", "Braziliya poytaxtni yangi Braziliya shahriga ko'chirdi."], marks: [{ c: "braziliya", t: ["Бразилиа", "Braziliya"] }, { c: "buenosayres", t: ["Аргентина", "Argentina"] }] }
    ]},
    { type: "points", title: ["Модели развития", "Taraqqiyot modellari"], items: [
      { h: ["Импортозамещение", "Importni almashtirish"], t: ["Создание своей промышленности вместо ввоза.", "Import o'rniga o'z sanoatini yaratish."] },
      { h: ["Военные режимы", "Harbiy tuzumlar"], t: ["Хунты 1960–1980-х, репрессии.", "1960–1980-yillar xuntalari, qatag'onlar."] },
      { h: ["Долговой кризис", "Qarz inqirozi"], t: ["1980-е — «потерянное десятилетие».", "1980-yillar — «yo'qotilgan o'n yillik»."] }
    ]}
  ],
  recap: [
    { h: ["1959", "1959"], t: ["Кубинская революция.", "Kuba inqilobi."] },
    { h: ["1973", "1973"], t: ["Переворот в Чили.", "Chilida to'ntarish."] }
  ],
  qa: [
    { q: ["Что такое хунта?", "Xunta nima?"], a: ["Группа военных, захватившая власть.", "Hokimiyatni egallagan harbiylar guruhi."] },
    { q: ["Почему 1980-е — «потерянное десятилетие»?", "1980-yillar nega «yo'qotilgan o'n yillik»?"], a: ["Огромные долги, инфляция, падение уровня жизни.", "Ulkan qarzlar, inflyatsiya, turmush darajasining tushishi."] }
  ],
  quiz: [
    { q: ["Лидер Кубинской революции:", "Kuba inqilobi yetakchisi:"], o: [["Фидель Кастро", "Fidel Kastro"], ["Перон", "Peron"], ["Альенде", "Alyende"], ["Пиночет", "Pinochet"]], a: 0 },
    { q: ["Переворот Пиночета — в…", "Pinochet to'ntarishi — qayerda?"], o: [["Чили", "Chili"], ["Аргентине", "Argentina"], ["Бразилии", "Braziliya"], ["Перу", "Peru"]], a: 0 }
  ],
  cards: [
    { f: ["Хунта", "Xunta"], b: ["Военное правительство", "Harbiy hukumat"] },
    { f: ["Перонизм", "Peronizm"], b: ["Популистская политика Перона", "Peronning populistik siyosati"] }
  ],
  homework: ["Сравнить пути Кубы и Чили.", "Kuba va Chili yo'llarini taqqoslash."]
},
{
  id: 30, num: "30",
  title: ["Проблемы независимости, бедности и развития в Африке", "Afrikada mustaqillik, qashshoqlik va taraqqiyot muammolari"],
  sub: ["От Нкрумы до Манделы", "Nkrumadan Mandelagacha"],
  slides: [
    { type: "timeline", title: ["Освобождение", "Ozodlik"], events: [
      { y: "1957", t: ["Гана (Кваме Нкрума) — первая независимая страна Тропической Африки", "Gana (Kvame Nkruma) — Tropik Afrikaning birinchi mustaqil davlati"] },
      { y: "1960", t: ["«Год Африки» — 17 государств", "«Afrika yili» — 17 davlat"] },
      { y: "1962", t: ["Алжир после 8 лет войны", "8 yillik urushdan keyin Jazoir"] },
      { y: "1963", t: ["Организация африканского единства (Аддис-Абеба)", "Afrika birligi tashkiloti (Addis-Abeba)"] },
      { y: "1990–1994", t: ["Мандела освобождён (1990), конец апартеида, Мандела — президент (1994)", "Mandela ozod qilindi (1990), aparteid tugadi, Mandela — prezident (1994)"] }
    ]},
    { type: "person", name: ["Нельсон Мандела", "Nelson Mandela"], years: "1918–2013", role: ["Борец с апартеидом, президент ЮАР", "Aparteidga qarshi kurashchi, JAR prezidenti"], look: { hat: "none", beard: "none", robe: "#3a5a3a", robe2: "#d4af37", hair: "#d8d2c4", old: true }, facts: [
      ["27 лет в тюрьме, из них 18 — на острове Роббен.", "27 yil qamoqda, shundan 18 yili — Robben orolida."],
      ["Выбрал примирение, а не месть.", "Qasos emas, yarashuvni tanlagan."],
      ["Нобелевская премия мира (1993).", "Nobel tinchlik mukofoti (1993)."]
    ]},
    { type: "points", title: ["Проблемы", "Muammolar"], items: [
      { h: ["Бедность", "Qashshoqlik"], t: ["Сырьевая экономика, голод в Сахеле и Эфиопии.", "Xomashyo iqtisodiyoti, Sahel va Efiopiyada ochlik."] },
      { h: ["Конфликты", "Nizolar"], t: ["Гражданские войны: Конго, Нигерия (Биафра), Ангола.", "Fuqarolar urushlari: Kongo, Nigeriya (Biafra), Angola."] },
      { h: ["Апартеид", "Aparteid"], t: ["ЮАР: законы раздельной жизни белых и чёрных (1948–1994).", "JAR: oqlar va qoralarning alohida yashash qonunlari (1948–1994)."] }
    ]}
  ],
  recap: [
    { h: ["1957", "1957"], t: ["Гана.", "Gana."] },
    { h: ["1994", "1994"], t: ["Мандела — президент.", "Mandela — prezident."] }
  ],
  qa: [
    { q: ["Что такое апартеид?", "Aparteid nima?"], a: ["Система расового разделения в ЮАР.", "JARdagi irqiy ajratish tizimi."] },
    { q: ["Почему независимость не принесла сразу благополучия?", "Mustaqillik nega darhol farovonlik keltirmadi?"], a: ["Колониальное наследие, нехватка кадров, войны и коррупция.", "Mustamlaka merosi, kadrlar yetishmasligi, urushlar va korrupsiya."] }
  ],
  quiz: [
    { q: ["Первая независимая страна Тропической Африки:", "Tropik Afrikaning birinchi mustaqil davlati:"], o: [["Гана", "Gana"], ["Нигерия", "Nigeriya"], ["Кения", "Keniya"], ["Конго", "Kongo"]], a: 0 },
    { q: ["Сколько лет Мандела провёл в тюрьме?", "Mandela qamoqda necha yil o'tirgan?"], o: ["10", "18", "27", "35"], a: 2 }
  ],
  cards: [
    { f: ["ОАЕ", "ABT"], b: ["Организация африканского единства (1963)", "Afrika birligi tashkiloti (1963)"] },
    { f: ["Нкрума", "Nkruma"], b: ["Первый президент Ганы", "Gananing birinchi prezidenti"] }
  ],
  homework: ["Эссе «Уроки Нельсона Манделы».", "«Nelson Mandela saboqlari» essesi."]
},
{
  id: 31, num: "31",
  title: ["Развитие науки и культуры во второй половине XX века", "XX asrning ikkinchi yarmida fan va madaniyat taraqqiyoti"],
  sub: ["Атом, космос, компьютер", "Atom, koinot, kompyuter"],
  slides: [
    { type: "timeline", title: ["Научные прорывы", "Ilmiy yutuqlar"], events: [
      { y: "1953", t: ["Структура ДНК (Уотсон и Крик)", "DNK tuzilishi (Uotson va Krik)"] },
      { y: "1954", t: ["Первая атомная электростанция (Обнинск)", "Birinchi atom elektr stansiyasi (Obninsk)"] },
      { y: "4.10.1957", t: ["Первый искусственный спутник Земли", "Yerning birinchi sun'iy yo'ldoshi"] },
      { y: "12.04.1961", t: ["Юрий Гагарин — первый человек в космосе", "Yuriy Gagarin — koinotdagi birinchi inson"] },
      { y: "1969", t: ["Человек на Луне; рождение сети ARPANET", "Inson Oyda; ARPANET tarmog'i tug'ildi"] },
      { y: "1981–1991", t: ["Персональный компьютер IBM; Всемирная паутина (WWW)", "IBM shaxsiy kompyuteri; Butunjahon o'rgimchak to'ri (WWW)"] }
    ]},
    { type: "relic", kind: "astrolab", name: ["Спутник-1", "Sputnik-1"], what: ["4 октября 1957", "1957-yil 4-oktabr"], facts: [
      ["Шар диаметром 58 см и весом 83,6 кг с 4 антеннами.", "Diametri 58 sm, og'irligi 83,6 kg, 4 antennali shar."],
      ["Его сигнал «бип-бип» слышал весь мир.", "Uning «bip-bip» signalini butun dunyo eshitgan."],
      ["Начало космической эры и «космической гонки».", "Kosmik era va «kosmik poyga» boshlanishi."]
    ]},
    { type: "points", title: ["Культура", "Madaniyat"], items: [
      { h: ["Литература", "Adabiyot"], t: ["Габриэль Гарсиа Маркес, Чингиз Айтматов; узбекские — Абдулла Кадыри, Айбек, Абдулла Арипов.", "Gabriel Garsia Markes, Chingiz Aytmatov; o'zbek — Abdulla Qodiriy, Oybek, Abdulla Oripov."] },
      { h: ["Массовая культура", "Ommaviy madaniyat"], t: ["Телевидение, рок-музыка, кино-блокбастеры.", "Televideniye, rok-musiqa, kino-blokbasterlar."] },
      { h: ["Глобальные угрозы", "Global xavflar"], t: ["Ядерное оружие, экология, Чернобыль, Арал.", "Yadro quroli, ekologiya, Chernobil, Orol."] }
    ]}
  ],
  recap: [
    { h: ["1957", "1957"], t: ["Спутник.", "Sputnik."] },
    { h: ["1961", "1961"], t: ["Гагарин.", "Gagarin."] }
  ],
  qa: [
    { q: ["Какое открытие XX века изменило жизнь больше всего?", "XX asrning qaysi kashfiyoti hayotni eng ko'p o'zgartirdi?"], a: ["Компьютер и интернет — информационная революция.", "Kompyuter va internet — axborot inqilobi."] },
    { q: ["Чем опасен научный прогресс?", "Ilmiy taraqqiyot nimasi bilan xavfli?"], a: ["Ядерное оружие, экологические катастрофы.", "Yadro quroli, ekologik halokatlar."] }
  ],
  quiz: [
    { q: ["Первый спутник запущен в…", "Birinchi sun'iy yo'ldosh uchirilgan yil…"], o: ["1953", "1957", "1961", "1969"], a: 1 },
    { q: ["Структуру ДНК открыли…", "DNK tuzilishini kashf etganlar…"], o: [["Уотсон и Крик", "Uotson va Krik"], ["Кюри", "Kyuri"], ["Эйнштейн", "Eynshteyn"], ["Флеминг", "Fleming"]], a: 0 }
  ],
  cards: [
    { f: ["ДНК", "DNK"], b: ["Носитель наследственности", "Irsiyat tashuvchisi"] },
    { f: ["WWW", "WWW"], b: ["Всемирная паутина (1991)", "Butunjahon o'rgimchak to'ri (1991)"] }
  ],
  match: [[["Спутник", "Sputnik"], ["1957", "1957"]], [["Гагарин", "Gagarin"], ["1961", "1961"]], [["Луна", "Oy"], ["1969", "1969"]], [["ДНК", "DNK"], ["1953", "1953"]]],
  homework: ["Какое изобретение XX века вы бы взяли в будущее?", "XX asrning qaysi ixtirosini kelajakka olib ketgan bo'lardingiz?"]
}
);
