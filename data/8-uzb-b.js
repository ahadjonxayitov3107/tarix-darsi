// 8-sinf. O'zbekiston tarixi — II bo'lim: Chig'atoy ulusi
COURSES["8-uzb"].topics.push(
{
  id: 6, num: "6",
  title: ["Образование Чагатайского улуса", "Chig'atoy ulusining tashkil topishi"],
  sub: ["Чагатай, Махмуд Ялавач, восстание Тароби", "Chig'atoy, Mahmud Yalavoch, Torobiy qo'zg'oloni"],
  slides: [
    { type: "map", title: ["Улус Чагатая", "Chig'atoy ulusi"], steps: [
      { view: [55, 34, 88, 48], year: ["После 1227", "1227-yildan keyin"], text: ["Чингисхан разделил державу между сыновьями: Чагатаю — Мавераннахр, Семиречье, Восточный Туркестан.", "Chingizxon saltanatni o'g'illariga bo'ldi: Chig'atoyga — Movarounnahr, Yettisuv, Sharqiy Turkiston."], marks: [{ c: "almaliq", t: ["Алмалык — ставка", "Olmaliq — qarorgoh"] }, { c: "samarqand", t: ["Мавераннахр", "Movarounnahr"] }] },
      { view: [55, 34, 88, 48], year: ["Ставки", "Qarorgohlar"], text: ["Летняя ставка — селение Кутлуг у Алмалыка, зимняя — в долине Или; построена большая дорога.", "Yozgi qarorgoh — Olmaliq yonidagi Qutlug' qishlog'i, qishki — Ili vodiysida; katta yo'l qurildi."], routes: [["samarqand", "toshkent", "talas", "almaliq"]] }
    ]},
    { type: "person", name: ["Чагатай-хан", "Chig'atoyxon"], years: "1227–1242", role: ["Второй сын Чингисхана, «хранитель Ясы»", "Chingizxonning ikkinchi o'g'li, «Yaso posboni»"], look: { hat: "fur", beard: "long", robe: "#4a3a2a", robe2: "#b08d57", hair: "#1e1610", beardColor: "#1e1610" }, facts: [
      ["Строго следил за законами «Ясы» — его авторитет был выше авторитета Угэдэя.", "«Yaso» qonunlariga qattiq rioya qildirgan — obro'si O'qtoynikidan baland edi."],
      ["Управление Мавераннахром передал Махмуду Ялавачу.", "Movarounnahr boshqaruvini Mahmud Yalavochga topshirdi."],
      ["Его именем назван улус и «чагатайский язык» населения Мавераннахра.", "Uning nomi bilan ulus va Movarounnahr aholisining «chig'atoy tili» atalgan."]
    ]},
    { type: "timeline", title: ["Восстание Махмуда Тароби", "Mahmud Torobiy qo'zg'oloni"], events: [
      { y: "1238", t: ["Мастер решёт из селения Тароб поднял народ против монголов и налогового гнёта", "Torob qishlog'idan g'alvirchi usta xalqni mo'g'ullar va soliq zulmiga qarshi ko'tardi"] },
      { y: "1238", t: ["Взял Бухару, провозгласил себя халифом; Шамс ад-Дин Махбуби — садр, резиденция — Робия-Сарай", "Buxoroni olib, o'zini xalifa e'lon qildi; Shamsiddin Mahbubiy — sadr, qarorgoh — Robiya saroyi"] },
      { y: "1238", t: ["Битва у Карманы: Тароби и Махбуби погибли; братья Мухаммад и Али тоже разбиты", "Karmana yonidagi jang: Torobiy va Mahbubiy halok bo'ldi; ukalari Muhammad va Ali ham yengildi"] },
      { y: "1238", t: ["Махмуда Ялавача сменил сын Масудбек; Ялавач — наместник Пекина", "Mahmud Yalavoch o'rniga o'g'li Mas'udbek; Yalavoch — Pekin noibi"] }
    ]},
    { type: "relic", kind: "tanga", name: ["Реформа Масудбека (1271)", "Mas'udbek islohoti (1271)"], what: ["Чистое серебро в 16 городах", "16 shaharda toza kumush"], facts: [
      ["В 16 городах Мавераннахра чеканили одинаковые по весу монеты из чистого серебра.", "Movarounnahrning 16 shahrida bir xil vaznli toza kumush tangalar zarb qilindi."],
      ["Масудбек построил в Бухаре медресе Масудия — около 1000 студентов.", "Mas'udbek Buxoroda Mas'udiya madrasasini qurdi — 1000 ga yaqin talaba."],
      ["Ялавач заменил непредсказуемый копчур твёрдым серебряным налогом.", "Yalavoch belgilanmagan qopchurni qat'iy kumush soliq bilan almashtirdi."]
    ]}
  ],
  recap: [
    { h: ["1238", "1238"], t: ["Восстание Тароби.", "Torobiy qo'zg'oloni."] },
    { h: ["1271", "1271"], t: ["Реформа Масудбека.", "Mas'udbek islohoti."] }
  ],
  qa: [
    { q: ["Почему восстал простой ремесленник?", "Oddiy hunarmand nega qo'zg'olon ko'tardi?"], a: ["Народ страдал от разорения и налогов монголов.", "Xalq vayronagarchilik va mo'g'ul soliqlaridan azob chekdi."] },
    { q: ["Чем помогла реформа Масудбека?", "Mas'udbek islohoti nima berdi?"], a: ["Единая честная монета оживила торговлю.", "Yagona halol tanga savdoni jonlantirdi."] }
  ],
  quiz: [
    { q: ["Ремесло Махмуда Тароби:", "Mahmud Torobiyning kasbi:"], o: [["Мастер решёт", "G'alvirchi"], ["Кузнец", "Temirchi"], ["Гончар", "Kulol"], ["Ткач", "To'quvchi"]], a: 0 },
    { q: ["Кто был «хранителем Ясы»?", "«Yaso posboni» kim edi?"], o: [["Чагатай", "Chig'atoy"], ["Угэдэй", "O'qtoy"], ["Джучи", "Jo'ji"], ["Толуй", "Tuluy"]], a: 0 }
  ],
  cards: [
    { f: ["Яса", "Yaso"], b: ["Свод законов Чингисхана", "Chingizxon qonunlar to'plami"] },
    { f: ["Садр", "Sadr"], b: ["Глава духовенства", "Ruhoniylar boshlig'i"] }
  ],
  homework: ["Почему восстание Тароби потерпело поражение?", "Torobiy qo'zg'oloni nega mag'lub bo'ldi?"]
},
{
  id: 7, num: "7",
  title: ["Распад Чагатайского улуса и социально-экономическая жизнь", "Chig'atoy ulusining parchalanishi va ijtimoiy-iqtisodiy hayot"],
  sub: ["Кебек-хан, кепаки, Могулистан", "Kebekxon, kebaki, Mo'g'uliston"],
  slides: [
    { type: "timeline", title: ["Ханы улуса", "Ulus xonlari"], events: [
      { y: "1246", t: ["Гуюк назначил вместо Кара-Хулагу Ясу-Мунке; правила жена Тукаши", "Guyuk Qora-Hulagu o'rniga Yasu-Munkeni tayinladi; xotini Tukashi boshqardi"] },
      { y: "1260–1262", t: ["Алгу-хан — настоящий основатель ханства: использовал войну Хубилая и Арик-Буги", "Olg'u xon — xonlikning haqiqiy asoschisi: Xubilay va Arig'-Bug'a urushidan foydalandi"] },
      { y: ["1260-е", "1260-yillar"], t: ["Мубарак-шах — первый хан-мусульманин; свергнут Барак-ханом в бою у Ходжента", "Muborakshoh — birinchi musulmon xon; Xo'jand yonidagi jangda Baroqxon ag'dardi"] },
      { y: "1318–1326", t: ["Кебек-хан перенёс ставку в Мавераннахр — дворец «Карши» у Насафа", "Kebekxon qarorgohni Movarounnahrga ko'chirdi — Nasaf yonida «Qarshi» saroyi"] },
      { y: ["1330-е", "1330-yillar"], t: ["Тармаширин сделал ислам официальной религией; казнён после восстания Бузана", "Tarmashirin islomni rasmiy din qildi; Buzan qo'zg'olonidan so'ng qatl etildi"] },
      { y: "1348", t: ["Туглук-Темур — хан Могулистана: улус распался на две части", "To'g'luq Temur — Mo'g'uliston xoni: ulus ikkiga bo'lindi"] }
    ]},
    { type: "relic", kind: "tanga", name: ["Кепаки Кебек-хана", "Kebekxon kebakilari"], what: ["Реформа около 1321 г.", "1321-yil atrofidagi islohot"], facts: [
      ["Мелкие серебряные дирхамы (более 8 г) и крупные динары: 1 динар = 6 дирхамов.", "Mayda kumush dirhamlar (8 g dan ortiq) va yirik dinorlar: 1 dinor = 6 dirham."],
      ["Монеты назвали «кепаки» — они дошли до Руси; отсюда объясняют слово «копейка».", "Tangalar «kebaki» deb atalgan — Rusgacha yetgan; «kopeyka» so'zi shundan deb izohlanadi."],
      ["Реформа управления: туманы по 10 тыс. воинов (в Кашгаре — орчины).", "Boshqaruv islohoti: 10 ming askarlik tumanlar (Qoshg'arda — orchinlar)."]
    ]},
    { type: "points", title: ["Налоги Чагатайского улуса", "Chig'atoy ulusi soliqlari"], items: [
      { h: ["Калан", "Kalon"], t: ["Земельный налог — 1/10 урожая.", "Yer solig'i — hosilning 1/10 qismi."] },
      { h: ["Копчур", "Qopchur"], t: ["С кочевников — 2,5% скота.", "Ko'chmanchilardan — chorvaning 2,5%."] },
      { h: ["Шулен", "Shulen"], t: ["Продовольствие: двухлетний баран со стада, кобыла с тысячи на кумыс.", "Oziq-ovqat: har podadan ikki yoshli qo'chqor, mingtadan bitta biya qimizga."] },
      { h: ["Тамга и барат", "Tamg'a va barot"], t: ["1/30 с торговцев и ремесленников; барат — сбор налогов наперёд.", "Savdogar va hunarmandlardan 1/30; barot — soliqni oldindan yig'ish."] }
    ]},
    { type: "points", title: ["Чума и «города храбрецов»", "Vabo va «botirlar shahri»"], items: [
      { h: ["Термез", "Termiz"], t: ["Правитель Али аль-Мульк убил хана Бузана — Термез назвали «Мадинат ар-риджал» («Город храбрецов»).", "Hokim Ali ul-Mulk Buzan xonni o'ldirdi — Termiz «Madinat ar-rijol» («Botirlar shahri») deb ataldi."] },
      { h: ["Чёрная смерть", "Qora o'lim"], t: ["1338–1339: чума в восточной части улуса; через караваны дошла до Европы и унесла 30–40% европейцев.", "1338–1339: ulus sharqida vabo; karvonlar orqali Yevropaga yetib, yevropaliklarning 30–40% ini olib ketdi."] }
    ]}
  ],
  recap: [
    { h: ["Кебек-хан", "Kebekxon"], t: ["Кепаки и туманы.", "Kebaki va tumanlar."] },
    { h: ["1348", "1348"], t: ["Распад улуса.", "Ulusning bo'linishi."] }
  ],
  qa: [
    { q: ["Почему Кебек-хан перенёс ставку в Мавераннахр?", "Kebekxon qarorgohni nega Movarounnahrga ko'chirdi?"], a: ["Там были богатые города, торговля и оседлое хозяйство.", "U yerda boy shaharlar, savdo va o'troq xo'jalik bor edi."] },
    { q: ["Откуда название города Карши?", "Qarshi shahri nomi qayerdan?"], a: ["По-монгольски «карши» — дворец; так назывался дворец Кебек-хана.", "Mo'g'ulcha «qarshi» — saroy; Kebekxon saroyi shunday atalgan."] }
  ],
  quiz: [
    { q: ["Первый хан-мусульманин улуса:", "Ulusning birinchi musulmon xoni:"], o: [["Мубарак-шах", "Muborakshoh"], ["Барак-хан", "Baroqxon"], ["Алгу", "Olg'u"], ["Бузан", "Buzan"]], a: 0 },
    { q: ["1 динар Кебек-хана =", "Kebekxonning 1 dinori ="], o: [["2 дирхама", "2 dirham"], ["6 дирхамов", "6 dirham"], ["10 дирхамов", "10 dirham"], ["40 дирхамов", "40 dirham"]], a: 1 },
    { q: ["Налог с земледельцев:", "Dehqonlardan olinadigan soliq:"], o: [["Калан", "Kalon"], ["Копчур", "Qopchur"], ["Тамга", "Tamg'a"], ["Шулен", "Shulen"]], a: 0 }
  ],
  cards: [
    { f: ["Туман", "Tuman"], b: ["Округ на 10 тыс. воинов", "10 ming askar beradigan hudud"] },
    { f: ["Могулистан", "Mo'g'uliston"], b: ["Восточная часть улуса с 1348 г.", "1348-yildan ulusning sharqiy qismi"] }
  ],
  match: [[["Кепаки", "Kebaki"], ["Кебек-хан", "Kebekxon"]], [["Ислам — офиц. религия", "Islom — rasmiy din"], ["Тармаширин", "Tarmashirin"]], [["Могулистан", "Mo'g'uliston"], ["Туглук-Темур", "To'g'luq Temur"]], [["Город храбрецов", "Botirlar shahri"], ["Термез", "Termiz"]]],
  homework: ["Таблица налогов Чагатайского улуса.", "Chig'atoy ulusi soliqlari jadvali."]
},
{
  id: 8, num: "8",
  title: ["Развитие науки и культуры в XIII – первой половине XIV века", "XIII – XIV asr birinchi yarmida ilm-fan va madaniyat"],
  sub: ["Руми, Саади, Дехлеви, Пахлаван Махмуд, Накшбанд", "Rumiy, Sa'diy, Dehlaviy, Pahlavon Mahmud, Naqshband"],
  slides: [
    { type: "points", title: ["Поэты эпохи", "Davr shoirlari"], items: [
      { h: ["Джалал ад-Дин Руми", "Jaloliddin Rumiy"], t: ["Внук Текеша; «Маснави-йи маънави» — 36 тыс. бейтов.", "Takashning nevarasi; «Masnaviyi ma'naviy» — 36 ming bayt."] },
      { h: ["Саади Ширази", "Sa'diy Sheroziy"], t: ["«Гулистан» и «Бустан»; 20 лет странствий по Востоку.", "«Guliston» va «Bo'ston»; Sharq bo'ylab 20 yillik sayohat."] },
      { h: ["Хусрав Дехлеви", "Xusrav Dehlaviy"], t: ["Из семьи беженцев из Кеша; «Хамса», «Девять небес».", "Keshdan qochgan oiladan; «Xamsa», «To'qqiz sipehr»."] },
      { h: ["Рабгузи", "Rabg'uziy"], t: ["«Кисас-и Рабгузи» (1309) — 72 рассказа о пророках.", "«Qisasi Rabg'uziy» (1309) — payg'ambarlar haqida 72 qissa."] }
    ]},
    { type: "person", name: ["Пахлаван Махмуд (Пурьёвали)", "Pahlavon Mahmud (Puryoriy Valiy)"], years: "1247–1326", role: ["Учёный, поэт, непобедимый борец, скорняк", "Olim, shoir, yengilmas polvon, po'stindo'z"], look: { hat: "kalpak", beard: "long", robe: "#5a4a2a", robe2: "#a08050", hair: "#2a2018", beardColor: "#2a2018" }, facts: [
      ["Награды за победы отдавал сиротам и инвалидам, доход от ремесла — беднякам.", "G'alabalar mukofotini yetim va nogironlarga, hunar daromadini kambag'allarga bergan."],
      ["Писал рубаи; ему приписывают маснави «Сокровищница истин».", "Ruboiylar yozgan; «Kanz ul-haqoyiq» masnaviysi unga nisbat beriladi."],
      ["Его мавзолей в Хиве; имя стало боевым кличем.", "Maqbarasi Xivada; nomi jangovar hayqiriqqa aylangan."]
    ]},
    { type: "person", name: ["Бахауддин Накшбанд", "Bahouddin Naqshband"], years: "1318–1389", role: ["Основатель ордена накшбандия", "Naqshbandiya tariqati asoschisi"], look: { hat: "turban", beard: "long", robe: "#e8e0d0", robe2: "#8a7a5a", hair: "#cfc8b8", beardColor: "#d8d2c4", old: true }, facts: [
      ["В юности учился у отца наносить узоры на ткани — отсюда «Накшбанд».", "Yoshligida otasidan matoga naqsh solishni o'rgangan — «Naqshband» shundan."],
      ["«Дил ба ёру даст ба кор» — «Сердцем с Аллахом, руки — в работе».", "«Dil ba yoru, dast ba kor» — «Ko'ngil Allohda, qo'l mehnatda»."],
      ["Проповедовал честную жизнь своим трудом; «Хаётнома», «Далил аль-ашикин».", "O'z mehnati bilan halol yashashni targ'ib qilgan; «Hayotnoma», «Dalil ul-oshiqin»."]
    ]},
    { type: "points", title: ["Историки", "Tarixchilar"], items: [
      { h: ["Джувейни", "Juvayniy"], t: ["«История завоевателя мира».", "«Tarixi jahongusho»."] },
      { h: ["Рашид ад-Дин", "Rashididdin"], t: ["«Джами ат-таварих» — «Сборник летописей».", "«Jome' ut-tavorix» — «Yilnomalar to'plami»."] },
      { h: ["Ан-Насави, Джузджани", "an-Nasaviy, Juzjoniy"], t: ["Жизнеописание Джалал ад-Дина; история Индии и Хорасана.", "Jaloliddin hayoti; Hindiston va Xuroson tarixi."] }
    ]}
  ],
  recap: [
    { h: ["Пурьёвали", "Puryoriy Valiy"], t: ["Пахлаван Махмуд.", "Pahlavon Mahmud."] },
    { h: ["Накшбанд", "Naqshband"], t: ["«Руки в работе».", "«Qo'l mehnatda»."] }
  ],
  qa: [
    { q: ["Что значит «Дил ба ёру, даст ба кор»?", "«Dil ba yoru, dast ba kor» nima degani?"], a: ["Сердце с Богом, а руки заняты честным трудом.", "Ko'ngil Xudoda, qo'l halol mehnatda."] },
    { q: ["Почему культура не погибла после нашествия?", "Bosqindan keyin madaniyat nega yo'qolmadi?"], a: ["Учёные и поэты сохранили традиции и даже обратили монголов в ислам.", "Olim va shoirlar an'analarni saqlab, hatto mo'g'ullarni islomga kiritdi."] }
  ],
  quiz: [
    { q: ["Автор «Маснави»:", "«Masnaviy» muallifi:"], o: [["Руми", "Rumiy"], ["Саади", "Sa'diy"], ["Рабгузи", "Rabg'uziy"], ["Дехлеви", "Dehlaviy"]], a: 0 },
    { q: ["Кого звали Пурьёвали?", "Kimni Puryoriy Valiy deb atashgan?"], o: [["Пахлаван Махмуда", "Pahlavon Mahmudni"], ["Накшбанда", "Naqshbandni"], ["Тароби", "Torobiyni"], ["Саади", "Sa'diyni"]], a: 0 }
  ],
  cards: [
    { f: ["«Джами ат-таварих»", "«Jome' ut-tavorix»"], b: ["Рашид ад-Дин", "Rashididdin"] },
    { f: ["«Кисас-и Рабгузи»", "«Qisasi Rabg'uziy»"], b: ["1309 г., 72 части", "1309-yil, 72 qism"] }
  ],
  homework: ["Выучить рубаи Пахлавана Махмуда.", "Pahlavon Mahmud ruboiysini yodlash."]
},
{
  id: 9, num: "9",
  title: ["Социально-политическая обстановка в Туране в середине XIV века", "XIV asr o'rtalarida Turondagi ijtimoiy-siyosiy vaziyat"],
  sub: ["«Ложные ханы», Казаган, вторжения Туглук-Темура", "«Qo'g'irchoq xonlar», Qozog'on, To'g'luq Temur bosqinlari"],
  slides: [
    { type: "timeline", title: ["Эпоха эмиров", "Amirlar davri"], events: [
      { y: "1346", t: ["Эмир Казаган разбил Казан-хана у Карши — конец реальной власти Чагатаидов", "Amir Qozog'on Qarshi yonida Qozonxonni yengdi — Chig'atoyiylar haqiqiy hokimiyatining tugashi"] },
      { y: "1346–1358", t: ["«Ложные ханы» Дондышманча и Баянкули — эмиры правят от их имени", "«Qo'g'irchoq xonlar» Donishmandcha va Bayonquli — amirlar ular nomidan boshqaradi"] },
      { y: "1358", t: ["Казаган убит заговорщиками; Мавераннахр распадается на владения эмиров", "Qozog'on fitnachilar tomonidan o'ldirildi; Movarounnahr amirlar mulklariga bo'linib ketdi"] },
      { y: "1360–1361", t: ["Хан Могулистана Туглук-Темур дважды вторгался в Мавераннахр", "Mo'g'uliston xoni To'g'luq Temur ikki marta Movarounnahrga bostirib kirdi"] }
    ]},
    { type: "map", title: ["Раздробленный Мавераннахр", "Parchalangan Movarounnahr"], steps: [
      { view: [62, 36, 72, 42], year: ["1358–1360", "1358–1360"], text: ["Кеш — Хаджи Барлас, Ходжент — Баязид Джалаир, Гиссар — Баян Сулдус, Балх — Хусейн (внук Казагана), Шибирган и др.", "Kesh — Hoji Barlos, Xo'jand — Boyazid Jaloir, Hisor — Bayon Suldus, Balx — Husayn (Qozog'on nevarasi), Shibirg'on va b."], marks: [{ c: "kesh", t: ["Барласы", "Barloslar"] }, { c: "xojand", t: ["Джалаиры", "Jaloirlar"] }, { c: "hisor", t: ["Сулдусы", "Sulduslar"] }, { c: "balx", t: ["Хусейн", "Husayn"] }] },
      { view: [62, 36, 80, 46], year: "1360", text: ["Туглук-Темур идёт из Могулистана; эмиры подчиняются или бегут в Хорасан.", "To'g'luq Temur Mo'g'ulistondan keladi; amirlar bo'ysunadi yoki Xurosonga qochadi."], routes: [["almaliq", "toshkent", "samarqand", "kesh"]] }
    ]},
    { type: "relic", kind: "yorliq", name: ["Даруга Кеша", "Kesh darug'asi"], what: ["Первый шаг Темура, 1360 г.", "Temurning ilk qadami, 1360-yil"], facts: [
      ["Хаджи Барлас бежал в Хорасан; 24-летний Темур пошёл к Туглук-Темуру.", "Hoji Barlos Xurosonga qochdi; 24 yoshli Temur To'g'luq Temur huzuriga bordi."],
      ["Получил ярлык даруги (правителя) Кеша — «план сильнее стотысячного войска».", "Kesh darug'asi (hokimi) yorlig'ini oldi — «yuz minglik qo'shindan kuchli reja»."],
      ["Кешем издавна правили Барласы — ещё Чагатай отдал его Карача-нойону, предку Темура.", "Keshni azaldan Barloslar boshqargan — Chig'atoy uni Temurning ajdodi Qorachar no'yonga bergan."]
    ]},
    { type: "points", title: ["Народ и хозяйство", "Xalq va xo'jalik"], items: [
      { h: ["Разорение", "Vayronalik"], t: ["Войны эмиров разоряли деревни; торговля замирала.", "Amirlar urushi qishloqlarni vayron qildi; savdo so'ndi."] },
      { h: ["Ожидание", "Kutish"], t: ["Нужен был сильный лидер, способный объединить страну.", "Mamlakatni birlashtira oladigan kuchli yetakchi kerak edi."] }
    ]}
  ],
  recap: [
    { h: ["1346", "1346"], t: ["Победа Казагана.", "Qozog'on g'alabasi."] },
    { h: ["1360", "1360"], t: ["Темур — даруга Кеша.", "Temur — Kesh darug'asi."] }
  ],
  qa: [
    { q: ["Что такое «ложный хан»?", "«Qo'g'irchoq xon» nima?"], a: ["Чингизид на троне без реальной власти; правят эмиры.", "Haqiqiy hokimiyatsiz taxtdagi chingiziy; amirlar boshqaradi."] },
    { q: ["Почему Темур пошёл к врагу?", "Temur nega dushman huzuriga bordi?"], a: ["Чтобы сохранить Кеш и набрать силу — продуманный план.", "Keshni saqlab, kuch to'plash uchun — puxta reja."] }
  ],
  quiz: [
    { q: ["Хан Могулистана в 1360 г.:", "1360-yilda Mo'g'uliston xoni:"], o: [["Туглук-Темур", "To'g'luq Temur"], ["Казан-хан", "Qozonxon"], ["Баянкули", "Bayonquli"], ["Тохтамыш", "To'xtamish"]], a: 0 },
    { q: ["Сколько лет было Темуру в 1360 г.?", "1360-yilda Temur necha yoshda edi?"], o: ["18", "24", "34", "40"], a: 1 }
  ],
  cards: [
    { f: ["Даруга", "Darug'a"], b: ["Правитель области от имени хана", "Xon nomidan viloyat hokimi"] },
    { f: ["Барласы", "Barloslar"], b: ["Род Темура, правивший Кешем", "Keshni boshqargan Temur urug'i"] }
  ],
  homework: ["Почему страна нуждалась в объединителе?", "Mamlakatga birlashtiruvchi nega kerak edi?"]
}
);
