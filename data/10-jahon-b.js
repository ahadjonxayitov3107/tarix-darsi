// 10-sinf. Jahon tarixi — II–III bob: urushlar oralig'i, Ikkinchi jahon urushi, 1945–1991-yillarda G'arb
COURSES["10-jahon"].topics.push(
{
  id: 11, num: "11",
  title: ["Страны тоталитарной и авторитарной диктатуры: возникновение нового очага войны", "Totalitar va avtoritar diktatura mamlakatlari: yangi urush o'chog'ining paydo bo'lishi"],
  sub: ["Италия, Германия, Япония", "Italiya, Germaniya, Yaponiya"],
  slides: [
    { type: "points", title: ["Черты тоталитаризма", "Totalitarizm belgilari"], items: [
      { h: ["Одна партия и вождь", "Bitta partiya va dohiy"], t: ["Культ личности, запрет оппозиции.", "Shaxsga sig'inish, muxolifatni taqiqlash."] },
      { h: ["Контроль", "Nazorat"], t: ["Тайная полиция, цензура, пропаганда.", "Maxfiy politsiya, senzura, targ'ibot."] },
      { h: ["Идеология", "Mafkura"], t: ["Фашизм (Италия), нацизм (Германия), сталинизм (СССР).", "Fashizm (Italiya), natsizm (Germaniya), stalinizm (SSSR)."] }
    ]},
    { type: "timeline", title: ["Путь к войне", "Urush sari yo'l"], events: [
      { y: "1922", t: ["«Поход на Рим» — Муссолини у власти", "«Rimga yurish» — Mussolini hokimiyatda"] },
      { y: "1931", t: ["Япония захватила Маньчжурию", "Yaponiya Manjuriyani bosib oldi"] },
      { y: "30.01.1933", t: ["Гитлер — рейхсканцлер Германии", "Gitler — Germaniya reyxskansleri"] },
      { y: "1935–1936", t: ["Италия напала на Эфиопию", "Italiya Efiopiyaga hujum qildi"] },
      { y: "1936–1939", t: ["Гражданская война в Испании — победа Франко", "Ispaniyada fuqarolar urushi — Franko g'alabasi"] },
      { y: "1938", t: ["Аншлюс Австрии; Мюнхенский сговор — раздел Чехословакии", "Avstriya anshlyusi; Myunxen kelishuvi — Chexoslovakiyaning bo'linishi"] }
    ]},
    { type: "map", title: ["Агрессия 1931–1939", "1931–1939-yillar agressiyasi"], steps: [
      { view: [-10, 30, 40, 58], year: "1938", text: ["Германия поглотила Австрию и Судеты; Мюнхен — «умиротворение» агрессора.", "Germaniya Avstriya va Sudetni yutdi; Myunxen — agressorni «tinchlantirish»."], routes: [["berlin", "vena"], ["myunxen", "praga"]], marks: [{ c: "myunxen", t: ["Мюнхен", "Myunxen"] }] },
      { view: [-10, 30, 40, 58], year: "1939", text: ["Италия заняла Албанию; Германия готовит удар по Польше.", "Italiya Albaniyani egalladi; Germaniya Polshaga zarbaga tayyorlanmoqda."], marks: [{ c: "varshava", t: ["Польша", "Polsha"] }] }
    ]}
  ],
  recap: [
    { h: ["1933", "1933"], t: ["Гитлер у власти.", "Gitler hokimiyatda."] },
    { h: ["1938", "1938"], t: ["Мюнхенский сговор.", "Myunxen kelishuvi."] }
  ],
  qa: [
    { q: ["Почему диктаторы пришли к власти?", "Diktatorlar nega hokimiyatga keldi?"], a: ["Кризис, безработица, унижение Версалем, страх перед революцией.", "Inqiroz, ishsizlik, Versal kamsitishi, inqilobdan qo'rquv."] },
    { q: ["Что такое политика «умиротворения»?", "«Tinchlantirish» siyosati nima?"], a: ["Уступки агрессору в надежде избежать войны.", "Urushdan qochish umidida agressorga yon berish."] }
  ],
  quiz: [
    { q: ["Мюнхенский сговор:", "Myunxen kelishuvi:"], o: ["1933", "1936", "1938", "1939"], a: 2 },
    { q: ["Фашизм возник в…", "Fashizm vujudga kelgan…"], o: [["Италии", "Italiyada"], ["Германии", "Germaniyada"], ["Испании", "Ispaniyada"], ["Японии", "Yaponiyada"]], a: 0 }
  ],
  cards: [
    { f: ["Тоталитаризм", "Totalitarizm"], b: ["Полный контроль государства над жизнью", "Davlatning hayot ustidan to'liq nazorati"] },
    { f: ["Аншлюс", "Anshlyus"], b: ["Присоединение Австрии (1938)", "Avstriyaning qo'shib olinishi (1938)"] }
  ],
  homework: ["Сравнить демократию и тоталитаризм.", "Demokratiya va totalitarizmni taqqoslash."]
},
{
  id: 12, num: "12",
  title: ["Проблемы независимости и развития в странах Азии", "Osiyo mamlakatlarida mustaqillik va taraqqiyot muammolari"],
  sub: ["Ататюрк, Ганди, Китай между войнами", "Otaturk, Gandi, urushlar orasidagi Xitoy"],
  slides: [
    { type: "person", name: ["Мустафа Кемаль Ататюрк", "Mustafo Kamol Otaturk"], years: "1881–1938", role: ["Основатель Турецкой Республики", "Turkiya Respublikasi asoschisi"], look: { hat: "none", beard: "none", robe: "#2a2a2a", robe2: "#8a8a8a", hair: "#9a8a6a" }, facts: [
      ["Возглавил войну за независимость (1919–1923).", "Mustaqillik urushini boshqargan (1919–1923)."],
      ["29 октября 1923 г. — провозглашена республика, столица Анкара.", "1923-yil 29-oktabrda respublika e'lon qilindi, poytaxt Anqara."],
      ["Латинский алфавит (1928), светское государство, права женщин.", "Lotin alifbosi (1928), dunyoviy davlat, ayollar huquqlari."]
    ]},
    { type: "person", name: ["Махатма Ганди", "Maxatma Gandi"], years: "1869–1948", role: ["Лидер борьбы Индии за независимость", "Hindiston mustaqillik kurashi rahbari"], look: { hat: "none", beard: "none", robe: "#f1ece0", robe2: "#d8d2c4", hair: "#9a9a9a", old: true }, facts: [
      ["Ненасильственное сопротивление — «сатьяграха».", "Zo'ravonliksiz qarshilik — «satyagraxa»."],
      ["1930: «Соляной поход» — 390 км к морю против налога на соль.", "1930: «Tuz yurishi» — tuz solig'iga qarshi dengizgacha 390 km."],
      ["Сам прял ткань — символ бойкота английских товаров.", "O'zi ip yigirgan — ingliz mollarini boykot ramzi."]
    ]},
    { type: "timeline", title: ["Китай 1919–1937", "Xitoy 1919–1937"], events: [
      { y: "1919", t: ["«Движение 4 мая» против решений Версаля", "Versal qarorlariga qarshi «4-may harakati»"] },
      { y: "1921", t: ["Основана Компартия Китая", "Xitoy Kommunistik partiyasi tuzildi"] },
      { y: "1927", t: ["Чан Кайши (Гоминьдан) порвал с коммунистами", "Chan Kayshi (Gomindan) kommunistlar bilan aloqani uzdi"] },
      { y: "1934–1935", t: ["«Великий поход» коммунистов — 10 000 км", "Kommunistlarning «Buyuk yurishi» — 10 000 km"] },
      { y: "1937", t: ["Япония начала большую войну против Китая", "Yaponiya Xitoyga qarshi katta urush boshladi"] }
    ]}
  ],
  recap: [
    { h: ["1923", "1923"], t: ["Турецкая Республика.", "Turkiya Respublikasi."] },
    { h: ["1930", "1930"], t: ["Соляной поход.", "Tuz yurishi."] }
  ],
  qa: [
    { q: ["Почему метод Ганди оказался действенным?", "Gandi usuli nega samarali bo'ldi?"], a: ["Миллионы людей мирно отказывались подчиняться — колонизаторы теряли опору.", "Millionlab odam tinch yo'l bilan bo'ysunmay — mustamlakachilar tayanchini yo'qotdi."] },
    { q: ["Что изменил Ататюрк?", "Otaturk nimani o'zgartirdi?"], a: ["Создал светскую республику, новый алфавит, гражданский кодекс.", "Dunyoviy respublika, yangi alifbo, fuqarolik kodeksi yaratdi."] }
  ],
  quiz: [
    { q: ["Турецкая Республика провозглашена в…", "Turkiya Respublikasi e'lon qilingan yil…"], o: ["1919", "1923", "1928", "1938"], a: 1 },
    { q: ["«Сатьяграха» — это…", "«Satyagraxa» — bu…"], o: [["ненасильственное сопротивление", "zo'ravonliksiz qarshilik"], ["вооружённое восстание", "qurolli qo'zg'olon"], ["налог", "soliq"], ["партия", "partiya"]], a: 0 }
  ],
  cards: [
    { f: ["Гоминьдан", "Gomindan"], b: ["Национальная партия Китая", "Xitoy milliy partiyasi"] },
    { f: ["Кемализм", "Kamolchilik"], b: ["Принципы Ататюрка", "Otaturk tamoyillari"] }
  ],
  homework: ["Сравнить пути Ататюрка и Ганди.", "Otaturk va Gandi yo'llarini taqqoslash."]
},
{
  id: 13, num: "13",
  title: ["Возникновение идей национального возрождения и независимости в Африке", "Afrikada milliy uyg'onish va mustaqillik g'oyalarining paydo bo'lishi"],
  sub: ["Панафриканизм", "Panafrikanizm"],
  slides: [
    { type: "points", title: ["Идеи", "G'oyalar"], items: [
      { h: ["Панафриканизм", "Panafrikanizm"], t: ["Единство всех африканцев; конгрессы с 1919 г. (У. Дюбуа).", "Barcha afrikaliklar birligi; 1919-yildan kongresslar (U. Dyubua)."] },
      { h: ["Маркус Гарви", "Markus Garvi"], t: ["«Африка — для африканцев».", "«Afrika — afrikaliklar uchun»."] },
      { h: ["Негритюд", "Negrityud"], t: ["Гордость африканской культурой (Сенгор, Сезер).", "Afrika madaniyatidan faxr (Sengor, Sezer)."] }
    ]},
    { type: "timeline", title: ["Первые шаги", "Ilk qadamlar"], events: [
      { y: "1922", t: ["Египет формально независим от Британии", "Misr Britaniyadan rasman mustaqil"] },
      { y: "1935–1941", t: ["Эфиопия сопротивляется итальянской оккупации", "Efiopiya italyan istilosiga qarshilik ko'rsatadi"] },
      { y: "1941", t: ["Император Хайле Селассие вернулся в Аддис-Абебу", "Imperator Xayle Selassiye Addis-Abebaga qaytdi"] }
    ]},
    { type: "map", title: ["Очаги борьбы", "Kurash o'choqlari"], steps: [
      { view: [-25, -40, 55, 38], year: "1919–1939", text: ["Египет, Эфиопия, Марокко (Риф, Абд аль-Крим), Кения.", "Misr, Efiopiya, Marokash (Rif, Abdulkarim), Keniya."], marks: [{ c: "qohira", t: ["Египет", "Misr"] }, { c: "addisabeba", t: ["Эфиопия", "Efiopiya"] }, { c: "fes", t: ["Риф", "Rif"] }, { c: "nayrobi", t: ["Кения", "Keniya"] }] }
    ]}
  ],
  recap: [
    { h: ["Панафриканизм", "Panafrikanizm"], t: ["Единство Африки.", "Afrika birligi."] },
    { h: ["1922", "1922"], t: ["Египет.", "Misr."] }
  ],
  qa: [
    { q: ["Как Первая мировая разбудила Африку?", "Birinchi jahon urushi Afrikani qanday uyg'otdi?"], a: ["Африканцы воевали за Европу и увидели, что колонизаторы не непобедимы.", "Afrikaliklar Yevropa uchun urushib, mustamlakachilar yengilmas emasligini ko'rdi."] },
    { q: ["Кто такой Хайле Селассие?", "Xayle Selassiye kim?"], a: ["Император Эфиопии, символ борьбы с фашизмом.", "Efiopiya imperatori, fashizmga qarshi kurash ramzi."] }
  ],
  quiz: [
    { q: ["Девиз Маркуса Гарви:", "Markus Garvi shiori:"], o: [["«Африка — для африканцев»", "«Afrika — afrikaliklar uchun»"], ["«Земля и свобода»", "«Yer va erkinlik»"], ["«Железом и кровью»", "«Temir va qon»"], ["«Свадеши»", "«Svadeshi»"]], a: 0 },
    { q: ["Италия напала на Эфиопию в…", "Italiya Efiopiyaga hujum qilgan yil…"], o: ["1896", "1922", "1935", "1941"], a: 2 }
  ],
  cards: [
    { f: ["Негритюд", "Negrityud"], b: ["Движение за африканскую культуру", "Afrika madaniyati uchun harakat"] },
    { f: ["Дюбуа", "Dyubua"], b: ["Отец панафриканизма", "Panafrikanizm otasi"] }
  ],
  homework: ["Сообщение о Хайле Селассие.", "Xayle Selassiye haqida axborot."]
},
{
  id: 14, num: "14",
  title: ["Предпосылки и последствия Второй мировой войны", "Ikkinchi jahon urushining sabablari va oqibatlari"],
  sub: ["1939–1945", "1939–1945"],
  slides: [
    { type: "timeline", title: ["Главные события", "Asosiy voqealar"], events: [
      { y: "1.09.1939", t: ["Германия напала на Польшу — начало войны", "Germaniya Polshaga hujum qildi — urush boshlandi"] },
      { y: "1940", t: ["Падение Франции; «битва за Британию»", "Fransiyaning qulashi; «Britaniya uchun jang»"] },
      { y: "22.06.1941", t: ["Нападение на СССР", "SSSRga hujum"] },
      { y: "7.12.1941", t: ["Япония атаковала Пёрл-Харбор — США вступили в войну", "Yaponiya Pyorl-Xarborga hujum qildi — AQSh urushga kirdi"] },
      { y: "1942–1943", t: ["Сталинград, Эль-Аламейн, Мидуэй — перелом", "Stalingrad, Al-Alamayn, Midvey — burilish"] },
      { y: "6.06.1944", t: ["Высадка союзников в Нормандии", "Ittifoqchilarning Normandiyaga tushishi"] },
      { y: "9.05.1945", t: ["Капитуляция Германии", "Germaniyaning taslim bo'lishi"] },
      { y: "2.09.1945", t: ["Капитуляция Японии после Хиросимы и Нагасаки", "Xirosima va Nagasakidan keyin Yaponiyaning taslim bo'lishi"] }
    ]},
    { type: "battle", title: ["Сталинградская битва", "Stalingrad jangi"], year: ["17.07.1942 — 2.02.1943", "17.07.1942 — 2.02.1943"], place: ["Волга", "Volga"], terrain: "snow",
      a: { n: ["Красная армия", "Qizil armiya"], c: "gold", k: "inf" }, b: { n: ["Вермахт (6-я армия Паулюса)", "Vermaxt (Paulyusning 6-armiyasi)"], c: "red", k: "inf" },
      phases: [
        { t: ["Немцы прижали защитников к Волге — бои за каждый дом.", "Nemislar himoyachilarni Volgaga siqib qo'ydi — har bir uy uchun janglar."], a: [[30, 40], [30, 60]], b: [[60, 25], [65, 50], [60, 75], [120, 20], [120, 80]] },
        { t: ["19 ноября: операция «Уран» — удары с флангов.", "19-noyabr: «Uran» operatsiyasi — qanotlardan zarbalar."], a: [[30, 40], [30, 60], [150, 15], [150, 85]], b: [[60, 25], [65, 50], [60, 75], [120, 20], [120, 80]], fx: "clash" },
        { t: ["330 тыс. немцев в «котле»; 2 февраля 1943 г. Паулюс сдался.", "330 ming nemis «qozon»da; 1943-yil 2-fevralda Paulyus taslim bo'ldi."], a: [[45, 40], [45, 60], [110, 25], [110, 75]], b: [[80, 45], [80, 55], null, null, null], fx: "clash" }
      ]
    },
    { type: "points", title: ["Итоги", "Natijalar"], items: [
      { h: ["Жертвы", "Qurbonlar"], t: ["Более 60 млн погибших — самая страшная война в истории.", "60 mln dan ortiq halok — tarixdagi eng dahshatli urush."] },
      { h: ["Узбекистан", "O'zbekiston"], t: ["На фронт ушли около 1,9 млн; погибли и пропали ок. 500 тыс.; приняли эвакуированных и сирот.", "Frontga 1,9 mln ga yaqin odam ketdi; 500 mingga yaqini halok bo'ldi va bedarak ketdi; evakuatsiya qilinganlar va yetimlarni qabul qildi."] },
      { h: ["ООН", "BMT"], t: ["24 октября 1945 г. — создана Организация Объединённых Наций.", "1945-yil 24-oktabr — Birlashgan Millatlar Tashkiloti tuzildi."] }
    ]}
  ],
  recap: [
    { h: ["1.09.1939", "1.09.1939"], t: ["Начало войны.", "Urush boshlanishi."] },
    { h: ["9.05.1945", "9.05.1945"], t: ["Победа в Европе.", "Yevropadagi g'alaba."] }
  ],
  qa: [
    { q: ["Почему Сталинград — коренной перелом?", "Stalingrad nega tub burilish?"], a: ["Впервые окружена и уничтожена целая немецкая армия; инициатива перешла к союзникам.", "Birinchi marta butun nemis armiyasi qurshab yo'q qilindi; tashabbus ittifoqchilarga o'tdi."] },
    { q: ["Какой вклад внёс Узбекистан?", "O'zbekiston qanday hissa qo'shdi?"], a: ["Солдаты, хлопок, оружие с эвакуированных заводов, приют для тысяч сирот (семья Шомахмудовых).", "Askarlar, paxta, ko'chirilgan zavodlardan qurol, minglab yetimlarga boshpana (Shomahmudovlar oilasi)."] }
  ],
  quiz: [
    { q: ["Вторая мировая началась…", "Ikkinchi jahon urushi boshlangan…"], o: [["1 сентября 1939", "1939-yil 1-sentabr"], ["22 июня 1941", "1941-yil 22-iyun"], ["7 декабря 1941", "1941-yil 7-dekabr"], ["1938", "1938"]], a: 0 },
    { q: ["ООН создана в…", "BMT tuzilgan yil…"], o: ["1919", "1939", "1945", "1949"], a: 2 },
    { q: ["Высадка в Нормандии:", "Normandiyaga tushish:"], o: [["6 июня 1944", "1944-yil 6-iyun"], ["9 мая 1945", "1945-yil 9-may"], ["2 февраля 1943", "1943-yil 2-fevral"], ["1940", "1940"]], a: 0 }
  ],
  cards: [
    { f: ["Антигитлеровская коалиция", "Gitlerga qarshi koalitsiya"], b: ["СССР, США, Британия и др.", "SSSR, AQSh, Britaniya va boshq."] },
    { f: ["Холокост", "Xolokost"], b: ["Уничтожение 6 млн евреев", "6 mln yahudiyning yo'q qilinishi"] }
  ],
  order: [["Польша", "Polsha"], ["Падение Франции", "Fransiya qulashi"], ["Нападение на СССР", "SSSRga hujum"], ["Пёрл-Харбор", "Pyorl-Xarbor"], ["Сталинград", "Stalingrad"], ["Нормандия", "Normandiya"], ["Капитуляция Германии", "Germaniya taslim bo'lishi"]],
  orderTitle: ["Ход Второй мировой", "Ikkinchi jahon urushi borishi"],
  homework: ["Записать историю семьи о войне.", "Oila tarixidan urush haqidagi hikoyani yozish."]
},
{
  id: 15, num: "15",
  title: ["Основные направления развития стран Западной Европы и Северной Америки", "G'arbiy Yevropa va Shimoliy Amerika mamlakatlari taraqqiyotining asosiy yo'nalishlari"],
  sub: ["«Холодная война» и государство благосостояния", "«Sovuq urush» va farovonlik davlati"],
  slides: [
    { type: "timeline", title: ["Начало «холодной войны»", "«Sovuq urush» boshlanishi"], events: [
      { y: "1946", t: ["Речь Черчилля в Фултоне: «железный занавес»", "Cherchillning Fultondagi nutqi: «temir parda»"] },
      { y: "1947", t: ["Доктрина Трумэна и план Маршалла", "Trumen doktrinasi va Marshall rejasi"] },
      { y: "1949", t: ["Создан блок НАТО", "NATO bloki tuzildi"] },
      { y: "1955", t: ["Ответ СССР — Организация Варшавского договора", "SSSR javobi — Varshava shartnomasi tashkiloti"] }
    ]},
    { type: "map", title: ["Два блока", "Ikki blok"], steps: [
      { view: [-130, 10, 60, 70], year: "1949", text: ["НАТО: США, Канада, Британия, Франция и др.", "NATO: AQSh, Kanada, Britaniya, Fransiya va boshq."], marks: [{ c: "vashington", t: ["США", "AQSh"] }, { c: "bryussel", t: ["НАТО", "NATO"] }] },
      { view: [-130, 10, 60, 70], year: "1955", text: ["Варшавский договор: СССР и страны Восточной Европы.", "Varshava shartnomasi: SSSR va Sharqiy Yevropa davlatlari."], marks: [{ c: "moskva", t: ["СССР", "SSSR"] }, { c: "varshava", t: ["Варшава", "Varshava"] }] }
    ]},
    { type: "points", title: ["Государство благосостояния", "Farovonlik davlati"], items: [
      { h: ["План Маршалла", "Marshall rejasi"], t: ["13 млрд долларов на восстановление Европы.", "Yevropani tiklash uchun 13 mlrd dollar."] },
      { h: ["Социальная политика", "Ijtimoiy siyosat"], t: ["Бесплатная медицина, пенсии, пособия.", "Bepul tibbiyot, pensiyalar, nafaqalar."] },
      { h: ["Общество потребления", "Iste'mol jamiyati"], t: ["Автомобиль, холодильник, телевизор в каждой семье.", "Har oilada avtomobil, muzlatkich, televizor."] }
    ]}
  ],
  recap: [
    { h: ["1947", "1947"], t: ["План Маршалла.", "Marshall rejasi."] },
    { h: ["1949", "1949"], t: ["НАТО.", "NATO."] }
  ],
  qa: [
    { q: ["Что такое «холодная война»?", "«Sovuq urush» nima?"], a: ["Противостояние СССР и США без прямой войны: гонка вооружений, локальные конфликты.", "SSSR va AQShning to'g'ridan-to'g'ri urushsiz qarama-qarshiligi: qurollanish poygasi, mahalliy nizolar."] },
    { q: ["Зачем США план Маршалла?", "AQShga Marshall rejasi nega kerak edi?"], a: ["Восстановить рынки Европы и остановить коммунизм.", "Yevropa bozorlarini tiklash va kommunizmni to'xtatish."] }
  ],
  quiz: [
    { q: ["НАТО создано в…", "NATO tuzilgan yil…"], o: ["1945", "1947", "1949", "1955"], a: 2 },
    { q: ["«Железный занавес» — слова…", "«Temir parda» — kimning so'zlari?"], o: [["Черчилля", "Cherchill"], ["Трумэна", "Trumen"], ["Сталина", "Stalin"], ["Маршалла", "Marshall"]], a: 0 }
  ],
  cards: [
    { f: ["Биполярный мир", "Ikki qutbli dunyo"], b: ["Мир двух сверхдержав", "Ikki super davlat dunyosi"] },
    { f: ["Гонка вооружений", "Qurollanish poygasi"], b: ["Соревнование в оружии", "Qurollar bo'yicha musobaqa"] }
  ],
  homework: ["Схема двух блоков «холодной войны».", "«Sovuq urush» ikki bloki chizmasi."]
},
{
  id: 16, num: "16",
  title: ["Основные направления развития СССР и стран Восточной Европы", "SSSR va Sharqiy Yevropa mamlakatlari taraqqiyotining asosiy yo'nalishlari"],
  sub: ["От Сталина до Брежнева", "Stalindan Brejnevgacha"],
  slides: [
    { type: "timeline", title: ["СССР 1945–1985", "SSSR 1945–1985"], events: [
      { y: "1949", t: ["Атомная бомба СССР", "SSSR atom bombasi"] },
      { y: "1953", t: ["Смерть Сталина", "Stalin vafoti"] },
      { y: "1956", t: ["XX съезд: Хрущёв осудил культ личности — «оттепель»", "XX syezd: Xrushchyov shaxsga sig'inishni qoraladi — «iliqlik»"] },
      { y: "1961", t: ["Гагарин — первый человек в космосе", "Gagarin — koinotdagi birinchi inson"] },
      { y: "1964–1982", t: ["Брежнев — «застой»", "Brejnev — «turg'unlik»"] }
    ]},
    { type: "map", title: ["Восточная Европа", "Sharqiy Yevropa"], steps: [
      { view: [5, 40, 40, 58], year: "1956", text: ["Венгерское восстание подавлено советскими танками.", "Vengriya qo'zg'oloni sovet tanklari bilan bostirildi."], battles: [{ c: "budapesht" }] },
      { view: [5, 40, 40, 58], year: "1968", text: ["«Пражская весна» — войска Варшавского договора вошли в Чехословакию.", "«Praga bahori» — Varshava shartnomasi qo'shinlari Chexoslovakiyaga kirdi."], battles: [{ c: "praga" }] },
      { view: [5, 40, 40, 58], year: "1980", text: ["Польша: профсоюз «Солидарность» (Лех Валенса).", "Polsha: «Birdamlik» kasaba uyushmasi (Lex Valensa)."], marks: [{ c: "varshava", t: ["«Солидарность»", "«Birdamlik»"] }] }
    ]},
    { type: "points", title: ["Узбекистан в эти годы", "Bu yillarda O'zbekiston"], items: [
      { h: ["Хлопок", "Paxta"], t: ["Монокультура хлопка, «хлопковое дело».", "Paxta yakkahokimligi, «paxta ishi»."] },
      { h: ["Землетрясение", "Zilzila"], t: ["26 апреля 1966 г. — Ташкент разрушен и отстроен.", "1966-yil 26-aprel — Toshkent vayron bo'ldi va qayta qurildi."] },
      { h: ["Арал", "Orol"], t: ["Начало высыхания Аральского моря.", "Orol dengizining qurishi boshlandi."] }
    ]}
  ],
  recap: [
    { h: ["1956", "1956"], t: ["XX съезд, Венгрия.", "XX syezd, Vengriya."] },
    { h: ["1961", "1961"], t: ["Гагарин.", "Gagarin."] }
  ],
  qa: [
    { q: ["Почему брежневское время назвали «застоем»?", "Brejnev davri nega «turg'unlik» deyiladi?"], a: ["Экономика замедлилась, дефицит, бюрократия, отставание в технологиях.", "Iqtisodiyot sekinlashdi, taqchillik, byurokratiya, texnologiyada ortda qolish."] },
    { q: ["Чем была «Пражская весна»?", "«Praga bahori» nima edi?"], a: ["Попыткой построить «социализм с человеческим лицом».", "«Insoniy qiyofali sotsializm» qurishga urinish."] }
  ],
  quiz: [
    { q: ["Гагарин полетел в космос в…", "Gagarin koinotga uchgan yil…"], o: ["1957", "1961", "1966", "1969"], a: 1 },
    { q: ["Ташкентское землетрясение:", "Toshkent zilzilasi:"], o: ["1956", "1966", "1968", "1980"], a: 1 }
  ],
  cards: [
    { f: ["Оттепель", "Iliqlik"], b: ["Смягчение режима при Хрущёве", "Xrushchyov davrida tuzumning yumshashi"] },
    { f: ["Диссиденты", "Dissidentlar"], b: ["Инакомыслящие", "Boshqacha fikrlovchilar"] }
  ],
  homework: ["Расспросить старших о жизни в 1970-е.", "Kattalardan 1970-yillardagi hayot haqida so'rash."]
},
{
  id: 17, num: "17",
  title: ["США: появление нового лидера", "AQSh: yangi yetakchining paydo bo'lishi"],
  sub: ["Сверхдержава 1945–1991", "Super davlat 1945–1991"],
  slides: [
    { type: "timeline", title: ["США после войны", "Urushdan keyingi AQSh"], events: [
      { y: "1950–1953", t: ["Корейская война", "Koreya urushi"] },
      { y: "1962", t: ["Карибский кризис — мир на грани ядерной войны", "Karib inqirozi — dunyo yadro urushi yoqasida"] },
      { y: "1963", t: ["Марш на Вашингтон: «У меня есть мечта» (М. Л. Кинг); убийство Кеннеди", "Vashingtonga marsh: «Mening orzuim bor» (M. L. King); Kennedi o'ldirildi"] },
      { y: "1965–1973", t: ["Война во Вьетнаме", "Vyetnamdagi urush"] },
      { y: "20.07.1969", t: ["«Аполлон-11»: Армстронг на Луне", "«Apollon-11»: Armstrong Oyda"] },
      { y: "1981–1989", t: ["Рейган: «рейганомика»", "Reygan: «reyganomika»"] }
    ]},
    { type: "person", name: ["Мартин Лютер Кинг", "Martin Lyuter King"], years: "1929–1968", role: ["Лидер движения за гражданские права", "Fuqarolik huquqlari harakati yetakchisi"], look: { hat: "none", beard: "none", robe: "#1a1a2a", robe2: "#4a4a5a", hair: "#1a1a1a" }, facts: [
      ["Боролся против расовой сегрегации мирными методами.", "Irqiy segregatsiyaga qarshi tinch usullar bilan kurashgan."],
      ["Речь «У меня есть мечта» перед 250 тыс. людей (1963).", "250 ming kishi oldida «Mening orzuim bor» nutqi (1963)."],
      ["Нобелевская премия мира (1964); убит в 1968 г.", "Nobel tinchlik mukofoti (1964); 1968-yilda o'ldirilgan."]
    ]},
    { type: "map", title: ["Карибский кризис", "Karib inqirozi"], steps: [
      { view: [-100, 15, -65, 45], year: "1962", text: ["СССР разместил ракеты на Кубе — в 150 км от США.", "SSSR Kubaga raketalar joylashtirdi — AQShdan 150 km uzoqlikda."], marks: [{ c: "gavana", t: ["Ракеты на Кубе", "Kubadagi raketalar"] }, { c: "vashington", t: ["Вашингтон", "Vashington"] }] },
      { view: [-100, 15, -65, 45], year: ["13 дней", "13 kun"], text: ["Блокада Кубы; Кеннеди и Хрущёв договорились — ракеты убраны.", "Kuba blokadasi; Kennedi va Xrushchyov kelishdi — raketalar olib ketildi."] }
    ]}
  ],
  recap: [
    { h: ["1962", "1962"], t: ["Карибский кризис.", "Karib inqirozi."] },
    { h: ["1969", "1969"], t: ["Человек на Луне.", "Inson Oyda."] }
  ],
  qa: [
    { q: ["Что такое сегрегация?", "Segregatsiya nima?"], a: ["Разделение людей по расе: школы, транспорт, кафе.", "Odamlarni irqiga ko'ra ajratish: maktab, transport, kafe."] },
    { q: ["Почему Вьетнам стал травмой для США?", "Vyetnam nega AQSh uchun jarohat bo'ldi?"], a: ["58 тыс. погибших, протесты, поражение.", "58 ming halok, noroziliklar, mag'lubiyat."] }
  ],
  quiz: [
    { q: ["Первый человек на Луне:", "Oydagi birinchi inson:"], o: [["Армстронг", "Armstrong"], ["Гагарин", "Gagarin"], ["Олдрин", "Oldrin"], ["Гленн", "Glenn"]], a: 0 },
    { q: ["Карибский кризис:", "Karib inqirozi:"], o: ["1950", "1962", "1969", "1973"], a: 1 }
  ],
  cards: [
    { f: ["Сегрегация", "Segregatsiya"], b: ["Расовое разделение", "Irqiy ajratish"] },
    { f: ["«Аполлон-11»", "«Apollon-11»"], b: ["Полёт на Луну, 1969", "Oyga parvoz, 1969"] }
  ],
  homework: ["Выучить отрывок из речи М. Л. Кинга.", "M. L. King nutqidan parcha yodlash."]
},
{
  id: 18, num: "18",
  title: ["Великобритания и Франция: построение новой Европы", "Buyuk Britaniya va Fransiya: yangi Yevropani qurish"],
  sub: ["Эттли, Тэтчер, де Голль", "Ettli, Tetcher, de Goll"],
  slides: [
    { type: "points", title: ["Великобритания", "Buyuk Britaniya"], items: [
      { h: ["Лейбористы (1945)", "Leyboristlar (1945)"], t: ["Эттли: национализация, бесплатная медицина (NHS, 1948).", "Ettli: milliylashtirish, bepul tibbiyot (NHS, 1948)."] },
      { h: ["Распад империи", "Imperiya parchalanishi"], t: ["Независимость Индии (1947), Африки (1957–1968).", "Hindiston (1947), Afrika (1957–1968) mustaqilligi."] },
      { h: ["Тэтчер (1979–1990)", "Tetcher (1979–1990)"], t: ["«Железная леди»: приватизация, борьба с профсоюзами.", "«Temir xonim»: xususiylashtirish, kasaba uyushmalariga qarshi kurash."] }
    ]},
    { type: "person", name: ["Шарль де Голль", "Sharl de Goll"], years: "1890–1970", role: ["Лидер «Свободной Франции», президент (1959–1969)", "«Erkin Fransiya» rahbari, prezident (1959–1969)"], look: { hat: "none", beard: "none", robe: "#3a4a3a", robe2: "#c0a060", hair: "#5a5a5a" }, facts: [
      ["18 июня 1940 г. из Лондона призвал французов к сопротивлению.", "1940-yil 18-iyunda Londondan fransuzlarni qarshilikka chaqirgan."],
      ["Создал Пятую республику (1958) с сильным президентом.", "Kuchli prezidentli Beshinchi respublikani yaratgan (1958)."],
      ["Дал независимость Алжиру (1962).", "Jazoirga mustaqillik bergan (1962)."]
    ]},
    { type: "timeline", title: ["Франция", "Fransiya"], events: [
      { y: "1946–1958", t: ["Четвёртая республика; войны в Индокитае и Алжире", "To'rtinchi respublika; Hindixitoy va Jazoirdagi urushlar"] },
      { y: "1958", t: ["Пятая республика", "Beshinchi respublika"] },
      { y: "1968", t: ["«Красный май» — студенческие волнения", "«Qizil may» — talabalar g'alayoni"] }
    ]}
  ],
  recap: [
    { h: ["1958", "1958"], t: ["Пятая республика.", "Beshinchi respublika."] },
    { h: ["Тэтчер", "Tetcher"], t: ["«Железная леди».", "«Temir xonim»."] }
  ],
  qa: [
    { q: ["Почему Британия ушла из колоний?", "Britaniya mustamlakalardan nega chiqdi?"], a: ["Ослабла после войны, рост национальных движений.", "Urushdan keyin zaiflashdi, milliy harakatlar kuchaydi."] },
    { q: ["Что изменила Тэтчер?", "Tetcher nimani o'zgartirdi?"], a: ["Сократила роль государства, продала госпредприятия, оживила рынок.", "Davlat rolini qisqartirdi, davlat korxonalarini sotdi, bozorni jonlantirdi."] }
  ],
  quiz: [
    { q: ["«Железная леди»:", "«Temir xonim»:"], o: [["Тэтчер", "Tetcher"], ["Елизавета II", "Yelizaveta II"], ["Ганди", "Gandi"], ["Меркель", "Merkel"]], a: 0 },
    { q: ["Независимость Алжира:", "Jazoir mustaqilligi:"], o: ["1947", "1958", "1962", "1968"], a: 2 }
  ],
  cards: [
    { f: ["NHS", "NHS"], b: ["Национальная служба здравоохранения", "Milliy sog'liqni saqlash xizmati"] },
    { f: ["Голлизм", "Gollizm"], b: ["Политика сильной и независимой Франции", "Kuchli va mustaqil Fransiya siyosati"] }
  ],
  homework: ["Сравнить де Голля и Тэтчер.", "De Goll va Tetcherni taqqoslash."]
},
{
  id: 19, num: "19",
  title: ["Германия и Италия: развитие после поражения", "Germaniya va Italiya: mag'lubiyatdan keyingi taraqqiyot"],
  sub: ["«Экономическое чудо» и Берлинская стена", "«Iqtisodiy mo'jiza» va Berlin devori"],
  slides: [
    { type: "timeline", title: ["Германия", "Germaniya"], events: [
      { y: "1945–1946", t: ["Оккупация, Нюрнбергский процесс", "Okkupatsiya, Nyurnberg jarayoni"] },
      { y: "1949", t: ["Два государства: ФРГ (Бонн) и ГДР (Берлин)", "Ikki davlat: GFR (Bonn) va GDR (Berlin)"] },
      { y: "1949–1963", t: ["Аденауэр и Эрхард: «экономическое чудо»", "Adenauer va Erxard: «iqtisodiy mo'jiza»"] },
      { y: "13.08.1961", t: ["Построена Берлинская стена", "Berlin devori qurildi"] },
      { y: "9.11.1989", t: ["Падение стены", "Devorning qulashi"] },
      { y: "3.10.1990", t: ["Объединение Германии", "Germaniyaning birlashuvi"] }
    ]},
    { type: "relic", kind: "qala", name: ["Берлинская стена", "Berlin devori"], what: ["1961–1989", "1961–1989"], facts: [
      ["155 км бетона, вышки, «полоса смерти».", "155 km beton, minoralar, «o'lim yo'lagi»."],
      ["При попытке перейти погибли не менее 140 человек.", "O'tishga urinishda kamida 140 kishi halok bo'lgan."],
      ["Символ раскола мира; её обломки — в музеях всего мира.", "Dunyo bo'linishi ramzi; parchalari butun dunyo muzeylarida."]
    ]},
    { type: "points", title: ["Италия", "Italiya"], items: [
      { h: ["1946", "1946"], t: ["Референдум: монархия упразднена — республика.", "Referendum: monarxiya tugatildi — respublika."] },
      { h: ["«Итальянское чудо»", "«Italyan mo'jizasi»"], t: ["1950–1960-е: Fiat, Olivetti, туризм.", "1950–1960-yillar: Fiat, Olivetti, turizm."] },
      { h: ["Проблемы", "Muammolar"], t: ["Бедный Юг, мафия, частая смена правительств.", "Kambag'al Janub, mafiya, hukumatlarning tez-tez almashishi."] }
    ]}
  ],
  recap: [
    { h: ["1961", "1961"], t: ["Стена построена.", "Devor qurildi."] },
    { h: ["1990", "1990"], t: ["Объединение Германии.", "Germaniya birlashuvi."] }
  ],
  qa: [
    { q: ["В чём секрет «экономического чуда» ФРГ?", "GFR «iqtisodiy mo'jizasi» siri nimada?"], a: ["Свободный рынок с социальной защитой, план Маршалла, трудолюбие.", "Ijtimoiy himoyali erkin bozor, Marshall rejasi, mehnatsevarlik."] },
    { q: ["Зачем построили стену?", "Devor nega qurilgan?"], a: ["Чтобы остановить бегство жителей ГДР на Запад.", "GDR aholisining G'arbga qochishini to'xtatish uchun."] }
  ],
  quiz: [
    { q: ["Берлинская стена пала…", "Berlin devori qulagan…"], o: [["9 ноября 1989", "1989-yil 9-noyabr"], ["3 октября 1990", "1990-yil 3-oktabr"], ["13 августа 1961", "1961-yil 13-avgust"], ["1949", "1949"]], a: 0 },
    { q: ["Италия стала республикой в…", "Italiya respublika bo'lgan yil…"], o: ["1945", "1946", "1949", "1957"], a: 1 }
  ],
  cards: [
    { f: ["ФРГ", "GFR"], b: ["Западная Германия", "G'arbiy Germaniya"] },
    { f: ["ГДР", "GDR"], b: ["Восточная Германия", "Sharqiy Germaniya"] }
  ],
  homework: ["Рассказ «Один день у Берлинской стены».", "«Berlin devori yonida bir kun» hikoyasi."]
},
{
  id: 20, num: "20",
  title: ["Процессы экономической и политической интеграции в Западной Европе", "G'arbiy Yevropada iqtisodiy va siyosiy integratsiya jarayonlari"],
  sub: ["От угля и стали к Европейскому союзу", "Ko'mir va po'latdan Yevropa Ittifoqigacha"],
  slides: [
    { type: "timeline", title: ["Этапы интеграции", "Integratsiya bosqichlari"], events: [
      { y: "1951", t: ["Европейское объединение угля и стали (6 стран)", "Yevropa ko'mir va po'lat birlashmasi (6 davlat)"] },
      { y: "1957", t: ["Римский договор — ЕЭС, «общий рынок»", "Rim shartnomasi — YeIH, «umumiy bozor»"] },
      { y: "1973", t: ["Вступили Британия, Ирландия, Дания", "Britaniya, Irlandiya, Daniya qo'shildi"] },
      { y: "1985", t: ["Шенгенское соглашение", "Shengen kelishuvi"] },
      { y: "1992", t: ["Маастрихтский договор — Европейский союз", "Maastrixt shartnomasi — Yevropa Ittifoqi"] },
      { y: "2002", t: ["Наличный евро", "Naqd yevro"] }
    ]},
    { type: "map", title: ["Ядро Европы", "Yevropa yadrosi"], steps: [
      { view: [-6, 40, 20, 56], year: "1957", text: ["Шесть основателей: Франция, ФРГ, Италия, Бельгия, Нидерланды, Люксембург.", "Olti asoschi: Fransiya, GFR, Italiya, Belgiya, Niderlandiya, Lyuksemburg."], marks: [{ c: "parij", t: ["Франция", "Fransiya"] }, { c: "bryussel", t: ["Бельгия", "Belgiya"] }, { c: "amsterdam", t: ["Нидерланды", "Niderlandiya"] }, { c: "rim", t: ["Римский договор", "Rim shartnomasi"] }, { c: "gamburg", t: ["ФРГ", "GFR"] }] },
      { view: [-6, 40, 20, 56], year: "1992", text: ["Маастрихт — рождение ЕС; столица институтов — Брюссель, Страсбург.", "Maastrixt — YeI tug'ilishi; institutlar markazi — Bryussel, Strasburg."], marks: [{ c: "maastrixt", t: ["Маастрихт", "Maastrixt"] }, { c: "strasburg", t: ["Европарламент", "Yevroparlament"] }] }
    ]},
    { type: "person", name: ["Робер Шуман", "Rober Shuman"], years: "1886–1963", role: ["Министр иностранных дел Франции, «отец Европы»", "Fransiya tashqi ishlar vaziri, «Yevropa otasi»"], look: { hat: "none", beard: "none", robe: "#2a2a3a", robe2: "#5a5a6a", hair: "#9a9a9a", old: true }, facts: [
      ["9 мая 1950 г. — «декларация Шумана»: объединить уголь и сталь Франции и Германии.", "1950-yil 9-may — «Shuman deklaratsiyasi»: Fransiya va Germaniya ko'mir va po'latini birlashtirish."],
      ["Цель — сделать войну между ними «невозможной физически».", "Maqsad — ular o'rtasidagi urushni «jismonan imkonsiz» qilish."],
      ["9 мая отмечается как День Европы.", "9-may Yevropa kuni sifatida nishonlanadi."]
    ]}
  ],
  recap: [
    { h: ["1957", "1957"], t: ["Римский договор.", "Rim shartnomasi."] },
    { h: ["1992", "1992"], t: ["Маастрихт — ЕС.", "Maastrixt — YeI."] }
  ],
  qa: [
    { q: ["Почему интеграция началась с угля и стали?", "Integratsiya nega ko'mir va po'latdan boshlandi?"], a: ["Это основа военной промышленности — общий контроль исключал войну.", "Bu harbiy sanoat asosi — umumiy nazorat urushni istisno qilgan."] },
    { q: ["Что даёт Шенген?", "Shengen nima beradi?"], a: ["Поездки между странами без паспортного контроля.", "Davlatlar o'rtasida pasport nazoratisiz sayohat."] }
  ],
  quiz: [
    { q: ["Европейский союз создан договором в…", "Yevropa Ittifoqi qaysi shartnoma bilan tuzilgan?"], o: [["Маастрихте", "Maastrixt"], ["Риме", "Rim"], ["Шенгене", "Shengen"], ["Париже", "Parij"]], a: 0 },
    { q: ["«Отец Европы»:", "«Yevropa otasi»:"], o: [["Шуман", "Shuman"], ["Черчилль", "Cherchill"], ["Аденауэр", "Adenauer"], ["де Голль", "de Goll"]], a: 0 }
  ],
  cards: [
    { f: ["ЕЭС", "YeIH"], b: ["Европейское экономическое сообщество", "Yevropa iqtisodiy hamjamiyati"] },
    { f: ["Евро", "Yevro"], b: ["Общая валюта ЕС", "YeI umumiy valyutasi"] }
  ],
  homework: ["Плюсы и минусы интеграции.", "Integratsiyaning ijobiy va salbiy tomonlari."]
}
);
