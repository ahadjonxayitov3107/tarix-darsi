// 8-sinf. Jahon tarixi — II bob: Osiyo, Afrika va Amerika xalqlari
COURSES["8-jahon"].topics.push(
{
  id: 11, num: "11",
  title: ["Султанат, объединивший три континента (Османская империя)", "Uch qit'ani birlashtirgan sultonlik (Usmonlilar davlati)"],
  sub: ["От бейлика Османа до Сулеймана Великолепного", "Usmon bekligidan Sulaymon Qonuniygacha"],
  slides: [
    { type: "timeline", title: ["Рост державы", "Davlatning o'sishi"], events: [
      { y: "1299", t: ["Осман I основал независимый бейлик в Малой Азии", "Usmon I Kichik Osiyoda mustaqil beklik asosladi"] },
      { y: "1326", t: ["Орхан взял Бурсу — первая столица", "O'rxon Bursani oldi — birinchi poytaxt"] },
      { y: "1389", t: ["Мурад I победил на Косовом поле", "Murod I Kosovo maydonida g'alaba qozondi"] },
      { y: "1402", t: ["Баязид разбит Амиром Темуром при Анкаре", "Boyazid Anqarada Amir Temurdan yengildi"] },
      { y: "1453", t: ["Мехмед II Фатих взял Константинополь — Стамбул", "Mehmed II Fotih Konstantinopolni oldi — Istanbul"] },
      { y: "1520–1566", t: ["Сулейман Кануни: держава от Вены до Багдада и Алжира", "Sulaymon Qonuniy: davlat Venadan Bag'dod va Jazoirgacha"] }
    ]},
    { type: "battle", title: ["Взятие Константинополя", "Konstantinopolning olinishi"], year: ["29 мая 1453", "1453-yil 29-may"], place: ["Стены Феодосия", "Feodosiy devorlari"], terrain: "none",
      a: { n: ["Мехмед II", "Mehmed II"], c: "gold", k: "inf" }, b: { n: ["Константин XI", "Konstantin XI"], c: "red", k: "inf" },
      phases: [
        { t: ["Осада 53 дня: огромная пушка мастера Урбана бьёт по стенам.", "53 kunlik qamal: usta Urbanning ulkan to'pi devorlarga o'q uzadi."], a: [[40, 20], [35, 45], [40, 70], [35, 90]], b: [[140, 25], [140, 50], [140, 75]] },
        { t: ["Корабли перетащили по суше в бухту Золотой Рог.", "Kemalar quruqlikdan Oltin Shox ko'rfaziga sudrab o'tkazildi."], a: [[60, 20], [55, 45], [60, 70], [120, 92]], b: [[140, 25], [140, 50], [140, 75]] },
        { t: ["Штурм янычар — город пал, последний император погиб. Конец Византии.", "Yangicherilar hujumi — shahar quladi, so'nggi imperator halok bo'ldi. Vizantiya tugadi."], a: [[120, 25], [125, 45], [120, 70], [135, 88]], b: [[170, 30], null, null], fx: "clash" }
      ]
    },
    { type: "person", name: ["Сулейман I Великолепный (Кануни)", "Sulaymon I Qonuniy"], years: "1494–1566", role: ["Османский султан (1520–1566)", "Usmonli sulton (1520–1566)"], look: { hat: "turban", beard: "short", robe: "#1f5a3a", robe2: "#d4af37", hair: "#2a2018", beardColor: "#2a2018" }, facts: [
      ["«Кануни» — «Законодатель»: свод законов для всей империи.", "«Qonuniy» — butun imperiya uchun qonunlar to'plami."],
      ["Взял Белград (1521), Родос, разбил венгров при Мохаче (1526), осаждал Вену (1529).", "Belgrad (1521), Rodosni oldi, Moxachda vengerlarni yengdi (1526), Venani qamal qildi (1529)."],
      ["Зодчий Синан построил мечеть Сулеймание.", "Me'mor Sinan Sulaymoniya masjidini qurdi."]
    ]},
    { type: "relic", kind: "zambarak", name: ["Пушка Урбана", "Urban to'pi"], what: ["Бомбарда, 1453", "Bombarda, 1453"], facts: [
      ["Длина около 8 м, ядро весом до 500 кг.", "Uzunligi 8 m ga yaqin, o'q og'irligi 500 kg gacha."],
      ["Тащили 60 быков; стреляла 7 раз в день.", "60 ho'kiz sudragan; kuniga 7 marta otgan."]
    ]}
  ],
  recap: [
    { h: ["1453", "1453"], t: ["Падение Константинополя.", "Konstantinopol qulashi."] },
    { h: ["Кануни", "Qonuniy"], t: ["Сулейман-законодатель.", "Qonunchi Sulaymon."] }
  ],
  qa: [
    { q: ["Кто такие янычары?", "Yangicherilar kimlar?"], a: ["Пехотинцы-гвардейцы султана, обученные с детства.", "Bolalikdan tarbiyalangan sultonning piyoda gvardiyasi."] },
    { q: ["Почему падение Константинополя изменило торговлю?", "Konstantinopol qulashi savdoni qanday o'zgartirdi?"], a: ["Османы контролировали пути на Восток — европейцы искали морской путь.", "Usmonlilar Sharq yo'llarini nazorat qildi — yevropaliklar dengiz yo'lini izladi."] }
  ],
  quiz: [
    { q: ["Кто взял Константинополь?", "Konstantinopolni kim oldi?"], o: [["Мехмед II", "Mehmed II"], ["Осман I", "Usmon I"], ["Баязид", "Boyazid"], ["Селим I", "Salim I"]], a: 0 },
    { q: ["Первая столица османов:", "Usmonlilarning birinchi poytaxti:"], o: [["Стамбул", "Istanbul"], ["Бурса", "Bursa"], ["Анкара", "Anqara"], ["Эдирне", "Edirna"]], a: 1 }
  ],
  cards: [
    { f: ["Янычары", "Yangicherilar"], b: ["Гвардия султана", "Sulton gvardiyasi"] },
    { f: ["Синан", "Sinan"], b: ["Великий османский зодчий", "Buyuk usmonli me'mor"] }
  ],
  homework: ["Почему держава названа «султанатом трёх континентов»?", "Davlat nega «uch qit'a sultonligi» deb ataladi?"]
},
{
  id: 12, num: "12",
  title: ["Иран в Средние века", "O'rta asrlarda Eron"],
  sub: ["Хулагуиды, туркменские династии, Сефевиды", "Huloguylar, turkman sulolalari, Safaviylar"],
  slides: [
    { type: "timeline", title: ["Династии", "Sulolalar"], events: [
      { y: "1256–1353", t: ["Государство Хулагуидов (Ильханов); 1258 — взятие Багдада", "Huloguylar (Elxonlar) davlati; 1258 — Bag'dodning olinishi"] },
      { y: "1295–1304", t: ["Газан-хан принял ислам, провёл налоговую реформу; визирь Рашид ад-Дин", "G'ozonxon islomni qabul qildi, soliq islohoti; vazir Rashididdin"] },
      { y: "1380–1405", t: ["Иран в державе Амира Темура", "Eron Amir Temur saltanatida"] },
      { y: ["XV в.", "XV asr"], t: ["Кара-Коюнлу и Ак-Коюнлу (Узун Хасан)", "Qoraqo'yunlu va Oqqo'yunlu (Uzun Hasan)"] },
      { y: "1501", t: ["Исмаил I Сефевид взял Тебриз — шиизм стал государственной религией", "Ismoil I Safaviy Tabrizni oldi — shialik davlat dini bo'ldi"] },
      { y: "1514", t: ["Чалдыранская битва: османы разбили Сефевидов", "Chaldiron jangi: usmonlilar Safaviylarni yengdi"] }
    ]},
    { type: "map", title: ["Столицы Ирана", "Eron poytaxtlari"], steps: [
      { view: [40, 25, 64, 42], year: "XIII–XIV", text: ["Столица Хулагуидов — Тебриз (затем Султания).", "Huloguylar poytaxti — Tabriz (keyin Sultoniya)."], marks: [{ c: "tabriz", t: ["Тебриз", "Tabriz"] }, { c: "bagdod", t: ["1258", "1258"] }] },
      { view: [40, 25, 64, 42], year: "1514", text: ["Чалдыран — османская артиллерия против кызылбашей.", "Chaldiron — usmonli artilleriyasi qizilboshlarga qarshi."], battles: [{ c: "kaldiran" }] },
      { view: [40, 25, 64, 42], year: "1598", text: ["Шах Аббас перенёс столицу в Исфахан.", "Shoh Abbos poytaxtni Isfahonga ko'chirdi."], marks: [{ c: "isfahon", t: ["Исфахан", "Isfahon"] }] }
    ]},
    { type: "relic", kind: "kitob", name: ["«Джами ат-таварих»", "«Jome' ut-tavorix»"], what: ["Рашид ад-Дин, 1310", "Rashididdin, 1310"], facts: [
      ["«Сборник летописей» — первая всемирная история.", "«Solnomalar to'plami» — birinchi umumjahon tarixi."],
      ["Описаны монголы, тюрки, китайцы, индийцы, франки.", "Mo'g'ullar, turklar, xitoylar, hindlar, franklar tasvirlangan."],
      ["Иллюстрирован яркими миниатюрами.", "Yorqin miniatyuralar bilan bezatilgan."]
    ]}
  ],
  recap: [
    { h: ["1258", "1258"], t: ["Хулагу взял Багдад.", "Hulogu Bag'dodni oldi."] },
    { h: ["1501", "1501"], t: ["Сефевиды.", "Safaviylar."] }
  ],
  qa: [
    { q: ["Кто такие кызылбаши?", "Qizilboshlar kimlar?"], a: ["Тюркские воины Сефевидов в красных шапках.", "Safaviylarning qizil qalpoqli turkiy jangchilari."] },
    { q: ["Чем знаменит Газан-хан?", "G'ozonxon nima bilan mashhur?"], a: ["Принял ислам, упорядочил налоги, развивал науку.", "Islomni qabul qildi, soliqlarni tartibga soldi, ilmni rivojlantirdi."] }
  ],
  quiz: [
    { q: ["Основатель Сефевидов:", "Safaviylar asoschisi:"], o: [["Исмаил I", "Ismoil I"], ["Газан", "G'ozon"], ["Узун Хасан", "Uzun Hasan"], ["Аббас", "Abbos"]], a: 0 },
    { q: ["Автор «Сборника летописей»:", "«Solnomalar to'plami» muallifi:"], o: [["Рашид ад-Дин", "Rashididdin"], ["Джувейни", "Juvayniy"], ["Язди", "Yazdiy"], ["Хафиз", "Hofiz"]], a: 0 }
  ],
  cards: [
    { f: ["Ильхан", "Elxon"], b: ["Титул Хулагуидов", "Huloguylar unvoni"] },
    { f: ["Чалдыран", "Chaldiron"], b: ["Битва 1514 г.", "1514-yilgi jang"] }
  ],
  homework: ["Таблица династий Ирана.", "Eron sulolalari jadvali."]
},
{
  id: 13, num: "13",
  title: ["Золотая Орда", "Oltin O'rda"],
  sub: ["Улус Джучи (1243–1502)", "Jo'chi ulusi (1243–1502)"],
  slides: [
    { type: "map", title: ["Улус Джучи", "Jo'chi ulusi"], steps: [
      { view: [30, 38, 75, 58], year: "1243", text: ["Батый основал государство; столица — Сарай на Волге.", "Botu davlatga asos soldi; poytaxt — Volgadagi Saroy."], marks: [{ c: "saroy", t: ["Сарай-Бату", "Saroy-Botu"] }, { c: "urganch", t: ["Хорезм", "Xorazm"] }] },
      { view: [30, 38, 75, 58], year: "1391–1395", text: ["Тохтамыш разбит Амиром Темуром у Кундузчи и на Тереке; Сарай разрушен.", "To'xtamish Amir Temurdan Qunduzcha va Terekda yengildi; Saroy vayron bo'ldi."], battles: [{ c: "qunduzcha" }, { c: "terek" }] },
      { view: [30, 38, 75, 58], year: "XV", text: ["Распад: Казанское, Крымское, Астраханское, Сибирское ханства, Ногайская Орда.", "Parchalanish: Qozon, Qrim, Astraxan, Sibir xonliklari, No'g'ay O'rdasi."], marks: [{ c: "qozon", t: ["Казань", "Qozon"] }, { c: "astraxan", t: ["Астрахань", "Astraxan"] }, { c: "sibir", t: ["Сибирь", "Sibir"] }] }
    ]},
    { type: "person", name: ["Узбек-хан", "O'zbekxon"], years: "1282–1341", role: ["Хан Золотой Орды (1313–1341)", "Oltin O'rda xoni (1313–1341)"], look: { hat: "fur", beard: "short", robe: "#5a3a1a", robe2: "#d4af37", hair: "#2a2018", beardColor: "#2a2018" }, facts: [
      ["Объявил ислам государственной религией.", "Islomni davlat dini deb e'lon qildi."],
      ["Расцвет Орды: построен Сарай-Берке, оживилась торговля.", "O'rdaning gullagan davri: Saroy-Berka qurildi, savdo jonlandi."],
      ["Ибн Баттута описал его роскошную ставку.", "Ibn Battuta uning hashamatli qarorgohini tasvirlagan."]
    ]},
    { type: "relic", kind: "yorliq", name: ["Ханский ярлык и пайцза", "Xon yorlig'i va paysa"], what: ["Грамота и пропуск", "Yorliq va yo'llanma"], facts: [
      ["Ярлык давал русским князьям право на княжение.", "Yorliq rus knyazlariga knyazlik huquqini bergan."],
      ["Пайцза — металлическая табличка гонца с правом брать коней на ямах.", "Paysa — chopar uchun yomlarda ot olish huquqini beruvchi metall lavha."]
    ]}
  ],
  recap: [
    { h: ["Сарай", "Saroy"], t: ["Столица на Волге.", "Volgadagi poytaxt."] },
    { h: ["1395", "1395"], t: ["Разгром Тохтамыша.", "To'xtamishning tor-mor etilishi."] }
  ],
  qa: [
    { q: ["Почему ослабла Золотая Орда?", "Oltin O'rda nega zaiflashdi?"], a: ["Смуты («великая замятня»), чума, удары Темура, рост Москвы.", "Nizolar («buyuk g'alayon»), vabo, Temur zarbalari, Moskvaning kuchayishi."] },
    { q: ["Как связано имя «узбек» с Ордой?", "«O'zbek» nomi O'rda bilan qanday bog'liq?"], a: ["Кочевников восточной части Улуса Джучи стали называть узбеками.", "Jo'chi ulusining sharqiy qismi ko'chmanchilari o'zbeklar deb atala boshladi."] }
  ],
  quiz: [
    { q: ["Основатель Золотой Орды:", "Oltin O'rda asoschisi:"], o: [["Батый", "Botu"], ["Узбек", "O'zbek"], ["Тохтамыш", "To'xtamish"], ["Мамай", "Mamay"]], a: 0 },
    { q: ["При ком ислам стал государственной религией?", "Kim davrida islom davlat dini bo'ldi?"], o: [["Батый", "Botu"], ["Узбек-хан", "O'zbekxon"], ["Берке", "Berka"], ["Едигей", "Edigu"]], a: 1 }
  ],
  cards: [
    { f: ["Пайцза", "Paysa"], b: ["Пропуск гонца", "Chopar yo'llanmasi"] },
    { f: ["Ям", "Yom"], b: ["Почтовая станция", "Pochta bekati"] }
  ],
  homework: ["Какие ханства возникли после распада Орды?", "O'rda parchalangach qaysi xonliklar paydo bo'ldi?"]
},
{
  id: 14, num: "14",
  title: ["Индия в Средние века", "O'rta asrlarda Hindiston"],
  sub: ["Делийский султанат и Виджаянагар", "Dehli sultonligi va Vijayanagar"],
  slides: [
    { type: "timeline", title: ["Этапы", "Bosqichlar"], events: [
      { y: "1206", t: ["Кутб ад-Дин Айбек основал Делийский султанат", "Qutbiddin Oybek Dehli sultonligini asosladi"] },
      { y: "1296–1316", t: ["Ала ад-Дин Хильджи отразил монголов, контроль цен на рынках", "Alouddin Xalji mo'g'ullarni qaytardi, bozor narxlarini nazorat qildi"] },
      { y: "1336", t: ["На юге основана империя Виджаянагар", "Janubda Vijayanagar imperiyasi asoslandi"] },
      { y: "1398", t: ["Поход Амира Темура на Дели", "Amir Temurning Dehliga yurishi"] },
      { y: "1526", t: ["Бабур победил при Панипате — начало империи Бабуридов", "Bobur Panipatda g'alaba qozondi — Boburiylar imperiyasi boshlandi"] }
    ]},
    { type: "relic", kind: "minora", name: ["Кутб-Минар", "Qutb minor"], what: ["Дели, 1199–1220", "Dehli, 1199–1220"], facts: [
      ["Высота 72,5 м — самый высокий кирпичный минарет в мире.", "Balandligi 72,5 m — dunyodagi eng baland g'isht minora."],
      ["Рядом — железная колонна IV века, которая не ржавеет.", "Yonida — zanglamaydigan IV asr temir ustuni."],
      ["Объект всемирного наследия ЮНЕСКО.", "YUNESKO jahon merosi obyekti."]
    ]},
    { type: "points", title: ["Общество Индии", "Hindiston jamiyati"], items: [
      { h: ["Касты", "Kastalar"], t: ["Сохранялись варны и тысячи каст по ремеслу.", "Varnalar va kasbga ko'ra minglab kastalar saqlangan."] },
      { h: ["Религии", "Dinlar"], t: ["Индуизм, ислам; позже сикхизм (гуру Нанак).", "Hinduizm, islom; keyinroq sikhizm (guru Nanak)."] },
      { h: ["Богатства", "Boyliklar"], t: ["Хлопок, пряности, алмазы Голконды.", "Paxta, ziravorlar, Golkonda olmoslari."] }
    ]}
  ],
  recap: [
    { h: ["1206", "1206"], t: ["Делийский султанат.", "Dehli sultonligi."] },
    { h: ["1526", "1526"], t: ["Панипат, Бабур.", "Panipat, Bobur."] }
  ],
  qa: [
    { q: ["Почему монголы не завоевали Индию?", "Mo'g'ullar nega Hindistonni bosib ololmadi?"], a: ["Делийские султаны (Хильджи) отразили их набеги.", "Dehli sultonlari (Xaljiylar) hujumlarini qaytargan."] },
    { q: ["Чем Виджаянагар отличался от Дели?", "Vijayanagar Dehlidan nimasi bilan farq qilgan?"], a: ["Индуистская империя юга, богатая храмами и торговлей.", "Ibodatxona va savdoga boy janubiy hindu imperiyasi."] }
  ],
  quiz: [
    { q: ["Высота Кутб-Минара:", "Qutb minor balandligi:"], o: ["35 м", "50 м", "72,5 м", "100 м"], a: 2 },
    { q: ["Основатель Делийского султаната:", "Dehli sultonligi asoschisi:"], o: [["Кутб ад-Дин Айбек", "Qutbiddin Oybek"], ["Бабур", "Bobur"], ["Хильджи", "Xalji"], ["Ашока", "Ashoka"]], a: 0 }
  ],
  cards: [
    { f: ["Каста", "Kasta"], b: ["Замкнутая наследственная группа", "Yopiq merosiy guruh"] },
    { f: ["Виджаянагар", "Vijayanagar"], b: ["«Город победы» на юге", "Janubdagi «G'alaba shahri»"] }
  ],
  homework: ["Почему Индию называли «страной чудес»?", "Hindistonni nega «mo'jizalar yurti» deyishgan?"]
},
{
  id: 15, num: "15",
  title: ["Китай в Средние века", "O'rta asrlarda Xitoy"],
  sub: ["Юань и Мин, плавания Чжэн Хэ", "Yuan va Min, Chjen Xe sayohatlari"],
  slides: [
    { type: "timeline", title: ["Династии", "Sulolalar"], events: [
      { y: "960–1279", t: ["Сун: бумажные деньги, порох, компас, книгопечатание", "Sun: qog'oz pul, porox, kompas, kitob bosish"] },
      { y: "1271–1368", t: ["Монгольская Юань (Хубилай); Марко Поло в Китае", "Mo'g'ul Yuan sulolasi (Xubilay); Marko Polo Xitoyda"] },
      { y: "1351–1368", t: ["Восстание «красных повязок»", "«Qizil bog'ichlilar» qo'zg'oloni"] },
      { y: "1368", t: ["Чжу Юаньчжан основал Мин", "Chju Yuanchjan Min sulolasini asosladi"] },
      { y: "1420", t: ["Столица — Пекин, построен Запретный город", "Poytaxt — Pekin, Taqiqlangan shahar qurildi"] }
    ]},
    { type: "map", title: ["Плавания Чжэн Хэ", "Chjen Xe sayohatlari"], steps: [
      { view: [40, -10, 125, 40], year: "1405", text: ["Адмирал Чжэн Хэ — 62 огромных корабля и 27 тыс. человек.", "Admiral Chjen Xe — 62 ta ulkan kema va 27 ming kishi."], marks: [{ c: "nankin", t: ["Нанкин", "Nankin"] }] },
      { view: [40, -10, 125, 40], year: "1405–1433", text: ["7 плаваний: Индия, Аравия, Восточная Африка.", "7 sayohat: Hindiston, Arabiston, Sharqiy Afrika."], routes: [["nankin", "singapur", "kalikut", "aden", "nayrobi"]] },
      { view: [40, -10, 125, 40], year: "1433", text: ["Плавания прекращены — Китай закрылся от мира.", "Sayohatlar to'xtatildi — Xitoy dunyodan yopildi."] }
    ]},
    { type: "relic", kind: "kema", name: ["«Корабль сокровищ»", "«Xazina kemasi»"], what: ["Флот Чжэн Хэ", "Chjen Xe floti"], facts: [
      ["Длина до 120 м — в 5 раз больше каравеллы Колумба.", "Uzunligi 120 m gacha — Kolumb karavellasidan 5 baravar katta."],
      ["9 мачт, водонепроницаемые отсеки.", "9 machta, suv o'tkazmaydigan bo'limlar."],
      ["Из Африки привезли жирафа как «единорога».", "Afrikadan jirafani «yakkashox» deb olib kelishgan."]
    ]}
  ],
  recap: [
    { h: ["1368", "1368"], t: ["Начало Мин.", "Min boshlanishi."] },
    { h: ["Чжэн Хэ", "Chjen Xe"], t: ["7 плаваний.", "7 sayohat."] }
  ],
  qa: [
    { q: ["Какие изобретения дал миру Китай?", "Xitoy dunyoga qaysi ixtirolarni berdi?"], a: ["Бумагу, порох, компас, книгопечатание, фарфор.", "Qog'oz, porox, kompas, kitob bosish, chinni."] },
    { q: ["Почему Мин прекратил плавания?", "Min nega sayohatlarni to'xtatdi?"], a: ["Дорого и не нужно — угроза шла с севера; Китай закрылся.", "Qimmat va keraksiz — xavf shimoldan edi; Xitoy yopildi."] }
  ],
  quiz: [
    { q: ["Кто основал Мин?", "Minni kim asosladi?"], o: [["Хубилай", "Xubilay"], ["Чжу Юаньчжан", "Chju Yuanchjan"], ["Чжэн Хэ", "Chjen Xe"], ["Конфуций", "Konfutsiy"]], a: 1 },
    { q: ["Сколько плаваний совершил Чжэн Хэ?", "Chjen Xe necha marta sayohat qilgan?"], o: ["3", "5", "7", "10"], a: 2 }
  ],
  cards: [
    { f: ["Запретный город", "Taqiqlangan shahar"], b: ["Дворец императоров в Пекине", "Pekindagi imperatorlar saroyi"] },
    { f: ["Великая стена", "Buyuk devor"], b: ["Перестроена при Мин", "Min davrida qayta qurilgan"] }
  ],
  homework: ["Карта плаваний Чжэн Хэ.", "Chjen Xe sayohatlari xaritasi."]
},
{
  id: 16, num: "16",
  title: ["Япония и Корея в Средние века", "O'rta asrlarda Yaponiya va Koreya"],
  sub: ["Сёгуны, самураи, корейская азбука", "Syogunlar, samuraylar, koreys alifbosi"],
  slides: [
    { type: "map", title: ["Монголы против Японии", "Mo'g'ullar Yaponiyaga qarshi"], steps: [
      { view: [118, 28, 145, 44], year: "1274", text: ["Флот Хубилая высадился на Кюсю — буря разметала корабли.", "Xubilay floti Kyusyuga tushdi — bo'ron kemalarni sochib yubordi."], routes: [["kesong", "tsusima", "nagasaki"]] },
      { view: [118, 28, 145, 44], year: "1281", text: ["Второй поход — снова тайфун «камикадзе» («божественный ветер»).", "Ikkinchi yurish — yana «kamikadze» («ilohiy shamol») to'foni."], battles: [{ c: "nagasaki" }] },
      { view: [118, 28, 145, 44], year: "1192–1333", text: ["Правит сёгун из Камакуры; император лишь символ.", "Kamakuradagi syogun boshqaradi; imperator faqat ramz."], marks: [{ c: "kamakura", t: ["Камакура", "Kamakura"] }, { c: "kioto", t: ["Киото — император", "Kioto — imperator"] }] }
    ]},
    { type: "relic", kind: "qilich", name: ["Катана и бусидо", "Katana va busido"], what: ["Меч самурая", "Samuray qilichi"], facts: [
      ["Клинок ковали из слоёв стали, складывая их тысячи раз.", "Tig' po'lat qatlamlarini minglab marta buklab yasalgan."],
      ["Бусидо — «путь воина»: верность господину, честь, бесстрашие.", "Busido — «jangchi yo'li»: xo'jayinga sadoqat, sharaf, qo'rqmaslik."]
    ]},
    { type: "person", name: ["Седжон Великий", "Buyuk Sejon"], years: "1397–1450", role: ["Король Кореи (Чосон)", "Koreya qiroli (Choson)"], look: { hat: "scholar", beard: "short", robe: "#a01f2a", robe2: "#d4af37", hair: "#1a1a1a", beardColor: "#1a1a1a" }, facts: [
      ["1443: создал алфавит хангыль — 28 букв.", "1443: hangul alifbosini yaratdi — 28 harf."],
      ["Академия «Чипхёнджон» — дворец мудрецов.", "«Chiphyonjon» akademiyasi — donishmandlar saroyi."],
      ["Изобретены дождемер, солнечные и водяные часы.", "Yomg'ir o'lchagich, quyosh va suv soatlari ixtiro qilingan."]
    ]}
  ],
  recap: [
    { h: ["1281", "1281"], t: ["«Камикадзе».", "«Kamikadze»."] },
    { h: ["1443", "1443"], t: ["Хангыль.", "Hangul."] }
  ],
  qa: [
    { q: ["Кто такой сёгун?", "Syogun kim?"], a: ["Военный правитель Японии при императоре-символе.", "Ramziy imperator davridagi Yaponiyaning harbiy hukmdori."] },
    { q: ["Зачем Седжон создал новую азбуку?", "Sejon nega yangi alifbo yaratdi?"], a: ["Иероглифы трудны — простой народ должен уметь читать.", "Iyerogliflar qiyin — oddiy xalq o'qiy olishi kerak edi."] }
  ],
  quiz: [
    { q: ["«Божественный ветер» по-японски:", "Yaponcha «ilohiy shamol»:"], o: [["Самурай", "Samuray"], ["Камикадзе", "Kamikadze"], ["Бусидо", "Busido"], ["Сёгун", "Syogun"]], a: 1 },
    { q: ["Корейский алфавит:", "Koreys alifbosi:"], o: [["Хангыль", "Hangul"], ["Кана", "Kana"], ["Санскрит", "Sanskrit"], ["Уйгурский", "Uyg'ur"]], a: 0 }
  ],
  cards: [
    { f: ["Самурай", "Samuray"], b: ["Японский воин-рыцарь", "Yapon ritsar-jangchisi"] },
    { f: ["Чосон", "Choson"], b: ["Корейская династия, 1392–1910", "Koreys sulolasi, 1392–1910"] }
  ],
  homework: ["Сравнить самурая и европейского рыцаря.", "Samuray va yevropa ritsarini taqqoslash."]
},
{
  id: 17, num: "17",
  title: ["Африка в Средние века", "O'rta asrlarda Afrika"],
  sub: ["Гана, Мали, Сонгай, Эфиопия, Зимбабве", "Gana, Mali, Songay, Efiopiya, Zimbabve"],
  slides: [
    { type: "map", title: ["Царства Африки", "Afrika podsholiklari"], steps: [
      { view: [-20, -25, 50, 25], year: "VIII–XI", text: ["Гана — «страна золота» на пути через Сахару.", "Gana — Sahroi Kabir yo'lidagi «oltin yurti»."], marks: [{ c: "timbuktu", t: ["Мали, Тимбукту", "Mali, Timbuktu"] }] },
      { view: [-20, -25, 50, 25], year: "1324", text: ["Манса Муса совершил хадж в Мекку через Каир.", "Mansa Muso Qohira orqali Makkaga haj qildi."], routes: [["timbuktu", "qohira", "makka"]] },
      { view: [-20, -25, 50, 25], year: "XII–XV", text: ["Эфиопия — христианское царство; Великий Зимбабве; суахилийские порты.", "Efiopiya — xristian podsholigi; Buyuk Zimbabve; suaxili portlari."], marks: [{ c: "addisabeba", t: ["Эфиопия", "Efiopiya"] }, { c: "zimbabve", t: ["Зимбабве", "Zimbabve"] }, { c: "zanzibar", t: ["Занзибар", "Zanzibar"] }] }
    ]},
    { type: "person", name: ["Манса Муса", "Mansa Muso"], years: "ок. 1280–1337", role: ["Правитель Мали", "Mali hukmdori"], look: { hat: "crown", beard: "short", robe: "#d4af37", robe2: "#7a4a1a", hair: "#1a1a1a", beardColor: "#1a1a1a" }, facts: [
      ["Считается богатейшим человеком в истории.", "Tarixdagi eng boy odam hisoblanadi."],
      ["В хадже раздал столько золота, что цена его в Каире упала на годы.", "Hajda shuncha oltin ulashdiki, Qohirada uning narxi yillarga tushib ketdi."],
      ["Построил мечеть Джингеребер в Тимбукту.", "Timbuktuda Jingereber masjidini qurdi."]
    ]},
    { type: "relic", kind: "qala", name: ["Великий Зимбабве", "Buyuk Zimbabve"], what: ["Каменный город, XI–XV вв.", "Tosh shahar, XI–XV asrlar"], facts: [
      ["Стены высотой до 11 м сложены без раствора.", "11 m gacha baland devorlar qorishmasiz terilgan."],
      ["Центр торговли золотом с Индийским океаном.", "Hind okeani bilan oltin savdosi markazi."]
    ]}
  ],
  recap: [
    { h: ["1324", "1324"], t: ["Хадж Мансы Мусы.", "Mansa Muso haji."] },
    { h: ["Тимбукту", "Timbuktu"], t: ["Город книг.", "Kitoblar shahri."] }
  ],
  qa: [
    { q: ["Что меняли в Сахаре?", "Sahroda nimaga nima almashtirilgan?"], a: ["Золото юга — на соль севера.", "Janub oltini — shimol tuziga."] },
    { q: ["Почему Тимбукту называли городом книг?", "Timbuktuni nega kitoblar shahri deyishgan?"], a: ["Медресе Санкоре и тысячи рукописей.", "Sankore madrasasi va minglab qo'lyozmalar."] }
  ],
  quiz: [
    { q: ["Богатейший правитель Мали:", "Malining eng boy hukmdori:"], o: [["Манса Муса", "Mansa Muso"], ["Сонни Али", "Sonni Ali"], ["Аския", "Askiya"], ["Сундиата", "Sundiata"]], a: 0 },
    { q: ["Христианское царство Африки:", "Afrikaning xristian podsholigi:"], o: [["Гана", "Gana"], ["Эфиопия", "Efiopiya"], ["Мали", "Mali"], ["Сонгай", "Songay"]], a: 1 }
  ],
  cards: [
    { f: ["Суахили", "Suaxili"], b: ["Торговые города восточного побережья", "Sharqiy sohil savdo shaharlari"] },
    { f: ["Сонгай", "Songay"], b: ["Империя XV–XVI вв.", "XV–XVI asrlar imperiyasi"] }
  ],
  homework: ["Рассказ «Путешествие Мансы Мусы».", "«Mansa Muso sayohati» hikoyasi."]
},
{
  id: 18, num: "18",
  title: ["Народы Америки в Средние века", "O'rta asrlarda Amerika xalqlari"],
  sub: ["Майя, ацтеки, инки", "Mayya, atsteklar, inklar"],
  slides: [
    { type: "map", title: ["Цивилизации Америки", "Amerika sivilizatsiyalari"], steps: [
      { view: [-115, -25, -50, 30], year: "III–X", text: ["Майя на Юкатане: города-государства, пирамиды, календарь.", "Yukatandagi mayyalar: shahar-davlatlar, piramidalar, kalendar."], marks: [{ c: "mexiko2", t: ["Юкатан — майя", "Yukatan — mayya"] }] },
      { view: [-115, -25, -50, 30], year: "1325", text: ["Ацтеки основали Теночтитлан на озере.", "Atsteklar ko'l ustida Tenochtitlanni asosladi."], marks: [{ c: "meksiko", t: ["Теночтитлан", "Tenochtitlan"] }] },
      { view: [-115, -25, -50, 30], year: "XV", text: ["Империя инков Тауантинсуйу — от Эквадора до Чили; столица Куско.", "Inklar imperiyasi Tauantinsuyu — Ekvadordan Chiligacha; poytaxt Kusko."], marks: [{ c: "kusko", t: ["Куско", "Kusko"] }] }
    ]},
    { type: "relic", kind: "piramida", name: ["Пирамида Кукулькана", "Kukulkan piramidasi"], what: ["Чичен-Ица, майя", "Chichen-Itsa, mayya"], facts: [
      ["365 ступеней — по числу дней в году.", "365 zinapoya — yildagi kunlar soniga ko'ra."],
      ["В дни равноденствия тень образует «змея», ползущего вниз.", "Kecha-kunduz tengligida soya pastga o'rmalayotgan «ilon»ni hosil qiladi."],
      ["Майя знали ноль и точный календарь.", "Mayyalar nol va aniq kalendarni bilgan."]
    ]},
    { type: "points", title: ["Инки", "Inklar"], items: [
      { h: ["Дороги", "Yo'llar"], t: ["40 000 км дорог, гонцы-часки, висячие мосты.", "40 000 km yo'llar, chaski-choparlar, osma ko'priklar."] },
      { h: ["Кипу", "Kipu"], t: ["Узелковое письмо для учёта.", "Hisob uchun tugunli yozuv."] },
      { h: ["Мачу-Пикчу", "Machu-Pikchu"], t: ["Город в горах на высоте 2400 м.", "2400 m balandlikdagi tog' shahri."] }
    ]}
  ],
  recap: [
    { h: ["1325", "1325"], t: ["Теночтитлан.", "Tenochtitlan."] },
    { h: ["Кипу", "Kipu"], t: ["Узелковое письмо.", "Tugunli yozuv."] }
  ],
  qa: [
    { q: ["Чем питались народы Америки?", "Amerika xalqlari nima bilan oziqlangan?"], a: ["Кукуруза, картофель, фасоль, томаты, какао.", "Makkajo'xori, kartoshka, loviya, pomidor, kakao."] },
    { q: ["Чего не знали индейцы?", "Hindular nimani bilishmagan?"], a: ["Колеса в хозяйстве, железа, лошадей.", "Xo'jalikda g'ildirak, temir, otlarni."] }
  ],
  quiz: [
    { q: ["Столица инков:", "Inklar poytaxti:"], o: [["Куско", "Kusko"], ["Теночтитлан", "Tenochtitlan"], ["Лима", "Lima"], ["Чичен-Ица", "Chichen-Itsa"]], a: 0 },
    { q: ["Кипу — это…", "Kipu — bu…"], o: [["храм", "ibodatxona"], ["узелковое письмо", "tugunli yozuv"], ["оружие", "qurol"], ["календарь", "kalendar"]], a: 1 }
  ],
  cards: [
    { f: ["Майя", "Mayya"], b: ["Цивилизация Юкатана", "Yukatan sivilizatsiyasi"] },
    { f: ["Часки", "Chaski"], b: ["Гонцы инков", "Inklar choparlari"] }
  ],
  match: [[["Майя", "Mayya"], ["Чичен-Ица", "Chichen-Itsa"]], [["Ацтеки", "Atsteklar"], ["Теночтитлан", "Tenochtitlan"]], [["Инки", "Inklar"], ["Куско", "Kusko"]]],
  homework: ["Какие продукты Америки мы едим сегодня?", "Bugun Amerikaning qaysi mahsulotlarini yeymiz?"]
}
);
