// 6-sinf. Qadimgi dunyo tarixi — III bo'lim: Qadimgi Yunoniston (§22–32)
COURSES["6-qad"].topics.push(
{
  id: 21, num: "22",
  title: ["Начало античной истории", "Antik tarixning boshlanishi"],
  sub: ["Греция, Крит и Микены", "Yunoniston, Krit va Mikena"],
  slides: [
    { type: "map", title: ["Древняя Греция", "Qadimgi Yunoniston"], steps: [
      { view: [18, 33, 30, 42], year: ["Природа", "Tabiat"], text: ["Балканский полуостров и острова; Средиземное и Эгейское моря; треть страны — горы, высшая — Олимп.", "Bolqon yarim oroli va orollar; O'rta yer va Egey dengizlari; mamlakatning uchdan biri — tog'lar, eng balandi — Olimp."], marks: [{ c: "afina", t: ["Афины", "Afina"] }, { c: "olimpiya", t: ["Олимпия", "Olimpiya"] }] },
      { view: [18, 33, 30, 42], year: ["2 тыс. до н. э.", "mil. avv. 2-ming yillik"], text: ["Первые города-государства: Микены на юге и Кносс на Крите (Минойская цивилизация, по имени царя Миноса).", "Ilk shahar-davlatlar: janubda Mikena va Kritda Knoss (Minos podshosi nomidan Minoy sivilizatsiyasi)."], marks: [{ c: "knoss", t: ["Кносс", "Knoss"] }, { c: "sparta", t: ["Микены", "Mikena"] }] }
    ]},
    { type: "points", title: ["Гибель первых цивилизаций", "Ilk sivilizatsiyalar halokati"], items: [
      { h: ["Вулкан", "Vulqon"], t: ["Извержение вызвало землетрясение и наводнение и разрушило города Крита; их восстановили.", "Otilish zilzila va toshqin keltirib, Krit shaharlarini vayron qildi; ular qayta tiklandi."] },
      { h: ["Ахейцы", "Axeylar"], t: ["Воинственные ахейцы завершили разрушение Минойской цивилизации.", "Jangari axeylar Minoy sivilizatsiyasi vayronini yakunladi."] },
      { h: ["Дорийцы", "Doriylar"], t: ["Завоевали Микены и основали Спарту.", "Mikenani bosib olib, Spartaga asos soldi."] },
      { h: ["Микенское золото", "Mikena oltini"], t: ["Золотая маска и кубки; «Львиные ворота» Микен.", "Oltin niqob va qadahlar; Mikenaning «Sherli darvozasi»."] }
    ]},
    { type: "relic", kind: "kema", name: ["Греческий корабль", "Yunon kemasi"], what: ["Вёсла и парус", "Eshklar va yelkan"], facts: [
      ["Много островов и удобных бухт — греки стали мореплавателями.", "Ko'p orollar va qulay ko'rfazlar — yunonlar dengizchi bo'lgan."],
      ["Больших кораблей не было: на вёсельных лодках плавали от острова к острову, не теряя берег из виду.", "Katta kemalar yo'q edi: eshkakli qayiqlarda qirg'oqni ko'zdan qochirmay, oroldan orolga suzishgan."],
      ["Опытные моряки под парусами доходили до Египта и берегов Чёрного моря.", "Tajribali dengizchilar yelkan bilan Misr va Qora dengiz qirg'oqlarigacha borgan."]
    ]}
  ],
  recap: [
    { h: ["Минойская цивилизация", "Minoy sivilizatsiyasi"], t: ["Крит, царь Минос.", "Krit, Minos podshosi."] },
    { h: ["Дорийцы", "Doriylar"], t: ["Основали Спарту.", "Spartaga asos solgan."] }
  ],
  qa: [
    { q: ["Почему цивилизацию Крита назвали Минойской?", "Nega Krit sivilizatsiyasi Minoy deb atalgan?"], a: ["По имени мифического царя Миноса.", "Afsonaviy Minos podshosi nomidan."] },
    { q: ["Как плавали древние греки?", "Qadimgi yunonlar qanday suzgan?"], a: ["В основном вдоль берега и от острова к острову; опытные — под парусом далеко.", "Asosan qirg'oq bo'ylab va oroldan orolga; tajribalilari — yelkan bilan uzoqqa."] }
  ],
  quiz: [
    { q: ["Самая высокая гора Греции:", "Yunonistonning eng baland tog'i:"], o: [["Парнас", "Parnas"], ["Олимп", "Olimp"], ["Этна", "Etna"], ["Арарат", "Ararat"]], a: 1 },
    { q: ["Кто основал Спарту?", "Spartaga kim asos solgan?"], o: [["Ахейцы", "Axeylar"], ["Дорийцы", "Doriylar"], ["Критяне", "Kritliklar"], ["Персы", "Forslar"]], a: 1 }
  ],
  cards: [
    { f: ["Античность", "Antik davr"], b: ["История Древней Греции и Рима", "Qadimgi Yunoniston va Rim tarixi"] },
    { f: ["Кносс", "Knoss"], b: ["Город Минойской цивилизации на Крите", "Kritdagi Minoy sivilizatsiyasi shahri"] }
  ],
  homework: ["Составить рассказ о морском путешествии древнего грека.", "Qadimgi yunonning dengiz sayohati haqida hikoya tuzish."]
},
{
  id: 22, num: "23–24",
  title: ["Расцвет Древней Греции: Афины и Спарта", "Qadimgi Yunoniston ravnaqi: Afina va Sparta"],
  sub: ["Полисы, школа и воспитание", "Polislar, maktab va tarbiya"],
  slides: [
    { type: "relic", kind: "qalqon", name: ["Гоплит", "Goplit"], what: ["Тяжеловооружённый пеший воин полиса", "Polisning og'ir qurollangan piyoda jangchisi"], facts: [
      ["Полис (по-гречески «город») — город с окрестными селениями, своим рынком и армией.", "Polis (yunoncha «shahar») — atrofidagi qishloqlar, o'z bozori va qo'shini bo'lgan shahar."],
      ["Гоплиты сражались тесным строем — четырёхугольником, прикрываясь щитами.", "Goplitlar qalqonlar bilan to'silib, zich saf — to'rtburchak bo'lib jang qilgan."]
    ]},
    { type: "points", title: ["Афины", "Afina"], items: [
      { h: ["Акрополь", "Akropol"], t: ["«Верхний город» — крепость на полуострове Аттика; вокруг выросли Афины.", "«Yuqori shahar» — Attika yarim orolidagi qal'a; atrofida Afina o'sdi."] },
      { h: ["Население", "Aholi"], t: ["Граждане, чужеземцы и рабы; полные права — только у граждан.", "Fuqarolar, chet elliklar va qullar; to'liq huquq — faqat fuqarolarda."] },
      { h: ["Пирей", "Pirey"], t: ["Главный порт — через него везли товары и рабов.", "Asosiy port — u orqali mollar va qullar keltirilgan."] }
    ]},
    { type: "points", title: ["Школа в Афинах", "Afinada maktab"], items: [
      { h: ["Педагог", "Pedagog"], t: ["Государственных школ не было; учителю платили родители. «Педагог» — «сопровождающий ребёнка». Учились только мальчики.", "Davlat maktablari yo'q edi; o'qituvchiga ota-ona to'lagan. «Pedagog» — «bolani kuzatuvchi». Faqat o'g'il bolalar o'qigan."] },
      { h: ["С 7 лет", "7 yoshdan"], t: ["Письмо и счёт: писали стилем на восковых дощечках, считали на абаке.", "Yozuv va hisob: mum surtilgan taxtachalarga stil bilan yozib, abakda hisoblashgan."] },
      { h: ["Палестра", "Palestra"], t: ["Частная гимнастическая школа: литература, стихи, музыка; с 14 лет — бег, борьба, копьё, диск, прыжки, верховая езда.", "Xususiy gimnastika maktabi: adabiyot, she'r, musiqa; 14 yoshdan — yugurish, kurash, nayza, disk, sakrash, ot minish."] },
      { h: ["Высшая школа", "Oliy maktab"], t: ["Для богатых: 3–4 года, затем — государственная должность.", "Boylar uchun: 3–4 yil, keyin — davlat lavozimi."] }
    ]},
    { type: "relic", kind: "dubulga", name: ["Спартанский воин", "Spartalik jangchi"], what: ["Город, готовый к войне", "Urushga tayyor shahar"], facts: [
      ["В XII в. до н. э. дорийцы захватили Лаконику; местных жителей сделали илотами — собственностью государства.", "Mil. avv. XII asrda doriylar Lakonikani bosib oldi; mahalliy aholi ilotlarga — davlat mulkiga aylantirildi."],
      ["Илоты работали на земле, спартанцы были только воинами; периэки — неполноправные жители.", "Ilotlar yerda ishlagan, spartaliklar faqat jangchi bo'lgan; periyeklar — to'liq huquqsiz aholi."],
      ["Иноземцев не впускали, торговли и украшений почти не было, дома одинаковые.", "Chet elliklar kiritilmagan, savdo va bezaklar deyarli yo'q, uylar bir xil."],
      ["Мальчики жили отдельно от родителей и учились выносливости; с 20 лет служили в войске до старости.", "O'g'il bolalar ota-onadan alohida yashab, chidamlilikni o'rganishgan; 20 yoshdan qarilikkacha qo'shinda xizmat qilgan."]
    ]}
  ],
  recap: [
    { h: ["Полис", "Polis"], t: ["Город-государство.", "Shahar-davlat."] },
    { h: ["Илоты", "Ilotlar"], t: ["Порабощённые жители Спарты.", "Spartaning qullashtirilgan aholisi."] }
  ],
  qa: [
    { q: ["Что значит «педагог»?", "«Pedagog» nimani anglatadi?"], a: ["«Сопровождающий ребёнка».", "«Bolani kuzatuvchi»."] },
    { q: ["Чем Спарта отличалась от Афин?", "Sparta Afinadan nimasi bilan farq qilgan?"], a: ["Спарта — военный лагерь без торговли и искусства; Афины — торговля, ремёсла, школы.", "Sparta — savdo va san'atsiz harbiy lager; Afina — savdo, hunar, maktablar."] },
    { q: ["На чём писали афинские школьники?", "Afinalik o'quvchilar nimaga yozgan?"], a: ["Стилем на дощечках, натёртых воском.", "Mum surtilgan taxtachalarga stil bilan."] }
  ],
  quiz: [
    { q: ["«Верхний город» Афин:", "Afinaning «yuqori shahri»:"], o: [["Агора", "Agora"], ["Акрополь", "Akropol"], ["Пирей", "Pirey"], ["Палестра", "Palestra"]], a: 1 },
    { q: ["С какого возраста спартанцы служили в войске?", "Spartaliklar necha yoshdan qo'shinda xizmat qilgan?"], o: ["14", "18", "20", "30"], a: 2 },
    { q: ["Счётная доска греков:", "Yunonlarning hisob taxtasi:"], o: [["Абак", "Abak"], ["Стиль", "Stil"], ["Папирус", "Papirus"], ["Свиток", "O'ram"]], a: 0 }
  ],
  cards: [
    { f: ["Гоплит", "Goplit"], b: ["Тяжеловооружённый пехотинец", "Og'ir qurollangan piyoda"] },
    { f: ["Палестра", "Palestra"], b: ["Гимнастическая школа", "Gimnastika maktabi"] },
    { f: ["Периэки", "Periyeklar"], b: ["Неполноправные жители Спарты", "Spartaning to'liq huquqsiz aholisi"] }
  ],
  match: [[["Афины", "Afina"], ["Акрополь", "Akropol"]], [["Спарта", "Sparta"], ["Илоты", "Ilotlar"]], [["Палестра", "Palestra"], ["Гимнастика", "Gimnastika"]], [["Пирей", "Pirey"], ["Порт", "Port"]]],
  homework: ["Продолжить рассказ: «Когда я учился в палестре…».", "Hikoyani davom ettirish: «Palestrada o'qiganimda…»."]
},
{
  id: 23, num: "25",
  title: ["Греческая колонизация", "Yunon mustamlakachiligi"],
  sub: ["Эллины на берегах двух морей", "Ikki dengiz sohilidagi ellinlar"],
  slides: [
    { type: "points", title: ["Почему уезжали", "Nega ketishgan"], items: [
      { h: ["Беда дома", "Uydagi tashvish"], t: ["Разорившиеся, должники, потерявшие землю и бездомные искали счастья в других краях.", "Xonavayron bo'lganlar, qarzdorlar, yeridan ayrilganlar va uysizlar boshqa yurtlardan baxt izlagan."] },
      { h: ["Огонь родины", "Vatan olovi"], t: ["Брали огонь родного очага в тростниковых корзинах, обмазанных глиной.", "Ona o'choq olovini loy suvalgan qamish savatlarda olib ketishgan."] }
    ]},
    { type: "map", title: ["Великая колонизация (VIII–VI вв. до н. э.)", "Buyuk mustamlakachilik (mil. avv. VIII–VI asrlar)"], steps: [
      { view: [5, 30, 45, 50], year: ["Запад", "G'arb"], text: ["Побережье Апеннин и Сицилия.", "Apennin sohili va Sitsiliya."], routes: [["afina", "rim"]] },
      { view: [5, 30, 45, 50], year: ["Чёрное море", "Qora dengiz"], text: ["Ольвия, Херсонес, Пантикапей.", "Olviya, Xersones, Pantikapey."], routes: [["afina", "konstantinopol"]] }
    ]},
    { type: "points", title: ["Эллины и «варвары»", "Ellinlar va «varvarlar»"], items: [
      { h: ["Свои законы", "O'z qonunlari"], t: ["Колонии становились городами-государствами со своим войском и законами, но держали связь с родиной.", "Koloniyalar o'z qo'shini va qonunlari bo'lgan shahar-davlatlarga aylangan, ammo vatan bilan aloqani saqlagan."] },
      { h: ["Эллада", "Ellada"], t: ["Греки звали себя эллинами, страну — Элладой, а соседей — «варварами».", "Yunonlar o'zini ellinlar, yurtini — Ellada, qo'shnilarni — «varvarlar» deb atagan."] },
      { h: ["Обогащение", "Boyish"], t: ["Знакомство с новыми странами обогатило греческую культуру.", "Yangi mamlakatlar bilan tanishuv yunon madaniyatini boyitgan."] }
    ]}
  ],
  recap: [
    { h: ["VIII–VI вв. до н. э.", "mil. avv. VIII–VI asrlar"], t: ["Великая колонизация.", "Buyuk mustamlakachilik."] }
  ],
  qa: [
    { q: ["Почему греки покидали родину?", "Yunonlar nega vatanini tark etgan?"], a: ["Разорение, долги, потеря земли.", "Xonavayronlik, qarzlar, yerdan ayrilish."] },
    { q: ["Как греки называли себя?", "Yunonlar o'zini qanday atagan?"], a: ["Эллинами, а страну — Элладой.", "Ellinlar, yurtini — Ellada."] }
  ],
  quiz: [
    { q: ["Греческая колония на Чёрном море:", "Qora dengizdagi yunon koloniyasi:"], o: [["Херсонес", "Xersones"], ["Карфаген", "Karfagen"], ["Тир", "Tir"], ["Мемфис", "Memfis"]], a: 0 },
    { q: ["Что брали с собой переселенцы?", "Ko'chmanchilar o'zlari bilan nima olishgan?"], o: [["Огонь очага", "O'choq olovi"], ["Статую Зевса", "Zevs haykali"], ["Камни", "Toshlar"], ["Воду", "Suv"]], a: 0 }
  ],
  cards: [
    { f: ["Колония", "Koloniya"], b: ["Поселение переселенцев в чужом краю", "Begona yurtdagi ko'chmanchilar qishlog'i"] },
    { f: ["Варвары", "Varvarlar"], b: ["Так греки звали негреков", "Yunonlar yunon bo'lmaganlarni shunday atagan"] }
  ],
  homework: ["Рассказ от лица переселенца: почему уехал и что увидел.", "Ko'chmanchi nomidan hikoya: nega ketdi va nimani ko'rdi."]
},
{
  id: 24, num: "26",
  title: ["Демократия в Афинах", "Afinada demokratiya"],
  sub: ["Драконт, Солон, Перикл", "Drakont, Solon, Perikl"],
  slides: [
    { type: "points", title: ["Власть народа", "Xalq hokimiyati"], items: [
      { h: ["Агора", "Agora"], t: ["Площадь у Акрополя; граждане-мужчины 4 раза в месяц собирались и голосовали.", "Akropol yonidagi maydon; erkak fuqarolar oyiga 4 marta to'planib, ovoz berishgan."] },
      { h: ["Демократия", "Demokratiya"], t: ["«Демос» — народ + «кратос» — власть.", "«Demos» — xalq + «kratos» — hokimiyat."] },
      { h: ["Аристократы и демос", "Aristokratlar va demos"], t: ["Знать владела почти всем богатством, демос работал на неё — отсюда споры.", "Zodagonlar deyarli butun boylikka ega, demos ular uchun ishlagan — nizolar shundan."] }
    ]},
    { type: "timeline", title: ["Путь к демократии", "Demokratiyaga yo'l"], events: [
      { y: ["621 г. до н. э.", "mil. avv. 621-yil"], t: ["Драконт: законы такие суровые, будто написаны «кровью»; его изгнали", "Drakont: qonunlar shunchalik qattiqki, go'yo «qon» bilan yozilgan; uni quvib yuborishdi"] },
      { y: ["594 г. до н. э.", "mil. avv. 594-yil"], t: ["Солон: вместо аристократии — демократия; запрет рабства за долги", "Solon: aristokratiya o'rniga demokratiya; qarz uchun qul qilish taqiqlandi"] },
      { y: ["443–429 гг. до н. э.", "mil. avv. 443–429-yillar"], t: ["«Век Перикла»: 15 раз избран стратегом", "«Perikl asri»: 15 marta strateg etib saylandi"] }
    ]},
    { type: "points", title: ["Как управлялись Афины", "Afina qanday boshqarilgan"], items: [
      { h: ["Народное собрание", "Xalq majlisi"], t: ["Граждане-мужчины с 20 лет: законы, деньги на стройки, война и мир.", "20 yoshdan erkak fuqarolar: qonunlar, qurilish uchun pul, urush va tinchlik."] },
      { h: ["Совет пятисот", "Besh yuzlar kengashi"], t: ["Избирался ежегодно, решал повседневные дела.", "Har yili saylanib, kundalik ishlarni hal qilgan."] },
      { h: ["Народный суд", "Xalq sudi"], t: ["Судьи — граждане с 30 лет; обвиняемый защищал себя сам или нанимал знатока законов.", "Hakamlar — 30 yoshdan fuqarolar; ayblanuvchi o'zini o'zi himoya qilgan yoki qonun biluvchini yollagan."] },
      { h: ["Кто без прав", "Kim huquqsiz"], t: ["Женщины, чужеземцы (метеки) и рабы не голосовали.", "Ayollar, chet elliklar (meteklar) va qullar ovoz bermagan."] }
    ]},
    { type: "relic", kind: "ustun", name: ["Парфенон", "Parfenon"], what: ["Храм Афины на Акрополе", "Akropoldagi Afina ibodatxonasi"], facts: [
      ["Построен по почину Перикла; работами руководил скульптор Фидий.", "Perikl tashabbusi bilan qurilgan; ishlarga haykaltarosh Fidiy rahbarlik qilgan."],
      ["При Перикле должностным лицам платили, а бедным давали деньги на театр.", "Perikl davrida amaldorlarga maosh to'langan, kambag'allarga teatr uchun pul berilgan."]
    ]}
  ],
  recap: [
    { h: ["594 г. до н. э.", "mil. avv. 594-yil"], t: ["Реформы Солона.", "Solon islohotlari."] },
    { h: ["Перикл", "Perikl"], t: ["Расцвет демократии.", "Demokratiya gullagan davri."] }
  ],
  qa: [
    { q: ["Почему изгнали Драконта?", "Drakont nega quvilgan?"], a: ["Его законы были слишком жестокими.", "Uning qonunlari haddan tashqari shafqatsiz edi."] },
    { q: ["Что запретил Солон?", "Solon nimani taqiqladi?"], a: ["Обращать свободных в рабство за долги.", "Ozodlarni qarz uchun qul qilishni."] },
    { q: ["Кто не участвовал в голосовании?", "Kim ovoz berishda qatnashmagan?"], a: ["Женщины, метеки и рабы.", "Ayollar, meteklar va qullar."] }
  ],
  quiz: [
    { q: ["«Кратос» значит:", "«Kratos» ma'nosi:"], o: [["Народ", "Xalq"], ["Власть", "Hokimiyat"], ["Город", "Shahar"], ["Закон", "Qonun"]], a: 1 },
    { q: ["Сколько раз Перикл был стратегом?", "Perikl necha marta strateg bo'lgan?"], o: ["5", "10", "15", "20"], a: 2 },
    { q: ["С какого возраста можно было быть судьёй?", "Necha yoshdan hakam bo'lish mumkin edi?"], o: ["18", "20", "30", "40"], a: 2 }
  ],
  cards: [
    { f: ["Демос", "Demos"], b: ["Простой народ", "Oddiy xalq"] },
    { f: ["Метеки", "Meteklar"], b: ["Чужеземцы в Афинах", "Afinadagi chet elliklar"] },
    { f: ["Стратег", "Strateg"], b: ["Выборный военачальник", "Saylanadigan sarkarda"] }
  ],
  order: [["Законы Драконта", "Drakont qonunlari"], ["Реформы Солона", "Solon islohotlari"], ["«Век Перикла»", "«Perikl asri»"]],
  orderTitle: ["Порядок событий", "Voqealar tartibi"],
  homework: ["Сравнить демократию в Афинах и выборы сегодня: что похоже, что нет.", "Afina demokratiyasi va bugungi saylovlarni solishtirish."]
},
{
  id: 25, num: "27–28",
  title: ["Греко-персидские войны. Завоевание Греции Македонией", "Yunon-fors urushlari. Yunonistonning Makedoniya tomonidan bosib olinishi"],
  sub: ["Марафон, Фермопилы, Саламин, Херонея", "Marafon, Fermopil, Salamin, Xeroneya"],
  slides: [
    { type: "map", title: ["Битвы с персами", "Forslar bilan janglar"], steps: [
      { view: [18, 34, 32, 42], year: ["490 г. до н. э.", "mil. avv. 490-yil"], text: ["Марафон: греки победили. Гонец пробежал 42 км до Афин, крикнул «Победа!» и упал замертво — отсюда марафонский бег.", "Marafon: yunonlar g'alaba qildi. Chopar Afinagacha 42 km yugurib, «G'alaba!» deb qichqirdi va jon berdi — marafon yugurishi shundan."], battles: [{ c: "marafon" }], routes: [["marafon", "afina"]] },
      { view: [18, 34, 32, 42], year: ["480 г. до н. э.", "mil. avv. 480-yil"], text: ["Ксеркс идёт на Грецию. Царь Спарты Леонид и 300 спартанцев в Фермопильском ущелье погибли все до одного.", "Kserks Yunonistonga yurdi. Sparta shohi Leonid va 300 spartalik Fermopil darasida oxirgisigacha halok bo'ldi."], battles: [{ c: "marafon2" }] },
      { view: [18, 34, 32, 42], year: ["Сентябрь 480 г. до н. э.", "mil. avv. 480-yil sentyabr"], text: ["Саламин: объединённый флот греков разбил персидский; в 479 г. до н. э. персов разбили при Платеях.", "Salamin: yunonlarning birlashgan floti forslarni tor-mor qildi; mil. avv. 479-yilda forslar Platey yonida yengildi."], battles: [{ c: "salamin" }] }
    ]},
    { type: "relic", kind: "qalqon", name: ["Македонская фаланга", "Makedon falangasi"], what: ["Армия Филиппа II", "Filipp II qo'shini"], facts: [
      ["Полисы воевали между собой и ослабели; Филипп II готовил конницу и пехоту.", "Polislar o'zaro urushib, zaiflashdi; Filipp II otliq va piyoda qo'shin tayyorladi."],
      ["Фаланга — 16 рядов; копья шестого ряда самые длинные и прикрывали первые ряды.", "Falanga — 16 qator; oltinchi qator nayzalari eng uzun bo'lib, oldingi qatorlarni himoyalagan."],
      ["Демосфен призывал: «Граждане Эллады, объединимся против македонцев!»", "Demosfen chaqirgan: «Ellada fuqarolari, makedonlarga qarshi birlashaylik!»"]
    ]},
    { type: "points", title: ["Херонея, 338 г. до н. э.", "Xeroneya, mil. avv. 338-yil"], items: [
      { h: ["Хитрость", "Hiyla"], t: ["Македоняне сделали вид, что отступают; греки бросились в погоню и разделились.", "Makedonlar chekinayotgandek ko'rsatdi; yunonlar quvib ketib, ikkiga bo'lindi."] },
      { h: ["Удар Александра", "Iskandar zarbasi"], t: ["Конница сына Филиппа — Александра — разгромила одну часть, затем другую.", "Filipp o'g'li Iskandar otliqlari bir qismini, so'ng ikkinchisini tor-mor qildi."] },
      { h: ["Коринфский союз", "Korinf ittifoqi"], t: ["Филипп не стал царём греков, а создал союз полисов (кроме Спарты) против персов; вскоре его убил телохранитель, царём стал Александр.", "Filipp yunonlar shohi bo'lmadi, forslarga qarshi polislar ittifoqini (Spartadan tashqari) tuzdi; tez orada uni soqchisi o'ldirdi, shoh Iskandar bo'ldi."] }
    ]}
  ],
  recap: [
    { h: ["490 г. до н. э.", "mil. avv. 490-yil"], t: ["Марафонская битва.", "Marafon jangi."] },
    { h: ["338 г. до н. э.", "mil. avv. 338-yil"], t: ["Херонея — Греция под Македонией.", "Xeroneya — Yunoniston Makedoniya qo'lida."] }
  ],
  qa: [
    { q: ["Откуда пошло слово «марафон»?", "«Marafon» so'zi qayerdan kelgan?"], a: ["От бега гонца с вестью о победе при Марафоне (42 км).", "Marafondagi g'alaba xabarini olib yugurgan chopardan (42 km)."] },
    { q: ["Что такое подвиг трёхсот спартанцев?", "300 spartalik jasorati nima?"], a: ["Царь Леонид и 300 воинов до конца защищали Фермопилы.", "Shoh Leonid va 300 jangchi Fermopilni oxirigacha himoya qildi."] },
    { q: ["Почему греки проиграли Македонии?", "Yunonlar nega Makedoniyaga yutqazdi?"], a: ["Полисы враждовали; македонцы применили фалангу и ложное отступление.", "Polislar o'zaro dushman edi; makedonlar falanga va soxta chekinishni qo'lladi."] }
  ],
  quiz: [
    { q: ["Кто возглавил греков при Фермопилах?", "Fermopilda yunonlarni kim boshqardi?"], o: [["Перикл", "Perikl"], ["Леонид", "Leonid"], ["Солон", "Solon"], ["Филипп", "Filipp"]], a: 1 },
    { q: ["Где был разбит флот персов?", "Forslar floti qayerda tor-mor qilindi?"], o: [["У Саламина", "Salamin yonida"], ["У Трои", "Troya yonida"], ["У Крита", "Krit yonida"], ["У Сицилии", "Sitsiliya yonida"]], a: 0 },
    { q: ["Сколько рядов в македонской фаланге?", "Makedon falangasida nechta qator?"], o: ["6", "8", "16", "30"], a: 2 }
  ],
  cards: [
    { f: ["Фаланга", "Falanga"], b: ["Плотный строй копейщиков", "Nayzachilarning zich safi"] },
    { f: ["Демосфен", "Demosfen"], b: ["Оратор, звавший греков к единству", "Yunonlarni birlikka chaqirgan notiq"] }
  ],
  order: [["Марафон", "Marafon"], ["Фермопилы", "Fermopil"], ["Саламин", "Salamin"], ["Платеи", "Platey"], ["Херонея", "Xeroneya"]],
  orderTitle: ["Битвы по порядку", "Janglar tartibi"],
  homework: ["Оценить подвиг 300 спартанцев: чему он учит?", "300 spartalik jasoratini baholash: u nimani o'rgatadi?"]
},
{
  id: 26, num: "29",
  title: ["Воспитание граждан. Олимпийские игры", "Fuqarolar tarbiyasi. Olimpiya o'yinlari"],
  sub: ["Спорт, служба и священный огонь", "Sport, xizmat va muqaddas olov"],
  slides: [
    { type: "points", title: ["Воспитание граждан", "Fuqarolar tarbiyasi"], items: [
      { h: ["Цель школы", "Maktab maqsadi"], t: ["Воспитать активного гражданина и защитника; любовь к поэзии, музыке и спорту.", "Faol fuqaro va himoyachini tarbiyalash; she'r, musiqa va sportga mehr."] },
      { h: ["Два года службы", "Ikki yil xizmat"], t: ["1-й год — дома: оружие, голод и холод; 2-й — крепости Аттики или мореходство в Пирее.", "1-yil — uyda: qurol, ochlik va sovuq; 2-yil — Attika qal'alari yoki Pireyda dengizchilik."] },
      { h: ["Смотр", "Ko'rik"], t: ["При угрозе все мужчины до 30 лет являлись с оружием и доспехами.", "Xavf tug'ilganda 30 yoshgacha barcha erkaklar qurol va sovut bilan kelgan."] }
    ]},
    { type: "relic", kind: "olov", name: ["Олимпийский огонь", "Olimpiya olovi"], what: ["Первые игры — 776 г. до н. э.", "Ilk o'yinlar — mil. avv. 776-yil"], facts: [
      ["Раз в 4 года в Олимпии от лучей солнца зажигали священный огонь — в честь Зевса; основателем игр считали Геракла.", "Har 4 yilda Olimpiyada quyosh nuridan muqaddas olov yoqilgan — Zevs sharafiga; o'yinlar asoschisi Gerakl hisoblangan."],
      ["На время игр прекращались войны.", "O'yinlar paytida urushlar to'xtatilgan."],
      ["Победителей венчали оливковыми венками; трижды победивший ставил свою статую.", "G'oliblarga zaytun gulchambari kiydirilgan; uch marta g'olib o'z haykalini qo'ygan."],
      ["Игры прекратились в 394 г. н. э. и возродились в 1896 г.; обычай зажигать огонь жив и сегодня.", "O'yinlar milodiy 394-yilda to'xtab, 1896-yilda qayta tiklangan; olov yoqish odati bugun ham bor."]
    ]}
  ],
  recap: [
    { h: ["776 г. до н. э.", "mil. avv. 776-yil"], t: ["Первые Олимпийские игры.", "Ilk Olimpiya o'yinlari."] },
    { h: ["1896", "1896"], t: ["Возрождение игр.", "O'yinlarning qayta tiklanishi."] }
  ],
  qa: [
    { q: ["Чем награждали олимпийцев?", "Olimpiya g'oliblari nima bilan taqdirlangan?"], a: ["Оливковым венком.", "Zaytun gulchambari bilan."] },
    { q: ["Почему игры прекратились?", "O'yinlar nega to'xtagan?"], a: ["Христианство стало государственной религией, а игры посвящались Зевсу.", "Nasroniylik davlat diniga aylandi, o'yinlar esa Zevsga bag'ishlangan edi."] },
    { q: ["Кто мог участвовать в играх?", "O'yinlarda kim qatnasha olgan?"], a: ["Гражданин, не запятнанный преступлением.", "Jinoyat qilmagan fuqaro."] }
  ],
  quiz: [
    { q: ["Как часто проводились игры?", "O'yinlar qanchalik tez-tez o'tkazilgan?"], o: [["Каждый год", "Har yili"], ["Раз в 4 года", "4 yilda bir"], ["Раз в 10 лет", "10 yilda bir"], ["Раз в 2 года", "2 yilda bir"]], a: 1 },
    { q: ["В честь кого были игры?", "O'yinlar kim sharafiga bo'lgan?"], o: [["Посейдона", "Poseydon"], ["Зевса", "Zevs"], ["Аида", "Aid"], ["Афины", "Afina"]], a: 1 }
  ],
  cards: [
    { f: ["Олимпия", "Olimpiya"], b: ["Город игр в честь Зевса", "Zevs sharafiga o'yinlar shahri"] },
    { f: ["Оливковый венок", "Zaytun gulchambari"], b: ["Награда победителю", "G'olib mukofoti"] }
  ],
  homework: ["Сравнить древние и современные Олимпийские игры.", "Qadimgi va hozirgi Olimpiya o'yinlarini solishtirish."]
},
{
  id: 27, num: "30",
  title: ["Культура Древней Греции", "Qadimgi Yunoniston madaniyati"],
  sub: ["Гомер, театр, Парфенон", "Gomer, teatr, Parfenon"],
  slides: [
    { type: "points", title: ["Троянская война (около 1200 г. до н. э.)", "Troya urushi (mil. avv. 1200-yil atrofi)"], items: [
      { h: ["Причина по сказаниям", "Afsonadagi sabab"], t: ["Парис, сын царя Трои, похитил Елену Прекрасную, жену царя Спарты.", "Troya shohining o'g'li Paris Sparta shohining xotini Go'zal Yelenani o'g'irlagan."] },
      { h: ["«Илиада»", "«Iliada»"], t: ["Гомер рассказал о 10-м годе осады Трои (Илиона); главный герой — Ахиллес.", "Gomer Troya (Ilion) qamalining 10-yili haqida hikoya qilgan; bosh qahramon — Axilles."] },
      { h: ["Ахиллесова пята", "Axilles tovoni"], t: ["Мать окунула его в Стикс, держа за пятку; стрела в пятку убила героя. Так говорят об уязвимом месте.", "Onasi uni tovonidan ushlab Stiksga botirgan; tovonga tekkan o'q qahramonni o'ldirgan. Zaif joy shunday ataladi."] }
    ]},
    { type: "relic", kind: "arava", name: ["Троянский конь", "Troya oti"], what: ["Хитрость Одиссея", "Odisseyning hiylasi"], facts: [
      ["Греки построили огромного деревянного коня, спрятали внутри воинов, а остальные уплыли.", "Yunonlar ulkan yog'och ot yasab, ichiga jangchilarni yashirdi, qolganlar suzib ketdi."],
      ["Троянцы разобрали стену и втащили коня в город, думая, что это дар богине Афине.", "Troyaliklar bu Afina ma'budasiga hadya deb o'ylab, devorni buzib otni shaharga sudrab kirdi."],
      ["Ночью воины вышли, открыли ворота — Троя пала. «Троянский конь» — опасный подарок.", "Kechasi jangchilar chiqib, darvozani ochdi — Troya quladi. «Troya oti» — xavfli sovg'a."]
    ]},
    { type: "points", title: ["Театр — «место для зрелищ»", "Teatr — «tomosha joyi»"], items: [
      { h: ["Праздник", "Bayram"], t: ["Представления — по праздникам, с рассвета весь день; бедным давали деньги на билет.", "Tomoshalar — bayramlarda, tongdan kun bo'yi; kambag'allarga chipta puli berilgan."] },
      { h: ["Маски", "Niqoblar"], t: ["Играли только мужчины, 2–3 актёра; у каждого — маски весёлая, грустная, злая.", "Faqat erkaklar o'ynagan, 2–3 aktyor; har birida — quvnoq, g'amgin, jahldor niqoblar."] },
      { h: ["Трагедия и комедия", "Tragediya va komediya"], t: ["Софокл — «Царь Эдип», «Антигона»; Аристофан — комедии, высмеивающие пороки.", "Sofokl — «Shoh Edip», «Antigona»; Aristofan — illatlarni kulgi qiluvchi komediyalar."] },
      { h: ["Архитектура", "Me'morchilik"], t: ["Храмы из камня с колоннами; Парфенон под руководством Фидия; миф о лабиринте Дедала для царя Миноса.", "Ustunli tosh ibodatxonalar; Fidiy rahbarligida Parfenon; Minos uchun Dedal qurgan labirint afsonasi."] }
    ]}
  ],
  recap: [
    { h: ["Гомер", "Gomer"], t: ["«Илиада» и «Одиссея».", "«Iliada» va «Odisseya»."] },
    { h: ["Софокл", "Sofokl"], t: ["Автор трагедий.", "Tragediyalar muallifi."] }
  ],
  qa: [
    { q: ["Что значит «ахиллесова пята»?", "«Axilles tovoni» nimani anglatadi?"], a: ["Уязвимое место.", "Zaif joy."] },
    { q: ["Как греки взяли Трою?", "Yunonlar Troyani qanday olgan?"], a: ["С помощью деревянного коня с воинами внутри.", "Ichida jangchilar bo'lgan yog'och ot yordamida."] },
    { q: ["Кто играл в греческом театре?", "Yunon teatrida kim o'ynagan?"], a: ["Только мужчины, в масках.", "Faqat erkaklar, niqobda."] }
  ],
  quiz: [
    { q: ["Автор комедий:", "Komediyalar muallifi:"], o: [["Софокл", "Sofokl"], ["Аристофан", "Aristofan"], ["Гомер", "Gomer"], ["Фидий", "Fidiy"]], a: 1 },
    { q: ["Кто придумал троянского коня?", "Troya otini kim o'ylab topgan?"], o: [["Ахиллес", "Axilles"], ["Одиссей", "Odissey"], ["Парис", "Paris"], ["Геракл", "Gerakl"]], a: 1 },
    { q: ["Сколько лет греки осаждали Трою безуспешно?", "Yunonlar Troyani necha yil muvaffaqiyatsiz qamal qilgan?"], o: ["3", "7", "9", "20"], a: 2 }
  ],
  cards: [
    { f: ["Трагедия", "Tragediya"], b: ["Пьеса о борьбе с печальным концом", "Fojiali yakunli kurash haqidagi pyesa"] },
    { f: ["Комедия", "Komediya"], b: ["Весёлая пьеса, высмеивающая пороки", "Illatlarni kulgi qiluvchi quvnoq pyesa"] },
    { f: ["«Троянский конь»", "«Troya oti»"], b: ["Подарок с бедой внутри", "Ichida balo bor sovg'a"] }
  ],
  homework: ["Пересказать историю Троянского коня своими словами.", "Troya oti tarixini o'z so'zlaring bilan aytib berish."]
},
{
  id: 28, num: "31",
  title: ["Учёные и мыслители Древней Греции", "Qadimgi Yunoniston olimlari va mutafakkirlari"],
  sub: ["Гераклит, Демокрит, Диоген, Архимед, Геродот", "Geraklit, Demokrit, Diogen, Arximed, Gerodot"],
  slides: [
    { type: "points", title: ["Философы — «любящие мудрость»", "Faylasuflar — «donolikni sevuvchilar»"], items: [
      { h: ["Гераклит", "Geraklit"], t: ["Всё — от огня. «В одну реку нельзя войти дважды», «Всё течёт».", "Hammasi — olovdan. «Bir daryoga ikki marta tushib bo'lmaydi», «Hammasi oqadi»."] },
      { h: ["Демокрит", "Demokrit"], t: ["Первым сказал: всё состоит из мельчайших невидимых частиц — атомов.", "Birinchi bo'lib aytgan: hammasi eng mayda ko'rinmas zarralar — atomlardan iborat."] },
      { h: ["Диоген", "Diogen"], t: ["Жил в бочке без удобств. Александру: «Отойди, ты заслоняешь мне солнце».", "Bochkada qulayliksiz yashagan. Iskandarga: «Nari tur, quyoshimni to'sib turibsan»."] },
      { h: ["Геродот", "Gerodot"], t: ["V в. до н. э., «История» о греко-персидских войнах — «отец истории».", "Mil. avv. V asr, yunon-fors urushlari haqida «Tarix» — «tarix otasi»."] }
    ]},
    { type: "relic", kind: "kozgu", name: ["Зеркала Архимеда", "Arximed ko'zgulari"], what: ["«Эврика!» — «Я нашёл!»", "«Evrika!» — «Topdim!»"], facts: [
      ["Системой зеркал Архимед собрал солнечные лучи и сжёг римские корабли у Сиракуз.", "Arximed ko'zgular tizimi bilan quyosh nurini yig'ib, Sirakuza yonida Rim kemalarini yoqib yuborgan."],
      ["Открыл закон рычага: «Дайте мне точку опоры, и я сдвину Землю!»", "Richag qonunini ochgan: «Menga tayanch nuqta bering, Yerni siljitaman!»"]
    ]}
  ],
  recap: [
    { h: ["Атомы", "Atomlar"], t: ["Идея Демокрита.", "Demokrit g'oyasi."] },
    { h: ["«Эврика!»", "«Evrika!»"], t: ["Возглас Архимеда.", "Arximed hayqirig'i."] }
  ],
  qa: [
    { q: ["Что значит «философ»?", "«Faylasuf» nimani anglatadi?"], a: ["«Любящий мудрость».", "«Donolikni sevuvchi»."] },
    { q: ["Кого называют «отцом истории»?", "Kimni «tarix otasi» deyishadi?"], a: ["Геродота.", "Gerodotni."] }
  ],
  quiz: [
    { q: ["Кто жил в бочке?", "Kim bochkada yashagan?"], o: [["Демокрит", "Demokrit"], ["Диоген", "Diogen"], ["Архимед", "Arximed"], ["Гераклит", "Geraklit"]], a: 1 },
    { q: ["Закон рычага открыл:", "Richag qonunini ochgan:"], o: [["Архимед", "Arximed"], ["Геродот", "Gerodot"], ["Софокл", "Sofokl"], ["Перикл", "Perikl"]], a: 0 },
    { q: ["«Всё течёт» — слова…", "«Hammasi oqadi» — kimning so'zi?"], o: [["Гераклита", "Geraklit"], ["Диогена", "Diogen"], ["Солона", "Solon"], ["Гомера", "Gomer"]], a: 0 }
  ],
  cards: [
    { f: ["Атом", "Atom"], b: ["Мельчайшая частица (Демокрит)", "Eng mayda zarra (Demokrit)"] },
    { f: ["Философия", "Falsafa"], b: ["Любовь к мудрости", "Donolikka muhabbat"] }
  ],
  homework: ["Объяснить смысл фраз «Эврика!» и «В одну реку нельзя войти дважды».", "«Evrika!» va «Bir daryoga ikki marta tushib bo'lmaydi» iboralarini tushuntirish."]
},
{
  id: 29, num: "32",
  title: ["Мифы Древней Греции", "Qadimgi Yunoniston afsonalari"],
  sub: ["Боги Олимпа и подвиги героев", "Olimp xudolari va qahramonlar jasorati"],
  slides: [
    { type: "pyramid", title: ["Три владыки мира", "Dunyoning uch hukmdori"], items: [
      { h: ["Зевс", "Zevs"], t: ["Верховный бог — небо", "Oliy xudo — osmon"] },
      { h: ["Посейдон", "Poseydon"], t: ["Море", "Dengiz"] },
      { h: ["Аид", "Aid"], t: ["Царство мёртвых", "O'liklar saltanati"] }
    ]},
    { type: "points", title: ["Мир мифов", "Afsonalar dunyosi"], items: [
      { h: ["Олимп", "Olimp"], t: ["Боги жили на горе Олимп; похожи на людей — пировали, ссорились, наказывали непокорных.", "Xudolar Olimp tog'ida yashagan; odamlarga o'xshash — bazm qilgan, urishgan, itoatsizlarni jazolagan."] },
      { h: ["Титаны", "Titanlar"], t: ["Океан правил морями; Атлант держал небосвод на плечах.", "Okean dengizlarni boshqargan; Atlant osmonni yelkasida tutgan."] },
      { h: ["Чудовища", "Maxluqlar"], t: ["Сирены (полуптицы-полуженщины), кентавры (полукони-полулюди), циклопы (с одним глазом во лбу).", "Sirenalar (yarim qush-yarim ayol), kentavrlar (yarim ot-yarim odam), sikloplar (peshonasida bitta ko'z)."] },
      { h: ["Геракл", "Gerakl"], t: ["Совершил 12 подвигов и получил место на Олимпе.", "12 ta jasorat ko'rsatib, Olimpdan joy olgan."] }
    ]}
  ],
  recap: [
    { h: ["Зевс", "Zevs"], t: ["Царь богов.", "Xudolar shohi."] },
    { h: ["12 подвигов", "12 jasorat"], t: ["Геракл.", "Gerakl."] }
  ],
  qa: [
    { q: ["Где жили греческие боги?", "Yunon xudolari qayerda yashagan?"], a: ["На горе Олимп.", "Olimp tog'ida."] },
    { q: ["Кто держал небосвод?", "Osmonni kim tutib turgan?"], a: ["Титан Атлант.", "Titan Atlant."] }
  ],
  quiz: [
    { q: ["Бог моря:", "Dengiz xudosi:"], o: [["Зевс", "Zevs"], ["Посейдон", "Poseydon"], ["Аид", "Aid"], ["Арес", "Ares"]], a: 1 },
    { q: ["Полуконь-получеловек:", "Yarim ot-yarim odam:"], o: [["Циклоп", "Siklop"], ["Сирена", "Sirena"], ["Кентавр", "Kentavr"], ["Титан", "Titan"]], a: 2 }
  ],
  cards: [
    { f: ["Миф", "Mif (afsona)"], b: ["Древнее сказание о богах и героях", "Xudolar va qahramonlar haqidagi qadimiy rivoyat"] },
    { f: ["Циклоп", "Siklop"], b: ["Великан с одним глазом", "Bir ko'zli dev"] }
  ],
  homework: ["Рассказать об одном из 12 подвигов Геракла.", "Geraklning 12 jasoratidan biri haqida so'zlab berish."]
}
);
