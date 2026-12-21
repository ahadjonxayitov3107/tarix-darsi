COURSES["7-jahon"].topics.push(
{
  id: 11, num: "12",
  title: ["Индия — страна тысячи чудес", "Hindiston — ming mo'jiza mamlakati"],
  sub: ["Гупты, касты и держава Харши", "Guptalar, kastalar va Harsha davlati"],
  slides: [
    { type: "map", title: ["Государства Индии", "Hindiston davlatlari"], view: [62, 14, 96, 36], steps: [
      { year: "320", text: ["После распада Кушанского царства раджа Чандрагупта основал династию Гуптов.", "Kushon podsholigi parchalangach, roja Chandragupta Guptalar sulolasiga asos soldi."], marks: [{ c: "pataliputra", t: ["Гупты", "Guptalar"] }] },
      { year: ["VI в.", "VI asr"], text: ["Нашествия эфталитов с северо-запада разрушили державу Гуптов.", "Shimoli-g'arbdan eftaliylar bosqini Guptalar davlatini yemirdi."], color: "turq", routes: [["balx", "kobul", "dehli", "kannauj"]], battles: [{ c: "kannauj" }] },
      { year: "606–647", text: ["Раджа Харша из Канауджа объединил долину Ганга — от Пенджаба до Бенгальского залива.", "Kannaujlik roja Harsha Ganga vodiysini — Panjobdan Bengal ko'rfazigacha birlashtirdi."], color: "gold", routes: [["dehli", "kannauj", "pataliputra"]], marks: [{ c: "kannauj", t: ["Харша", "Harsha"] }] },
      { year: ["XI в.", "XI asr"], text: ["Походы Махмуда Газневи в Индию; позже возник Делийский султанат.", "Mahmud G'aznaviyning Hindistonga yurishlari; keyinroq Dehli sultonligi paydo bo'ldi."], color: "green", routes: [["gazna", "dehli"]], marks: [{ c: "dehli", t: ["Дели", "Dehli"] }] }
    ]},
    { type: "pyramid", title: ["Кастовая система", "Kasta tizimi"], items: [
      { h: ["Брахманы", "Braxmanlar"], t: ["Священнослужители, учителя, врачи", "Ruhoniylar, o'qituvchilar, tabiblar"] },
      { h: ["Кшатрии", "Kshatriylar"], t: ["Воины, чиновники, крупные землевладельцы", "Jangchilar, amaldorlar, yirik yer egalari"] },
      { h: ["Вайшьи", "Vayshyalar"], t: ["Торговцы, скотоводы, крестьяне", "Savdogarlar, chorvadorlar, dehqonlar"] },
      { h: ["Шудры", "Shudralar"], t: ["Слуги и ремесленники: ткачи, гончары, кожевники", "Xizmatkorlar va hunarmandlar: to'quvchi, kulol, ko'nchi"] },
      { h: ["Чандалы", "Chandalalar"], t: ["«Неприкасаемые»", "«Tegib bo'lmaydiganlar»"] }
    ]},
    { type: "points", title: ["Правила каст", "Kasta qoidalari"], items: [
      { h: ["Наследство", "Meros"], t: ["Профессия передавалась от отца к сыну.", "Kasb otadan o'g'ilga o'tgan."] },
      { h: ["Запрет перехода", "O'tish taqiqi"], t: ["Перейти в другую касту было нельзя; браки между кастами осуждались.", "Boshqa kastaga o'tish mumkin emas edi; kastalararo nikoh qoralangan."] },
      { h: ["Уникальность", "O'ziga xoslik"], t: ["Положение человека определяла каста, а не богатство.", "Inson mavqeini boylik emas, kasta belgilagan."] }
    ]},
    { type: "person", name: ["Харша", "Harsha"], years: "606–647", role: ["Раджа Канауджа, объединитель Северной Индии", "Kannauj rojasi, Shimoliy Hindistonni birlashtirgan"], look: { hat: "crown", beard: "mustache", robe: "#b8862b", skin: "dark" }, facts: [
      ["Держава протянулась вдоль Ганга от Пенджаба до Бенгальского залива.", "Davlati Ganga bo'ylab Panjobdan Bengal ko'rfazigacha cho'zilgan."],
      ["Был поэтом и драматургом, покровительствовал наукам.", "Shoir va dramaturg bo'lgan, ilm-fanga homiylik qilgan."]
    ]}
  ],
  recap: [
    { h: ["Гупты", "Guptalar"], t: ["Династия IV–V вв., основатель — Чандрагупта.", "IV–V asrlar sulolasi, asoschisi — Chandragupta."] },
    { h: ["Касты", "Kastalar"], t: ["Брахманы, кшатрии, вайшьи, шудры; чандалы — «неприкасаемые».", "Braxmanlar, kshatriylar, vayshyalar, shudralar; chandalalar — «tegib bo'lmaydiganlar»."] },
    { h: "606–647", t: ["Держава Харши в долине Ганга.", "Ganga vodiysidagi Harsha davlati."] },
    { h: ["Эфталиты", "Eftaliylar"], t: ["Разрушили державу Гуптов в VI веке.", "VI asrda Guptalar davlatini yemirgan."] }
  ],
  qa: [
    { q: ["Кто основал династию Гуптов?", "Guptalar sulolasiga kim asos solgan?"], a: ["Раджа Чандрагупта (320–340).", "Roja Chandragupta (320–340)."] },
    { q: ["Чем Индия отличалась от других стран?", "Hindiston boshqa mamlakatlardan nimasi bilan farq qilgan?"], a: ["Кастовой системой.", "Kasta tizimi bilan."] },
    { q: ["Назовите четыре касты.", "To'rt kastani ayting."], a: ["Брахманы, кшатрии, вайшьи, шудры.", "Braxmanlar, kshatriylar, vayshyalar, shudralar."] },
    { q: ["Кто погубил державу Гуптов?", "Guptalar davlatini kim yemirgan?"], a: ["Эфталиты в VI веке.", "VI asrda eftaliylar."] },
    { q: ["Кто такой Харша?", "Harsha kim?"], a: ["Раджа Канауджа (606–647), объединивший долину Ганга.", "Ganga vodiysini birlashtirgan Kannauj rojasi (606–647)."] }
  ],
  quiz: [
    { q: ["Высшая каста?", "Eng yuqori kasta?"], o: [["Кшатрии", "Kshatriylar"], ["Брахманы", "Braxmanlar"], ["Вайшьи", "Vayshyalar"], ["Шудры", "Shudralar"]], a: 1 },
    { q: ["К какой касте относились воины?", "Jangchilar qaysi kastaga mansub?"], o: [["Брахманы", "Braxmanlar"], ["Кшатрии", "Kshatriylar"], ["Вайшьи", "Vayshyalar"], ["Шудры", "Shudralar"]], a: 1 },
    { q: ["Торговцы и крестьяне — это…", "Savdogarlar va dehqonlar — bu…"], o: [["Брахманы", "Braxmanlar"], ["Кшатрии", "Kshatriylar"], ["Вайшьи", "Vayshyalar"], ["Чандалы", "Chandalalar"]], a: 2 },
    { q: ["Годы правления Харши?", "Harsha hukmronligi yillari?"], o: ["320–340", "606–647", "998–1030", "1206–1210"], a: 1 },
    { q: ["Можно ли было сменить касту?", "Kastani o'zgartirish mumkin edimi?"], o: [["Да, за деньги", "Ha, pul evaziga"], ["Да, через брак", "Ha, nikoh orqali"], ["Нет, это было запрещено", "Yo'q, bu taqiqlangan"], ["Только царю", "Faqat podshoga"]], a: 2 }
  ],
  cards: [
    { f: ["Каста", "Kasta"], b: ["Замкнутая наследственная группа людей", "Yopiq merosiy odamlar guruhi"] },
    { f: ["Брахманы", "Braxmanlar"], b: ["Жрецы, учителя, врачи", "Ruhoniylar, o'qituvchilar, tabiblar"] },
    { f: ["Шудры", "Shudralar"], b: ["Слуги и ремесленники", "Xizmatkorlar va hunarmandlar"] },
    { f: ["Гупты", "Guptalar"], b: ["Династия IV–V веков", "IV–V asrlar sulolasi"] },
    { f: ["Харша", "Harsha"], b: ["Раджа-поэт из Канауджа", "Kannaujlik shoir-roja"] }
  ],
  order: [["Брахманы", "Braxmanlar"], ["Кшатрии", "Kshatriylar"], ["Вайшьи", "Vayshyalar"], ["Шудры", "Shudralar"], ["Чандалы", "Chandalalar"]],
  orderTitle: ["Расставьте касты сверху вниз", "Kastalarni yuqoridan pastga joylang"],
  homework: ["Нарисовать «лестницу каст» и написать, почему такая система мешала человеку изменить свою жизнь.", "«Kastalar zinapoyasi»ni chizing va bu tizim nega insonga hayotini o'zgartirishga to'sqinlik qilganini yozing."]
},
{
  id: 12, num: "13",
  title: ["Китай — «Поднебесная империя»", "Xitoy — «Samoviy imperiya»"],
  sub: ["Учения, династии и изобретения", "Ta'limotlar, sulolalar va ixtirolar"],
  slides: [
    { type: "person", name: ["Конфуций", "Konfutsiy"], years: ["VI–V вв. до н. э.", "mil. avv. VI–V asrlar"], role: ["Мыслитель, основатель конфуцианства", "Mutafakkir, konfutsiylik asoschisi"], look: { hat: "scholar", beard: "long", robe: "#2b5d3a", skin: "#e3c08f", old: true }, facts: [
      ["Главное для человека — человечность.", "Inson uchun eng muhimi — insoniylik."],
      ["Уважение к предкам, послушание младших старшим, забота старших о младших.", "Ajdodlarni hurmat qilish, kichiklarning kattalarga itoati, kattalarning kichiklarga g'amxo'rligi."],
      ["Император — «сын Неба»: на добро отвечает добром, на зло — справедливостью.", "Imperator — «Osmon o'g'li»: yaxshilikka yaxshilik, yomonlikka adolat bilan javob beradi."]
    ]},
    { type: "timeline", title: ["Династии Китая", "Xitoy sulolalari"], events: [
      { y: ["III в.", "III asr"], t: ["Кризис Хань, эпоха Трёх царств", "Xan inqirozi, Uch podsholik davri"] },
      { y: ["IV–V вв.", "IV–V asrlar"], t: ["Раздробленность; государство Вэй (Лоян)", "Parchalanish; Vey davlati (Loyan)"] },
      { y: "589–618", t: ["Суй — объединение Китая", "Suy — Xitoyni birlashtirish"] },
      { y: "618–907", t: ["Тан — расцвет, столица Чанъань", "Tan — gullash, poytaxt Chan'an"] },
      { y: "960–1279", t: ["Сун — порох, компас, книгопечатание", "Sun — porox, kompas, kitob bosish"] },
      { y: "1279", t: ["Китай полностью завоёван монголами", "Xitoy to'liq mo'g'ullar tomonidan bosib olindi"] }
    ]},
    { type: "map", title: ["Великий Шёлковый путь", "Buyuk Ipak yo'li"], view: [55, 22, 125, 50], steps: [
      { year: ["Тан", "Tan"], text: ["Из столицы Чанъань караваны везли шёлк, фарфор и бумагу на запад.", "Poytaxt Chan'andan karvonlar g'arbga ipak, chinni va qog'oz olib ketgan."], color: "gold", routes: [["chanan", "qoshgar", "samarqand", "marv", "bagdod"]] },
      { year: "751", text: ["Таласская битва остановила продвижение Тан на запад.", "Talas jangi Tanning g'arbga yurishini to'xtatdi."], battles: [{ c: "talas", t: "751" }] },
      { year: ["Сун", "Sun"], text: ["Столица Сун на юге — Ханчжоу, один из крупнейших городов мира.", "Sun poytaxti janubda — Xanchjou, dunyodagi eng yirik shaharlardan biri."], marks: [{ c: "xanchjou", t: ["Ханчжоу", "Xanchjou"] }] }
    ]},
    { type: "points", title: ["Чем гордится Китай", "Xitoy nima bilan faxrlanadi"], items: [
      { h: ["Даосизм", "Daosizm"], t: ["Лао-цзы учил жить в гармонии с природой.", "Lao-szi tabiat bilan uyg'unlikda yashashni o'rgatgan."] },
      { h: ["Земля императора", "Imperator yeri"], t: ["Император считался владельцем всей земли; крестьяне получали наделы по числу работников и платили налог.", "Imperator barcha yerning egasi hisoblangan; dehqonlar ishchilar soniga qarab yer olib, soliq to'lagan."] },
      { h: ["Изобретения", "Ixtirolar"], t: ["Порох, компас, книгопечатание, бумага, фарфор.", "Porox, kompas, kitob bosish, qog'oz, chinni."] }
    ]}
  ],
  recap: [
    { h: ["Конфуцианство", "Konfutsiylik"], t: ["Человечность, почитание старших и предков.", "Insoniylik, kattalar va ajdodlarni hurmat qilish."] },
    { h: "618–907", t: ["Династия Тан, столица Чанъань.", "Tan sulolasi, poytaxt Chan'an."] },
    { h: ["Изобретения", "Ixtirolar"], t: ["Порох, компас, книгопечатание.", "Porox, kompas, kitob bosish."] },
    { h: "1279", t: ["Монголы завоевали весь Китай.", "Mo'g'ullar butun Xitoyni bosib oldi."] }
  ],
  qa: [
    { q: ["Какая главная идея Конфуция?", "Konfutsiyning asosiy g'oyasi nima?"], a: ["Сохранение человечности, уважение к старшим и ритуалам.", "Insoniylikni saqlash, kattalar va marosimlarga hurmat."] },
    { q: ["Чему учил даосизм?", "Daosizm nimani o'rgatgan?"], a: ["Гармонии с природой и спокойствию.", "Tabiat bilan uyg'unlik va xotirjamlikni."] },
    { q: ["Как называли императора Китая?", "Xitoy imperatorini qanday atashgan?"], a: ["«Сын Неба».", "«Osmon o'g'li»."] },
    { q: ["Годы династии Тан?", "Tan sulolasi yillari?"], a: ["618–907.", "618–907."] },
    { q: ["Какие изобретения подарил миру Китай?", "Xitoy dunyoga qanday ixtirolar bergan?"], a: ["Порох, компас, книгопечатание, бумагу.", "Porox, kompas, kitob bosish, qog'oz."] }
  ],
  quiz: [
    { q: ["Основатель даосизма?", "Daosizm asoschisi?"], o: [["Конфуций", "Konfutsiy"], ["Лао-цзы", "Lao-szi"], ["Будда", "Budda"], ["Харша", "Harsha"]], a: 1 },
    { q: ["Династия 589–618?", "589–618-yillar sulolasi?"], o: [["Хань", "Xan"], ["Суй", "Suy"], ["Тан", "Tan"], ["Сун", "Sun"]], a: 1 },
    { q: ["Столица Тан?", "Tan poytaxti?"], o: [["Пекин", "Pekin"], ["Чанъань", "Chan'an"], ["Нанкин", "Nankin"], ["Каракорум", "Qoraqurum"]], a: 1 },
    { q: ["Кто владел всей землёй в Китае?", "Xitoyda barcha yer kimga tegishli edi?"], o: [["Крестьяне", "Dehqonlar"], ["Монастыри", "Monastirlar"], ["Император", "Imperator"], ["Купцы", "Savdogarlar"]], a: 2 },
    { q: ["Когда Китай был полностью завоёван монголами?", "Xitoy mo'g'ullar tomonidan qachon to'liq bosib olingan?"], o: ["1206", "1211", "1258", "1279"], a: 3 }
  ],
  cards: [
    { f: ["Конфуцианство", "Konfutsiylik"], b: ["Учение о человечности и порядке", "Insoniylik va tartib haqidagi ta'limot"] },
    { f: ["Даосизм", "Daosizm"], b: ["Учение Лао-цзы о гармонии с природой", "Lao-szining tabiat bilan uyg'unlik haqidagi ta'limoti"] },
    { f: ["Сын Неба", "Osmon o'g'li"], b: ["Титул императора Китая", "Xitoy imperatori unvoni"] },
    { f: ["Тан", "Tan"], b: ["Династия 618–907, расцвет Китая", "618–907-yillar sulolasi, Xitoy gullagan davr"] },
    { f: ["Сун", "Sun"], b: ["Династия изобретений: порох, компас", "Ixtirolar sulolasi: porox, kompas"] }
  ],
  homework: ["Выбрать одно китайское изобретение и рассказать, как оно изменило мир.", "Bitta Xitoy ixtirosini tanlab, u dunyoni qanday o'zgartirganini so'zlab bering."]
},
{
  id: 13, num: "14",
  title: ["Корея в Средние века", "O'rta asrlarda Koreya"],
  sub: ["От Чосона до Корё", "Choson dan Koryogacha"],
  slides: [
    { type: "points", title: ["Легенда о Тангуне", "Tangun afsonasi"], items: [
      { h: ["Хванун", "Xvanun"], t: ["Сын небесного правителя спустился на гору и учил людей земледелию, медицине, ремёслам.", "Samoviy hukmdor o'g'li tog'ga tushib, odamlarga dehqonchilik, tabobat, hunarlarni o'rgatdi."] },
      { h: ["Тигр и медведь", "Yo'lbars va ayiq"], t: ["Оба хотели стать людьми: 100 дней в пещере на полыни и чесноке. Выдержал только медведь — и стал женщиной.", "Ikkalasi odam bo'lishni istadi: 100 kun g'orda shuvoq va sarimsoq yeb yashash. Faqat ayiq chidadi — va ayolga aylandi."] },
      { h: ["Тангун", "Tangun"], t: ["Их сын основал первое государство Чосон («утренняя свежесть») со столицей в Пхеньяне.", "Ularning o'g'li poytaxti Pxenyan bo'lgan birinchi davlat — Chosonga («tong musaffoligi») asos soldi."] }
    ]},
    { type: "map", title: ["Три королевства", "Uch qirollik"], view: [118, 32, 132, 43], steps: [
      { year: ["I в. до н. э.", "mil. avv. I asr"], text: ["Чосон распался. Возникли Когурё (север), Пэкче (юго-запад) и Силла (юго-восток).", "Choson parchalandi. Kogure (shimol), Pekche (janubi-g'arb) va Silla (janubi-sharq) paydo bo'ldi."], marks: [{ c: "pxenyan", t: ["Когурё", "Kogure"] }, { c: "kyongju", t: ["Силла", "Silla"] }] },
      { year: "668", text: ["Силла в союзе с китайской династией Тан победила Когурё и Пэкче и объединила Корею.", "Silla Xitoyning Tan sulolasi bilan ittifoqda Kogure va Pekcheni yengib, Koreyani birlashtirdi."], color: "gold", routes: [["kyongju", "pxenyan"]], marks: [{ c: "kyongju", t: ["Объединение", "Birlashish"] }] },
      { year: "918", text: ["Ван Гон основал государство Корё (918–1392) — отсюда название «Корея». Столица — Кэсон.", "Van Gon Koryo davlatiga asos soldi (918–1392) — «Koreya» nomi shundan. Poytaxt — Kesong."], marks: [{ c: "kesong", t: ["Корё", "Koryo"] }] },
      { year: "1231", text: ["Монгольское нашествие на Корё.", "Koryoga mo'g'ullar bosqini."], color: "red", routes: [["xanbaliq", "pxenyan", "kesong"]], battles: [{ c: "kesong", t: "1231" }] }
    ]},
    { type: "points", title: ["Когурё", "Kogure"], items: [
      { h: ["Основатель", "Asoschisi"], t: ["Чумон; с V века столица — Пхеньян.", "Chumon; V asrdan poytaxti — Pxenyan."] },
      { h: ["Сильная армия", "Kuchli qo'shin"], t: ["В начале IV века вытеснило китайцев с полуострова.", "IV asr boshida xitoyliklarni yarimoroldan siqib chiqargan."] },
      { h: ["Власть знати", "Zodagonlar hokimiyati"], t: ["Фактически правили 5–6 знатных семей; короля легко могли сместить.", "Amalda 5–6 zodagon oila boshqargan; qirolni oson ag'darishgan."] }
    ]}
  ],
  recap: [
    { h: ["Чосон", "Choson"], t: ["Первое корейское государство, основатель — Тангун.", "Birinchi Koreya davlati, asoschisi — Tangun."] },
    { h: ["Три королевства", "Uch qirollik"], t: ["Когурё, Пэкче, Силла — почти 700 лет.", "Kogure, Pekche, Silla — qariyb 700 yil."] },
    { h: "668", t: ["Силла объединила Корею.", "Silla Koreyani birlashtirdi."] },
    { h: "918", t: ["Ван Гон основал Корё.", "Van Gon Koryoga asos soldi."] }
  ],
  qa: [
    { q: ["Как называлось первое корейское государство?", "Birinchi Koreya davlati qanday atalgan?"], a: ["Чосон.", "Choson."] },
    { q: ["Кто основал Чосон по легенде?", "Afsonaga ko'ra Chosonga kim asos solgan?"], a: ["Тангун.", "Tangun."] },
    { q: ["Какие три королевства были в Корее?", "Koreyada qaysi uch qirollik bo'lgan?"], a: ["Когурё, Пэкче и Силла.", "Kogure, Pekche va Silla."] },
    { q: ["Какое королевство объединило Корею и когда?", "Qaysi qirollik Koreyani birlashtirgan va qachon?"], a: ["Силла в 668 году.", "Silla, 668-yilda."] },
    { q: ["Кто основал Корё?", "Koryoga kim asos solgan?"], a: ["Ван Гон в 918 году.", "918-yilda Van Gon."] }
  ],
  quiz: [
    { q: ["Кто выдержал испытание в легенде?", "Afsonada sinovga kim chidagan?"], o: [["Тигр", "Yo'lbars"], ["Медведь", "Ayiq"], ["Волк", "Bo'ri"], ["Журавль", "Turna"]], a: 1 },
    { q: ["Сколько дней длилось испытание?", "Sinov necha kun davom etgan?"], o: ["7", "40", "100", "365"], a: 2 },
    { q: ["Основатель Когурё?", "Kogure asoschisi?"], o: [["Тангун", "Tangun"], ["Чумон", "Chumon"], ["Ван Гон", "Van Gon"], ["Хванун", "Xvanun"]], a: 1 },
    { q: ["Годы династии Корё?", "Koryo sulolasi yillari?"], o: ["668–918", "918–1392", "1231–1392", "1392–1910"], a: 1 },
    { q: ["Когда монголы напали на Корё?", "Mo'g'ullar Koryoga qachon hujum qilgan?"], o: ["1206", "1231", "1258", "1279"], a: 1 }
  ],
  cards: [
    { f: ["Чосон", "Choson"], b: ["Первое государство Кореи", "Koreyaning birinchi davlati"] },
    { f: ["Тангун", "Tangun"], b: ["Легендарный основатель Чосона", "Chosonning afsonaviy asoschisi"] },
    { f: ["Когурё", "Kogure"], b: ["Северное королевство, основатель Чумон", "Shimoliy qirollik, asoschisi Chumon"] },
    { f: ["Силла", "Silla"], b: ["Объединила Корею в 668 г.", "668-yilda Koreyani birlashtirgan"] },
    { f: ["Корё", "Koryo"], b: ["Государство Ван Гона (918–1392)", "Van Gon davlati (918–1392)"] }
  ],
  order: [["Чосон", "Choson"], ["Три королевства", "Uch qirollik"], ["Объединение Силлой (668)", "Silla birlashtirishi (668)"], ["Корё (918)", "Koryo (918)"], ["Монгольское нашествие (1231)", "Mo'g'ul bosqini (1231)"]],
  homework: ["Пересказать легенду о Тангуне в 6 картинках-рисунках.", "Tangun afsonasini 6 ta rasmda hikoya qiling."]
},
{
  id: 14, num: "15",
  title: ["Япония в Средние века", "O'rta asrlarda Yaponiya"],
  sub: ["Страна восходящего солнца", "Quyosh chiqar mamlakat"],
  slides: [
    { type: "points", title: ["Острова и стихии", "Orollar va ofatlar"], items: [
      { h: ["Положение", "Joylashuvi"], t: ["Тысячи островов к востоку от Китая и Кореи; четыре крупных.", "Xitoy va Koreyadan sharqdagi minglab orollar; to'rttasi katta."] },
      { h: ["Природа", "Tabiat"], t: ["Мягкий климат и море, но мало пахотной земли; землетрясения, вулканы, цунами.", "Mo'tadil iqlim va dengiz, ammo haydaladigan yer kam; zilzila, vulqon, tsunami."] },
      { h: ["Характер", "Fe'l-atvor"], t: ["Борьба со стихией воспитала трудолюбие и дисциплину.", "Ofatlarga qarshi kurash mehnatsevarlik va intizomni tarbiyalagan."] },
      { h: ["Ниппон", "Nippon"], t: ["С VII века — «солнечная страна»; китайское чтение «Жибэнь» дало имя «Япония».", "VII asrdan — «quyosh mamlakati»; xitoycha o'qilishi «Japoniya» nomini bergan."] }
    ]},
    { type: "pyramid", title: ["Власть в Японии", "Yaponiyada hokimiyat"], items: [
      { h: ["Император (микадо)", "Imperator (mikado)"], t: ["«Потомок богини солнца», но реальной власти не имел", "«Quyosh ma'budasi avlodi», ammo haqiqiy hokimiyati yo'q"] },
      { h: ["Сёгун", "Syogun"], t: ["Верховный военный правитель с XII века", "XII asrdan oliy harbiy hukmdor"] },
      { h: ["Даймё", "Daymyo"], t: ["Крупные землевладельцы-князья", "Yirik yer egalari-knyazlar"] },
      { h: ["Самураи", "Samuraylar"], t: ["Воины на службе у даймё — как рыцари Европы", "Daymyo xizmatidagi jangchilar — Yevropa ritsarlariga o'xshash"] }
    ]},
    { type: "person", name: ["Минамото-но Ёритомо", "Minamoto no Yoritomo"], years: "1147–1199", role: ["Первый сёгун, основатель сёгуната Камакура", "Birinchi syogun, Kamakura syogunati asoschisi"], look: { hat: "helmet", beard: "mustache", robe: "#7a2a1c", skin: "#e3c08f", hair: "#1a1a1a" }, facts: [
      ["С XII века реальная власть перешла к военным правителям — сёгунам.", "XII asrdan haqiqiy hokimiyat harbiy hukmdorlar — syogunlarga o'tdi."],
      ["Ставка — город Камакура.", "Qarorgohi — Kamakura shahri."]
    ]},
    { type: "map", title: ["Япония и материк", "Yaponiya va materik"], view: [115, 28, 145, 44], steps: [
      { year: ["Заимствования", "O'zlashtirishlar"], text: ["Из Китая и Кореи пришли рис, чай, медицина, иероглифы и буддизм.", "Xitoy va Koreyadan sholi, choy, tabobat, ierogliflar va buddizm kirib keldi."], color: "gold", routes: [["chanan", "kyongju", "nara"]] },
      { year: ["Нара и Киото", "Nara va Kioto"], text: ["Древние столицы императоров; Киото — с конца VIII века.", "Imperatorlarning qadimiy poytaxtlari; Kioto — VIII asr oxiridan."], marks: [{ c: "nara", t: ["Нара", "Nara"] }, { c: "kioto", t: ["Киото", "Kioto"] }] },
      { year: "1192", text: ["Сёгунат Камакура.", "Kamakura syogunati."], marks: [{ c: "kamakura", t: ["Сёгун", "Syogun"] }] }
    ]}
  ],
  recap: [
    { h: ["Микадо", "Mikado"], t: ["Император — символ, без реальной власти.", "Imperator — ramz, haqiqiy hokimiyatsiz."] },
    { h: ["Сёгун", "Syogun"], t: ["Военный правитель; первый — Минамото-но Ёритомо.", "Harbiy hukmdor; birinchisi — Minamoto no Yoritomo."] },
    { h: ["Самураи", "Samuraylar"], t: ["Наследственные воины на службе у даймё.", "Daymyo xizmatidagi merosiy jangchilar."] },
    { h: ["Ниппон", "Nippon"], t: ["«Солнечная страна».", "«Quyosh mamlakati»."] }
  ],
  qa: [
    { q: ["Что означает «Ниппон»?", "«Nippon» nimani anglatadi?"], a: ["«Солнечная страна» — «Страна восходящего солнца».", "«Quyosh mamlakati» — «Quyosh chiqar mamlakat»."] },
    { q: ["Что японцы заимствовали у Китая?", "Yaponlar Xitoydan nimalarni o'zlashtirgan?"], a: ["Рис, чай, медицину, военное дело, иероглифы, буддизм.", "Sholi, choy, tabobat, harbiy ish, ierogliflar, buddizm."] },
    { q: ["Кто такой микадо?", "Mikado kim?"], a: ["Император Японии.", "Yaponiya imperatori."] },
    { q: ["Кто такие даймё?", "Daymyolar kim?"], a: ["Крупные землевладельцы-князья.", "Yirik yer egalari-knyazlar."] },
    { q: ["Кто был первым сёгуном?", "Birinchi syogun kim bo'lgan?"], a: ["Минамото-но Ёритомо (сёгунат Камакура).", "Minamoto no Yoritomo (Kamakura syogunati)."] },
    { q: ["На кого были похожи самураи?", "Samuraylar kimlarga o'xshagan?"], a: ["На рыцарей Европы.", "Yevropa ritsarlariga."] }
  ],
  quiz: [
    { q: ["Верховный военный правитель Японии?", "Yaponiyaning oliy harbiy hukmdori?"], o: [["Микадо", "Mikado"], ["Сёгун", "Syogun"], ["Даймё", "Daymyo"], ["Самурай", "Samuray"]], a: 1 },
    { q: ["Сёгунат Минамото назывался…", "Minamoto syogunati … deb atalgan"], o: [["Нара", "Nara"], ["Киото", "Kioto"], ["Камакура", "Kamakura"], ["Эдо", "Edo"]], a: 2 },
    { q: ["Чем знаменит Золотой павильон?", "Oltin ayvon nimasi bilan mashhur?"], o: [["Стенами из золотых пластин", "Oltin plastinali devorlari"], ["Высотой", "Balandligi"], ["Возрастом", "Yoshi"], ["Это крепость", "U qal'a"]], a: 0 },
    { q: ["Какая религия пришла в Японию с материка?", "Yaponiyaga materikdan qaysi din kirgan?"], o: [["Ислам", "Islom"], ["Буддизм", "Buddizm"], ["Христианство", "Xristianlik"], ["Зороастризм", "Zardushtiylik"]], a: 1 },
    { q: ["Какие беды часто бывают в Японии?", "Yaponiyada qanday ofatlar tez-tez bo'ladi?"], o: [["Засуха", "Qurg'oqchilik"], ["Землетрясения и цунами", "Zilzila va tsunami"], ["Песчаные бури", "Qum bo'ronlari"], ["Морозы", "Sovuqlar"]], a: 1 }
  ],
  cards: [
    { f: ["Микадо", "Mikado"], b: ["Император Японии", "Yaponiya imperatori"] },
    { f: ["Сёгун", "Syogun"], b: ["Военный правитель страны", "Mamlakatning harbiy hukmdori"] },
    { f: ["Даймё", "Daymyo"], b: ["Князь-землевладелец", "Yer egasi-knyaz"] },
    { f: ["Самурай", "Samuray"], b: ["Воин на службе у даймё", "Daymyo xizmatidagi jangchi"] },
    { f: ["Икебана", "Ikebana"], b: ["Искусство составления букетов", "Guldasta tuzish san'ati"] }
  ],
  homework: ["Сравнить самурая и европейского рыцаря: что общего и чем различаются (по 3 пункта).", "Samuray va Yevropa ritsarini solishtiring: o'xshash va farqli tomonlari (3 tadan)."]
},
{
  id: 15, num: "16",
  title: ["Америка в Средние века", "O'rta asrlarda Amerika"],
  sub: ["Майя, ацтеки и инки", "Mayya, atsteklar va inklar"],
  slides: [
    { type: "points", title: ["Первые американцы", "Ilk amerikaliklar"], items: [
      { h: ["Откуда пришли", "Qayerdan kelishgan"], t: ["Из Северной Азии через Берингов пролив около 40 тыс. лет назад, в ледниковый период.", "Taxminan 40 ming yil oldin muzlik davrida Shimoliy Osiyodan Bering bo'g'ozi orqali."] },
      { h: ["Земледелие", "Dehqonchilik"], t: ["Подсечно-огневое: вырубали и сжигали лес, пепел — удобрение.", "Kesib-yoqish usuli: o'rmonni kesib, yoqishgan, kul — o'g'it."] },
      { h: ["Подарки Европе", "Yevropaga sovg'alar"], t: ["Кукуруза, картофель, подсолнечник, томаты, какао, табак.", "Makkajo'xori, kartoshka, kungaboqar, pomidor, kakao, tamaki."] },
      { h: ["Животные", "Hayvonlar"], t: ["Почти не было домашних животных: на юге — ламы, также индюки и утки.", "Uy hayvonlari deyarli yo'q edi: janubda — lamalar, shuningdek kurka va o'rdaklar."] }
    ]},
    { type: "points", title: ["Три цивилизации", "Uch sivilizatsiya"], items: [
      { h: ["Майя", "Mayya"], t: ["Юкатан: города-государства, иероглифы, точнейший календарь, знак нуля, ступенчатые пирамиды, обсерватория в Чичен-Ице.", "Yukatan: shahar-davlatlar, ierogliflar, eng aniq taqvim, nol belgisi, zinapoyali piramidalar, Chichen-Itsadagi rasadxona."] },
      { h: ["Ацтеки", "Atsteklar"], t: ["Столица Теночтитлан на островах озера (XII в.); плавучие поля; правитель-жрец — тлатоани.", "Poytaxti ko'l orollaridagi Tenochtitlan (XII asr); suzuvchi dalalar; hukmdor-kohin — tlatoani."] },
      { h: ["Инки", "Inklar"], t: ["Анды и побережье Тихого океана; террасы на склонах, каменные дороги, Мачу-Пикчу; правитель — Верховный Инка.", "And tog'lari va Tinch okeani sohili; tog' yonbag'irlarida terrasalar, tosh yo'llar, Machu-Pikchu; hukmdor — Oliy Inka."] }
    ]},
    { type: "timeline", title: ["Хронология", "Xronologiya"], events: [
      { y: ["≈40 тыс. лет назад", "≈40 ming yil oldin"], t: ["Заселение Америки", "Amerikaning odamlar bilan to'lishi"] },
      { y: ["I тыс. н. э.", "mil. I ming yillik"], t: ["Расцвет городов майя", "Mayya shaharlarining gullashi"] },
      { y: ["XII в.", "XII asr"], t: ["Основан Теночтитлан", "Tenochtitlanga asos solindi"] },
      { y: ["XV в.", "XV asr"], t: ["Расцвет державы инков", "Inklar davlatining gullashi"] }
    ]}
  ],
  recap: [
    { h: ["Берингов пролив", "Bering bo'g'ozi"], t: ["Путь первых людей в Америку.", "Ilk odamlarning Amerikaga yo'li."] },
    { h: ["Майя", "Mayya"], t: ["Календарь, иероглифы, ноль, пирамиды.", "Taqvim, ierogliflar, nol, piramidalar."] },
    { h: ["Ацтеки", "Atsteklar"], t: ["Теночтитлан, плавучие поля, тлатоани.", "Tenochtitlan, suzuvchi dalalar, tlatoani."] },
    { h: ["Инки", "Inklar"], t: ["Анды, Мачу-Пикчу, Верховный Инка.", "And, Machu-Pikchu, Oliy Inka."] }
  ],
  qa: [
    { q: ["Как люди попали в Америку?", "Odamlar Amerikaga qanday kelgan?"], a: ["Из Северной Азии через Берингов пролив.", "Shimoliy Osiyodan Bering bo'g'ozi orqali."] },
    { q: ["Какие растения Америка дала миру?", "Amerika dunyoga qanday o'simliklar bergan?"], a: ["Кукурузу, картофель, подсолнечник, томаты, какао, табак.", "Makkajo'xori, kartoshka, kungaboqar, pomidor, kakao, tamaki."] },
    { q: ["Какими достижениями славились майя?", "Mayyalar qanday yutuqlari bilan mashhur?"], a: ["Календарь, иероглифы, ноль, пирамиды, обсерватория.", "Taqvim, ierogliflar, nol, piramidalar, rasadxona."] },
    { q: ["Где находилась столица ацтеков?", "Atsteklar poytaxti qayerda edi?"], a: ["Теночтитлан — на островах посреди озера.", "Tenochtitlan — ko'l o'rtasidagi orollarda."] },
    { q: ["Кто такой тлатоани?", "Tlatoani kim?"], a: ["Правитель ацтеков и одновременно верховный жрец.", "Atsteklar hukmdori va bir vaqtda bosh kohin."] }
  ],
  quiz: [
    { q: ["Где жили майя?", "Mayyalar qayerda yashagan?"], o: [["В Андах", "And tog'larida"], ["На Юкатане", "Yukatanda"], ["На Аляске", "Alyaskada"], ["В Бразилии", "Braziliyada"]], a: 1 },
    { q: ["Какие поля создавали ацтеки?", "Atsteklar qanday dalalar yaratgan?"], o: [["Террасные", "Terrasali"], ["Плавучие", "Suzuvchi"], ["Ледниковые", "Muzli"], ["Песчаные", "Qumli"]], a: 1 },
    { q: ["Какое животное приручили на юге Америки?", "Janubiy Amerikada qaysi hayvon xonakilashtirilgan?"], o: [["Лошадь", "Ot"], ["Корова", "Sigir"], ["Лама", "Lama"], ["Верблюд", "Tuya"]], a: 2 },
    { q: ["Чего не знали ацтеки?", "Atsteklar nimani bilmagan?"], o: [["Золото", "Oltin"], ["Медь", "Mis"], ["Железо", "Temir"], ["Хлопок", "Paxta"]], a: 2 },
    { q: ["Кто ввёл знак нуля раньше индийцев?", "Nol belgisini hindlardan oldin kim kiritgan?"], o: [["Ацтеки", "Atsteklar"], ["Инки", "Inklar"], ["Майя", "Mayyalar"], ["Ольмеки", "Olmeklar"]], a: 2 }
  ],
  cards: [
    { f: ["Майя", "Mayya"], b: ["Цивилизация Юкатана: календарь и пирамиды", "Yukatan sivilizatsiyasi: taqvim va piramidalar"] },
    { f: ["Теночтитлан", "Tenochtitlan"], b: ["Столица ацтеков на озере", "Ko'ldagi atsteklar poytaxti"] },
    { f: ["Тлатоани", "Tlatoani"], b: ["Правитель-жрец ацтеков", "Atsteklarning hukmdor-kohini"] },
    { f: ["Инки", "Inklar"], b: ["Империя в Андах", "And tog'laridagi imperiya"] },
    { f: ["Подсечно-огневое земледелие", "Kesib-yoqish dehqonchiligi"], b: ["Вырубка и сжигание леса под поле", "Dala uchun o'rmonni kesib yoqish"] }
  ],
  match: [[["Майя", "Mayya"], ["Юкатан", "Yukatan"]], [["Ацтеки", "Atsteklar"], ["Теночтитлан", "Tenochtitlan"]], [["Инки", "Inklar"], ["Анды", "And tog'lari"]], [["Тлатоани", "Tlatoani"], ["Правитель-жрец", "Hukmdor-kohin"]]],
  homework: ["Составить «меню из Америки»: блюда из продуктов, которые пришли в мир из Америки.", "«Amerika menyusi»ni tuzing: dunyoga Amerikadan kelgan mahsulotlardan taomlar."]
},
{
  id: 16, num: "17",
  title: ["Изменения в христианском мире в Средние века", "O'rta asrlarda xristian olamidagi o'zgarishlar"],
  sub: ["Раскол 1054 года", "1054-yilgi bo'linish"],
  slides: [
    { type: "map", title: ["Распространение христианства", "Xristianlikning tarqalishi"], view: [-10, 28, 45, 60], steps: [
      { year: ["IV–V вв.", "IV–V asrlar"], text: ["Христианство распространяется среди германцев; в конце V в. крестился Хлодвиг.", "Xristianlik germanlar orasida tarqaladi; V asr oxirida Xlodvig cho'qindi."], routes: [["rim", "parij"], ["rim", "london"]] },
      { year: ["Центры", "Markazlar"], text: ["Пять главных центров: Рим, Константинополь, Иерусалим, Антиохия, Александрия.", "Besh asosiy markaz: Rim, Konstantinopol, Quddus, Antioxiya, Iskandariya."], marks: [{ c: "rim", t: "" }, { c: "konstantinopol", t: "" }, { c: "quddus", t: "" }, { c: "antioxiya", t: "" }, { c: "qohira", t: ["Александрия", "Iskandariya"] }] },
      { year: ["X в.", "X asr"], text: ["Из Византии православие приходит в Болгарию и на Русь.", "Vizantiyadan pravoslavlik Bolgariya va Rusga keladi."], color: "gold", routes: [["konstantinopol", "pliska"], ["konstantinopol", "kiyev"]] },
      { year: "1054", text: ["Раскол: католическая церковь (Рим) и православная (Константинополь).", "Bo'linish: katolik cherkovi (Rim) va pravoslav cherkovi (Konstantinopol)."], marks: [{ c: "rim", t: ["Католики", "Katoliklar"] }, { c: "konstantinopol", t: ["Православные", "Pravoslavlar"] }] }
    ]},
    { type: "points", title: ["Католики и православные", "Katoliklar va pravoslavlar"], items: [
      { h: ["Центр и глава", "Markaz va boshliq"], t: ["Рим и папа римский — Константинополь и патриарх.", "Rim va Rim papasi — Konstantinopol va patriarx."] },
      { h: ["Язык службы", "Ibodat tili"], t: ["Латынь — греческий.", "Lotin — yunon."] },
      { h: ["Брак священников", "Ruhoniylar nikohi"], t: ["Запрещён — разрешён (кроме монахов).", "Taqiqlangan — ruxsat etilgan (rohiblardan tashqari)."] },
      { h: ["Папская область", "Papa viloyati"], t: ["С 756 года у папы своё государство в Италии.", "756-yildan papaning Italiyada o'z davlati bor."] }
    ]},
    { type: "pyramid", title: ["Церковь и общество", "Cherkov va jamiyat"], items: [
      { h: ["Папа римский", "Rim papasi"], t: ["Глава католической церкви", "Katolik cherkovi boshlig'i"] },
      { h: ["Епископы и аббаты", "Episkop va abbatlar"], t: ["Крупные землевладельцы", "Yirik yer egalari"] },
      { h: ["Священники и монахи", "Ruhoniy va rohiblar"], t: ["Служба, школы, переписка книг", "Ibodat, maktablar, kitob ko'chirish"] },
      { h: ["Прихожане", "Dindorlar"], t: ["Платили церкви десятину", "Cherkovga o'ndan bir ulush to'lashgan"] }
    ]}
  ],
  recap: [
    { h: "1054", t: ["Раскол на католиков и православных.", "Katolik va pravoslavlarga bo'linish."] },
    { h: ["Папа", "Papa"], t: ["Глава католиков, центр — Рим.", "Katoliklar boshlig'i, markaz — Rim."] },
    { h: ["Патриарх", "Patriarx"], t: ["Глава православной церкви, Константинополь.", "Pravoslav cherkovi boshlig'i, Konstantinopol."] },
    { h: "756", t: ["Возникла Папская область.", "Papa viloyati paydo bo'ldi."] }
  ],
  qa: [
    { q: ["Назовите пять центров христианства.", "Xristianlikning besh markazini ayting."], a: ["Рим, Константинополь, Иерусалим, Антиохия, Александрия.", "Rim, Konstantinopol, Quddus, Antioxiya, Iskandariya."] },
    { q: ["Когда произошёл раскол церкви?", "Cherkov qachon bo'lingan?"], a: ["В 1054 году.", "1054-yilda."] },
    { q: ["Каков язык богослужения у католиков и православных?", "Katolik va pravoslavlarda ibodat tili qanday?"], a: ["Латынь и греческий.", "Lotin va yunon."] },
    { q: ["Когда православие пришло на Русь?", "Pravoslavlik Rusga qachon kelgan?"], a: ["В конце X века (988).", "X asr oxirida (988)."] },
    { q: ["Что такое Папская область?", "Papa viloyati nima?"], a: ["Государство папы римского в Италии (с 756 г.).", "Rim papasining Italiyadagi davlati (756-yildan)."] }
  ],
  quiz: [
    { q: ["Глава православной церкви?", "Pravoslav cherkovi boshlig'i?"], o: [["Папа", "Papa"], ["Патриарх", "Patriarx"], ["Епископ", "Episkop"], ["Аббат", "Abbat"]], a: 1 },
    { q: ["Год раскола церкви?", "Cherkov bo'linishi yili?"], o: ["756", "988", "1054", "1096"], a: 2 },
    { q: ["У кого брак священников запрещён?", "Qaysilarida ruhoniylarga nikoh taqiqlangan?"], o: [["У католиков", "Katoliklarda"], ["У православных", "Pravoslavlarda"], ["У обоих", "Ikkalasida"], ["Ни у кого", "Hech birida"]], a: 0 },
    { q: ["Откуда пришло православие в Болгарию?", "Pravoslavlik Bolgariyaga qayerdan kelgan?"], o: [["Из Рима", "Rimdan"], ["Из Византии", "Vizantiyadan"], ["Из Германии", "Germaniyadan"], ["Из Ирландии", "Irlandiyadan"]], a: 1 }
  ],
  cards: [
    { f: ["Раскол", "Bo'linish"], b: ["1054 — деление церкви на две", "1054 — cherkovning ikkiga bo'linishi"] },
    { f: ["Католики", "Katoliklar"], b: ["Западная церковь, Рим, латынь", "G'arbiy cherkov, Rim, lotin"] },
    { f: ["Православные", "Pravoslavlar"], b: ["Восточная церковь, Константинополь, греческий", "Sharqiy cherkov, Konstantinopol, yunon"] },
    { f: ["Патриарх", "Patriarx"], b: ["Глава православной церкви", "Pravoslav cherkovi boshlig'i"] },
    { f: ["Десятина", "O'ndan bir"], b: ["Налог в пользу церкви", "Cherkov foydasiga soliq"] }
  ],
  homework: ["Составить таблицу различий католической и православной церкви (4 признака).", "Katolik va pravoslav cherkovlari farqlari jadvalini tuzing (4 belgi)."]
},
{
  id: 17, num: "18",
  title: ["Крестовые походы", "Salib yurishlari"],
  sub: ["1096–1270", "1096–1270"],
  slides: [
    { type: "points", title: ["Почему начались походы", "Yurishlar nega boshlandi"], items: [
      { h: ["Повод", "Bahona"], t: ["Малая Азия под властью сельджуков; путь паломников в Иерусалим стал опасным; Византия просила помощи.", "Kichik Osiyo saljuqiylar qo'lida; ziyoratchilarning Quddusga yo'li xavfli bo'ldi; Vizantiya yordam so'radi."] },
      { h: ["Клермон, 1095", "Klermon, 1095"], t: ["Папа Урбан II призвал «освободить Гроб Господень» и обещал прощение грехов.", "Papa Urban II «Muqaddas qabrni ozod qilish»ga chaqirib, gunohlar kechirilishini va'da qildi."] },
      { h: ["Цели участников", "Ishtirokchilar maqsadi"], t: ["Церковь — власть; рыцари (младшие сыновья) — земли и славу; крестьяне — свободу; купцы — торговлю.", "Cherkov — hokimiyat; ritsarlar (kichik o'g'illar) — yer va shon-shuhrat; dehqonlar — erkinlik; savdogarlar — savdo."] },
      { h: ["Крест", "Xoch"], t: ["Участники нашивали кресты на одежду — отсюда «крестоносцы».", "Ishtirokchilar kiyimiga xoch tikishgan — «salibchilar» nomi shundan."] }
    ]},
    { type: "map", title: ["Походы на Восток", "Sharqqa yurishlar"], view: [-6, 26, 50, 54], steps: [
      { year: "1095", text: ["Собор в Клермоне на юге Франции.", "Fransiya janubidagi Klermon soborida yig'in."], marks: [{ c: "klermon", t: "1095" }] },
      { year: "1096–1099", text: ["Первый поход: через Константинополь и Антиохию к Иерусалиму. Город взят в 1099 г. с жестокой резнёй; создано Иерусалимское королевство.", "Birinchi yurish: Konstantinopol va Antioxiya orqali Quddusga. Shahar 1099-yilda shafqatsiz qirg'in bilan olindi; Quddus qirolligi tuzildi."], color: "red", routes: [["klermon", "venetsiya", "konstantinopol", "antioxiya", "quddus"]], battles: [{ c: "quddus", t: "1099" }] },
      { year: "1187", view: [26, 27, 42, 39], text: ["Салах ад-Дин, основатель династии Айюбидов, отвоевал Иерусалим.", "Ayyubiylar sulolasi asoschisi Salohiddin Quddusni qaytarib oldi."], color: "green", routes: [["qohira", "quddus"]], marks: [{ c: "quddus", t: "1187" }] },
      { year: "1202–1204", text: ["Четвёртый поход повернул на христианский Константинополь и разграбил его.", "To'rtinchi yurish xristian Konstantinopolga burilib, uni talon-taroj qildi."], color: "red", routes: [["venetsiya", "konstantinopol"]], battles: [{ c: "konstantinopol", t: "1204" }] },
      { year: "1291", view: [26, 27, 42, 39], text: ["Последняя крепость крестоносцев — Акра — пала. Походы окончились неудачей.", "Salibchilarning so'nggi qal'asi — Akka quladi. Yurishlar muvaffaqiyatsiz tugadi."], marks: [{ c: "akka", t: "1291" }] }
    ]},
    { type: "battle", title: ["Осада Иерусалима", "Quddusning qamal qilinishi"], year: "1099", place: ["Иерусалим", "Quddus"], terrain: "city",
      a: { n: ["Крестоносцы", "Salibchilar"], c: "red", k: "inf" }, b: { n: ["Защитники города", "Shahar himoyachilari"], c: "green", k: "inf" },
      phases: [
        { t: ["Крестоносцы окружают стены Иерусалима.", "Salibchilar Quddus devorlarini o'rab oladi."], a: [[40, 25], [40, 45], [40, 65], [25, 45]], b: [[132, 30], [132, 45], [132, 60]] },
        { t: ["Защитники отвечают стрелами со стен.", "Himoyachilar devorlardan o'q bilan javob beradi."], a: [[80, 25], [80, 45], [80, 65], [65, 45]], b: [[132, 30], [132, 45], [132, 60]], fx: "arrowsB" },
        { t: ["Осадные башни подводят к стенам — штурм.", "Qamal minoralari devorlarga yaqinlashtiriladi — hujum."], a: [[112, 28], [112, 45], [112, 62], [98, 45]], b: [[132, 30], [132, 45], [132, 60]], fx: "siege" },
        { t: ["Город взят и разграблен; погибли тысячи жителей.", "Shahar olinib, talandi; minglab aholi halok bo'ldi."], a: [[135, 30], [135, 45], [135, 60], [120, 45]], b: [null, null, null], fx: "fire" }
      ]
    },
    { type: "person", name: ["Салах ад-Дин", "Salohiddin"], years: "1138–1193", role: ["Султан Египта и Сирии, основатель династии Айюбидов", "Misr va Suriya sultoni, Ayyubiylar sulolasi asoschisi"], look: { hat: "helmet", beard: "short", robe: "#1f5130", robe2: "#c9a227", skin: "mid" }, facts: [
      ["В 1187 году отвоевал Иерусалим у крестоносцев.", "1187-yilda Quddusni salibchilardan qaytarib oldi."],
      ["В отличие от крестоносцев 1099 г., не устроил резни в городе.", "1099-yilgi salibchilardan farqli o'laroq, shaharda qirg'in uyushtirmadi."],
      ["Отразил Третий крестовый поход.", "Uchinchi salib yurishini qaytardi."]
    ]}
  ],
  recap: [
    { h: "1095", t: ["Призыв папы Урбана II в Клермоне.", "Papa Urban II ning Klermondagi chaqirig'i."] },
    { h: "1099", t: ["Крестоносцы взяли Иерусалим.", "Salibchilar Quddusni oldi."] },
    { h: "1187", t: ["Салах ад-Дин вернул Иерусалим.", "Salohiddin Quddusni qaytardi."] },
    { h: "1096–1270", t: ["Время крестовых походов.", "Salib yurishlari davri."] }
  ],
  qa: [
    { q: ["Что такое крестовые походы?", "Salib yurishlari nima?"], a: ["Завоевательные войны на Ближнем Востоке под религиозными лозунгами (1096–1270).", "Diniy shiorlar ostida Yaqin Sharqdagi bosqinchilik urushlari (1096–1270)."] },
    { q: ["Кто и где призвал к первому походу?", "Birinchi yurishga kim va qayerda chaqirgan?"], a: ["Папа Урбан II в Клермоне в 1095 году.", "Papa Urban II, 1095-yilda Klermonda."] },
    { q: ["Почему в походы шли младшие сыновья рыцарей?", "Nega yurishlarga ritsarlarning kichik o'g'illari borgan?"], a: ["По майорату всё наследство получал старший сын.", "Mayorat bo'yicha butun meros katta o'g'ilga o'tgan."] },
    { q: ["Чем закончился первый поход?", "Birinchi yurish qanday tugagan?"], a: ["Взятием Иерусалима (1099) и созданием государств крестоносцев.", "Quddusning olinishi (1099) va salibchilar davlatlarining tuzilishi bilan."] },
    { q: ["Кто отвоевал Иерусалим в 1187 году?", "1187-yilda Quddusni kim qaytarib olgan?"], a: ["Салах ад-Дин.", "Salohiddin."] },
    { q: ["Что разграбили участники Четвёртого похода?", "To'rtinchi yurish ishtirokchilari nimani talagan?"], a: ["Константинополь (1204).", "Konstantinopolni (1204)."] }
  ],
  quiz: [
    { q: ["Годы первого крестового похода?", "Birinchi salib yurishi yillari?"], o: ["1095–1096", "1096–1099", "1147–1149", "1202–1204"], a: 1 },
    { q: ["Главное государство крестоносцев?", "Salibchilarning asosiy davlati?"], o: [["Антиохийское княжество", "Antioxiya knyazligi"], ["Иерусалимское королевство", "Quddus qirolligi"], ["Эдесское графство", "Edessa grafligi"], ["Папская область", "Papa viloyati"]], a: 1 },
    { q: ["Основатель Айюбидов?", "Ayyubiylar asoschisi?"], o: [["Кутуз", "Qutuz"], ["Салах ад-Дин", "Salohiddin"], ["Алп-Арслан", "Alp Arslon"], ["Бейбарс", "Baybars"]], a: 1 },
    { q: ["Какой город разграбили в 1204 году?", "1204-yilda qaysi shahar talangan?"], o: [["Иерусалим", "Quddus"], ["Рим", "Rim"], ["Константинополь", "Konstantinopol"], ["Каир", "Qohira"]], a: 2 },
    { q: ["Что такое майорат?", "Mayorat nima?"], o: [["Налог", "Soliq"], ["Наследство старшему сыну", "Merosning katta o'g'ilga o'tishi"], ["Рыцарский орден", "Ritsarlar ordeni"], ["Вид оружия", "Qurol turi"]], a: 1 }
  ],
  cards: [
    { f: ["Крестоносцы", "Salibchilar"], b: ["Участники походов с крестами на одежде", "Kiyimida xoch bo'lgan yurish ishtirokchilari"] },
    { f: ["Урбан II", "Urban II"], b: ["Папа, призвавший к походу в 1095 г.", "1095-yilda yurishga chaqirgan papa"] },
    { f: ["Салах ад-Дин", "Salohiddin"], b: ["Вернул Иерусалим в 1187 г.", "1187-yilda Quddusni qaytargan"] },
    { f: ["Майорат", "Mayorat"], b: ["Всё наследство — старшему сыну", "Butun meros — katta o'g'ilga"] },
    { f: ["Акра", "Akka"], b: ["Последняя крепость крестоносцев (1291)", "Salibchilarning so'nggi qal'asi (1291)"] }
  ],
  order: [["Собор в Клермоне", "Klermon yig'ini"], ["Взятие Иерусалима", "Quddusning olinishi"], ["Салах ад-Дин возвращает Иерусалим", "Salohiddin Quddusni qaytaradi"], ["Разграбление Константинополя", "Konstantinopolning talanishi"], ["Падение Акры", "Akkaning qulashi"]],
  homework: ["Написать: какие последствия имели крестовые походы для Европы и для Востока (по 3 пункта).", "Salib yurishlari Yevropa va Sharq uchun qanday oqibatlarga olib kelganini yozing (3 tadan)."]
},
{
  id: 18, num: "19",
  title: ["Самобытность средневековых городов Европы", "O'rta asr Yevropa shaharlarining o'ziga xosligi"],
  sub: ["Ремесленники, цехи и купцы", "Hunarmandlar, sexlar va savdogarlar"],
  slides: [
    { type: "points", title: ["Почему появились города", "Shaharlar nega paydo bo'ldi"], items: [
      { h: ["Подъём X–XI вв.", "X–XI asrlar yuksalishi"], t: ["Лучшие орудия, ярмо для лошади — больше урожая и излишков.", "Yaxshiroq asboblar, ot uchun bo'yinturuq — ko'proq hosil va ortiqcha mahsulot."] },
      { h: ["Отделение ремесла", "Hunarmandchilikning ajralishi"], t: ["Ремесленники уходили из деревень от власти феодалов туда, где можно свободно работать и торговать.", "Hunarmandlar feodallar hokimiyatidan qochib, erkin ishlash va savdo qilish mumkin bo'lgan joylarga ketishgan."] },
      { h: ["Где строили", "Qayerda qurishgan"], t: ["На перекрёстках дорог, у рек и морей, возле замков и монастырей.", "Yo'llar chorrahasida, daryo va dengiz bo'yida, qal'a va monastirlar yonida."] }
    ]},
    { type: "map", title: ["Города Европы", "Yevropa shaharlari"], view: [-8, 36, 30, 58], steps: [
      { year: ["IX–X вв.", "IX–X asrlar"], text: ["Раньше всех: Италия (Венеция, Генуя, Флоренция) и юг Франции (Марсель) — у морских путей.", "Hammadan oldin: Italiya (Venetsiya, Genuya, Florensiya) va Fransiya janubi (Marsel) — dengiz yo'llari bo'yida."], marks: [{ c: "venetsiya", t: "" }, { c: "genuya", t: "" }, { c: "florensiya", t: "" }, { c: "marsel", t: "" }] },
      { year: ["X–XI вв.", "X–XI asrlar"], text: ["Позже — Северная Франция, Нидерланды, Англия, Германия.", "Keyinroq — Shimoliy Fransiya, Niderlandiya, Angliya, Germaniya."], marks: [{ c: "parij", t: "" }, { c: "brugge", t: "" }, { c: "london", t: "" }, { c: "lyubek", t: "" }] },
      { year: ["Торговля", "Savdo"], text: ["Южный путь — через Средиземное море на Восток; северный — по Балтике и Северному морю (Ганза).", "Janubiy yo'l — O'rta yer dengizi orqali Sharqqa; shimoliy — Boltiq va Shimoliy dengiz bo'ylab (Ganza)."], routes: [["venetsiya", "konstantinopol"], ["london", "brugge", "lyubek", "novgorod"], { p: ["genuya", "marsel"], dashed: true }] }
    ]},
    { type: "pyramid", title: ["Ремесленный цех", "Hunarmandlar sexi"], items: [
      { h: ["Мастер", "Usta"], t: ["Хозяин мастерской, член цеха", "Ustaxona egasi, sex a'zosi"] },
      { h: ["Подмастерье", "Shogird-yordamchi"], t: ["Наёмный работник, учится, чтобы стать мастером", "Yollanma ishchi, usta bo'lish uchun o'rganadi"] },
      { h: ["Ученик", "Shogird"], t: ["Живёт у мастера и учится ремеслу годами", "Usta uyida yashab, yillab hunar o'rganadi"] }
    ]},
    { type: "points", title: ["Городская жизнь", "Shahar hayoti"], items: [
      { h: ["Цехи", "Sexlar"], t: ["Объединения ремесленников одной профессии: следили за качеством и ценами.", "Bir kasbdagi hunarmandlar birlashmasi: sifat va narxni nazorat qilgan."] },
      { h: ["Гильдии", "Gildiyalar"], t: ["Объединения купцов.", "Savdogarlar birlashmalari."] },
      { h: ["Свобода", "Erkinlik"], t: ["Города добивались самоуправления; «городской воздух делает свободным».", "Shaharlar o'zini o'zi boshqarishga erishgan; «shahar havosi ozod qiladi»."] }
    ]}
  ],
  recap: [
    { h: ["X–XI вв.", "X–XI asrlar"], t: ["Подъём ремесла и рост городов.", "Hunarmandchilik yuksalishi va shaharlar o'sishi."] },
    { h: ["Италия", "Italiya"], t: ["Первые города: Венеция, Генуя, Флоренция.", "Ilk shaharlar: Venetsiya, Genuya, Florensiya."] },
    { h: ["Цех", "Sex"], t: ["Мастер, подмастерье, ученик.", "Usta, yordamchi, shogird."] },
    { h: ["Гильдия", "Gildiya"], t: ["Союз купцов.", "Savdogarlar uyushmasi."] }
  ],
  qa: [
    { q: ["Почему ремесленники уходили из деревень?", "Nega hunarmandlar qishloqlardan ketgan?"], a: ["В деревне они зависели от феодалов, а в городе могли свободно работать и торговать.", "Qishloqda ular feodallarga qaram edi, shaharda esa erkin ishlab, savdo qila olardi."] },
    { q: ["Где раньше всего возникли города?", "Shaharlar eng avval qayerda paydo bo'lgan?"], a: ["В Италии и на юге Франции.", "Italiya va Fransiya janubida."] },
    { q: ["Что такое цех?", "Sex nima?"], a: ["Объединение ремесленников одной профессии.", "Bir kasbdagi hunarmandlar birlashmasi."] },
    { q: ["Чем гильдия отличается от цеха?", "Gildiya sexdan nimasi bilan farq qiladi?"], a: ["Гильдия объединяла купцов, цех — ремесленников.", "Gildiya savdogarlarni, sex — hunarmandlarni birlashtirgan."] },
    { q: ["Какое изобретение помогло повысить урожай?", "Qaysi ixtiro hosilni oshirishga yordam bergan?"], a: ["Ярмо для запряжки лошади в плуг.", "Otni omochga qo'shish uchun bo'yinturuq."] }
  ],
  quiz: [
    { q: ["Кто стоял во главе мастерской?", "Ustaxona boshida kim turgan?"], o: [["Ученик", "Shogird"], ["Подмастерье", "Yordamchi"], ["Мастер", "Usta"], ["Феодал", "Feodal"]], a: 2 },
    { q: ["Какой город — один из первых в Европе?", "Qaysi shahar Yevropadagi ilk shaharlardan?"], o: [["Любек", "Lyubek"], ["Венеция", "Venetsiya"], ["Лондон", "London"], ["Брюгге", "Brugge"]], a: 1 },
    { q: ["Союз северных торговых городов?", "Shimoliy savdo shaharlari ittifoqi?"], o: [["Ганза", "Ganza"], ["Цех", "Sex"], ["Коммуна", "Kommuna"], ["Орден", "Orden"]], a: 0 },
    { q: ["Где НЕ строили города?", "Shaharlar qayerda QURILMAGAN?"], o: [["У рек", "Daryo bo'yida"], ["На перекрёстках дорог", "Yo'l chorrahasida"], ["У замков", "Qal'alar yonida"], ["В глухих болотах", "Chekka botqoqlarda"]], a: 3 }
  ],
  cards: [
    { f: ["Цех", "Sex"], b: ["Союз ремесленников одной профессии", "Bir kasb hunarmandlari ittifoqi"] },
    { f: ["Гильдия", "Gildiya"], b: ["Союз купцов", "Savdogarlar ittifoqi"] },
    { f: ["Подмастерье", "Yordamchi usta"], b: ["Наёмный работник мастера", "Ustaning yollanma ishchisi"] },
    { f: ["Ганза", "Ganza"], b: ["Союз торговых городов Севера", "Shimol savdo shaharlari ittifoqi"] },
    { f: ["Ярмо", "Bo'yinturuq"], b: ["Упряжь, ускорившая пахоту", "Haydashni tezlashtirgan jabduq"] }
  ],
  order: [["Ученик", "Shogird"], ["Подмастерье", "Yordamchi usta"], ["Мастер", "Usta"]],
  orderTitle: ["Путь ремесленника: от начала к вершине", "Hunarmand yo'li: boshidan cho'qqisigacha"],
  homework: ["Представить себя учеником средневекового мастера: написать «дневник» одного дня.", "O'zingizni o'rta asr ustasining shogirdi deb tasavvur qiling: bir kunlik «kundalik» yozing."]
},
{
  id: 19, num: "20",
  title: ["Города средневековой Азии", "O'rta asr Osiyo shaharlari"],
  sub: ["Чанъань, Киото, Дели, Бухара, Багдад", "Chan'an, Kioto, Dehli, Buxoro, Bag'dod"],
  slides: [
    { type: "map", title: ["Крупнейшие города Азии", "Osiyoning eng yirik shaharlari"], view: [40, 18, 142, 50], steps: [
      { year: ["Китай", "Xitoy"], text: ["Чанъань, Лоян, Ханчжоу: подчинены императору, водопровод из керамических труб, пожарные службы.", "Chan'an, Loyan, Xanchjou: imperatorga bo'ysungan, sopol quvurli suv ta'minoti, o't o'chirish xizmatlari."], marks: [{ c: "chanan", t: "" }, { c: "loyan", t: "" }, { c: "xanchjou", t: "" }] },
      { year: ["Япония", "Yaponiya"], text: ["Города росли у храмов, крепостей и почтовых станций: Камакура, Киото.", "Shaharlar ibodatxonalar, qal'alar va pochta bekatlari yonida o'sgan: Kamakura, Kioto."], marks: [{ c: "kioto", t: "" }, { c: "kamakura", t: "" }] },
      { year: ["Индия", "Hindiston"], text: ["Дели — столица и торговый центр, часто страдал от войн.", "Dehli — poytaxt va savdo markazi, urushlardan ko'p jabr ko'rgan."], marks: [{ c: "dehli", t: "" }] },
      { year: ["Средняя Азия и Ближний Восток", "O'rta Osiyo va Yaqin Sharq"], text: ["Бухара и Самарканд — центры торговли и знаний; Багдад — школы, библиотеки, мастерские.", "Buxoro va Samarqand — savdo va ilm markazlari; Bag'dod — maktablar, kutubxonalar, ustaxonalar."], marks: [{ c: "buxoro", t: "" }, { c: "samarqand", t: "" }, { c: "bagdod", t: "" }] }
    ]},
    { type: "points", title: ["Чем отличались от европейских", "Yevropanikidan farqi"], items: [
      { h: ["Население", "Aholi"], t: ["Гораздо многолюднее, особенно в Китае.", "Ancha ko'p aholili, ayniqsa Xitoyda."] },
      { h: ["Власть", "Hokimiyat"], t: ["Города подчинялись правителю; самоуправления, как в Европе, не было.", "Shaharlar hukmdorga bo'ysungan; Yevropadagidek o'zini o'zi boshqarish bo'lmagan."] },
      { h: ["Культура", "Madaniyat"], t: ["Здесь жили учёные, поэты, художники, музыканты.", "Bu yerda olimlar, shoirlar, rassomlar, sozandalar yashagan."] }
    ]},
    { type: "pyramid", title: ["План города Средней Азии", "O'rta Osiyo shahri rejasi"], items: [
      { h: ["Арк", "Ark"], t: ["Крепость правителя", "Hukmdor qal'asi"] },
      { h: ["Шахристан", "Shahriston"], t: ["Основное население", "Asosiy aholi"] },
      { h: ["Рабад", "Rabod"], t: ["Кварталы ремесленников (гузары)", "Hunarmand mahallalari (guzarlar)"] }
    ]}
  ],
  recap: [
    { h: ["Китай", "Xitoy"], t: ["Водопровод и пожарные службы в городах.", "Shaharlarda suv quvuri va o't o'chirish xizmati."] },
    { h: ["Киото", "Kioto"], t: ["Императорская столица Японии.", "Yaponiyaning imperator poytaxti."] },
    { h: ["Арк — шахристан — рабад", "Ark — shahriston — rabod"], t: ["Три части города Средней Азии.", "O'rta Osiyo shahrining uch qismi."] },
    { h: ["Багдад", "Bag'dod"], t: ["Торговля, школы, библиотеки.", "Savdo, maktablar, kutubxonalar."] }
  ],
  qa: [
    { q: ["Какими были города Китая?", "Xitoy shaharlari qanday bo'lgan?"], a: ["Многолюдными, с водопроводом из керамических труб и пожарными службами.", "Ko'p aholili, sopol quvurli suv ta'minoti va o't o'chirish xizmatlari bilan."] },
    { q: ["Где возникали города Японии?", "Yaponiya shaharlari qayerda paydo bo'lgan?"], a: ["У храмов, крепостей, дорог и почтовых станций.", "Ibodatxonalar, qal'alar, yo'llar va pochta bekatlari yonida."] },
    { q: ["Из каких частей состоял город Средней Азии?", "O'rta Osiyo shahri qanday qismlardan iborat?"], a: ["Арк, шахристан, рабад.", "Ark, shahriston, rabod."] },
    { q: ["Чем азиатские города отличались от европейских?", "Osiyo shaharlari Yevropanikidan nimasi bilan farq qilgan?"], a: ["Были многолюднее и подчинялись правителю, без самоуправления.", "Ko'p aholili bo'lib, o'zini o'zi boshqarmay, hukmdorga bo'ysungan."] }
  ],
  quiz: [
    { q: ["Как назывались кварталы ремесленников в рабаде?", "Rabodda hunarmand mahallalari qanday atalgan?"], o: [["Гузары", "Guzarlar"], ["Цехи", "Sexlar"], ["Гильдии", "Gildiyalar"], ["Коммуны", "Kommunalar"]], a: 0 },
    { q: ["Какой город — столица Японии?", "Qaysi shahar Yaponiya poytaxti bo'lgan?"], o: [["Осака", "Osaka"], ["Киото", "Kioto"], ["Пекин", "Pekin"], ["Дели", "Dehli"]], a: 1 },
    { q: ["Из чего делали водопровод в Китае?", "Xitoyda suv quvurlari nimadan qilingan?"], o: [["Из свинца", "Qo'rg'oshindan"], ["Из керамики", "Sopoldan"], ["Из бамбука", "Bambukdan"], ["Из камня", "Toshdan"]], a: 1 },
    { q: ["Где была крепость правителя?", "Hukmdor qal'asi qayerda bo'lgan?"], o: [["В рабаде", "Rabodda"], ["В шахристане", "Shahristonda"], ["В арке", "Arkda"], ["За стенами", "Devor ortida"]], a: 2 }
  ],
  cards: [
    { f: ["Арк", "Ark"], b: ["Крепость правителя", "Hukmdor qal'asi"] },
    { f: ["Шахристан", "Shahriston"], b: ["Основная часть города", "Shaharning asosiy qismi"] },
    { f: ["Рабад", "Rabod"], b: ["Ремесленные кварталы", "Hunarmand mahallalari"] },
    { f: ["Ханчжоу", "Xanchjou"], b: ["Огромная столица Сун", "Sunning ulkan poytaxti"] },
    { f: ["Багдад", "Bag'dod"], b: ["Город школ, библиотек и мастерских", "Maktab, kutubxona va ustaxonalar shahri"] }
  ],
  match: [[["Чанъань", "Chan'an"], ["Китай", "Xitoy"]], [["Киото", "Kioto"], ["Япония", "Yaponiya"]], [["Дели", "Dehli"], ["Индия", "Hindiston"]], [["Бухара", "Buxoro"], ["Средняя Азия", "O'rta Osiyo"]], [["Багдад", "Bag'dod"], ["Ближний Восток", "Yaqin Sharq"]]],
  homework: ["Сравнить в таблице европейский и азиатский средневековый город (4 признака).", "Yevropa va Osiyo o'rta asr shahrini jadvalda solishtiring (4 belgi)."]
},
{
  id: 20, num: "21",
  title: ["Средневековая культура Европы", "O'rta asr Yevropa madaniyati"],
  sub: ["Каролингское возрождение, Византия, университеты", "Karoling uyg'onishi, Vizantiya, universitetlar"],
  slides: [
    { type: "points", title: ["Каролингское возрождение (VIII–IX вв.)", "Karoling uyg'onishi (VIII–IX asrlar)"], items: [
      { h: ["Зачем", "Nima uchun"], t: ["Огромной империи нужны были грамотные чиновники, судьи, сборщики налогов.", "Ulkan imperiyaga savodli amaldorlar, sudyalar, soliq yig'uvchilar kerak edi."] },
      { h: ["Школы Алкуина", "Alkuin maktablari"], t: ["Карл Великий пригласил учёных; монах Алкуин руководил школами, писали первые учебники.", "Buyuk Karl olimlarni taklif qildi; rohib Alkuin maktablarni boshqardi, ilk darsliklar yozildi."] },
      { h: ["Академия в Ахене", "Axendagi akademiya"], t: ["Дворцовый кружок учёных; историк Эйнгард называл Карла «трудолюбивым муравьём».", "Saroy olimlari to'garagi; tarixchi Eynhard Karlni «mehnatkash chumoli» degan."] }
    ]},
    { type: "points", title: ["Византийская культура", "Vizantiya madaniyati"], items: [
      { h: ["Школы", "Maktablar"], t: ["Высшая школа Магнавра (IX в.), университет с правом и философией (XI в.), медицинская школа.", "Magnavra oliy maktabi (IX asr), huquq va falsafa fakultetli universitet (XI asr), tibbiyot maktabi."] },
      { h: ["Искусство", "San'at"], t: ["Мозаики, фрески, иконы; Святая София (532–537).", "Mozaika, freska, ikonalar; Avliyo Sofiya (532–537)."] },
      { h: ["«Греческий огонь»", "«Yunon olovi»"], t: ["Горючая смесь (VII в.) для морских сражений.", "Dengiz janglari uchun yonuvchi aralashma (VII asr)."] }
    ]},
    { type: "timeline", title: ["Образование в Европе", "Yevropada ta'lim"], events: [
      { y: ["VIII–IX вв.", "VIII–IX asrlar"], t: ["Школы при монастырях и соборах", "Monastir va soborlar qoshidagi maktablar"] },
      { y: ["IX в.", "IX asr"], t: ["Школа Магнавра в Константинополе", "Konstantinopoldagi Magnavra maktabi"] },
      { y: ["XI–XII вв.", "XI–XII asrlar"], t: ["Первые университеты: Болонья, Париж", "Ilk universitetlar: Bolonya, Parij"] },
      { y: ["XIII в.", "XIII asr"], t: ["Оксфорд, Кембридж; готические соборы", "Oksford, Kembrij; gotik soborlar"] }
    ]},
    { type: "points", title: ["Архитектура", "Me'morchilik"], items: [
      { h: ["Романский стиль", "Roman uslubi"], t: ["Толстые стены, узкие окна, похожи на крепости.", "Qalin devorlar, tor derazalar, qal'aga o'xshash."] },
      { h: ["Готика", "Gotika"], t: ["Высокие стрельчатые своды, витражи, устремлённость ввысь.", "Baland o'qsimon gumbazlar, vitrajlar, yuqoriga intilish."] }
    ]}
  ],
  recap: [
    { h: ["Алкуин", "Alkuin"], t: ["Руководил школами Карла Великого.", "Buyuk Karl maktablarini boshqargan."] },
    { h: ["Магнавра", "Magnavra"], t: ["Высшая школа Константинополя (IX в.).", "Konstantinopol oliy maktabi (IX asr)."] },
    { h: ["Университеты", "Universitetlar"], t: ["Болонья, Париж, Оксфорд.", "Bolonya, Parij, Oksford."] },
    { h: ["Готика", "Gotika"], t: ["Высокие соборы с витражами.", "Vitrajli baland soborlar."] }
  ],
  qa: [
    { q: ["Почему Карл Великий заботился об образовании?", "Buyuk Karl nega ta'limga g'amxo'rlik qilgan?"], a: ["Империи нужны были грамотные чиновники и судьи.", "Imperiyaga savodli amaldor va sudyalar kerak edi."] },
    { q: ["Кто руководил школами Карла?", "Karl maktablarini kim boshqargan?"], a: ["Монах Алкуин.", "Rohib Alkuin."] },
    { q: ["Как Эйнгард называл Карла?", "Eynhard Karlni qanday atagan?"], a: ["«Трудолюбивым муравьём».", "«Mehnatkash chumoli»."] },
    { q: ["Что такое «греческий огонь»?", "«Yunon olovi» nima?"], a: ["Горючая смесь для морских боёв (VII в.).", "Dengiz janglari uchun yonuvchi aralashma (VII asr)."] },
    { q: ["Чем готика отличается от романского стиля?", "Gotika roman uslubidan nimasi bilan farq qiladi?"], a: ["Высокие своды и витражи вместо толстых стен и узких окон.", "Qalin devor va tor derazalar o'rniga baland gumbaz va vitrajlar."] }
  ],
  quiz: [
    { q: ["Где была дворцовая академия Карла?", "Karlning saroy akademiyasi qayerda edi?"], o: [["Париж", "Parij"], ["Рим", "Rim"], ["Ахен", "Axen"], ["Равенна", "Ravenna"]], a: 2 },
    { q: ["Высшая школа Константинополя IX в.?", "IX asr Konstantinopol oliy maktabi?"], o: [["Сорбонна", "Sorbonna"], ["Магнавра", "Magnavra"], ["Низамия", "Nizomiya"], ["Болонья", "Bolonya"]], a: 1 },
    { q: ["Узкие окна и толстые стены — это…", "Tor deraza va qalin devorlar — bu…"], o: [["Готика", "Gotika"], ["Романский стиль", "Roman uslubi"], ["Барокко", "Barokko"], ["Модерн", "Modern"]], a: 1 },
    { q: ["Годы строительства Святой Софии?", "Avliyo Sofiya qurilgan yillar?"], o: ["476–480", "532–537", "800–814", "1054–1060"], a: 1 }
  ],
  cards: [
    { f: ["Алкуин", "Alkuin"], b: ["Учёный монах, глава школ Карла", "Olim rohib, Karl maktablari boshlig'i"] },
    { f: ["Эйнгард", "Eynhard"], b: ["Историк, биограф Карла Великого", "Tarixchi, Buyuk Karl tarjimai holi muallifi"] },
    { f: ["Магнавра", "Magnavra"], b: ["Высшая школа Византии", "Vizantiya oliy maktabi"] },
    { f: ["Готика", "Gotika"], b: ["Стиль высоких соборов с витражами", "Vitrajli baland soborlar uslubi"] },
    { f: ["Университет", "Universitet"], b: ["Объединение преподавателей и студентов", "O'qituvchi va talabalar uyushmasi"] }
  ],
  homework: ["Нарисовать романский храм и готический собор и подписать 3 различия.", "Roman ibodatxonasi va gotik soborni chizib, 3 ta farqini yozing."]
},
{
  id: 21, num: "22",
  title: ["Культура государств Арабского халифата", "Arab xalifaligi davlatlari madaniyati"],
  sub: ["Наука, переводы и путешествия", "Fan, tarjimalar va sayohatlar"],
  slides: [
    { type: "points", title: ["Основы арабской науки", "Arab ilmining asoslari"], items: [
      { h: ["Язык науки", "Fan tili"], t: ["Арабский стал языком науки, документов и молитв.", "Arab tili fan, hujjatlar va ibodat tiliga aylandi."] },
      { h: ["Переводы", "Tarjimalar"], t: ["Переводили Аристотеля, Гиппократа, Евклида; объединили знания многих народов.", "Arastu, Gippokrat, Evklidni tarjima qilib, ko'p xalqlar bilimini birlashtirishdi."] },
      { h: ["Мир получил", "Dunyo oldi"], t: ["Бумагу, цифры, компас, сахар, цитрусовые.", "Qog'oz, raqamlar, kompas, shakar, sitrus mevalar."] }
    ]},
    { type: "points", title: ["Наши земляки в науке халифата", "Xalifalik ilmidagi yurtdoshlarimiz"], items: [
      { h: ["Аль-Хорезми (783–850)", "Al-Xorazmiy (783–850)"], t: ["Основатель алгебры; распространил «арабские» (индийские) цифры.", "Algebra asoschisi; «arab» (hind) raqamlarini tarqatgan."] },
      { h: ["Аль-Фергани (797–865)", "Al-Farg'oniy (797–865)"], t: ["Обсерватории в Багдаде и Дамаске, звёздные таблицы.", "Bag'dod va Damashqdagi rasadxonalar, yulduz jadvallari."] },
      { h: ["Беруни (973–1048)", "Beruniy (973–1048)"], t: ["Измерил окружность Земли, писал о вращении Земли вокруг Солнца.", "Yer aylanasini o'lchagan, Yerning Quyosh atrofida aylanishi haqida yozgan."] },
      { h: ["Ибн Сина (980–1037)", "Ibn Sino (980–1037)"], t: ["«Канон врачебной науки».", "«Tib qonunlari»."] }
    ]},
    { type: "map", title: ["Путешественники", "Sayyohlar"], view: [-12, 14, 90, 58], steps: [
      { year: ["Ибн Фадлан", "Ibn Fadlon"], text: ["В X веке с посольством из Багдада прошёл через Бухару и Хорезм к Волге.", "X asrda elchilik bilan Bag'doddan Buxoro va Xorazm orqali Volgagacha borgan."], color: "gold", routes: [["bagdod", "ray", "nishopur", "buxoro", "urganch", "saroy"]] },
      { year: ["Ибн Баттута", "Ibn Battuta"], text: ["В XIV веке прошёл от Марокко до Индии и Китая.", "XIV asrda Marokashdan Hindiston va Xitoygacha sayohat qilgan."], color: "turq", routes: [["kordova", "qohira", "makka", "bagdod", "samarqand", "dehli"]] }
    ]},
    { type: "points", title: ["Литература", "Adabiyot"], items: [
      { h: ["Поэзия", "She'riyat"], t: ["Сначала на арабском, позже — на персидском: о добре и зле, любви, богатстве и бедности.", "Avval arab, keyin fors tilida: ezgulik va yovuzlik, sevgi, boylik va kambag'allik haqida."] },
      { h: ["«Тысяча и одна ночь»", "«Ming bir kecha»"], t: ["Знаменитый сборник сказок.", "Mashhur ertaklar to'plami."] }
    ]}
  ],
  recap: [
    { h: ["Арабский язык", "Arab tili"], t: ["Язык науки всего халифата.", "Butun xalifalikning fan tili."] },
    { h: ["Переводы", "Tarjimalar"], t: ["Аристотель, Гиппократ, Евклид.", "Arastu, Gippokrat, Evklid."] },
    { h: ["Учёные", "Olimlar"], t: ["Аль-Хорезми, аль-Фергани, Беруни, Ибн Сина.", "Al-Xorazmiy, al-Farg'oniy, Beruniy, Ibn Sino."] },
    { h: ["Путешественники", "Sayyohlar"], t: ["Ибн Фадлан, Ибн Баттута, аль-Масуди.", "Ibn Fadlon, Ibn Battuta, al-Mas'udiy."] }
  ],
  qa: [
    { q: ["Чьи труды переводили арабские учёные?", "Arab olimlari kimlarning asarlarini tarjima qilgan?"], a: ["Аристотеля, Гиппократа, Евклида.", "Arastu, Gippokrat, Evklidning."] },
    { q: ["Кто основал алгебру?", "Algebraga kim asos solgan?"], a: ["Мухаммад аль-Хорезми.", "Muhammad al-Xorazmiy."] },
    { q: ["Что открыл Беруни?", "Beruniy nimani kashf qilgan?"], a: ["Измерил окружность Земли, писал о вращении Земли вокруг Солнца.", "Yer aylanasini o'lchagan, Yerning Quyosh atrofida aylanishi haqida yozgan."] },
    { q: ["Что пришло в Европу через арабов?", "Arablar orqali Yevropaga nimalar kelgan?"], a: ["Бумага, цифры, компас, сахар, цитрусовые.", "Qog'oz, raqamlar, kompas, shakar, sitrus mevalar."] },
    { q: ["Назовите арабских путешественников.", "Arab sayyohlarini ayting."], a: ["Ибн Фадлан, Ибн Баттута, аль-Масуди.", "Ibn Fadlon, Ibn Battuta, al-Mas'udiy."] }
  ],
  quiz: [
    { q: ["Кто написал «Канон врачебной науки»?", "«Tib qonunlari»ni kim yozgan?"], o: [["Беруни", "Beruniy"], ["Ибн Сина", "Ibn Sino"], ["Аль-Фараби", "Al-Forobiy"], ["Аль-Хорезми", "Al-Xorazmiy"]], a: 1 },
    { q: ["«Арабские» цифры пришли из…", "«Arab» raqamlari … dan kelgan"], o: [["Греции", "Gretsiya"], ["Индии", "Hindiston"], ["Китая", "Xitoy"], ["Египта", "Misr"]], a: 1 },
    { q: ["Кто дошёл от Марокко до Китая?", "Kim Marokashdan Xitoygacha borgan?"], o: [["Ибн Фадлан", "Ibn Fadlon"], ["Ибн Баттута", "Ibn Battuta"], ["Аль-Масуди", "Al-Mas'udiy"], ["Наршахи", "Narshaxiy"]], a: 1 },
    { q: ["Знаменитый сборник арабских сказок?", "Mashhur arab ertaklari to'plami?"], o: [["Шахнаме", "Shohnoma"], ["Тысяча и одна ночь", "Ming bir kecha"], ["Калила и Димна", "Kalila va Dimna"], ["Сиясат-наме", "Siyosatnoma"]], a: 1 }
  ],
  cards: [
    { f: ["Аль-Хорезми", "Al-Xorazmiy"], b: ["Алгебра и цифры", "Algebra va raqamlar"] },
    { f: ["Ибн Сина", "Ibn Sino"], b: ["«Канон врачебной науки»", "«Tib qonunlari»"] },
    { f: ["Ибн Баттута", "Ibn Battuta"], b: ["Путешественник от Марокко до Китая", "Marokashdan Xitoygacha sayyoh"] },
    { f: ["Ибн Фадлан", "Ibn Fadlon"], b: ["Посол из Багдада на Волгу (X в.)", "Bag'doddan Volgaga elchi (X asr)"] }
  ],
  match: [[["Аль-Хорезми", "Al-Xorazmiy"], ["Алгебра", "Algebra"]], [["Аль-Фергани", "Al-Farg'oniy"], ["Астрономия", "Astronomiya"]], [["Беруни", "Beruniy"], ["Окружность Земли", "Yer aylanasi"]], [["Ибн Сина", "Ibn Sino"], ["Медицина", "Tibbiyot"]]],
  homework: ["Составить список 5 вещей вокруг нас, которые пришли в мир через арабскую цивилизацию.", "Atrofimizdagi arab sivilizatsiyasi orqali dunyoga kelgan 5 ta narsa ro'yxatini tuzing."]
},
{
  id: 22, num: "23",
  title: ["Культура народов Китая, Кореи, Японии и Индии", "Xitoy, Koreya, Yaponiya va Hindiston xalqlari madaniyati"],
  sub: ["Традиции, вера и изобретения Востока", "Sharqning an'analari, e'tiqodi va ixtirolari"],
  slides: [
    { type: "points", title: ["Китай", "Xitoy"], items: [
      { h: ["Быт", "Turmush"], t: ["Жили на циновках; чай известен с III–IV вв.; праздники — Новый год, Фестиваль фонарей.", "Bo'yralarda yashashgan; choy III–IV asrlardan ma'lum; bayramlar — Yangi yil, Fonarlar bayrami."] },
      { h: ["Изобретения", "Ixtirolar"], t: ["Порох, компас, сейсмограф; первая печатная книга (IX в.), огромные энциклопедии.", "Porox, kompas, seysmograf; ilk bosma kitob (IX asr), ulkan qomuslar."] },
      { h: ["Образование чиновника", "Amaldor ta'limi"], t: ["Чтение, письмо, счёт, музыка, стрельба из лука, ушу.", "O'qish, yozish, hisob, musiqa, kamondan otish, ushu."] }
    ]},
    { type: "points", title: ["Корея и Япония", "Koreya va Yaponiya"], items: [
      { h: ["Корея", "Koreya"], t: ["Конфуцианство и буддизм; горные монастыри; календарь для предсказания затмений.", "Konfutsiylik va buddizm; tog' monastirlari; tutilishlarni bashorat qiluvchi taqvim."] },
      { h: ["Япония", "Yaponiya"], t: ["Иероглифы и слоговая азбука, поэзия, икебана, сады камней, Золотой павильон.", "Ierogliflar va bo'g'in alifbosi, she'riyat, ikebana, tosh bog'lar, Oltin ayvon."] }
    ]},
    { type: "points", title: ["Индия", "Hindiston"], items: [
      { h: ["Наука", "Fan"], t: ["Десятичные цифры и ноль, астрономия, медицина.", "O'nlik raqamlar va nol, astronomiya, tibbiyot."] },
      { h: ["Искусство", "San'at"], t: ["Храмы, украшенные скульптурой; эпосы «Махабхарата» и «Рамаяна».", "Haykallar bilan bezatilgan ibodatxonalar; «Mahabharata» va «Ramayana» dostonlari."] },
      { h: ["Игры", "O'yinlar"], t: ["Шахматы (чатуранга) родом из Индии.", "Shaxmat (chaturanga) Hindistondan kelib chiqqan."] }
    ]},
    { type: "map", title: ["Обмен культурами", "Madaniyatlar almashinuvi"], view: [60, 15, 142, 48], steps: [
      { year: ["Буддизм", "Buddizm"], text: ["Буддизм шёл из Индии в Китай, Корею и Японию.", "Buddizm Hindistondan Xitoy, Koreya va Yaponiyaga tarqalgan."], color: "gold", routes: [["pataliputra", "qoshgar", "chanan", "kyongju", "nara"]] },
      { year: ["Цифры", "Raqamlar"], text: ["Индийские цифры через Багдад попали в Европу.", "Hind raqamlari Bag'dod orqali Yevropaga yetgan."], view: [-10, 15, 95, 55], color: "turq", routes: [["pataliputra", "dehli", "bagdod", "kordova"]] }
    ]}
  ],
  recap: [
    { h: ["Китай", "Xitoy"], t: ["Порох, компас, сейсмограф, книгопечатание.", "Porox, kompas, seysmograf, kitob bosish."] },
    { h: ["Корея", "Koreya"], t: ["Конфуцианство, буддизм, календарь затмений.", "Konfutsiylik, buddizm, tutilishlar taqvimi."] },
    { h: ["Япония", "Yaponiya"], t: ["Икебана, сады, Золотой павильон.", "Ikebana, bog'lar, Oltin ayvon."] },
    { h: ["Индия", "Hindiston"], t: ["Ноль и цифры, шахматы, «Рамаяна».", "Nol va raqamlar, shaxmat, «Ramayana»."] }
  ],
  qa: [
    { q: ["Какие изобретения Китая вы знаете?", "Xitoyning qaysi ixtirolarini bilasiz?"], a: ["Порох, компас, сейсмограф, книгопечатание.", "Porox, kompas, seysmograf, kitob bosish."] },
    { q: ["Чему учили будущих чиновников в Китае?", "Xitoyda bo'lajak amaldorlarga nima o'rgatilgan?"], a: ["Чтению, письму, счёту, музыке, стрельбе из лука, ушу.", "O'qish, yozish, hisob, musiqa, kamondan otish, ushu."] },
    { q: ["Что такое икебана?", "Ikebana nima?"], a: ["Японское искусство составления букетов.", "Yaponlarning guldasta tuzish san'ati."] },
    { q: ["Какая игра родом из Индии?", "Qaysi o'yin Hindistondan kelib chiqqan?"], a: ["Шахматы (чатуранга).", "Shaxmat (chaturanga)."] },
    { q: ["Как индийские цифры попали в Европу?", "Hind raqamlari Yevropaga qanday yetgan?"], a: ["Через арабских учёных, в том числе аль-Хорезми.", "Arab olimlari, jumladan al-Xorazmiy orqali."] }
  ],
  quiz: [
    { q: ["Какое изобретение НЕ китайское?", "Qaysi ixtiro Xitoyniki EMAS?"], o: [["Порох", "Porox"], ["Компас", "Kompas"], ["Сейсмограф", "Seysmograf"], ["Телескоп", "Teleskop"]], a: 3 },
    { q: ["Индийский эпос?", "Hind dostoni?"], o: [["Шахнаме", "Shohnoma"], ["Рамаяна", "Ramayana"], ["Илиада", "Iliada"], ["Кутадгу билиг", "Qutadg'u bilig"]], a: 1 },
    { q: ["Откуда буддизм пришёл в Японию?", "Buddizm Yaponiyaga qayerdan kelgan?"], o: [["Из Аравии", "Arabistondan"], ["Через Китай и Корею", "Xitoy va Koreya orqali"], ["Из Европы", "Yevropadan"], ["Из Америки", "Amerikadan"]], a: 1 },
    { q: ["Когда в Китае напечатали первую книгу?", "Xitoyda ilk kitob qachon bosilgan?"], o: [["III в.", "III asr"], ["IX в.", "IX asr"], ["XII в.", "XII asr"], ["XV в.", "XV asr"]], a: 1 }
  ],
  cards: [
    { f: ["Сейсмограф", "Seysmograf"], b: ["Китайский прибор, замечающий землетрясения", "Zilzilani sezadigan Xitoy asbobi"] },
    { f: ["Икебана", "Ikebana"], b: ["Искусство букетов в Японии", "Yaponiyada guldasta san'ati"] },
    { f: ["Чатуранга", "Chaturanga"], b: ["Индийский предок шахмат", "Shaxmatning hind ajdodi"] },
    { f: ["Рамаяна", "Ramayana"], b: ["Индийская эпическая поэма", "Hind epik dostoni"] },
    { f: ["Ушу", "Ushu"], b: ["Китайское боевое искусство", "Xitoy jang san'ati"] }
  ],
  match: [[["Порох", "Porox"], ["Китай", "Xitoy"]], [["Икебана", "Ikebana"], ["Япония", "Yaponiya"]], [["Шахматы", "Shaxmat"], ["Индия", "Hindiston"]], [["Календарь затмений", "Tutilishlar taqvimi"], ["Корея", "Koreya"]]],
  homework: ["Подготовить мини-выставку «Подарки Востока миру»: 5 предметов с подписями.", "«Sharqning dunyoga sovg'alari» mini-ko'rgazmasini tayyorlang: izohli 5 ta buyum."]
}
);
