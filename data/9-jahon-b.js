// 9-sinf. Jahon tarixi — II–III bob: Amerika, Ma'rifat davri, XVI–XVIII asrlarda Osiyo va Afrika
COURSES["9-jahon"].topics.push(
{
  id: 11, num: "11",
  title: ["Северная Америка в XVII–XVIII веках: возникновение нового государства", "XVII–XVIII asrlarda Shimoliy Amerika: yangi davlatning vujudga kelishi"],
  sub: ["От 13 колоний к США", "13 mustamlakadan AQShgacha"],
  slides: [
    { type: "map", title: ["Рождение США", "AQShning tug'ilishi"], steps: [
      { view: [-95, 25, -60, 50], year: "1607–1620", text: ["Джеймстаун (1607); «Мэйфлауэр» с пилигримами (1620).", "Jeymstaun (1607); ziyoratchilar bilan «Meyflauer» (1620)."], marks: [{ c: "jeymstaun", t: ["Джеймстаун", "Jeymstaun"] }, { c: "boston", t: ["Новая Англия", "Yangi Angliya"] }] },
      { view: [-95, 25, -60, 50], year: "1773", text: ["«Бостонское чаепитие» — протест против пошлин.", "«Boston choy ziyofati» — bojlarga qarshi norozilik."], marks: [{ c: "boston", t: ["Бостон", "Boston"] }] },
      { view: [-95, 25, -60, 50], year: "4.07.1776", text: ["Декларация независимости в Филадельфии.", "Filadelfiyada Mustaqillik deklaratsiyasi."], marks: [{ c: "filadelfiya", t: ["Декларация", "Deklaratsiya"] }] },
      { view: [-95, 25, -60, 50], year: "1781", text: ["Капитуляция англичан под Йорктауном.", "Inglizlarning Yorktaun yonida taslim bo'lishi."], battles: [{ c: "yorktaun" }] }
    ]},
    { type: "person", name: ["Джордж Вашингтон", "Jorj Vashington"], years: "1732–1799", role: ["Главнокомандующий, первый президент США", "Bosh qo'mondon, AQShning birinchi prezidenti"], look: { hat: "none", beard: "none", robe: "#1f2a5a", robe2: "#d8c8a0", hair: "#e8e4dc" }, facts: [
      ["Возглавил Континентальную армию в войне за независимость (1775–1783).", "Mustaqillik urushida (1775–1783) Kontinental armiyani boshqargan."],
      ["Президент в 1789–1797; отказался от третьего срока.", "1789–1797-yillarda prezident; uchinchi muddatdan voz kechgan."],
      ["Его имя носит столица США.", "AQSh poytaxti uning nomi bilan atalgan."]
    ]},
    { type: "relic", kind: "kitob", name: ["Конституция США", "AQSh Konstitutsiyasi"], what: ["1787", "1787"], facts: [
      ["Старейшая действующая письменная конституция.", "Amaldagi eng qadimiy yozma konstitutsiya."],
      ["Разделение властей: президент, Конгресс, Верховный суд.", "Hokimiyatlar bo'linishi: prezident, Kongress, Oliy sud."],
      ["1791: Билль о правах — первые 10 поправок.", "1791: Huquqlar bill — birinchi 10 tuzatish."]
    ]}
  ],
  recap: [
    { h: ["4.07.1776", "4.07.1776"], t: ["Декларация независимости.", "Mustaqillik deklaratsiyasi."] },
    { h: ["1787", "1787"], t: ["Конституция США.", "AQSh Konstitutsiyasi."] }
  ],
  qa: [
    { q: ["Почему колонии восстали?", "Mustamlakalar nega qo'zg'oldi?"], a: ["«Нет налогов без представительства»: Англия облагала их без согласия.", "«Vakilliksiz soliq yo'q»: Angliya ularni roziligisiz soliqqa tortgan."] },
    { q: ["Кто помог американцам?", "Amerikaliklarga kim yordam berdi?"], a: ["Франция и Испания — соперницы Англии.", "Angliyaning raqiblari — Fransiya va Ispaniya."] }
  ],
  quiz: [
    { q: ["Декларация независимости США принята…", "AQSh Mustaqillik deklaratsiyasi qabul qilingan…"], o: [["4 июля 1776", "1776-yil 4-iyul"], ["14 июля 1789", "1789-yil 14-iyul"], ["1781", "1781"], ["1787", "1787"]], a: 0 },
    { q: ["Первый президент США:", "AQShning birinchi prezidenti:"], o: [["Джефферсон", "Jefferson"], ["Вашингтон", "Vashington"], ["Франклин", "Franklin"], ["Линкольн", "Linkoln"]], a: 1 }
  ],
  cards: [
    { f: ["Пилигримы", "Ziyoratchilar"], b: ["Переселенцы на «Мэйфлауэре»", "«Meyflauer»dagi ko'chmanchilar"] },
    { f: ["Федерация", "Federatsiya"], b: ["Союз штатов с общей властью", "Umumiy hokimiyatli shtatlar ittifoqi"] }
  ],
  homework: ["Выписать 3 идеи Декларации независимости.", "Mustaqillik deklaratsiyasining 3 g'oyasini yozish."]
},
{
  id: 12, num: "12",
  title: ["Латинская Америка под гнётом колониализма", "Mustamlakachilik zulmi ostidagi Lotin Amerikasi"],
  sub: ["Серебро, плантации и восстания", "Kumush, plantatsiyalar va qo'zg'olonlar"],
  slides: [
    { type: "points", title: ["Колониальный порядок", "Mustamlaka tartibi"], items: [
      { h: ["Вице-королевства", "Vitse-qirolliklar"], t: ["Новая Испания (Мехико), Перу (Лима); Бразилия — у Португалии.", "Yangi Ispaniya (Mexiko), Peru (Lima); Braziliya — Portugaliyada."] },
      { h: ["Энкомьенда", "Enkomyenda"], t: ["Индейцы обязаны трудиться на испанского владельца.", "Hindular ispan egasi uchun ishlashga majbur."] },
      { h: ["Касты", "Kastalar"], t: ["Испанцы, креолы, метисы, индейцы, африканские рабы.", "Ispanlar, kreollar, metislar, hindular, afrikalik qullar."] }
    ]},
    { type: "relic", kind: "tanga", name: ["Серебро Потоси", "Potosi kumushi"], what: ["«Серебряная гора», Боливия", "«Kumush tog'», Boliviya"], facts: [
      ["Самый богатый рудник мира XVI–XVII вв.", "XVI–XVII asrlarda dunyoning eng boy koni."],
      ["Индейцы работали по системе «мита» — гибли тысячами.", "Hindular «mita» tizimida ishlagan — minglab halok bo'lgan."],
      ["Испанский песо стал мировой валютой.", "Ispan pesosi jahon valyutasiga aylandi."]
    ]},
    { type: "timeline", title: ["Сопротивление", "Qarshilik"], events: [
      { y: "1780–1781", t: ["Восстание Тупака Амару II в Перу", "Perudagi Tupak Amaru II qo'zg'oloni"] },
      { y: "1791–1804", t: ["Революция рабов на Гаити (Туссен-Лувертюр)", "Gaitidagi qullar inqilobi (Tussen-Luvertyur)"] },
      { y: "1804", t: ["Гаити — первая независимая страна Латинской Америки", "Gaiti — Lotin Amerikasining birinchi mustaqil mamlakati"] }
    ]}
  ],
  recap: [
    { h: ["Потоси", "Potosi"], t: ["Серебряный рудник.", "Kumush koni."] },
    { h: ["1804", "1804"], t: ["Независимость Гаити.", "Gaiti mustaqilligi."] }
  ],
  qa: [
    { q: ["Кто такие креолы?", "Kreollar kimlar?"], a: ["Потомки испанцев, родившиеся в Америке.", "Amerikada tug'ilgan ispanlar avlodi."] },
    { q: ["Зачем привозили рабов из Африки?", "Afrikadan nega qullar keltirilgan?"], a: ["Индейцев стало мало, нужны были работники на плантации.", "Hindular kamayib ketdi, plantatsiyalarga ishchi kerak edi."] }
  ],
  quiz: [
    { q: ["Первая независимая страна Латинской Америки:", "Lotin Amerikasining birinchi mustaqil davlati:"], o: [["Мексика", "Meksika"], ["Гаити", "Gaiti"], ["Бразилия", "Braziliya"], ["Перу", "Peru"]], a: 1 },
    { q: ["Метис — это потомок…", "Metis — bu … avlodi"], o: [["европейца и индейца", "yevropalik va hindu"], ["двух испанцев", "ikki ispan"], ["африканца и индейца", "afrikalik va hindu"], ["двух индейцев", "ikki hindu"]], a: 0 }
  ],
  cards: [
    { f: ["Энкомьенда", "Enkomyenda"], b: ["Принудительный труд индейцев", "Hindularning majburiy mehnati"] },
    { f: ["Плантация", "Plantatsiya"], b: ["Крупное хозяйство (сахар, табак)", "Yirik xo'jalik (shakar, tamaki)"] }
  ],
  homework: ["Пирамида каст колониальной Америки.", "Mustamlaka Amerikasi kastalar piramidasi."]
},
{
  id: 13, num: "13",
  title: ["Эпоха Просвещения: развитие науки и культуры", "Ma'rifat davri: fan va madaniyat taraqqiyoti"],
  sub: ["Разум против предрассудков", "Aql xurofotga qarshi"],
  slides: [
    { type: "points", title: ["Просветители", "Ma'rifatparvarlar"], items: [
      { h: ["Джон Локк", "Jon Lokk"], t: ["Естественные права: жизнь, свобода, собственность.", "Tabiiy huquqlar: hayot, erkinlik, mulk."] },
      { h: ["Монтескьё", "Monteskye"], t: ["Разделение властей на три ветви.", "Hokimiyatning uch tarmoqqa bo'linishi."] },
      { h: ["Вольтер", "Volter"], t: ["Свобода слова и веры, борьба с фанатизмом.", "So'z va e'tiqod erkinligi, mutaassiblikka qarshi kurash."] },
      { h: ["Руссо", "Russo"], t: ["«Общественный договор»: власть — от народа.", "«Ijtimoiy shartnoma»: hokimiyat — xalqdan."] }
    ]},
    { type: "person", name: ["Исаак Ньютон", "Isaak Nyuton"], years: "1643–1727", role: ["Английский физик и математик", "Ingliz fizigi va matematigi"], look: { hat: "none", beard: "none", robe: "#3a2a4a", robe2: "#c0a060", hair: "#e8e4dc" }, facts: [
      ["Закон всемирного тяготения и три закона механики (1687).", "Butun olam tortishish qonuni va mexanikaning uch qonuni (1687)."],
      ["Разложил белый свет на цвета радуги.", "Oq nurni kamalak ranglariga ajratgan."],
      ["Создал зеркальный телескоп.", "Ko'zguli teleskop yaratgan."]
    ]},
    { type: "relic", kind: "kitob", name: ["«Энциклопедия»", "«Ensiklopediya»"], what: ["Дидро и д'Аламбер, 1751–1772", "Didro va d'Alamber, 1751–1772"], facts: [
      ["35 томов, 72 тысячи статей.", "35 jild, 72 ming maqola."],
      ["Описаны науки, ремёсла и машины с рисунками.", "Fanlar, hunarlar va mashinalar rasmlar bilan tasvirlangan."],
      ["Церковь и король запрещали её издание.", "Cherkov va qirol uni nashr etishni taqiqlagan."]
    ]}
  ],
  recap: [
    { h: ["1687", "1687"], t: ["Законы Ньютона.", "Nyuton qonunlari."] },
    { h: ["Монтескьё", "Monteskye"], t: ["Разделение властей.", "Hokimiyatlar bo'linishi."] }
  ],
  qa: [
    { q: ["Почему век назван «Просвещением»?", "Asr nega «Ma'rifat» deb ataladi?"], a: ["Верили, что знания и разум освободят людей.", "Bilim va aql odamlarni ozod qilishiga ishonishgan."] },
    { q: ["Какие идеи просветителей живы в конституциях?", "Ma'rifatparvarlarning qaysi g'oyalari konstitutsiyalarda yashaydi?"], a: ["Права человека, разделение властей, народ — источник власти.", "Inson huquqlari, hokimiyatlar bo'linishi, xalq — hokimiyat manbai."] }
  ],
  quiz: [
    { q: ["Идея разделения властей:", "Hokimiyatlar bo'linishi g'oyasi:"], o: [["Монтескьё", "Monteskye"], ["Ньютон", "Nyuton"], ["Вольтер", "Volter"], ["Дидро", "Didro"]], a: 0 },
    { q: ["«Общественный договор» написал…", "«Ijtimoiy shartnoma»ni yozgan…"], o: [["Локк", "Lokk"], ["Руссо", "Russo"], ["Вольтер", "Volter"], ["Кант", "Kant"]], a: 1 }
  ],
  cards: [
    { f: ["Классицизм", "Klassitsizm"], b: ["Стиль по образцам античности", "Antik namunalar asosidagi uslub"] },
    { f: ["Моцарт", "Motsart"], b: ["Австрийский композитор", "Avstriyalik bastakor"] }
  ],
  match: [[["Тяготение", "Tortishish"], ["Ньютон", "Nyuton"]], [["Естественные права", "Tabiiy huquqlar"], ["Локк", "Lokk"]], [["«Энциклопедия»", "«Ensiklopediya»"], ["Дидро", "Didro"]], [["Свобода веры", "E'tiqod erkinligi"], ["Вольтер", "Volter"]]],
  homework: ["Какая идея Просвещения вам ближе и почему?", "Ma'rifatning qaysi g'oyasi sizga yaqin va nima uchun?"]
},
{
  id: 14, num: "14",
  title: ["Страны Азии и Африки: проблемы развития в традиционных обществах", "Osiyo va Afrika mamlakatlari: an'anaviy jamiyatlarda taraqqiyot muammolari"],
  sub: ["Почему Восток отстал от Запада", "Sharq nega G'arbdan ortda qoldi"],
  slides: [
    { type: "points", title: ["Черты традиционного общества", "An'anaviy jamiyat belgilari"], items: [
      { h: ["Община", "Jamoa"], t: ["Человек — часть общины и рода, а не отдельная личность.", "Inson alohida shaxs emas, jamoa va urug' qismi."] },
      { h: ["Власть", "Hokimiyat"], t: ["Правитель — владелец всей земли; нет частной собственности.", "Hukmdor — barcha yer egasi; xususiy mulk yo'q."] },
      { h: ["Традиции", "An'analar"], t: ["Перемены воспринимаются как угроза.", "O'zgarishlar xavf deb qabul qilinadi."] }
    ]},
    { type: "map", title: ["Европейцы в Азии", "Osiyodagi yevropaliklar"], steps: [
      { view: [30, -10, 145, 45], year: "XVI", text: ["Португальцы: Гоа (1510), Малакка, Макао.", "Portugallar: Goa (1510), Malakka, Makao."], marks: [{ c: "goa", t: ["Гоа", "Goa"] }, { c: "makao", t: ["Макао", "Makao"] }] },
      { view: [30, -10, 145, 45], year: "XVII", text: ["Голландцы — Батавия (Джакарта); англичане — Мадрас, Бомбей, Калькутта.", "Gollandlar — Bataviya (Jakarta); inglizlar — Madras, Bombey, Kalkutta."], marks: [{ c: "jakarta", t: ["Батавия", "Bataviya"] }, { c: "madras", t: ["Мадрас", "Madras"] }, { c: "kalkutta", t: ["Калькутта", "Kalkutta"] }] }
    ]},
    { type: "points", title: ["Причины отставания", "Ortda qolish sabablari"], items: [
      { h: ["Закрытость", "Yopiqlik"], t: ["Китай и Япония закрылись от внешнего мира.", "Xitoy va Yaponiya tashqi dunyodan yopildi."] },
      { h: ["Смена путей", "Yo'llar o'zgarishi"], t: ["Морская торговля обошла Шёлковый путь.", "Dengiz savdosi Ipak yo'lini chetlab o'tdi."] },
      { h: ["Междоусобицы", "O'zaro urushlar"], t: ["Распад великих держав облегчил колонизацию.", "Buyuk davlatlar parchalanishi mustamlakachilikni osonlashtirdi."] }
    ]}
  ],
  recap: [
    { h: ["Община", "Jamoa"], t: ["Основа традиционного общества.", "An'anaviy jamiyat asosi."] },
    { h: ["Гоа", "Goa"], t: ["Португальская база, 1510.", "Portugal bazasi, 1510."] }
  ],
  qa: [
    { q: ["Чем традиционное общество отличается от индустриального?", "An'anaviy jamiyat industrialdan nimasi bilan farq qiladi?"], a: ["Ручной труд, община, неизменность обычаев против машин, рынка и личности.", "Qo'l mehnati, jamoa, o'zgarmas odatlar — mashina, bozor va shaxsga qarshi."] },
    { q: ["Чем был опасен упадок Шёлкового пути для Средней Азии?", "Ipak yo'lining tanazzuli O'rta Osiyo uchun nimasi bilan xavfli edi?"], a: ["Сократились торговля и доходы, регион оказался в изоляции.", "Savdo va daromad qisqardi, mintaqa yakkalanib qoldi."] }
  ],
  quiz: [
    { q: ["Португальская база в Индии с 1510 г.:", "1510-yildan Hindistondagi portugal bazasi:"], o: [["Гоа", "Goa"], ["Калькутта", "Kalkutta"], ["Дели", "Dehli"], ["Мадрас", "Madras"]], a: 0 },
    { q: ["Батавия — нынешняя…", "Bataviya — hozirgi…"], o: [["Джакарта", "Jakarta"], ["Манила", "Manila"], ["Сингапур", "Singapur"], ["Бангкок", "Bangkok"]], a: 0 }
  ],
  cards: [
    { f: ["Традиционное общество", "An'anaviy jamiyat"], b: ["Аграрное, основанное на обычаях", "Agrar, urf-odatlarga asoslangan"] },
    { f: ["Фактория", "Faktoriya"], b: ["Торговый пункт европейцев", "Yevropaliklar savdo punkti"] }
  ],
  homework: ["Таблица «Восток и Запад в XVII в.».", "«XVII asrda Sharq va G'arb» jadvali."]
},
{
  id: 15, num: "15",
  title: ["Китай: между расцветом и кризисом", "Xitoy: gullash va inqiroz o'rtasida"],
  sub: ["Маньчжурская династия Цин", "Manjur Sin sulolasi"],
  slides: [
    { type: "timeline", title: ["Цин", "Sin"], events: [
      { y: "1644", t: ["Маньчжуры взяли Пекин — династия Цин", "Manjurlar Pekinni oldi — Sin sulolasi"] },
      { y: "1661–1722", t: ["Император Канси — 61 год правления, расцвет", "Imperator Kansi — 61 yil hukmronlik, gullash"] },
      { y: "1736–1795", t: ["Цяньлун: завоевание Джунгарии и Восточного Туркестана", "Syanlun: Jungariya va Sharqiy Turkistonni bosib olish"] },
      { y: "1757", t: ["Торговля с европейцами — только через Кантон", "Yevropaliklar bilan savdo — faqat Kanton orqali"] },
      { y: "1793", t: ["Посольство Макартни: «нам ничего не нужно от вас»", "Makartni elchiligi: «Sizdan bizga hech narsa kerak emas»"] }
    ]},
    { type: "map", title: ["Империя Цин", "Sin imperiyasi"], steps: [
      { view: [70, 15, 135, 55], year: "XVIII", text: ["Крупнейшая империя Азии: от Монголии до Тибета и Синьцзяна.", "Osiyoning eng yirik imperiyasi: Mo'g'ulistondan Tibet va Shinjongacha."], marks: [{ c: "pekin", t: ["Пекин", "Pekin"] }, { c: "qoshgar", t: ["Кашгар", "Qoshg'ar"] }] },
      { view: [70, 15, 135, 55], year: "1757", text: ["«Кантонская система» — единственный порт для иностранцев.", "«Kanton tizimi» — chet elliklar uchun yagona port."], marks: [{ c: "guanchjou", t: ["Кантон", "Kanton"] }] }
    ]},
    { type: "relic", kind: "kulol", name: ["Фарфор и чай", "Chinni va choy"], what: ["Главный экспорт Китая", "Xitoyning asosiy eksporti"], facts: [
      ["Европа платила серебром — Китай почти ничего не покупал.", "Yevropa kumush bilan to'lagan — Xitoy deyarli hech narsa sotib olmagan."],
      ["Сине-белый фарфор Цзиндэчжэня ценился как золото.", "Szindechjenning ko'k-oq chinnisi oltindek qadrlangan."],
      ["Чтобы вернуть серебро, британцы начали ввозить опиум.", "Kumushni qaytarish uchun inglizlar afyun olib kela boshladi."]
    ]}
  ],
  recap: [
    { h: ["1644", "1644"], t: ["Начало Цин.", "Sin boshlanishi."] },
    { h: ["Кантон", "Kanton"], t: ["Единственный порт.", "Yagona port."] }
  ],
  qa: [
    { q: ["Почему Цин закрыл страну?", "Sin nega mamlakatni yopdi?"], a: ["Считал Китай центром мира и боялся чужого влияния.", "Xitoyni dunyo markazi deb bilib, begona ta'sirdan qo'rqqan."] },
    { q: ["Какие признаки кризиса были в конце XVIII в.?", "XVIII asr oxirida qanday inqiroz belgilari bor edi?"], a: ["Рост населения, нехватка земли, коррупция, восстания.", "Aholi o'sishi, yer yetishmasligi, korrupsiya, qo'zg'olonlar."] }
  ],
  quiz: [
    { q: ["Династия Цин была…", "Sin sulolasi…"], o: [["маньчжурской", "manjur"], ["монгольской", "mo'g'ul"], ["китайской", "xitoy"], ["корейской", "koreys"]], a: 0 },
    { q: ["Единственный порт для европейцев:", "Yevropaliklar uchun yagona port:"], o: [["Шанхай", "Shanxay"], ["Кантон", "Kanton"], ["Нанкин", "Nankin"], ["Пекин", "Pekin"]], a: 1 }
  ],
  cards: [
    { f: ["Канси", "Kansi"], b: ["Император Цин, 1661–1722", "Sin imperatori, 1661–1722"] },
    { f: ["Коса", "Kokil"], b: ["Знак покорности маньчжурам", "Manjurlarga bo'ysunish belgisi"] }
  ],
  homework: ["Что бы вы ответили Цяньлуну от имени Англии?", "Angliya nomidan Syanlunga nima javob bergan bo'lardingiz?"]
},
{
  id: 16, num: "16",
  title: ["Индия во времена империи Бабуридов", "Boburiylar imperiyasi davrida Hindiston"],
  sub: ["1526–1857: от Бабура до Аурангзеба", "1526–1857: Boburdan Avrangzebgacha"],
  slides: [
    { type: "map", title: ["Империя Бабуридов", "Boburiylar imperiyasi"], steps: [
      { view: [60, 8, 92, 38], year: "1526", text: ["Бабур из Андижана разбил Ибрахима Лоди при Панипате.", "Andijonlik Bobur Panipatda Ibrohim Lodini yengdi."], routes: [["andijon", "kobul", "panipat"]], battles: [{ c: "panipat" }] },
      { view: [60, 8, 92, 38], year: "1556–1605", text: ["Акбар расширил державу на всю Северную Индию.", "Akbar davlatni butun Shimoliy Hindistonga kengaytirdi."], marks: [{ c: "agra", t: ["Агра", "Agra"] }, { c: "lahor", t: ["Лахор", "Lahor"] }, { c: "dehli", t: ["Дели", "Dehli"] }] },
      { view: [60, 8, 92, 38], year: "1707", text: ["При Аурангзебе — максимальные размеры, затем распад.", "Avrangzeb davrida — eng katta hudud, keyin parchalanish."], marks: [{ c: "madras", t: ["Юг Индии", "Janubiy Hindiston"] }] }
    ]},
    { type: "person", name: ["Джалал ад-Дин Акбар", "Jaloliddin Akbar"], years: "1542–1605", role: ["Падишах (1556–1605)", "Podshoh (1556–1605)"], look: { hat: "turban", beard: "none", robe: "#f1e6d0", robe2: "#d4af37", hair: "#1a1a1a" }, facts: [
      ["Внук Бабура; правил почти 50 лет.", "Boburning nevarasi; qariyb 50 yil hukm surgan."],
      ["Отменил джизью для индусов, проповедовал терпимость («сулх-и кулл» — мир со всеми).", "Hindular uchun jizyani bekor qilib, bag'rikenglikni («sulhi kul» — hamma bilan tinchlik) targ'ib qilgan."],
      ["Систему мансабов и налоги упорядочил визирь Тодар Мал.", "Mansab tizimi va soliqlarni vazir Todar Mal tartibga solgan."]
    ]},
    { type: "relic", kind: "madrasa", name: ["Тадж-Махал", "Tojmahal"], what: ["Агра, 1632–1653", "Agra, 1632–1653"], facts: [
      ["Шах Джахан построил мавзолей жене Мумтаз-Махал.", "Shoh Jahon xotini Mumtoz Mahal uchun maqbara qurdirgan."],
      ["Белый мрамор с инкрустацией из драгоценных камней; 20 тыс. мастеров.", "Qimmatbaho toshlar qadalgan oq marmar; 20 ming usta."],
      ["Наследие тимуридской архитектуры: купол, айваны, сад-чарбаг.", "Temuriylar me'morchiligi merosi: gumbaz, ayvonlar, chorbog'."]
    ]}
  ],
  recap: [
    { h: ["1526", "1526"], t: ["Панипат.", "Panipat."] },
    { h: ["Тадж-Махал", "Tojmahal"], t: ["Шах Джахан.", "Shoh Jahon."] }
  ],
  qa: [
    { q: ["Почему империю Бабуридов в Европе называли «Великие Моголы»?", "Boburiylarni Yevropada nega «Buyuk Mo'g'ullar» deyishgan?"], a: ["Ошибочно связывали династию с монголами.", "Sulolani xato ravishda mo'g'ullar bilan bog'lashgan."] },
    { q: ["Почему держава распалась после Аурангзеба?", "Avrangzebdan keyin davlat nega parchalandi?"], a: ["Религиозная нетерпимость, войны, восстания маратхов и сикхов.", "Diniy murosasizlik, urushlar, maratxa va sikhlar qo'zg'olonlari."] }
  ],
  quiz: [
    { q: ["Основатель империи в Индии:", "Hindistondagi imperiya asoschisi:"], o: [["Акбар", "Akbar"], ["Бабур", "Bobur"], ["Хумаюн", "Humoyun"], ["Шах Джахан", "Shoh Jahon"]], a: 1 },
    { q: ["Тадж-Махал построил…", "Tojmahalni qurdirgan…"], o: [["Аурангзеб", "Avrangzeb"], ["Шах Джахан", "Shoh Jahon"], ["Акбар", "Akbar"], ["Джахангир", "Jahongir"]], a: 1 }
  ],
  cards: [
    { f: ["«Бабур-наме»", "«Boburnoma»"], b: ["Мемуары Бабура на тюркском", "Boburning turkiy xotiralari"] },
    { f: ["Мансаб", "Mansab"], b: ["Чин и земельное пожалование", "Unvon va yer in'omi"] }
  ],
  homework: ["Что связывает Андижан и Агру?", "Andijon va Agrani nima bog'laydi?"]
},
{
  id: 17, num: "17",
  title: ["Общественно-политические процессы в Японии и Корее", "Yaponiya va Koreyada ijtimoiy-siyosiy jarayonlar"],
  sub: ["Объединение Японии и сёгунат Токугава", "Yaponiyaning birlashuvi va Tokugava syogunati"],
  slides: [
    { type: "timeline", title: ["Три объединителя", "Uch birlashtiruvchi"], events: [
      { y: "1568–1582", t: ["Ода Нобунага начал объединение, применил мушкеты", "Oda Nobunaga birlashtirishni boshladi, mushketlarni qo'lladi"] },
      { y: "1590", t: ["Тоётоми Хидэёси завершил объединение", "Toyotomi Xideyosi birlashtirishni yakunladi"] },
      { y: "1592–1598", t: ["Вторжение в Корею — Имджинская война", "Koreyaga bostirib kirish — Imjin urushi"] },
      { y: "1600", t: ["Битва при Сэкигахаре: победа Токугавы Иэясу", "Sekigaxara jangi: Tokugava Iyeyasu g'alabasi"] },
      { y: "1639", t: ["«Сакоку» — Япония закрыта на 200 лет", "«Sakoku» — Yaponiya 200 yilga yopildi"] }
    ]},
    { type: "relic", kind: "kema", name: ["«Корабль-черепаха»", "«Toshbaqa kema»"], what: ["Адмирал Ли Сунсин, 1592", "Admiral Li Sunsin, 1592"], facts: [
      ["Крыша покрыта железными шипами — на борт не взойти.", "Tomi temir tikanlar bilan qoplangan — bortga chiqib bo'lmaydi."],
      ["Голова-дракон извергала дым и стреляла из пушки.", "Ajdar boshi tutun chiqarib, to'pdan otgan."],
      ["Ли Сунсин не проиграл ни одной морской битвы.", "Li Sunsin birorta dengiz jangida yutqazmagan."]
    ]},
    { type: "pyramid", title: ["Общество эпохи Эдо", "Edo davri jamiyati"], items: [
      { h: ["Император", "Imperator"], t: ["Символ в Киото", "Kiotodagi ramz"] },
      { h: ["Сёгун Токугава", "Syogun Tokugava"], t: ["Реальная власть в Эдо", "Edodagi haqiqiy hokimiyat"] },
      { h: ["Даймё и самураи", "Daymyo va samuraylar"], t: ["Князья и воины", "Knyazlar va jangchilar"] },
      { h: ["Крестьяне, ремесленники, купцы", "Dehqon, hunarmand, savdogar"], t: ["Податное население", "Soliq to'lovchi aholi"] }
    ]}
  ],
  recap: [
    { h: ["1600", "1600"], t: ["Сэкигахара.", "Sekigaxara."] },
    { h: ["Сакоку", "Sakoku"], t: ["Закрытие страны.", "Mamlakatning yopilishi."] }
  ],
  qa: [
    { q: ["Почему Япония закрылась?", "Yaponiya nega yopildi?"], a: ["Сёгуны боялись христианства и влияния европейцев.", "Syogunlar xristianlik va yevropaliklar ta'siridan qo'rqqan."] },
    { q: ["Кто спас Корею в 1592 г.?", "1592-yilda Koreyani kim qutqardi?"], a: ["Флот Ли Сунсина и помощь Китая.", "Li Sunsin floti va Xitoy yordami."] }
  ],
  quiz: [
    { q: ["Основатель сёгуната Эдо:", "Edo syogunati asoschisi:"], o: [["Ода Нобунага", "Oda Nobunaga"], ["Хидэёси", "Xideyosi"], ["Токугава Иэясу", "Tokugava Iyeyasu"], ["Ли Сунсин", "Li Sunsin"]], a: 2 },
    { q: ["«Сакоку» означает…", "«Sakoku» ma'nosi…"], o: [["закрытие страны", "mamlakatni yopish"], ["путь воина", "jangchi yo'li"], ["божественный ветер", "ilohiy shamol"], ["чайная церемония", "choy marosimi"]], a: 0 }
  ],
  cards: [
    { f: ["Даймё", "Daymyo"], b: ["Японский князь", "Yapon knyazi"] },
    { f: ["Эдо", "Edo"], b: ["Старое название Токио", "Tokioning eski nomi"] }
  ],
  homework: ["Плюсы и минусы политики «сакоку».", "«Sakoku» siyosatining ijobiy va salbiy tomonlari."]
},
{
  id: 18, num: "18",
  title: ["Османская империя: расцвет, кризис и реформы", "Usmonlilar imperiyasi: gullash, inqiroz va islohotlar"],
  sub: ["XVI–XVIII века", "XVI–XVIII asrlar"],
  slides: [
    { type: "map", title: ["Пик и отступление", "Cho'qqi va chekinish"], steps: [
      { view: [5, 25, 55, 52], year: "1529", text: ["Первая осада Вены Сулейманом.", "Sulaymonning Venani birinchi qamali."], battles: [{ c: "vena" }] },
      { view: [5, 25, 55, 52], year: "1571", text: ["Лепанто: Священная лига разбила османский флот.", "Lepanto: Muqaddas liga usmonli flotini yengdi."], battles: [{ c: "lepanto" }] },
      { view: [5, 25, 55, 52], year: "1683", text: ["Вторая осада Вены провалилась — начало отступления.", "Venaning ikkinchi qamali muvaffaqiyatsiz — chekinish boshlandi."], battles: [{ c: "vena" }] },
      { view: [5, 25, 55, 52], year: "1774", text: ["Кючук-Кайнарджийский мир: Россия выходит к Чёрному морю.", "Kuchuk-Qaynarji sulhi: Rossiya Qora dengizga chiqadi."], marks: [{ c: "sevastopol", t: ["Крым", "Qrim"] }] }
    ]},
    { type: "points", title: ["Причины кризиса", "Inqiroz sabablari"], items: [
      { h: ["Армия", "Armiya"], t: ["Янычары превратились в мятежную касту.", "Yangicherilar isyonkor tabaqaga aylandi."] },
      { h: ["Торговля", "Savdo"], t: ["Морские пути обошли империю.", "Dengiz yo'llari imperiyani chetlab o'tdi."] },
      { h: ["Отставание", "Ortda qolish"], t: ["Европа ушла вперёд в технике и науке.", "Yevropa texnika va fanda oldinga ketdi."] }
    ]},
    { type: "timeline", title: ["Реформы", "Islohotlar"], events: [
      { y: "1718–1730", t: ["«Эпоха тюльпанов»: первая типография (Ибрагим Мютеферрика, 1727)", "«Lola davri»: birinchi bosmaxona (Ibrohim Muteferrika, 1727)"] },
      { y: "1789–1807", t: ["Селим III: «низам-и джедид» — армия по европейскому образцу", "Salim III: «nizomi jadid» — Yevropa namunasidagi armiya"] },
      { y: "1807", t: ["Янычары свергли Селима III", "Yangicherilar Salim IIIni ag'dardi"] }
    ]}
  ],
  recap: [
    { h: ["1683", "1683"], t: ["Поражение под Веной.", "Vena ostidagi mag'lubiyat."] },
    { h: ["Низам-и джедид", "Nizomi jadid"], t: ["Новый порядок Селима III.", "Salim IIIning yangi tartibi."] }
  ],
  qa: [
    { q: ["Почему янычары мешали реформам?", "Yangicherilar islohotlarga nega to'sqinlik qilgan?"], a: ["Боялись потерять привилегии.", "Imtiyozlarini yo'qotishdan qo'rqqan."] },
    { q: ["Что такое «эпоха тюльпанов»?", "«Lola davri» nima?"], a: ["Время мира, роскоши и первых заимствований у Европы.", "Tinchlik, hashamat va Yevropadan ilk o'zlashtirishlar davri."] }
  ],
  quiz: [
    { q: ["Вторая осада Вены:", "Venaning ikkinchi qamali:"], o: ["1529", "1571", "1683", "1774"], a: 2 },
    { q: ["Реформа «низам-и джедид» — при…", "«Nizomi jadid» islohoti — kim davrida?"], o: [["Селим III", "Salim III"], ["Сулейман", "Sulaymon"], ["Мехмед II", "Mehmed II"], ["Махмуд II", "Mahmud II"]], a: 0 }
  ],
  cards: [
    { f: ["Лепанто", "Lepanto"], b: ["Морская битва 1571 г.", "1571-yilgi dengiz jangi"] },
    { f: ["Мютеферрика", "Muteferrika"], b: ["Первая турецкая типография", "Birinchi turk bosmaxonasi"] }
  ],
  homework: ["Почему реформы Селима III не удались?", "Salim III islohotlari nega muvaffaqiyatsiz bo'ldi?"]
},
{
  id: 19, num: "19",
  title: ["Иран: накануне развития и зависимости", "Eron: taraqqiyot va qaramlik arafasida"],
  sub: ["Шах Аббас, Надир-шах, Каджары", "Shoh Abbos, Nodirshoh, Qojorlar"],
  slides: [
    { type: "person", name: ["Шах Аббас I", "Shoh Abbos I"], years: "1571–1629", role: ["Шах Ирана (1587–1629)", "Eron shohi (1587–1629)"], look: { hat: "turban", beard: "none", robe: "#a01f2a", robe2: "#d4af37", hair: "#1a1a1a" }, facts: [
      ["Создал регулярную армию с мушкетами и пушками.", "Mushket va to'plar bilan muntazam armiya tuzdi."],
      ["Перенёс столицу в Исфахан — «Исфахан — половина мира».", "Poytaxtni Isfahonga ko'chirdi — «Isfahon — dunyoning yarmi»."],
      ["Отвоевал у османов Багдад и Азербайджан.", "Usmonlilardan Bag'dod va Ozarbayjonni qaytarib oldi."]
    ]},
    { type: "map", title: ["Походы Надир-шаха", "Nodirshoh yurishlari"], steps: [
      { view: [40, 20, 82, 44], year: "1736", text: ["Надир, полководец из афшаров, провозглашён шахом.", "Afshor sarkardasi Nodir shoh deb e'lon qilindi."], marks: [{ c: "mashhad", t: ["Мешхед", "Mashhad"] }] },
      { view: [40, 20, 82, 44], year: "1739", text: ["Поход в Индию: Дели разграблен, увезён «Павлиний трон».", "Hindistonga yurish: Dehli talandi, «Tovus taxti» olib ketildi."], routes: [["mashhad", "kandahor", "kobul", "dehli"]], battles: [{ c: "dehli" }] },
      { view: [40, 20, 82, 44], year: "1740", text: ["Поход на Бухару и Хиву.", "Buxoro va Xivaga yurish."], routes: [["mashhad", "buxoro", "xiva"]] }
    ]},
    { type: "timeline", title: ["После Надира", "Nodirdan keyin"], events: [
      { y: "1747", t: ["Надир убит; распад державы", "Nodir o'ldirildi; davlat parchalandi"] },
      { y: "1750–1779", t: ["Карим-хан Занд — правление в Ширазе", "Karimxon Zand — Sherozda hukmronlik"] },
      { y: "1796", t: ["Ага Мухаммад-хан — династия Каджаров, столица Тегеран", "Og'a Muhammadxon — Qojorlar sulolasi, poytaxt Tehron"] }
    ]}
  ],
  recap: [
    { h: ["Исфахан", "Isfahon"], t: ["Столица Аббаса.", "Abbos poytaxti."] },
    { h: ["1739", "1739"], t: ["Надир в Дели.", "Nodir Dehlida."] }
  ],
  qa: [
    { q: ["Почему держава Надира распалась?", "Nodir davlati nega parchalandi?"], a: ["Держалась на силе одного человека и разоряла народ налогами.", "Bir kishining kuchiga tayangan va xalqni soliqlar bilan xonavayron qilgan."] },
    { q: ["Чем знаменит Исфахан?", "Isfahon nima bilan mashhur?"], a: ["Площадь Накш-е Джахан, мечети, мосты, сады.", "Naqshi Jahon maydoni, masjidlar, ko'priklar, bog'lar."] }
  ],
  quiz: [
    { q: ["«Павлиний трон» увёз из Дели…", "«Tovus taxti»ni Dehlidan olib ketgan…"], o: [["Надир-шах", "Nodirshoh"], ["Аббас", "Abbos"], ["Бабур", "Bobur"], ["Ага Мухаммад", "Og'a Muhammad"]], a: 0 },
    { q: ["Столица Каджаров:", "Qojorlar poytaxti:"], o: [["Исфахан", "Isfahon"], ["Тебриз", "Tabriz"], ["Тегеран", "Tehron"], ["Шираз", "Sheroz"]], a: 2 }
  ],
  cards: [
    { f: ["Афшары", "Afshorlar"], b: ["Тюркское племя Надира", "Nodirning turkiy qabilasi"] },
    { f: ["Каджары", "Qojorlar"], b: ["Династия Ирана 1796–1925", "1796–1925-yillardagi Eron sulolasi"] }
  ],
  homework: ["Как походы Надира затронули Бухару и Хиву?", "Nodir yurishlari Buxoro va Xivaga qanday ta'sir qildi?"]
},
{
  id: 20, num: "20",
  title: ["Африка: начало колониализма", "Afrika: mustamlakachilik boshlanishi"],
  sub: ["Форты, работорговля, Капская колония", "Fortlar, qul savdosi, Kap mustamlakasi"],
  slides: [
    { type: "map", title: ["Европейцы на побережье", "Sohildagi yevropaliklar"], steps: [
      { view: [-25, -40, 55, 38], year: "XV–XVI", text: ["Португальцы строят форты: Эльмина, Луанда, Мозамбик.", "Portugallar fortlar quradi: Elmina, Luanda, Mozambik."], marks: [{ c: "akkra", t: ["Золотой берег", "Oltin sohil"] }, { c: "luanda", t: ["Ангола", "Angola"] }, { c: "mozambik", t: ["Мозамбик", "Mozambik"] }] },
      { view: [-25, -40, 55, 38], year: "1591", text: ["Марокко разгромило империю Сонгай — пал Тимбукту.", "Marokash Songay imperiyasini tor-mor etdi — Timbuktu quladi."], routes: [["fes", "timbuktu"]], battles: [{ c: "timbuktu" }] },
      { view: [-25, -40, 55, 38], year: "1652", text: ["Голландцы основали Кейптаун — Капская колония.", "Gollandlar Keyptaunni asosladi — Kap mustamlakasi."], marks: [{ c: "keyptaun", t: ["Кейптаун", "Keyptaun"] }] }
    ]},
    { type: "points", title: ["«Треугольная торговля»", "«Uchburchak savdo»"], items: [
      { h: ["Европа → Африка", "Yevropa → Afrika"], t: ["Ткани, ружья, ром, бусы.", "Matolar, miltiqlar, rom, munchoqlar."] },
      { h: ["Африка → Америка", "Afrika → Amerika"], t: ["Рабы на плантации.", "Plantatsiyalarga qullar."] },
      { h: ["Америка → Европа", "Amerika → Yevropa"], t: ["Сахар, хлопок, табак.", "Shakar, paxta, tamaki."] }
    ]},
    { type: "relic", kind: "qala", name: ["Форт Эльмина", "Elmina forti"], what: ["Гана, 1482", "Gana, 1482"], facts: [
      ["Первая европейская постройка к югу от Сахары.", "Sahroi Kabirdan janubdagi birinchi yevropa inshooti."],
      ["Через «ворота без возврата» проходили рабы на корабли.", "Qullar kemalarga «qaytib bo'lmas eshik»dan o'tkazilgan."]
    ]}
  ],
  recap: [
    { h: ["1652", "1652"], t: ["Кейптаун.", "Keyptaun."] },
    { h: ["Треугольная торговля", "Uchburchak savdo"], t: ["Европа — Африка — Америка.", "Yevropa — Afrika — Amerika."] }
  ],
  qa: [
    { q: ["Почему европейцы долго не шли вглубь Африки?", "Yevropaliklar nega uzoq vaqt Afrika ichkarisiga kirmagan?"], a: ["Болезни (малярия), джунгли, сильные местные государства.", "Kasalliklar (bezgak), changalzorlar, kuchli mahalliy davlatlar."] },
    { q: ["Кто такие буры?", "Burlar kimlar?"], a: ["Потомки голландских поселенцев на юге Африки.", "Janubiy Afrikadagi golland ko'chmanchilari avlodi."] }
  ],
  quiz: [
    { q: ["Кейптаун основали…", "Keyptaunni asoslagan…"], o: [["португальцы", "portugallar"], ["голландцы", "gollandlar"], ["англичане", "inglizlar"], ["французы", "fransuzlar"]], a: 1 },
    { q: ["Империю Сонгай разгромило…", "Songay imperiyasini tor-mor etgan…"], o: [["Марокко", "Marokash"], ["Испания", "Ispaniya"], ["Эфиопия", "Efiopiya"], ["Египет", "Misr"]], a: 0 }
  ],
  cards: [
    { f: ["Буры", "Burlar"], b: ["Голландские поселенцы", "Golland ko'chmanchilari"] },
    { f: ["Форт", "Fort"], b: ["Крепость-фактория на побережье", "Sohildagi qal'a-faktoriya"] }
  ],
  homework: ["Нарисовать схему «треугольной торговли».", "«Uchburchak savdo» chizmasini chizish."]
}
);
