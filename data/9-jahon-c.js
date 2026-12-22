// 9-sinf. Jahon tarixi — IV–V bob: 1800–1870-yillarda Yevropa, Amerika, Osiyo va Afrika
COURSES["9-jahon"].topics.push(
{
  id: 21, num: "21",
  title: ["Расцвет Великобритании", "Buyuk Britaniyaning gullashi"],
  sub: ["«Мастерская мира» и Викторианская эпоха", "«Dunyo ustaxonasi» va Viktoriya davri"],
  slides: [
    { type: "timeline", title: ["Промышленный переворот", "Sanoat to'ntarishi"], events: [
      { y: "1764", t: ["Прялка «Дженни» Харгривса", "Xargrivsning «Jenni» charxi"] },
      { y: "1784", t: ["Паровая машина Джеймса Уатта на фабриках", "Jeyms Uattning bug' mashinasi fabrikalarda"] },
      { y: "1825", t: ["Первая железная дорога Стефенсона", "Stefensonning birinchi temir yo'li"] },
      { y: "1832", t: ["Избирательная реформа: голос получили средние слои", "Saylov islohoti: o'rta qatlamlar ovoz oldi"] },
      { y: "1837–1901", t: ["Королева Виктория", "Qirolicha Viktoriya"] },
      { y: "1851", t: ["Всемирная выставка в Хрустальном дворце", "Billur saroydagi Butunjahon ko'rgazmasi"] }
    ]},
    { type: "relic", kind: "arava", name: ["Паровоз «Ракета»", "«Raketa» parovozi"], what: ["Джордж Стефенсон, 1829", "Jorj Stefenson, 1829"], facts: [
      ["Развивал скорость до 47 км/ч — фантастика для того времени.", "Soatiga 47 km gacha tezlik — o'sha davr uchun fantastika."],
      ["К 1870 г. в Британии — более 20 000 км железных дорог.", "1870-yilga kelib Britaniyada 20 000 km dan ortiq temir yo'l."],
      ["Британия давала половину мирового чугуна и угля.", "Britaniya jahon cho'yani va ko'mirining yarmini bergan."]
    ]},
    { type: "points", title: ["Общество", "Jamiyat"], items: [
      { h: ["Чартизм", "Chartizm"], t: ["Рабочие требовали всеобщего избирательного права (1838–1848).", "Ishchilar umumiy saylov huquqini talab qilgan (1838–1848)."] },
      { h: ["Тред-юнионы", "Tred-yunionlar"], t: ["Профсоюзы добивались 10-часового рабочего дня.", "Kasaba uyushmalari 10 soatlik ish kunini talab qilgan."] },
      { h: ["Свобода торговли", "Erkin savdo"], t: ["1846: отмена «хлебных законов».", "1846: «g'alla qonunlari» bekor qilindi."] }
    ]}
  ],
  recap: [
    { h: ["1825", "1825"], t: ["Первая железная дорога.", "Birinchi temir yo'l."] },
    { h: ["1851", "1851"], t: ["Всемирная выставка.", "Butunjahon ko'rgazma."] }
  ],
  qa: [
    { q: ["Почему промышленный переворот начался в Англии?", "Sanoat to'ntarishi nega Angliyada boshlandi?"], a: ["Капиталы колоний, уголь и железо, рабочие руки, свобода предпринимательства.", "Mustamlaka kapitali, ko'mir va temir, ishchi kuchi, tadbirkorlik erkinligi."] },
    { q: ["Что такое «мастерская мира»?", "«Dunyo ustaxonasi» nima?"], a: ["Британия производила больше промышленных товаров, чем весь мир.", "Britaniya butun dunyodan ko'p sanoat mahsuloti ishlab chiqargan."] }
  ],
  quiz: [
    { q: ["Изобретатель универсальной паровой машины:", "Universal bug' mashinasi ixtirochisi:"], o: [["Уатт", "Uatt"], ["Стефенсон", "Stefenson"], ["Харгривс", "Xargrivs"], ["Фултон", "Fulton"]], a: 0 },
    { q: ["Движение рабочих за избирательное право:", "Ishchilarning saylov huquqi uchun harakati:"], o: [["Чартизм", "Chartizm"], ["Луддизм", "Luddizm"], ["Якобинство", "Yakobinlik"], ["Гуманизм", "Gumanizm"]], a: 0 }
  ],
  cards: [
    { f: ["Промышленный переворот", "Sanoat to'ntarishi"], b: ["Переход от ручного труда к машинному", "Qo'l mehnatidan mashina mehnatiga o'tish"] },
    { f: ["Луддиты", "Luddchilar"], b: ["Рабочие, ломавшие машины", "Mashinalarni sindirgan ishchilar"] }
  ],
  homework: ["Как паровоз изменил жизнь людей?", "Parovoz odamlar hayotini qanday o'zgartirdi?"]
},
{
  id: 22, num: "22",
  title: ["Франция в эпоху революций и империй", "Inqiloblar va imperiyalar davrida Fransiya"],
  sub: ["От Наполеона I до Наполеона III", "Napoleon I dan Napoleon III gacha"],
  slides: [
    { type: "person", name: ["Наполеон Бонапарт", "Napoleon Bonapart"], years: "1769–1821", role: ["Император французов (1804–1815)", "Fransuzlar imperatori (1804–1815)"], look: { hat: "none", beard: "none", robe: "#1f2a5a", robe2: "#d4af37", hair: "#3a2a1a" }, facts: [
      ["Гражданский кодекс 1804 г. — образец законов для многих стран.", "1804-yilgi Fuqarolik kodeksi — ko'p mamlakatlar qonunlari uchun namuna."],
      ["Аустерлиц (1805) — «битва трёх императоров».", "Austerlits (1805) — «uch imperator jangi»."],
      ["Поход в Россию (1812) погубил его армию; умер на острове Святой Елены.", "Rossiyaga yurish (1812) armiyasini halok qildi; Avliyo Yelena orolida vafot etdi."]
    ]},
    { type: "battle", title: ["Битва при Ватерлоо", "Vaterloo jangi"], year: ["18 июня 1815", "1815-yil 18-iyun"], place: ["Бельгия", "Belgiya"], terrain: "steppe",
      a: { n: ["Веллингтон и Блюхер", "Vellington va Blyuxer"], c: "gold", k: "inf" }, b: { n: ["Наполеон", "Napoleon"], c: "red", k: "cav" },
      phases: [
        { t: ["Англичане Веллингтона стоят на гребне холма.", "Vellington inglizlari tepalik qirrasida turibdi."], a: [[45, 25], [40, 50], [45, 75]], b: [[150, 20], [155, 45], [150, 70], [155, 90]] },
        { t: ["Атаки французской кавалерии Нея разбиваются о каре.", "Ney fransuz otliqlari hujumlari karega urilib parchalanadi."], a: [[50, 25], [45, 50], [50, 75]], b: [[75, 20], [80, 45], [75, 70], [140, 90]], fx: "clash" },
        { t: ["С фланга подходят пруссаки Блюхера — гвардия Наполеона отступает. «Сто дней» окончены.", "Qanotdan Blyuxer prussiyaliklari keladi — Napoleon gvardiyasi chekinadi. «Yuz kun» tugadi."], a: [[80, 25], [75, 50], [80, 75], [120, 92]], b: [[170, 20], null, [175, 70], null], fx: "fleeB" }
      ]
    },
    { type: "timeline", title: ["Смена режимов", "Tuzumlar almashinuvi"], events: [
      { y: "1815–1830", t: ["Реставрация Бурбонов", "Burbonlar restavratsiyasi"] },
      { y: "1830", t: ["Июльская революция — Луи-Филипп", "Iyul inqilobi — Lui-Filipp"] },
      { y: "1848", t: ["Вторая республика", "Ikkinchi respublika"] },
      { y: "1852", t: ["Вторая империя Наполеона III", "Napoleon IIIning Ikkinchi imperiyasi"] },
      { y: "1870", t: ["Седан: Наполеон III в плену — Третья республика", "Sedan: Napoleon III asirda — Uchinchi respublika"] }
    ]}
  ],
  recap: [
    { h: ["1804", "1804"], t: ["Империя и Кодекс.", "Imperiya va Kodeks."] },
    { h: ["1815", "1815"], t: ["Ватерлоо.", "Vaterloo."] }
  ],
  qa: [
    { q: ["Почему Наполеон проиграл в России?", "Napoleon Rossiyada nega yutqazdi?"], a: ["Огромные расстояния, сожжённая Москва, зима, партизаны.", "Ulkan masofalar, yondirilgan Moskva, qish, partizanlar."] },
    { q: ["Что осталось от Наполеона?", "Napoleondan nima qoldi?"], a: ["Гражданский кодекс, система управления, лицеи.", "Fuqarolik kodeksi, boshqaruv tizimi, litseylar."] }
  ],
  quiz: [
    { q: ["«Битва трёх императоров»:", "«Uch imperator jangi»:"], o: [["Аустерлиц", "Austerlits"], ["Ватерлоо", "Vaterloo"], ["Бородино", "Borodino"], ["Седан", "Sedan"]], a: 0 },
    { q: ["Третья республика провозглашена в…", "Uchinchi respublika e'lon qilingan yil…"], o: ["1830", "1848", "1852", "1870"], a: 3 }
  ],
  cards: [
    { f: ["«Сто дней»", "«Yuz kun»"], b: ["Возвращение Наполеона в 1815 г.", "1815-yilda Napoleonning qaytishi"] },
    { f: ["Реставрация", "Restavratsiya"], b: ["Возвращение Бурбонов", "Burbonlarning qaytishi"] }
  ],
  order: [["Империя", "Imperiya"], ["Ватерлоо", "Vaterloo"], ["Июльская революция", "Iyul inqilobi"], ["Вторая республика", "Ikkinchi respublika"], ["Седан", "Sedan"]],
  orderTitle: ["Франция 1804–1870", "Fransiya 1804–1870"],
  homework: ["Наполеон — герой или завоеватель?", "Napoleon — qahramonmi yoki bosqinchimi?"]
},
{
  id: 23, num: "23",
  title: ["Борьба за объединение Германии и Италии", "Germaniya va Italiyani birlashtirish uchun kurash"],
  sub: ["«Железом и кровью» и «Тысяча» Гарибальди", "«Temir va qon» va Garibaldining «Mingtalik»i"],
  slides: [
    { type: "person", name: ["Отто фон Бисмарк", "Otto fon Bismark"], years: "1815–1898", role: ["«Железный канцлер» Германии", "Germaniyaning «Temir kansleri»"], look: { hat: "helmet", beard: "none", robe: "#2a2a3a", robe2: "#c0a060", hair: "#d8d2c4", old: true }, facts: [
      ["«Великие вопросы решаются железом и кровью».", "«Buyuk masalalar temir va qon bilan hal qilinadi»."],
      ["Три войны: с Данией (1864), Австрией (1866), Францией (1870–1871).", "Uch urush: Daniya (1864), Avstriya (1866), Fransiya (1870–1871) bilan."],
      ["18 января 1871 г. в Версале провозглашена Германская империя.", "1871-yil 18-yanvarda Versalda Germaniya imperiyasi e'lon qilindi."]
    ]},
    { type: "map", title: ["Объединение Италии", "Italiyaning birlashuvi"], steps: [
      { view: [5, 36, 20, 47.5], year: "1859", text: ["Пьемонт (Кавур) с помощью Франции отвоевал у Австрии Ломбардию.", "Pyemont (Kavur) Fransiya yordamida Avstriyadan Lombardiyani oldi."], marks: [{ c: "turin", t: ["Пьемонт", "Pyemont"] }, { c: "milan", t: ["Ломбардия", "Lombardiya"] }] },
      { view: [5, 36, 20, 47.5], year: "1860", text: ["«Тысяча» Гарибальди освободила Сицилию и Неаполь.", "Garibaldining «Mingtalik»i Sitsiliya va Neapolni ozod qildi."], routes: [["genuya", "neapol"]], battles: [{ c: "neapol" }] },
      { view: [5, 36, 20, 47.5], year: "1861–1870", text: ["1861 — Королевство Италия; 1866 — Венеция; 1870 — Рим — столица.", "1861 — Italiya qirolligi; 1866 — Venetsiya; 1870 — Rim — poytaxt."], marks: [{ c: "venetsiya", t: ["1866", "1866"] }, { c: "rim", t: ["1870", "1870"] }] }
    ]},
    { type: "points", title: ["Германия: этапы", "Germaniya: bosqichlar"], items: [
      { h: ["1834", "1834"], t: ["Таможенный союз германских государств.", "Nemis davlatlari bojxona ittifoqi."] },
      { h: ["1866", "1866"], t: ["Садова: Пруссия разбила Австрию.", "Sadova: Prussiya Avstriyani yengdi."] },
      { h: ["1871", "1871"], t: ["Германская империя, Эльзас и Лотарингия отняты у Франции.", "Germaniya imperiyasi, Elzas va Lotaringiya Fransiyadan olindi."] }
    ]}
  ],
  recap: [
    { h: ["1861", "1861"], t: ["Королевство Италия.", "Italiya qirolligi."] },
    { h: ["1871", "1871"], t: ["Германская империя.", "Germaniya imperiyasi."] }
  ],
  qa: [
    { q: ["Чем объединение Германии отличалось от итальянского?", "Germaniya birlashuvi Italiyanikidan nimasi bilan farq qildi?"], a: ["В Германии — «сверху», войнами Пруссии; в Италии — и сверху (Кавур), и снизу (Гарибальди).", "Germaniyada — «yuqoridan», Prussiya urushlari bilan; Italiyada — yuqoridan (Kavur) ham, pastdan (Garibaldi) ham."] },
    { q: ["Почему Германская империя провозглашена в Версале?", "Germaniya imperiyasi nega Versalda e'lon qilindi?"], a: ["Чтобы унизить побеждённую Францию.", "Yengilgan Fransiyani kamsitish uchun."] }
  ],
  quiz: [
    { q: ["«Железный канцлер»:", "«Temir kansler»:"], o: [["Бисмарк", "Bismark"], ["Кавур", "Kavur"], ["Меттерних", "Metternix"], ["Вильгельм I", "Vilgelm I"]], a: 0 },
    { q: ["Рим стал столицей Италии в…", "Rim Italiya poytaxti bo'lgan yil…"], o: ["1859", "1861", "1866", "1870"], a: 3 }
  ],
  cards: [
    { f: ["Гарибальди", "Garibaldi"], b: ["Народный герой Италии", "Italiya xalq qahramoni"] },
    { f: ["Кавур", "Kavur"], b: ["Премьер Пьемонта", "Pyemont bosh vaziri"] }
  ],
  homework: ["Сравнить Бисмарка и Гарибальди.", "Bismark va Garibaldini taqqoslash."]
},
{
  id: 24, num: "24",
  title: ["Россия: иной путь развития", "Rossiya: boshqacha taraqqiyot yo'li"],
  sub: ["От 1812 года до Великих реформ", "1812-yildan Buyuk islohotlargacha"],
  slides: [
    { type: "timeline", title: ["Главные события", "Asosiy voqealar"], events: [
      { y: "1812", t: ["Отечественная война: Бородино, пожар Москвы", "Vatan urushi: Borodino, Moskva yong'ini"] },
      { y: "1825", t: ["Восстание декабристов", "Dekabristlar qo'zg'oloni"] },
      { y: "1853–1856", t: ["Крымская война — поражение России", "Qrim urushi — Rossiyaning mag'lubiyati"] },
      { y: "1861", t: ["Отмена крепостного права (Александр II)", "Krepostnoylikning bekor qilinishi (Aleksandr II)"] },
      { y: "1865", t: ["Взятие Ташкента генералом Черняевым", "General Chernyayev tomonidan Toshkentning olinishi"] },
      { y: "1867", t: ["Образовано Туркестанское генерал-губернаторство", "Turkiston general-gubernatorligi tuzildi"] }
    ]},
    { type: "map", title: ["Россия в 1812–1868", "1812–1868-yillarda Rossiya"], steps: [
      { view: [20, 40, 80, 60], year: "1812", text: ["Бородино — Москва — бегство Наполеона.", "Borodino — Moskva — Napoleonning qochishi."], battles: [{ c: "borodino" }], routes: [["varshava", "borodino", "moskva"]] },
      { view: [20, 40, 80, 60], year: "1854–1855", text: ["Оборона Севастополя — 349 дней.", "Sevastopol mudofaasi — 349 kun."], battles: [{ c: "sevastopol" }] },
      { view: [20, 34, 80, 60], year: "1865–1868", text: ["Завоевание Средней Азии: Ташкент, Самарканд.", "O'rta Osiyoning bosib olinishi: Toshkent, Samarqand."], battles: [{ c: "toshkent" }, { c: "samarqand" }], routes: [["orenburg", "oqmasjid", "toshkent", "samarqand"]] }
    ]},
    { type: "points", title: ["Великие реформы 1860–1870-х", "1860–1870-yillar Buyuk islohotlari"], items: [
      { h: ["Крестьянская", "Dehqon islohoti"], t: ["23 млн крепостных стали лично свободными, но землю выкупали.", "23 mln krepostnoy shaxsan ozod bo'ldi, ammo yerni sotib olishdi."] },
      { h: ["Земская и судебная", "Zemstvo va sud"], t: ["Местное самоуправление, суд присяжных.", "Mahalliy o'zini o'zi boshqarish, qasamyodlilar sudi."] },
      { h: ["Военная", "Harbiy"], t: ["Всеобщая воинская повинность вместо 25-летней службы.", "25 yillik xizmat o'rniga umumiy harbiy majburiyat."] }
    ]}
  ],
  recap: [
    { h: ["1861", "1861"], t: ["Отмена крепостного права.", "Krepostnoylikning bekor qilinishi."] },
    { h: ["1865", "1865"], t: ["Взятие Ташкента.", "Toshkentning olinishi."] }
  ],
  qa: [
    { q: ["Почему путь России назван «иным»?", "Rossiya yo'li nega «boshqacha» deb ataladi?"], a: ["Реформы шли сверху, при сохранении самодержавия и запоздало.", "Islohotlar yuqoridan, mutlaq monarxiya saqlangan holda va kechikib o'tdi."] },
    { q: ["Чем Крымская война подтолкнула реформы?", "Qrim urushi islohotlarga qanday turtki berdi?"], a: ["Показала отсталость крепостной России.", "Krepostnoy Rossiyaning qoloqligini ko'rsatdi."] }
  ],
  quiz: [
    { q: ["Крепостное право в России отменено в…", "Rossiyada krepostnoylik bekor qilingan yil…"], o: ["1825", "1856", "1861", "1867"], a: 2 },
    { q: ["Ташкент взят в…", "Toshkent olingan yil…"], o: ["1853", "1865", "1868", "1873"], a: 1 }
  ],
  cards: [
    { f: ["Декабристы", "Dekabristlar"], b: ["Дворяне-революционеры 1825 г.", "1825-yilgi zodagon inqilobchilar"] },
    { f: ["Земство", "Zemstvo"], b: ["Местное самоуправление", "Mahalliy o'zini o'zi boshqarish"] }
  ],
  homework: ["Как реформы России отразились на Туркестане?", "Rossiya islohotlari Turkistonga qanday ta'sir qildi?"]
},
{
  id: 25, num: "25",
  title: ["США в 1800–1870 годах: гражданская война и последующее развитие", "1800–1870-yillarda AQSh: fuqarolar urushi va keyingi taraqqiyot"],
  sub: ["На Запад! Север против Юга", "G'arbga! Shimol Janubga qarshi"],
  slides: [
    { type: "map", title: ["Рост США", "AQShning kengayishi"], steps: [
      { view: [-128, 22, -65, 50], year: "1803", text: ["Покупка Луизианы у Франции — территория удвоилась.", "Fransiyadan Luiziananing sotib olinishi — hudud ikki baravar oshdi."], marks: [{ c: "novorlean", t: ["Луизиана", "Luiziana"] }] },
      { view: [-128, 22, -65, 50], year: "1846–1848", text: ["Война с Мексикой: Калифорния, Техас; «золотая лихорадка».", "Meksika bilan urush: Kaliforniya, Texas; «oltin isitmasi»."], marks: [{ c: "sanfransisko", t: ["Калифорния", "Kaliforniya"] }] },
      { view: [-128, 22, -65, 50], year: "1861–1865", text: ["Гражданская война: 23 штата Севера против 11 штатов Юга.", "Fuqarolar urushi: Shimolning 23 shtati Janubning 11 shtatiga qarshi."], battles: [{ c: "getisberg" }], marks: [{ c: "vashington", t: ["Север", "Shimol"] }] },
      { view: [-128, 22, -65, 50], year: "1869", text: ["Трансконтинентальная железная дорога соединила океаны.", "Transkontinental temir yo'l okeanlarni bog'ladi."], routes: [["nyuyork", "chikago", "sanfransisko"]] }
    ]},
    { type: "person", name: ["Авраам Линкольн", "Avraam Linkoln"], years: "1809–1865", role: ["16-й президент США", "AQShning 16-prezidenti"], look: { hat: "none", beard: "long", robe: "#1a1a1a", robe2: "#3a3a3a", hair: "#1a1a1a", beardColor: "#1a1a1a" }, facts: [
      ["Сын фермера, юрист-самоучка.", "Fermer o'g'li, o'zi o'qigan huquqshunos."],
      ["1863: Прокламация об освобождении рабов.", "1863: Qullarni ozod qilish to'g'risidagi bayonot."],
      ["Убит в театре через 5 дней после победы (1865).", "G'alabadan 5 kun o'tib teatrda o'ldirilgan (1865)."]
    ]},
    { type: "points", title: ["Причины и итоги войны", "Urush sabablari va natijalari"], items: [
      { h: ["Север", "Shimol"], t: ["Фабрики, фермеры, против рабства.", "Fabrikalar, fermerlar, qullikka qarshi."] },
      { h: ["Юг", "Janub"], t: ["Хлопковые плантации на труде 4 млн рабов.", "4 mln qul mehnatiga asoslangan paxta plantatsiyalari."] },
      { h: ["Итог", "Natija"], t: ["13-я поправка (1865) отменила рабство; погибло около 620 тыс.", "13-tuzatish (1865) qullikni bekor qildi; 620 mingga yaqin halok bo'ldi."] }
    ]}
  ],
  recap: [
    { h: ["1861–1865", "1861–1865"], t: ["Гражданская война.", "Fuqarolar urushi."] },
    { h: ["1865", "1865"], t: ["Отмена рабства.", "Qullikning bekor qilinishi."] }
  ],
  qa: [
    { q: ["Почему Север победил?", "Shimol nega g'alaba qozondi?"], a: ["Больше людей, заводов, железных дорог и флот.", "Ko'proq odam, zavod, temir yo'l va flot."] },
    { q: ["Как война связана с хлопком Средней Азии?", "Urush O'rta Osiyo paxtasi bilan qanday bog'liq?"], a: ["Американский хлопок перестал поступать — Россия усилила интерес к хлопку Туркестана.", "Amerika paxtasi kelmay qoldi — Rossiya Turkiston paxtasiga qiziqishni kuchaytirdi."] }
  ],
  quiz: [
    { q: ["Президент, отменивший рабство:", "Qullikni bekor qilgan prezident:"], o: [["Вашингтон", "Vashington"], ["Линкольн", "Linkoln"], ["Джефферсон", "Jefferson"], ["Грант", "Grant"]], a: 1 },
    { q: ["Луизиана куплена у…", "Luiziana kimdan sotib olingan?"], o: [["Испании", "Ispaniya"], ["Франции", "Fransiya"], ["Англии", "Angliya"], ["Мексики", "Meksika"]], a: 1 }
  ],
  cards: [
    { f: ["Аболиционисты", "Abolitsionistlar"], b: ["Противники рабства", "Qullik muxoliflari"] },
    { f: ["Гомстед-акт (1862)", "Gomsted-akt (1862)"], b: ["Земля фермерам на Западе", "G'arbdagi fermerlarga yer"] }
  ],
  homework: ["Сравнить Север и Юг в таблице.", "Shimol va Janubni jadvalda taqqoslash."]
},
{
  id: 26, num: "26",
  title: ["Япония и Корея: борьба за просвещённое управление и независимое развитие", "Yaponiya va Koreya: ma'rifatli boshqaruv va mustaqil taraqqiyot uchun kurash"],
  sub: ["«Чёрные корабли» и реформы Мэйдзи", "«Qora kemalar» va Meydzi islohotlari"],
  slides: [
    { type: "timeline", title: ["Открытие Японии", "Yaponiyaning ochilishi"], events: [
      { y: "1853", t: ["Эскадра коммодора Перри («чёрные корабли») в Эдо", "Kommodor Perri eskadrasi («qora kemalar») Edoda"] },
      { y: "1854", t: ["Канагавский договор — открыты порты", "Kanagava shartnomasi — portlar ochildi"] },
      { y: "1868", t: ["«Реставрация Мэйдзи»: власть возвращена императору", "«Meydzi restavratsiyasi»: hokimiyat imperatorga qaytarildi"] },
      { y: "1872", t: ["Всеобщее образование, первая железная дорога", "Umumiy ta'lim, birinchi temir yo'l"] },
      { y: "1889", t: ["Конституция Японии", "Yaponiya Konstitutsiyasi"] }
    ]},
    { type: "points", title: ["Реформы Мэйдзи", "Meydzi islohotlari"], items: [
      { h: ["Девиз", "Shior"], t: ["«Богатая страна — сильная армия».", "«Boy mamlakat — kuchli armiya»."] },
      { h: ["Общество", "Jamiyat"], t: ["Отмена сословий, самураи лишились привилегий.", "Tabaqalar bekor qilindi, samuraylar imtiyozdan mahrum bo'ldi."] },
      { h: ["Учёба у Запада", "G'arbdan o'rganish"], t: ["Миссия Ивакуры: «западная техника — японский дух».", "Ivakura missiyasi: «g'arb texnikasi — yapon ruhi»."] }
    ]},
    { type: "points", title: ["Корея — «страна-отшельник»", "Koreya — «zohid mamlakat»"], items: [
      { h: ["Изоляция", "Yakkalanish"], t: ["Регент Тэвонгун отвергал иностранцев (1864–1873).", "Regent Tevongun chet elliklarni rad etgan (1864–1873)."] },
      { h: ["1876", "1876"], t: ["Япония силой открыла корейские порты.", "Yaponiya Koreya portlarini kuch bilan ochdi."] }
    ]}
  ],
  recap: [
    { h: ["1868", "1868"], t: ["Мэйдзи.", "Meydzi."] },
    { h: ["1853", "1853"], t: ["«Чёрные корабли».", "«Qora kemalar»."] }
  ],
  qa: [
    { q: ["Почему Япония избежала колонизации?", "Yaponiya mustamlakadan qanday qutuldi?"], a: ["Быстро модернизировалась, сохранив независимость и культуру.", "Mustaqillik va madaniyatini saqlab, tez modernizatsiya qildi."] },
    { q: ["Чем Корея отличалась от Японии?", "Koreya Yaponiyadan nimasi bilan farq qildi?"], a: ["Держалась изоляции и не успела провести реформы.", "Yakkalanishga yopishib, islohotlarga ulgurmadi."] }
  ],
  quiz: [
    { q: ["Реставрация Мэйдзи:", "Meydzi restavratsiyasi:"], o: ["1853", "1868", "1876", "1889"], a: 1 },
    { q: ["Девиз реформ Мэйдзи:", "Meydzi islohotlari shiori:"], o: [["«Богатая страна — сильная армия»", "«Boy mamlakat — kuchli armiya»"], ["«Свобода, равенство, братство»", "«Erkinlik, tenglik, birodarlik»"], ["«Железом и кровью»", "«Temir va qon»"], ["«Государство — это я»", "«Davlat — bu men»"]], a: 0 }
  ],
  cards: [
    { f: ["Мэйдзи", "Meydzi"], b: ["«Просвещённое правление»", "«Ma'rifatli boshqaruv»"] },
    { f: ["Перри", "Perri"], b: ["Американский коммодор", "Amerikalik kommodor"] }
  ],
  homework: ["Чему может научить опыт Мэйдзи?", "Meydzi tajribasi nimaga o'rgatadi?"]
},
{
  id: 27, num: "27",
  title: ["Китай во времена восстаний и войн", "Qo'zg'olonlar va urushlar davrida Xitoy"],
  sub: ["Опиумные войны и восстание тайпинов", "Afyun urushlari va taypinlar qo'zg'oloni"],
  slides: [
    { type: "map", title: ["Опиумные войны", "Afyun urushlari"], steps: [
      { view: [100, 18, 125, 42], year: "1839", text: ["Комиссар Линь Цзэсюй сжёг 1200 т британского опиума в Кантоне.", "Komissar Lin Szesyuy Kantonda 1200 t ingliz afyunini yoqdi."], marks: [{ c: "guanchjou", t: ["Кантон", "Kanton"] }] },
      { view: [100, 18, 125, 42], year: "1840–1842", text: ["Британский флот дошёл до Нанкина. Нанкинский договор: Гонконг — Британии, 5 портов открыты.", "Ingliz floti Nankingacha yetdi. Nankin shartnomasi: Gonkong — Britaniyaga, 5 port ochildi."], routes: [["gonkong", "shanxay", "nankin"]], marks: [{ c: "gonkong", t: ["Гонконг", "Gonkong"] }] },
      { view: [100, 18, 125, 42], year: "1856–1860", text: ["Вторая опиумная война: англо-французы взяли Пекин, сожгли Летний дворец.", "Ikkinchi afyun urushi: ingliz-fransuzlar Pekinni olib, Yozgi saroyni yoqdi."], battles: [{ c: "pekin" }] }
    ]},
    { type: "timeline", title: ["Восстание тайпинов", "Taypinlar qo'zg'oloni"], events: [
      { y: "1850", t: ["Хун Сюцюань поднял восстание", "Xun Syusyuan qo'zg'olon ko'tardi"] },
      { y: "1853", t: ["Тайпины взяли Нанкин — «Небесное государство великого благоденствия»", "Taypinlar Nankinni oldi — «Buyuk farovonlikning samoviy davlati»"] },
      { y: "1864", t: ["Подавлено с помощью европейцев; погибли 20–30 млн", "Yevropaliklar yordamida bostirildi; 20–30 mln halok bo'ldi"] }
    ]},
    { type: "relic", kind: "xum", name: ["Опиум", "Afyun"], what: ["«Яд, разрушивший Китай»", "«Xitoyni vayron qilgan zahar»"], facts: [
      ["Британцы выращивали мак в Индии и везли в Китай.", "Inglizlar ko'knorni Hindistonda yetishtirib, Xitoyga olib borgan."],
      ["К 1838 г. — 2 млн курильщиков, серебро уходило из страны.", "1838-yilga kelib — 2 mln chekuvchi, kumush mamlakatdan chiqib ketgan."]
    ]}
  ],
  recap: [
    { h: ["1842", "1842"], t: ["Нанкинский договор.", "Nankin shartnomasi."] },
    { h: ["1850–1864", "1850–1864"], t: ["Тайпины.", "Taypinlar."] }
  ],
  qa: [
    { q: ["Почему войны назвали «опиумными»?", "Urushlar nega «afyun urushlari» deb atalgan?"], a: ["Британия воевала за право продавать опиум в Китае.", "Britaniya Xitoyda afyun sotish huquqi uchun urushgan."] },
    { q: ["Что такое «неравноправный договор»?", "«Teng huquqsiz shartnoma» nima?"], a: ["Договор, навязанный силой, выгодный одной стороне.", "Kuch bilan majburlangan, bir tomonga foydali shartnoma."] }
  ],
  quiz: [
    { q: ["По Нанкинскому договору Британия получила…", "Nankin shartnomasi bo'yicha Britaniya oldi…"], o: [["Гонконг", "Gonkong"], ["Шанхай", "Shanxay"], ["Пекин", "Pekin"], ["Макао", "Makao"]], a: 0 },
    { q: ["Столица тайпинов:", "Taypinlar poytaxti:"], o: [["Нанкин", "Nankin"], ["Кантон", "Kanton"], ["Пекин", "Pekin"], ["Шанхай", "Shanxay"]], a: 0 }
  ],
  cards: [
    { f: ["Линь Цзэсюй", "Lin Szesyuy"], b: ["Борец с опиумом", "Afyunga qarshi kurashchi"] },
    { f: ["Тайпины", "Taypinlar"], b: ["Повстанцы 1850–1864 гг.", "1850–1864-yillar qo'zg'olonchilari"] }
  ],
  homework: ["Последствия опиумных войн для Китая.", "Afyun urushlarining Xitoy uchun oqibatlari."]
},
{
  id: 28, num: "28",
  title: ["Колонизация Индии Великобританией", "Hindistonning Buyuk Britaniya tomonidan mustamlakaga aylantirilishi"],
  sub: ["От Плесси до восстания сипаев", "Plessidan sipoylar qo'zg'olonigacha"],
  slides: [
    { type: "map", title: ["Покорение Индии", "Hindistonning bo'ysundirilishi"], steps: [
      { view: [62, 6, 95, 36], year: "1757", text: ["Битва при Плесси: Роберт Клайв подчинил Бенгалию.", "Plessi jangi: Robert Klayv Bengaliyani bo'ysundirdi."], battles: [{ c: "plassi" }] },
      { view: [62, 6, 95, 36], year: "1799–1849", text: ["Разгромлены Майсур, маратхи, сикхи (Пенджаб).", "Maysur, maratxalar, sikxlar (Panjob) tor-mor etildi."], marks: [{ c: "madras", t: ["Майсур", "Maysur"] }, { c: "lahor", t: ["Пенджаб", "Panjob"] }] },
      { view: [62, 6, 95, 36], year: "1857–1859", text: ["Восстание сипаев: Дели взят повстанцами, последний Бабурид — символ.", "Sipoylar qo'zg'oloni: Dehli qo'zg'olonchilar qo'lida, so'nggi boburiy — ramz."], battles: [{ c: "dehli" }] }
    ]},
    { type: "timeline", title: ["Ост-Индская компания", "Ost-Indiya kompaniyasi"], events: [
      { y: "1600", t: ["Создана в Лондоне для торговли с Востоком", "Sharq bilan savdo uchun Londonda tuzildi"] },
      { y: "1757", t: ["Плесси — начало власти компании", "Plessi — kompaniya hokimiyati boshlanishi"] },
      { y: "1858", t: ["Компания ликвидирована, Индией правит британская корона", "Kompaniya tugatildi, Hindistonni ingliz toji boshqaradi"] },
      { y: "1877", t: ["Королева Виктория — императрица Индии", "Qirolicha Viktoriya — Hindiston imperatritsasi"] }
    ]},
    { type: "points", title: ["Последствия", "Oqibatlar"], items: [
      { h: ["Ремесло", "Hunarmandchilik"], t: ["Дешёвые английские ткани разорили индийских ткачей.", "Arzon ingliz matolari hind to'quvchilarini xonavayron qildi."] },
      { h: ["Сырьё", "Xomashyo"], t: ["Индия — поставщик хлопка, чая, опиума.", "Hindiston — paxta, choy, afyun yetkazuvchisi."] },
      { h: ["Новое", "Yangilik"], t: ["Железные дороги, телеграф, университеты.", "Temir yo'llar, telegraf, universitetlar."] }
    ]}
  ],
  recap: [
    { h: ["1757", "1757"], t: ["Плесси.", "Plessi."] },
    { h: ["1857", "1857"], t: ["Восстание сипаев.", "Sipoylar qo'zg'oloni."] }
  ],
  qa: [
    { q: ["Кто такие сипаи?", "Sipoylar kimlar?"], a: ["Индийские солдаты на британской службе.", "Ingliz xizmatidagi hind askarlari."] },
    { q: ["Почему горстка англичан покорила Индию?", "Bir hovuch inglizlar Hindistonni qanday bo'ysundirdi?"], a: ["Раздробленность, вражда князей, подкуп и сипайские армии.", "Tarqoqlik, knyazlar adovati, poraxo'rlik va sipoy qo'shinlari."] }
  ],
  quiz: [
    { q: ["Битва при Плесси:", "Plessi jangi:"], o: ["1600", "1757", "1857", "1877"], a: 1 },
    { q: ["После восстания сипаев Индией стала править…", "Sipoylar qo'zg'olonidan keyin Hindistonni kim boshqardi?"], o: [["британская корона", "ingliz toji"], ["Ост-Индская компания", "Ost-Indiya kompaniyasi"], ["Бабуриды", "Boburiylar"], ["маратхи", "maratxalar"]], a: 0 }
  ],
  cards: [
    { f: ["Сипаи", "Sipoylar"], b: ["Индийские солдаты англичан", "Inglizlarning hind askarlari"] },
    { f: ["Клайв", "Klayv"], b: ["Победитель при Плесси", "Plessi g'olibi"] }
  ],
  homework: ["Плюсы и минусы британского правления для Индии.", "Ingliz hukmronligining Hindiston uchun ijobiy va salbiy tomonlari."]
},
{
  id: 29, num: "29",
  title: ["Османская империя в период кризисов и реформ", "Inqirozlar va islohotlar davrida Usmonlilar imperiyasi"],
  sub: ["Махмуд II и Танзимат", "Mahmud II va Tanzimot"],
  slides: [
    { type: "timeline", title: ["Кризис и реформы", "Inqiroz va islohotlar"], events: [
      { y: "1805–1848", t: ["Мухаммад Али сделал Египет почти независимым", "Muhammad Ali Misrni deyarli mustaqil qildi"] },
      { y: "1826", t: ["Махмуд II уничтожил корпус янычар", "Mahmud II yangicherilar korpusini yo'q qildi"] },
      { y: "1830", t: ["Независимость Греции", "Gretsiya mustaqilligi"] },
      { y: "1839", t: ["Гюльханейский хатт-и шериф — начало Танзимата", "Gulxona xatti sharifi — Tanzimot boshlanishi"] },
      { y: "1853–1856", t: ["Крымская война: Турция с Англией и Францией против России", "Qrim urushi: Turkiya Angliya va Fransiya bilan Rossiyaga qarshi"] },
      { y: "1876", t: ["Первая конституция (Мидхат-паша)", "Birinchi konstitutsiya (Midhat posho)"] }
    ]},
    { type: "points", title: ["Танзимат", "Tanzimot"], items: [
      { h: ["Равенство", "Tenglik"], t: ["Равенство подданных всех религий перед законом.", "Barcha din fuqarolarining qonun oldida tengligi."] },
      { h: ["Армия и школы", "Armiya va maktablar"], t: ["Европейская армия, светские школы, газеты.", "Yevropacha armiya, dunyoviy maktablar, gazetalar."] },
      { h: ["Долги", "Qarzlar"], t: ["Займы у Европы — к 1875 г. банкротство.", "Yevropadan qarzlar — 1875-yilga kelib bankrotlik."] }
    ]},
    { type: "relic", kind: "kema", name: ["Суэцкий канал", "Suvaysh kanali"], what: ["Египет, 1859–1869", "Misr, 1859–1869"], facts: [
      ["164 км — соединил Средиземное и Красное моря.", "164 km — O'rta yer va Qizil dengizni bog'ladi."],
      ["Путь из Европы в Индию сократился на 8000 км.", "Yevropadan Hindistonga yo'l 8000 km ga qisqardi."],
      ["Из-за долгов Египет продал свою долю Британии (1875).", "Qarzlar tufayli Misr o'z ulushini Britaniyaga sotdi (1875)."]
    ]}
  ],
  recap: [
    { h: ["1839", "1839"], t: ["Танзимат.", "Tanzimot."] },
    { h: ["1869", "1869"], t: ["Суэцкий канал.", "Suvaysh kanali."] }
  ],
  qa: [
    { q: ["Почему Османскую империю называли «больным человеком Европы»?", "Usmonlilar imperiyasini nega «Yevropaning kasal odami» deyishgan?"], a: ["Она теряла земли, слабела и зависела от займов.", "Yerlarini yo'qotib, zaiflashib, qarzlarga qaram bo'lgan."] },
    { q: ["Что дали реформы Танзимата?", "Tanzimot islohotlari nima berdi?"], a: ["Новые школы, суды, армию; но не спасли от зависимости.", "Yangi maktab, sud, armiya; ammo qaramlikdan qutqarmadi."] }
  ],
  quiz: [
    { q: ["Махмуд II уничтожил янычар в…", "Mahmud II yangicherilarni yo'q qilgan yil…"], o: ["1789", "1826", "1839", "1876"], a: 1 },
    { q: ["Автор первой турецкой конституции:", "Birinchi turk konstitutsiyasi muallifi:"], o: [["Мидхат-паша", "Midhat posho"], ["Мухаммад Али", "Muhammad Ali"], ["Селим III", "Salim III"], ["Ататюрк", "Otaturk"]], a: 0 }
  ],
  cards: [
    { f: ["Танзимат", "Tanzimot"], b: ["«Упорядочение» — реформы 1839–1876", "«Tartibga solish» — 1839–1876 islohotlari"] },
    { f: ["Младоосманы", "Yosh usmonlilar"], b: ["Сторонники конституции", "Konstitutsiya tarafdorlari"] }
  ],
  homework: ["Сравнить реформы Танзимата и Мэйдзи.", "Tanzimot va Meydzi islohotlarini taqqoslash."]
},
{
  id: 30, num: "30",
  title: ["Попытки западных стран оккупировать Иран и Афганистан", "G'arb davlatlarining Eron va Afg'onistonni bosib olishga urinishlari"],
  sub: ["«Большая игра» Англии и России", "Angliya va Rossiyaning «Katta o'yin»i"],
  slides: [
    { type: "timeline", title: ["Иран", "Eron"], events: [
      { y: "1813", t: ["Гюлистанский мир: Россия получила Дагестан и часть Азербайджана", "Guliston sulhi: Rossiya Dog'iston va Ozarbayjonning bir qismini oldi"] },
      { y: "1828", t: ["Туркманчайский мир: Ереван и Нахичевань — России", "Turkmanchoy sulhi: Yerevan va Naxichevan — Rossiyaga"] },
      { y: "1848–1896", t: ["Насреддин-шах; реформы визиря Амир Кабира", "Nosiriddin shoh; vazir Amir Kabir islohotlari"] },
      { y: "1856–1857", t: ["Англо-иранская война из-за Герата", "Hirot uchun ingliz-eron urushi"] }
    ]},
    { type: "map", title: ["Первая англо-афганская война", "Birinchi ingliz-afg'on urushi"], steps: [
      { view: [58, 24, 78, 40], year: "1839", text: ["Британцы вошли в Кабул и посадили своего ставленника Шуджу.", "Inglizlar Kobulga kirib, o'z odami Shujoni o'tqazdi."], routes: [["karachi", "kandahor", "kobul"]] },
      { view: [58, 24, 78, 40], year: "1842", text: ["Восстание в Кабуле: из 16 000 человек до Джелалабада дошёл один врач.", "Kobulda qo'zg'olon: 16 000 kishidan Jalolobodga faqat bitta shifokor yetib keldi."], battles: [{ c: "kobul" }] },
      { view: [58, 24, 78, 40], year: "1856", text: ["Иран осадил Герат — Британия вмешалась.", "Eron Hirotni qamal qildi — Britaniya aralashdi."], battles: [{ c: "hirot" }] }
    ]},
    { type: "points", title: ["«Большая игра»", "«Katta o'yin»"], items: [
      { h: ["Россия", "Rossiya"], t: ["Продвигалась в Среднюю Азию.", "O'rta Osiyoga kirib bordi."] },
      { h: ["Британия", "Britaniya"], t: ["Защищала Индию, делая Афганистан буфером.", "Afg'onistonni bufer qilib, Hindistonni himoya qildi."] },
      { h: ["Итог", "Natija"], t: ["Афганистан сохранил независимость, Иран попал в зависимость.", "Afg'oniston mustaqilligini saqladi, Eron qaramlikka tushdi."] }
    ]}
  ],
  recap: [
    { h: ["1828", "1828"], t: ["Туркманчай.", "Turkmanchoy."] },
    { h: ["1842", "1842"], t: ["Разгром британцев в Кабуле.", "Kobulda inglizlarning tor-mor etilishi."] }
  ],
  qa: [
    { q: ["Что такое «Большая игра»?", "«Katta o'yin» nima?"], a: ["Соперничество Британии и России за Центральную Азию.", "Britaniya va Rossiyaning Markaziy Osiyo uchun raqobati."] },
    { q: ["Почему Афганистан не стал колонией?", "Afg'oniston nega mustamlaka bo'lmadi?"], a: ["Горы, стойкость народа и интерес держав в «буфере».", "Tog'lar, xalq matonati va davlatlarning «bufer»ga manfaati."] }
  ],
  quiz: [
    { q: ["Туркманчайский мир заключён в…", "Turkmanchoy sulhi tuzilgan yil…"], o: ["1813", "1828", "1842", "1857"], a: 1 },
    { q: ["Реформатор Ирана XIX в.:", "XIX asr Eron islohotchisi:"], o: [["Амир Кабир", "Amir Kabir"], ["Надир", "Nodir"], ["Аббас", "Abbos"], ["Мидхат", "Midhat"]], a: 0 }
  ],
  cards: [
    { f: ["Буфер", "Bufer"], b: ["Государство между двумя державами", "Ikki davlat orasidagi mamlakat"] },
    { f: ["Дост Мухаммад", "Do'st Muhammad"], b: ["Эмир Афганистана", "Afg'oniston amiri"] }
  ],
  homework: ["Как «Большая игра» затронула Бухару и Хиву?", "«Katta o'yin» Buxoro va Xivaga qanday ta'sir qildi?"]
},
{
  id: 31, num: "31",
  title: ["Африка: работорговля и рост колониализма", "Afrika: qul savdosi va mustamlakachilikning kuchayishi"],
  sub: ["Четыре века трагедии", "To'rt asrlik fojia"],
  slides: [
    { type: "points", title: ["Работорговля в цифрах", "Raqamlarda qul savdosi"], items: [
      { h: ["XV в. — 1870-е", "XV asr — 1870-yillar"], t: ["Европейцы вывезли в Америку 15–16 млн рабов.", "Yevropaliklar Amerikaga 15–16 mln qul olib ketgan."] },
      { h: ["Жертвы", "Qurbonlar"], t: ["В ходе охоты и перевозки погибли 60–70 млн человек.", "Ov va tashish jarayonida 60–70 mln kishi halok bo'lgan."] },
      { h: ["Застой", "Turg'unlik"], t: ["С 1650 по 1850 г. население Африки не росло — около 100 млн.", "1650–1850-yillarda Afrika aholisi o'smagan — 100 mln atrofida."] }
    ]},
    { type: "timeline", title: ["Отмена работорговли", "Qul savdosining bekor qilinishi"], events: [
      { y: "1807", t: ["Великобритания запретила работорговлю", "Buyuk Britaniya qul savdosini taqiqladi"] },
      { y: "1808", t: ["США", "AQSh"] },
      { y: "1847", t: ["Создана свободная Либерия (столица Монровия)", "Erkin Liberiya tuzildi (poytaxt Monroviya)"] },
      { y: "1848", t: ["Франция отменила рабство", "Fransiya qullikni bekor qildi"] }
    ]},
    { type: "map", title: ["Колонизация XIX века", "XIX asr mustamlakachiligi"], steps: [
      { view: [-25, -40, 55, 38], year: "1830", text: ["Франция захватила Алжир; сопротивление эмира Абд аль-Кадира до 1847 г.", "Fransiya Jazoirni bosib oldi; amir Abdulqodir qarshiligi 1847-yilgacha."], battles: [{ c: "jazoir" }] },
      { view: [-25, -40, 55, 38], year: "1800–1870", text: ["Более 70 экспедиций в глубь континента (Ливингстон).", "Qit'a ichkarisiga 70 dan ortiq ekspeditsiya (Livingston)."], marks: [{ c: "kinshasa", t: ["Конго", "Kongo"] }, { c: "zanzibar", t: ["Занзибар", "Zanzibar"] }] },
      { view: [-25, -40, 55, 38], year: "1870", text: ["Независимы лишь Эфиопия и Либерия.", "Faqat Efiopiya va Liberiya mustaqil."], marks: [{ c: "addisabeba", t: ["Эфиопия", "Efiopiya"] }, { c: "monroviya", t: ["Либерия", "Liberiya"] }] }
    ]}
  ],
  recap: [
    { h: ["15–16 млн", "15–16 mln"], t: ["Вывезено рабов.", "Olib ketilgan qullar."] },
    { h: ["1847", "1847"], t: ["Либерия.", "Liberiya."] }
  ],
  qa: [
    { q: ["Какую выгоду приносила работорговля европейцам?", "Qul savdosi yevropaliklarga qanday foyda keltirgan?"], a: ["Огромную прибыль; на ней выросли Ливерпуль, Бристоль, Нант.", "Ulkan foyda; Liverpul, Bristol, Nant shu tufayli o'sgan."] },
    { q: ["Что такое расизм?", "Irqchilik nima?"], a: ["Ложная идея о превосходстве одних рас над другими — оправдание рабства.", "Ba'zi irqlarning boshqalardan ustunligi haqidagi soxta g'oya — qullikni oqlash."] }
  ],
  quiz: [
    { q: ["Великобритания запретила работорговлю в…", "Buyuk Britaniya qul savdosini taqiqlagan yil…"], o: ["1776", "1807", "1848", "1865"], a: 1 },
    { q: ["Сохранили независимость к 1870 г.:", "1870-yilgacha mustaqil qolgan:"], o: [["Эфиопия и Либерия", "Efiopiya va Liberiya"], ["Египет и Алжир", "Misr va Jazoir"], ["Мали и Гана", "Mali va Gana"], ["Конго и Ангола", "Kongo va Angola"]], a: 0 }
  ],
  cards: [
    { f: ["Аболиционизм", "Abolitsionizm"], b: ["Движение за отмену рабства", "Qullikni bekor qilish harakati"] },
    { f: ["Абд аль-Кадир", "Abdulqodir"], b: ["Вождь сопротивления в Алжире", "Jazoir qarshilik rahbari"] }
  ],
  homework: ["Эссе по роману «Венок Майклу Удомо» П. Абрахамса.", "P. Abrahamsning «Maykl Udomoga gulchambar» romani bo'yicha esse."]
}
);
