// 9-sinf. O'zbekiston tarixi — IV bo'lim: Qo'qon xonligi, harbiy salohiyat, manbalar (§26–36)
COURSES["9-uzb"].topics.push(
{
  id: 25, num: "26",
  title: ["Политика в эпоху Мингов", "Minglar davrida siyosat"],
  sub: ["Кокандское ханство 1709–1876", "Qo'qon xonligi 1709–1876"],
  slides: [
    { type: "timeline", title: ["Рождение ханства", "Xonlikning tug'ilishi"], events: [
      { y: "1709", t: ["Шахрух-бий из рода Минг установил независимую власть в Фергане", "Ming urug'idan Shohruxbiy Farg'onada mustaqil hokimiyat o'rnatdi"] },
      { y: "1733", t: ["Абдурахим-хан подчинил долину и взял Худжанд, Самарканд, Джизак", "Abdurahimxon vodiyni bo'ysundirib, Xo'jand, Samarqand, Jizzaxni oldi"] },
      { y: "1758", t: ["Эрдона-хан окончательно закрепил Худжанд; взяты Ош и Узген; первый «хан» среди Мингов", "Erdonaxon Xo'jandni uzil-kesil egalladi; O'sh va O'zgan olindi; Minglardan birinchi «xon»"] },
      { y: "1810", t: ["Ташкент полностью вошёл в ханство", "Toshkent to'liq xonlik tarkibiga kirdi"] },
      { y: "1842", t: ["Эмир Насрулла взял Коканд; «Ибрагим Хаёл» изгнан, на трон — Шерали-хан", "Amir Nasrullo Qo'qonni oldi; «Ibrohim Xayol» quvildi, taxtga — Sheralixon"] },
      { y: "1845", t: ["Мурад убил Шерали-хана; власть фактически у мингбаши Мусульманкула", "Murod Sheralixonni o'ldirdi; hokimiyat amalda mingboshi Musulmonqulda"] },
      { y: "1853", t: ["Перовский взял Ак-Мечеть — начало войны с Россией", "Perovskiy Oqmasjidni oldi — Rossiya bilan urush boshlanishi"] }
    ]},
    { type: "map", title: ["Рост ханства", "Xonlikning kengayishi"], steps: [
      { view: [66, 38, 78, 45], year: ["Шахрух-бий", "Shohruxbiy"], text: ["Коканд, Наманган, Маргилан и соседние города.", "Qo'qon, Namangan, Marg'ilon va qo'shni shaharlar."], marks: [{ c: "qoqon", t: ["Коканд", "Qo'qon"] }, { c: "namangan", t: ["Наманган", "Namangan"] }, { c: "margilon", t: ["Маргилан", "Marg'ilon"] }] },
      { view: [66, 38, 78, 45], year: ["Эрдона-хан", "Erdonaxon"], text: ["Худжанд, Ош, Узген.", "Xo'jand, O'sh, O'zgan."], marks: [{ c: "xojand", t: ["Худжанд", "Xo'jand"] }, { c: "osh", t: ["Ош", "O'sh"] }, { c: "uzgan", t: ["Узген", "O'zgan"] }] },
      { view: [64, 38, 78, 46], year: ["Алим-хан, Умар-хан", "Olimxon, Umarxon"], text: ["Ташкент (1810), Туркестан, Чимкент, часть Дашти Кипчака.", "Toshkent (1810), Turkiston, Chimkent, Dashti Qipchoqning bir qismi."], routes: [["qoqon", "xojand", "toshkent", "chimkent", "turkiston"]] },
      { view: [60, 38, 78, 47], year: "1853", text: ["Ак-Мечеть пала: погибли хоким Торакул и защитники.", "Oqmasjid quladi: hokim To'raqul va himoyachilar halok bo'ldi."], battles: [{ c: "oqmasjid" }] }
    ]},
    { type: "relic", kind: "kitob", name: ["Легенда о «Золотой колыбели»", "«Oltin beshik» afsonasi"], what: ["Обоснование права Мингов на трон", "Minglarning taxtga huquqini asoslash"], facts: [
      ["Трон требовал происхождения от Чингиза или Афрасиаба — Шахрух-бий им не был.", "Taxt uchun Chingiz yoki Afrosiyob avlodi bo'lish kerak edi — Shohruxbiy emas edi."],
      ["Легенда: Бабур, уходя к Кабулу, оставил младенца в золотой колыбели; его потомки — Минги.", "Afsona: Bobur Kobulga ketayotib go'dakni oltin beshikda qoldirgan; uning avlodlari — Minglar."],
      ["Эту легенду использовала поэма «Умар-наме» (1820).", "Bu afsonadan «Umarnoma» (1820) dostoni foydalangan."]
    ]},
    { type: "points", title: ["Правители", "Hukmdorlar"], items: [
      { h: ["Нарбута-бий", "Norbo'tabiy"], t: ["Самое долгое правление — мир и рост хозяйства.", "Eng uzoq hukmronlik — tinchlik va xo'jalik o'sishi."] },
      { h: ["Алим-хан", "Olimxon"], t: ["Строгая военная дисциплина; проверил льготы сейидов и эшанов.", "Qattiq harbiy intizom; sayyid va eshonlar imtiyozlarini tekshirdi."] },
      { h: ["Мухаммад Али-хан", "Muhammad Alixon"], t: ["Присоединил Каратегин, Куляб, Дарваз, Ура-тюбе.", "Qorategin, Ko'lob, Darvoz, O'ratepani qo'shib oldi."] },
      { h: ["Худояр-хан", "Xudoyorxon"], t: ["Даже без Мусульманкула не смог править самостоятельно.", "Musulmonqulsiz ham mustaqil boshqara olmadi."] }
    ]}
  ],
  recap: [
    { h: ["1709", "1709"], t: ["Начало Кокандского ханства.", "Qo'qon xonligi boshlanishi."] },
    { h: ["1853", "1853"], t: ["Падение Ак-Мечети.", "Oqmasjidning qulashi."] }
  ],
  qa: [
    { q: ["Зачем Мингам нужна была легенда о «Золотой колыбели»?", "Minglarga «Oltin beshik» afsonasi nega kerak edi?"], a: ["Чтобы доказать право на трон через родство с Бабуром.", "Bobur bilan qarindoshlik orqali taxtga huquqni isbotlash uchun."] },
    { q: ["Почему ханство ослабло в 1840-х?", "1840-yillarda xonlik nega zaiflashdi?"], a: ["Борьба за трон, власть кипчаков, вмешательство Бухары.", "Taxt uchun kurash, qipchoqlar hukmi, Buxoro aralashuvi."] }
  ],
  quiz: [
    { q: ["Основатель Кокандского ханства:", "Qo'qon xonligi asoschisi:"], o: [["Шахрух-бий", "Shohruxbiy"], ["Эрдона-хан", "Erdonaxon"], ["Умар-хан", "Umarxon"], ["Алим-хан", "Olimxon"]], a: 0 },
    { q: ["Кто взял Ак-Мечеть в 1853 г.?", "1853-yilda Oqmasjidni kim oldi?"], o: [["Перовский", "Perovskiy"], ["Бекович", "Bekovich"], ["Черняев", "Chernyayev"], ["Кауфман", "Kaufman"]], a: 0 },
    { q: ["Мусульманкул был…", "Musulmonqul kim edi?"], o: [["Ханом", "Xon"], ["Мингбаши кипчаков", "Qipchoqlar mingboshisi"], ["Послом", "Elchi"], ["Поэтом", "Shoir"]], a: 1 }
  ],
  cards: [
    { f: ["Минги", "Minglar"], b: ["Узбекский род, династия Коканда", "O'zbek urug'i, Qo'qon sulolasi"] },
    { f: ["Ак-Мечеть", "Oqmasjid"], b: ["Крепость на Сырдарье, пала в 1853 г.", "Sirdaryodagi qal'a, 1853-yilda qulagan"] }
  ],
  order: [["Шахрух-бий", "Shohruxbiy"], ["Эрдона-хан", "Erdonaxon"], ["Ташкент в ханстве", "Toshkent xonlikda"], ["Насрулла в Коканде", "Nasrullo Qo'qonda"], ["Падение Ак-Мечети", "Oqmasjid qulashi"]],
  orderTitle: ["Порядок событий", "Voqealar tartibi"],
  homework: ["Составить родословную Мингов.", "Minglar shajarasini tuzish."]
},
{
  id: 26, num: "27",
  title: ["Государственное управление в Кокандском ханстве", "Qo'qon xonligida davlat boshqaruvi"],
  sub: ["Мингбаши, беклар-беги, хокимы", "Mingboshi, beklarbegi, hokimlar"],
  slides: [
    { type: "pyramid", title: ["Центральная власть", "Markaziy hokimiyat"], items: [
      { h: ["Хан", "Xon"], t: ["Даргох — высший орган", "Dargoh — oliy organ"] },
      { h: ["Мингбаши", "Mingboshi"], t: ["С Умар-хана вместо кушбеги: главный визирь и главнокомандующий", "Umarxondan qushbegi o'rniga: bosh vazir va bosh qo'mondon"] },
      { h: ["Диванбеги · шигаул", "Devonbegi · shig'ovul"], t: ["Казна · приём послов", "Xazina · elchilarni qabul qilish"] },
      { h: ["Шейх-уль-ислам · кази-калян", "Shayxulislom · qozikalon"], t: ["Религия · суд", "Din · sud"] }
    ]},
    { type: "relic", kind: "muhr", name: ["Беклар-беги Ташкента", "Toshkent beklarbegisi"], what: ["Титул с 1831 г.", "1831-yildan unvon"], facts: [
      ["Мухаммад Али-хан дал титул только наместнику Ташкента.", "Muhammad Alixon unvonni faqat Toshkent noibiga bergan."],
      ["Он контролировал Туркестан, Чимкент, Аулие-Ату — далёкий север ханства.", "U Turkiston, Chimkent, Avliyoota — xonlikning uzoq shimolini nazorat qilgan."]
    ]},
    { type: "points", title: ["Местное управление", "Mahalliy boshqaruv"], items: [
      { h: ["Области", "Viloyatlar"], t: ["Маргилан, Андижан, Шахрихан, Наманган, Худжанд, Чуст, Исфара, Ура-тюбе, Курама, Ташкент, Туркестан — хокимы.", "Marg'ilon, Andijon, Shahrixon, Namangan, Xo'jand, Chust, Isfara, O'ratepa, Qurama, Toshkent, Turkiston — hokimlar."] },
      { h: ["Ступени", "Bosqichlar"], t: ["Область → саркория → аксакальство и аминство.", "Viloyat → sarkorlik → oqsoqollik va aminlik."] },
      { h: ["Коканд", "Qo'qon"], t: ["Управлял сам хан: в 1820-х — 3 тыс. домов, в 1850-х — 8 тыс.", "Xonning o'zi boshqargan: 1820-yillarda 3 ming, 1850-yillarda 8 ming uy."] },
      { h: ["Размер", "Hajmi"], t: ["Долина 22,2 тыс. км², с горами — 80 тыс. км²; ханство в 5 раз больше Хивы.", "Vodiy 22,2 ming km², tog'lar bilan — 80 ming km²; xonlik Xivadan 5 baravar katta."] }
    ]}
  ],
  recap: [
    { h: ["Мингбаши", "Mingboshi"], t: ["Визирь и полководец.", "Vazir va sarkarda."] },
    { h: ["1831", "1831"], t: ["Титул беклар-беги.", "Beklarbegi unvoni."] }
  ],
  qa: [
    { q: ["Почему кушбеги переименовали в мингбаши?", "Qushbegi nega mingboshi deb o'zgartirildi?"], a: ["Военные дела стали главными — визирь командовал армией.", "Harbiy ishlar birinchi o'ringa chiqdi — vazir qo'shinni boshqardi."] },
    { q: ["Кто был низшим звеном управления?", "Boshqaruvning eng quyi bo'g'ini kim?"], a: ["Аксакалы и амины.", "Oqsoqollar va aminlar."] }
  ],
  quiz: [
    { q: ["Кто принимал иностранных послов?", "Chet el elchilarini kim qabul qilgan?"], o: [["Шигаул", "Shig'ovul"], ["Мингбаши", "Mingboshi"], ["Аксакал", "Oqsoqol"], ["Муфтий", "Muftiy"]], a: 0 },
    { q: ["Титул наместника Ташкента:", "Toshkent noibining unvoni:"], o: [["Аталык", "Otaliq"], ["Беклар-беги", "Beklarbegi"], ["Инак", "Inoq"], ["Додхох", "Dodxoh"]], a: 1 }
  ],
  cards: [
    { f: ["Саркор", "Sarkor"], b: ["Помощник хокима, сборщик налогов", "Hokim yordamchisi, soliq yig'uvchi"] },
    { f: ["Шигаул", "Shig'ovul"], b: ["Приём послов", "Elchilarni qabul qilish"] }
  ],
  homework: ["Таблица: должность — обязанности — титул.", "Jadval: mansab — vazifa — unvon."]
},
{
  id: 27, num: "28",
  title: ["Социально-экономическая жизнь в Кокандском ханстве", "Qo'qon xonligida ijtimoiy-iqtisodiy hayot"],
  sub: ["Земля, вода, ремёсла", "Yer, suv, hunarlar"],
  slides: [
    { type: "points", title: ["Земля", "Yer"], items: [
      { h: ["Мульк", "Mulk"], t: ["Частные земли.", "Xususiy yerlar."] },
      { h: ["Амлок", "Amlok"], t: ["Государственные земли, леса, пастбища.", "Davlat yerlari, o'rmon, yaylovlar."] },
      { h: ["Вакф", "Vaqf"], t: ["Земли мечетей и медресе.", "Masjid va madrasalar yerlari."] },
      { h: ["Сады", "Bog'lar"], t: ["Запад долины — сады и виноградники (Худжанд, Канибадам, Исфара).", "Vodiy g'arbi — bog' va tokzorlar (Xo'jand, Konibodom, Isfara)."] }
    ]},
    { type: "relic", kind: "charxpalak", name: ["Каналы Ферганы", "Farg'ona kanallari"], what: ["Новый этап орошения XIX в.", "XIX asr sug'orishning yangi bosqichi"], facts: [
      ["При Алим-хане от реки Сох проведено 6 каналов на юг долины.", "Olimxon davrida So'x daryosidan vodiy janubiga 6 kanal chiqarildi."],
      ["1800–1803: новые каналы для освоения земель.", "1800–1803: yangi yerlarni o'zlashtirish uchun kanallar."],
      ["Улугнар (1868–1871) — самый большой канал долины.", "Ulug'nahr (1868–1871) — vodiyning eng katta kanali."]
    ]},
    { type: "relic", kind: "ipak", name: ["Шёлк Маргилана", "Marg'ilon ipagi"], what: ["Специализация городов", "Shaharlar ixtisoslashuvi"], facts: [
      ["Города Коканд, Маргилан, Андижан, Ош, Туракурган, Чуст, Худжанд быстро росли.", "Qo'qon, Marg'ilon, Andijon, O'sh, To'raqo'rg'on, Chust, Xo'jand tez o'sdi."],
      ["Маргилан славился шелководством и тканями.", "Marg'ilon ipakchilik va matolari bilan mashhur edi."],
      ["Ценилось искусство рукописной книги и переплёта.", "Qo'lyozma kitob va muqovasozlik san'ati qadrlangan."]
    ]}
  ],
  recap: [
    { h: ["Амлок", "Amlok"], t: ["Государственная земля.", "Davlat yeri."] },
    { h: ["Улугнар", "Ulug'nahr"], t: ["Крупнейший канал.", "Eng katta kanal."] }
  ],
  qa: [
    { q: ["Какие четыре формы землевладения были в ханстве?", "Xonlikda qaysi to'rt xil yer egaligi bo'lgan?"], a: ["Мульк, амлок, вакф и общинные/пожалованные земли.", "Mulk, amlok, vaqf va jamoa/in'om yerlari."] },
    { q: ["Чем славился Маргилан?", "Marg'ilon nimasi bilan mashhur?"], a: ["Шёлком.", "Ipagi bilan."] }
  ],
  quiz: [
    { q: ["Самый большой канал Ферганы XIX в.:", "XIX asr Farg'onaning eng katta kanali:"], o: [["Улугнар", "Ulug'nahr"], ["Даргом", "Darg'om"], ["Шахрихансай", "Shahrixonsoy"], ["Анхор", "Anhor"]], a: 0 },
    { q: ["Мульк — это…", "Mulk — bu…"], o: [["Частная земля", "Xususiy yer"], ["Налог", "Soliq"], ["Должность", "Mansab"], ["Канал", "Kanal"]], a: 0 }
  ],
  cards: [
    { f: ["Вакф", "Vaqf"], b: ["Земля на благие цели", "Xayrli maqsadga berilgan yer"] },
    { f: ["Сох", "So'x"], b: ["Река, из которой вели 6 каналов", "6 kanal chiqarilgan daryo"] }
  ],
  homework: ["Найти на карте города-ремесленные центры долины.", "Xaritada vodiyning hunarmandchilik shaharlarini topish."]
},
{
  id: 28, num: "29",
  title: ["Национальная одежда в Кокандском ханстве", "Qo'qon xonligida milliy kiyim"],
  sub: ["Тюбетейка, мунисак, яхтак", "Do'ppi, munisak, yaktak"],
  slides: [
    { type: "relic", kind: "doppi", name: ["Тюбетейка", "Do'ppi"], what: ["Символ элегантности", "Nafislik ramzi"], facts: [
      ["Ферганские, чустские, ташкентские, наманганские — у каждой свой узор.", "Farg'ona, Chust, Toshkent, Namangan do'ppilari — har birining o'z naqshi."],
      ["К XIX в. тюбетейки вытеснили войлочный кулох (23–26 см).", "XIX asrga kelib do'ppi kigiz kulohni (23–26 sm) siqib chiqardi."],
      ["Модно стало обматывать тюрбан поверх тюбетейки.", "Do'ppi ustidan salla o'rash odat bo'ldi."]
    ]},
    { type: "points", title: ["Женская одежда", "Ayollar kiyimi"], items: [
      { h: ["Головной убор", "Bosh kiyim"], t: ["Платки на праздники; тюбетейки с вышивкой ироки или кашта.", "Bayramlarda ro'mol; iroqi yoki kashta tikilgan do'ppilar."] },
      { h: ["Мунисак, камзул", "Munisak, kamzul"], t: ["Мунисак на подкладке, позже — узкие короткие камзулы.", "Astarli munisak, keyinroq — tor qisqa kamzullar."] },
      { h: ["Ткани", "Matolar"], t: ["Бекасам, адрас, бархат, духоба; обувь — махси и кавуши.", "Beqasam, adras, baxmal, duxoba; poyabzal — mahsi va kavush."] }
    ]},
    { type: "points", title: ["Мужская одежда", "Erkaklar kiyimi"], items: [
      { h: ["Яхтак", "Yaktak"], t: ["Сезонная рубаха; сверху халат спокойных цветов.", "Mavsumiy ko'ylak; ustidan sokin rangli to'n."] },
      { h: ["Тюрбан", "Salla"], t: ["Цвет и способ обматывания показывали статус; кулох, каллапуш, аракчин, калпак.", "Rangi va o'ralishi maqomni ko'rsatgan; kuloh, kallapush, araqchin, qalpoq."] }
    ]}
  ],
  recap: [
    { h: ["Тюбетейка", "Do'ppi"], t: ["Символ элегантности.", "Nafislik ramzi."] },
    { h: ["Мунисак", "Munisak"], t: ["Женская верхняя одежда.", "Ayollar ustki kiyimi."] }
  ],
  qa: [
    { q: ["Что показывал тюрбан?", "Salla nimani ko'rsatgan?"], a: ["Положение и статус человека.", "Insonning mavqei va maqomini."] },
    { q: ["Что сменило кулох?", "Kulohni nima almashtirdi?"], a: ["Тюбетейка.", "Do'ppi."] }
  ],
  quiz: [
    { q: ["Мужская сезонная рубаха:", "Erkaklar mavsumiy ko'ylagi:"], o: [["Яхтак", "Yaktak"], ["Мунисак", "Munisak"], ["Жегде", "Jegde"], ["Камзул", "Kamzul"]], a: 0 },
    { q: ["Полушёлковая переливающаяся ткань:", "Tovlanuvchi yarim ipak mato:"], o: [["Бекасам", "Beqasam"], ["Бязь", "Bo'z"], ["Войлок", "Kigiz"], ["Кожа", "Charm"]], a: 0 }
  ],
  cards: [
    { f: ["Кулох", "Kuloh"], b: ["Войлочный конический головной убор", "Kigiz konussimon bosh kiyim"] },
    { f: ["Кавуши", "Kavush"], b: ["Обувь поверх махси", "Mahsi ustidan kiyiladigan poyabzal"] }
  ],
  homework: ["Принести или нарисовать тюбетейку своего региона.", "O'z hududingiz do'ppisini olib kelish yoki chizish."]
},
{
  id: 29, num: "30",
  title: ["Внутренняя и внешняя торговля. Налоги", "Ichki va tashqi savdo. Soliq tizimi"],
  sub: ["Китайский чай и кокандская бумага", "Xitoy choyi va Qo'qon qog'ozi"],
  slides: [
    { type: "map", title: ["Торговые пути Коканда", "Qo'qon savdo yo'llari"], steps: [
      { view: [62, 36, 80, 46], year: ["Внутри", "Ichki"], text: ["Из Коканда в Ташкент — хлопок, шёлк, ткани; обратно — более 10 тыс. верблюдов с зерном и металлом.", "Qo'qondan Toshkentga — paxta, ipak, mato; qaytishda — 10 mingdan ortiq tuyada don va metall."], routes: [["qoqon", "xojand", "toshkent"]] },
      { view: [62, 36, 80, 46], year: ["Китай", "Xitoy"], text: ["С Эрдона-хана купцы долины — посредники: чай, фарфор, шёлк, серебро, мускус, ревень.", "Erdonaxondan vodiy savdogarlari — vositachi: choy, chinni, ipak, kumush, mushk, rovoch."], routes: [["qoqon", "uzgan", "qoshgar"]] },
      { view: [62, 36, 80, 46], year: "1813", text: ["Договор с Китаем: хан получил право брать пошлину с купцов в Кашгаре.", "Xitoy bilan shartnoma: xon Qoshg'ardagi savdogarlardan boj olish huquqini oldi."], marks: [{ c: "qoshgar", t: ["Кашгар", "Qoshg'ar"] }] }
    ]},
    { type: "relic", kind: "qogoz", name: ["Кокандская бумага", "Qo'qon qog'ozi"], what: ["Самарканд и Коканд — центры бумаги", "Samarqand va Qo'qon — qog'oz markazlari"], facts: [
      ["Государственные документы, письма и книги писали на самаркандской и кокандской бумаге.", "Davlat hujjatlari, xatlar va kitoblar Samarqand va Qo'qon qog'ozida yozilgan."],
      ["В Бухару везли сорт «иштар-хани», из Китая — «абришам».", "Buxoroga «ishtarxoniy» navi, Xitoydan — «abrisham» olib kelingan."]
    ]},
    { type: "points", title: ["Налоги", "Soliqlar"], items: [
      { h: ["Харадж", "Xiroj"], t: ["Натурой: от 1/3 до 1/5 урожая зерна и хлопка.", "Natura: don va paxta hosilining 1/3 dan 1/5 gacha."] },
      { h: ["Танабана", "Tanobona"], t: ["Деньгами — с садов и бахчей.", "Pulda — bog' va polizlardan."] },
      { h: ["Закят", "Zakot"], t: ["1/40 (2,5%) стоимости имущества.", "Mol-mulk qiymatining 1/40 qismi (2,5%)."] },
      { h: ["Сборщики", "Yig'uvchilar"], t: ["Саркоры следили за амлокдорами и мирзами; книги учёта доходов.", "Sarkorlar amlokdor va mirzalarni nazorat qilgan; daromad daftarlari."] }
    ]}
  ],
  recap: [
    { h: ["1813", "1813"], t: ["Пошлина в Кашгаре.", "Qoshg'arda boj."] },
    { h: ["Закят", "Zakot"], t: ["2,5% имущества.", "Mulkning 2,5%."] }
  ],
  qa: [
    { q: ["Что ввозили из Китая?", "Xitoydan nima olib kelingan?"], a: ["Чай, шёлк, фарфор, бумагу, серебро, мускус, ревень.", "Choy, ipak, chinni, qog'oz, kumush, mushk, rovoch."] },
    { q: ["Чем танабана отличалась от хараджа?", "Tanobona xirojdan nimasi bilan farq qilgan?"], a: ["Платилась деньгами и с садов и бахчей.", "Pulda va bog'-polizlardan to'langan."] }
  ],
  quiz: [
    { q: ["Размер закята:", "Zakot miqdori:"], o: [["1/10", "1/10"], ["1/40", "1/40"], ["1/3", "1/3"], ["1/5", "1/5"]], a: 1 },
    { q: ["Где Коканд брал пошлину по договору 1813 г.?", "1813-yilgi shartnoma bo'yicha Qo'qon qayerda boj olgan?"], o: [["Кашгар", "Qoshg'ar"], ["Бухара", "Buxoro"], ["Оренбург", "Orenburg"], ["Хива", "Xiva"]], a: 0 }
  ],
  cards: [
    { f: ["Харадж", "Xiroj"], b: ["Земельный налог натурой", "Natura shaklidagi yer solig'i"] },
    { f: ["Иштар-хани", "Ishtarxoniy"], b: ["Сорт кокандской бумаги", "Qo'qon qog'ozi navi"] }
  ],
  homework: ["Список ввозимых и вывозимых товаров ханства.", "Xonlikning import va eksport mollari ro'yxati."]
},
{
  id: 30, num: "31",
  title: ["Образование и культура в Кокандском ханстве", "Qo'qon xonligida ta'lim va madaniyat"],
  sub: ["Школа, медресе, «Хафтияк»", "Maktab, madrasa, «Haftiyak»"],
  slides: [
    { type: "relic", kind: "kitob", name: ["Путь ученика", "O'quvchi yo'li"], what: ["От букв до «Гулистана»", "Harflardan «Guliston»gacha"], facts: [
      ["Учитель вешал на стену таблички с буквами; учили с восхода до заката, в пятницу — отдых.", "Ustoz harf yozilgan taxtachalarni devorga osgan; quyosh chiqishidan botishigacha o'qilgan, juma — dam."],
      ["Затем «Хафтияк» (1/7 Корана), таджвид, Коран, «Чор китоб».", "So'ng «Haftiyak» (Qur'onning 1/7 qismi), tajvid, Qur'on, «Chor kitob»."],
      ["Потом Суфи Аллаяр, «Бустан» и «Гулистан» Саади — его строки высечены у Совбеза ООН.", "Keyin So'fi Olloyor, Sa'diyning «Bo'ston» va «Guliston»i — uning satrlari BMT Xavfsizlik Kengashi binosida bitilgan."],
      ["Начальная школа — 2–5 лет, старшая — 5–7 лет; для девочек — атинаи.", "Boshlang'ich maktab — 2–5 yil, yuqori — 5–7 yil; qizlarga — otinoyilar."]
    ]},
    { type: "relic", kind: "madrasa", name: ["Медресе ханства", "Xonlik madrasalari"], what: ["Более 350 к середине XIX в.", "XIX asr o'rtasida 350 dan ortiq"], facts: [
      ["Коканд: Нарбута-бий, Джоме, Чалпак, Миён Хазрат и др.", "Qo'qon: Norbo'tabiy, Jome, Chalpak, Miyon Hazrat va b."],
      ["Ташкент: Кукельдаш, Баракхан, Абдулкасим-эшон; Худжанд, Маргилан.", "Toshkent: Ko'kaldosh, Baroqxon, Abdulqosim eshon; Xo'jand, Marg'ilon."],
      ["Учили фикх, хадисы, логику, математику, медицину — точные науки отставали от Европы; содержались на вакф.", "Fiqh, hadis, mantiq, matematika, tibbiyot o'qitilgan — aniq fanlar Yevropadan orqada; vaqf hisobiga."]
    ]},
    { type: "quote", text: ["«51 год я преподавала, и каждый год у меня было по 20–30 учениц».", "«51 yil dars berdim, har yili 20–30 tadan shogirdim bo'lardi»."], by: ["Дилшоди Барно, воспоминания", "Dilshodi Barno, xotiralar"] }
  ],
  recap: [
    { h: ["350+", "350+"], t: ["Медресе ханства.", "Xonlik madrasalari."] },
    { h: ["«Гулистан»", "«Guliston»"], t: ["Саади — у ООН.", "Sa'diy — BMTda."] }
  ],
  qa: [
    { q: ["Что такое «Хафтияк»?", "«Haftiyak» nima?"], a: ["Книга, содержащая седьмую часть Корана.", "Qur'onning yettidan bir qismini o'z ichiga olgan kitob."] },
    { q: ["Кто учил девочек?", "Qizlarni kim o'qitgan?"], a: ["Атинаи — женщины-учителя.", "Otinoyilar — ayol ustozlar."] }
  ],
  quiz: [
    { q: ["Сколько медресе было в ханстве в середине XIX в.?", "XIX asr o'rtasida xonlikda nechta madrasa bo'lgan?"], o: ["50", "150", ["Более 350", "350 dan ortiq"], "1000"], a: 2 },
    { q: ["Автор «Гулистана»:", "«Guliston» muallifi:"], o: [["Саади", "Sa'diy"], ["Навои", "Navoiy"], ["Бедиль", "Bedil"], ["Фузули", "Fuzuliy"]], a: 0 }
  ],
  cards: [
    { f: ["Атинаи", "Otinoyi"], b: ["Учительница для девочек", "Qizlar ustozi"] },
    { f: ["Таджвид", "Tajvid"], b: ["Правильное чтение Корана", "Qur'onni to'g'ri o'qish"] }
  ],
  homework: ["Сравнить школу того времени и нынешнюю.", "O'sha davr maktabini hozirgisi bilan solishtirish."]
},
{
  id: 31, num: "32",
  title: ["Литературная среда в Кокандском ханстве", "Qo'qon xonligida adabiy muhit"],
  sub: ["Умар-хан, Надира, Увайси, Гулхани, Махмур", "Umarxon, Nodira, Uvaysiy, Gulxaniy, Maxmur"],
  slides: [
    { type: "person", name: ["Умар-хан (Амири)", "Umarxon (Amiriy)"], years: "1810–1822", role: ["Хан и поэт", "Xon va shoir"], look: { hat: "turban", beard: "short", robe: "#2e5a3a", robe2: "#d4af37", hair: "#1e1610", beardColor: "#1e1610" }, facts: [
      ["Писал на узбекском и персидском под псевдонимом Амири; диван издан в Стамбуле (1882) и Ташкенте (1905).", "O'zbek va fors tilida Amiriy taxallusi bilan yozgan; devoni Istanbul (1882) va Toshkentda (1905) nashr etilgan."],
      ["Вокруг него — более 70 поэтов; 1821: Фазли составил «Мажмуа-и шоирон».", "Atrofida 70 dan ortiq shoir; 1821: Fazliy «Majmuai shoiron»ni tuzgan."],
      ["Строил мечети и медресе в Коканде, Ташкенте, Туркестане; основал город Шахрихан.", "Qo'qon, Toshkent, Turkistonda masjid-madrasalar qurdirgan; Shahrixon shahrini bunyod etgan."]
    ]},
    { type: "person", name: ["Надира (Махларайим)", "Nodira (Mohlaroyim)"], years: "1792–1842", role: ["Поэтесса, просветительница, государственный деятель", "Shoira, ma'rifatparvar, davlat arbobi"], look: { hat: "scarf", beard: "none", robe: "#6a2a4a", robe2: "#d4af37", hair: "#1e1610" }, facts: [
      ["Псевдонимы «Нодира», «Комила», «Макнуна»; в 1807 г. стала женой Умар-хана.", "«Nodira», «Komila», «Maknuna» taxalluslari; 1807-yilda Umarxonga turmushga chiqqan."],
      ["Покровительствовала переписке книг и поэтам.", "Kitob ko'chirish va shoirlarga homiylik qilgan."],
      ["Погибла в 1842 г., когда эмир Насрулла взял Коканд.", "1842-yilda amir Nasrullo Qo'qonni olganda halok bo'lgan."]
    ]},
    { type: "person", name: ["Увайси (Джахан-атын)", "Uvaysiy (Jahon otin)"], years: "1779–1845", role: ["Поэтесса и учительница", "Shoira va muallima"], look: { hat: "scarf", beard: "none", robe: "#3a4a6a", robe2: "#c0a060", hair: "#2a2018", old: true }, facts: [
      ["Была хальфой, затем учила девочек в школе.", "Xalfa bo'lgan, keyin maktabda qizlarni o'qitgan."],
      ["Путешествовала с Надирой по Канибадаму, Худжанду, Ташкенту, Андижану.", "Nodira bilan Konibodom, Xo'jand, Toshkent, Andijonga borgan."],
      ["Умар-хан построил ей дом в Маргилане — сейчас дом-музей.", "Umarxon unga Marg'ilonda uy qurib bergan — hozir uy-muzey."]
    ]},
    { type: "points", title: ["Сатира", "Hajviyot"], items: [
      { h: ["Гулхани", "Gulxaniy"], t: ["Работал кочегаром бани (гулах) — отсюда псевдоним; «Зарбулмасал» — около 400 пословиц.", "Hammom gulxanida o'tchi bo'lgan — taxallusi shundan; «Zarbulmasal» — 400 ga yaqin maqol."] },
      { h: ["Махмур", "Maxmur"], t: ["† 1844; 69 сатир (3717 строк); «Качества Каримкули Мехтара».", "† 1844; 69 hajviya (3717 misra); «Karimqul mehtar sifati»."] },
      { h: ["Наследники", "Davomchilar"], t: ["Эта среда подготовила Мукими и Фурката.", "Bu muhit Muqimiy va Furqatni tayyorladi."] }
    ]}
  ],
  recap: [
    { h: ["Амири", "Amiriy"], t: ["Псевдоним Умар-хана.", "Umarxon taxallusi."] },
    { h: ["«Зарбулмасал»", "«Zarbulmasal»"], t: ["Гулхани.", "Gulxaniy."] }
  ],
  qa: [
    { q: ["Почему Гулхани взял такой псевдоним?", "Gulxaniy nega shunday taxallus olgan?"], a: ["Он работал истопником бани — «гулах».", "U hammom gulxanida o'tchi bo'lgan."] },
    { q: ["Что символизирует гранат в руке Увайси?", "Uvaysiy qo'lidagi anor nimani anglatadi?"], a: ["Её знаменитые стихи-загадки о гранате — мудрость и щедрость.", "Uning anor haqidagi mashhur chistonlari — donolik va saxovat."] }
  ],
  quiz: [
    { q: ["Сколько поэтов окружало Умар-хана?", "Umarxon atrofida nechta shoir bo'lgan?"], o: ["10", "30", ["Более 70", "70 dan ortiq"], "200"], a: 2 },
    { q: ["Чей дом-музей в Маргилане?", "Marg'ilondagi uy-muzey kimniki?"], o: [["Увайси", "Uvaysiy"], ["Надиры", "Nodira"], ["Махмура", "Maxmur"], ["Фурката", "Furqat"]], a: 0 },
    { q: ["Автор «Зарбулмасала»:", "«Zarbulmasal» muallifi:"], o: [["Гулхани", "Gulxaniy"], ["Махмур", "Maxmur"], ["Фазли", "Fazliy"], ["Мукими", "Muqimiy"]], a: 0 }
  ],
  cards: [
    { f: ["«Мажмуа-и шоирон»", "«Majmuai shoiron»"], b: ["Сборник поэтов, 1821", "Shoirlar to'plami, 1821"] },
    { f: ["Махмур", "Maxmur"], b: ["Сатирик, ум. 1844", "Hajvchi, 1844-yilda vafot etgan"] }
  ],
  match: [[["Амири", "Amiriy"], ["Умар-хан", "Umarxon"]], [["Комила", "Komila"], ["Надира", "Nodira"]], [["Джахан-атын", "Jahon otin"], ["Увайси", "Uvaysiy"]], [["Мухаммад Шариф", "Muhammad Sharif"], ["Гулхани", "Gulxaniy"]]],
  homework: ["Выучить газель Надиры или Увайси.", "Nodira yoki Uvaysiy g'azalini yodlash."]
},
{
  id: 32, num: "33",
  title: ["Внешняя политика Кокандского ханства", "Qo'qon xonligining tashqi siyosati"],
  sub: ["Китай, Россия, Османы, Индия, Бухара", "Xitoy, Rossiya, Usmonlilar, Hindiston, Buxoro"],
  slides: [
    { type: "map", title: ["Соседи и союзники", "Qo'shnilar va ittifoqchilar"], steps: [
      { view: [30, 20, 95, 58], year: ["Китай", "Xitoy"], text: ["1757–1759: Китай занял Восточный Туркестан; Коканд добился льгот купцам, обещал не пускать ходжей Джахангира.", "1757–1759: Xitoy Sharqiy Turkistonni oldi; Qo'qon savdogarlarga imtiyoz oldi, Jahongir xo'jalar avlodini qo'ymaslikka va'da berdi."], routes: [["qoqon", "qoshgar"]] },
      { view: [30, 20, 95, 58], year: ["Россия", "Rossiya"], text: ["С 1810 г. дипломатия; торговля росла при Умар-хане и Мухаммад Али-хане.", "1810-yildan diplomatiya; savdo Umarxon va Muhammad Alixon davrida o'sdi."], routes: [["qoqon", "orenburg"]] },
      { view: [30, 20, 95, 58], year: ["Османы", "Usmonlilar"], text: ["Посол Ходжа Мир-Курбан при Умар-хане; посольства 1833 и 1837 гг. просили военных инструкторов. Секреты передавали устно.", "Umarxon davrida elchi Xo'ja Mir Qurbon; 1833 va 1837-yilgi elchiliklar harbiy o'qituvchi so'ragan. Sirlar og'zaki yetkazilgan."], routes: [["qoqon", "konstantinopol"]] },
      { view: [30, 20, 95, 58], year: ["Индия", "Hindiston"], text: ["Через Индию — связь с Британией: учения кокандских воинов по британскому образцу.", "Hindiston orqali Britaniya bilan aloqa: Qo'qon askarlarini Britaniya usulida mashq qildirish."], routes: [["qoqon", "agra"]] }
    ]},
    { type: "points", title: ["Почему спорили с Бухарой", "Buxoro bilan nega nizolashgan"], items: [
      { h: ["1", "1"], t: ["Бухара считала Фергану своей землёй со времён Шейбанидов и Аштарханидов.", "Buxoro Farg'onani Shayboniylar va Ashtarxoniylardan beri o'z yeri deb bilgan."] },
      { h: ["2", "2"], t: ["Эмират хотел быть лидером трёх узбекских государств.", "Amirlik uch o'zbek davlatining yetakchisi bo'lishni istagan."] },
      { h: ["3", "3"], t: ["Коканд расширялся за счёт спорных областей (Ура-тюбе, Джизак).", "Qo'qon bahsli hududlar (O'ratepa, Jizzax) hisobiga kengaygan."] },
      { h: ["Жалоба", "Shikoyat"], t: ["Эмир Хайдар писал султану Махмуду II против Умар-хана.", "Amir Haydar sulton Mahmud II ga Umarxon ustidan maktub yozgan."] }
    ]}
  ],
  recap: [
    { h: ["1810", "1810"], t: ["Связи с Россией.", "Rossiya bilan aloqa."] },
    { h: ["1833 / 1837", "1833 / 1837"], t: ["Посольства в Стамбул.", "Istanbulga elchiliklar."] }
  ],
  qa: [
    { q: ["Почему в письмах в Стамбул не писали о политике?", "Istanbulga xatlarda nega siyosat yozilmagan?"], a: ["Чтобы тайны не попали к врагам — их передавали устно.", "Sirlar dushmanga tushmasligi uchun — og'zaki yetkazilgan."] },
    { q: ["Чего Коканд ждал от Британии?", "Qo'qon Britaniyadan nima kutgan?"], a: ["Военных инструкторов против угрозы России.", "Rossiya xavfiga qarshi harbiy o'qituvchilar."] }
  ],
  quiz: [
    { q: ["Посол Умар-хана в Стамбуле:", "Umarxonning Istanbuldagi elchisi:"], o: [["Ходжа Мир-Курбан", "Xo'ja Mir Qurbon"], ["Беневени", "Beneveni"], ["Мусульманкул", "Musulmonqul"], ["Фазли", "Fazliy"]], a: 0 },
    { q: ["Когда Китай занял Восточный Туркестан?", "Xitoy Sharqiy Turkistonni qachon egalladi?"], o: ["1709", "1757–1759", "1810", "1853"], a: 1 }
  ],
  cards: [
    { f: ["Ходжи Кашгара", "Qoshg'ar xo'jalari"], b: ["Бывшие правители Восточного Туркестана", "Sharqiy Turkistonning sobiq hukmdorlari"] },
    { f: ["Махмуд II", "Mahmud II"], b: ["Османский султан-халиф", "Usmonli sulton-xalifa"] }
  ],
  homework: ["Почему ханства не объединились против угрозы?", "Xonliklar xavfga qarshi nega birlashmadi?"]
},
{
  id: 33, num: "34",
  title: ["Военный потенциал узбекских государств", "O'zbek davlatlarining harbiy salohiyati"],
  sub: ["Навкары, сарбазы, пушки Ура-тюбе", "Navkarlar, sarbozlar, O'ratepa to'plari"],
  slides: [
    { type: "points", title: ["Войско", "Qo'shin"], items: [
      { h: ["Шейбаниды", "Shayboniylar"], t: ["Конница и пехота; луки, копья, мечи, булавы, табарзин; при Абдулла-хане II — фитильные мушкеты.", "Otliq va piyoda; kamon, nayza, qilich, gurzi, tabarzin; Abdullaxon II davrida — pilikli miltiqlar."] },
      { h: ["XVIII–XIX вв.", "XVIII–XIX asrlar"], t: ["Нерегулярные карачерик и опытные конные навкары; десятичная система.", "Muntazam bo'lmagan qoracherik va tajribali otliq navkarlar; o'nlik tizim."] },
      { h: ["Бухара 1837", "Buxoro 1837"], t: ["Реформа Насруллы: сарбазы (пехота), навкары, артиллерия; пехоты в 3,5 раза больше.", "Nasrullo islohoti: sarbozlar (piyoda), navkarlar, to'pchilar; piyoda 3,5 baravar ko'p."] },
      { h: ["Хива и Коканд", "Xiva va Qo'qon"], t: ["Хива: 2000 ханских навкаров. Коканд: аскария — сипох, тупчилар, пехота.", "Xiva: 2000 xon navkari. Qo'qon: askariya — sipoh, to'pchilar, piyoda."] }
    ]},
    { type: "relic", kind: "zambarak", name: ["Пушки Ура-тюбе", "O'ratepa to'plari"], what: ["Оружейная мастерская", "Qurol ustaxonasi"], facts: [
      ["Отливали пушки, каменные ядра, ружья и холодное оружие.", "To'p, tosh o'qlar, miltiq va sovuq qurollar quyilgan."],
      ["Бекчурин: заводы простые, но медные пушки поражали качеством.", "Bekchurin: zavodlar oddiy, ammo mis to'plar sifati hayratlanarli edi."],
      ["Оружие также ввозили из Ирана, России, Джунгарии, Европы.", "Qurol Eron, Rossiya, Jung'oriya, Yevropadan ham keltirilgan."]
    ]},
    { type: "relic", kind: "dubulga", name: ["Доспехи и джул", "Sovut va jul"], what: ["Защита воина и коня", "Jangchi va ot himoyasi"], facts: [
      ["Кольчато-пластинчатые доспехи, конические шлемы, наручи, щиты; знаменитые куяки.", "Halqa-plastinkali sovutlar, konussimon dubulg'alar, bilakband, qalqonlar; mashhur ko'yaklar."],
      ["С XIII в. коня защищал джул: нагрудник, ошейник, налобник, накрупник.", "XIII asrdan otni jul himoya qilgan: ko'kraklik, bo'yinlik, peshonalik, sag'riband."]
    ]},
    { type: "points", title: ["Бой и командование", "Jang va qo'mondonlik"], items: [
      { h: ["Командиры", "Qo'mondonlar"], t: ["Главнокомандующий — хан; в Бухаре — вазири харб, в Коканде — мингбаши.", "Oliy bosh qo'mondon — xon; Buxoroda — vaziri harb, Qo'qonda — mingboshi."] },
      { h: ["Строй", "Saf"], t: ["Авангард, арьергард, левый и правый фланги, центр.", "Avangard, ariyergard, chap va o'ng qanot, markaz."] },
      { h: ["Музыка", "Musiqa"], t: ["Карнайчи, сурнайчи, нагарачи; знамёна; регулярные смотры.", "Karnaychi, surnaychi, nog'orachi; bayroqlar; muntazam ko'riklar."] }
    ]}
  ],
  recap: [
    { h: ["1837", "1837"], t: ["Военная реформа Насруллы.", "Nasrullo harbiy islohoti."] },
    { h: ["Ура-тюбе", "O'ratepa"], t: ["Отливали пушки.", "To'p quyilgan."] }
  ],
  qa: [
    { q: ["Кто такие сарбазы?", "Sarbozlar kimlar?"], a: ["Регулярная пехота Бухары после 1837 г.", "1837-yildan keyingi Buxoro muntazam piyodasi."] },
    { q: ["Почему войска ханств уступали европейским?", "Xonliklar qo'shini nega yevropaliklardan orqada edi?"], a: ["Мало нарезных ружей, нет заводов, старая тактика.", "Miltiqlar kam, zavodlar yo'q, eski taktika."] }
  ],
  quiz: [
    { q: ["Кто командовал войском в Коканде?", "Qo'qonda qo'shinga kim qo'mondonlik qilgan?"], o: [["Мингбаши", "Mingboshi"], ["Вазири харб", "Vaziri harb"], ["Инак", "Inoq"], ["Кази", "Qozi"]], a: 0 },
    { q: ["Защита коня:", "Ot himoyasi:"], o: [["Джул", "Jul"], ["Куяк", "Ko'yak"], ["Табарзин", "Tabarzin"], ["Сипох", "Sipoh"]], a: 0 }
  ],
  cards: [
    { f: ["Навкар", "Navkar"], b: ["Регулярный конный воин", "Muntazam otliq jangchi"] },
    { f: ["Табарзин", "Tabarzin"], b: ["Боевой топор с длинной рукоятью", "Uzun sopli jang boltasi"] }
  ],
  homework: ["Сравнить армии трёх ханств в таблице.", "Uch xonlik qo'shinini jadvalda solishtirish."]
},
{
  id: 34, num: "35",
  title: ["Разделение Туркестана на три ханства", "Turkistonning uch xonlikka bo'linishi"],
  sub: ["Почему ханства отстали от мира", "Xonliklar nega dunyodan orqada qoldi"],
  slides: [
    { type: "map", title: ["Три узбекских государства", "Uch o'zbek davlati"], steps: [
      { view: [52, 34, 78, 46], year: ["XVIII–XIX вв.", "XVIII–XIX asrlar"], text: ["Бухара — Мангыты, Хива — Кунграты, Коканд — Минги.", "Buxoro — Mang'itlar, Xiva — Qo'ng'irotlar, Qo'qon — Minglar."], marks: [{ c: "buxoro", t: ["Бухарский эмират", "Buxoro amirligi"] }, { c: "xiva", t: ["Хивинское ханство", "Xiva xonligi"] }, { c: "qoqon", t: ["Кокандское ханство", "Qo'qon xonligi"] }] },
      { view: [52, 34, 78, 46], year: ["Войны", "Urushlar"], text: ["Бухара не признавала Коканд — войны Бухара–Хива и Бухара–Коканд.", "Buxoro Qo'qonni tan olmadi — Buxoro–Xiva va Buxoro–Qo'qon urushlari."], battles: [{ c: "uratepa" }, { c: "jizzax" }] }
    ]},
    { type: "points", title: ["Пять причин отставания", "Orqada qolishning besh sababi"], items: [
      { h: ["1. Земля", "1. Yer"], t: ["Земля — государственная, наследство делилось между всеми сыновьями: производство не укрупнялось.", "Yer — davlatniki, meros barcha o'g'illarga bo'lingan: ishlab chiqarish yiriklashmadi."] },
      { h: ["2. Рынок", "2. Bozor"], t: ["Раздробленность — нет единого внутреннего рынка.", "Parchalanish — yagona ichki bozor yo'q."] },
      { h: ["3. Войны", "3. Urushlar"], t: ["Междоусобицы разоряли хозяйство.", "O'zaro urushlar xo'jalikni vayron qildi."] },
      { h: ["4. Морские пути", "4. Dengiz yo'llari"], t: ["С XVI в. Шёлковый путь потерял значение.", "XVI asrdan Ipak yo'li ahamiyatini yo'qotdi."] },
      { h: ["5. Лидер", "5. Yetakchi"], t: ["Не нашлось лидера, объединившего народ единой идеей.", "Xalqni yagona g'oya atrofida birlashtiradigan yetakchi chiqmadi."] }
    ]},
    { type: "timeline", title: ["А в Европе", "Yevropada esa"], events: [
      { y: ["XVIII в.", "XVIII asr"], t: ["Промышленная революция в Великобритании", "Buyuk Britaniyada sanoat inqilobi"] },
      { y: ["XIX в.", "XIX asr"], t: ["Железные дороги — спрос на чугун, сталь, паровозы", "Temir yo'llar — cho'yan, po'lat, parovozga talab"] },
      { y: ["1840-е", "1840-yillar"], t: ["Машины и удобрения в сельском хозяйстве; доход на душу вдвое выше, чем в Азии", "Qishloq xo'jaligida mashina va o'g'it; jon boshiga daromad Osiyodan ikki baravar yuqori"] }
    ]}
  ],
  recap: [
    { h: ["1709", "1709"], t: ["Три ханства.", "Uch xonlik."] },
    { h: ["5 причин", "5 sabab"], t: ["Отставания от Европы.", "Yevropadan orqada qolish."] }
  ],
  qa: [
    { q: ["Почему наследство мешало развитию?", "Meros nega rivojlanishga to'sqinlik qildi?"], a: ["Землю делили на мелкие части, капитал не накапливался.", "Yer mayda bo'laklarga bo'linib, sarmoya to'planmadi."] },
    { q: ["Что изменило открытие морских путей?", "Dengiz yo'llarining ochilishi nimani o'zgartirdi?"], a: ["Шёлковый путь и доходы от него упали.", "Ipak yo'li va undan daromad kamaydi."] }
  ],
  quiz: [
    { q: ["Какая династия правила Хивой?", "Xivada qaysi sulola hukm surgan?"], o: [["Кунграты", "Qo'ng'irotlar"], ["Мангыты", "Mang'itlar"], ["Минги", "Minglar"], ["Аштарханиды", "Ashtarxoniylar"]], a: 0 },
    { q: ["Где раньше произошла промышленная революция?", "Sanoat inqilobi birinchi qayerda bo'lgan?"], o: [["Великобритания", "Buyuk Britaniya"], ["Россия", "Rossiya"], ["Китай", "Xitoy"], ["Иран", "Eron"]], a: 0 }
  ],
  cards: [
    { f: ["Промышленная революция", "Sanoat inqilobi"], b: ["Переход от ручного труда к машинам", "Qo'l mehnatidan mashinaga o'tish"] },
    { f: ["Внутренний рынок", "Ichki bozor"], b: ["Единое пространство торговли внутри страны", "Mamlakat ichidagi yagona savdo maydoni"] }
  ],
  homework: ["Какая из 5 причин главная? Обосновать.", "5 sababdan qaysi biri asosiy? Asoslash."]
},
{
  id: 35, num: "36",
  title: ["Источники по истории узбекских государств", "O'zbek davlatlari tarixiga oid manbalar"],
  sub: ["Архивы и летописи", "Arxivlar va yilnomalar"],
  slides: [
    { type: "relic", kind: "kitob", name: ["Архив", "Arxiv"], what: ["Сокровищница документов", "Hujjatlar xazinasi"], facts: [
      ["Историки изучают прежде всего документы; место их хранения — архив.", "Tarixchilar avvalo hujjatlarni o'rganadi; ular saqlanadigan joy — arxiv."],
      ["В Государственном архиве Узбекистана хранятся документы трёх узбекских государств.", "O'zbekiston Milliy arxivida uch o'zbek davlatining hujjatlari saqlanadi."]
    ]},
    { type: "points", title: ["Шейбаниды и Бабур", "Shayboniylar va Bobur"], items: [
      { h: ["«Шейбани-наме»", "«Shayboniynoma»"], t: ["Биноий (1453–1512): взятие Самарканда, мост через Кохак.", "Binoiy (1453–1512): Samarqandning olinishi, Ko'hak ustidagi ko'prik."] },
      { h: ["«Тарих-и Рашиди»", "«Tarixi Rashidiy»"], t: ["Мирза Мухаммад Хайдар — жил при Бабуре в Кабуле с 1507 г.", "Mirzo Muhammad Haydar — 1507-yildan Kobulda Bobur saroyida yashagan."] },
      { h: ["«Абдулла-наме»", "«Abdullanoma»"], t: ["Хафиз Таниш Бухари — со слов очевидцев, от рождения до смерти Абдулла-хана II.", "Hofiz Tanish Buxoriy — guvohlar so'zidan, Abdullaxon II tug'ilishidan vafotigacha."] }
    ]},
    { type: "points", title: ["Аштарханиды, Мангыты, Хива, Коканд", "Ashtarxoniylar, Mang'itlar, Xiva, Qo'qon"], items: [
      { h: ["Бухара", "Buxoro"], t: ["«Тарих-и Абулфейз-хан» Абдурахмона Толе; «Гульшан уль-мулк» Мухаммада Якуба.", "Abdurahmon Toleʼning «Tarixi Abulfayzxon»; Muhammad Yoqubning «Gulshan ul-muluk»."] },
      { h: ["Хива", "Xiva"], t: ["«Шаджара-и тюрк» Абулгази; «Фирдавс уль-икбол» Муниса (1806, 250 лет истории); «Шахид-и Икбал» Огахи; Баяни (1912).", "Abulg'ozining «Shajarai turk»; Munisning «Firdavs ul-iqbol» (1806, 250 yillik tarix); Ogahiyning «Shohid ul-iqbol»; Bayoniy (1912)."] },
      { h: ["Коканд", "Qo'qon"], t: ["«Умар-наме» Намангани (1820); «Избранные истории» Хакимхана; Мирзо Алим Ташканди, Мулла Олим Махдум, Ибрат.", "Namangoniyning «Umarnoma» (1820); Hakimxonning «Muntaxab ut-tavorix»; Mirzo Olim Toshkandiy, Mulla Olim Maxdum, Ibrat."] }
    ]},
    { type: "quote", text: ["«История — сокровищница наших деяний, свидетельница прошлого, пример для настоящего, предостережение для будущего».", "«Tarix — qilmishlarimiz xazinasi, o'tmish guvohi, bugun uchun ibrat, kelajak uchun ogohlantirish»."], by: ["Мудрость", "Hikmat"] }
  ],
  recap: [
    { h: ["Архив", "Arxiv"], t: ["Хранилище документов.", "Hujjatlar ombori."] },
    { h: ["«Абдулла-наме»", "«Abdullanoma»"], t: ["Хафиз Таниш.", "Hofiz Tanish."] }
  ],
  qa: [
    { q: ["Чем ценна «Абдулла-наме»?", "«Abdullanoma» nimasi bilan qimmatli?"], a: ["Автор сам видел события или записывал со слов очевидцев.", "Muallif voqealarni o'zi ko'rgan yoki guvohlar so'zidan yozgan."] },
    { q: ["Зачем «Умар-наме» рассказывала о «Золотой колыбели»?", "«Umarnoma» nega «Oltin beshik»ni hikoya qilgan?"], a: ["Чтобы узаконить власть Умар-хана.", "Umarxon hokimiyatini qonuniylashtirish uchun."] }
  ],
  quiz: [
    { q: ["Автор «Шейбани-наме»:", "«Shayboniynoma» muallifi:"], o: [["Биноий", "Binoiy"], ["Мунис", "Munis"], ["Огахи", "Ogahiy"], ["Бабур", "Bobur"]], a: 0 },
    { q: ["Сколько лет истории охватывает «Фирдавс уль-икбол»?", "«Firdavs ul-iqbol» necha yillik tarixni qamraydi?"], o: ["50", "100", "250", "500"], a: 2 },
    { q: ["Где хранятся документы трёх ханств?", "Uch xonlik hujjatlari qayerda saqlanadi?"], o: [["Национальный архив Узбекистана", "O'zbekiston Milliy arxivi"], ["Эрмитаж", "Ermitaj"], ["Лувр", "Luvr"], ["Стамбул", "Istanbul"]], a: 0 }
  ],
  cards: [
    { f: ["Источник", "Manba"], b: ["Документ или труд, из которого узнают историю", "Tarixni bilib olinadigan hujjat yoki asar"] },
    { f: ["«Гульшан уль-мулк»", "«Gulshan ul-muluk»"], b: ["История Мангытов, Мухаммад Якуб", "Mang'itlar tarixi, Muhammad Yoqub"] }
  ],
  match: [[["«Шейбани-наме»", "«Shayboniynoma»"], ["Биноий", "Binoiy"]], [["«Тарих-и Рашиди»", "«Tarixi Rashidiy»"], ["Мухаммад Хайдар", "Muhammad Haydar"]], [["«Шаджара-и тюрк»", "«Shajarai turk»"], ["Абулгази", "Abulg'ozi"]], [["«Умар-наме»", "«Umarnoma»"], ["Намангани", "Namangoniy"]]],
  homework: ["Посмотреть фильм «Кокандский ветер» и обсудить.", "«Qo'qon shamoli» filmini ko'rib, muhokama qilish."]
}
);
