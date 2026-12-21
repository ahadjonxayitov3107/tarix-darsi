// 6-sinf. Qadimgi dunyo tarixi — §13–21 (Old Osiyo, Ahamoniylar, Hindiston, Xitoy, qadimgi O'zbekiston, Avesto)
COURSES["6-qad"].topics.push(
{
  id: 13, num: "13",
  title: ["Государства Передней Азии", "Old Osiyo davlatlari"],
  sub: ["Ассирия, Урарту, Финикия, Палестина", "Ossuriya, Urartu, Finikiya, Falastin"],
  slides: [
    { type: "map", title: ["Передняя Азия", "Old Osiyo"], steps: [
      { view: [28, 28, 50, 42], year: ["Ассирия", "Ossuriya"], text: ["Верховья Тигра и Евфрата (Ирак); столицы Ашшур, затем Ниневия. Каждый год войско шло покорять новые земли.", "Dajla va Frot yuqori oqimi (Iroq); poytaxtlari Ashshur, keyin Nineviya. Har yili qo'shin yangi yerlarni bosib olishga chiqqan."], marks: [{ c: "nineviya", t: ["Ниневия", "Nineviya"] }], routes: [["nineviya", "damashq", "quddus"]] },
      { view: [28, 28, 50, 42], year: ["Финикия", "Finikiya"], text: ["Побережье Средиземного моря (Ливан): Тир, Сидон, Угарит; корабли из кедра, колонии в Северной Африке.", "O'rta yer dengizi sohili (Livan): Tir, Sidon, Ugarit; kedrdan kemalar, Shimoliy Afrikada koloniyalar."], marks: [{ c: "tir", t: ["Тир", "Tir"] }] },
      { view: [28, 28, 50, 42], year: ["Палестина", "Falastin"], text: ["В XI в. до н. э. — Израильское царство, затем Иудейское; Навуходоносор II увёл иудеев в плен.", "Mil. avv. XI asrda — Isroil, keyin Yahudiya podsholigi; Navuxodonosor II yahudiylarni asirga olib ketgan."], marks: [{ c: "quddus", t: ["Иерусалим", "Quddus"] }] }
    ]},
    { type: "relic", kind: "kitob", name: ["Библиотека Ашшурбанипала", "Ashshurbanipal kutubxonasi"], what: ["Ниневия, глиняные таблички", "Nineviya, loy taxtachalar"], facts: [
      ["Крупнейшая в Передней Азии библиотека из глиняных табличек собрана при царе Ашшурбанипале.", "Old Osiyodagi eng katta loy taxtachalar kutubxonasi Ashshurbanipal davrida to'plangan."],
      ["Ассирийцы были воинственны: боевые колесницы, дань с покорённых народов.", "Ossuriyaliklar jangari bo'lgan: jang aravalari, bo'ysundirilgan xalqlardan o'lpon."],
      ["В 605 г. до н. э. Мидия и Вавилон разгромили армию Ассирии — государство исчезло.", "Mil. avv. 605-yilda Midiya va Bobil Ossuriya qo'shinini tor-mor etdi — davlat yo'qoldi."]
    ]},
    { type: "points", title: ["Урарту и финикийский алфавит", "Urartu va finikiya alifbosi"], items: [
      { h: ["Урарту", "Urartu"], t: ["Закавказье (восток Турции, Армения), столица Тушпа; расцвет IX – нач. VIII в. до н. э. Крепость Тейшебаини разрушили скифы, затем Урарту подчинила Мидия.", "Zakavkazye (Turkiya sharqi, Armaniston), poytaxti Tushpa; gullagan davri mil. avv. IX – VIII asr boshi. Teyshebaini qal'asini skiflar buzdi, keyin Urartuni Midiya bo'ysundirdi."] },
      { h: ["Алфавит", "Alifbo"], t: ["В X в. до н. э. финикийцы создали алфавит из 22 согласных букв — основу многих письменностей.", "Mil. avv. X asrda finikiyaliklar 22 undosh harfli alifbo yaratgan — ko'p yozuvlarga asos bo'lgan."] },
      { h: ["Библия", "Bibliya"], t: ["«Библия» по-гречески — «книга»; Ветхий Завет — о сотворении мира, Адаме и Еве, потопе.", "«Bibliya» yunoncha — «kitob»; Eski Ahd — dunyo yaratilishi, Odam va Havvo, to'fon haqida."] }
    ]}
  ],
  recap: [
    { h: ["605 г. до н. э.", "mil. avv. 605-yil"], t: ["Конец Ассирии.", "Ossuriyaning oxiri."] },
    { h: ["22 буквы", "22 harf"], t: ["Финикийский алфавит.", "Finikiya alifbosi."] }
  ],
  qa: [
    { q: ["Чем знаменит Ашшурбанипал?", "Ashshurbanipal nimasi bilan mashhur?"], a: ["Библиотекой глиняных табличек в Ниневии.", "Nineviyadagi loy taxtachalar kutubxonasi bilan."] },
    { q: ["Из чего финикийцы строили корабли?", "Finikiyaliklar kemalarni nimadan qurgan?"], a: ["Из кедра.", "Kedrdan."] },
    { q: ["Кто разрушил Тейшебаини?", "Teyshebainini kim vayron qilgan?"], a: ["Кочевники-скифы.", "Ko'chmanchi skiflar."] }
  ],
  quiz: [
    { q: ["Столица Урарту:", "Urartu poytaxti:"], o: [["Тушпа", "Tushpa"], ["Ниневия", "Nineviya"], ["Тир", "Tir"], ["Сузы", "Suza"]], a: 0 },
    { q: ["Сколько букв в финикийском алфавите?", "Finikiya alifbosida nechta harf?"], o: ["22", "26", "33", "750"], a: 0 },
    { q: ["Кто разгромил Ассирию?", "Ossuriyani kim tor-mor qildi?"], o: [["Египет и Нубия", "Misr va Nubiya"], ["Мидия и Вавилон", "Midiya va Bobil"], ["Персия и Греция", "Fors va Yunoniston"], ["Урарту", "Urartu"]], a: 1 }
  ],
  cards: [
    { f: ["Ниневия", "Nineviya"], b: ["Столица Ассирии", "Ossuriya poytaxti"] },
    { f: ["Финикия", "Finikiya"], b: ["Страна мореплавателей, создавшая алфавит", "Alifbo yaratgan dengizchilar mamlakati"] }
  ],
  homework: ["Сравнить Ассирию и Финикию: чем жили и чем прославились.", "Ossuriya va Finikiyani solishtirish: nima bilan yashagan va nima bilan mashhur bo'lgan."]
},
{
  id: 14, num: "14",
  title: ["Ахеменидская держава", "Ahamoniylar davlati"],
  sub: ["Кир II, Камбиз II, Дарий I", "Kir II, Kambiz II, Doro I"],
  slides: [
    { type: "points", title: ["Иран до персов", "Forslardan oldingi Eron"], items: [
      { h: ["Элам", "Elam"], t: ["3 тыс. до н. э., юго-запад Ирана, столица Сузы; одна из древнейших письменностей.", "Mil. avv. 3-ming yillik, Eron janubi-g'arbi, poytaxti Suza; eng qadimgi yozuvlardan biri."] },
      { h: ["Мидия", "Midiya"], t: ["При царе Киаксаре (конец VII в. до н. э.) с Вавилоном завоевала Ассирию.", "Kiaksar podsholigida (mil. avv. VII asr oxiri) Bobil bilan birga Ossuriyani bosib oldi."] },
      { h: ["Парс", "Pars"], t: ["Область у Персидского залива — родина персов.", "Fors ko'rfazi bo'yidagi viloyat — forslar vatani."] }
    ]},
    { type: "map", title: ["Рост державы Ахеменидов", "Ahamoniylar davlatining kengayishi"], steps: [
      { view: [20, 22, 75, 45], year: ["558 г. до н. э.", "mil. avv. 558-yil"], text: ["Кир II объединил персов, покорил Мидию, Армению, Лидию и Вавилон (539).", "Kir II forslarni birlashtirdi, Midiya, Armaniston, Lidiya va Bobilni (539) bosib oldi."], marks: [{ c: "persepol", t: ["Парс", "Pars"] }, { c: "bobil", t: ["Вавилон", "Bobil"] }, { c: "sard", t: ["Лидия", "Lidiya"] }] },
      { view: [20, 22, 75, 45], year: ["525 г. до н. э.", "mil. avv. 525-yil"], text: ["Камбиз II завоевал Египет.", "Kambiz II Misrni bosib oldi."], routes: [["persepol", "bobil", "damashq", "memfis"]] },
      { view: [20, 22, 75, 45], year: ["Дарий I", "Doro I"], text: ["Держава от Египта и Малой Азии до Средней Азии и Инда; походы на скифов и в Фракию — начало греко-персидских войн.", "Davlat Misr va Kichik Osiyodan O'rta Osiyo va Hindgacha; skiflarga va Frakiyaga yurishlar — yunon-fors urushlari boshlanishi."], marks: [{ c: "samarqand", t: ["Согд", "So'g'd"] }, { c: "balx", t: ["Бактрия", "Baqtriya"] }] }
    ]},
    { type: "relic", kind: "tanga", name: ["Золотой дарик", "Oltin dorik"], what: ["Реформы Дария I (с 522 г. до н. э.)", "Doro I islohotlari (mil. avv. 522-yildan)"], facts: [
      ["Подавив восстания, Дарий ввёл единую золотую монету — дарик.", "Qo'zg'olonlarni bostirib, Doro yagona oltin tanga — dorikni joriy etdi."],
      ["Построил «царскую дорогу» от Персеполя к Средиземному морю.", "Persepoldan O'rta yer dengizigacha «shoh yo'li»ni qurdirdi."],
      ["Разделил державу на сатрапии («хшатра» — область) и перестроил армию.", "Davlatni satrapliklarga («xshatra» — viloyat) bo'lib, qo'shinni qayta tuzdi."]
    ]},
    { type: "points", title: ["Персеполь и Бехистун", "Persepol va Behistun"], items: [
      { h: ["Дворец", "Saroy"], t: ["В Персеполе — дворцы Дария и Ксеркса, скульптуры фантастических животных; на рельефах народы несут дань.", "Persepolda — Doro va Kserks saroylari, xayoliy hayvonlar haykallari; bo'rtma suratlarda xalqlar o'lpon olib kelmoqda."] },
      { h: ["Клинопись", "Mixxat"], t: ["Персы писали клинообразными знаками; надписи на скале Бехистун рассказывают о походах и восстаниях.", "Forslar pona belgilar bilan yozgan; Behistun qoyasidagi bitiklar yurish va qo'zg'olonlar haqida."] },
      { h: ["330 г. до н. э.", "mil. avv. 330-yil"], t: ["Державу завоевал Александр Македонский.", "Davlatni Iskandar Makedonskiy bosib oldi."] }
    ]}
  ],
  recap: [
    { h: ["Кир II", "Kir II"], t: ["Основатель державы, 558 г. до н. э.", "Davlat asoschisi, mil. avv. 558-yil."] },
    { h: ["Сатрапия", "Satraplik"], t: ["Округ державы Ахеменидов.", "Ahamoniylar davlati viloyati."] }
  ],
  qa: [
    { q: ["Какие реформы провёл Дарий I?", "Doro I qanday islohotlar o'tkazdi?"], a: ["Дарик, «царская дорога», сатрапии, новая армия.", "Dorik, «shoh yo'li», satrapliklar, yangi qo'shin."] },
    { q: ["Что изображено на рельефах Персеполя?", "Persepol bo'rtma suratlarida nima tasvirlangan?"], a: ["Покорённые народы, несущие дань царю.", "Shohga o'lpon olib kelayotgan bo'ysundirilgan xalqlar."] }
  ],
  quiz: [
    { q: ["Столица Элама:", "Elam poytaxti:"], o: [["Сузы", "Suza"], ["Персеполь", "Persepol"], ["Вавилон", "Bobil"], ["Экбатана", "Ekbatana"]], a: 0 },
    { q: ["Золотая монета Дария:", "Doroning oltin tangasi:"], o: [["Дирхем", "Dirham"], ["Дарик", "Dorik"], ["Драхма", "Drahma"], ["Денарий", "Denariy"]], a: 1 },
    { q: ["Кто завоевал Египет?", "Misrni kim bosib oldi?"], o: [["Кир II", "Kir II"], ["Камбиз II", "Kambiz II"], ["Дарий I", "Doro I"], ["Ксеркс", "Kserks"]], a: 1 }
  ],
  cards: [
    { f: ["Сатрапия", "Satraplik"], b: ["Военный округ державы", "Davlatning harbiy viloyati"] },
    { f: ["Дарик", "Dorik"], b: ["Золотая монета Дария I", "Doro I ning oltin tangasi"] },
    { f: ["Персеполь", "Persepol"], b: ["Резиденция персидских царей", "Fors shohlari qarorgohi"] }
  ],
  order: [["Кир II объединяет персов", "Kir II forslarni birlashtiradi"], ["Взятие Вавилона", "Bobilning olinishi"], ["Камбиз II в Египте", "Kambiz II Misrda"], ["Реформы Дария I", "Doro I islohotlari"], ["Александр завоёвывает державу", "Iskandar davlatni bosib oladi"]],
  orderTitle: ["Порядок событий", "Voqealar tartibi"],
  homework: ["Объяснить, зачем Дарию нужны были единая монета, дорога и сатрапии.", "Doroga yagona tanga, yo'l va satrapliklar nega kerak bo'lganini tushuntirish."]
},
{
  id: 15, num: "15",
  title: ["Древнейшие цивилизации Индии", "Hindistonning eng qadimgi sivilizatsiyalari"],
  sub: ["Мохенджо-Даро, Хараппа, касты", "Moxenjo-Doro, Xarappa, kastalar"],
  slides: [
    { type: "map", title: ["Долины Инда и Ганга", "Hind va Gang vodiylari"], steps: [
      { view: [62, 18, 92, 36], year: ["3 тыс. до н. э.", "mil. avv. 3-ming yillik"], text: ["Крупнейшие города долины Инда — Мохенджо-Даро и Хараппа; Гималаи защищали с северо-востока.", "Hind vodiysining eng katta shaharlari — Moxenjo-Doro va Xarappa; Himolay shimoli-sharqdan himoya qilgan."], marks: [{ c: "moxenjodaro", t: ["Мохенджо-Даро", "Moxenjo-Doro"] }, { c: "xarappa", t: ["Хараппа", "Xarappa"] }] }
    ]},
    { type: "points", title: ["Города долины Инда", "Hind vodiysi shaharlari"], items: [
      { h: ["Устройство", "Tuzilishi"], t: ["Стены, цитадель, кварталы с улицами, дома из обожжённого кирпича.", "Devorlar, ark, ko'chali mahallalar, pishiq g'ishtli uylar."] },
      { h: ["Мастера", "Ustalar"], t: ["Гончары, оружейники, ювелиры, резчики по камню; печати с надписями и животными.", "Kulollar, qurolsozlar, zargarlar, tosh o'ymakorlari; yozuv va hayvon tasvirli muhrlar."] },
      { h: ["Хозяйство", "Xo'jalik"], t: ["Сахарный тростник, хлопок; приручили слонов.", "Shakarqamish, paxta; fillarni qo'lga o'rgatishgan."] },
      { h: ["Упадок", "Inqiroz"], t: ["После XVIII в. до н. э. — наводнения, наступление лесов, истощение почвы.", "Mil. avv. XVIII asrdan keyin — toshqinlar, o'rmonlar bosib kelishi, tuproq kambag'allashuvi."] }
    ]},
    { type: "pyramid", title: ["Четыре варны (касты)", "To'rt varna (kasta)"], items: [
      { h: ["Брахманы", "Braxmanlar"], t: ["Жрецы — «из уст Брахмы»", "Kohinlar — «Braxma og'zidan»"] },
      { h: ["Кшатрии", "Kshatriylar"], t: ["Воины — «из рук»", "Jangchilar — «qo'llaridan»"] },
      { h: ["Вайшьи", "Vayshyalar"], t: ["Земледельцы, ремесленники, торговцы — «из бёдер»", "Dehqon, hunarmand, savdogarlar — «sonlaridan»"] },
      { h: ["Шудры", "Shudralar"], t: ["Слуги и рабы — «из ступней»", "Xizmatkor va qullar — «oyoq panjasidan»"] }
    ]},
    { type: "points", title: ["Вера индийцев", "Hindlar e'tiqodi"], items: [
      { h: ["Боги", "Xudolar"], t: ["Бог Солнца на золотой колеснице; Индра — бог грозы; Ганеша с головой слона — бог мудрости.", "Oltin aravadagi Quyosh xudosi; Indra — momaqaldiroq xudosi; fil boshli Ganesha — donolik xudosi."] },
      { h: ["Священная корова", "Muqaddas sigir"], t: ["Убийство коровы приравнивалось к преступлению.", "Sigirni o'ldirish jinoyatga tenglashtirilgan."] },
      { h: ["Переселение душ", "Ruhlar ko'chishi"], t: ["После смерти человек становится другим существом — животным, насекомым или растением.", "O'limdan keyin odam boshqa mavjudotga — hayvon, hasharot yoki o'simlikka aylanadi."] },
      { h: ["«Неприкасаемые»", "«Tegib bo'lmaydiganlar»"], t: ["Вне каст; носили особую одежду, чтобы их видели издалека.", "Kastadan tashqarida; uzoqdan ko'rinishi uchun maxsus kiyim kiyishgan."] }
    ]}
  ],
  recap: [
    { h: ["Мохенджо-Даро", "Moxenjo-Doro"], t: ["Город долины Инда, 3 тыс. до н. э.", "Hind vodiysi shahri, mil. avv. 3-ming yillik."] },
    { h: ["Варны", "Varnalar"], t: ["Брахманы, кшатрии, вайшьи, шудры.", "Braxmanlar, kshatriylar, vayshyalar, shudralar."] }
  ],
  qa: [
    { q: ["Почему пришли в упадок города Инда?", "Hind shaharlari nega inqirozga uchradi?"], a: ["Наводнения, наступление лесов, истощение почвы.", "Toshqinlar, o'rmonlar bosishi, tuproq kambag'allashuvi."] },
    { q: ["Можно ли было перейти в другую касту?", "Boshqa kastaga o'tish mumkin edimi?"], a: ["Нет, дети оставались в касте родителей.", "Yo'q, bolalar ota-ona kastasida qolgan."] },
    { q: ["Кто такой Ганеша?", "Ganesha kim?"], a: ["Бог мудрости с головой слона.", "Fil boshli donolik xudosi."] }
  ],
  quiz: [
    { q: ["Варна воинов:", "Jangchilar varnasi:"], o: [["Брахманы", "Braxmanlar"], ["Кшатрии", "Kshatriylar"], ["Вайшьи", "Vayshyalar"], ["Шудры", "Shudralar"]], a: 1 },
    { q: ["Бог грозы в Индии:", "Hindistonda momaqaldiroq xudosi:"], o: [["Индра", "Indra"], ["Брахма", "Braxma"], ["Ганеша", "Ganesha"], ["Будда", "Budda"]], a: 0 },
    { q: ["Священное животное индийцев:", "Hindlarning muqaddas hayvoni:"], o: [["Кошка", "Mushuk"], ["Корова", "Sigir"], ["Бык Апис", "Apis buqasi"], ["Волк", "Bo'ri"]], a: 1 }
  ],
  cards: [
    { f: ["Каста (варна)", "Kasta (varna)"], b: ["Закрытая группа по занятию и рождению", "Kasb va tug'ilish bo'yicha yopiq guruh"] },
    { f: ["Хараппа", "Xarappa"], b: ["Древний город долины Инда", "Hind vodiysining qadimiy shahri"] }
  ],
  homework: ["Обсудить: зачем делили людей на касты и справедливо ли это?", "Muhokama: odamlar nega kastalarga bo'lingan va bu adolatlimi?"]
},
{
  id: 16, num: "16",
  title: ["Культура Древней Индии", "Qadimgi Hindiston madaniyati"],
  sub: ["Цифры, шахматы, санскрит, Будда", "Raqamlar, shaxmat, sanskrit, Budda"],
  slides: [
    { type: "points", title: ["Наука индийцев", "Hindlar ilmi"], items: [
      { h: ["Календарь и числа", "Taqvim va sonlar"], t: ["Солнечный календарь из 360 дней; своя система счёта с очень большими числами — индийские цифры.", "360 kunlik quyosh taqvimi; juda katta sonlar bilan ishlaydigan o'z sanoq tizimi — hind raqamlari."] },
      { h: ["Астрономия", "Astronomiya"], t: ["Утверждали, что Земля вращается вокруг оси, а Луна светит отражённым светом Солнца.", "Yer o'z o'qi atrofida aylanadi, Oy esa Quyosh nurini qaytaradi deb aytishgan."] },
      { h: ["Медицина", "Tibbiyot"], t: ["Описаны болезни и хирургические инструменты; лечили травами.", "Kasalliklar va jarrohlik asboblari tasvirlangan; o'tlar bilan davolashgan."] }
    ]},
    { type: "relic", kind: "kitob", name: ["Санскрит и шахматы", "Sanskrit va shaxmat"], what: ["Наследие Индии всему миру", "Hindistonning dunyoga merosi"], facts: [
      ["Игра «Четыре рода войск» стала известна миру как шахматы.", "«To'rt xil qo'shin» o'yini dunyoga shaxmat nomi bilan tanilgan."],
      ["Санскрит — один из древнейших литературных языков.", "Sanskrit — eng qadimgi adabiy tillardan biri."],
      ["На нём записаны поэмы «Махабхарата» и «Рамаяна» — источники по истории Индии.", "Unda «Mahabharata» va «Ramayana» dostonlari yozilgan — Hindiston tarixi manbalari."]
    ]},
    { type: "points", title: ["Будда — «Просветлённый»", "Budda — «Nurlangan»"], items: [
      { h: ["Царевич Сиддхартха", "Shahzoda Siddxartxa"], t: ["VI в. до н. э.; до 20 лет жил беззаботно во дворце отца.", "Mil. avv. VI asr; 20 yoshgacha otasi saroyida g'amsiz yashagan."] },
      { h: ["Три встречи", "Uch uchrashuv"], t: ["Увидел больного старика и похороны — понял, что люди болеют и умирают, и ушёл искать смысл жизни.", "Kasal chol va dafn marosimini ko'rib, odamlar kasallanib o'lishini tushundi va hayot ma'nosini izlab ketdi."] },
      { h: ["Учение", "Ta'limot"], t: ["Не лгать, не копить богатство, не проливать кровь живых; желания ведут к страданию.", "Yolg'on gapirmaslik, boylik to'plamaslik, tirik jon qonini to'kmaslik; istaklar azobga olib boradi."] },
      { h: ["Статуя", "Haykal"], t: ["Будда сидит на лотосе с опущенными веками, погружённый в размышления.", "Budda lotus gulida ko'zlarini yumib, o'yga cho'mgan holda o'tiradi."] }
    ]}
  ],
  recap: [
    { h: ["Шахматы", "Shaxmat"], t: ["«Четыре рода войск».", "«To'rt xil qo'shin»."] },
    { h: ["Будда", "Budda"], t: ["Основатель буддизма, VI в. до н. э.", "Buddizm asoschisi, mil. avv. VI asr."] }
  ],
  qa: [
    { q: ["Что означает «Будда»?", "«Budda» nimani anglatadi?"], a: ["«Просветлённый».", "«Nurlangan»."] },
    { q: ["Какие поэмы записаны на санскрите?", "Sanskritda qaysi dostonlar yozilgan?"], a: ["«Махабхарата» и «Рамаяна».", "«Mahabharata» va «Ramayana»."] }
  ],
  quiz: [
    { q: ["Сколько дней в индийском солнечном календаре?", "Hind quyosh taqvimida necha kun?"], o: ["354", "360", "365", "366"], a: 1 },
    { q: ["Как в Индии называли шахматы?", "Hindistonda shaxmatni qanday atashgan?"], o: [["«Четыре рода войск»", "«To'rt xil qo'shin»"], ["«Игра царей»", "«Shohlar o'yini»"], ["«Слон и конь»", "«Fil va ot»"], ["«Сто клеток»", "«Yuz katak»"]], a: 0 }
  ],
  cards: [
    { f: ["Санскрит", "Sanskrit"], b: ["Древний литературный язык Индии", "Hindistonning qadimiy adabiy tili"] },
    { f: ["Буддизм", "Buddizm"], b: ["Учение Будды", "Budda ta'limoti"] }
  ],
  homework: ["Найти, какие изобретения Индии мы используем сегодня (цифры, шахматы…).", "Hindistonning qaysi ixtirolaridan bugun foydalanishimizni topish (raqamlar, shaxmat…)."]
},
{
  id: 17, num: "17",
  title: ["Древнейшие цивилизации Китая", "Xitoyning eng qadimgi sivilizatsiyalari"],
  sub: ["Хуанхэ, Шан, Чжоу, шёлк и чай", "Xuanxe, Shan, Chjou, ipak va choy"],
  slides: [
    { type: "map", title: ["Великие реки Китая", "Xitoyning buyuk daryolari"], steps: [
      { view: [95, 22, 125, 44], year: ["Конец 3 тыс. до н. э.", "mil. avv. 3-ming yillik oxiri"], text: ["Первое государство — в среднем течении Хуанхэ («Жёлтая река»); затем Шан и Чжоу.", "Ilk davlat — Xuanxe («Sariq daryo») o'rta oqimida; keyin Shan va Chjou."], marks: [{ c: "loyan", t: ["Хуанхэ", "Xuanxe"] }, { c: "chanan", t: ["Чжоу", "Chjou"] }] }
    ]},
    { type: "relic", kind: "ipak", name: ["Шёлк", "Ipak"], what: ["Тайна Китая", "Xitoy siri"], facts: [
      ["Тутовыми листьями кормили гусениц шелкопряда.", "Tut barglari bilan ipak qurti boqilgan."],
      ["Коконы разматывали на нити и ткали лёгкую прозрачную ткань — шёлк.", "Pillalar ipga yechilib, yengil shaffof mato — ipak to'qilgan."],
      ["Из листьев чайного дерева делали лечебный напиток — чай; рис пришёл из Индии; главные злаки — просо и пшеница.", "Choy daraxti barglaridan shifobaxsh ichimlik — choy tayyorlangan; guruch Hindistondan kelgan; asosiy donlar — tariq va bug'doy."]
    ]},
    { type: "points", title: ["От «Поднебесной» к «борющимся царствам»", "«Osmon osti»dan «kurashayotgan podsholiklar»gacha"], items: [
      { h: ["Чжоу", "Chjou"], t: ["Огромное государство Северного Китая; правители — «сыновья неба», страна — «Поднебесная», «Срединное царство».", "Shimoliy Xitoyning ulkan davlati; hukmdorlar — «osmon o'g'illari», mamlakat — «Osmon osti», «O'rta podsholik»."] },
      { h: ["«Множество царств»", "«Ko'p podsholiklar»"], t: ["VII–V вв. до н. э.: наместники отделились, война более 200 лет.", "Mil. avv. VII–V asrlar: noiblar ajralib chiqdi, 200 yildan ortiq urush."] },
      { h: ["Цинь", "Sin"], t: ["Правитель царства Цинь уничтожил соперников и объединил Китай.", "Sin podsholigi hukmdori raqiblarni yo'q qilib, Xitoyni birlashtirdi."] }
    ]}
  ],
  recap: [
    { h: ["Хуанхэ", "Xuanxe"], t: ["«Жёлтая река» — колыбель Китая.", "«Sariq daryo» — Xitoy beshigi."] },
    { h: ["Шёлк", "Ipak"], t: ["Нити из коконов шелкопряда.", "Ipak qurti pillasidan ip."] }
  ],
  qa: [
    { q: ["Почему Чжоу называли «Поднебесной»?", "Nega Chjouni «Osmon osti» deyishgan?"], a: ["Из-за огромных размеров; правители считали себя сыновьями неба.", "Ulkanligi uchun; hukmdorlar o'zlarini osmon o'g'illari deb bilgan."] },
    { q: ["Как делали шёлк?", "Ipak qanday tayyorlangan?"], a: ["Кормили шелкопряда листьями тута, разматывали коконы и ткали.", "Ipak qurtini tut bargi bilan boqib, pillani yechib, to'qishgan."] }
  ],
  quiz: [
    { q: ["Что значит «Хуанхэ»?", "«Xuanxe» nimani anglatadi?"], o: [["Голубая река", "Moviy daryo"], ["Жёлтая река", "Sariq daryo"], ["Длинная река", "Uzun daryo"], ["Небесная река", "Samoviy daryo"]], a: 1 },
    { q: ["Откуда в Китай пришёл рис?", "Xitoyga guruch qayerdan kelgan?"], o: [["Из Египта", "Misrdan"], ["Из Индии", "Hindistondan"], ["Из Согда", "So'g'ddan"], ["Из Японии", "Yaponiyadan"]], a: 1 }
  ],
  cards: [
    { f: ["Шелкопряд", "Ipak qurti"], b: ["Гусеница, дающая шёлк", "Ipak beruvchi qurt"] },
    { f: ["«Сын неба»", "«Osmon o'g'li»"], b: ["Титул правителя Китая", "Xitoy hukmdori unvoni"] }
  ],
  homework: ["Нарисовать путь шёлка: тут → гусеница → кокон → нить → ткань.", "Ipak yo'lini chizish: tut → qurt → pilla → ip → mato."]
},
{
  id: 18, num: "18",
  title: ["Древний Китай в III в. до н. э.", "Mil. avv. III asrda Qadimgi Xitoy"],
  sub: ["Цинь Шихуанди, Великая стена, изобретения", "Sin Shixuandi, Buyuk devor, ixtirolar"],
  slides: [
    { type: "points", title: ["Цинь Шихуанди", "Sin Shixuandi"], items: [
      { h: ["246 г. до н. э.", "mil. avv. 246-yil"], t: ["Принял имя Цинь Шихуанди — «первый властитель Цинь»; страну разделил на 36 областей с наместниками.", "Sin Shixuandi — «Sinning birinchi hukmdori» ismini oldi; mamlakatni noiblar boshqargan 36 viloyatga bo'ldi."] },
      { h: ["Гробница", "Maqbara"], t: ["Строили 37 лет 720 тысяч человек; дно — несколько квадратных километров.", "37 yil davomida 720 ming kishi qurgan; tubi — bir necha kvadrat kilometr."] },
      { h: ["Терракотовая армия", "Terrakota qo'shin"], t: ["Более 6000 глиняных воинов «охраняют» императора.", "6000 dan ortiq sopol jangchi imperatorni «qo'riqlaydi»."] }
    ]},
    { type: "relic", kind: "qala", name: ["Великая Китайская стена", "Buyuk Xitoy devori"], what: ["Начата в IV в. до н. э. против кочевников-гуннов", "Mil. avv. IV asrda ko'chmanchi hunlarga qarshi boshlangan"], facts: [
      ["Высота 6–10 м, ширина 5–8 м, длина около 4000 км.", "Balandligi 6–10 m, kengligi 5–8 m, uzunligi 4000 km ga yaqin."],
      ["Конница не могла её преодолеть, а штурмовать крепости кочевники ещё не умели.", "Otliqlar undan o'ta olmagan, ko'chmanchilar esa qal'a olishni hali bilmagan."],
      ["Сотни тысяч крестьян бесплатно строили её лопатами, кирками и тачками.", "Yuz minglab dehqonlar uni belkurak, cho'kich va zambil bilan tekinga qurgan."]
    ]},
    { type: "points", title: ["Изобретения Китая", "Xitoy ixtirolari"], items: [
      { h: ["Письмо на бамбуке и шёлке", "Bambuk va ipakka yozish"], t: ["Иероглиф — целое слово. Писали палочкой на бамбуковых дощечках, позже кисточкой на шёлковых свитках.", "Iyeroglif — butun so'z. Bambuk taxtachalarga tayoqcha bilan, keyin ipak o'ramlarga mo'yqalam bilan yozishgan."] },
      { h: ["Бумага", "Qog'oz"], t: ["Изобретена в I в. до н. э.", "Mil. avv. I asrda ixtiro qilingan."] },
      { h: ["Компас", "Kompas"], t: ["Ложка из магнитного железняка на доске с делениями — ручка всегда показывала на юг.", "Bo'linmali taxtadagi magnit temirtoshdan qoshiq — dastasi doim janubni ko'rsatgan."] },
      { h: ["Сейсмограф", "Seysmograf"], t: ["Прибор, предупреждающий о землетрясениях.", "Zilziladan ogohlantiruvchi asbob."] }
    ]}
  ],
  recap: [
    { h: ["Великая стена", "Buyuk devor"], t: ["≈4000 км, защита от гуннов.", "≈4000 km, hunlardan himoya."] },
    { h: ["Компас", "Kompas"], t: ["Ручка-ложка указывает на юг.", "Qoshiq-dasta janubni ko'rsatadi."] }
  ],
  qa: [
    { q: ["Сколько глиняных воинов в гробнице Цинь Шихуанди?", "Sin Shixuandi maqbarasida nechta sopol jangchi bor?"], a: ["Более 6000.", "6000 dan ortiq."] },
    { q: ["Зачем строили Великую стену?", "Buyuk devor nega qurilgan?"], a: ["Для защиты от набегов кочевников-гуннов.", "Ko'chmanchi hunlar hujumidan himoyalanish uchun."] },
    { q: ["Какие четыре изобретения Китая мы знаем?", "Xitoyning qaysi to'rt ixtirosini bilamiz?"], a: ["Иероглифы, бумага, компас, сейсмограф.", "Iyerogliflar, qog'oz, kompas, seysmograf."] }
  ],
  quiz: [
    { q: ["Сколько областей создал Цинь Шихуанди?", "Sin Shixuandi nechta viloyat tuzgan?"], o: ["12", "24", "36", "50"], a: 2 },
    { q: ["Длина Великой стены (древняя):", "Buyuk devor uzunligi (qadimgi):"], o: [["400 км", "400 km"], ["4000 км", "4000 km"], ["40 000 км", "40 000 km"], ["40 км", "40 km"]], a: 1 },
    { q: ["Когда изобрели бумагу в Китае?", "Xitoyda qog'oz qachon ixtiro qilingan?"], o: [["I в. до н. э.", "mil. avv. I asr"], ["V в. до н. э.", "mil. avv. V asr"], ["VIII в.", "VIII asr"], ["XII в.", "XII asr"]], a: 0 }
  ],
  cards: [
    { f: ["Терракотовая армия", "Terrakota qo'shin"], b: ["6000 глиняных воинов в гробнице", "Maqbaradagi 6000 sopol jangchi"] },
    { f: ["Компас", "Kompas"], b: ["Прибор, указывающий стороны света", "Dunyo tomonlarini ko'rsatuvchi asbob"] }
  ],
  homework: ["Сравнить гробницу Цинь Шихуанди и пирамиду Хуфу.", "Sin Shixuandi maqbarasi va Xufu piramidasini solishtirish."]
},
{
  id: 19, num: "19–20",
  title: ["Древние государства на территории Узбекистана", "O'zbekiston hududidagi qadimgi davlatlar"],
  sub: ["Согд, Бактрия, Хорезм, саки и массагеты", "So'g'd, Baqtriya, Xorazm, saklar va massagetlar"],
  slides: [
    { type: "map", title: ["Народы VII–VI вв. до н. э.", "Mil. avv. VII–VI asrlar xalqlari"], steps: [
      { view: [52, 34, 76, 46], year: ["Согдийцы", "So'g'dlar"], text: ["Долины Зарафшана и Кашкадарьи; Афросиаб, Коктепа, Узункыр, Еркурган.", "Zarafshon va Qashqadaryo vodiylari; Afrosiyob, Ko'ktepa, Uzunqir, Yerqo'rg'on."], marks: [{ c: "samarqand", t: ["Согдиана", "So'g'diyona"] }, { c: "kesh", t: ["Еркурган", "Yerqo'rg'on"] }] },
      { view: [52, 34, 76, 46], year: ["Бактрийцы", "Baqtriyaliklar"], text: ["Долина Сурхана, север Афганистана, юг Таджикистана; столица Бактры; Кызылтепа.", "Surxon vodiysi, Afg'oniston shimoli, Tojikiston janubi; poytaxti Baqtra; Qiziltepa."], marks: [{ c: "balx", t: ["Бактры", "Baqtra"] }, { c: "termiz", t: ["Кызылтепа", "Qiziltepa"] }] },
      { view: [52, 34, 76, 46], year: ["Хорезмийцы", "Xorazmliklar"], text: ["Низовья Амударьи — «Хорасмия»; крепость Кюзелигыр с дворцом VI в. до н. э.", "Amudaryo quyi oqimi — «Xorasmiya»; mil. avv. VI asr saroyli Ko'zaliqir qal'asi."], marks: [{ c: "xiva", t: ["Хорасмия", "Xorasmiya"] }] },
      { view: [52, 34, 76, 46], year: ["Саки и массагеты", "Saklar va massagetlar"], text: ["Кочевники-скотоводы в степях, горах и по берегам Окса (Амударьи).", "Dashtlar, tog'lar va Oks (Amudaryo) bo'yidagi ko'chmanchi chorvadorlar."], marks: [{ c: "urganch", t: ["Массагеты", "Massagetlar"] }, { c: "toshkent", t: ["Саки", "Saklar"] }] }
    ]},
    { type: "relic", kind: "qala", name: ["Древний город", "Qadimiy shahar"], what: ["Каким его увидел бы путешественник", "Sayyoh uni qanday ko'rgan bo'lardi"], facts: [
      ["Над всем возвышается цитадель с дворцом; вокруг — сырцовые дома, мастерские, узкие улицы.", "Hamma narsadan baland — saroyli ark; atrofida — xom g'ishtli uylar, ustaxonalar, tor ko'chalar."],
      ["Путь к воротам преграждал глубокий ров с водой; с башен-бойниц летели камышовые стрелы с бронзовыми наконечниками.", "Darvozaga yo'lni suvli chuqur xandaq to'sgan; shinakli burjlardan bronza uchli qamish o'qlar uchgan."],
      ["В доме — сырцовые стены, циновки и шкуры на полу, суфы вдоль стен и сандал-очаг посередине.", "Uyda — xom g'isht devorlar, polda bo'yra va terilar, devor bo'ylab supalar va o'rtada sandal-o'choq."]
    ]},
    { type: "points", title: ["Хозяйство и богатства", "Xo'jalik va boyliklar"], items: [
      { h: ["Орошение", "Sug'orish"], t: ["Основа жизни Согда, Бактрии и Хорезма — земледелие на искусственном орошении.", "So'g'd, Baqtriya va Xorazm hayoti asosi — sun'iy sug'orishga asoslangan dehqonchilik."] },
      { h: ["Горы", "Tog'lar"], t: ["Медь, олово, серебро, золото, бирюза и лазурит (в горах Бактрии).", "Mis, qalay, kumush, oltin, firuza va lojuvard (Baqtriya tog'larida)."] },
      { h: ["Кочевники", "Ko'chmanchilar"], t: ["Стада верблюдов, лошадей, овец; обувь из кожи, шерстяная одежда — на обмен оседлым.", "Tuya, ot, qo'y podalari; teridan poyabzal, jun kiyim — o'troqlarga ayirboshlash uchun."] },
      { h: ["Лазурит для Ассирии", "Ossuriya uchun lojuvard"], t: ["Ассирийский агент писал царю: когда унёс лазурит, «страна восстала против меня» — пришлите войско.", "Ossuriya josusi shohga yozgan: lojuvardni olib ketganimda «mamlakat menga qarshi qo'zg'oldi» — qo'shin yuboring."] }
    ]},
    { type: "quote", text: ["«Бактрийцы, обратив ассирийцев в бегство и преследуя их вплоть до гор, убили сто тысяч врагов».", "«Baqtriyaliklar ossuriyaliklarni qochirib, tog'largacha quvib, yuz ming dushmanni o'ldirdilar»."], by: ["Ктесий Книдский о походе царя Нина", "Ktesiy Knidskiy shoh Nin yurishi haqida"] },
    { type: "points", title: ["Первые государства", "Ilk davlatlar"], items: [
      { h: ["Древнебактрийское царство", "Qadimgi Baqtriya podsholigi"], t: ["VII в. до н. э.; под его влиянием — Маргиана и Согд; столица Бактры с мощной цитаделью.", "Mil. avv. VII asr; uning ta'sirida — Marg'iyona va So'g'd; poytaxti kuchli arkli Baqtra."] },
      { h: ["Древний Хорезм", "Qadimgi Xorazm"], t: ["Кюзелигыр: стена с башнями для лучников, дворец с деревянными колоннами и зернохранилище.", "Ko'zaliqir: kamonchilar uchun burjli devor, yog'och ustunli saroy va g'alla ombori."] }
    ]}
  ],
  recap: [
    { h: ["Бактры", "Baqtra"], t: ["Столица Древнебактрийского царства.", "Qadimgi Baqtriya poytaxti."] },
    { h: ["Кюзелигыр", "Ko'zaliqir"], t: ["Крепость-центр Древнего Хорезма.", "Qadimgi Xorazm markazi-qal'asi."] }
  ],
  qa: [
    { q: ["Какие народы жили у нас в VII–VI вв. до н. э.?", "Mil. avv. VII–VI asrlarda bizda qaysi xalqlar yashagan?"], a: ["Согдийцы, бактрийцы, хорезмийцы, саки и массагеты.", "So'g'dlar, baqtriyaliklar, xorazmliklar, saklar va massagetlar."] },
    { q: ["Где добывали лазурит?", "Lojuvard qayerda qazib olingan?"], a: ["В горах Бактрии.", "Baqtriya tog'larida."] },
    { q: ["Что такое сандал?", "Sandal nima?"], a: ["Отопительный очаг посреди комнаты.", "Xona o'rtasidagi isitish o'chog'i."] },
    { q: ["Кто рассказал о походе Нина на Бактрию?", "Ninning Baqtriyaga yurishini kim hikoya qilgan?"], a: ["Ктесий Книдский, врач персидского царя.", "Fors shohining tabibi Ktesiy Knidskiy."] }
  ],
  quiz: [
    { q: ["Как греки называли Амударью?", "Yunonlar Amudaryoni qanday atagan?"], o: [["Яксарт", "Yaksart"], ["Окс", "Oks"], ["Инд", "Hind"], ["Политимет", "Politimet"]], a: 1 },
    { q: ["Древний город Сурхандарьи:", "Surxondaryoning qadimiy shahri:"], o: [["Кызылтепа", "Qiziltepa"], ["Кюзелигыр", "Ko'zaliqir"], ["Коктепа", "Ko'ktepa"], ["Узункыр", "Uzunqir"]], a: 0 },
    { q: ["Кто жил в долинах Зарафшана и Кашкадарьи?", "Zarafshon va Qashqadaryo vodiylarida kim yashagan?"], o: [["Бактрийцы", "Baqtriyaliklar"], ["Согдийцы", "So'g'dlar"], ["Массагеты", "Massagetlar"], ["Хорезмийцы", "Xorazmliklar"]], a: 1 }
  ],
  cards: [
    { f: ["Согдиана", "So'g'diyona"], b: ["Страна согдийцев — Зарафшан и Кашкадарья", "So'g'dlar yurti — Zarafshon va Qashqadaryo"] },
    { f: ["Лазурит", "Lojuvard"], b: ["Синий камень из гор Бактрии", "Baqtriya tog'laridan ko'k tosh"] },
    { f: ["Массагеты", "Massagetlar"], b: ["Кочевники у Амударьи", "Amudaryo bo'yidagi ko'chmanchilar"] }
  ],
  match: [[["Афросиаб", "Afrosiyob"], ["Согд", "So'g'd"]], [["Кызылтепа", "Qiziltepa"], ["Бактрия", "Baqtriya"]], [["Кюзелигыр", "Ko'zaliqir"], ["Хорезм", "Xorazm"]], [["Еркурган", "Yerqo'rg'on"], ["Кашкадарья", "Qashqadaryo"]]],
  homework: ["Рассказать о древнем городе от имени участника археологической экспедиции.", "Qadimiy shahar haqida arxeologik ekspeditsiya a'zosi nomidan so'zlab berish."]
},
{
  id: 20, num: "21",
  title: ["Зороастризм и «Авеста»", "Zardushtiylik va «Avesto»"],
  sub: ["Добрая мысль, доброе слово, доброе дело", "Ezgu fikr, ezgu so'z, ezgu amal"],
  slides: [
    { type: "points", title: ["Заратуштра", "Zardusht"], items: [
      { h: ["Кто он", "U kim"], t: ["Реальный человек первой четверти 1 тыс. до н. э.; греки звали его Зороастр («астрон» — звезда).", "Mil. avv. 1-ming yillik birinchi choragida yashagan haqiqiy shaxs; yunonlar uni Zoroastr («astron» — yulduz) deb atagan."] },
      { h: ["Легенда", "Afsona"], t: ["Утром у реки он увидел в воде посланника Ахурамазды, пошёл за лучом света и в 30 лет стал проповедником.", "Ertalab daryo bo'yida suvda Ahura Mazda elchisini ko'rdi, nur ortidan borib, 30 yoshida targ'ibotchi bo'ldi."] },
      { h: ["Призыв к единству", "Birlikka da'vat"], t: ["Звал племена объединиться против завоевателей; обряды — под открытым небом у огня.", "Qabilalarni bosqinchilarga qarshi birlashishga chaqirgan; marosimlar — ochiq osmon ostida olov yonida."] }
    ]},
    { type: "relic", kind: "otashkada", name: ["Священный огонь", "Muqaddas olov"], what: ["Главный символ зороастрийцев", "Zardushtiylarning bosh ramzi"], facts: [
      ["Поклонялись огню, солнцу, земле, воде и звёздам; огонь, воду и землю нельзя осквернять.", "Olov, quyosh, yer, suv va yulduzlarga sig'inishgan; olov, suv va yerni bulg'ash mumkin emas."],
      ["Ахурамазда — верховный бог; Митра — бог солнца и света, его лук — радуга; Анахита — богиня воды и плодородия; Ахриман — зло и смерть.", "Ahura Mazda — oliy xudo; Mitra — quyosh va nur xudosi, kamoni — kamalak; Anahita — suv va hosildorlik ma'budasi; Ahriman — yovuzlik va o'lim."],
      ["Умерших не хоронили и не сжигали: кости, очищенные птицами, дождём и солнцем, клали в оссуарии.", "O'liklar ko'milmagan va yoqilmagan: qushlar, yomg'ir va quyosh tozalagan suyaklar ostadonlarga solingan."]
    ]},
    { type: "points", title: ["Заповеди «Авесты»", "«Avesto» o'gitlari"], items: [
      { h: ["«Строго установленные законы»", "«Qat'iy o'rnatilgan qonunlar»"], t: ["Через века после Заратуштры гимны и молитвы записали в книгу «Авеста». Памятник ей стоит в Ургенче.", "Zardushtdan asrlar o'tib madhiya va duolar «Avesto» kitobiga yozilgan. Unga haykal Urganchda turadi."] },
      { h: ["Преступления", "Jinoyatlar"], t: ["Разбой, грабёж, побои, кража скота; невозвращённый долг приравнивался к воровству.", "Talonchilik, bosqinchilik, kaltaklash, chorva o'g'irlash; qaytarilmagan qarz o'g'irlikka tenglashtirilgan."] },
      { h: ["Труд и природа", "Mehnat va tabiat"], t: ["Честно трудиться: ремесло, земледелие, скотоводство; беречь огонь, воду и землю.", "Halol mehnat: hunar, dehqonchilik, chorvachilik; olov, suv va yerni asrash."] },
      { h: ["Дети", "Bolalar"], t: ["Нельзя отнимать детей у родителей; детей надо учить: «учение — свет глаз».", "Bolalarni ota-onadan ajratish mumkin emas; bolalarni o'qitish kerak: «ilm — ko'z nuri»."] }
    ]},
    { type: "quote", text: ["«Мы обращаемся к Солнцу, Бессмертному свету, Чьи кони быстры… Стоят божества и счастье дарят Земле, данной Ахурамаздой».", "«Biz Quyoshga — o'lmas nurga, oti chopqir nurga murojaat qilamiz… Ilohlar turib, Ahura Mazda bergan Yerga baxt ato etadi»."], by: ["«Гимн Солнцу», «Авеста»", "«Quyosh madhiyasi», «Avesto»"] }
  ],
  recap: [
    { h: ["Три добра", "Uch ezgulik"], t: ["Добрая мысль, доброе слово, доброе дело.", "Ezgu fikr, ezgu so'z, ezgu amal."] },
    { h: ["«Авеста»", "«Avesto»"], t: ["Священная книга зороастрийцев.", "Zardushtiylarning muqaddas kitobi."] }
  ],
  qa: [
    { q: ["Что означает «Авеста»?", "«Avesto» nimani anglatadi?"], a: ["«Строго установленные законы».", "«Qat'iy o'rnatilgan qonunlar»."] },
    { q: ["Кто такой Ахриман?", "Ahriman kim?"], a: ["Бог зла и смерти.", "Yovuzlik va o'lim xudosi."] },
    { q: ["Как «Авеста» защищала детей?", "«Avesto» bolalarni qanday himoya qilgan?"], a: ["Нельзя отнимать у родителей; детей нужно учить.", "Ota-onadan ajratib bo'lmaydi; bolalarni o'qitish kerak."] }
  ],
  quiz: [
    { q: ["Верховный бог зороастрийцев:", "Zardushtiylarning oliy xudosi:"], o: [["Митра", "Mitra"], ["Ахурамазда", "Ahura Mazda"], ["Анахита", "Anahita"], ["Ахриман", "Ahriman"]], a: 1 },
    { q: ["Радуга — это лук…", "Kamalak — bu … kamoni"], o: [["Анахиты", "Anahita"], ["Митры", "Mitra"], ["Ахримана", "Ahriman"], ["Заратуштры", "Zardusht"]], a: 1 },
    { q: ["Во сколько лет Заратуштра стал проповедником?", "Zardusht necha yoshida targ'ibotchi bo'ldi?"], o: ["20", "30", "40", "50"], a: 1 }
  ],
  cards: [
    { f: ["Анахита", "Anahita"], b: ["Богиня воды и плодородия", "Suv va hosildorlik ma'budasi"] },
    { f: ["Митра", "Mitra"], b: ["Бог солнца и света", "Quyosh va nur xudosi"] },
    { f: ["Оссуарий", "Ostadon"], b: ["Сосуд для костей", "Suyak idishi"] }
  ],
  homework: ["Выписать три заповеди «Авесты», которые важны и сегодня, и объяснить почему.", "Bugun ham muhim bo'lgan «Avesto»ning uchta o'gitini yozib, sababini tushuntirish."]
}
);
