// 6-sinf. Qadimgi dunyo tarixi — IV bo'lim: O'rta Osiyo mil. avv. VI – milodiy III asrlar (§33–42)
COURSES["6-qad"].topics.push(
{
  id: 30, num: "33–34",
  title: ["Походы Ахеменидов в Среднюю Азию", "Ahamoniylarning O'rta Osiyoga yurishlari"],
  sub: ["Томарис, Фрада, Ширак", "To'maris, Frada, Shiroq"],
  slides: [
    { type: "map", title: ["Персы идут на Среднюю Азию", "Forslar O'rta Osiyoga yurishi"], steps: [
      { view: [44, 28, 75, 46], year: ["Кир II", "Kir II"], text: ["Первый Ахеменид, пошедший на Среднюю Азию: завоевал Парфию, Маргиану и Бактрию.", "O'rta Osiyoga yurgan birinchi Ahamoniy: Parfiya, Marg'iyona va Baqtriyani bosib oldi."], marks: [{ c: "persepol", t: ["Персия", "Fors"] }, { c: "marv", t: ["Маргиана", "Marg'iyona"] }, { c: "balx", t: ["Бактрия", "Baqtriya"] }], routes: [["persepol", "marv", "balx"]] },
      { view: [44, 28, 75, 46], year: ["530 г. до н. э.", "mil. avv. 530-yil"], text: ["Поход на массагетов. Их царица Томарис разбила персов; погиб и сам Кир.", "Massagetlarga yurish. Ularning malikasi To'maris forslarni tor-mor qildi; Kirning o'zi ham halok bo'ldi."], battles: [{ c: "urganch" }], routes: [["balx", "urganch"]] },
      { view: [44, 28, 75, 46], year: ["522 г. до н. э.", "mil. avv. 522-yil"], text: ["Восстание маргианца Фрады против Дария I; сатрап Бактрии Дадаршиш подавил его (Бехистунская надпись).", "Marg'iyonalik Frada Doro I ga qarshi qo'zg'olon ko'tardi; Baqtriya satrapi Dodarshish uni bostirdi (Behistun yozuvi)."], battles: [{ c: "marv" }] }
    ]},
    { type: "quote", text: ["«Эта битва была самой жестокой из всех битв… Массагеты одолели. Почти всё персидское войско пало, погиб и сам Кир».", "«Bu jang barcha janglarning eng shiddatlisi edi… Massagetlar g'olib chiqdi. Fors qo'shini deyarli butunlay qirildi, Kirning o'zi ham halok bo'ldi»."], by: ["Геродот", "Gerodot"] },
    { type: "person", name: ["Ширак", "Shiroq"], years: ["VI в. до н. э.", "mil. avv. VI asr"], role: ["Сакский пастух, герой (по Полиену)", "Sak cho'poni, qahramon (Poliyen bo'yicha)"], look: { hat: "kalpak", beard: "short", robe: "#7a5a3a", robe2: "#c9a46a", hair: "#2a1d12", beardColor: "#2a1d12" }, facts: [
      ["Вызвался провести войско Дария I тайными тропами в тыл сакам.", "Doro I qo'shinini yashirin so'qmoqlar bilan saklar ortiga olib o'tishni bo'yniga oldi."],
      ["7 дней по безводной пустыне — ни ключа, ни птицы, ни зверя. Персы поняли, что обмануты.", "7 kun suvsiz sahroda — na buloq, na qush, na hayvon. Forslar aldanganini tushundi."],
      ["«Я выиграл победу: чтобы отвести беду от саков, я заморил персов жаждой и голодом».", "«Men g'alaba qozondim: saklarni balodan qutqarish uchun forslarni tashnalik va ochlikdan qiynadim»."],
      ["Персы казнили мужественного пастуха.", "Forslar mard cho'ponni qatl etdi."]
    ]},
    { type: "points", title: ["Власть Ахеменидов", "Ahamoniylar hokimiyati"], items: [
      { h: ["3 сатрапии", "3 satraplik"], t: ["Земли Средней Азии разделили на 3 сатрапии; сатрапы — с неограниченной властью, чаще из рода Ахеменидов.", "O'rta Osiyo yerlari 3 satraplikka bo'lingan; satraplar cheksiz hokimiyatli, ko'pincha Ahamoniylar urug'idan."] },
      { h: ["Дань", "Soliq (o'lpon)"], t: ["Ежегодно: серебро, кони, верблюды, овцы, оружие, керамика, украшения, ткани, шкуры; трудовая повинность на стройках дворцов.", "Har yili: kumush, otlar, tuyalar, qo'ylar, qurol, sopol, bezaklar, gazlamalar, terilar; saroy qurilishida majburiy mehnat."] },
      { h: ["В войске Ксеркса", "Kserks qo'shinida"], t: ["Саки отличились при Марафоне. Бактрийцы, хорезмийцы, согдийцы — с луками и копьями, саки — с кинжалами и топорами; сакская и бактрийская конница — из лучших.", "Saklar Marafonda ajralib turgan. Baqtriyaliklar, xorazmliklar, so'g'diylar — kamon va nayzada, saklar — xanjar va oyboltada; sak va baqtriya otliqlari — eng yaxshilaridan."] }
    ]},
    { type: "relic", kind: "qilich", name: ["Сагарис и акинак", "Sagaris va akinak"], what: ["Оружие массагетов и саков", "Massaget va saklar quroli"], facts: [
      ["По Геродоту, наконечники копий, стрел и секир — из меди, пояса и головные уборы украшены золотом.", "Gerodot yozishicha, nayza, o'q va oybolta uchlari misdan, kamar va bosh kiyimlar oltin bilan bezatilgan."],
      ["Коням надевали медные нагрудники; Солнцу приносили в жертву коня — самое быстрое существо.", "Otlarga mis ko'krakbog' kiydirilgan; Quyoshga eng tez jonzot — ot qurbon qilingan."]
    ]},
    { type: "relic", kind: "arava", name: ["Амударьинский клад", "Amudaryo xazinasi"], what: ["«Клад Окса», найден в 1877 г.", "«Oks xazinasi», 1877-yilda topilgan"], facts: [
      ["Найден в долине Кобадиана (Древняя Бактрия); хранится в Британском музее в Лондоне.", "Qobodiyon vodiysida (Qadimgi Baqtriya) topilgan; Londondagi Britaniya muzeyida saqlanadi."],
      ["1880 г.: грабители напали на караван бухарских купцов, но капитан Бэртон отбил сокровища.", "1880-yil: qaroqchilar buxorolik savdogarlar karvoniga hujum qildi, ammo kapitan Berton xazinani qaytarib oldi."],
      ["Золотая колесница, браслеты, статуэтки — работа бактрийских мастеров.", "Oltin arava, bilaguzuklar, haykalchalar — baqtriyalik ustalar ishi."]
    ]},
    { type: "points", title: ["Хозяйство VI–IV вв. до н. э.", "Mil. avv. VI–IV asrlar xo'jaligi"], items: [
      { h: ["Ремесленные центры", "Hunarmandchilik markazlari"], t: ["Даратепа (Кашкадарья), Коктепа (Зарафшан), Хумбузтепа и Кюзелигыр (Хорезм).", "Doratepa (Qashqadaryo), Ko'ktepa (Zarafshon), Xumbuztepa va Kuzaliqir (Xorazm)."] },
      { h: ["Дворец в Сузах", "Suzadagi saroy"], t: ["Дарий писал: золото — из Бактрии, лазурит и сердолик — из Согдианы, синий самоцвет — из Хорезма.", "Doro yozgan: oltin — Baqtriyadan, lojuvard va aqiq — So'g'diyonadan, ko'k qimmatbaho tosh — Xorazmdan."] },
      { h: ["Первые монеты", "Ilk tangalar"], t: ["В V–IV вв. до н. э.; города с цитаделями, усадьбы, каналы и арыки.", "Mil. avv. V–IV asrlarda; arkli shaharlar, qo'rg'onlar, kanal va ariqlar."] }
    ]}
  ],
  recap: [
    { h: ["530 г. до н. э.", "mil. avv. 530-yil"], t: ["Томарис разбила Кира II.", "To'maris Kir II ni yengdi."] },
    { h: ["Ширак", "Shiroq"], t: ["Завёл персов в пустыню.", "Forslarni sahroga olib kirdi."] }
  ],
  qa: [
    { q: ["Кто возглавил восстание в Маргиане в 522 г. до н. э.?", "Mil. avv. 522-yilda Marg'iyonadagi qo'zg'olonni kim boshqargan?"], a: ["Маргианец Фрада.", "Marg'iyonalik Frada."] },
    { q: ["Что общего у Томарис и Ширака?", "To'maris va Shiroqning umumiy jihati nima?"], a: ["Бесстрашно защищали свободу родной земли.", "Ona yurt ozodligini qo'rqmay himoya qilgan."] },
    { q: ["Где хранится Амударьинский клад?", "Amudaryo xazinasi qayerda saqlanadi?"], a: ["В Британском музее в Лондоне.", "Londondagi Britaniya muzeyida."] }
  ],
  quiz: [
    { q: ["Царица массагетов:", "Massagetlar malikasi:"], o: [["Томарис", "To'maris"], ["Апама", "Apama"], ["Роксана", "Ravshanak"], ["Анахита", "Anahita"]], a: 0 },
    { q: ["Сколько сатрапий было в Средней Азии?", "O'rta Osiyoda nechta satraplik bo'lgan?"], o: ["2", "3", "5", "7"], a: 1 },
    { q: ["Кто рассказал о подвиге Ширака?", "Shiroq jasorati haqida kim yozgan?"], o: [["Геродот", "Gerodot"], ["Полиен", "Poliyen"], ["Арриан", "Arrian"], ["Ктесий", "Ktesiy"]], a: 1 },
    { q: ["Когда найден Амударьинский клад?", "Amudaryo xazinasi qachon topilgan?"], o: ["1822", "1877", "1905", "1896"], a: 1 }
  ],
  cards: [
    { f: ["Сатрап", "Satrap"], b: ["Наместник области у персов", "Forslarda viloyat noibi"] },
    { f: ["Сагарис", "Sagaris"], b: ["Боевой топор", "Jangovar oybolta"] },
    { f: ["Бехистунская надпись", "Behistun yozuvi"], b: ["Надпись Дария I о его победах", "Doro I ning g'alabalari haqidagi yozuv"] }
  ],
  order: [["Кир II завоевал Бактрию", "Kir II Baqtriyani bosib oldi"], ["Томарис разбила Кира", "To'maris Kirni yengdi"], ["Восстание Фрады", "Frada qo'zg'oloni"], ["Подвиг Ширака", "Shiroq jasorati"]],
  orderTitle: ["Порядок событий", "Voqealar tartibi"],
  homework: ["Рассказать о подвиге Ширака от лица сака.", "Shiroq jasoratini sak nomidan hikoya qilish."]
},
{
  id: 31, num: "35–36",
  title: ["Борьба против греко-македонских завоевателей", "Yunon-makedon bosqinchilariga qarshi kurash"],
  sub: ["Александр и Спитамен", "Iskandar va Spitamen"],
  slides: [
    { type: "points", title: ["Военное искусство народов Средней Азии", "O'rta Osiyo xalqlari harbiy san'ati"], items: [
      { h: ["Снаряжение", "Aslaha"], t: ["Панцири из металлических пластин, медные шлемы, акинак, мечи, сагарис, копья, луки.", "Metall plastinkali sovut, mis dubulg'a, akinak, qilich, sagaris, nayza, kamon."] },
      { h: ["Лавина конницы", "Otliqlar seli"], t: ["Всадники на полном скаку засыпали врага стрелами, даже отступая.", "Otliqlar chopib ketayotib, hatto chekinayotib ham dushmanni o'qqa tutgan."] },
      { h: ["Оборона", "Mudofaa"], t: ["Стены с башнями и бойницами, коридоры для лучников, пращи, ядра из камня и глины, ров с водой.", "Minorali, shinakli devorlar, kamonchilar yo'laklari, palaxmon, tosh va loy toshlar, suvli xandaq."] }
    ]},
    { type: "map", title: ["Поход Александра Македонского", "Iskandar Zulqarnayn yurishi"], steps: [
      { view: [20, 24, 80, 46], year: ["334–330 гг. до н. э.", "mil. avv. 334–330-yillar"], text: ["10-летний поход на Восток: Исс, Гавгамелы; разгром Дария III, последнего Ахеменида.", "Sharqqa 10 yillik yurish: Iss, Gavgamela; oxirgi Ahamoniy Doro III ning tor-mor etilishi."], battles: [{ c: "iss" }, { c: "gavgamela" }], routes: [["pella", "iss", "gavgamela", "bobil", "persepol"]] },
      { view: [55, 33, 75, 44], year: ["329 г. до н. э.", "mil. avv. 329-yil"], text: ["Бактры (Зариасп): сатрап Бесс отступил. Взята Мараканда, затем Кирополь на Сырдарье; у Ходжента — Александрия Эсхата.", "Baqtra (Zariasp): satrap Bess chekindi. Marokanda, so'ng Sirdaryodagi Kiropol olindi; Xo'jand yonida — Aleksandriya Esxata."], marks: [{ c: "balx", t: ["Бактры", "Baqtra"] }, { c: "samarqand", t: ["Мараканда", "Marokanda"] }, { c: "kiropol", t: ["Кирополь", "Kiropol"] }, { c: "xojand", t: ["Александрия Эсхата", "Aleksandriya Esxata"] }], routes: [["balx", "samarqand", "kiropol", "xojand"]] },
      { view: [55, 33, 75, 44], year: ["329–328 гг. до н. э.", "mil. avv. 329–328-yillar"], text: ["Спитамен осадил Мараканду и на реке Политимет (Зарафшан) уничтожил отряд около 3 тыс. македонцев.", "Spitamen Marokandani qamal qildi va Politimet (Zarafshon) daryosi bo'yida 3 mingga yaqin makedon otryadini yo'q qildi."], battles: [{ c: "samarqand" }, { c: "panjikent" }] }
    ]},
    { type: "person", name: ["Спитамен", "Spitamen"], years: ["† 328 г. до н. э.", "† mil. avv. 328-yil"], role: ["Вождь восстания согдийцев, бактрийцев и саков", "So'g'd, baqtriya va saklar qo'zg'oloni rahbari"], look: { hat: "kalpak", beard: "short", robe: "#6b2f2f", robe2: "#d4a24c", hair: "#1e1610", beardColor: "#1e1610" }, facts: [
      ["Талантливый организатор и полководец Согда.", "So'g'dning iste'dodli tashkilotchisi va sarkardasi."],
      ["Осадил Мараканду, а при подходе больших сил уводил войско в пустыню.", "Marokandani qamal qildi, katta kuch kelganda qo'shinni sahroga olib ketardi."],
      ["Впервые нанёс греко-македонцам поражение.", "Yunon-makedonlarni birinchi bo'lib mag'lub etdi."]
    ]},
    { type: "battle", title: ["Засада у Политимета", "Politimet yonidagi pistirma"], year: ["329 г. до н. э.", "mil. avv. 329-yil"], place: ["Река Зарафшан", "Zarafshon daryosi"], terrain: "steppe",
      a: { n: ["Согдийцы и саки (Спитамен)", "So'g'diylar va saklar (Spitamen)"], c: "gold", k: "cav" }, b: { n: ["Македонцы", "Makedonlar"], c: "red", k: "inf" },
      phases: [
        { t: ["Отряд македонцев (~3 тыс.) идёт к Мараканде по берегу реки.", "Makedon otryadi (~3 ming) daryo bo'ylab Marokandaga yuradi."], a: [[120, 15], [120, 75], [40, 15]], b: [[160, 40], [148, 45], [160, 52], [148, 57]] },
        { t: ["Из камышей полетели стрелы — всадники Спитамена окружают врага.", "Qamishzordan o'qlar yog'ildi — Spitamen otliqlari dushmanni o'raydi."], a: [[110, 25], [110, 70], [60, 30]], b: [[120, 42], [108, 47], [120, 54], [108, 59]], fx: "clash" },
        { t: ["Пехота с секирами отрезает путь — около 2 тыс. македонцев погибли. Миф о непобедимости развеян.", "Oyboltali piyodalar yo'lni kesadi — 2 mingga yaqin makedon halok bo'ldi. Yengilmaslik afsonasi barbod bo'ldi."], a: [[95, 35], [95, 60], [80, 48]], b: [[170, 20], null, null, null], fx: "fleeB" }
      ]
    },
    { type: "timeline", title: ["Конец восстания", "Qo'zg'olon oxiri"], events: [
      { y: ["Осень 328 г. до н. э.", "mil. avv. 328-yil kuzi"], t: ["Решающая битва: Спитамен проиграл и ушёл в пустыню, где его предательски убили вожди кочевников", "Hal qiluvchi jang: Spitamen yutqazib, sahroga chekindi; u yerda ko'chmanchi boshliqlar uni xoinona o'ldirdi"] },
      { y: ["327 г. до н. э.", "mil. avv. 327-yil"], t: ["Александр взял крепость Оксиарта и женился на его дочери Роксане (Равшанак)", "Iskandar Oksiart qal'asini oldi va uning qizi Ravshanakka (Roksana) uylandi"] },
      { y: ["~3 года", "~3 yil"], t: ["Подчинил лишь Маргиану, Бактрию, Согд и земли у Ходжента; Хорезм, Ташкент, Фергана остались свободными", "Faqat Marg'iyona, Baqtriya, So'g'd va Xo'jand atrofini bo'ysundirdi; Xorazm, Toshkent, Farg'ona ozod qoldi"] }
    ]},
    { type: "points", title: ["Последствия", "Oqibatlar"], items: [
      { h: ["Разорение", "Vayronagarchilik"], t: ["Многие города разрушены.", "Ko'p shaharlar vayron qilingan."] },
      { h: ["Александрии", "Aleksandriyalar"], t: ["Александрия на Оксе, Эсхата, Маргианская — гарнизоны пехоты и конницы.", "Oksdagi, Esxata, Marg'iyona Aleksandriyasi — piyoda va otliq garnizonlar."] },
      { h: ["Агема", "Agema"], t: ["В гвардию взяли знатных юношей, в т. ч. Итана — брата Роксаны; учили военному делу и греческой грамоте.", "Gvardiyaga zodagon yigitlar, jumladan Ravshanakning akasi Itan olindi; harbiy ish va yunon yozuvi o'rgatildi."] },
      { h: ["Слияние культур", "Madaniyatlar qo'shilishi"], t: ["Основа для государств Селевкидов, Греко-Бактрии и Парфии.", "Salavkiylar, Yunon-Baqtriya va Parfiya davlatlari uchun asos."] }
    ]}
  ],
  recap: [
    { h: ["Спитамен", "Spitamen"], t: ["Первое поражение македонцев в Согде.", "Makedonlarning So'g'ddagi ilk mag'lubiyati."] },
    { h: ["Александрия Эсхата", "Aleksandriya Esxata"], t: ["«Крайняя», у Ходжента.", "«Eng chekka», Xo'jand yonida."] }
  ],
  qa: [
    { q: ["Почему Спитамену удалось разгромить отряд македонцев?", "Spitamen nega makedon otryadini yengdi?"], a: ["Засада, знание местности, лучники-всадники и поддержка народа.", "Pistirma, joyni bilish, otliq kamonchilar va xalq madadi."] },
    { q: ["Какие земли Александр не смог подчинить?", "Iskandar qaysi yerlarni bo'ysundira olmadi?"], a: ["Хорезм, Ташкентский оазис и Фергану.", "Xorazm, Toshkent vohasi va Farg'onani."] },
    { q: ["Зачем бактрийских юношей учили грамоте?", "Baqtriyalik yigitlarga nega yozuv o'rgatilgan?"], a: ["Чтобы они служили новой власти и понимали команды и законы.", "Yangi hokimiyatga xizmat qilishi, buyruq va qonunlarni tushunishi uchun."] }
  ],
  quiz: [
    { q: ["Как в древности называли Зарафшан?", "Qadimda Zarafshon qanday atalgan?"], o: [["Окс", "Oks"], ["Яксарт", "Yaksart"], ["Политимет", "Politimet"], ["Тигр", "Dajla"]], a: 2 },
    { q: ["На ком женился Александр?", "Iskandar kimga uylangan?"], o: [["Апаме", "Apama"], ["Роксане", "Ravshanak"], ["Томарис", "To'maris"], ["Анахите", "Anahita"]], a: 1 },
    { q: ["Когда македонцы взяли Мараканду?", "Makedonlar Marokandani qachon olgan?"], o: [["334 г. до н. э.", "mil. avv. 334-yil"], ["329 г. до н. э.", "mil. avv. 329-yil"], ["323 г. до н. э.", "mil. avv. 323-yil"], ["312 г. до н. э.", "mil. avv. 312-yil"]], a: 1 }
  ],
  cards: [
    { f: ["Мараканда", "Marokanda"], b: ["Древний Самарканд", "Qadimgi Samarqand"] },
    { f: ["Окс / Яксарт", "Oks / Yaksart"], b: ["Амударья / Сырдарья", "Amudaryo / Sirdaryo"] },
    { f: ["Агема", "Agema"], b: ["Конная гвардия македонцев", "Makedonlarning otliq gvardiyasi"] }
  ],
  match: [[["Спитамен", "Spitamen"], ["Вождь восстания", "Qo'zg'olon rahbari"]], [["Бесс", "Bess"], ["Сатрап Бактрии", "Baqtriya satrapi"]], [["Роксана", "Ravshanak"], ["Дочь Оксиарта", "Oksiart qizi"]], [["Итан", "Itan"], ["Брат Роксаны", "Ravshanak akasi"]]],
  homework: ["Проследить по карте путь Александра по Средней Азии.", "Xaritada Iskandarning O'rta Osiyodagi yo'lini kuzatish."]
},
{
  id: 32, num: "37",
  title: ["Государство Селевкидов и Греко-Бактрийское царство", "Salavkiylar davlati va Yunon-Baqtriya podsholigi"],
  sub: ["Селевк, Антиох, Диодот", "Salavk, Antiox, Diodot"],
  slides: [
    { type: "timeline", title: ["После Александра", "Iskandardan keyin"], events: [
      { y: ["323 г. до н. э.", "mil. avv. 323-yil"], t: ["Смерть Александра; держава распалась на Македонское, Египетское и Сирийское царства", "Iskandar vafoti; saltanat Makedon, Misr va Suriya podsholiklariga bo'lindi"] },
      { y: ["312 г. до н. э.", "mil. avv. 312-yil"], t: ["Селевк — правитель Вавилона; в его державе — Двуречье, Персия, Парфия, Бактрия, Согд, Маргиана", "Salavk — Bobil hukmdori; davlatiga Ikki daryo oralig'i, Fors, Parfiya, Baqtriya, So'g'd, Marg'iyona kirdi"] },
      { y: ["С 280 г. до н. э.", "mil. avv. 280-yildan"], t: ["Правит Антиох — сын Селевка и Апамы, дочери Спитамена", "Salavk va Spitamen qizi Apamaning o'g'li Antiox hukmronligi"] },
      { y: ["250 г. до н. э.", "mil. avv. 250-yil"], t: ["Диодот объявил себя царём Бактрии; отделилась и Парфия", "Diodot o'zini Baqtriya shohi deb e'lon qildi; Parfiya ham ajraldi"] },
      { y: ["140–130 гг. до н. э.", "mil. avv. 140–130-yillar"], t: ["Кочевники юечжи завоевали Греко-Бактрию (она жила 120 лет)", "Yuechji ko'chmanchilari Yunon-Baqtriyani bosib oldi (u 120 yil yashagan)"] }
    ]},
    { type: "points", title: ["Апама — внучка Согда", "Apama — So'g'd nabirasi"], items: [
      { h: ["Мать Антиоха", "Antiox onasi"], t: ["Антиох слушал от матери рассказы о Согде — земле предков.", "Antiox onasidan ajdodlar yurti So'g'd haqida hikoyalar tinglagan."] },
      { h: ["Город Апамея", "Apameya shahri"], t: ["Назван в честь царевны; руины — в Сирии.", "Malika sharafiga nomlangan; xarobalari — Suriyada."] },
      { h: ["Род Спитама", "Spitama urug'i"], t: ["Спитама — и родовое имя Заратуштры.", "Spitama — Zardushtning ham urug' nomi."] }
    ]},
    { type: "relic", kind: "qala", name: ["Кампыртепа и Узундара", "Kampirtepa va Uzundara"], what: ["Крепости на торговых путях", "Savdo yo'llaridagi qal'alar"], facts: [
      ["Кампыртепа — у переправы через Амударью возле Термеза, с огромным зернохранилищем для караванов.", "Kampirtepa — Termiz yonida, Amudaryo kechuvida; karvonlar uchun ulkan don omboriga ega."],
      ["Узундара — каменная крепость в горах Байсуна; гарнизон охранял дорогу из Бактрии в Согд.", "Uzundara — Boysun tog'laridagi tosh qal'a; garnizon Baqtriyadan So'g'dga yo'lni qo'riqlagan."],
      ["Крупные города: Бактры, Мараканда, Антиохия Маргианская (Мерв), Термез.", "Yirik shaharlar: Baqtra, Marokanda, Marg'iyona Antioxiyasi (Marv), Termiz."]
    ]},
    { type: "relic", kind: "tanga", name: ["Монеты Греко-Бактрии", "Yunon-Baqtriya tangalari"], what: ["Золото Диодота, монета Евтидема", "Diodot oltini, Yevtidem tangasi"], facts: [
      ["Правители: Диодот — Евтидем — Деметрий; на монетах — их портреты.", "Hukmdorlar: Diodot — Yevtidem — Demetriy; tangalarda — ularning tasviri."],
      ["Дорога от Селевкии на Тигре до Бактрии оживила торговлю; через Бактрию шёл путь из Китая в Индию.", "Dajladagi Salavkiyadan Baqtriyagacha yo'l savdoni jonlantirdi; Baqtriya orqali Xitoydan Hindistonga yo'l o'tgan."],
      ["Греческий город Айханум в Бактрии — пример слияния культур.", "Baqtriyadagi yunon shahri Oyxonim — madaniyatlar qo'shilishi namunasi."]
    ]}
  ],
  recap: [
    { h: ["250 г. до н. э.", "mil. avv. 250-yil"], t: ["Греко-Бактрийское царство.", "Yunon-Baqtriya podsholigi."] },
    { h: ["Юечжи", "Yuechjilar"], t: ["Покончили с Греко-Бактрией.", "Yunon-Baqtriyaga barham berdi."] }
  ],
  qa: [
    { q: ["Кем был Антиох по матери?", "Antiox onasi tomonidan kim bo'lgan?"], a: ["Внуком Спитамена.", "Spitamenning nabirasi."] },
    { q: ["Сколько лет просуществовала Греко-Бактрия?", "Yunon-Baqtriya necha yil yashagan?"], a: ["Около 120 лет.", "Taxminan 120 yil."] }
  ],
  quiz: [
    { q: ["Кто основал Греко-Бактрийское царство?", "Yunon-Baqtriya podsholigiga kim asos solgan?"], o: [["Селевк", "Salavk"], ["Диодот", "Diodot"], ["Евтидем", "Yevtidem"], ["Митридат", "Mitridat"]], a: 1 },
    { q: ["Крепость у переправы через Амударью:", "Amudaryo kechuvidagi qal'a:"], o: [["Узундара", "Uzundara"], ["Кампыртепа", "Kampirtepa"], ["Айханум", "Oyxonim"], ["Кангдиз", "Kangdiz"]], a: 1 },
    { q: ["Кто завоевал Маргиану у Греко-Бактрии?", "Marg'iyonani Yunon-Baqtriyadan kim tortib oldi?"], o: [["Парфянский Митридат I", "Parfiya shohi Mitridat I"], ["Юечжи", "Yuechjilar"], ["Китай", "Xitoy"], ["Рим", "Rim"]], a: 0 }
  ],
  cards: [
    { f: ["Апама", "Apama"], b: ["Дочь Спитамена, жена Селевка", "Spitamen qizi, Salavk xotini"] },
    { f: ["Юечжи", "Yuechjilar"], b: ["Кочевники, разрушившие Греко-Бактрию", "Yunon-Baqtriyani yemirgan ko'chmanchilar"] }
  ],
  order: [["Смерть Александра", "Iskandar vafoti"], ["Селевк правит Вавилоном", "Salavk Bobilni boshqaradi"], ["Диодот — царь Бактрии", "Diodot — Baqtriya shohi"], ["Нашествие юечжей", "Yuechjilar bosqini"]],
  orderTitle: ["Порядок событий", "Voqealar tartibi"],
  homework: ["Что способствовало оживлению торговли в Греко-Бактрии?", "Yunon-Baqtriyada savdo jonlanishiga nima sabab bo'lgan?"]
},
{
  id: 33, num: "38–39",
  title: ["Древний Хорезм", "Qadimgi Xorazm"],
  sub: ["Крепости, каналы, письменность", "Qal'alar, kanallar, yozuv"],
  slides: [
    { type: "map", title: ["Древний Хорезм", "Qadimgi Xorazm"], steps: [
      { view: [56, 38, 64, 44], year: ["IV в. до н. э.", "mil. avv. IV asr"], text: ["Хорезм независим от Ахеменидов и от Александра; царь Фарасман (по Арриану).", "Xorazm Ahamoniylardan ham, Iskandardan ham mustaqil; shoh Farasman (Arrian bo'yicha)."], marks: [{ c: "xiva", t: ["Хива", "Xiva"] }, { c: "kat", t: ["Кят", "Kat"] }] },
      { view: [56, 38, 64, 44], year: ["II–III вв. н. э.", "milodiy II–III asrlar"], text: ["Царский город Топраккала — резиденция хорезмшахов.", "Tuproqqal'a shoh shahri — Xorazm hukmdorlari qarorgohi."], marks: [{ c: "tuproqqala", t: ["Топраккала", "Tuproqqal'a"] }] }
    ]},
    { type: "relic", kind: "chigir", name: ["Каналы Хорезма", "Xorazm kanallari"], what: ["Орошаемое земледелие", "Sug'orma dehqonchilik"], facts: [
      ["Из Амударьи выводили каналы длиной 40–50 км.", "Amudaryodan uzunligi 40–50 km kanallar chiqarilgan."],
      ["Сеяли пшеницу, ячмень, просо; вокруг усадеб — поля и виноградники; в крепостях — зернохранилища.", "Bug'doy, arpa, tariq ekilgan; qo'rg'onlar atrofida — dalalar va tokzorlar; qal'alarda — don omborlari."],
      ["Ремёсла: керамика, украшения, орудия, оружие; с I в. до н. э. — свои серебряные и медные монеты.", "Hunarlar: sopol, zargarlik, asboblar, qurol; mil. avv. I asrdan — o'z kumush va mis tangalari."]
    ]},
    { type: "relic", kind: "devoriy", name: ["Росписи Акчаханкалы и Топраккалы", "Oqchaxonqal'a va Tuproqqal'a suratlari"], what: ["Живопись и 115 статуй", "Rangtasvir va 115 haykal"], facts: [
      ["Акчаханкала (II–I вв. до н. э.): люди, кони, всадники и 30 портретов в коронах с фигуркой птицы.", "Oqchaxonqal'a (mil. avv. II–I asrlar): odamlar, otlar, chavandozlar va qush shaklli tojdagi 30 portret."],
      ["Топраккала: боги, цари, воины, музыканты, звери; 115 раскрашенных глиняных статуй.", "Tuproqqal'a: xudolar, shohlar, jangchilar, musiqachilar, hayvonlar; 115 ta bo'yalgan loy haykal."],
      ["Жрец несёт кожаные свитки с письменами.", "Kohin yozuvli teri o'ramlarni ko'tarib boradi."]
    ]},
    { type: "relic", kind: "xum", name: ["Надпись на хуме", "Xumdagi yozuv"], what: ["Айбуйиркала, V–IV вв. до н. э.", "Oyboyirqal'a, mil. avv. V–IV asrlar"], facts: [
      ["Древнейшие письмена Средней Азии найдены в Хорезме.", "O'rta Osiyodagi eng qadimgi yozuvlar Xorazmda topilgan."],
      ["Хорезмийское письмо на арамейской основе — 20 букв; писали тушью на черепках, кости, дереве и коже.", "Oromiy asosidagi Xorazm yozuvi — 20 harf; siyoh bilan sopol parchasi, suyak, yog'och va teriga yozilgan."],
      ["С I в. н. э. своё летосчисление — до VIII века.", "Milodiy I asrdan o'z yil hisobi — VIII asrgacha."]
    ]},
    { type: "points", title: ["Наука и вера", "Ilm va e'tiqod"], items: [
      { h: ["Койкрылганкала", "Qo'yqirilganqal'a"], t: ["Храм-крепость III в. до н. э.; жрецы наблюдали звёзды и знали время разлива Амударьи.", "Mil. avv. III asr ibodatxona-qal'asi; kohinlar yulduzlarni kuzatib, Amudaryo toshish vaqtini bilgan."] },
      { h: ["Знания", "Bilimlar"], t: ["Астрономия, геометрия, математика; при храмах учили грамоте и счёту.", "Astronomiya, geometriya, matematika; ibodatxonalarda yozuv va hisob o'rgatilgan."] },
      { h: ["Зороастризм", "Zardushtiylik"], t: ["Самые ранние оссуарии; почитали землю, огонь и воду; статуэтки Анахиты — богини воды и плодородия.", "Eng qadimgi ostadonlar; yer, olov va suvni ulug'lagan; suv va hosildorlik ma'budasi Anahita haykalchalari."] }
    ]},
    { type: "relic", kind: "ostadon", name: ["Хорезмийский оссуарий", "Xorazm ostadoni"], what: ["Костехранилище", "Suyakdon"], facts: [
      ["Самые ранние в Средней Азии — из Хорезма; бывали скульптурные.", "O'rta Osiyodagi eng qadimgilari — Xorazmdan; haykalli turlari ham bo'lgan."]
    ]}
  ],
  recap: [
    { h: ["20 букв", "20 harf"], t: ["Хорезмийское письмо.", "Xorazm yozuvi."] },
    { h: ["Топраккала", "Tuproqqal'a"], t: ["Дворец и 115 статуй.", "Saroy va 115 haykal."] }
  ],
  qa: [
    { q: ["Почему жрецы были так важны в Хорезме?", "Xorazmda kohinlar nega muhim bo'lgan?"], a: ["Знали время разлива Амударьи, начала работ и сбора урожая.", "Amudaryo toshishi, ish boshlash va hosil yig'ish vaqtini bilgan."] },
    { q: ["Кому поклонялись хорезмийцы?", "Xorazmliklar nimaga sig'ingan?"], a: ["Земле, огню, воде; богине Анахите.", "Yer, olov, suvga; Anahita ma'budasiga."] }
  ],
  quiz: [
    { q: ["Длина каналов Хорезма:", "Xorazm kanallarining uzunligi:"], o: [["5–10 км", "5–10 km"], ["40–50 км", "40–50 km"], ["200 км", "200 km"], ["1000 км", "1000 km"]], a: 1 },
    { q: ["Где найдены древнейшие письмена?", "Eng qadimgi yozuvlar qayerda topilgan?"], o: [["Топраккала", "Tuproqqal'a"], ["Айбуйиркала", "Oyboyirqal'a"], ["Койкрылганкала", "Qo'yqirilganqal'a"], ["Хива", "Xiva"]], a: 1 },
    { q: ["Сколько статуй было в зале Топраккалы?", "Tuproqqal'a zalida nechta haykal bo'lgan?"], o: ["30", "70", "115", "300"], a: 2 }
  ],
  cards: [
    { f: ["Анахита", "Anahita"], b: ["Богиня воды и плодородия", "Suv va hosildorlik ma'budasi"] },
    { f: ["Оссуарий", "Ostadon"], b: ["Сосуд для костей", "Suyak saqlanadigan idish"] },
    { f: ["Фарасман", "Farasman"], b: ["Царь Хорезма при Александре", "Iskandar davridagi Xorazm shohi"] }
  ],
  homework: ["Описать один день жреца Койкрылганкалы.", "Qo'yqirilganqal'a kohinining bir kunini tasvirlash."]
},
{
  id: 34, num: "40",
  title: ["Древние государства Кангха и Давань", "Qadimgi Qang' va Dovon davlatlari"],
  sub: ["Кангюй и «небесные кони» Ферганы", "Qangyuy va Farg'onaning «samoviy otlari»"],
  slides: [
    { type: "map", title: ["Кангха и Давань", "Qang' va Dovon"], steps: [
      { view: [62, 38, 76, 45], year: ["III в. до н. э. – III в. н. э.", "mil. avv. III – milodiy III asr"], text: ["Кангха (Кангюй) основана саками; столица Кангдиз (Битянь) — городище Канка в Аккурганском районе.", "Qang' (Qangyuy)ga saklar asos solgan; poytaxti Kangdiz (Bityan) — Oqqo'rg'on tumanidagi Qanqa shaharchasi."], marks: [{ c: "toshkent", t: ["Кангдиз", "Kangdiz"] }, { c: "otror", t: ["Кангюй", "Qangyuy"] }] },
      { view: [62, 38, 76, 45], year: ["Давань", "Dovon"], text: ["Государство в Ферганской долине; 70 городов, столица Эрши; Шурабашат, Ахсикет, Учкурган.", "Farg'ona vodiysidagi davlat; 70 shahar, poytaxti Ershi; Shurobashot, Axsikat, Uchqo'rg'on."], marks: [{ c: "ershi", t: ["Эрши", "Ershi"] }, { c: "axsikat", t: ["Ахсикет", "Axsikat"] }] }
    ]},
    { type: "points", title: ["Кангха", "Qang'"], items: [
      { h: ["Могущество", "Qudrat"], t: ["С конца II в. до н. э. чеканила свою монету; цитадели, храмы, торговые и ремесленные кварталы.", "Mil. avv. II asr oxiridan o'z tangasini zarb qilgan; arklar, ibodatxonalar, savdo va hunarmand mahallalari."] },
      { h: ["Хозяйство", "Xo'jalik"], t: ["Пшеница, ячмень, рис; железо, медь, олово, серебро с гор; в степи — овцы и верблюды, ковры и обувь.", "Bug'doy, arpa, sholi; tog'lardan temir, mis, qalay, kumush; dashtda — qo'y va tuyalar, gilam va poyabzal."] },
      { h: ["Вера", "E'tiqod"], t: ["Поклонялись огню и солнцу; храм Шаштепа.", "Olov va quyoshga sig'ingan; Shoshtepa ibodatxonasi."] },
      { h: ["Шёлковый путь", "Ipak yo'li"], t: ["Через Кангху шла северная ветвь; в III в. н. э. распалась на мелкие владения.", "Qang' orqali shimoliy tarmoq o'tgan; milodiy III asrda mayda mulklarga bo'linib ketgan."] }
    ]},
    { type: "quote", text: ["«В Давани до 70 больших и малых городов; население — до нескольких сот тысяч». Народ — гостеприимный, чистосердечный и дружелюбный.", "«Dovonda 70 ga yaqin katta-kichik shahar bor; aholisi bir necha yuz minggacha». Xalqi — mehmondo'st, ochiqko'ngil va do'stona."], by: ["Посол Чжан Цзянь", "Elchi Chjan Szyan"] },
    { type: "relic", kind: "karvon", name: ["«Небесные кони» Ферганы", "Farg'onaning «samoviy otlari»"], what: ["Война с Китаем, конец II в. до н. э.", "Xitoy bilan urush, mil. avv. II asr oxiri"], facts: [
      ["Лучших кобылиц выпускали в горы к диким жеребцам — так вывели «небесных», «потеющих кровью» коней.", "Eng yaxshi biyalarni yovvoyi ayg'irlar oldiga tog'larga qo'yib yuborishgan — «samoviy», «qon terlaydigan» otlar shunday chiqqan."],
      ["Император дал послу серебро и золотого коня, но правитель Давани отказал — началась 4-летняя война.", "Imperator elchiga kumush va oltin ot bergan, Dovon hukmdori rad etgan — 4 yillik urush boshlangan."],
      ["60-тысячное войско перекрыло каналы, через 40 дней разрушило внешнюю стену Эрши.", "60 minglik qo'shin kanallarni to'sib, 40 kunda Ershining tashqi devorini buzgan."],
      ["Правитель в цитадели пригрозил перебить всех коней; боясь помощи Кангюя, китайцы взяли коней и ушли, так и не войдя в город.", "Arkdagi hukmdor barcha otlarni qirib tashlashga tahdid qilgan; Qangyuy yordamidan qo'rqib, xitoyliklar otlarni olib, shaharga kirmay qaytgan."]
    ]},
    { type: "points", title: ["Дары Давани миру", "Dovonning dunyoga hadyalari"], items: [
      { h: ["В Китай", "Xitoyga"], t: ["Виноград, люцерна (корм для коней), гранат и абрикос.", "Uzum, beda (ot uchun yem), anor va o'rik."] },
      { h: ["Ремёсла", "Hunarlar"], t: ["Гончарное, ювелирное, ткачество, металл; рис, пшеница, виноградники.", "Kulolchilik, zargarlik, to'qimachilik, metall; sholi, bug'doy, tokzorlar."] }
    ]}
  ],
  recap: [
    { h: ["Кангдиз", "Kangdiz"], t: ["Столица Кангхи.", "Qang' poytaxti."] },
    { h: ["Эрши", "Ershi"], t: ["Столица Давани.", "Dovon poytaxti."] }
  ],
  qa: [
    { q: ["Почему китайцы назвали коней «небесными»?", "Xitoyliklar otlarni nega «samoviy» deb atagan?"], a: ["За красоту и совершенство; император верил, что они вознесут его на небо.", "Go'zalligi va mukammalligi uchun; imperator ular uni osmonga ko'taradi deb ishongan."] },
    { q: ["Чем закончилась война за коней?", "Otlar uchun urush qanday tugagan?"], a: ["Китайцы получили коней и ушли, не войдя в город.", "Xitoyliklar otlarni olib, shaharga kirmay ketgan."] }
  ],
  quiz: [
    { q: ["Столица Давани:", "Dovon poytaxti:"], o: [["Кангдиз", "Kangdiz"], ["Эрши", "Ershi"], ["Бактры", "Baqtra"], ["Термез", "Termiz"]], a: 1 },
    { q: ["Сколько длилась война из-за коней?", "Otlar sababli urush qancha davom etgan?"], o: [["1 год", "1 yil"], ["4 года", "4 yil"], ["10 лет", "10 yil"], ["40 дней", "40 kun"]], a: 1 },
    { q: ["Кто основал Кангху?", "Qang'ga kim asos solgan?"], o: [["Юечжи", "Yuechjilar"], ["Саки", "Saklar"], ["Персы", "Forslar"], ["Греки", "Yunonlar"]], a: 1 }
  ],
  cards: [
    { f: ["Кангюй", "Qangyuy"], b: ["Китайское название Кангхи", "Qang'ning xitoycha nomi"] },
    { f: ["Чжан Цзянь", "Chjan Szyan"], b: ["Китайский посол, описавший Давань", "Dovonni tasvirlagan xitoy elchisi"] },
    { f: ["Люцерна", "Beda"], b: ["Корм для коней, попал в Китай из Давани", "Ot yemi, Dovondan Xitoyga borgan"] }
  ],
  homework: ["Рассказать историю войны за «небесных коней».", "«Samoviy otlar» uchun urush tarixini aytib berish."]
},
{
  id: 35, num: "41",
  title: ["Кушанское царство", "Kushon podsholigi"],
  sub: ["Одна из мировых империй", "Jahon imperiyalaridan biri"],
  slides: [
    { type: "map", title: ["Кушанское царство", "Kushon podsholigi"], steps: [
      { view: [58, 22, 85, 44], year: ["I в. н. э.", "milodiy I asr"], text: ["Владение Кушан среди юечжей; Кудзула Кадфиз объединил их, присоединил Афганистан и Кашмир.", "Yuechjilar orasida Kushon mulki; Kujula Kadfiz ularni birlashtirib, Afg'oniston va Kashmirni qo'shdi."], marks: [{ c: "dalvarzin", t: ["Дальверзин", "Dalvarzin"] }, { c: "termiz", t: ["Термез", "Termiz"] }, { c: "kobul", t: ["Кабул", "Kobul"] }] },
      { view: [58, 22, 85, 44], year: ["Канишка", "Kanishka"], text: ["При Виме Кадфизе и Канишке — огромная империя до Северной Индии; торговля с Индией, Китаем и Римом.", "Vima Kadfiz va Kanishka davrida — Shimoliy Hindistongacha ulkan imperiya; Hindiston, Xitoy va Rim bilan savdo."], marks: [{ c: "pataliputra", t: ["Индия", "Hindiston"] }], routes: [["dalvarzin", "termiz", "kobul", "dehli"]] },
      { view: [58, 22, 85, 44], year: ["III в. н. э.", "milodiy III asr"], text: ["Бесконечные войны — упадок и распад.", "Tinimsiz urushlar — tanazzul va parchalanish."] }
    ]},
    { type: "relic", kind: "chigir", name: ["Чигирь", "Chig'ir"], what: ["Водоподъёмное колесо кушан", "Kushonlarning suv ko'taruvchi g'ildiragi"], facts: [
      ["Бык или осёл ходит по кругу и вращает зубчатое колесо; вертикальное колесо с кувшинами черпает воду из арыка и поднимает на поле.", "Ho'kiz yoki eshak aylanib, tishli g'ildirakni buradi; ko'zachali tik g'ildirak ariqdan suv olib, dalaga ko'taradi."],
      ["Так орошали поля выше уровня воды: пшеница, ячмень, рис.", "Shu tarzda suvdan baland dalalar sug'orilgan: bug'doy, arpa, sholi."]
    ]},
    { type: "relic", kind: "tegirmon", name: ["Водяная мельница", "Suv tegirmoni"], what: ["Сила воды мелет зерно", "Suv kuchi don tortadi"], facts: [
      ["Поток вращает колесо, а оно — жернов: мука без ручного труда.", "Oqim g'ildirakni, u esa tegirmon toshini aylantiradi: qo'l mehnatisiz un."],
      ["В Кушанском царстве мельницы использовались широко.", "Kushon podsholigida tegirmonlar keng qo'llanilgan."]
    ]},
    { type: "relic", kind: "tanga", name: ["Монета Канишки", "Kanishka tangasi"], what: ["Денежная реформа Вимы Кадфиза", "Vima Kadfizning pul islohoti"], facts: [
      ["Монеты с именем правителя — из золота, серебра и меди; ценность денег выросла.", "Hukmdor nomi yozilgan tangalar — oltin, kumush va misdan; pul qadri oshgan."],
      ["Города: Халчаян, Дальверзинтепа, Айртам, Зартепа, Старый Термез, Кампыртепа.", "Shaharlar: Xolchayon, Dalvarzintepa, Ayritom, Zartepa, Eski Termiz, Kampirtepa."]
    ]},
    { type: "points", title: ["Письменность", "Yozuv"], items: [
      { h: ["Арамейская основа", "Oromiy asos"], t: ["Буквенное письмо легко усваивалось; в Термезе — кушано-бактрийский алфавит.", "Harfli yozuv oson o'zlashtirilgan; Termizda — kushon-baqtriya alifbosi."] },
      { h: ["Курсив", "Kursiv"], t: ["Кушанское курсивное письмо — острые и округлые буквы.", "Kushon kursiv yozuvi — o'tkir va yumaloq harflar."] },
      { h: ["Греческие буквы", "Yunon harflari"], t: ["Надписи в Сурх-Котале и Кампыртепа.", "Surxkotal va Kampirtepadagi yozuvlar."] }
    ]},
    { type: "relic", kind: "stupa", name: ["Буддизм в Термезе", "Termizda buddizm"], what: ["Фаязтепа, Каратепа, Айртам, Дальверзин", "Fayoztepa, Qoratepa, Ayritom, Dalvarzin"], facts: [
      ["После присоединения Северной Индии в Южный Узбекистан пришёл буддизм; отсюда он распространился по Средней Азии.", "Shimoliy Hindiston qo'shilgach, Janubiy O'zbekistonga buddizm kirdi; bu yerdan O'rta Osiyoga tarqaldi."],
      ["Зороастризм и буддизм жили рядом до VIII в.", "Zardushtiylik va buddizm VIII asrgacha yonma-yon yashagan."],
      ["Рельеф Будды из Фаязтепа (I–II вв.), голова Будды из Дальверзина.", "Fayoztepadagi Budda relyefi (I–II asrlar), Dalvarzindagi Budda boshi."]
    ]},
    { type: "points", title: ["Искусство", "San'at"], items: [
      { h: ["Халчаян", "Xolchayon"], t: ["Дворец в долине Сурхана: скульптуры всадников, принцев, вельмож.", "Surxon vodiysidagi saroy: chavandozlar, shahzodalar, a'yonlar haykallari."] },
      { h: ["Айртамский фриз", "Ayritom frizi"], t: ["Каменные изображения музыкантов.", "Musiqachilarning tosh tasvirlari."] },
      { h: ["Смешение", "Qorishuv"], t: ["Восточные и эллинистические традиции вместе.", "Sharq va ellinistik an'analar birgalikda."] }
    ]}
  ],
  recap: [
    { h: ["Канишка", "Kanishka"], t: ["Расцвет царства.", "Podsholik gullagan davri."] },
    { h: ["Чигирь", "Chig'ir"], t: ["Водоподъёмное колесо.", "Suv ko'taruvchi g'ildirak."] }
  ],
  qa: [
    { q: ["Как работает чигирь?", "Chig'ir qanday ishlaydi?"], a: ["Животное вращает колесо, кувшины на нём поднимают воду на поле.", "Hayvon g'ildirakni aylantiradi, undagi ko'zalar suvni dalaga ko'taradi."] },
    { q: ["Какие четыре мировые империи были тогда?", "O'sha davrdagi to'rt jahon imperiyasi qaysi?"], a: ["Рим, Парфия, Китай и Кушанское царство.", "Rim, Parfiya, Xitoy va Kushon podsholigi."] },
    { q: ["Откуда буддизм пришёл в Среднюю Азию?", "Buddizm O'rta Osiyoga qayerdan kelgan?"], a: ["Из Северной Индии через Термез.", "Shimoliy Hindistondan Termiz orqali."] }
  ],
  quiz: [
    { q: ["Первый кушанский правитель:", "Birinchi kushon hukmdori:"], o: [["Канишка", "Kanishka"], ["Кудзула Кадфиз", "Kujula Kadfiz"], ["Вима Кадфиз", "Vima Kadfiz"], ["Диодот", "Diodot"]], a: 1 },
    { q: ["Денежную реформу провёл:", "Pul islohotini kim o'tkazgan?"], o: [["Вима Кадфиз", "Vima Kadfiz"], ["Канишка", "Kanishka"], ["Селевк", "Salavk"], ["Дарий", "Doro"]], a: 0 },
    { q: ["Где Айртамский фриз?", "Ayritom frizi qayerda?"], o: [["У Термеза", "Termiz yonida"], ["В Хорезме", "Xorazmda"], ["В Фергане", "Farg'onada"], ["В Ташкенте", "Toshkentda"]], a: 0 }
  ],
  cards: [
    { f: ["Халчаян", "Xolchayon"], b: ["Кушанский дворец в долине Сурхана", "Surxon vodiysidagi kushon saroyi"] },
    { f: ["Фаязтепа", "Fayoztepa"], b: ["Буддийский монастырь в Старом Термезе", "Eski Termizdagi buddaviy monastir"] },
    { f: ["Водяная мельница", "Suv tegirmoni"], b: ["Мелет зерно силой воды", "Don suv kuchi bilan tortiladi"] }
  ],
  match: [[["Кудзула Кадфиз", "Kujula Kadfiz"], ["Объединил юечжей", "Yuechjilarni birlashtirdi"]], [["Вима Кадфиз", "Vima Kadfiz"], ["Денежная реформа", "Pul islohoti"]], [["Канишка", "Kanishka"], ["Расцвет", "Gullagan davr"]], [["III в. н. э.", "Milodiy III asr"], ["Распад", "Parchalanish"]]],
  homework: ["Нарисовать чигирь и объяснить, как он поднимает воду.", "Chig'ir rasmini chizib, suvni qanday ko'tarishini tushuntirish."]
},
{
  id: 36, num: "42",
  title: ["Великий шёлковый путь", "Buyuk ipak yo'li"],
  sub: ["12 тысяч километров от Жёлтого до Средиземного моря", "Sariq dengizdan O'rta yer dengizigacha 12 ming km"],
  slides: [
    { type: "map", title: ["Великий шёлковый путь (II в. до н. э. – XVI в.)", "Buyuk ipak yo'li (mil. avv. II asr – XVI asr)"], steps: [
      { view: [10, 20, 125, 50], year: ["II в. до н. э.", "mil. avv. II asr"], text: ["Посол Чжан Цзянь 10 лет был в плену у гуннов, бежал в Фергану и указал императору У-Ди удобные пути.", "Elchi Chjan Szyan 10 yil hunlar asirida bo'ldi, Farg'onaga qochdi va imperator U-Diga qulay yo'llarni ko'rsatdi."], routes: [["chanan", "ershi"]] },
      { view: [10, 20, 125, 50], year: ["12 000 км", "12 000 km"], text: ["Путь от Жёлтого моря через Среднюю Азию, Иран и Двуречье к Средиземному морю.", "Sariq dengizdan O'rta Osiyo, Eron va Ikki daryo oralig'i orqali O'rta yer dengiziga yo'l."], routes: [["chanan", "qoshgar", "ershi", "samarqand", "marv", "ray", "bagdod", "damashq", "rim"]], marks: [{ c: "samarqand", t: ["Самарканд", "Samarqand"] }] },
      { view: [10, 20, 125, 50], year: ["1877", "1877"], text: ["Название «Шёлковый путь» дал немецкий географ Ф. Рихтгофен.", "«Ipak yo'li» nomini nemis geografi F. Rixtgofen bergan."] }
    ]},
    { type: "relic", kind: "karvon", name: ["Караван", "Karvon"], what: ["Что везли по пути", "Yo'l bo'ylab nima tashilgan"], facts: [
      ["Из Согда в Китай — шерстяные ткани, ковры, украшения, драгоценные камни; из Ферганы — породистые кони.", "So'g'ddan Xitoyga — jun gazlamalar, gilamlar, bezaklar, qimmatbaho toshlar; Farg'onadan — zotli otlar."],
      ["Из Бадахшана — лазурит; из Индии — хлопковые ткани и семена хлопчатника.", "Badaxshondan — lojuvard; Hindistondan — paxta gazlamalari va chigit."],
      ["Из Китая — шёлк и рис; в Китай — виноград, грецкие орехи, гранаты.", "Xitoydan — ipak va guruch; Xitoyga — uzum, yong'oq, anor."]
    ]},
    { type: "relic", kind: "ipak", name: ["Шёлк", "Ipak"], what: ["Коконы тутового шелкопряда", "Tut ipak qurti pillalari"], facts: [
      ["Шёлк давал имя всему пути.", "Ipak butun yo'lga nom bergan."],
      ["Путь служил не только торговле, но и обмену знаниями, верой и искусством между Востоком и Западом.", "Yo'l faqat savdoga emas, Sharq va G'arb o'rtasida bilim, e'tiqod va san'at almashinuviga ham xizmat qilgan."]
    ]}
  ],
  recap: [
    { h: ["12 000 км", "12 000 km"], t: ["Длина пути.", "Yo'l uzunligi."] },
    { h: ["Чжан Цзянь", "Chjan Szyan"], t: ["Открыл путь на Запад для Китая.", "Xitoy uchun G'arbga yo'l ochgan."] }
  ],
  qa: [
    { q: ["Кто и когда дал название «Шёлковый путь»?", "«Ipak yo'li» nomini kim va qachon bergan?"], a: ["Ф. Рихтгофен в 1877 г.", "F. Rixtgofen 1877-yilda."] },
    { q: ["Как Шёлковый путь повлиял на Среднюю Азию?", "Ipak yo'li O'rta Osiyoga qanday ta'sir qilgan?"], a: ["Обмен товарами и культурой; Запад узнал о высоком уровне региона.", "Mol va madaniyat almashinuvi; G'arb mintaqaning yuksak darajasini bilgan."] }
  ],
  quiz: [
    { q: ["Когда возник Великий шёлковый путь?", "Buyuk ipak yo'li qachon paydo bo'lgan?"], o: [["II в. до н. э.", "mil. avv. II asr"], ["VI в. до н. э.", "mil. avv. VI asr"], ["V в. н. э.", "milodiy V asr"], ["XVI в.", "XVI asr"]], a: 0 },
    { q: ["Откуда везли лазурит?", "Lojuvard qayerdan keltirilgan?"], o: [["Из Ферганы", "Farg'onadan"], ["Из Бадахшана", "Badaxshondan"], ["Из Индии", "Hindistondan"], ["Из Рима", "Rimdan"]], a: 1 }
  ],
  cards: [
    { f: ["Лазурит", "Lojuvard"], b: ["Синий камень из Бадахшана", "Badaxshonning ko'k toshi"] },
    { f: ["Рихтгофен", "Rixtgofen"], b: ["Дал имя «Шёлковый путь» (1877)", "«Ipak yo'li» nomini bergan (1877)"] }
  ],
  match: [[["Согд", "So'g'd"], ["Ковры", "Gilamlar"]], [["Фергана", "Farg'ona"], ["Кони", "Otlar"]], [["Индия", "Hindiston"], ["Хлопок", "Paxta"]], [["Китай", "Xitoy"], ["Шёлк", "Ipak"]]],
  homework: ["Составить рассказ купца каравана Шёлкового пути.", "Ipak yo'li karvonidagi savdogar hikoyasini tuzish."]
}
);
