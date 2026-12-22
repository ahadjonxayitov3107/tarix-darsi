// 8-sinf. Jahon tarixi — III bob: ijtimoiy-iqtisodiy va madaniy hayot
COURSES["8-jahon"].topics.push(
{
  id: 19, num: "19",
  title: ["Повседневная жизнь населения средневековой Европы", "O'rta asrlar Yevropasi aholisining kundalik hayoti"],
  sub: ["Замок, деревня, город и «Чёрная смерть»", "Qasr, qishloq, shahar va «Qora o'lim»"],
  slides: [
    { type: "relic", kind: "qala", name: ["Рыцарский замок", "Ritsar qasri"], what: ["Жилище феодала", "Feodal uyi"], facts: [
      ["Ров с водой, подъёмный мост, донжон — главная башня.", "Suvli xandaq, ko'tarma ko'prik, donjon — bosh minora."],
      ["Внутри было холодно и темно: окна узкие, отопление — камин.", "Ichi sovuq va qorong'i: derazalar tor, isitish — kamin."],
      ["Рыцарь с 7 лет — паж, с 14 — оруженосец, в 21 — посвящение.", "Ritsar 7 yoshdan — paj, 14 dan — qurolbardor, 21 da — ritsarlikka bag'ishlanish."]
    ]},
    { type: "points", title: ["Жизнь крестьянина", "Dehqon hayoti"], items: [
      { h: ["Барщина и оброк", "Barshchina va obrok"], t: ["Работа на поле господина и подать продуктами или деньгами.", "Xo'jayin dalasida ishlash va mahsulot yoki pul bilan to'lov."] },
      { h: ["Трёхполье", "Uch dalalik"], t: ["Озимые, яровые и пар — урожай вырос.", "Kuzgi, bahorgi va shudgor — hosil oshdi."] },
      { h: ["Еда", "Taom"], t: ["Хлеб, каша, горох, капуста; мясо — по праздникам.", "Non, bo'tqa, no'xat, karam; go'sht — bayramlarda."] }
    ]},
    { type: "timeline", title: ["«Чёрная смерть»", "«Qora o'lim»"], events: [
      { y: "1347", t: ["Чума пришла из Каффы в Крыму на генуэзских кораблях", "Vabo Qrimdagi Kaffadan genuyaliklar kemalarida keldi"] },
      { y: "1348–1350", t: ["Эпидемия охватила всю Европу", "Epidemiya butun Yevropani qamrab oldi"] },
      { y: ["Итог", "Natija"], t: ["Погибла треть населения Европы — около 25 млн человек", "Yevropa aholisining uchdan biri — 25 mln ga yaqin odam halok bo'ldi"] }
    ]}
  ],
  recap: [
    { h: ["Донжон", "Donjon"], t: ["Главная башня замка.", "Qasr bosh minorasi."] },
    { h: ["1347", "1347"], t: ["Начало чумы.", "Vabo boshlanishi."] }
  ],
  qa: [
    { q: ["Как чума изменила жизнь крестьян?", "Vabo dehqonlar hayotini qanday o'zgartirdi?"], a: ["Рабочих рук стало мало — крестьяне требовали больше свобод.", "Ishchi qo'l kamaydi — dehqonlar ko'proq erkinlik talab qildi."] },
    { q: ["Кто такой оруженосец?", "Qurolbardor kim?"], a: ["Юноша, который служит рыцарю и учится военному делу.", "Ritsarga xizmat qilib, harbiy ishni o'rganadigan yigit."] }
  ],
  quiz: [
    { q: ["Главная башня замка:", "Qasrning bosh minorasi:"], o: [["Донжон", "Donjon"], ["Ратуша", "Ratusha"], ["Собор", "Sobor"], ["Арсенал", "Arsenal"]], a: 0 },
    { q: ["Сколько людей Европы унесла чума?", "Vabo Yevropada qancha odamni olib ketdi?"], o: [["Десятую часть", "O'ndan birini"], ["Треть", "Uchdan birini"], ["Половину", "Yarmini"], ["Всех", "Hammasini"]], a: 1 }
  ],
  cards: [
    { f: ["Барщина", "Barshchina"], b: ["Работа на господина", "Xo'jayin uchun ishlash"] },
    { f: ["Турнир", "Turnir"], b: ["Рыцарские состязания", "Ritsarlar musobaqasi"] }
  ],
  homework: ["Один день из жизни крестьянина или рыцаря.", "Dehqon yoki ritsar hayotidan bir kun."]
},
{
  id: 20, num: "20",
  title: ["Особенности экономического развития Европы XIII–XV веков", "XIII–XV asrlarda Yevropa iqtisodiy taraqqiyoti"],
  sub: ["Цехи, ярмарки, банки, мануфактуры", "Sexlar, yarmarkalar, banklar, manufakturalar"],
  slides: [
    { type: "points", title: ["Город и ремесло", "Shahar va hunarmandchilik"], items: [
      { h: ["Цех", "Sex"], t: ["Союз мастеров одной профессии; строгие правила качества.", "Bir kasb ustalari ittifoqi; sifatning qat'iy qoidalari."] },
      { h: ["Мастер, подмастерье, ученик", "Usta, shogird-yordamchi, shogird"], t: ["Чтобы стать мастером — «шедевр».", "Usta bo'lish uchun — «shedevr»."] },
      { h: ["Мануфактура", "Manufaktura"], t: ["С XIV в. в Италии и Фландрии: разделение труда, наёмные работники.", "XIV asrdan Italiya va Flandriyada: mehnat taqsimoti, yollanma ishchilar."] }
    ]},
    { type: "map", title: ["Торговые пути Европы", "Yevropa savdo yo'llari"], steps: [
      { view: [-8, 36, 36, 60], year: "XIII", text: ["Ярмарки Шампани соединяли Италию и Фландрию.", "Shampan yarmarkalari Italiya va Flandriyani bog'lagan."], routes: [["genuya", "lion", "parij", "brugge"]] },
      { view: [-8, 36, 36, 60], year: "XIV–XV", text: ["Северный путь — Ганза; южный — Венеция и Генуя.", "Shimoliy yo'l — Ganza; janubiy — Venetsiya va Genuya."], routes: [["london", "brugge", "lyubek", "novgorod"], ["venetsiya", "konstantinopol"]] }
    ]},
    { type: "relic", kind: "dukon", name: ["Банк и вексель", "Bank va veksel"], what: ["Италия, XIII–XV вв.", "Italiya, XIII–XV asrlar"], facts: [
      ["«Банк» — от итальянского banco, скамья менялы.", "«Bank» — italyancha banco, sarrof kursisidan."],
      ["Вексель позволял не возить мешки монет по опасным дорогам.", "Veksel xavfli yo'llarda qop-qop tanga tashimaslikka imkon bergan."],
      ["Двойная бухгалтерия (Лука Пачоли, 1494).", "Ikki yoqlama buxgalteriya (Luka Pacholi, 1494)."]
    ]}
  ],
  recap: [
    { h: ["Цех", "Sex"], t: ["Союз ремесленников.", "Hunarmandlar ittifoqi."] },
    { h: ["Вексель", "Veksel"], t: ["Долговая расписка.", "Qarz tilxati."] }
  ],
  qa: [
    { q: ["Чем мануфактура отличается от цеха?", "Manufaktura sexdan nimasi bilan farq qiladi?"], a: ["Разделение труда и наёмные рабочие вместо семейной мастерской.", "Oilaviy ustaxona o'rniga mehnat taqsimoti va yollanma ishchilar."] },
    { q: ["Почему ярмарки были важны?", "Yarmarkalar nega muhim edi?"], a: ["Купцы из разных стран обменивались товарами и деньгами.", "Turli yurt savdogarlari mol va pul almashardi."] }
  ],
  quiz: [
    { q: ["Слово «банк» происходит от…", "«Bank» so'zi kelib chiqqan…"], o: [["скамьи менялы", "sarrof kursisi"], ["мешка", "qop"], ["дома", "uy"], ["монеты", "tanga"]], a: 0 },
    { q: ["Знаменитые ярмарки XIII в. были в…", "XIII asrning mashhur yarmarkalari…"], o: [["Шампани", "Shampanda"], ["Сицилии", "Sitsiliyada"], ["Шотландии", "Shotlandiyada"], ["Литве", "Litvada"]], a: 0 }
  ],
  cards: [
    { f: ["Шедевр", "Shedevr"], b: ["Работа на звание мастера", "Usta unvoni uchun ish"] },
    { f: ["Огораживание", "O'rab olish"], b: ["Захват общинных земель под пастбища (Англия)", "Jamoa yerlarini yaylov uchun egallash (Angliya)"] }
  ],
  homework: ["Схема «Цех и мануфактура».", "«Sex va manufaktura» chizmasi."]
},
{
  id: 21, num: "21",
  title: ["Экономическая жизнь народов Азии, Африки и Америки", "Osiyo, Afrika va Amerika xalqlarining iqtisodiy hayoti"],
  sub: ["Шёлк, пряности, золото, кукуруза", "Ipak, ziravor, oltin, makkajo'xori"],
  slides: [
    { type: "map", title: ["Торговля Востока", "Sharq savdosi"], steps: [
      { view: [25, -10, 125, 50], year: "XIII–XIV", text: ["Великий шёлковый путь при монголах — безопасен «от Китая до Крыма».", "Mo'g'ullar davrida Buyuk ipak yo'li — «Xitoydan Qrimgacha» xavfsiz."], routes: [["pekin", "samarqand", "saroy", "konstantinopol"]] },
      { view: [25, -10, 125, 50], year: "XIV–XV", text: ["Морской путь пряностей: Индия — Аравия — Египет.", "Ziravorlar dengiz yo'li: Hindiston — Arabiston — Misr."], routes: [["kalikut", "aden", "qohira", "iskandariya"]] }
    ]},
    { type: "relic", kind: "qogoz", name: ["Бумажные деньги Китая", "Xitoyning qog'oz puli"], what: ["Цзяоцзы, XI–XIV вв.", "Szyaoszi, XI–XIV asrlar"], facts: [
      ["Первые в мире бумажные деньги — при Сун.", "Dunyodagi birinchi qog'oz pul — Sun davrida."],
      ["Марко Поло удивлялся: хан «делает деньги из коры».", "Marko Polo hayron bo'lgan: xon «po'stloqdan pul yasaydi»."],
      ["Подделка каралась смертью.", "Qalbakilashtirish o'lim bilan jazolangan."]
    ]},
    { type: "points", title: ["Хозяйство", "Xo'jalik"], items: [
      { h: ["Азия", "Osiyo"], t: ["Рис, шёлк, фарфор, хлопок, пряности.", "Guruch, ipak, chinni, paxta, ziravorlar."] },
      { h: ["Африка", "Afrika"], t: ["Золото, соль, слоновая кость.", "Oltin, tuz, fil suyagi."] },
      { h: ["Америка", "Amerika"], t: ["Кукуруза, картофель, какао-бобы как деньги у ацтеков.", "Makkajo'xori, kartoshka, atsteklarda pul o'rnidagi kakao donlari."] }
    ]}
  ],
  recap: [
    { h: ["Шёлковый путь", "Ipak yo'li"], t: ["Сухопутная торговля.", "Quruqlik savdosi."] },
    { h: ["Пряности", "Ziravorlar"], t: ["Морская торговля.", "Dengiz savdosi."] }
  ],
  qa: [
    { q: ["Почему пряности были так дороги в Европе?", "Ziravorlar Yevropada nega juda qimmat edi?"], a: ["Шли через многих посредников за тысячи километров.", "Minglab km dan ko'plab vositachilar orqali kelgan."] },
    { q: ["Что служило деньгами у ацтеков?", "Atsteklarda nima pul vazifasini o'tagan?"], a: ["Какао-бобы и хлопковые ткани.", "Kakao donlari va paxta matolari."] }
  ],
  quiz: [
    { q: ["Первые бумажные деньги появились в…", "Birinchi qog'oz pul paydo bo'lgan…"], o: [["Китае", "Xitoyda"], ["Индии", "Hindistonda"], ["Италии", "Italiyada"], ["Египте", "Misrda"]], a: 0 },
    { q: ["Через Сахару везли на юг…", "Sahro orqali janubga olib borilgan…"], o: [["соль", "tuz"], ["золото", "oltin"], ["шёлк", "ipak"], ["рис", "guruch"]], a: 0 }
  ],
  cards: [
    { f: ["Фарфор", "Chinni"], b: ["Китайская керамика", "Xitoy sopoli"] },
    { f: ["Пряности", "Ziravorlar"], b: ["Перец, корица, гвоздика", "Qalampir, doljin, qalampirmunchoq"] }
  ],
  homework: ["Путь перца от Индии до Венеции.", "Qalampirning Hindistondan Venetsiyagacha yo'li."]
},
{
  id: 22, num: "22",
  title: ["Наука в Европе", "Yevropada fan"],
  sub: ["Университеты, схоластика, книгопечатание", "Universitetlar, sxolastika, kitob bosish"],
  slides: [
    { type: "timeline", title: ["Первые университеты", "Birinchi universitetlar"], events: [
      { y: "1088", t: ["Болонья — право", "Boloniya — huquq"] },
      { y: ["ок. 1150", "1150-yil atrofida"], t: ["Париж (Сорбонна) — богословие", "Parij (Sorbonna) — ilohiyot"] },
      { y: "1167", t: ["Оксфорд", "Oksford"] },
      { y: "1209", t: ["Кембридж", "Kembrij"] },
      { y: "1348", t: ["Прага — первый в Центральной Европе", "Praga — Markaziy Yevropada birinchi"] }
    ]},
    { type: "points", title: ["Учёные", "Olimlar"], items: [
      { h: ["Фома Аквинский", "Foma Akvinskiy"], t: ["Схоластика: соединил веру и логику Аристотеля.", "Sxolastika: e'tiqod va Arastu mantig'ini birlashtirdi."] },
      { h: ["Роджер Бэкон", "Rojer Bekon"], t: ["«Опыт — учитель»: линзы, порох, оптика.", "«Tajriba — ustoz»: linzalar, porox, optika."] },
      { h: ["Наследие Востока", "Sharq merosi"], t: ["Учили по переводам Ибн Сины («Канон») и аль-Хорезми.", "Ibn Sino («Tib qonunlari») va al-Xorazmiy tarjimalari bo'yicha o'qitilgan."] }
    ]},
    { type: "relic", kind: "kitob", name: ["Печатный станок Гутенберга", "Gutenberg bosma dastgohi"], what: ["Майнц, около 1450", "Mayns, 1450-yillar"], facts: [
      ["Подвижные металлические литеры и пресс от винодельни.", "Harakatlanuvchi metall harflar va sharob pressi."],
      ["1455: «Библия Гутенберга» — 180 экземпляров.", "1455: «Gutenberg Injili» — 180 nusxa."],
      ["Книги стали дешёвыми — знание доступно многим.", "Kitoblar arzonlashdi — bilim ko'pchilikka ochildi."]
    ]}
  ],
  recap: [
    { h: ["1088", "1088"], t: ["Болонский университет.", "Boloniya universiteti."] },
    { h: ["1450", "1450"], t: ["Книгопечатание.", "Kitob bosish."] }
  ],
  qa: [
    { q: ["Почему книгопечатание называют революцией?", "Kitob bosish nega inqilob deyiladi?"], a: ["Книги стали массовыми, быстро распространялись идеи.", "Kitoblar ommaviy bo'ldi, g'oyalar tez tarqaldi."] },
    { q: ["Чему учили в университетах?", "Universitetlarda nima o'qitilgan?"], a: ["«Семь свободных искусств», затем право, медицина, богословие.", "«Yetti erkin san'at», keyin huquq, tibbiyot, ilohiyot."] }
  ],
  quiz: [
    { q: ["Первый университет Европы:", "Yevropaning birinchi universiteti:"], o: [["Оксфорд", "Oksford"], ["Болонья", "Boloniya"], ["Прага", "Praga"], ["Париж", "Parij"]], a: 1 },
    { q: ["Изобретатель книгопечатания в Европе:", "Yevropada kitob bosish ixtirochisi:"], o: [["Гутенберг", "Gutenberg"], ["Бэкон", "Bekon"], ["Данте", "Dante"], ["Аквинский", "Akvinskiy"]], a: 0 }
  ],
  cards: [
    { f: ["Схоластика", "Sxolastika"], b: ["«Школьная» наука о вере", "E'tiqod haqidagi «maktab» fani"] },
    { f: ["Литера", "Litera"], b: ["Металлическая буква для печати", "Bosma uchun metall harf"] }
  ],
  homework: ["Как Восток повлиял на европейскую науку?", "Sharq Yevropa faniga qanday ta'sir qildi?"]
},
{
  id: 23, num: "23",
  title: ["Архитектура и искусство в Европе", "Yevropada me'morchilik va san'at"],
  sub: ["Романский стиль и готика", "Roman uslubi va gotika"],
  slides: [
    { type: "points", title: ["Два стиля", "Ikki uslub"], items: [
      { h: ["Романский (XI–XII)", "Roman (XI–XII)"], t: ["Толстые стены, узкие окна, полукруглые арки — храм-крепость.", "Qalin devorlar, tor derazalar, yarim doira ravoqlar — ibodatxona-qal'a."] },
      { h: ["Готика (XII–XV)", "Gotika (XII–XV)"], t: ["Стрельчатые арки, контрфорсы, огромные витражи — «устремлённость в небо».", "O'tkir ravoqlar, kontrforslar, ulkan vitrajlar — «osmonga intilish»."] }
    ]},
    { type: "relic", kind: "devoriy", name: ["Витраж", "Vitraj"], what: ["Собор Шартра, XIII в.", "Shartr sobori, XIII asr"], facts: [
      ["Картины из цветного стекла в свинцовых рамках.", "Qo'rg'oshin ramkalardagi rangli oynadan tasvirlar."],
      ["«Библия для неграмотных» — сюжеты Писания.", "«Savodsizlar uchun Injil» — muqaddas kitob syujetlari."],
      ["Собор Парижской Богоматери строили почти 200 лет (1163–1345).", "Parij Bibi Maryam soborini qariyb 200 yil qurishgan (1163–1345)."]
    ]},
    { type: "points", title: ["Искусство", "San'at"], items: [
      { h: ["Иконы", "Ikonalar"], t: ["Андрей Рублёв — «Троица» (ок. 1411).", "Andrey Rublyov — «Uchlik» (1411-yillar)."] },
      { h: ["Эпос", "Epos"], t: ["«Песнь о Роланде», «Песнь о Нибелунгах».", "«Roland haqida qo'shiq», «Nibelunglar haqida qo'shiq»."] },
      { h: ["Трубадуры", "Trubadurlar"], t: ["Поэты-певцы рыцарской любви.", "Ritsarlik muhabbati shoir-qo'shiqchilari."] }
    ]}
  ],
  recap: [
    { h: ["Готика", "Gotika"], t: ["Стрельчатые арки, витражи.", "O'tkir ravoq, vitrajlar."] },
    { h: ["Нотр-Дам", "Notr-Dam"], t: ["1163–1345.", "1163–1345."] }
  ],
  qa: [
    { q: ["Как отличить готический храм?", "Gotik ibodatxonani qanday ajratish mumkin?"], a: ["Острые шпили и арки, огромные окна-витражи, контрфорсы.", "O'tkir shpil va ravoqlar, ulkan vitraj derazalar, kontrforslar."] },
    { q: ["Зачем храмам витражи?", "Ibodatxonalarga vitrajlar nega kerak?"], a: ["Свет и рассказ священных историй неграмотным.", "Yorug'lik va savodsizlarga muqaddas hikoyalarni so'zlash."] }
  ],
  quiz: [
    { q: ["Стрельчатые арки — признак…", "O'tkir ravoqlar — belgisi…"], o: [["готики", "gotikaning"], ["романского стиля", "roman uslubining"], ["барокко", "barokkoning"], ["античности", "antik davrning"]], a: 0 },
    { q: ["Автор «Троицы»:", "«Uchlik» muallifi:"], o: [["Рублёв", "Rublyov"], ["Джотто", "Jotto"], ["Дюрер", "Dyurer"], ["Ван Эйк", "Van Eyk"]], a: 0 }
  ],
  cards: [
    { f: ["Контрфорс", "Kontrfors"], b: ["Внешняя опора стены", "Devorning tashqi tayanchi"] },
    { f: ["Витраж", "Vitraj"], b: ["Картина из цветного стекла", "Rangli oynadan tasvir"] }
  ],
  homework: ["Нарисовать готическое окно-розу.", "Gotik «atirgul» derazani chizish."]
},
{
  id: 24, num: "24",
  title: ["Культура Раннего Возрождения", "Ilk Uyg'onish davri madaniyati"],
  sub: ["Италия XIV–XV веков", "XIV–XV asrlar Italiyasi"],
  slides: [
    { type: "person", name: ["Данте Алигьери", "Dante Aligyeri"], years: "1265–1321", role: ["Поэт Флоренции", "Florensiya shoiri"], look: { hat: "hood", beard: "none", robe: "#a01f2a", robe2: "#5a1f1a", hair: "#3a2a1a" }, facts: [
      ["«Божественная комедия»: путешествие через Ад, Чистилище и Рай.", "«Ilohiy komediya»: Do'zax, A'rof va Jannat orqali sayohat."],
      ["Писал не на латыни, а на итальянском — создал литературный язык.", "Lotincha emas, italyancha yozib, adabiy tilni yaratdi."],
      ["Изгнан из Флоренции, умер в Равенне.", "Florensiyadan quvilgan, Ravennada vafot etgan."]
    ]},
    { type: "points", title: ["Гуманизм", "Gumanizm"], items: [
      { h: ["Человек в центре", "Inson markazda"], t: ["Интерес к земной жизни, красоте и талантам человека.", "Yerdagi hayot, go'zallik va inson iste'dodiga qiziqish."] },
      { h: ["Петрарка", "Petrarka"], t: ["«Отец гуманизма», сонеты к Лауре.", "«Gumanizm otasi», Lauraga sonetlar."] },
      { h: ["Боккаччо", "Bokkachcho"], t: ["«Декамерон» — 100 новелл.", "«Dekameron» — 100 novella."] }
    ]},
    { type: "relic", kind: "madrasa", name: ["Купол Брунеллески", "Brunelleski gumbazi"], what: ["Флорентийский собор, 1420–1436", "Florensiya sobori, 1420–1436"], facts: [
      ["Диаметр 45 м — построен без деревянных лесов.", "Diametri 45 m — yog'och havozasiz qurilgan."],
      ["Двойная оболочка и кладка «ёлочкой».", "Qo'sh qobiq va «archa» usulida terish."],
      ["Джотто, Донателло, Боттичелли — мастера Раннего Возрождения.", "Jotto, Donatello, Bottichelli — Ilk Uyg'onish ustalari."]
    ]}
  ],
  recap: [
    { h: ["Гуманизм", "Gumanizm"], t: ["Человек — мера всего.", "Inson — hamma narsa o'lchovi."] },
    { h: ["1436", "1436"], t: ["Купол Брунеллески.", "Brunelleski gumbazi."] }
  ],
  qa: [
    { q: ["Почему Возрождение началось в Италии?", "Uyg'onish nega Italiyada boshlandi?"], a: ["Богатые города, меценаты, памятники античного Рима.", "Boy shaharlar, homiylar, qadimgi Rim yodgorliklari."] },
    { q: ["Что «возрождали» гуманисты?", "Gumanistlar nimani «uyg'otdi»?"], a: ["Античную культуру Греции и Рима.", "Yunon va Rimning antik madaniyatini."] }
  ],
  quiz: [
    { q: ["Автор «Божественной комедии»:", "«Ilohiy komediya» muallifi:"], o: [["Петрарка", "Petrarka"], ["Данте", "Dante"], ["Боккаччо", "Bokkachcho"], ["Джотто", "Jotto"]], a: 1 },
    { q: ["«Отец гуманизма»:", "«Gumanizm otasi»:"], o: [["Петрарка", "Petrarka"], ["Медичи", "Medichi"], ["Брунеллески", "Brunelleski"], ["Данте", "Dante"]], a: 0 }
  ],
  cards: [
    { f: ["Меценат", "Mesenat"], b: ["Покровитель искусства", "San'at homiysi"] },
    { f: ["Перспектива", "Perspektiva"], b: ["Изображение глубины на плоскости", "Tekislikda chuqurlikni tasvirlash"] }
  ],
  match: [[["«Божественная комедия»", "«Ilohiy komediya»"], ["Данте", "Dante"]], [["«Декамерон»", "«Dekameron»"], ["Боккаччо", "Bokkachcho"]], [["Купол собора", "Sobor gumbazi"], ["Брунеллески", "Brunelleski"]], [["«Рождение Венеры»", "«Veneraning tug'ilishi»"], ["Боттичелли", "Bottichelli"]]],
  homework: ["Что общего у Возрождения и Ренессанса Востока?", "Uyg'onish va Sharq Renessansining umumiy jihatlari?"]
},
{
  id: 25, num: "25",
  title: ["Культура народов Азии, Африки и Америки", "Osiyo, Afrika va Amerika xalqlari madaniyati"],
  sub: ["Поэзия, живопись, храмы и календари", "She'riyat, rassomlik, ibodatxonalar va kalendarlar"],
  slides: [
    { type: "points", title: ["Азия", "Osiyo"], items: [
      { h: ["Иран", "Eron"], t: ["Саади («Гулистан», «Бустан»), Хафиз — газели.", "Sa'diy («Guliston», «Bo'ston»), Hofiz — g'azallar."] },
      { h: ["Китай", "Xitoy"], t: ["Пейзаж «горы-воды», роман «Троецарствие».", "«Tog'-suv» peyzaji, «Uch podsholik» romani."] },
      { h: ["Япония", "Yaponiya"], t: ["Театр Но, чайная церемония, сады камней.", "No teatri, choy marosimi, tosh bog'lar."] },
      { h: ["Индия", "Hindiston"], t: ["Храмы Кхаджурахо, поэт Кабир.", "Kxajuraxo ibodatxonalari, shoir Kabir."] }
    ]},
    { type: "relic", kind: "kitob", name: ["Рукописи Тимбукту", "Timbuktu qo'lyozmalari"], what: ["Мали, XIII–XVI вв.", "Mali, XIII–XVI asrlar"], facts: [
      ["Сотни тысяч рукописей по астрономии, медицине, праву.", "Astronomiya, tibbiyot, huquq bo'yicha yuz minglab qo'lyozmalar."],
      ["Семьи хранили их веками в сундуках.", "Oilalar ularni asrlar davomida sandiqlarda saqlagan."]
    ]},
    { type: "relic", kind: "astrolab", name: ["Календарь майя", "Mayya kalendari"], what: ["«Солнечный камень»", "«Quyosh toshi»"], facts: [
      ["Год майя — 365 дней, точнее юлианского.", "Mayya yili — 365 kun, yulian kalendaridan aniqroq."],
      ["Ацтекский «Камень Солнца» — 24 т, диаметр 3,6 м.", "Atsteklarning «Quyosh toshi» — 24 t, diametri 3,6 m."]
    ]}
  ],
  recap: [
    { h: ["Саади", "Sa'diy"], t: ["«Гулистан».", "«Guliston»."] },
    { h: ["Тимбукту", "Timbuktu"], t: ["Рукописи Африки.", "Afrika qo'lyozmalari."] }
  ],
  qa: [
    { q: ["Чем похожи культуры Востока и Запада в Средние века?", "O'rta asrlarda Sharq va G'arb madaniyatlari nimasi bilan o'xshash?"], a: ["Связь с религией, расцвет поэзии и архитектуры, обмен знаниями.", "Din bilan bog'liqlik, she'riyat va me'morchilik gullashi, bilim almashinuvi."] },
    { q: ["Что такое чайная церемония?", "Choy marosimi nima?"], a: ["Японский ритуал спокойствия, красоты и уважения.", "Xotirjamlik, go'zallik va hurmatning yapon marosimi."] }
  ],
  quiz: [
    { q: ["Автор «Гулистана»:", "«Guliston» muallifi:"], o: [["Хафиз", "Hofiz"], ["Саади", "Sa'diy"], ["Кабир", "Kabir"], ["Фирдоуси", "Firdavsiy"]], a: 1 },
    { q: ["Театр Но — в…", "No teatri — …"], o: [["Японии", "Yaponiyada"], ["Китае", "Xitoyda"], ["Индии", "Hindistonda"], ["Корее", "Koreyada"]], a: 0 }
  ],
  cards: [
    { f: ["Газель", "G'azal"], b: ["Лирическое стихотворение Востока", "Sharqning lirik she'ri"] },
    { f: ["Но", "No"], b: ["Японский театр масок", "Yapon niqoblar teatri"] }
  ],
  homework: ["Выучить одно двустишие Саади или Хафиза.", "Sa'diy yoki Hofizdan bir bayt yodlash."]
}
);
