// 10-sinf. Jahon tarixi — I bob: XIX asr oxiri — XX asr boshida dunyo mamlakatlari
COURSES["10-jahon"].topics.push(
{
  id: 1, num: "1",
  title: ["Становление индустриальной цивилизации", "Industrial sivilizatsiyaning shakllanishi"],
  sub: ["Вторая промышленная революция", "Ikkinchi sanoat inqilobi"],
  slides: [
    { type: "timeline", title: ["Изобретения, изменившие мир", "Dunyoni o'zgartirgan ixtirolar"], events: [
      { y: "1876", t: ["Телефон Белла", "Bell telefoni"] },
      { y: "1879", t: ["Лампа накаливания Эдисона", "Edisonning cho'g'lanma lampasi"] },
      { y: "1885–1886", t: ["Автомобиль Бенца с бензиновым двигателем", "Benzin dvigatelli Bens avtomobili"] },
      { y: "1895", t: ["Радио (Попов, Маркони); кино братьев Люмьер", "Radio (Popov, Markoni); aka-uka Lyumyerlar kinosi"] },
      { y: "1903", t: ["Первый полёт самолёта братьев Райт", "Aka-uka Raytlar samolyotining birinchi parvozi"] },
      { y: "1913", t: ["Конвейер Генри Форда", "Genri Ford konveyeri"] }
    ]},
    { type: "relic", kind: "arava", name: ["«Модель Т» Форда", "Fordning «T modeli»"], what: ["1908–1927", "1908–1927"], facts: [
      ["На конвейере машину собирали за 93 минуты вместо 12 часов.", "Konveyerda mashina 12 soat o'rniga 93 daqiqada yig'ilgan."],
      ["Выпущено 15 млн штук; цена упала с 850 до 260 долларов.", "15 mln dona chiqarilgan; narxi 850 dan 260 dollarga tushgan."],
      ["Автомобиль стал доступен рабочему.", "Avtomobil ishchiga ham yetadigan bo'ldi."]
    ]},
    { type: "points", title: ["Черты эпохи", "Davr belgilari"], items: [
      { h: ["Монополии", "Monopoliyalar"], t: ["Тресты и концерны: «Стандард Ойл», Крупп, Сименс.", "Trestlar va konsernlar: «Standard Oyl», Krupp, Simens."] },
      { h: ["Урбанизация", "Urbanizatsiya"], t: ["Рост городов-миллионеров, метро, небоскрёбы.", "Millioner shaharlar, metro, osmono'parlar o'sishi."] },
      { h: ["Рабочий вопрос", "Ishchi masalasi"], t: ["Профсоюзы, социалистические партии, 8-часовой день.", "Kasaba uyushmalari, sotsialistik partiyalar, 8 soatlik ish kuni."] }
    ]}
  ],
  recap: [
    { h: ["1879", "1879"], t: ["Лампа Эдисона.", "Edison lampasi."] },
    { h: ["1913", "1913"], t: ["Конвейер Форда.", "Ford konveyeri."] }
  ],
  qa: [
    { q: ["Чем вторая промышленная революция отличается от первой?", "Ikkinchi sanoat inqilobi birinchisidan nimasi bilan farq qiladi?"], a: ["Электричество, нефть, химия и сталь вместо пара и угля.", "Bug' va ko'mir o'rniga elektr, neft, kimyo va po'lat."] },
    { q: ["Что такое монополия?", "Monopoliya nima?"], a: ["Крупное объединение, захватившее рынок товара.", "Mahsulot bozorini egallagan yirik birlashma."] }
  ],
  quiz: [
    { q: ["Конвейер ввёл…", "Konveyerni joriy qilgan…"], o: [["Эдисон", "Edison"], ["Форд", "Ford"], ["Бенц", "Bens"], ["Белл", "Bell"]], a: 1 },
    { q: ["Первый полёт самолёта:", "Samolyotning birinchi parvozi:"], o: ["1876", "1895", "1903", "1913"], a: 2 }
  ],
  cards: [
    { f: ["Трест", "Trest"], b: ["Монополия с единым управлением", "Yagona boshqaruvli monopoliya"] },
    { f: ["Урбанизация", "Urbanizatsiya"], b: ["Рост городов", "Shaharlar o'sishi"] }
  ],
  match: [[["Телефон", "Telefon"], ["Белл", "Bell"]], [["Лампа", "Lampa"], ["Эдисон", "Edison"]], [["Самолёт", "Samolyot"], ["Райт", "Rayt"]], [["Конвейер", "Konveyer"], ["Форд", "Ford"]]],
  homework: ["Какое изобретение той эпохи важнее всего? Почему?", "O'sha davrning qaysi ixtirosi eng muhim? Nima uchun?"]
},
{
  id: 2, num: "2",
  title: ["Больше величия: новая экономическая и идеологическая система в Великобритании", "Ko'proq ulug'vorlik: Buyuk Britaniyada yangi iqtisodiy va mafkuraviy tizim"],
  sub: ["Империя Виктории и рождение лейбористов", "Viktoriya imperiyasi va leyboristlarning tug'ilishi"],
  slides: [
    { type: "points", title: ["Две партии — два пути", "Ikki partiya — ikki yo'l"], items: [
      { h: ["Консерваторы (Дизраэли)", "Konservatorlar (Dizraeli)"], t: ["Империализм: «Британская империя — величие нации».", "Imperializm: «Britaniya imperiyasi — millat ulug'vorligi»."] },
      { h: ["Либералы (Гладстон)", "Liberallar (Gladston)"], t: ["Реформы, образование, самоуправление Ирландии.", "Islohotlar, ta'lim, Irlandiyaning o'zini o'zi boshqarishi."] },
      { h: ["Лейбористы", "Leyboristlar"], t: ["Партия рабочих (1900/1906) — новая сила.", "Ishchilar partiyasi (1900/1906) — yangi kuch."] }
    ]},
    { type: "map", title: ["Британская империя ~1900", "Britaniya imperiyasi ~1900"], steps: [
      { view: [-160, -56, 180, 72], year: "1900", text: ["Четверть суши и населения Земли — «империя, над которой не заходит солнце».", "Yer quruqligi va aholisining choragi — «quyosh botmas imperiya»."], marks: [{ c: "london", t: ["Метрополия", "Metropoliya"] }, { c: "ottava", t: ["Канада", "Kanada"] }, { c: "kalkutta", t: ["Индия", "Hindiston"] }, { c: "keyptaun", t: ["Южная Африка", "Janubiy Afrika"] }, { c: "sidney", t: ["Австралия", "Avstraliya"] }] },
      { view: [-20, -40, 55, 38], year: "1899–1902", text: ["Англо-бурская война: Британия захватила Трансвааль и Оранжевую республику.", "Ingliz-bur urushi: Britaniya Transvaal va Oranj respublikasini bosib oldi."], battles: [{ c: "yoxannesburg" }] }
    ]},
    { type: "relic", kind: "kitob", name: ["Суфражистки", "Sufrajistkalar"], what: ["Эммелин Панкхёрст, 1903", "Emmelin Pankxyorst, 1903"], facts: [
      ["Женщины боролись за право голосовать.", "Ayollar ovoz berish huquqi uchun kurashgan."],
      ["Девиз: «Дела, а не слова».", "Shior: «So'z emas, ish»."],
      ["Право голоса женщинам — 1918 (с 30 лет), 1928 — наравне с мужчинами.", "Ayollarga ovoz huquqi — 1918 (30 yoshdan), 1928 — erkaklar bilan teng."]
    ]}
  ],
  recap: [
    { h: ["1900", "1900"], t: ["Лейбористы.", "Leyboristlar."] },
    { h: ["1899–1902", "1899–1902"], t: ["Англо-бурская война.", "Ingliz-bur urushi."] }
  ],
  qa: [
    { q: ["Почему Британия теряла промышленное лидерство?", "Britaniya sanoat yetakchiligini nega yo'qota boshladi?"], a: ["Старое оборудование, вывоз капитала в колонии; США и Германия обгоняли.", "Eski uskunalar, kapitalni mustamlakalarga chiqarish; AQSh va Germaniya quvib o'tdi."] },
    { q: ["Что такое империализм?", "Imperializm nima?"], a: ["Политика захвата колоний и раздела мира.", "Mustamlakalarni egallash va dunyoni bo'lib olish siyosati."] }
  ],
  quiz: [
    { q: ["Лидер консерваторов-империалистов:", "Imperialist konservatorlar rahbari:"], o: [["Дизраэли", "Dizraeli"], ["Гладстон", "Gladston"], ["Ллойд Джордж", "Lloyd Jorj"], ["Черчилль", "Cherchill"]], a: 0 },
    { q: ["Женщины Британии получили равное право голоса в…", "Britaniya ayollari teng ovoz huquqini olgan yil…"], o: ["1900", "1906", "1918", "1928"], a: 3 }
  ],
  cards: [
    { f: ["Доминион", "Dominion"], b: ["Самоуправляемая колония (Канада, Австралия)", "O'zini o'zi boshqaruvchi mustamlaka (Kanada, Avstraliya)"] },
    { f: ["Буры", "Burlar"], b: ["Потомки голландцев в Африке", "Afrikadagi gollandlar avlodi"] }
  ],
  homework: ["Как жили рабочие Британии около 1900 г.?", "1900-yillarda Britaniya ishchilari qanday yashagan?"]
},
{
  id: 3, num: "3",
  title: ["Франция и Германия: борьба за лидерство в Европе", "Fransiya va Germaniya: Yevropada yetakchilik uchun kurash"],
  sub: ["Третья республика и Германия Вильгельма II", "Uchinchi respublika va Vilgelm II Germaniyasi"],
  slides: [
    { type: "timeline", title: ["Франция", "Fransiya"], events: [
      { y: "1871", t: ["Парижская коммуна — 72 дня", "Parij kommunasi — 72 kun"] },
      { y: "1875", t: ["Конституция Третьей республики", "Uchinchi respublika konstitutsiyasi"] },
      { y: "1889", t: ["Эйфелева башня к Всемирной выставке", "Butunjahon ko'rgazmasiga Eyfel minorasi"] },
      { y: "1894–1906", t: ["Дело Дрейфуса раскололо общество", "Dreyfus ishi jamiyatni ikkiga bo'ldi"] },
      { y: "1905", t: ["Отделение церкви от государства", "Cherkovning davlatdan ajratilishi"] }
    ]},
    { type: "person", name: ["Вильгельм II", "Vilgelm II"], years: "1859–1941", role: ["Германский император (1888–1918)", "Germaniya imperatori (1888–1918)"], look: { hat: "helmet", beard: "short", robe: "#2a3a2a", robe2: "#c0a060", hair: "#4a3a2a", beardColor: "#4a3a2a" }, facts: [
      ["Отправил Бисмарка в отставку (1890).", "Bismarkni iste'foga chiqardi (1890)."],
      ["Требовал для Германии «место под солнцем» — колонии.", "Germaniya uchun «quyosh ostida joy» — mustamlakalar talab qildi."],
      ["Гонка морских вооружений с Британией.", "Britaniya bilan dengiz qurollanish poygasi."]
    ]},
    { type: "points", title: ["Два блока", "Ikki blok"], items: [
      { h: ["Тройственный союз (1882)", "Uchlar ittifoqi (1882)"], t: ["Германия, Австро-Венгрия, Италия.", "Germaniya, Avstriya-Vengriya, Italiya."] },
      { h: ["Антанта (1904–1907)", "Antanta (1904–1907)"], t: ["Франция, Великобритания, Россия.", "Fransiya, Buyuk Britaniya, Rossiya."] },
      { h: ["Германия — лидер", "Germaniya — yetakchi"], t: ["К 1913 г. — первая в Европе по промышленности.", "1913-yilga kelib — Yevropada sanoat bo'yicha birinchi."] }
    ]}
  ],
  recap: [
    { h: ["1882", "1882"], t: ["Тройственный союз.", "Uchlar ittifoqi."] },
    { h: ["1907", "1907"], t: ["Антанта.", "Antanta."] }
  ],
  qa: [
    { q: ["Что такое «дело Дрейфуса»?", "«Dreyfus ishi» nima?"], a: ["Офицера-еврея ложно обвинили в шпионаже; Золя выступил в его защиту.", "Yahudiy ofitser josuslikda yolg'on ayblangan; Zolya uni himoya qilgan."] },
    { q: ["Почему Франция и Германия враждовали?", "Fransiya va Germaniya nega dushman edi?"], a: ["Франция мечтала вернуть Эльзас и Лотарингию.", "Fransiya Elzas va Lotaringiyani qaytarishni orzu qilgan."] }
  ],
  quiz: [
    { q: ["В Антанту входили…", "Antantaga kirgan…"], o: [["Франция, Британия, Россия", "Fransiya, Britaniya, Rossiya"], ["Германия, Австрия, Италия", "Germaniya, Avstriya, Italiya"], ["США, Япония", "AQSh, Yaponiya"], ["Турция, Болгария", "Turkiya, Bolgariya"]], a: 0 },
    { q: ["Эйфелева башня построена в…", "Eyfel minorasi qurilgan yil…"], o: ["1871", "1889", "1900", "1905"], a: 1 }
  ],
  cards: [
    { f: ["Реванш", "Revansh"], b: ["Желание отомстить за поражение", "Mag'lubiyat uchun qasos olish istagi"] },
    { f: ["Милитаризм", "Militarizm"], b: ["Наращивание армии и вооружений", "Armiya va qurollarni ko'paytirish"] }
  ],
  homework: ["Схема двух военных блоков.", "Ikki harbiy blok chizmasi."]
},
{
  id: 4, num: "4",
  title: ["Восточная Европа и Россия: проблемы реформирования общества", "Sharqiy Yevropa va Rossiya: jamiyatni isloh qilish muammolari"],
  sub: ["Витте, Цусима, 1905 год, Столыпин", "Vitte, Sushima, 1905-yil, Stolipin"],
  slides: [
    { type: "timeline", title: ["Россия 1881–1914", "Rossiya 1881–1914"], events: [
      { y: "1891", t: ["Начато строительство Транссиба", "Transsib qurilishi boshlandi"] },
      { y: "1892–1903", t: ["Министр финансов Витте: золотой рубль, заводы, иностранный капитал", "Moliya vaziri Vitte: oltin rubl, zavodlar, chet el kapitali"] },
      { y: "1904–1905", t: ["Русско-японская война: падение Порт-Артура, Цусима", "Rus-yapon urushi: Port-Arturning qulashi, Sushima"] },
      { y: "1905", t: ["«Кровавое воскресенье», революция; Манифест 17 октября — Дума", "«Qonli yakshanba», inqilob; 17-oktabr manifesti — Duma"] },
      { y: "1906–1911", t: ["Аграрная реформа Столыпина", "Stolipinning agrar islohoti"] }
    ]},
    { type: "map", title: ["Русско-японская война", "Rus-yapon urushi"], steps: [
      { view: [115, 30, 145, 48], year: "1904", text: ["Япония внезапно атаковала флот в Порт-Артуре.", "Yaponiya Port-Arturdagi flotga to'satdan hujum qildi."], battles: [{ c: "portartur" }] },
      { view: [115, 30, 145, 48], year: "1905", text: ["Мукден — крупнейшее сухопутное сражение; Цусима — гибель русского флота.", "Mukden — eng yirik quruqlik jangi; Sushima — rus flotining halokati."], battles: [{ c: "mukden" }, { c: "tsusima" }] }
    ]},
    { type: "points", title: ["Восточная Европа", "Sharqiy Yevropa"], items: [
      { h: ["Австро-Венгрия", "Avstriya-Vengriya"], t: ["Двуединая монархия с 1867 г.; «лоскутная империя» народов.", "1867-yildan qo'sh monarxiya; xalqlarning «yamoq imperiyasi»."] },
      { h: ["Балканы", "Bolqon"], t: ["Балканские войны 1912–1913 — «пороховой погреб Европы».", "1912–1913-yillar Bolqon urushlari — «Yevropaning porox omborxonasi»."] }
    ]}
  ],
  recap: [
    { h: ["1905", "1905"], t: ["Революция и Дума.", "Inqilob va Duma."] },
    { h: ["Цусима", "Sushima"], t: ["Гибель флота.", "Flot halokati."] }
  ],
  qa: [
    { q: ["В чём суть реформы Столыпина?", "Stolipin islohotining mohiyati nima?"], a: ["Выход крестьян из общины на хутора, переселение в Сибирь и Среднюю Азию.", "Dehqonlarning jamoadan xutorlarga chiqishi, Sibir va O'rta Osiyoga ko'chirish."] },
    { q: ["Почему Балканы — «пороховой погреб»?", "Bolqon nega «porox omborxonasi»?"], a: ["Там сталкивались интересы держав и национальные движения.", "U yerda davlatlar manfaatlari va milliy harakatlar to'qnashgan."] }
  ],
  quiz: [
    { q: ["Первая Государственная дума — после…", "Birinchi Davlat dumasi — qaysi voqeadan keyin?"], o: [["Революции 1905 г.", "1905-yil inqilobi"], ["Отмены крепостного права", "Krepostnoylik bekor qilinishi"], ["Войны 1812", "1812-yil urushi"], ["1917 г.", "1917-yil"]], a: 0 },
    { q: ["Морское сражение 1905 г.:", "1905-yilgi dengiz jangi:"], o: [["Цусима", "Sushima"], ["Мукден", "Mukden"], ["Лепанто", "Lepanto"], ["Трафальгар", "Trafalgar"]], a: 0 }
  ],
  cards: [
    { f: ["Транссиб", "Transsib"], b: ["Железная дорога Москва — Владивосток", "Moskva — Vladivostok temir yo'li"] },
    { f: ["Дума", "Duma"], b: ["Парламент России с 1906 г.", "1906-yildan Rossiya parlamenti"] }
  ],
  homework: ["Как реформа Столыпина затронула Туркестан?", "Stolipin islohoti Turkistonga qanday ta'sir qildi?"]
},
{
  id: 5, num: "5",
  title: ["Две разные Америки: Северная и Южная", "Ikki xil Amerika: Shimoliy va Janubiy"],
  sub: ["Индустриальный гигант и зависимые республики", "Sanoat giganti va qaram respublikalar"],
  slides: [
    { type: "points", title: ["США — первая экономика мира", "AQSh — dunyoning birinchi iqtisodiyoti"], items: [
      { h: ["Иммиграция", "Immigratsiya"], t: ["1870–1914: 25 млн иммигрантов; Статуя Свободы (1886).", "1870–1914: 25 mln immigrant; Ozodlik haykali (1886)."] },
      { h: ["Магнаты", "Magnatlar"], t: ["Рокфеллер (нефть), Карнеги (сталь), Морган (банки).", "Rokfeller (neft), Karnegi (po'lat), Morgan (banklar)."] },
      { h: ["Прогрессизм", "Progressivizm"], t: ["Т. Рузвельт ограничил монополии (антитрестовские законы).", "T. Ruzvelt monopoliyalarni chekladi (antitrest qonunlari)."] }
    ]},
    { type: "map", title: ["США и Латинская Америка", "AQSh va Lotin Amerikasi"], steps: [
      { view: [-125, -40, -30, 50], year: "1898", text: ["Испано-американская война: США получили Кубу под контроль, Пуэрто-Рико, Филиппины.", "Ispan-amerika urushi: AQSh Kubani nazoratga, Puerto-Riko, Filippinni oldi."], battles: [{ c: "gavana" }] },
      { view: [-125, -40, -30, 50], year: "1914", text: ["Открыт Панамский канал.", "Panama kanali ochildi."], marks: [{ c: "panama", t: ["Панамский канал", "Panama kanali"] }] },
      { view: [-125, -40, -30, 50], year: "1910–1917", text: ["Мексиканская революция: Вилья и Сапата — «Земля и свобода!»", "Meksika inqilobi: Vilya va Sapata — «Yer va erkinlik!»"], marks: [{ c: "meksiko", t: ["Мехико", "Mexiko"] }] }
    ]},
    { type: "points", title: ["Латинская Америка", "Lotin Amerikasi"], items: [
      { h: ["Каудильо", "Kaudilo"], t: ["Военные диктаторы сменяли друг друга.", "Harbiy diktatorlar bir-birini almashtirgan."] },
      { h: ["Монокультура", "Monokultura"], t: ["Кофе (Бразилия), бананы, медь, мясо (Аргентина).", "Qahva (Braziliya), banan, mis, go'sht (Argentina)."] },
      { h: ["Доктрина Монро", "Monro doktrinasi"], t: ["«Америка — для американцев» → «большая дубинка» США.", "«Amerika — amerikaliklar uchun» → AQShning «katta tayog'i»."] }
    ]}
  ],
  recap: [
    { h: ["1898", "1898"], t: ["Испано-американская война.", "Ispan-amerika urushi."] },
    { h: ["1914", "1914"], t: ["Панамский канал.", "Panama kanali."] }
  ],
  qa: [
    { q: ["Почему США стали лидером?", "AQSh nega yetakchiga aylandi?"], a: ["Ресурсы, иммигранты, огромный рынок, свобода предпринимательства.", "Resurslar, immigrantlar, ulkan bozor, tadbirkorlik erkinligi."] },
    { q: ["Что такое монокультура?", "Monokultura nima?"], a: ["Зависимость экономики от одного продукта.", "Iqtisodiyotning bitta mahsulotga bog'liqligi."] }
  ],
  quiz: [
    { q: ["Панамский канал открыт в…", "Panama kanali ochilgan yil…"], o: ["1869", "1898", "1914", "1920"], a: 2 },
    { q: ["«Нефтяной король» США:", "AQShning «neft qiroli»:"], o: [["Рокфеллер", "Rokfeller"], ["Карнеги", "Karnegi"], ["Форд", "Ford"], ["Морган", "Morgan"]], a: 0 }
  ],
  cards: [
    { f: ["Каудильо", "Kaudilo"], b: ["Военный диктатор", "Harbiy diktator"] },
    { f: ["Сапата", "Sapata"], b: ["Вождь мексиканских крестьян", "Meksika dehqonlari rahbari"] }
  ],
  homework: ["Сравнить США и Латинскую Америку в таблице.", "AQSh va Lotin Amerikasini jadvalda taqqoslash."]
},
{
  id: 6, num: "6",
  title: ["Япония, Китай и Индия: азиатский путь реформ", "Yaponiya, Xitoy va Hindiston: Osiyocha islohotlar yo'li"],
  sub: ["Успех Японии, революция в Китае, пробуждение Индии", "Yaponiya muvaffaqiyati, Xitoy inqilobi, Hindistonning uyg'onishi"],
  slides: [
    { type: "timeline", title: ["Китай", "Xitoy"], events: [
      { y: "1894–1895", t: ["Поражение от Японии; Тайвань потерян", "Yaponiyadan mag'lubiyat; Tayvan qo'ldan ketdi"] },
      { y: "1898", t: ["«100 дней реформ» Кан Ювэя — подавлены", "Kan Yuveyning «100 kunlik islohotlari» — bostirildi"] },
      { y: "1900", t: ["Восстание ихэтуаней («боксёров»)", "Ixetuanlar («bokschilar») qo'zg'oloni"] },
      { y: "1911", t: ["Синьхайская революция — конец империи", "Sinxay inqilobi — imperiya tugadi"] },
      { y: "1912", t: ["Китайская Республика; Сунь Ятсен", "Xitoy Respublikasi; Sun Yatsen"] }
    ]},
    { type: "person", name: ["Сунь Ятсен", "Sun Yatsen"], years: "1866–1925", role: ["«Отец» Китайской Республики", "Xitoy Respublikasining «otasi»"], look: { hat: "none", beard: "none", robe: "#2a2a2a", robe2: "#5a5a5a", hair: "#1a1a1a" }, facts: [
      ["Три народных принципа: национализм, народовластие, народное благосостояние.", "Uch xalq tamoyili: millatchilik, xalq hokimiyati, xalq farovonligi."],
      ["Основал партию Гоминьдан.", "Gomindan partiyasini tuzgan."],
      ["Первый президент республики (1912).", "Respublikaning birinchi prezidenti (1912)."]
    ]},
    { type: "points", title: ["Япония и Индия", "Yaponiya va Hindiston"], items: [
      { h: ["Япония", "Yaponiya"], t: ["Победы над Китаем (1895) и Россией (1905); Корея — колония (1910).", "Xitoy (1895) va Rossiya (1905) ustidan g'alaba; Koreya — mustamlaka (1910)."] },
      { h: ["Индия: ИНК", "Hindiston: HMK"], t: ["Индийский национальный конгресс (1885).", "Hindiston milliy kongressi (1885)."] },
      { h: ["Тилак", "Tilak"], t: ["«Свадеши» — бойкот английских товаров после раздела Бенгалии (1905).", "«Svadeshi» — Bengaliya bo'linishidan keyin ingliz mollarini boykot (1905)."] }
    ]}
  ],
  recap: [
    { h: ["1911", "1911"], t: ["Синьхайская революция.", "Sinxay inqilobi."] },
    { h: ["1885", "1885"], t: ["ИНК.", "HMK."] }
  ],
  qa: [
    { q: ["Почему реформы удались в Японии, но не в Китае?", "Islohotlar nega Yaponiyada muvaffaqiyatli, Xitoyda esa yo'q?"], a: ["Япония провела их быстро и сверху; в Китае мешали консерваторы и иностранцы.", "Yaponiya ularni tez va yuqoridan o'tkazdi; Xitoyda konservatorlar va chet elliklar to'sqinlik qildi."] },
    { q: ["Что такое «свадеши»?", "«Svadeshi» nima?"], a: ["Движение за покупку только индийских товаров.", "Faqat hind mollarini sotib olish harakati."] }
  ],
  quiz: [
    { q: ["Синьхайская революция:", "Sinxay inqilobi:"], o: ["1898", "1900", "1911", "1919"], a: 2 },
    { q: ["Партия Сунь Ятсена:", "Sun Yatsen partiyasi:"], o: [["Гоминьдан", "Gomindan"], ["ИНК", "HMK"], ["Сэйюкай", "Seyyukay"], ["Лига", "Liga"]], a: 0 }
  ],
  cards: [
    { f: ["Ихэтуани", "Ixetuanlar"], b: ["Восставшие против иностранцев (1900)", "Chet elliklarga qarshi qo'zg'olonchilar (1900)"] },
    { f: ["ИНК", "HMK"], b: ["Индийский национальный конгресс", "Hindiston milliy kongressi"] }
  ],
  homework: ["Сравнить пути реформ трёх стран.", "Uch mamlakat islohot yo'llarini taqqoslash."]
},
{
  id: 7, num: "7",
  title: ["Борьба традиционализма и реформизма в странах исламской цивилизации", "Islom sivilizatsiyasi mamlakatlarida an'anaviylik va islohotchilik kurashi"],
  sub: ["Младотурки, иранская революция, джадиды", "Yosh turklar, Eron inqilobi, jadidlar"],
  slides: [
    { type: "timeline", title: ["Пробуждение", "Uyg'onish"], events: [
      { y: "1883", t: ["Исмаил Гаспринский начал издавать газету «Таржимон»", "Ismoil Gaspirali «Tarjimon» gazetasini chiqara boshladi"] },
      { y: "1905–1911", t: ["Конституционная революция в Иране — меджлис", "Eronda konstitutsiyaviy inqilob — majlis"] },
      { y: "1908", t: ["Младотурецкая революция: восстановлена конституция", "Yosh turklar inqilobi: konstitutsiya tiklandi"] },
      { y: "1919", t: ["Аманулла-хан: независимость Афганистана", "Omonullaxon: Afg'oniston mustaqilligi"] }
    ]},
    { type: "person", name: ["Исмаил Гаспринский", "Ismoil Gaspirali"], years: "1851–1914", role: ["Крымскотатарский просветитель", "Qrim-tatar ma'rifatparvari"], look: { hat: "fur", beard: "short", robe: "#2a2a3a", robe2: "#5a5a6a", hair: "#3a2a1a", beardColor: "#3a2a1a" }, facts: [
      ["Создатель «усули джадид» — нового звукового метода обучения.", "«Usuli jadid» — yangi tovush usuli asoschisi."],
      ["Девиз газеты: «Единство в языке, мысли и деле».", "Gazeta shiori: «Tilda, fikrda, ishda birlik»."],
      ["Приезжал в Бухару и Самарканд; вдохновил туркестанских джадидов.", "Buxoro va Samarqandga kelgan; turkistonlik jadidlarni ilhomlantirgan."]
    ]},
    { type: "points", title: ["Два лагеря", "Ikki lager"], items: [
      { h: ["Традиционалисты (кадимисты)", "An'anaviylar (qadimchilar)"], t: ["Сохранить старые школы и порядки.", "Eski maktab va tartiblarni saqlash."] },
      { h: ["Реформаторы (джадиды)", "Islohotchilar (jadidlar)"], t: ["Новые школы, газеты, театр, наука — путь к прогрессу.", "Yangi maktablar, gazetalar, teatr, fan — taraqqiyot yo'li."] },
      { h: ["Туркестан", "Turkiston"], t: ["Бехбуди, Мунаввар кары, Авлони, Фитрат.", "Behbudiy, Munavvar qori, Avloniy, Fitrat."] }
    ]}
  ],
  recap: [
    { h: ["1908", "1908"], t: ["Младотурки.", "Yosh turklar."] },
    { h: ["Джадиды", "Jadidlar"], t: ["Новометодные школы.", "Yangi usul maktablari."] }
  ],
  qa: [
    { q: ["Что значит «джадид»?", "«Jadid» nimani anglatadi?"], a: ["«Новый» — сторонник нового метода и обновления общества.", "«Yangi» — yangi usul va jamiyatni yangilash tarafdori."] },
    { q: ["Почему реформаторов преследовали?", "Islohotchilar nega ta'qib qilingan?"], a: ["Консерваторы и власти видели в них угрозу своему положению.", "Konservatorlar va hokimiyat ularni o'z mavqeiga xavf deb bilgan."] }
  ],
  quiz: [
    { q: ["Газета Гаспринского:", "Gaspirali gazetasi:"], o: [["«Таржимон»", "«Tarjimon»"], ["«Ойна»", "«Oyna»"], ["«Тараққий»", "«Taraqqiy»"], ["«Садои Туркистон»", "«Sadoi Turkiston»"]], a: 0 },
    { q: ["Независимость Афганистана — при…", "Afg'oniston mustaqilligi — kim davrida?"], o: [["Аманулле", "Omonulla"], ["Абдурахмане", "Abdurahmon"], ["Дост Мухаммаде", "Do'st Muhammad"], ["Захир-шахе", "Zohirshoh"]], a: 0 }
  ],
  cards: [
    { f: ["Усули джадид", "Usuli jadid"], b: ["Звуковой метод обучения", "Tovush usulida o'qitish"] },
    { f: ["Меджлис", "Majlis"], b: ["Парламент Ирана с 1906 г.", "1906-yildan Eron parlamenti"] }
  ],
  homework: ["Сообщение об одном туркестанском джадиде.", "Turkistonlik jadidlardan biri haqida axborot."]
},
{
  id: 8, num: "8",
  title: ["Проблемы колонизации и развития в странах Африки", "Afrika mamlakatlarida mustamlakachilik va taraqqiyot muammolari"],
  sub: ["Раздел Африки и битва при Адуа", "Afrikaning bo'linishi va Adua jangi"],
  slides: [
    { type: "map", title: ["«Схватка за Африку»", "«Afrika uchun olishuv»"], steps: [
      { view: [-25, -40, 55, 38], year: "1884–1885", text: ["Берлинская конференция: 14 держав поделили Африку «по линейке».", "Berlin konferensiyasi: 14 davlat Afrikani «chizg'ich bilan» bo'ldi."], marks: [{ c: "berlin", t: ["Берлин", "Berlin"] }] },
      { view: [-25, -40, 55, 38], year: "1914", text: ["90% Африки — колонии. Свободны лишь Эфиопия и Либерия.", "Afrikaning 90% — mustamlaka. Faqat Efiopiya va Liberiya erkin."], marks: [{ c: "kinshasa", t: ["Бельгийское Конго", "Belgiya Kongosi"] }, { c: "jazoir", t: ["Франция", "Fransiya"] }, { c: "qohira", t: ["Британия", "Britaniya"] }, { c: "addisabeba", t: ["Эфиопия свободна", "Efiopiya erkin"] }] }
    ]},
    { type: "battle", title: ["Битва при Адуа", "Adua jangi"], year: ["1 марта 1896", "1896-yil 1-mart"], place: ["Северная Эфиопия", "Shimoliy Efiopiya"], terrain: "desert",
      a: { n: ["Менелик II", "Menelik II"], c: "gold", k: "inf" }, b: { n: ["Итальянцы", "Italyanlar"], c: "red", k: "inf" },
      phases: [
        { t: ["Итальянские колонны ночью заблудились в горах и разошлись.", "Italyan kolonnalari tunda tog'larda adashib, tarqalib ketdi."], a: [[40, 20], [35, 45], [40, 70], [35, 90]], b: [[140, 15], [155, 45], [140, 80]] },
        { t: ["100 тыс. эфиопов окружили каждую колонну по отдельности.", "100 ming efiopiyalik har bir kolonnani alohida qurshadi."], a: [[100, 15], [110, 40], [100, 70], [120, 90]], b: [[130, 15], [140, 45], [130, 80]], fx: "clash" },
        { t: ["Италия разгромлена — Эфиопия сохранила независимость.", "Italiya tor-mor etildi — Efiopiya mustaqilligini saqladi."], a: [[120, 20], [125, 45], [120, 70], [130, 90]], b: [[175, 20], null, null], fx: "fleeB" }
      ]
    },
    { type: "points", title: ["Цена колониализма", "Mustamlakachilik bahosi"], items: [
      { h: ["Конго", "Kongo"], t: ["Каучук короля Леопольда II — погибли миллионы.", "Qirol Leopold II kauchugi — millionlab odam halok bo'ldi."] },
      { h: ["Границы", "Chegaralar"], t: ["Прямые линии разрезали народы — источник будущих конфликтов.", "To'g'ri chiziqlar xalqlarni bo'lib tashladi — kelajak nizolari manbai."] },
      { h: ["Новое", "Yangilik"], t: ["Железные дороги, шахты, миссионерские школы.", "Temir yo'llar, konlar, missionerlik maktablari."] }
    ]}
  ],
  recap: [
    { h: ["1884–1885", "1884–1885"], t: ["Берлинская конференция.", "Berlin konferensiyasi."] },
    { h: ["1896", "1896"], t: ["Адуа.", "Adua."] }
  ],
  qa: [
    { q: ["Почему у Африки прямые границы?", "Afrikada chegaralar nega to'g'ri?"], a: ["Их чертили европейцы по карте, не учитывая народы.", "Ularni yevropaliklar xaritada, xalqlarni hisobga olmay chizgan."] },
    { q: ["Почему Эфиопия победила Италию?", "Efiopiya Italiyani nega yengdi?"], a: ["Единство страны, современные ружья, знание гор и численность.", "Mamlakat birligi, zamonaviy miltiqlar, tog'larni bilish va son ustunligi."] }
  ],
  quiz: [
    { q: ["Берлинская конференция о разделе Африки:", "Afrikani bo'lish haqidagi Berlin konferensiyasi:"], o: ["1830", "1884–1885", "1896", "1914"], a: 1 },
    { q: ["Победитель при Адуа:", "Adua jangi g'olibi:"], o: [["Менелик II", "Menelik II"], ["Леопольд II", "Leopold II"], ["Сесил Родс", "Sesil Rods"], ["Абд аль-Кадир", "Abdulqodir"]], a: 0 }
  ],
  cards: [
    { f: ["Протекторат", "Protektorat"], b: ["Страна под «защитой» державы", "Davlat «himoyasi»dagi mamlakat"] },
    { f: ["Менелик II", "Menelik II"], b: ["Император Эфиопии", "Efiopiya imperatori"] }
  ],
  homework: ["Найти страны Африки с «прямыми» границами.", "«To'g'ri» chegarali Afrika davlatlarini topish."]
},
{
  id: 9, num: "9",
  title: ["Предпосылки и последствия Первой мировой войны", "Birinchi jahon urushining sabablari va oqibatlari"],
  sub: ["1914–1918", "1914–1918"],
  slides: [
    { type: "timeline", title: ["Ход войны", "Urush borishi"], events: [
      { y: "28.06.1914", t: ["Убийство эрцгерцога Франца Фердинанда в Сараеве", "Sarayevoda ertsgersog Frans Ferdinandning o'ldirilishi"] },
      { y: "1.08.1914", t: ["Германия объявила войну России", "Germaniya Rossiyaga urush e'lon qildi"] },
      { y: "1916", t: ["«Верденская мясорубка» и Сомма — танки, газы", "«Verden go'shtqiymalagichi» va Somma — tanklar, gazlar"] },
      { y: "1917", t: ["Вступление США; революция в России", "AQSh urushga kirdi; Rossiyada inqilob"] },
      { y: "11.11.1918", t: ["Компьенское перемирие — конец войны", "Kompyen sulhi — urush tugadi"] },
      { y: "28.06.1919", t: ["Версальский мирный договор", "Versal tinchlik shartnomasi"] }
    ]},
    { type: "map", title: ["Фронты Европы", "Yevropa frontlari"], steps: [
      { view: [-6, 38, 45, 60], year: "1914", text: ["Сараево — искра. Германия идёт через Бельгию на Париж; битва на Марне остановила её.", "Sarayevo — uchqun. Germaniya Belgiya orqali Parijga yuradi; Marna jangi uni to'xtatdi."], battles: [{ c: "sarayevo" }, { c: "marna" }], routes: [["berlin", "bryussel", "marna"]] },
      { view: [-6, 38, 45, 60], year: "1916", text: ["Верден: 10 месяцев, около 700 тыс. убитых и раненых.", "Verden: 10 oy, 700 mingga yaqin o'lgan va yarador."], battles: [{ c: "verden" }] },
      { view: [-6, 38, 45, 60], year: "1919", text: ["Распались четыре империи: Германская, Австро-Венгерская, Российская, Османская.", "To'rt imperiya parchalandi: Germaniya, Avstriya-Vengriya, Rossiya, Usmonli."], marks: [{ c: "versal", t: ["Версальский мир", "Versal sulhi"] }, { c: "vena", t: ["Австро-Венгрия распалась", "Avstriya-Vengriya parchalandi"] }] }
    ]},
    { type: "battle", title: ["Битва на Марне", "Marna jangi"], year: ["5–12 сентября 1914", "1914-yil 5–12-sentabr"], place: ["Восточнее Парижа", "Parijdan sharqda"], terrain: "river",
      a: { n: ["Франция и Британия", "Fransiya va Britaniya"], c: "gold", k: "inf" }, b: { n: ["Германия", "Germaniya"], c: "red", k: "inf" },
      phases: [
        { t: ["Немцы в 40 км от Парижа.", "Nemislar Parijdan 40 km uzoqlikda."], a: [[30, 25], [35, 50], [30, 75]], b: [[90, 20], [85, 45], [90, 70]] },
        { t: ["Резервы привезли на парижских такси — 600 машин!", "Zaxiralar Parij taksilarida olib kelindi — 600 ta mashina!"], a: [[50, 25], [55, 50], [50, 75], [45, 90]], b: [[80, 20], [75, 45], [80, 70]], fx: "clash" },
        { t: ["Немцы отступили — план молниеносной войны провалился. Началась позиционная война в окопах.", "Nemislar chekindi — yashin urushi rejasi barbod bo'ldi. Okoplarda pozitsion urush boshlandi."], a: [[80, 25], [85, 50], [80, 75], [75, 90]], b: [[140, 20], [145, 45], [140, 70]], fx: "fleeB" }
      ]
    }
  ],
  recap: [
    { h: ["1914–1918", "1914–1918"], t: ["Первая мировая.", "Birinchi jahon urushi."] },
    { h: ["1919", "1919"], t: ["Версальский мир.", "Versal sulhi."] }
  ],
  qa: [
    { q: ["Каковы глубинные причины войны?", "Urushning chuqur sabablari qanday?"], a: ["Борьба за колонии и рынки, гонка вооружений, военные блоки, национализм.", "Mustamlaka va bozorlar uchun kurash, qurollanish poygasi, harbiy bloklar, millatchilik."] },
    { q: ["Почему Версальский мир называли «миром, несущим войну»?", "Versal sulhini nega «urush olib keluvchi tinchlik» deyishgan?"], a: ["Унижение Германии породило реванш и привело ко Второй мировой.", "Germaniyaning kamsitilishi revanshni tug'dirib, Ikkinchi jahon urushiga olib keldi."] }
  ],
  quiz: [
    { q: ["Повод к войне — убийство в…", "Urushga bahona — qotillik qayerda?"], o: [["Сараеве", "Sarayevo"], ["Вене", "Vena"], ["Берлине", "Berlin"], ["Белграде", "Belgrad"]], a: 0 },
    { q: ["Конец Первой мировой:", "Birinchi jahon urushi tugashi:"], o: [["11 ноября 1918", "1918-yil 11-noyabr"], ["9 мая 1945", "1945-yil 9-may"], ["28 июня 1914", "1914-yil 28-iyun"], ["1917", "1917"]], a: 0 },
    { q: ["Сколько империй распалось?", "Nechta imperiya parchalandi?"], o: ["2", "3", "4", "5"], a: 2 }
  ],
  cards: [
    { f: ["Лига Наций", "Millatlar Ligasi"], b: ["Международная организация (1920)", "Xalqaro tashkilot (1920)"] },
    { f: ["Позиционная война", "Pozitsion urush"], b: ["Война в окопах", "Okoplardagi urush"] }
  ],
  order: [["Сараево", "Sarayevo"], ["Марна", "Marna"], ["Верден", "Verden"], ["США вступили", "AQSh kirdi"], ["Перемирие", "Sulh"], ["Версаль", "Versal"]],
  orderTitle: ["Ход Первой мировой", "Birinchi jahon urushi borishi"],
  homework: ["Как война изменила карту Европы?", "Urush Yevropa xaritasini qanday o'zgartirdi?"]
},
{
  id: 10, num: "10",
  title: ["Новые проблемы развития в либерально-демократических странах", "Liberal-demokratik mamlakatlarda taraqqiyotning yangi muammolari"],
  sub: ["Великая депрессия и «Новый курс»", "Buyuk depressiya va «Yangi yo'l»"],
  slides: [
    { type: "timeline", title: ["От процветания к кризису", "Farovonlikdan inqirozga"], events: [
      { y: ["1920-е", "1920-yillar"], t: ["«Ревущие двадцатые»: автомобили, радио, джаз", "«Shovqinli yigirmanchi yillar»: avtomobil, radio, jaz"] },
      { y: "24.10.1929", t: ["«Чёрный четверг» — крах биржи Нью-Йорка", "«Qora payshanba» — Nyu-York birjasining qulashi"] },
      { y: "1932", t: ["В США — 13–15 млн безработных", "AQShda — 13–15 mln ishsiz"] },
      { y: "1933", t: ["Франклин Рузвельт: «Новый курс»", "Franklin Ruzvelt: «Yangi yo'l»"] }
    ]},
    { type: "person", name: ["Франклин Д. Рузвельт", "Franklin D. Ruzvelt"], years: "1882–1945", role: ["32-й президент США (1933–1945)", "AQShning 32-prezidenti (1933–1945)"], look: { hat: "none", beard: "none", robe: "#2a2a3a", robe2: "#5a5a6a", hair: "#9a9a9a" }, facts: [
      ["Единственный президент, избранный 4 раза.", "4 marta saylangan yagona prezident."],
      ["«Новый курс»: общественные работы, пособия, пенсии, регулирование банков.", "«Yangi yo'l»: jamoat ishlari, nafaqalar, pensiyalar, banklarni tartibga solish."],
      ["Был прикован к коляске после полиомиелита.", "Poliomiyelitdan keyin aravachaga mahkum bo'lgan."]
    ]},
    { type: "points", title: ["Европа", "Yevropa"], items: [
      { h: ["Британия", "Britaniya"], t: ["Коалиционное правительство, экономия, протекционизм.", "Koalitsion hukumat, tejash, proteksionizm."] },
      { h: ["Франция", "Fransiya"], t: ["«Народный фронт» (1936): 40-часовая неделя, оплачиваемый отпуск.", "«Xalq fronti» (1936): 40 soatlik hafta, haq to'lanadigan ta'til."] },
      { h: ["Кейнс", "Keyns"], t: ["Государство должно вмешиваться в экономику.", "Davlat iqtisodiyotga aralashishi kerak."] }
    ]}
  ],
  recap: [
    { h: ["1929", "1929"], t: ["Великая депрессия.", "Buyuk depressiya."] },
    { h: ["1933", "1933"], t: ["«Новый курс».", "«Yangi yo'l»."] }
  ],
  qa: [
    { q: ["Почему кризис 1929 г. стал мировым?", "1929-yil inqirozi nega jahon inqiroziga aylandi?"], a: ["США были главным кредитором и рынком мира.", "AQSh dunyoning asosiy kreditori va bozori edi."] },
    { q: ["Как демократии отличались в борьбе с кризисом от диктатур?", "Demokratiyalar inqirozga qarshi kurashda diktaturalardan nimasi bilan farq qildi?"], a: ["Реформы при сохранении свобод и выборов.", "Erkinlik va saylovlar saqlangan holda islohotlar."] }
  ],
  quiz: [
    { q: ["«Чёрный четверг»:", "«Qora payshanba»:"], o: [["24.10.1929", "24.10.1929"], ["11.11.1918", "11.11.1918"], ["7.12.1941", "7.12.1941"], ["1.09.1939", "1.09.1939"]], a: 0 },
    { q: ["Автор «Нового курса»:", "«Yangi yo'l» muallifi:"], o: [["Гувер", "Guver"], ["Ф. Рузвельт", "F. Ruzvelt"], ["Т. Рузвельт", "T. Ruzvelt"], ["Трумэн", "Trumen"]], a: 1 }
  ],
  cards: [
    { f: ["Депрессия", "Depressiya"], b: ["Глубокий экономический спад", "Chuqur iqtisodiy tanazzul"] },
    { f: ["Кейнсианство", "Keynschilik"], b: ["Теория госрегулирования", "Davlat tartibga solishi nazariyasi"] }
  ],
  homework: ["Меры «Нового курса» в таблице.", "«Yangi yo'l» choralari jadvali."]
}
);
