// 8-sinf. Jahon tarixi — I bob: Yevropa davlatlari (XI–XV asrlar)
COURSES["8-jahon"].topics.push(
{
  id: 1, num: "1",
  title: ["Образование централизованного государства во Франции", "Fransiyada markazlashgan davlatning tashkil topishi"],
  sub: ["Капетинги собирают страну", "Kapetinglar yurtni birlashtiradi"],
  slides: [
    { type: "timeline", title: ["Путь к единству", "Birlik sari yo'l"], events: [
      { y: "987", t: ["Гуго Капет избран королём — начало династии Капетингов; король владел лишь Парижем и Орлеаном", "Gugo Kapet qirol etib saylandi — Kapetinglar sulolasi boshlandi; qirol faqat Parij va Orleanga egalik qilardi"] },
      { y: "1180–1223", t: ["Филипп II Август отнял у английского короля Нормандию и другие земли", "Filipp II Avgust ingliz qirolidan Normandiya va boshqa yerlarni tortib oldi"] },
      { y: "1226–1270", t: ["Людовик IX Святой: единая монета, королевский суд, запрет частных войн", "Lyudovik IX Avliyo: yagona tanga, qirollik sudi, xususiy urushlar taqiqi"] },
      { y: "1302", t: ["Филипп IV Красивый созвал первые Генеральные штаты", "Filipp IV Go'zal birinchi General shtatlarni chaqirdi"] },
      { y: "1309–1377", t: ["«Авиньонское пленение» пап — папы под властью французских королей", "«Avinyon asirligi» — papalar fransuz qirollari hukmi ostida"] }
    ]},
    { type: "map", title: ["Рост королевского домена", "Qirollik domenining o'sishi"], steps: [
      { view: [-6, 41, 10, 52], year: "987", text: ["Домен Капетингов — узкая полоса от Парижа до Орлеана.", "Kapetinglar domeni — Parijdan Orleangacha tor yer."], marks: [{ c: "parij", t: ["Домен короля", "Qirol domeni"] }, { c: "orlean", t: ["Орлеан", "Orlean"] }] },
      { view: [-6, 41, 10, 52], year: "1204", text: ["Филипп II забрал Нормандию у Иоанна Безземельного.", "Filipp II Normandiyani Ioann Yersizdan oldi."], marks: [{ c: "normandiya", t: ["Нормандия", "Normandiya"] }], routes: [["parij", "normandiya"]] },
      { view: [-6, 41, 10, 52], year: "1300", text: ["К 1300 г. король владеет большей частью Франции.", "1300-yilga kelib qirol Fransiyaning katta qismiga ega."], marks: [{ c: "lion", t: ["Лион", "Lion"] }, { c: "bordo", t: ["Бордо — у англичан", "Bordo — inglizlarda"] }] }
    ]},
    { type: "person", name: ["Филипп IV Красивый", "Filipp IV Go'zal"], years: "1268–1314", role: ["Король Франции", "Fransiya qiroli"], look: { hat: "crown", beard: "none", robe: "#2a3f8f", robe2: "#d4af37", hair: "#c9a24a" }, facts: [
      ["Созвал Генеральные штаты (1302): духовенство, дворянство, горожане.", "General shtatlarni chaqirdi (1302): ruhoniylar, zodagonlar, shaharliklar."],
      ["Подчинил папу римского — папство перенесено в Авиньон.", "Rim papasini bo'ysundirdi — papalik Avinyonga ko'chirildi."],
      ["Разгромил орден тамплиеров и забрал его богатства.", "Templiyerlar ordenini tor-mor etib, boyliklarini oldi."]
    ]}
  ],
  recap: [
    { h: ["987", "987"], t: ["Начало Капетингов.", "Kapetinglar boshlanishi."] },
    { h: ["1302", "1302"], t: ["Генеральные штаты.", "General shtatlar."] }
  ],
  qa: [
    { q: ["Кому была выгодна сильная королевская власть?", "Kuchli qirollik hokimiyati kimga foydali edi?"], a: ["Горожанам и рыцарям: меньше войн, единые законы и монета.", "Shaharliklar va ritsarlarga: urushlar kam, qonun va tanga yagona."] },
    { q: ["Что такое сословно-представительная монархия?", "Tabaqaviy-vakillik monarxiyasi nima?"], a: ["Король правит, советуясь с представителями сословий (Генеральные штаты).", "Qirol tabaqalar vakillari (General shtatlar) bilan maslahatlashib boshqaradi."] }
  ],
  quiz: [
    { q: ["Первые Генеральные штаты созваны в…", "Birinchi General shtatlar chaqirilgan yil…"], o: ["987", "1204", "1302", "1453"], a: 2 },
    { q: ["Кто ввёл единую монету во Франции?", "Fransiyada yagona tangani kim joriy qildi?"], o: [["Гуго Капет", "Gugo Kapet"], ["Людовик IX", "Lyudovik IX"], ["Карл Великий", "Buyuk Karl"], ["Людовик XI", "Lyudovik XI"]], a: 1 }
  ],
  cards: [
    { f: ["Домен", "Domen"], b: ["Личные земли короля", "Qirolning shaxsiy yerlari"] },
    { f: ["Генеральные штаты", "General shtatlar"], b: ["Собрание трёх сословий", "Uch tabaqa yig'ini"] }
  ],
  homework: ["Составить схему трёх сословий Франции.", "Fransiyaning uch tabaqasi chizmasini tuzish."]
},
{
  id: 2, num: "2",
  title: ["Столетняя война: причины, итоги, последствия", "Yuz yillik urush: sabablari, natijalari, oqibatlari"],
  sub: ["Англия против Франции, 1337–1453", "Angliya Fransiyaga qarshi, 1337–1453"],
  slides: [
    { type: "points", title: ["Причины", "Sabablar"], items: [
      { h: ["Трон", "Taxt"], t: ["Английский король Эдуард III претендовал на французскую корону.", "Ingliz qiroli Eduard III fransuz tojiga da'vo qildi."] },
      { h: ["Земли", "Yerlar"], t: ["Англичане владели Гиенью (Бордо) на юге Франции.", "Inglizlar Fransiya janubidagi Giyen (Bordo)ga egalik qilgan."] },
      { h: ["Фландрия", "Flandriya"], t: ["Богатые суконные города Фландрии зависели от английской шерсти.", "Flandriyaning boy movut shaharlari ingliz juniga bog'liq edi."] }
    ]},
    { type: "battle", title: ["Битва при Креси", "Kresi jangi"], year: ["26 августа 1346", "1346-yil 26-avgust"], place: ["Северная Франция", "Shimoliy Fransiya"], terrain: "steppe",
      a: { n: ["Англичане (лучники)", "Inglizlar (kamonchilar)"], c: "gold", k: "inf" }, b: { n: ["Французские рыцари", "Fransuz ritsarlari"], c: "red", k: "cav" },
      phases: [
        { t: ["Англичане встали на холме: в центре спешенные рыцари, по флангам — лучники с длинными луками.", "Inglizlar tepalikda turdi: markazda otdan tushgan ritsarlar, qanotlarda — uzun kamonli kamonchilar."], a: [[40, 25], [35, 50], [40, 75]], b: [[150, 20], [155, 40], [150, 60], [155, 80]] },
        { t: ["Французские рыцари атакуют в гору — 15 раз! Стрелы летят тучей.", "Fransuz ritsarlari tepaga hujum qiladi — 15 marta! O'qlar bulutdek yog'iladi."], a: [[45, 25], [40, 50], [45, 75]], b: [[80, 25], [75, 45], [80, 60], [75, 80]], fx: "clash" },
        { t: ["Цвет французского рыцарства погиб. Лук простолюдина победил рыцаря.", "Fransuz ritsarligining sara qismi halok bo'ldi. Oddiy odamning kamoni ritsarni yengdi."], a: [[60, 30], [55, 50], [60, 70]], b: [[170, 30], null, [170, 60], null], fx: "fleeB" }
      ]
    },
    { type: "person", name: ["Жанна д'Арк", "Janna d'Ark"], years: "1412–1431", role: ["Народная героиня Франции", "Fransiyaning xalq qahramoni"], look: { hat: "helmet", beard: "none", robe: "#8a93a6", robe2: "#2a3f8f", hair: "#5a3a1a" }, facts: [
      ["Крестьянская девушка поверила, что призвана спасти Францию.", "Dehqon qizi Fransiyani qutqarish uchun chaqirilganiga ishondi."],
      ["1429: сняла осаду с Орлеана — «Орлеанская дева».", "1429: Orlean qamalini yorib o'tdi — «Orlean qizi»."],
      ["Захвачена бургундцами, продана англичанам и сожжена в Руане (1431).", "Burgundlar asir olib, inglizlarga sotdi va Ruanda yoqib yuborildi (1431)."]
    ]},
    { type: "map", title: ["Ход войны", "Urush borishi"], steps: [
      { view: [-6, 42, 8, 53], year: "1346–1347", text: ["Креси и взятие Кале — 200 лет английский порт во Франции.", "Kresi va Kaleni olish — 200 yil Fransiyadagi ingliz porti."], battles: [{ c: "kresi" }], marks: [{ c: "kale", t: ["Кале", "Kale"] }] },
      { view: [-6, 42, 8, 53], year: "1415", text: ["Азенкур: новое поражение французов.", "Azenkur: fransuzlarning yangi mag'lubiyati."], battles: [{ c: "azenkur" }] },
      { view: [-6, 42, 8, 53], year: "1429", text: ["Жанна д'Арк освобождает Орлеан.", "Janna d'Ark Orleanni ozod qiladi."], battles: [{ c: "orlean" }] },
      { view: [-6, 42, 8, 53], year: "1453", text: ["Пушки французов взяли Бордо. У Англии остался лишь Кале.", "Fransuz to'plari Bordoni oldi. Angliyada faqat Kale qoldi."], battles: [{ c: "bordo" }] }
    ]}
  ],
  recap: [
    { h: ["1337–1453", "1337–1453"], t: ["Столетняя война (116 лет).", "Yuz yillik urush (116 yil)."] },
    { h: ["1429", "1429"], t: ["Орлеан освобождён.", "Orlean ozod qilindi."] }
  ],
  qa: [
    { q: ["Почему рыцари проигрывали лучникам?", "Ritsarlar nega kamonchilarga yutqazdi?"], a: ["Длинный лук бил на 200–300 м, а тяжёлая конница была неповоротливой.", "Uzun kamon 200–300 m ga otardi, og'ir otliqlar esa qo'pol harakatlanardi."] },
    { q: ["Каковы последствия войны для Франции?", "Urushning Fransiya uchun oqibatlari?"], a: ["Пробуждение национального чувства, постоянная армия и налог, усиление короля.", "Milliy tuyg'u uyg'ondi, doimiy armiya va soliq, qirol kuchaydi."] }
  ],
  quiz: [
    { q: ["Сколько лет длилась Столетняя война?", "Yuz yillik urush necha yil davom etgan?"], o: ["100", "116", "99", "130"], a: 1 },
    { q: ["«Орлеанская дева» — это…", "«Orlean qizi» — bu…"], o: [["Жанна д'Арк", "Janna d'Ark"], ["Алиенора", "Aliyenora"], ["Изабелла", "Izabella"], ["Бланка", "Blanka"]], a: 0 },
    { q: ["Последний английский город во Франции:", "Fransiyadagi so'nggi ingliz shahri:"], o: [["Бордо", "Bordo"], ["Руан", "Ruan"], ["Кале", "Kale"], ["Орлеан", "Orlean"]], a: 2 }
  ],
  cards: [
    { f: ["Длинный лук", "Uzun kamon"], b: ["Оружие английских йоменов", "Ingliz yomenlarining quroli"] },
    { f: ["Жакерия (1358)", "Jakeriya (1358)"], b: ["Крестьянское восстание во Франции", "Fransiyadagi dehqonlar qo'zg'oloni"] }
  ],
  order: [["Креси", "Kresi"], ["Взятие Кале", "Kalening olinishi"], ["Азенкур", "Azenkur"], ["Орлеан", "Orlean"], ["Бордо", "Bordo"]],
  orderTitle: ["События по порядку", "Voqealar tartibi"],
  homework: ["Рассказ от имени участника осады Орлеана.", "Orlean qamali ishtirokchisi nomidan hikoya."]
},
{
  id: 3, num: "3",
  title: ["Завершение объединения Франции и его последствия", "Fransiyaning birlashuvi yakunlanishi va oqibatlari"],
  sub: ["Людовик XI — «Всемирный паук»", "Lyudovik XI — «Olam o'rgimchagi»"],
  slides: [
    { type: "person", name: ["Людовик XI", "Lyudovik XI"], years: "1423–1483", role: ["Король Франции (1461–1483)", "Fransiya qiroli (1461–1483)"], look: { hat: "crown", beard: "none", robe: "#3a2a5a", robe2: "#c0a060", hair: "#3a2a1a" }, facts: [
      ["Прозван «Всемирным пауком» за хитрость и сеть шпионов.", "Ayyorligi va josuslar to'ri uchun «Olam o'rgimchagi» laqabini olgan."],
      ["Воевал не мечом, а деньгами и союзами.", "Qilich bilan emas, pul va ittifoqlar bilan kurashgan."],
      ["Присоединил Бургундию (1477), Анжу, Прованс.", "Burgundiya (1477), Anju, Provansni qo'shib oldi."]
    ]},
    { type: "timeline", title: ["Последние шаги", "So'nggi qadamlar"], events: [
      { y: "1439", t: ["Постоянная армия и постоянный налог — талья", "Doimiy armiya va doimiy soliq — talya"] },
      { y: "1477", t: ["Карл Смелый Бургундский погиб под Нанси; Бургундия — у Франции", "Burgundiyalik Karl Jasur Nansi yonida halok bo'ldi; Burgundiya — Fransiyada"] },
      { y: "1481", t: ["Присоединён Прованс с Марселем", "Marsel bilan Provans qo'shildi"] },
      { y: "1491", t: ["Бретань вошла в состав Франции", "Bretan Fransiya tarkibiga kirdi"] }
    ]},
    { type: "points", title: ["Последствия", "Oqibatlar"], items: [
      { h: ["Абсолютизм", "Absolyutizm"], t: ["Король правит почти без Генеральных штатов.", "Qirol General shtatlarsiz deyarli yakka boshqaradi."] },
      { h: ["Экономика", "Iqtisodiyot"], t: ["Единый рынок, ярмарки в Лионе, рост городов.", "Yagona bozor, Liondagi yarmarkalar, shaharlar o'sishi."] },
      { h: ["Язык", "Til"], t: ["Складывается единый французский язык и нация.", "Yagona fransuz tili va millat shakllanadi."] }
    ]}
  ],
  recap: [
    { h: ["1477", "1477"], t: ["Бургундия присоединена.", "Burgundiya qo'shildi."] },
    { h: ["Талья", "Talya"], t: ["Постоянный налог.", "Doimiy soliq."] }
  ],
  qa: [
    { q: ["Почему Людовика XI называли «пауком»?", "Lyudovik XIni nega «o'rgimchak» deyishgan?"], a: ["Он плёл интриги и сети союзов, побеждая врагов хитростью.", "U fitna va ittifoqlar to'rini to'qib, dushmanlarni ayyorlik bilan yengan."] },
    { q: ["Зачем королю постоянная армия?", "Qirolga doimiy armiya nega kerak?"], a: ["Чтобы не зависеть от феодалов.", "Feodallarga bog'liq bo'lmaslik uchun."] }
  ],
  quiz: [
    { q: ["Карл Смелый правил…", "Karl Jasur hukmronlik qilgan yer…"], o: [["Бургундией", "Burgundiya"], ["Бретанью", "Bretan"], ["Англией", "Angliya"], ["Провансом", "Provans"]], a: 0 },
    { q: ["Последней вошла во Францию…", "Fransiyaga oxirgi bo'lib qo'shilgan…"], o: [["Бретань (1491)", "Bretan (1491)"], ["Нормандия", "Normandiya"], ["Бургундия", "Burgundiya"], ["Прованс", "Provans"]], a: 0 }
  ],
  cards: [
    { f: ["Талья", "Talya"], b: ["Постоянный королевский налог", "Doimiy qirollik solig'i"] },
    { f: ["Централизация", "Markazlashuv"], b: ["Сосредоточение власти в руках короля", "Hokimiyatning qirol qo'lida jamlanishi"] }
  ],
  homework: ["Сравнить Людовика IX и Людовика XI.", "Lyudovik IX va Lyudovik XIni taqqoslash."]
},
{
  id: 4, num: "4",
  title: ["Образование централизованного государства в Англии", "Angliyada markazlashgan davlatning tashkil topishi"],
  sub: ["От Вильгельма Завоевателя до парламента", "Vilgelm Istilochidan parlamentgacha"],
  slides: [
    { type: "timeline", title: ["Этапы", "Bosqichlar"], events: [
      { y: "1066", t: ["Нормандский герцог Вильгельм победил при Гастингсе", "Normand gersogi Vilgelm Gastings yonida g'alaba qozondi"] },
      { y: "1086", t: ["«Книга Страшного суда» — перепись всех земель и людей", "«Qiyomat kitobi» — barcha yer va odamlar ro'yxati"] },
      { y: "1154–1189", t: ["Генрих II Плантагенет: суд присяжных, щитовые деньги вместо службы", "Genrix II Plantagenet: qasamyodlilar sudi, xizmat o'rniga qalqon puli"] },
      { y: "1215", t: ["Великая хартия вольностей ограничила власть короля", "Erkinliklar buyuk xartiyasi qirol hokimiyatini chekladi"] },
      { y: "1265", t: ["Первый парламент (Симон де Монфор)", "Birinchi parlament (Simon de Monfor)"] }
    ]},
    { type: "relic", kind: "muhr", name: ["Великая хартия вольностей", "Erkinliklar buyuk xartiyasi"], what: ["Magna Carta, 15 июня 1215", "Magna Carta, 1215-yil 15-iyun"], facts: [
      ["Бароны заставили Иоанна Безземельного приложить печать на лугу Раннимид.", "Baronlar Ioann Yersizni Rannimid o'tloqida muhr bosishga majbur qildi."],
      ["63 статьи: нельзя арестовать свободного человека без суда равных.", "63 modda: erkin odamni tengdoshlar sudisiz hibsga olib bo'lmaydi."],
      ["Новые налоги — только с согласия совета баронов.", "Yangi soliqlar — faqat baronlar kengashi roziligi bilan."]
    ]},
    { type: "pyramid", title: ["Парламент Англии", "Angliya parlamenti"], items: [
      { h: ["Король", "Qirol"], t: ["Созывает парламент", "Parlamentni chaqiradi"] },
      { h: ["Палата лордов", "Lordlar palatasi"], t: ["Бароны и епископы", "Baronlar va episkoplar"] },
      { h: ["Палата общин", "Jamoalar palatasi"], t: ["Рыцари графств и горожане", "Grafliklar ritsarlari va shaharliklar"] }
    ]}
  ],
  recap: [
    { h: ["1215", "1215"], t: ["Великая хартия.", "Buyuk xartiya."] },
    { h: ["1265", "1265"], t: ["Первый парламент.", "Birinchi parlament."] }
  ],
  qa: [
    { q: ["Почему хартия важна и сегодня?", "Xartiya bugun ham nega muhim?"], a: ["Она заложила идею: закон выше правителя.", "U g'oyani asosladi: qonun hukmdordan ustun."] },
    { q: ["Зачем Вильгельм провёл перепись?", "Vilgelm nega ro'yxat o'tkazdi?"], a: ["Чтобы знать, сколько налогов и воинов можно получить.", "Qancha soliq va askar olish mumkinligini bilish uchun."] }
  ],
  quiz: [
    { q: ["Великая хартия вольностей подписана в…", "Erkinliklar buyuk xartiyasi imzolangan yil…"], o: ["1066", "1215", "1265", "1302"], a: 1 },
    { q: ["Палата общин состояла из…", "Jamoalar palatasi kimlardan iborat edi?"], o: [["рыцарей и горожан", "ritsar va shaharliklar"], ["епископов", "episkoplar"], ["баронов", "baronlar"], ["крестьян", "dehqonlar"]], a: 0 }
  ],
  cards: [
    { f: ["Суд присяжных", "Qasamyodlilar sudi"], b: ["Введён Генрихом II", "Genrix II joriy qilgan"] },
    { f: ["Парламент", "Parlament"], b: ["Сословное собрание Англии, с 1265 г.", "Angliyaning tabaqaviy yig'ini, 1265-yildan"] }
  ],
  homework: ["Выписать 3 главные статьи Великой хартии.", "Buyuk xartiyaning 3 asosiy moddasini yozish."]
},
{
  id: 5, num: "5",
  title: ["Англия в XIV–XV веках", "XIV–XV asrlarda Angliya"],
  sub: ["Восстание Уота Тайлера и Война Алой и Белой розы", "Uot Tayler qo'zg'oloni va Qizil va Oq atirgullar urushi"],
  slides: [
    { type: "person", name: ["Уот Тайлер", "Uot Tayler"], years: "? – 1381", role: ["Вождь крестьянского восстания", "Dehqonlar qo'zg'oloni rahbari"], look: { hat: "hood", beard: "short", robe: "#6a5a3a", robe2: "#3a2a1a", hair: "#4a3020", beardColor: "#4a3020" }, facts: [
      ["1381: восстание против подушного налога после «Чёрной смерти».", "1381: «Qora o'lim»dan keyin jon boshi solig'iga qarshi qo'zg'olon."],
      ["Проповедник Джон Болл: «Когда Адам пахал, а Ева пряла, кто был дворянином?»", "Voiz Jon Bol: «Odam ato yer haydab, Momo Havo ip yigirganda kim zodagon edi?»"],
      ["Повстанцы вошли в Лондон; Тайлер убит на переговорах с королём Ричардом II.", "Qo'zg'olonchilar Londonga kirdi; Tayler qirol Richard II bilan muzokarada o'ldirildi."]
    ]},
    { type: "timeline", title: ["Война роз (1455–1485)", "Atirgullar urushi (1455–1485)"], events: [
      { y: "1455", t: ["Ланкастеры (алая роза) против Йорков (белая роза)", "Lankasterlar (qizil atirgul) Yorklarga (oq atirgul) qarshi"] },
      { y: "1461", t: ["Эдуард IV Йорк — король", "Eduard IV York — qirol"] },
      { y: "1483", t: ["Ричард III захватил трон", "Richard III taxtni egalladi"] },
      { y: "1485", t: ["Битва при Босворте: Генрих Тюдор победил; объединил розы", "Bosvort jangi: Genrix Tyudor g'olib; atirgullarni birlashtirdi"] }
    ]},
    { type: "points", title: ["Итоги", "Natijalar"], items: [
      { h: ["Знать", "Zodagonlar"], t: ["Старая феодальная знать погибла в войнах.", "Eski feodal zodagonlar urushlarda qirilib ketdi."] },
      { h: ["Тюдоры", "Tyudorlar"], t: ["Генрих VII укрепил королевскую власть.", "Genrix VII qirol hokimiyatini mustahkamladi."] },
      { h: ["Крестьяне", "Dehqonlar"], t: ["Крепостное право в Англии исчезло к XV в.", "XV asrga kelib Angliyada krepostnoylik yo'qoldi."] }
    ]}
  ],
  recap: [
    { h: ["1381", "1381"], t: ["Восстание Уота Тайлера.", "Uot Tayler qo'zg'oloni."] },
    { h: ["1485", "1485"], t: ["Начало Тюдоров.", "Tyudorlar boshlanishi."] }
  ],
  qa: [
    { q: ["Почему война названа «войной роз»?", "Urush nega «atirgullar urushi» deb atalgan?"], a: ["На гербах Ланкастеров — алая роза, Йорков — белая.", "Lankasterlar gerbida qizil, Yorklarnikida oq atirgul bo'lgan."] },
    { q: ["Чего добивались крестьяне в 1381 г.?", "1381-yilda dehqonlar nimani talab qildi?"], a: ["Отмены крепостной зависимости и налогов.", "Krepostnoy qaramlik va soliqlarni bekor qilishni."] }
  ],
  quiz: [
    { q: ["Символ Ланкастеров:", "Lankasterlar ramzi:"], o: [["Алая роза", "Qizil atirgul"], ["Белая роза", "Oq atirgul"], ["Лев", "Sher"], ["Лилия", "Nilufar"]], a: 0 },
    { q: ["Первый король династии Тюдоров:", "Tyudorlar sulolasining birinchi qiroli:"], o: [["Ричард III", "Richard III"], ["Генрих VII", "Genrix VII"], ["Эдуард IV", "Eduard IV"], ["Генрих II", "Genrix II"]], a: 1 }
  ],
  cards: [
    { f: ["Джон Болл", "Jon Bol"], b: ["Проповедник равенства, 1381", "Tenglik voizi, 1381"] },
    { f: ["Босворт", "Bosvort"], b: ["Битва 1485 г.", "1485-yilgi jang"] }
  ],
  homework: ["Нарисовать гербы двух домов.", "Ikki sulola gerbini chizish."]
},
{
  id: 6, num: "6",
  title: ["Социально-политическая и экономическая жизнь Германии", "Germaniyada ijtimoiy-siyosiy va iqtisodiy hayot"],
  sub: ["Раздробленность, Золотая булла и Ганза", "Tarqoqlik, Oltin bulla va Ganza"],
  slides: [
    { type: "points", title: ["Почему Германия раздроблена", "Germaniya nega tarqoq"], items: [
      { h: ["Италия", "Italiya"], t: ["Императоры тратили силы на походы в Италию.", "Imperatorlar kuchini Italiyaga yurishlarga sarfladi."] },
      { h: ["Князья", "Knyazlar"], t: ["Около 300 княжеств и вольных городов.", "300 ga yaqin knyazlik va erkin shaharlar."] },
      { h: ["Выборный трон", "Saylanadigan taxt"], t: ["Князья выбирали слабого императора.", "Knyazlar zaif imperatorni saylashgan."] }
    ]},
    { type: "relic", kind: "muhr", name: ["Золотая булла", "Oltin bulla"], what: ["Карл IV, 1356", "Karl IV, 1356"], facts: [
      ["Названа по золотой печати на документе.", "Hujjatdagi oltin muhr nomi bilan atalgan."],
      ["Императора избирают 7 курфюрстов: 3 архиепископа и 4 светских князя.", "Imperatorni 7 kurfyurst saylaydi: 3 arxiyepiskop va 4 dunyoviy knyaz."],
      ["Закрепила раздробленность Германии на века.", "Germaniya tarqoqligini asrlarga mustahkamladi."]
    ]},
    { type: "map", title: ["Ганзейский союз", "Ganza ittifoqi"], steps: [
      { view: [-2, 48, 32, 62], year: "XIII–XV", text: ["Союз около 200 торговых городов во главе с Любеком.", "Lyubek boshchiligidagi 200 ga yaqin savdo shaharlari ittifoqi."], marks: [{ c: "lyubek", t: ["Любек — столица Ганзы", "Lyubek — Ganza poytaxti"] }, { c: "gamburg", t: ["Гамбург", "Gamburg"] }] },
      { view: [-2, 48, 32, 62], year: "XIV", text: ["Конторы Ганзы: Лондон, Брюгге, Берген, Новгород.", "Ganza idoralari: London, Brugge, Bergen, Novgorod."], routes: [["london", "brugge", "lyubek", "novgorod"]] }
    ]}
  ],
  recap: [
    { h: ["1356", "1356"], t: ["Золотая булла.", "Oltin bulla."] },
    { h: ["Ганза", "Ganza"], t: ["Союз торговых городов.", "Savdo shaharlari ittifoqi."] }
  ],
  qa: [
    { q: ["Кто такие курфюрсты?", "Kurfyurstlar kimlar?"], a: ["Князья-выборщики императора.", "Imperatorni saylovchi knyazlar."] },
    { q: ["Чем торговала Ганза?", "Ganza nima bilan savdo qilgan?"], a: ["Сукно, рыба, меха, воск, зерно, лес.", "Movut, baliq, mo'yna, mum, don, yog'och."] }
  ],
  quiz: [
    { q: ["Сколько курфюрстов по Золотой булле?", "Oltin bullaga ko'ra nechta kurfyurst?"], o: ["3", "5", "7", "12"], a: 2 },
    { q: ["Столица Ганзы:", "Ganza poytaxti:"], o: [["Любек", "Lyubek"], ["Кёльн", "Kyoln"], ["Прага", "Praga"], ["Вена", "Vena"]], a: 0 }
  ],
  cards: [
    { f: ["Курфюрст", "Kurfyurst"], b: ["Князь-выборщик", "Saylovchi knyaz"] },
    { f: ["Габсбурги", "Gabsburglar"], b: ["Династия императоров с 1438 г.", "1438-yildan imperatorlar sulolasi"] }
  ],
  homework: ["Найти на карте 5 городов Ганзы.", "Xaritada Ganzaning 5 shahrini topish."]
},
{
  id: 7, num: "7",
  title: ["Италия: города-республики и государство пап", "Italiya: shahar-respublikalar va Rim papasi davlati"],
  sub: ["Венеция, Генуя, Флоренция", "Venetsiya, Genuya, Florensiya"],
  slides: [
    { type: "map", title: ["Италия XIV–XV вв.", "XIV–XV asrlar Italiyasi"], steps: [
      { view: [5, 36, 20, 47.5], year: "XIV", text: ["Единого государства нет: республики, герцогства, Папская область, Неаполитанское королевство.", "Yagona davlat yo'q: respublikalar, gersogliklar, Papa viloyati, Neapol qirolligi."], marks: [{ c: "venetsiya", t: ["Венеция", "Venetsiya"] }, { c: "genuya", t: ["Генуя", "Genuya"] }, { c: "florensiya", t: ["Флоренция", "Florensiya"] }, { c: "milan", t: ["Милан", "Milan"] }, { c: "rim", t: ["Папская область", "Papa viloyati"] }, { c: "neapol", t: ["Неаполь", "Neapol"] }] },
      { view: [5, 28, 40, 47.5], year: "XIV–XV", text: ["Венеция и Генуя торгуют с Востоком через Средиземное и Чёрное моря.", "Venetsiya va Genuya O'rta yer va Qora dengiz orqali Sharq bilan savdo qiladi."], routes: [["venetsiya", "konstantinopol", "aleppo"], ["genuya", "iskandariya"]] }
    ]},
    { type: "relic", kind: "tanga", name: ["Золотой флорин", "Oltin florin"], what: ["Флоренция, 1252", "Florensiya, 1252"], facts: [
      ["3,5 г чистого золота — главная валюта Европы.", "3,5 g sof oltin — Yevropaning asosiy valyutasi."],
      ["Банкиры Медичи имели отделения от Лондона до Женевы.", "Medichi bankirlari Londondan Jenevagacha bo'limlarga ega edi."],
      ["Козимо и Лоренцо Великолепный Медичи — покровители искусства.", "Kozimo va Lorenso Muhtasham Medichi — san'at homiylari."]
    ]},
    { type: "points", title: ["Устройство Венеции", "Venetsiya tuzumi"], items: [
      { h: ["Дож", "Doj"], t: ["Пожизненно избираемый глава республики.", "Umrbod saylanadigan respublika boshlig'i."] },
      { h: ["Большой совет", "Katta kengash"], t: ["Богатые купеческие семьи.", "Boy savdogar oilalar."] },
      { h: ["Флот", "Flot"], t: ["Арсенал строил галеру за день.", "Arsenal bir kunda galera qurgan."] }
    ]}
  ],
  recap: [
    { h: ["Флорин", "Florin"], t: ["Золотая монета Флоренции.", "Florensiya oltin tangasi."] },
    { h: ["Дож", "Doj"], t: ["Глава Венеции.", "Venetsiya boshlig'i."] }
  ],
  qa: [
    { q: ["Почему разбогатели итальянские города?", "Italiya shaharlari nega boyidi?"], a: ["Посредническая торговля с Востоком, ремёсла, банки.", "Sharq bilan vositachilik savdosi, hunarmandchilik, banklar."] },
    { q: ["Почему Италия не объединилась?", "Italiya nega birlashmadi?"], a: ["Соперничество городов, папство и вмешательство соседей.", "Shaharlar raqobati, papalik va qo'shnilar aralashuvi."] }
  ],
  quiz: [
    { q: ["Глава Венеции:", "Venetsiya boshlig'i:"], o: [["Дож", "Doj"], ["Консул", "Konsul"], ["Курфюрст", "Kurfyurst"], ["Папа", "Papa"]], a: 0 },
    { q: ["Знаменитые банкиры Флоренции:", "Florensiyaning mashhur bankirlari:"], o: [["Габсбурги", "Gabsburglar"], ["Медичи", "Medichi"], ["Тюдоры", "Tyudorlar"], ["Капетинги", "Kapetinglar"]], a: 1 }
  ],
  cards: [
    { f: ["Галера", "Galera"], b: ["Гребное военное судно", "Eshkakli harbiy kema"] },
    { f: ["Папская область", "Papa viloyati"], b: ["Государство римского папы", "Rim papasi davlati"] }
  ],
  homework: ["Сравнить Венецию и Флоренцию.", "Venetsiya va Florensiyani taqqoslash."]
},
{
  id: 8, num: "8",
  title: ["Страны Пиренейского полуострова: Испания и Португалия", "Pireney yarimoroli: Ispaniya va Portugaliya"],
  sub: ["Реконкиста (718–1492)", "Rekonkista (718–1492)"],
  slides: [
    { type: "map", title: ["Реконкиста", "Rekonkista"], steps: [
      { view: [-11, 35, 5, 44.5], year: "711–718", text: ["Арабы (мавры) заняли почти весь полуостров; Кордова — центр Аль-Андалуса.", "Arablar (mavrlar) deyarli butun yarimorolni egalladi; Kordova — Al-Andalus markazi."], marks: [{ c: "kordova", t: ["Кордовский халифат", "Kordova xalifaligi"] }] },
      { view: [-11, 35, 5, 44.5], year: "1085–1248", text: ["Христиане берут Толедо (1085), Кордову (1236), Севилью (1248).", "Xristianlar Toledo (1085), Kordova (1236), Sevilya (1248)ni oladi."], battles: [{ c: "kordova" }, { c: "sevilya" }] },
      { view: [-11, 35, 5, 44.5], year: "1492", text: ["Пала Гранада — последний эмират. Реконкиста завершена.", "Granada — so'nggi amirlik quladi. Rekonkista yakunlandi."], battles: [{ c: "granada" }], marks: [{ c: "madrid", t: ["Кастилия", "Kastiliya"] }, { c: "lissabon", t: ["Португалия", "Portugaliya"] }] }
    ]},
    { type: "timeline", title: ["Рождение Испании", "Ispaniyaning tug'ilishi"], events: [
      { y: "1469", t: ["Брак Изабеллы Кастильской и Фердинанда Арагонского", "Kastiliyalik Izabella va Aragonlik Ferdinand nikohi"] },
      { y: "1479", t: ["Кастилия и Арагон объединены — Испания", "Kastiliya va Aragon birlashdi — Ispaniya"] },
      { y: "1492", t: ["Взятие Гранады; изгнание евреев; путешествие Колумба", "Granadaning olinishi; yahudiylarni quvish; Kolumb sayohati"] }
    ]},
    { type: "relic", kind: "kema", name: ["Каравелла", "Karavella"], what: ["Португалия, XV в.", "Portugaliya, XV asr"], facts: [
      ["Принц Генрих Мореплаватель открыл школу мореходов в Сагрише.", "Shahzoda Genrix Dengizchi Sagrishda dengizchilar maktabini ochdi."],
      ["Косые паруса позволяли идти против ветра.", "Qiyshiq yelkanlar shamolga qarshi suzish imkonini berdi."],
      ["Португальцы шли вдоль Африки за золотом и пряностями.", "Portugallar oltin va ziravor uchun Afrika bo'ylab suzdi."]
    ]}
  ],
  recap: [
    { h: ["1492", "1492"], t: ["Конец Реконкисты.", "Rekonkista yakuni."] },
    { h: ["1479", "1479"], t: ["Объединение Испании.", "Ispaniyaning birlashuvi."] }
  ],
  qa: [
    { q: ["Что такое Реконкиста?", "Rekonkista nima?"], a: ["«Отвоевание» христианами земель полуострова у мусульман.", "Xristianlarning yarimorol yerlarini musulmonlardan «qaytarib olishi»."] },
    { q: ["Что оставили мавры Испании?", "Mavrlar Ispaniyaga nima qoldirdi?"], a: ["Альгамбру, мечеть Кордовы, науку, орошение, апельсины и рис.", "Alhambra, Kordova masjidi, ilm, sug'orish, apelsin va guruch."] }
  ],
  quiz: [
    { q: ["Последний мусульманский эмират:", "So'nggi musulmon amirligi:"], o: [["Кордова", "Kordova"], ["Толедо", "Toledo"], ["Гранада", "Granada"], ["Севилья", "Sevilya"]], a: 2 },
    { q: ["Брак, объединивший Испанию:", "Ispaniyani birlashtirgan nikoh:"], o: [["Изабелла и Фердинанд", "Izabella va Ferdinand"], ["Карл и Мария", "Karl va Mariya"], ["Генрих и Анна", "Genrix va Anna"], ["Филипп и Бланка", "Filipp va Blanka"]], a: 0 }
  ],
  cards: [
    { f: ["Аль-Андалус", "Al-Andalus"], b: ["Мусульманская Испания", "Musulmon Ispaniya"] },
    { f: ["Альгамбра", "Alhambra"], b: ["Дворец эмиров Гранады", "Granada amirlari saroyi"] }
  ],
  homework: ["Описать Альгамбру по фото.", "Alhambrani surat bo'yicha tasvirlash."]
},
{
  id: 9, num: "9",
  title: ["Социально-политическая жизнь в русских княжествах", "Rus knyazliklarida ijtimoiy-siyosiy hayot"],
  sub: ["От раздробленности к Московскому государству", "Tarqoqlikdan Moskva davlatigacha"],
  slides: [
    { type: "timeline", title: ["Главные события", "Asosiy voqealar"], events: [
      { y: "1237–1240", t: ["Нашествие Батыя: пали Рязань, Владимир, Киев", "Botu bosqini: Ryazan, Vladimir, Kiyev quladi"] },
      { y: "1240, 1242", t: ["Александр Невский разбил шведов на Неве и рыцарей на Чудском озере", "Aleksandr Nevskiy shvedlarni Nevada, ritsarlarni Chud ko'lida yengdi"] },
      { y: "1325–1340", t: ["Иван Калита: Москва — центр, туда переезжает митрополит", "Ivan Kalita: Moskva — markaz, mitropolit u yerga ko'chadi"] },
      { y: "1380", t: ["Куликовская битва: Дмитрий Донской разбил Мамая", "Kulikovo jangi: Dmitriy Donskoy Mamayni yengdi"] },
      { y: "1480", t: ["Стояние на Угре — конец зависимости от Орды; Иван III — «государь всея Руси»", "Ugra daryosida turish — O'rdaga qaramlik tugadi; Ivan III — «butun Rus hukmdori»"] }
    ]},
    { type: "battle", title: ["Куликовская битва", "Kulikovo jangi"], year: ["8 сентября 1380", "1380-yil 8-sentabr"], place: ["Поле у Дона", "Don yonidagi dala"], terrain: "river",
      a: { n: ["Дмитрий Донской", "Dmitriy Donskoy"], c: "gold", k: "inf" }, b: { n: ["Мамай", "Mamay"], c: "red", k: "cav" },
      phases: [
        { t: ["Русские перешли Дон и встали полками; в дубраве спрятан засадный полк.", "Ruslar Donni kechib o'tib polklarga tizildi; eman o'rmonida pistirma polki yashiringan."], a: [[45, 20], [40, 45], [45, 70], [20, 90]], b: [[150, 20], [155, 45], [150, 70]] },
        { t: ["Конница Мамая прорвала левый фланг.", "Mamay otliqlari chap qanotni yorib o'tdi."], a: [[60, 20], [55, 45], [50, 80], [20, 90]], b: [[75, 20], [80, 45], [65, 75]], fx: "clash" },
        { t: ["Удар засадного полка в спину — войско Мамая бежит.", "Pistirma polki orqadan zarba berdi — Mamay qo'shini qochadi."], a: [[90, 20], [85, 45], [80, 70], [90, 88]], b: [[165, 20], null, [170, 70]], fx: "fleeB" }
      ]
    },
    { type: "person", name: ["Иван III", "Ivan III"], years: "1440–1505", role: ["Великий князь Московский", "Moskva buyuk knyazi"], look: { hat: "fur", beard: "long", robe: "#7a1f2a", robe2: "#d4af37", hair: "#3a2a1a", beardColor: "#4a3a2a" }, facts: [
      ["Присоединил Новгород (1478) и Тверь (1485).", "Novgorod (1478) va Tver (1485)ni qo'shib oldi."],
      ["1480: освободил Русь от ордынской зависимости.", "1480: Rusni O'rda qaramligidan ozod qildi."],
      ["Судебник 1497 г.; герб — двуглавый орёл.", "1497-yilgi Sudebnik; gerb — ikki boshli burgut."]
    ]}
  ],
  recap: [
    { h: ["1380", "1380"], t: ["Куликовская битва.", "Kulikovo jangi."] },
    { h: ["1480", "1480"], t: ["Стояние на Угре.", "Ugrada turish."] }
  ],
  qa: [
    { q: ["Почему возвысилась Москва?", "Moskva nega yuksaldi?"], a: ["Удобное положение, умные князья, поддержка церкви, союз с Ордой.", "Qulay joylashuv, oqil knyazlar, cherkov madadi, O'rda bilan ittifoq."] },
    { q: ["Что такое ярлык?", "Yorliq nima?"], a: ["Грамота хана на право княжить.", "Knyazlik qilish huquqi haqidagi xon yorlig'i."] }
  ],
  quiz: [
    { q: ["Кто победил на Куликовом поле?", "Kulikovo maydonida kim g'olib bo'ldi?"], o: [["Дмитрий Донской", "Dmitriy Donskoy"], ["Мамай", "Mamay"], ["Иван III", "Ivan III"], ["Батый", "Botu"]], a: 0 },
    { q: ["Конец зависимости от Орды:", "O'rdaga qaramlik tugashi:"], o: ["1240", "1380", "1480", "1505"], a: 2 }
  ],
  cards: [
    { f: ["Ярлык", "Yorliq"], b: ["Ханская грамота на княжение", "Knyazlikka xon yorlig'i"] },
    { f: ["Судебник 1497", "1497-yil Sudebnigi"], b: ["Свод законов Ивана III", "Ivan III qonunlar to'plami"] }
  ],
  homework: ["Почему Москва, а не Тверь?", "Nega Tver emas, Moskva?"]
},
{
  id: 10, num: "10",
  title: ["Балканские страны, Центральная и Восточная Европа", "Bolqon mamlakatlari, Markaziy va Sharqiy Yevropa"],
  sub: ["Сербия, Болгария, Чехия, Польша, Венгрия", "Serbiya, Bolgariya, Chexiya, Polsha, Vengriya"],
  slides: [
    { type: "map", title: ["Османы на Балканах", "Bolqondagi usmonlilar"], steps: [
      { view: [12, 38, 32, 55], year: "1389", text: ["Косово поле: османы разбили сербов.", "Kosovo maydoni: usmonlilar serblarni yengdi."], battles: [{ c: "kosovo" }] },
      { view: [12, 38, 32, 55], year: "1396", text: ["Болгария стала частью Османской державы.", "Bolgariya Usmonlilar davlatiga qo'shildi."], marks: [{ c: "sofiya", t: ["Болгария", "Bolgariya"] }] },
      { view: [12, 38, 32, 55], year: "1526", text: ["Мохач: пала Венгрия.", "Moxach: Vengriya quladi."], marks: [{ c: "budapesht", t: ["Венгрия", "Vengriya"] }] }
    ]},
    { type: "battle", title: ["Грюнвальдская битва", "Gryunvald jangi"], year: ["15 июля 1410", "1410-yil 15-iyul"], place: ["Пруссия", "Prussiya"], terrain: "steppe",
      a: { n: ["Польша и Литва", "Polsha va Litva"], c: "gold", k: "cav" }, b: { n: ["Тевтонский орден", "Tevton ordeni"], c: "red", k: "cav" },
      phases: [
        { t: ["Войско Ягайло и Витовта (с татарами и смоленскими полками) против рыцарей ордена.", "Yagaylo va Vitovt qo'shini (tatarlar va Smolensk polklari bilan) orden ritsarlariga qarshi."], a: [[40, 20], [35, 45], [40, 70]], b: [[150, 25], [155, 50], [150, 75]] },
        { t: ["Литовцы ложно отступили, смоленские полки устояли.", "Litvaliklar yolg'ondan chekindi, Smolensk polklari bardosh berdi."], a: [[70, 20], [60, 45], [30, 75]], b: [[90, 25], [85, 50], [60, 75]], fx: "clash" },
        { t: ["Магистр Ульрих фон Юнгинген убит, орден разгромлен.", "Magistr Ulrix fon Yungingen o'ldirildi, orden tor-mor etildi."], a: [[100, 25], [95, 50], [90, 75]], b: [[170, 25], null, null], fx: "fleeB" }
      ]
    },
    { type: "person", name: ["Ян Гус", "Yan Gus"], years: "1369–1415", role: ["Чешский реформатор, ректор Пражского университета", "Chex islohotchisi, Praga universiteti rektori"], look: { hat: "scholar", beard: "long", robe: "#2a2a2a", robe2: "#6a6a6a", hair: "#3a2a1a", beardColor: "#3a2a1a" }, facts: [
      ["Критиковал богатство церкви и продажу индульгенций.", "Cherkov boyligi va indulgensiya sotilishini tanqid qildi."],
      ["Проповедовал на чешском языке.", "Chex tilida va'z qildi."],
      ["Сожжён в Констанце (1415) — началась Гуситская война (1419–1434).", "Konstansda yoqildi (1415) — Gusitlar urushi boshlandi (1419–1434)."]
    ]}
  ],
  recap: [
    { h: ["1389", "1389"], t: ["Косово поле.", "Kosovo maydoni."] },
    { h: ["1410", "1410"], t: ["Грюнвальд.", "Gryunvald."] }
  ],
  qa: [
    { q: ["Почему Польша и Литва объединились?", "Polsha va Litva nega birlashdi?"], a: ["Против общего врага — Тевтонского ордена (Кревская уния 1385).", "Umumiy dushman — Tevton ordeniga qarshi (1385-yil Krevo uniyasi)."] },
    { q: ["Чего требовали гуситы?", "Gusitlar nimani talab qilgan?"], a: ["Бедной церкви, богослужения на чешском, ухода немецкой знати.", "Kambag'al cherkov, chex tilida ibodat, nemis zodagonlarining ketishi."] }
  ],
  quiz: [
    { q: ["Битва на Косовом поле:", "Kosovo maydonidagi jang:"], o: ["1380", "1389", "1410", "1453"], a: 1 },
    { q: ["Ян Гус был из…", "Yan Gus qayerdan edi?"], o: [["Чехии", "Chexiya"], ["Польши", "Polsha"], ["Сербии", "Serbiya"], ["Венгрии", "Vengriya"]], a: 0 }
  ],
  cards: [
    { f: ["Уния", "Uniya"], b: ["Союз государств", "Davlatlar ittifoqi"] },
    { f: ["Тевтонский орден", "Tevton ordeni"], b: ["Немецкий рыцарский орден", "Nemis ritsarlik ordeni"] }
  ],
  homework: ["Карта: страны, завоёванные османами.", "Xarita: usmonlilar bosib olgan mamlakatlar."]
}
);
