// 8-sinf. O'zbekiston tarixi — IV bo'lim: Temuriylar davri va madaniyat
COURSES["8-uzb"].topics.push(
{
  id: 18, num: "18",
  title: ["Мавераннахр и Хорасан в период правления Темуридов", "Temuriylar hukmronligi davrida Movarounnahr va Xuroson"],
  sub: ["Борьба за трон и правление Шахруха", "Taxt uchun kurash va Shohrux hukmronligi"],
  slides: [
    { type: "timeline", title: ["После смерти Темура", "Temur vafotidan keyin"], events: [
      { y: "18.03.1405", t: ["Халил Султан (сын Мироншаха) самовольно занял Самарканд, хотя наследником был назначен Пирмухаммад", "Xalil Sulton (Mironshoh o'g'li) Samarqandni o'zboshimchalik bilan egalladi, garchi valiahd Pirmuhammad edi"] },
      { y: "1405–1406", t: ["Столкновения Халила Султана с Шахрухом и Пирмухаммадом", "Xalil Sultonning Shohrux va Pirmuhammad bilan to'qnashuvlari"] },
      { y: "1407", t: ["Пирмухаммад убит заговорщиками во главе с визирем Пир Али Тозом", "Pirmuhammad vaziri Pir Ali Toz boshchiligidagi fitnachilar tomonidan o'ldirildi"] },
      { y: "1408", t: ["Мироншах погиб в бою с Кара Юсуфом; Азербайджан и Ирак потеряны", "Mironshoh Qora Yusuf bilan jangda halok bo'ldi; Ozarbayjon va Iroq qo'ldan ketdi"] },
      { y: "1409", t: ["Эмир Худайдод разбил и пленил Халила Султана; Шахрух взял Самарканд и поставил 15-летнего Улугбека", "Amir Xudoydod Xalil Sultonni yengib asir oldi; Shohrux Samarqandni olib, 15 yoshli Ulug'bekni qo'ydi"] }
    ]},
    { type: "map", title: ["Две столицы", "Ikki poytaxt"], steps: [
      { view: [52, 30, 76, 44], year: "1409–1447", text: ["Юг Амударьи — Шахрух, столица Герат; север — Мавераннахр и Туркестан, правитель Улугбек, столица Самарканд.", "Amudaryo janubi — Shohrux, poytaxt Hirot; shimoli — Movarounnahr va Turkiston, hukmdor Ulug'bek, poytaxt Samarqand."], marks: [{ c: "hirot", t: ["Герат — Шахрух", "Hirot — Shohrux"] }, { c: "samarqand", t: ["Самарканд — Улугбек", "Samarqand — Ulug'bek"] }] },
      { view: [52, 30, 76, 44], year: "1413", text: ["Шахрух вернул Хорезм у Золотой Орды.", "Shohrux Xorazmni Oltin O'rdadan qaytarib oldi."], routes: [["hirot", "marv", "urganch"]] }
    ]},
    { type: "person", name: ["Шахрух Мирза", "Shohrux Mirzo"], years: "1377–1447", role: ["Младший сын Темура, правитель Герата", "Temurning kenja o'g'li, Hirot hukmdori"], look: { hat: "turban", beard: "short", robe: "#2e4a3a", robe2: "#d4af37", hair: "#2a2018", beardColor: "#2a2018" }, facts: [
      ["Сохранил основную часть державы почти 40 лет.", "Saltanatning asosiy qismini qariyb 40 yil saqlab qoldi."],
      ["Жена Гавхаршад-бегим строила мечети и медресе в Герате и Мешхеде.", "Xotini Gavharshodbegim Hirot va Mashhadda masjid-madrasalar qurdirdi."],
      ["Герат стал центром наук и искусств.", "Hirot ilm va san'at markaziga aylandi."]
    ]}
  ],
  recap: [
    { h: ["1409", "1409"], t: ["Шахрух в Самарканде.", "Shohrux Samarqandda."] },
    { h: ["Герат и Самарканд", "Hirot va Samarqand"], t: ["Две столицы.", "Ikki poytaxt."] }
  ],
  qa: [
    { q: ["Почему началась борьба за трон?", "Taxt uchun kurash nega boshlandi?"], a: ["Многие потомки Темура считали себя достойными власти и не признали завещание.", "Temurning ko'p avlodlari o'zini hokimiyatga loyiq deb, vasiyatni tan olmadi."] },
    { q: ["Кто на деле стал главой державы?", "Amalda saltanat boshlig'i kim bo'ldi?"], a: ["Шахрух из Герата.", "Hirotdagi Shohrux."] }
  ],
  quiz: [
    { q: ["Кто самовольно занял Самарканд в 1405 г.?", "1405-yilda Samarqandni o'zboshimchalik bilan kim egalladi?"], o: [["Халил Султан", "Xalil Sulton"], ["Шахрух", "Shohrux"], ["Улугбек", "Ulug'bek"], ["Пирмухаммад", "Pirmuhammad"]], a: 0 },
    { q: ["Столица Шахруха:", "Shohrux poytaxti:"], o: [["Герат", "Hirot"], ["Самарканд", "Samarqand"], ["Бухара", "Buxoro"], ["Мерв", "Marv"]], a: 0 }
  ],
  cards: [
    { f: ["Гавхаршад-бегим", "Gavharshodbegim"], b: ["Жена Шахруха, строительница", "Shohruxning xotini, bunyodkor"] },
    { f: ["Кара-Коюнлу", "Qoraqo'yunlu"], b: ["Туркменская династия, разбившая Мироншаха", "Mironshohni yenggan turkman sulolasi"] }
  ],
  homework: ["Последствия борьбы за трон для страны.", "Taxt uchun kurashning yurt uchun oqibatlari."]
},
{
  id: 19, num: "19",
  title: ["Мирзо Улугбек", "Mirzo Ulug'bek"],
  sub: ["Правитель и учёный (1394–1449)", "Hukmdor va olim (1394–1449)"],
  slides: [
    { type: "person", name: ["Мирзо Улугбек (Мухаммад Тарагай)", "Mirzo Ulug'bek (Muhammad Tarag'ay)"], years: "1394–1449", role: ["Правитель Мавераннахра, астроном", "Movarounnahr hukmdori, astronom"], look: { hat: "turban", beard: "short", robe: "#1f3a5a", robe2: "#d4af37", hair: "#2a2018", beardColor: "#2a2018" }, facts: [
      ["Родился в 1394 г. у Мардина; детство — в походах деда Темура.", "1394-yilda Mardin yonida tug'ilgan; bolaligi bobosi Temur yurishlarida o'tgan."],
      ["В 15 лет — правитель Мавераннахра, с 1412 г. — полновластный.", "15 yoshida Movarounnahr hukmdori, 1412-yildan — to'liq hokim."],
      ["Правил 40 лет; строил медресе в Самарканде, Бухаре, Гиждуване.", "40 yil hukm surgan; Samarqand, Buxoro, G'ijduvonda madrasalar qurgan."],
      ["Убит в 1449 г. по приказу сына Абдуллатифа на пути в хадж.", "1449-yilda o'g'li Abdullatif buyrug'i bilan haj yo'lida o'ldirilgan."]
    ]},
    { type: "map", title: ["Походы Улугбека", "Ulug'bek yurishlari"], steps: [
      { view: [62, 37, 80, 45], year: "1410–1414", text: ["1410 — поражение от Шейха Нур ад-Дина у Кизилравота; 1414 — взяты Фергана и Кашгар.", "1410 — Qizilravotda Shayx Nuriddindan mag'lubiyat; 1414 — Farg'ona va Qoshg'ar olindi."], routes: [["samarqand", "andijon", "qoshgar"]] },
      { view: [62, 37, 80, 45], year: "1425", text: ["Могулистан: каждый воин жёг 5 костров («аргай-от»); победа у Иссык-Куля, добыт нефрит для надгробия Темура.", "Mo'g'uliston: har askar 5 ta gulxan yoqdi («arg'ay-o't»); Issiqko'l yonida g'alaba, Temur qabr toshi uchun nefrit olindi."], battles: [{ c: "issiqkol" }], routes: [["samarqand", "toshkent", "issiqkol"]] },
      { view: [62, 37, 80, 45], year: "1425", text: ["Надпись-«Зафарнаме» на скале в ущелье Илан-Утти у Джизака.", "Jizzax yonidagi Ilono'tti darasida qoyaga bitilgan «Zafarnoma»."], marks: [{ c: "jizzax", t: ["Илан-Утти", "Ilono'tti"] }] },
      { view: [62, 37, 80, 45], year: "1449", text: ["Абдуллатиф взял Термез и Шахрисабз; Улугбек разбит у Дамашка, ворота Самарканда закрыты перед ним.", "Abdullatif Termiz va Shahrisabzni oldi; Ulug'bek Damashq qishlog'i yonida yengildi, Samarqand darvozalari unga yopildi."], battles: [{ c: "samarqand" }] }
    ]},
    { type: "relic", kind: "sekstant", name: ["Обсерватория Улугбека", "Ulug'bek rasadxonasi"], what: ["Холм Кохак, 1428–1429", "Ko'hak tepaligi, 1428–1429"], facts: [
      ["Трёхэтажное круглое здание; главный инструмент — секстант Фахри радиусом около 40 м.", "Uch qavatli dumaloq bino; asosiy asbob — radiusi 40 m ga yaqin Faxriy sekstanti."],
      ["«Зидж-и Гурагани»: каталог 1018 звёзд.", "«Ziji Ko'ragoniy»: 1018 yulduz jadvali."],
      ["Длина года: 365 дн. 6 ч 10 мин 8 с — ошибка меньше минуты.", "Yil uzunligi: 365 kun 6 soat 10 daqiqa 8 soniya — xato bir daqiqadan kam."],
      ["Остатки найдены археологом В. Вяткиным в 1908 г.", "Qoldiqlari 1908-yilda arxeolog V. Vyatkin tomonidan topilgan."]
    ]},
    { type: "relic", kind: "madrasa", name: ["Медресе Улугбека", "Ulug'bek madrasalari"], what: ["Бухара 1417, Самарканд 1417–1420, Гиждуван 1433", "Buxoro 1417, Samarqand 1417–1420, G'ijduvon 1433"], facts: [
      ["Над входом в Бухаре: «Стремление к знаниям — долг каждого мусульманина и мусульманки».", "Buxorodagi kirish ustida: «Ilm olish har bir musulmon va musulmona uchun farzdir»."],
      ["В Самарканде преподавал сам Улугбек; учились около 100 студентов.", "Samarqandda Ulug'bekning o'zi dars bergan; 100 ga yaqin talaba o'qigan."],
      ["1428: реформа «фулуси адлия» — справедливая медная монета.", "1428: «fulusi adliya» islohoti — adolatli mis tanga."]
    ]}
  ],
  recap: [
    { h: ["1018 звёзд", "1018 yulduz"], t: ["«Зидж-и Гурагани».", "«Ziji Ko'ragoniy»."] },
    { h: ["1449", "1449"], t: ["Гибель Улугбека.", "Ulug'bekning halok bo'lishi."] }
  ],
  qa: [
    { q: ["Почему богатые помогли Абдуллатифу?", "Boylar nega Abdullatifga yordam berdi?"], a: ["Улугбек восстановил налог тамга; Абдуллатиф обещал его отменить.", "Ulug'bek tamg'a solig'ini tikladi; Abdullatif uni bekor qilishni va'da berdi."] },
    { q: ["Что такое «аргай-от»?", "«Arg'ay-o't» nima?"], a: ["Хитрость: много костров, чтобы войско казалось больше.", "Hiyla: qo'shin ko'p ko'rinishi uchun ko'p gulxan yoqish."] }
  ],
  quiz: [
    { q: ["Сколько звёзд в каталоге Улугбека?", "Ulug'bek jadvalida nechta yulduz bor?"], o: ["365", "1018", "2000", "500"], a: 1 },
    { q: ["Кто нашёл остатки обсерватории?", "Rasadxona qoldiqlarini kim topgan?"], o: [["Вяткин", "Vyatkin"], ["Клавихо", "Klavixo"], ["Масальский", "Masalskiy"], ["Гринло", "Grinlo"]], a: 0 },
    { q: ["Где надпись «Стремление к знаниям — долг…»?", "«Ilm olish farzdir…» yozuvi qayerda?"], o: [["Медресе в Бухаре", "Buxoro madrasasi"], ["Ак-Сарай", "Oqsaroy"], ["Гур-Эмир", "Go'ri Amir"], ["Биби-Ханым", "Bibixonim"]], a: 0 }
  ],
  cards: [
    { f: ["Секстант Фахри", "Faxriy sekstanti"], b: ["Главный инструмент обсерватории", "Rasadxonaning asosiy asbobi"] },
    { f: ["Фулуси адлия", "Fulusi adliya"], b: ["«Справедливая монета», 1428", "«Adolatli tanga», 1428"] }
  ],
  order: [["Правитель в 15 лет", "15 yoshida hukmdor"], ["Медресе в Самарканде", "Samarqand madrasasi"], ["Поход в Могулистан", "Mo'g'uliston yurishi"], ["Обсерватория", "Rasadxona"], ["Гибель", "Halok bo'lishi"]],
  orderTitle: ["Жизнь Улугбека", "Ulug'bek hayoti"],
  homework: ["Как вы понимаете слова на медресе в Бухаре?", "Buxoro madrasasidagi so'zlarni qanday tushunasiz?"]
},
{
  id: 20, num: "20",
  title: ["Султан Хусейн Мирза", "Sulton Husayn Mirzo"],
  sub: ["Герат — жемчужина Востока (1469–1506)", "Hirot — Sharq durdonasi (1469–1506)"],
  slides: [
    { type: "timeline", title: ["После Улугбека", "Ulug'bekdan keyin"], events: [
      { y: "1451", t: ["Абу Саид с помощью Абулхайр-хана разбил Мирзо Абдуллу у Шираза (арык Булунгур)", "Abusaid Abulxayrxon yordamida Mirzo Abdullani Sheroz yonida (Bulung'ur arig'i) yengdi"] },
      { y: "1451–1469", t: ["Абу Саид объединил Мавераннахр и Хорасан", "Abusaid Movarounnahr va Xurosonni birlashtirdi"] },
      { y: "1469", t: ["Хусейн Байкара занял трон Герата", "Husayn Boyqaro Hirot taxtini egalladi"] },
      { y: "1470", t: ["По совету Навои быстрым броском с Мургаба захватил спящего Йодгор Мухаммада", "Navoiy maslahati bilan Murg'obdan tezkor yurish bilan uxlab yotgan Yodgor Muhammadni qo'lga oldi"] },
      { y: "1506", t: ["Умер в походе против Шейбани-хана; в 1507 г. Герат пал", "Shayboniyxonga qarshi yurishda vafot etdi; 1507-yilda Hirot quladi"] }
    ]},
    { type: "person", name: ["Султан Хусейн Байкара", "Sulton Husayn Boyqaro"], years: "1438–1506", role: ["Правитель Хорасана, поэт Хусайни", "Xuroson hukmdori, shoir Husayniy"], look: { hat: "turban", beard: "long", robe: "#5a2a4a", robe2: "#d4af37", hair: "#2a2018", beardColor: "#4a3a2a" }, facts: [
      ["Правнук Умаршейха, сына Темура; правил 37 лет.", "Temur o'g'li Umarshayxning chevarasi; 37 yil hukm surgan."],
      ["Писал стихи под псевдонимом Хусайни; друг детства Навои.", "Husayniy taxallusi bilan she'r yozgan; Navoiyning bolalikdagi do'sti."],
      ["Сам вёл коня Навои — «правитель-поводырь».", "Navoiy otining jilovini o'zi yetaklagan — «jilovdor hukmdor»."],
      ["Восстания сыновей (Бадиуззаман) ослабили державу.", "O'g'illari (Badiuzzamon) isyonlari davlatni zaiflashtirdi."]
    ]},
    { type: "points", title: ["Расцвет Герата", "Hirotning gullashi"], items: [
      { h: ["Наука и искусство", "Ilm va san'at"], t: ["Джами, Навои, Бехзад, Султанали Машхади, историки Мирхонд и Хондамир.", "Jomiy, Navoiy, Behzod, Sultonali Mashhadiy, tarixchilar Mirxond va Xondamir."] },
      { h: ["Стройки", "Qurilishlar"], t: ["Медресе, ханака, больница Шифоия, мосты и каналы.", "Madrasa, xonaqoh, Shifoiya kasalxonasi, ko'priklar va kanallar."] },
      { h: ["Беда", "Kulfat"], t: ["Раздоры знати и сыновей — держава пала под ударами Шейбанидов.", "Zodagonlar va o'g'illar nizolari — davlat Shayboniylar zarbasi ostida quladi."] }
    ]}
  ],
  recap: [
    { h: ["1469–1506", "1469–1506"], t: ["Правление Хусейна Байкары.", "Husayn Boyqaro hukmronligi."] },
    { h: ["Хусайни", "Husayniy"], t: ["Псевдоним султана.", "Sulton taxallusi."] }
  ],
  qa: [
    { q: ["Что показывает рассказ о «правителе-поводыре»?", "«Jilovdor hukmdor» hikoyasi nimani ko'rsatadi?"], a: ["Глубокое уважение султана к поэту и учёному.", "Sultonning shoir va olimga chuqur hurmatini."] },
    { q: ["Почему пала держава при богатой культуре?", "Boy madaniyatga qaramay davlat nega quladi?"], a: ["Внутренние раздоры и войны сыновей.", "Ichki nizolar va o'g'illar urushlari."] }
  ],
  quiz: [
    { q: ["Псевдоним Хусейна Байкары:", "Husayn Boyqaro taxallusi:"], o: [["Хусайни", "Husayniy"], ["Амири", "Amiriy"], ["Нишони", "Nishoniy"], ["Фони", "Foniy"]], a: 0 },
    { q: ["Год падения Герата:", "Hirotning qulagan yili:"], o: ["1469", "1501", "1507", "1526"], a: 2 }
  ],
  cards: [
    { f: ["Абу Саид", "Abusaid"], b: ["Темурид, правил 1451–1469", "1451–1469-yillarda hukm surgan temuriy"] },
    { f: ["Бадиуззаман", "Badiuzzamon"], b: ["Старший сын Байкары", "Boyqaroning to'ng'ich o'g'li"] }
  ],
  homework: ["Подготовить рассказ «Навои и Хусейн Байкара».", "«Navoiy va Husayn Boyqaro» hikoyasini tayyorlash."]
},
{
  id: 21, num: "21",
  title: ["Социально-экономическое развитие при Темуре и Темуридах", "Amir Temur va Temuriylar davrida ijtimoiy-iqtisodiy taraqqiyot"],
  sub: ["Налоги, монеты, сроки сбора", "Soliqlar, tangalar, yig'im muddatlari"],
  slides: [
    { type: "points", title: ["Налоги", "Soliqlar"], items: [
      { h: ["Харадж", "Xiroj"], t: ["С орошаемых земель — 1/3 урожая; с богары — от 1/6 до 1/8.", "Sug'oriladigan yerdan — hosilning 1/3; lalmidan — 1/6 dan 1/8 gacha."] },
      { h: ["Ушр", "Ushr"], t: ["1/10 с земель улемов и шейхов.", "Ulamo va shayxlar yerlaridan 1/10."] },
      { h: ["Закят и тамга", "Zakot va tamg'a"], t: ["Закят — 2,5% скота; тамга — торговая пошлина.", "Zakot — chorvaning 2,5%; tamg'a — savdo boji."] },
      { h: ["Джизья и аворизот", "Jizya va avorizot"], t: ["Сари-шумой — с побеждённых; аворизот — при военной угрозе.", "Sari-shumoy — yengilganlardan; avorizot — urush xavfida."] }
    ]},
    { type: "relic", kind: "tanga", name: ["Фулус", "Fulus"], what: ["Медная разменная монета", "Mis mayda tanga"], facts: [
      ["1428: Улугбек провёл реформу — «фулуси адлия», справедливая монета.", "1428: Ulug'bek islohoti — «fulusi adliya», adolatli tanga."],
      ["Запрещалось собирать налог до полного созревания урожая.", "Hosil to'liq pishmasdan soliq yig'ish qat'iyan man etilgan."],
      ["Три срока сбора: саратон (июнь–июль), сунбула-мизон (август–сентябрь), кавс (ноябрь).", "Uch muddat: saraton (iyun–iyul), sunbula-mezon (avgust–sentabr), qavs (noyabr)."]
    ]},
    { type: "relic", kind: "karvon", name: ["Торговля и города", "Savdo va shaharlar"], what: ["Великий шёлковый путь ожил", "Buyuk ipak yo'li jonlandi"], facts: [
      ["Караван-сараи и ямы через каждые 20–30 км; охрана дорог.", "Har 20–30 km da karvonsaroy va yomlar; yo'llar qo'riqlangan."],
      ["Новые каналы и сады вокруг Самарканда, Шахрисабза, Герата.", "Samarqand, Shahrisabz, Hirot atrofida yangi kanallar va bog'lar."],
      ["Крытые рынки-тимы, ремесленные кварталы по цехам.", "Yopiq tim-bozorlar, kasbga ko'ra hunarmand mahallalari."]
    ]}
  ],
  recap: [
    { h: ["1/3", "1/3"], t: ["Харадж с орошаемых земель.", "Sug'oriladigan yerdan xiroj."] },
    { h: ["1428", "1428"], t: ["Фулуси адлия.", "Fulusi adliya."] }
  ],
  qa: [
    { q: ["Зачем запрещали собирать налог до созревания урожая?", "Hosil pishmasdan soliq yig'ish nega taqiqlangan?"], a: ["Чтобы не разорять крестьян.", "Dehqonlarni xonavayron qilmaslik uchun."] },
    { q: ["Чем отличались налоговые и неналоговые доходы?", "Soliq va soliqsiz daromadlar farqi nima?"], a: ["Налоги — обязательные сборы; неналоговые — добыча, выкупы, подарки, пошлины.", "Soliq — majburiy yig'im; soliqsiz — o'lja, to'lov, sovg'a, bojlar."] }
  ],
  quiz: [
    { q: ["Чрезвычайный налог при военной угрозе:", "Urush xavfidagi favqulodda soliq:"], o: [["Аворизот", "Avorizot"], ["Ушр", "Ushr"], ["Тамга", "Tamg'a"], ["Харадж", "Xiroj"]], a: 0 },
    { q: ["Закят со скота:", "Chorvadan zakot:"], o: [["1/10", "1/10"], ["1/40", "1/40"], ["1/3", "1/3"], ["1/8", "1/8"]], a: 1 }
  ],
  cards: [
    { f: ["Фулус", "Fulus"], b: ["Медная мелкая монета", "Mis mayda tanga"] },
    { f: ["Тим", "Tim"], b: ["Крытый рынок", "Yopiq bozor"] }
  ],
  homework: ["Таблица налогов эпохи Темуридов.", "Temuriylar davri soliqlari jadvali."]
},
{
  id: 22, num: "22",
  title: ["Основатели Второго Ренессанса", "Ikkinchi Renessans asoschilari"],
  sub: ["Учёные школы Улугбека и Герата", "Ulug'bek va Hirot maktabi olimlari"],
  slides: [
    { type: "points", title: ["Что такое Ренессанс", "Renessans nima"], items: [
      { h: ["Первый", "Birinchi"], t: ["IX–XII вв.: аль-Хорезми, Фергани, Беруни, Ибн Сина.", "IX–XII asrlar: al-Xorazmiy, Farg'oniy, Beruniy, Ibn Sino."] },
      { h: ["Второй", "Ikkinchi"], t: ["XIV–XV вв.: эпоха Темура и Темуридов — подъём науки, литературы, искусства.", "XIV–XV asrlar: Temur va Temuriylar davri — ilm, adabiyot, san'at yuksalishi."] }
    ]},
    { type: "relic", kind: "astrolab", name: ["Школа Улугбека", "Ulug'bek maktabi"], what: ["Математики и астрономы", "Matematik va astronomlar"], facts: [
      ["Казизаде Руми — учитель Улугбека, «Платон своего времени».", "Qozizoda Rumiy — Ulug'bek ustozi, «o'z davrining Aflotuni»."],
      ["Гияс ад-Дин Джамшид Каши вычислил число π с 16 знаками.", "G'iyosiddin Jamshid Koshiy π sonini 16 xonagacha hisoblagan."],
      ["Али Кушчи завершил «Зидж» и перенёс знания в Стамбул.", "Ali Qushchi «Zij»ni yakunlab, bilimni Istanbulga olib bordi."]
    ]},
    { type: "points", title: ["Слово и история", "So'z va tarix"], items: [
      { h: ["Литература", "Adabiyot"], t: ["Лутфи, Джами, Навои — тюркский язык поднят до высот.", "Lutfiy, Jomiy, Navoiy — turkiy til yuksaklarga ko'tarildi."] },
      { h: ["История", "Tarix"], t: ["Низам ад-Дин Шами, Али Язди, Хафиз Абру, Абд ар-Раззак Самарканди, Мирхонд, Хондамир.", "Nizomiddin Shomiy, Ali Yazdiy, Hofizi Abru, Abdurazzoq Samarqandiy, Mirxond, Xondamir."] },
      { h: ["Искусство", "San'at"], t: ["Бехзад, Султанали Машхади, зодчие Гур-Эмира и Регистана.", "Behzod, Sultonali Mashhadiy, Go'ri Amir va Registon me'morlari."] }
    ]}
  ],
  recap: [
    { h: ["Каши", "Koshiy"], t: ["π с 16 знаками.", "π 16 xonagacha."] },
    { h: ["Второй Ренессанс", "Ikkinchi Renessans"], t: ["XIV–XV вв.", "XIV–XV asrlar."] }
  ],
  qa: [
    { q: ["Почему эпоху называют «Ренессансом»?", "Davrni nega «Renessans» deyishadi?"], a: ["Возрождение и расцвет науки и культуры после упадка.", "Tanazzuldan keyin ilm va madaniyatning qayta tiklanishi va gullashi."] },
    { q: ["Как знания Самарканда попали в Европу?", "Samarqand bilimlari Yevropaga qanday yetdi?"], a: ["Через Али Кушчи в Стамбуле и переводы «Зиджа».", "Istanbuldagi Ali Qushchi va «Zij» tarjimalari orqali."] }
  ],
  quiz: [
    { q: ["Кто вычислил π с 16 знаками?", "π ni 16 xonagacha kim hisoblagan?"], o: [["Каши", "Koshiy"], ["Али Кушчи", "Ali Qushchi"], ["Руми", "Rumiy"], ["Беруни", "Beruniy"]], a: 0 },
    { q: ["Учитель Улугбека:", "Ulug'bek ustozi:"], o: [["Казизаде Руми", "Qozizoda Rumiy"], ["Джами", "Jomiy"], ["Лутфи", "Lutfiy"], ["Бехзад", "Behzod"]], a: 0 }
  ],
  cards: [
    { f: ["Али Кушчи", "Ali Qushchi"], b: ["Ученик Улугбека, завершил «Зидж»", "Ulug'bek shogirdi, «Zij»ni yakunlagan"] },
    { f: ["Ренессанс", "Renessans"], b: ["Возрождение культуры", "Madaniyat uyg'onishi"] }
  ],
  match: [[["π с 16 знаками", "π 16 xonagacha"], ["Каши", "Koshiy"]], [["«Зафарнаме»", "«Zafarnoma»"], ["Али Язди", "Ali Yazdiy"]], [["Миниатюра", "Miniatyura"], ["Бехзад", "Behzod"]], [["«Хамса»", "«Xamsa»"], ["Навои", "Navoiy"]]],
  homework: ["Сообщение об одном учёном эпохи.", "Davr olimlaridan biri haqida axborot."]
},
{
  id: 23, num: "23",
  title: ["Архитектура эпохи Темуридов", "Temuriylar davri me'morchiligi"],
  sub: ["Гур-Эмир, Шахи-Зинда, Регистан", "Go'ri Amir, Shohi Zinda, Registon"],
  slides: [
    { type: "relic", kind: "madrasa", name: ["Гур-Эмир", "Go'ri Amir"], what: ["Усыпальница Темуридов, 1403–1404", "Temuriylar maqbarasi, 1403–1404"], facts: [
      ["Построен для внука Мухаммад Султана; здесь похоронены Темур, Улугбек, Шахрух.", "Nevarasi Muhammad Sulton uchun qurilgan; Temur, Ulug'bek, Shohrux shu yerda dafn etilgan."],
      ["Ребристый бирюзовый купол; надгробие Темура — из тёмно-зелёного нефрита.", "Qirrali feruza gumbaz; Temur qabr toshi — to'q yashil nefritdan."]
    ]},
    { type: "relic", kind: "minora", name: ["Шахи-Зинда", "Shohi Zinda"], what: ["«Живой царь», XIV–XV вв.", "«Tirik shoh», XIV–XV asrlar"], facts: [
      ["Улица мавзолеев родных и военачальников Темура у могилы Кусама ибн Аббаса.", "Qusam ibn Abbos qabri yonida Temur yaqinlari va sarkardalari maqbaralari ko'chasi."],
      ["Лучшая в мире резная поливная майолика.", "Dunyodagi eng nafis o'ymakor sirli majolika."]
    ]},
    { type: "points", title: ["Шедевры", "Durdonalar"], items: [
      { h: ["Регистан", "Registon"], t: ["Медресе Улугбека (1417–1420) — первое здание ансамбля.", "Ulug'bek madrasasi (1417–1420) — ansamblning ilk binosi."] },
      { h: ["Шахрисабз", "Shahrisabz"], t: ["Ак-Сарай, Дорут-Тиловат, Дорус-Саодат.", "Oqsaroy, Dorut-tilovat, Dorus-saodat."] },
      { h: ["Герат и Мешхед", "Hirot va Mashhad"], t: ["Мусалла и мечеть Гавхаршад-бегим.", "Musallo va Gavharshodbegim masjidi."] },
      { h: ["Туркестан", "Turkiston"], t: ["Мавзолей Ахмада Ясави — купол 18 м в диаметре.", "Ahmad Yassaviy maqbarasi — gumbaz diametri 18 m."] }
    ]}
  ],
  recap: [
    { h: ["Гур-Эмир", "Go'ri Amir"], t: ["Усыпальница Темура.", "Temur maqbarasi."] },
    { h: ["1417–1420", "1417–1420"], t: ["Медресе Улугбека.", "Ulug'bek madrasasi."] }
  ],
  qa: [
    { q: ["Что значит «Шахи-Зинда»?", "«Shohi Zinda» ma'nosi nima?"], a: ["«Живой царь» — по легенде о Кусаме ибн Аббасе.", "«Tirik shoh» — Qusam ibn Abbos haqidagi rivoyatga ko'ra."] },
    { q: ["Откуда нефрит для надгробия Темура?", "Temur qabr toshi uchun nefrit qayerdan?"], a: ["Привезён Улугбеком из похода в Могулистан (1425).", "Ulug'bek Mo'g'uliston yurishidan (1425) olib kelgan."] }
  ],
  quiz: [
    { q: ["Кто похоронен в Гур-Эмире?", "Go'ri Amirda kim dafn etilgan?"], o: [["Темур и Улугбек", "Temur va Ulug'bek"], ["Навои", "Navoiy"], ["Бабур", "Bobur"], ["Ясави", "Yassaviy"]], a: 0 },
    { q: ["Первое здание Регистана:", "Registonning birinchi binosi:"], o: [["Медресе Улугбека", "Ulug'bek madrasasi"], ["Шердор", "Sherdor"], ["Тилля-Кари", "Tillakori"], ["Биби-Ханым", "Bibixonim"]], a: 0 }
  ],
  cards: [
    { f: ["Майолика", "Majolika"], b: ["Поливная расписная керамика", "Sirli naqshli sopol"] },
    { f: ["Портал (пештак)", "Peshtoq"], b: ["Парадный вход здания", "Binoning hashamatli kirishi"] }
  ],
  homework: ["Описать один памятник как экскурсовод.", "Bitta yodgorlikni gid sifatida tasvirlash."]
},
{
  id: 24, num: "24",
  title: ["Каллиграфия и миниатюра", "Xattotlik va miniatyura"],
  sub: ["Султанали Машхади и Камолиддин Бехзад", "Sultonali Mashhadiy va Kamoliddin Behzod"],
  slides: [
    { type: "person", name: ["Султанали Машхади", "Sultonali Mashhadiy"], years: "1432–1520", role: ["«Султан каллиграфов»", "«Xattotlar sultoni»"], look: { hat: "turban", beard: "long", robe: "#3a4a3a", robe2: "#c0a060", hair: "#cfc8b8", beardColor: "#d8d2c4", old: true }, facts: [
      ["«Чистота письма — чистота души».", "«Xat pokligi — qalb pokligi»."],
      ["По приглашению Навои руководил каллиграфами библиотеки Хусейна Байкары.", "Navoiy taklifi bilan Husayn Boyqaro kutubxonasi xattotlariga rahbarlik qilgan."],
      ["Переписал «Махзан аль-асрар» Низами, диван Хафиза, газели Навои; дошло 50 рукописей.", "Nizomiyning «Mahzan ul-asror», Hofiz devoni, Navoiy g'azallarini ko'chirgan; 50 qo'lyozmasi yetib kelgan."]
    ]},
    { type: "relic", kind: "kitob", name: ["Книжная мастерская", "Kitob ustaxonasi"], what: ["Китабхана Бойсунгура, Герат, после 1420", "Boysung'ur kitobxonasi, Hirot, 1420-yildan keyin"], facts: [
      ["Бойсунгур Мирза собрал 40 каллиграфов; в библиотеке Навои — 11 великих мастеров.", "Boysung'ur Mirzo 40 xattot to'plagan; Navoiy kutubxonasida — 11 buyuk usta."],
      ["Писали на слегка окрашенной бумаге; синий — траур, красный — праздник.", "Biroz bo'yalgan qog'ozga yozilgan; ko'k — motam, qizil — bayram."],
      ["Каллиграфией занимались и принцы: Ибрагим Султан, Бойсунгур, Бадиуззаман.", "Xattotlik bilan shahzodalar ham shug'ullangan: Ibrohim Sulton, Boysung'ur, Badiuzzamon."]
    ]},
    { type: "person", name: ["Камолиддин Бехзад", "Kamoliddin Behzod"], years: "1455–1535", role: ["Великий художник-миниатюрист", "Buyuk miniatyurachi musavvir"], look: { hat: "turban", beard: "short", robe: "#5a3a2a", robe2: "#c0a060", hair: "#2a2018", beardColor: "#2a2018" }, facts: [
      ["Родился в Герате; на его взгляды повлиял Навои.", "Hirotda tug'ilgan; dunyoqarashiga Navoiy ta'sir qilgan."],
      ["Глава мастерской художников и хранитель книг при Хусейне Байкаре.", "Husayn Boyqaro saroyida rassomlar ustaxonasi boshlig'i va kitobdor."],
      ["«Юсуф и Зулейха» (1488) к «Бустану» Саади; миниатюры к «Зафарнаме».", "Sa'diyning «Bo'ston»iga «Yusuf va Zulayho» (1488); «Zafarnoma»ga miniatyuralar."]
    ]},
    { type: "points", title: ["Миниатюра", "Miniatyura"], items: [
      { h: ["Что это", "Bu nima"], t: ["Небольшая изящная живопись в книгах (букв. «красная краска»).", "Kitoblardagi kichik nafis tasvir (so'zma-so'z «qizil bo'yoq»)."] },
      { h: ["Центры", "Markazlar"], t: ["Багдад, Шираз, Тебриз, Герат, Самарканд, Дели.", "Bag'dod, Sheroz, Tabriz, Hirot, Samarqand, Dehli."] },
      { h: ["Портрет Темура", "Temur tasviri"], t: ["Прижизненного нет; образ — в «Зафарнаме» (начал Мирак Наккаш, завершил Бехзад).", "Hayotlik tasviri yo'q; qiyofasi — «Zafarnoma»da (Mirak Naqqosh boshlagan, Behzod tugatgan)."] }
    ]}
  ],
  recap: [
    { h: ["Машхади", "Mashhadiy"], t: ["Султан каллиграфов.", "Xattotlar sultoni."] },
    { h: ["Бехзад", "Behzod"], t: ["Мастер миниатюры.", "Miniatyura ustasi."] }
  ],
  qa: [
    { q: ["Почему Машхади писал на окрашенной бумаге?", "Mashhadiy nega bo'yalgan qog'ozga yozgan?"], a: ["Она не слепит глаза и красиво оттеняет чернила.", "Ko'zni qamashtirmaydi va siyohni chiroyli ko'rsatadi."] },
    { q: ["Что означали цвета на Востоке?", "Sharqda ranglar nimani anglatgan?"], a: ["Синий — траур, красный — праздник.", "Ko'k — motam, qizil — bayram."] }
  ],
  quiz: [
    { q: ["Сколько каллиграфов собрал Бойсунгур?", "Boysung'ur nechta xattot to'plagan?"], o: ["11", "40", "70", "100"], a: 1 },
    { q: ["Миниатюра «Юсуф и Зулейха» (1488):", "«Yusuf va Zulayho» miniatyurasi (1488):"], o: [["Бехзад", "Behzod"], ["Машхади", "Mashhadiy"], ["Мирак Наккаш", "Mirak Naqqosh"], ["Махмуд Музаххиб", "Mahmud Muzahhib"]], a: 0 }
  ],
  cards: [
    { f: ["Китабхана", "Kitobxona"], b: ["Библиотека-мастерская книг", "Kitob kutubxona-ustaxonasi"] },
    { f: ["Насталик", "Nasta'liq"], b: ["Изящный почерк, любимый Машхади", "Mashhadiy sevgan nafis xat turi"] }
  ],
  homework: ["Написать своё имя красивым почерком.", "O'z ismingizni chiroyli xat bilan yozish."]
},
{
  id: 25, num: "25",
  title: ["Ремёсла в эпоху Темуридов", "Temuriylar davrida hunarmandchilik"],
  sub: ["Металл, дерево, керамика, ткани, камень", "Metall, yog'och, sopol, mato, tosh"],
  slides: [
    { type: "relic", kind: "xum", name: ["Чеканка по металлу", "Metallga naqsh solish"], what: ["Котёл Ясави и светильники", "Yassaviy qozoni va chiroqdonlar"], facts: [
      ["Двухтонный бронзовый котёл мавзолея Ясави — вершина литья.", "Yassaviy maqbarasidagi ikki tonnali bronza qozon — quymachilik cho'qqisi."],
      ["Мастера делали бронзовые подсвечники с надписями, оружие, доспехи.", "Ustalar yozuvli bronza shamdonlar, qurol, sovut yasagan."]
    ]},
    { type: "relic", kind: "kulol", name: ["Гончарство и керамика", "Kulolchilik va sopol"], what: ["Поливная посуда и изразцы", "Sirli idish va koshinlar"], facts: [
      ["Изразцы и майолика для куполов и порталов.", "Gumbaz va peshtoqlar uchun koshin va majolika."],
      ["Сине-белая посуда по образцу китайского фарфора.", "Xitoy chinnisi uslubidagi ko'k-oq idishlar."]
    ]},
    { type: "relic", kind: "dastgoh", name: ["Ткачество и ковры", "To'quvchilik va gilamlar"], what: ["Шёлк, хлопок, шерсть", "Ipak, paxta, jun"], facts: [
      ["Самаркандские ткани ценились в Китае и Европе (Клавихо).", "Samarqand matolari Xitoy va Yevropada qadrlangan (Klavixo)."],
      ["Ковры с орнаментами украшали дворцы и шатры.", "Naqshli gilamlar saroy va chodirlarni bezagan."]
    ]},
    { type: "points", title: ["Дерево и камень", "Yog'och va tosh"], items: [
      { h: ["Резьба по дереву", "Yog'och o'ymakorligi"], t: ["Двери мавзолея Сайф ад-Дина Бохарзи, потолки айванов комплекса Накшбанда.", "Sayfiddin Boxarziy maqbarasi eshiklari, Naqshband majmuasi ayvon shiftlari."] },
      { h: ["Резьба по яшме и нефриту", "Yashma va nefrit o'ymakorligi"], t: ["Надгробие Темура, чаши, печати.", "Temur qabr toshi, kosalar, muhrlar."] },
      { h: ["Мастера", "Ustalar"], t: ["Ремесленники из разных стран обменивались приёмами в Самарканде.", "Turli yurt hunarmandlari Samarqandda tajriba almashgan."] }
    ]}
  ],
  recap: [
    { h: ["2 тонны", "2 tonna"], t: ["Котёл Ясави.", "Yassaviy qozoni."] },
    { h: ["Яшма", "Yashma"], t: ["Резьба по камню.", "Tosh o'ymakorligi."] }
  ],
  qa: [
    { q: ["Почему в Самарканде собрались лучшие мастера?", "Samarqandga nega eng yaxshi ustalar to'plangan?"], a: ["Темур свозил их со всех стран для строительства столицы.", "Temur poytaxt qurilishi uchun ularni barcha yurtlardan olib kelgan."] },
    { q: ["Какие ремёсла живы и сегодня?", "Qaysi hunarlar bugun ham yashamoqda?"], a: ["Керамика Риштана, резьба, чеканка, ткачество.", "Rishton kulolchiligi, o'ymakorlik, kandakorlik, to'quvchilik."] }
  ],
  quiz: [
    { q: ["Из чего котёл мавзолея Ясави?", "Yassaviy maqbarasi qozoni nimadan?"], o: [["Бронза", "Bronza"], ["Глина", "Loy"], ["Дерево", "Yog'och"], ["Золото", "Oltin"]], a: 0 },
    { q: ["Изразцы для куполов —", "Gumbazlar uchun koshin —"], o: [["Майолика", "Majolika"], ["Пахса", "Paxsa"], ["Ганч", "Ganch"], ["Яшма", "Yashma"]], a: 0 }
  ],
  cards: [
    { f: ["Чеканка", "Kandakorlik"], b: ["Узор на металле", "Metallga naqsh"] },
    { f: ["Ганч", "Ganch"], b: ["Алебастр для резьбы", "O'ymakorlik uchun ganch"] }
  ],
  homework: ["Найти дома изделие народного ремесла и описать его.", "Uydan xalq hunarmandchiligi buyumini topib tasvirlash."]
},
{
  id: 26, num: "26",
  title: ["Алишер Навои", "Alisher Navoiy"],
  sub: ["Поэт, мыслитель, государственный деятель (1441–1501)", "Shoir, mutafakkir, davlat arbobi (1441–1501)"],
  slides: [
    { type: "person", name: ["Алишер Навои", "Alisher Navoiy"], years: "1441–1501", role: ["Поэт, визирь, меценат", "Shoir, vazir, homiy"], look: { hat: "turban", beard: "long", robe: "#1f2a3a", robe2: "#c0a060", hair: "#cfc8b8", beardColor: "#d8d2c4", old: true }, facts: [
      ["Родился 9 февраля 1441 г. в Герате; отец Гияс ад-Дин Кичкина служил Темуридам.", "1441-yil 9-fevralda Hirotda tug'ilgan; otasi G'iyosiddin Kichkina temuriylarga xizmat qilgan."],
      ["Учителя: Лутфи, Али Язди, в Самарканде — Фазлуллах Абуллайс; друг — Абд ар-Рахман Джами.", "Ustozlari: Lutfiy, Ali Yazdiy, Samarqandda — Fazlulloh Abullays; do'sti — Abdurahmon Jomiy."],
      ["1469–1472 — хранитель печати, 1472–1476 — визирь («Амири кабир»), 1487–1488 — правитель Астрабада.", "1469–1472 — muhrdor, 1472–1476 — vazir («Amiri kabir»), 1487–1488 — Astrobod hokimi."],
      ["Помог Хусейну Байкаре победить Йодгор Мухаммада (1470).", "Husayn Boyqaroga Yodgor Muhammadni yengishda yordam bergan (1470)."]
    ]},
    { type: "relic", kind: "kitob", name: ["Исторические труды Навои", "Navoiyning tarixiy asarlari"], what: ["Навои как историк", "Navoiy tarixchi sifatida"], facts: [
      ["«Тарихи мулуки Аджам» (1488) — от Каюмарса до Йездигерда.", "«Tarixi muluki Ajam» (1488) — Kayumarsdan Yazdigardgacha."],
      ["«Тарихи анбиё ва хукамо» (1485–1498) — пророки и мудрецы: Пифагор, Сократ, Платон, Аристотель, Птолемей.", "«Tarixi anbiyo va hukamo» (1485–1498) — payg'ambarlar va donishmandlar: Pifagor, Suqrot, Aflotun, Arastu, Ptolemey."],
      ["«Вакфия» (1481) — перечень медресе, ханака и садов, построенных на его средства.", "«Vaqfiya» (1481) — uning mablag'iga qurilgan madrasa, xonaqoh va bog'lar ro'yxati."]
    ]},
    { type: "quote", text: ["Конь был строптив, но, когда Навои сел в седло, Султан Хусейн взял поводья и повёл коня. Такого ещё не было: правитель стал поводырём поэта.", "Ot asov edi, ammo Navoiy egarga o'tirgach, Sulton Husayn jilovni olib otni yetakladi. Bunday hali bo'lmagan: hukmdor shoirga jilovdor bo'ldi."], by: ["«Бадоеъ ул-вакоеъ» Зайн ад-Дина Васифи", "Zayniddin Vosifiyning «Badoye' ul-vaqoye'»"] },
    { type: "points", title: ["Памятники Навои в мире", "Dunyodagi Navoiy haykallari"], items: [
      { h: ["Узбекистан", "O'zbekiston"], t: ["Ташкент, Самарканд, Гулистан, Термез, Навои.", "Toshkent, Samarqand, Guliston, Termiz, Navoiy."] },
      { h: ["Мир", "Dunyo"], t: ["Баку, Москва, Шанхай, Токио, Вашингтон, Ашхабад, Ош.", "Boku, Moskva, Shanxay, Tokio, Vashington, Ashxobod, O'sh."] },
      { h: ["Образ", "Qiyofa"], t: ["Миниатюра Махмуда Музаххиба (XVI в.).", "Mahmud Muzahhib miniatyurasi (XVI asr)."] }
    ]}
  ],
  recap: [
    { h: ["1441", "1441"], t: ["Рождение Навои.", "Navoiy tug'ilishi."] },
    { h: ["«Вакфия»", "«Vaqfiya»"], t: ["1481 г.", "1481-yil."] }
  ],
  qa: [
    { q: ["Почему Навои называют меценатом?", "Navoiyni nega homiy deyishadi?"], a: ["На свои средства строил медресе, больницы, мосты и помогал учёным.", "O'z mablag'iga madrasa, kasalxona, ko'priklar qurib, olimlarga yordam bergan."] },
    { q: ["Что рассказывает «Вакфия»?", "«Vaqfiya» nima haqida hikoya qiladi?"], a: ["О благотворительности Навои и его отношениях с султаном.", "Navoiyning xayriya ishlari va sulton bilan munosabatlari haqida."] }
  ],
  quiz: [
    { q: ["Где родился Навои?", "Navoiy qayerda tug'ilgan?"], o: [["Герат", "Hirot"], ["Самарканд", "Samarqand"], ["Кеш", "Kesh"], ["Мешхед", "Mashhad"]], a: 0 },
    { q: ["Друг и наставник Навои:", "Navoiyning do'sti va ustozi:"], o: [["Джами", "Jomiy"], ["Бехзад", "Behzod"], ["Бабур", "Bobur"], ["Хондамир", "Xondamir"]], a: 0 },
    { q: ["«Тарихи мулуки Аджам» написан в…", "«Tarixi muluki Ajam» yozilgan yil…"], o: ["1469", "1481", "1488", "1501"], a: 2 }
  ],
  cards: [
    { f: ["«Амири кабир»", "«Amiri kabir»"], b: ["Титул Навои — «великий эмир»", "Navoiy unvoni — «ulug' amir»"] },
    { f: ["Вакф", "Vaqf"], b: ["Имущество на благие цели", "Xayrli maqsadga berilgan mulk"] }
  ],
  match: [[["«Вакфия»", "«Vaqfiya»"], ["1481", "1481"]], [["«Тарихи мулуки Аджам»", "«Tarixi muluki Ajam»"], ["1488", "1488"]], [["Визирь", "Vazir"], ["1472–1476", "1472–1476"]], [["Рождение", "Tug'ilishi"], ["1441", "1441"]]],
  homework: ["Проект «Навои — жемчужина дворца Хусейна Байкары».", "«Navoiy — Husayn Boyqaro saroyi durdonasi» loyihasi."]
}
);
