COURSES["7-uzb"].topics.push(
{
  id: 14, num: "24–25",
  title: ["Саманиды", "Somoniylar"],
  sub: ["Исмаил Самани и Бухара — столица", "Ismoil Somoniy va poytaxt Buxoro"],
  slides: [
    { type: "timeline", title: ["Путь Саманидов к власти", "Somoniylarning hokimiyatga yo'li"], events: [
      { y: ["Нух", "Nuh"], t: ["Первый правитель; чеканил медные монеты", "Birinchi hukmdor; mis tangalar zarb qilgan"] },
      { y: "865", t: ["Умер Ахмад; его сын Наср делает Самарканд столицей и чеканит серебряные дирхемы", "Ahmad vafot etdi; o'g'li Nasr Samarqandni poytaxt qilib, kumush dirham zarb qiladi"] },
      { y: "888", t: ["Исмаил побеждает брата Насра и становится правителем", "Ismoil akasi Nasrni yengib, hukmdor bo'ladi"] },
      { y: "900", t: ["Победа над Амром ибн Лейсом — Хорасан у Саманидов, столица — Бухара", "Amr ibn Lays ustidan g'alaba — Xuroson Somoniylarda, poytaxt — Buxoro"] }
    ]},
    { type: "person", name: ["Исмаил Самани", "Ismoil Somoniy"], years: "892–907", role: ["Объединитель Мавераннахра и Хорасана", "Movarounnahr va Xurosonni birlashtirgan hukmdor"], look: { hat: "turban", hatColor: "#f1ead8", beard: "long", robe: "#1d4d7a", robe2: "#c9a227" }, facts: [
      ["В 888 году победил брата Насра в борьбе за престол.", "888-yilda taxt uchun kurashda akasi Nasrni yengdi."],
      ["Халиф Мутазид назначил Амра ибн Лейса правителем Хорасана — это привело к войне.", "Xalifa Mu'tazid Amr ibn Laysni Xuroson hokimi qildi — bu urushga olib keldi."],
      ["Объединил Мавераннахр и Хорасан, столица — Бухара.", "Movarounnahr va Xurosonni birlashtirdi, poytaxt — Buxoro."],
      ["Создал сильное войско из дворцовых гвардейцев (сарбазов).", "Saroy gvardiyasidan (sarbozlardan) kuchli qo'shin tuzdi."]
    ]},
    { type: "battle", title: ["Битва у Балха", "Balx yonidagi jang"], year: "900", place: ["Балх", "Balx"], terrain: "steppe",
      a: { n: ["Исмаил Самани", "Ismoil Somoniy"], c: "turq" }, b: { n: ["Амр ибн Лейс", "Amr ibn Lays"], c: "red" },
      phases: [
        { t: ["Амр ибн Лейс с большим войском переходит в наступление на Мавераннахр.", "Amr ibn Lays katta qo'shin bilan Movarounnahrga yuradi."], a: [[25, 30], [25, 50], [15, 40]], b: [[130, 22], [130, 40], [130, 58], [140, 72]] },
        { t: ["Исмаил переправляется через Амударью и встречает врага у Балха.", "Ismoil Amudaryodan o'tib, dushmanni Balx yonida kutib oladi."], a: [[60, 30], [60, 50], [48, 40]], b: [[105, 22], [105, 40], [105, 58], [112, 72]], fx: "arrowsA" },
        { t: ["Решительная атака сарбазов Исмаила.", "Ismoil sarbozlarining qat'iy hujumi."], a: [[88, 32], [88, 50], [80, 40]], b: [[98, 26], [98, 42], [98, 58], [104, 70]], fx: "clash" },
        { t: ["Войско Амра разбито, сам он взят в плен. Хорасан перешёл к Саманидам.", "Amr qo'shini yengildi, o'zi asir olindi. Xuroson Somoniylarga o'tdi."], a: [[110, 32], [110, 50], [100, 40]], b: [[150, 15], null, [150, 75], null], fx: "fleeB" }
      ]
    },
    { type: "points", title: ["Управление и вера", "Boshqaruv va e'tiqod"], items: [
      { h: ["Даргах и диваны", "Dargoh va devonlar"], t: ["Двор правителя и ведомства. Наср II построил в Бухаре дворец диванов.", "Hukmdor saroyi va mahkamalar. Nasr II Buxoroda devonlar saroyini qurdirgan."] },
      { h: ["Чиновники", "Amaldorlar"], t: ["Знали арабский и персидский, Коран и другие науки.", "Arab va fors tillarini, Qur'on va boshqa ilmlarni bilgan."] },
      { h: ["Бухара — центр ислама", "Buxoro — islom markazi"], t: ["Мечети, ханака и Фаржак — первое медресе мусульманского Востока.", "Masjidlar, xonaqohlar va Farjak — musulmon Sharqidagi birinchi madrasa."] },
      { h: ["Хаджибы", "Hojiblar"], t: ["Гвардейцы-сарбазы получали звание хаджиба; их начальник — «хаджиб аль-худжаб».", "Sarboz-gvardiyachilar hojib unvonini olgan; boshlig'i — «hojib ul-hujjob»."] }
    ]},
    { type: "pyramid", title: ["Земли при Саманидах", "Somoniylar davrida yerlar"], items: [
      { h: ["Мульки султани", "Mulki sultoniy"], t: ["Государственные земли", "Davlat yerlari"] },
      { h: ["Мульк", "Mulk yerlar"], t: ["Земли династии, дехкан, знати и крестьян", "Sulola, dehqonlar, zodagonlar va qishloq aholisi yerlari"] },
      { h: ["Вакф", "Vaqf"], t: ["Земли мечетей и медресе", "Masjid va madrasalar yerlari"] },
      { h: ["Мульки хос", "Mulki xos"], t: ["Земли высшего духовенства и сайидов", "Oliy ruhoniylar va sayyidlar yerlari"] },
      { h: ["Общинные", "Jamoa yerlari"], t: ["Земли сельских общин", "Qishloq jamoalari yerlari"] }
    ]}
  ],
  recap: [
    { h: "888", t: ["Исмаил победил брата Насра и стал правителем.", "Ismoil akasi Nasrni yengib, hukmdor bo'ldi."] },
    { h: ["Бухара", "Buxoro"], t: ["Столица Саманидов, центр ислама; медресе Фаржак.", "Somoniylar poytaxti, islom markazi; Farjak madrasasi."] },
    { h: ["Даргах и диваны", "Dargoh va devonlar"], t: ["Двор и ведомства государства.", "Davlat saroyi va mahkamalari."] },
    { h: ["Вакф", "Vaqf"], t: ["Земли, отданные мечетям и медресе.", "Masjid va madrasalarga berilgan yerlar."] }
  ],
  qa: [
    { q: ["Кто был первым правителем Саманидов?", "Somoniylarning birinchi hukmdori kim?"], a: ["Нух.", "Nuh."] },
    { q: ["Какой город Наср сделал столицей?", "Nasr qaysi shaharni poytaxt qilgan?"], a: ["Самарканд.", "Samarqandni."] },
    { q: ["Когда Исмаил победил Насра?", "Ismoil Nasrni qachon yenggan?"], a: ["В 888 году.", "888-yilda."] },
    { q: ["Какой халиф столкнул Амра ибн Лейса с Исмаилом?", "Qaysi xalifa Amr ibn Lays va Ismoilni to'qnashtirgan?"], a: ["Мутазид.", "Mu'tazid."] },
    { q: ["Из чего состоял государственный аппарат Саманидов?", "Somoniylar davlat apparati nimadan iborat edi?"], a: ["Из даргаха и диванов.", "Dargoh va devonlardan."] },
    { q: ["Как называлось первое медресе в Бухаре?", "Buxorodagi birinchi madrasa qanday nomlangan?"], a: ["Фаржак.", "Farjak."] },
    { q: ["Что такое вакфные земли?", "Vaqf yerlari nima?"], a: ["Земли, отданные мечетям и медресе.", "Masjid va madrasalarga berilgan yerlar."] }
  ],
  quiz: [
    { q: ["Кто чеканил медные монеты первым из Саманидов?", "Somoniylardan birinchi bo'lib kim mis tanga zarb qilgan?"], o: [["Нух", "Nuh"], ["Ахмад", "Ahmad"], ["Наср", "Nasr"], ["Исмаил", "Ismoil"]], a: 0 },
    { q: ["Кто начал чеканить серебряные дирхемы?", "Kim kumush dirham zarb qila boshlagan?"], o: [["Нух", "Nuh"], ["Наср", "Nasr"], ["Яхья", "Yahyo"], ["Ильяс", "Ilyos"]], a: 1 },
    { q: ["Столица государства Исмаила Самани?", "Ismoil Somoniy davlati poytaxti?"], o: [["Самарканд", "Samarqand"], ["Бухара", "Buxoro"], ["Мерв", "Marv"], ["Балх", "Balx"]], a: 1 },
    { q: ["Кто построил дворец диванов?", "Devonlar saroyini kim qurdirgan?"], o: [["Исмаил", "Ismoil"], ["Наср II", "Nasr II"], ["Нух", "Nuh"], ["Ахмад", "Ahmad"]], a: 1 },
    { q: ["Как назывались дворцовые солдаты?", "Saroy askarlari qanday atalgan?"], o: [["Сарбазы", "Sarbozlar"], ["Чокары", "Chokarlar"], ["Шады", "Shadlar"], ["Будуны", "Budunlar"]], a: 0 },
    { q: ["Земли высшего духовенства и сайидов?", "Oliy ruhoniylar va sayyidlar yerlari?"], o: [["Вакф", "Vaqf"], ["Мульки хос", "Mulki xos"], ["Мульки султани", "Mulki sultoniy"], ["Общинные", "Jamoa yerlari"]], a: 1 }
  ],
  cards: [
    { f: ["Исмаил Самани", "Ismoil Somoniy"], b: ["Объединил Мавераннахр и Хорасан; столица — Бухара", "Movarounnahr va Xurosonni birlashtirgan; poytaxt — Buxoro"] },
    { f: ["Фаржак", "Farjak"], b: ["Первое медресе мусульманского Востока (Бухара)", "Musulmon Sharqidagi birinchi madrasa (Buxoro)"] },
    { f: ["Даргах", "Dargoh"], b: ["Двор правителя", "Hukmdor saroyi"] },
    { f: ["Диван", "Devon"], b: ["Государственное ведомство", "Davlat mahkamasi"] },
    { f: ["Хаджиб", "Hojib"], b: ["Звание дворцового гвардейца", "Saroy gvardiyachisi unvoni"] },
    { f: ["Вакф", "Vaqf"], b: ["Земли мечетей и медресе", "Masjid va madrasa yerlari"] }
  ],
  homework: ["Подготовить рассказ «Исмаил Самани — объединитель». Выучить пять видов земель.", "«Ismoil Somoniy — birlashtiruvchi» hikoyasini tayyorlang. Besh xil yer turini yodlang."]
},
{
  id: 15, num: "26–27",
  title: ["Социально-экономическая жизнь в эпоху Саманидов", "Somoniylar davrida ijtimoiy-iqtisodiy hayot"],
  sub: ["Ремёсла, торговля, деньги", "Hunarmandchilik, savdo, pul"],
  slides: [
    { type: "map", title: ["Чем славились города", "Shaharlar nimasi bilan mashhur"], view: [57, 36, 75, 44], steps: [
      { year: ["Самарканд", "Samarqand"], text: ["Высококачественная бумага и ткань «вадари».", "Yuqori sifatli qog'oz va «vadoriy» mato."], marks: [{ c: "samarqand", t: ["Бумага", "Qog'oz"] }] },
      { year: ["Бухара", "Buxoro"], text: ["Знаменитая ткань «занданачи».", "Mashhur «zandanachi» matosi."], marks: [{ c: "buxoro", t: ["Занданачи", "Zandanachi"] }] },
      { year: ["Шаш и Илак", "Shosh va Iloq"], text: ["Шаш — изделия из кожи и обувь; Илак — серебряные и свинцовые рудники и монетные дворы.", "Shosh — charm buyumlar va poyabzal; Iloq — kumush va qo'rg'oshin konlari, zarbxonalar."], marks: [{ c: "toshkent", t: ["Кожа, обувь", "Charm, poyabzal"] }] },
      { year: ["Хорезм", "Xorazm"], text: ["Судостроение на Амударье.", "Amudaryoda kemasozlik."], marks: [{ c: "urganch", t: ["Корабли", "Kemalar"] }] }
    ]},
    { type: "points", title: ["Деньги и чеки", "Pul va cheklar"], items: [
      { h: ["Фельс", "Fals"], t: ["Мелкая медная монета для внутренней торговли.", "Ichki savdo uchun mayda mis tanga."] },
      { h: ["Дирхем", "Dirham"], t: ["Серебряная монета для внешней торговли: «исмаили» (большой) и «мухаммади» (малый).", "Tashqi savdo uchun kumush tanga: «ismoiliy» (katta) va «muhammadiy» (kichik)."] },
      { h: ["Чек", "Chek"], t: ["Слово означает «доверие». Сарраф-лик — обмен денег на чек: купцу не нужно возить мешки монет.", "So'z «ishonch» degani. Sarroflik — pulni chekka almashtirish: savdogarga qop-qop tanga tashish shart emas."] },
      { h: ["Чай", "Choy"], t: ["Стал главным товаром импорта; сорта — «ча» и «мин».", "Asosiy import tovariga aylandi; navlari — «cha» va «min»."] }
    ]},
    { type: "points", title: ["Духовные наставники", "Ma'naviy ustozlar"], items: [
      { h: ["Устоды", "Ustozlar"], t: ["Учёные и богословы, руководившие духовной жизнью страны.", "Mamlakat ma'naviy hayotini boshqargan olimlar va ulamolar."] },
      { h: ["Шейх уль-ислам", "Shayx ul-islom"], t: ["Позже так стали называть главного наставника.", "Keyinchalik bosh ustozni shunday atay boshlashgan."] }
    ]}
  ],
  recap: [
    { h: ["Ремёсла", "Hunarlar"], t: ["Самарканд — бумага, Шаш — кожа, Илак — рудники, Хорезм — корабли.", "Samarqand — qog'oz, Shosh — charm, Iloq — konlar, Xorazm — kemalar."] },
    { h: ["Ткани", "Matolar"], t: ["Занданачи (Бухара), вадари (Самарканд).", "Zandanachi (Buxoro), vadoriy (Samarqand)."] },
    { h: ["Монеты", "Tangalar"], t: ["Фельс — медь, дирхем — серебро.", "Fals — mis, dirham — kumush."] },
    { h: ["Чек", "Chek"], t: ["«Доверие» — бумага вместо монет.", "«Ishonch» — tangalar o'rniga qog'oz."] }
  ],
  qa: [
    { q: ["Чем славился Самарканд?", "Samarqand nimasi bilan mashhur edi?"], a: ["Высококачественной бумагой.", "Yuqori sifatli qog'ozi bilan."] },
    { q: ["Чем славился Шаш?", "Shosh nimasi bilan mashhur edi?"], a: ["Изделиями из кожи и обувью.", "Charm buyumlari va poyabzali bilan."] },
    { q: ["Чем славился Хорезм?", "Xorazm nimasi bilan mashhur edi?"], a: ["Судостроением.", "Kemasozlik bilan."] },
    { q: ["Как называлась знаменитая бухарская ткань?", "Mashhur Buxoro matosi qanday atalgan?"], a: ["Занданачи.", "Zandanachi."] },
    { q: ["Что такое фельс и дирхем?", "Fals va dirham nima?"], a: ["Фельс — медная монета, дирхем — серебряная.", "Fals — mis tanga, dirham — kumush tanga."] },
    { q: ["Что означает слово «чек»?", "«Chek» so'zi nimani anglatadi?"], a: ["«Доверие».", "«Ishonch»."] },
    { q: ["Кто такие устоды?", "Ustozlar kimlar?"], a: ["Учёные и богословы — наставники духовной жизни; позже — шейх уль-ислам.", "Ma'naviy hayotga rahbarlik qilgan olim va ulamolar; keyin — shayx ul-islom."] }
  ],
  quiz: [
    { q: ["Чем славился Илак?", "Iloq nimasi bilan mashhur?"], o: [["Бумагой", "Qog'oz"], ["Рудниками и монетными дворами", "Konlar va zarbxonalar"], ["Кораблями", "Kemalar"], ["Обувью", "Poyabzal"]], a: 1 },
    { q: ["Самаркандская ткань?", "Samarqand matosi?"], o: [["Занданачи", "Zandanachi"], ["Вадари", "Vadoriy"], ["Атлас", "Atlas"], ["Бархат", "Baxmal"]], a: 1 },
    { q: ["Главный импорт VII–VIII вв.?", "VII–VIII asrlardagi asosiy import?"], o: [["Шёлк", "Ipak"], ["Чай", "Choy"], ["Соль", "Tuz"], ["Стекло", "Shisha"]], a: 1 },
    { q: ["Большой дирхем назывался…", "Katta dirham … deb atalgan"], o: [["Мухаммади", "Muhammadiy"], ["Исмаили", "Ismoiliy"], ["Фельс", "Fals"], ["Динар", "Dinor"]], a: 1 },
    { q: ["Сарраф-лик — это…", "Sarroflik — bu…"], o: [["Чеканка монет", "Tanga zarbi"], ["Обмен денег на чек", "Pulni chekka almashtirish"], ["Сбор налогов", "Soliq yig'ish"], ["Торговля чаем", "Choy savdosi"]], a: 1 },
    { q: ["Как позже стали называть устодов?", "Keyinchalik ustozlarni qanday atashgan?"], o: [["Визирь", "Vazir"], ["Хаджиб", "Hojib"], ["Шейх уль-ислам", "Shayx ul-islom"], ["Дехкан", "Dehqon"]], a: 2 }
  ],
  cards: [
    { f: ["Занданачи", "Zandanachi"], b: ["Знаменитая бухарская ткань", "Mashhur Buxoro matosi"] },
    { f: ["Вадари", "Vadoriy"], b: ["Самаркандская ткань", "Samarqand matosi"] },
    { f: ["Фельс", "Fals"], b: ["Медная монета для внутренней торговли", "Ichki savdo uchun mis tanga"] },
    { f: ["Дирхем", "Dirham"], b: ["Серебряная монета для внешней торговли", "Tashqi savdo uchun kumush tanga"] },
    { f: ["Чек", "Chek"], b: ["«Доверие» — бумага вместо денег", "«Ishonch» — pul o'rniga qog'oz"] },
    { f: ["Устод", "Ustoz"], b: ["Наставник духовной жизни", "Ma'naviy hayot rahbari"] }
  ],
  match: [[["Самарканд", "Samarqand"], ["Бумага", "Qog'oz"]], [["Шаш", "Shosh"], ["Кожа и обувь", "Charm va poyabzal"]], [["Илак", "Iloq"], ["Рудники, монеты", "Konlar, tangalar"]], [["Хорезм", "Xorazm"], ["Корабли", "Kemalar"]], [["Бухара", "Buxoro"], ["Занданачи", "Zandanachi"]]],
  homework: ["Представить себя купцом X века: какие товары вы купите в Самарканде, Шаше и Бухаре и как расплатитесь?", "O'zingizni X asr savdogari deb tasavvur qiling: Samarqand, Shosh va Buxorodan nima sotib olasiz va qanday to'laysiz?"]
},
{
  id: 16, num: "28–29",
  title: ["Газневиды", "G'aznaviylar"],
  sub: ["Султан Махмуд и его держава", "Sulton Mahmud va uning saltanati"],
  slides: [
    { type: "map", title: ["Держава Газневидов", "G'aznaviylar saltanati"], view: [50, 24, 84, 45], steps: [
      { year: "962", text: ["Алп-тегин стал самостоятельно править Газной и Кабулом (962–963). Газна — город на юго-востоке Афганистана.", "Alp tegin G'azna va Kobulni mustaqil boshqara boshladi (962–963). G'azna — Afg'oniston janubi-sharqidagi shahar."], marks: [{ c: "gazna", t: ["Газна", "G'azna"] }, { c: "kobul", t: "" }] },
      { year: "977–997", text: ["Себук-тегин; Саманиды признали его власть. Титул — «Насир ад-дин ва-д-давла» (защитник веры и государства).", "Sabuktegin; Somoniylar uning hokimiyatini tan oldi. Unvoni — «Nosir ad-din va-d-davla» (din va davlat himoyachisi)."], marks: [{ c: "gazna", t: ["Себук-тегин", "Sabuktegin"] }] },
      { year: "1006–1008", text: ["Караханиды дважды нападали на Хорасан; Махмуд изгнал их.", "Qoraxoniylar Xurosonga ikki marta hujum qildi; Mahmud ularni haydab chiqardi."], color: "gold", routes: [["gazna", "balx", "marv"]], battles: [{ c: "balx", t: "1008" }] },
      { year: "1017", text: ["Махмуд захватил Хорезм и назначил наместником Алтунташа.", "Mahmud Xorazmni egallab, noib qilib Oltintoshni tayinladi."], color: "gold", routes: [["balx", "marv", "urganch"]], marks: [{ c: "urganch", t: ["Алтунташ", "Oltintosh"] }] },
      { year: ["Индия", "Hindiston"], text: ["Махмуд много раз ходил в Индию — держава протянулась от Хорезма до Ганга.", "Mahmud Hindistonga ko'p marta yurish qildi — saltanat Xorazmdan Gangagacha cho'zildi."], color: "gold", routes: [["gazna", "dehli", "kannauj"]] }
    ]},
    { type: "person", name: ["Махмуд Газневи", "Mahmud G'aznaviy"], years: "997–1030", role: ["Самый могущественный правитель Газневидов", "G'aznaviylarning eng qudratli hukmdori"], look: { hat: "crown", beard: "short", robe: "#5a1f6b", robe2: "#c9a227", skin: "mid" }, facts: [
      ["Почётный титул — «Йамин ад-давла ва амин аль-милла» (правая рука государства, хранитель веры).", "Faxriy unvoni — «Yamin ad-davla va amin al-milla» (davlatning o'ng qo'li, din ishonchlisi)."],
      ["В 1008 году с 500 боевыми слонами разгромил Караханидов.", "1008-yilda 500 jangovar fil bilan Qoraxoniylarni tor-mor etdi."],
      ["В 1017 году присоединил Хорезм.", "1017-yilda Xorazmni qo'shib oldi."],
      ["При его дворе работали Беруни и Фирдоуси.", "Saroyida Beruniy va Firdavsiy ijod qilgan."]
    ]},
    { type: "battle", title: ["Слоны Махмуда против Караханидов", "Mahmud fillari Qoraxoniylarga qarshi"], year: "1008", place: ["Хорасан, близ Балха", "Xuroson, Balx yaqini"], terrain: "steppe",
      a: { n: ["Газневиды (500 слонов)", "G'aznaviylar (500 fil)"], c: "gold", k: "inf" }, b: { n: ["Караханиды", "Qoraxoniylar"], c: "turq" },
      phases: [
        { t: ["Караханиды вторглись в Хорасан. Махмуд выводит войско — впереди боевые слоны.", "Qoraxoniylar Xurosonga bostirib kirdi. Mahmud qo'shinni chiqaradi — oldinda jangovar fillar."], a: [[30, 25], [30, 45], [30, 65], [15, 45]], b: [[125, 28], [125, 45], [125, 62]] },
        { t: ["Конница Караханидов атакует, но кони пугаются огромных слонов.", "Qoraxoniy otliqlari hujum qiladi, ammo otlar ulkan fillardan hurkadi."], a: [[55, 25], [55, 45], [55, 65], [40, 45]], b: [[80, 28], [80, 45], [80, 62]], fx: "clash" },
        { t: ["Слоны прорывают строй, следом бьют лучники.", "Fillar safni yorib o'tadi, ortidan kamonchilar uradi."], a: [[85, 25], [85, 45], [85, 65], [70, 45]], b: [[110, 28], [110, 45], [110, 62]], fx: "arrowsA" },
        { t: ["Караханиды бегут за Амударью.", "Qoraxoniylar Amudaryo ortiga qochadi."], a: [[100, 25], [100, 45], [100, 65], [88, 45]], b: [[150, 20], [150, 70], null], fx: "fleeB" }
      ]
    },
    { type: "pyramid", title: ["Управление Газневидов", "G'aznaviylar boshqaruvi"], items: [
      { h: ["Султан", "Sulton"], t: ["Глава державы; за него возносили хутбу в пятничный намаз", "Davlat boshlig'i; juma namozida uning nomiga xutba o'qilgan"] },
      { h: ["Главный хаджиб", "Bosh hojib"], t: ["Второй человек после султана", "Sultondan keyingi ikkinchi shaxs"] },
      { h: ["Даргах и диваны", "Dargoh va devonlar"], t: ["Двор и ведомства", "Saroy va mahkamalar"] },
      { h: ["Салар", "Salor"], t: ["Высший военачальник", "Oliy sarkarda"] },
      { h: ["Сарханг", "Sarhang"], t: ["Средний военный чин", "O'rta harbiy unvon"] }
    ]}
  ],
  recap: [
    { h: "962–1186", t: ["Государство Газневидов; основатель — Алп-тегин.", "G'aznaviylar davlati; asoschisi — Alp tegin."] },
    { h: ["Махмуд", "Mahmud"], t: ["997–1030; 500 слонов в 1008 г.; Хорезм в 1017 г.", "997–1030; 1008-yilda 500 fil; 1017-yilda Xorazm."] },
    { h: ["Хутба", "Xutba"], t: ["Молитва за правителя в пятничный намаз — знак власти.", "Juma namozida hukmdor nomiga duo — hokimiyat belgisi."] },
    { h: ["Главный хаджиб", "Bosh hojib"], t: ["Второй человек после султана.", "Sultondan keyingi ikkinchi shaxs."] }
  ],
  qa: [
    { q: ["Кто основал государство Газневидов?", "G'aznaviylar davlatiga kim asos solgan?"], a: ["Алп-тегин.", "Alp tegin."] },
    { q: ["Годы существования Газневидов?", "G'aznaviylar davlati qaysi yillarda mavjud bo'lgan?"], a: ["962–1186.", "962–1186."] },
    { q: ["Какого правителя Газневидов признали Саманиды?", "Somoniylar G'aznaviylarning qaysi hukmdorini tan olgan?"], a: ["Себук-тегина (977–997).", "Sabuktegin ni (977–997)."] },
    { q: ["Кто был самым сильным правителем Газневидов?", "G'aznaviylarning eng kuchli hukmdori kim?"], a: ["Махмуд Газневи (997–1030).", "Mahmud G'aznaviy (997–1030)."] },
    { q: ["Когда Махмуд захватил Хорезм и кого назначил наместником?", "Mahmud Xorazmni qachon egallagan va kimni noib qilgan?"], a: ["В 1017 году; Алтунташа.", "1017-yilda; Oltintoshni."] },
    { q: ["Что такое хутба?", "Xutba nima?"], a: ["Молитва за правителя во время пятничного намаза.", "Juma namozida hukmdor nomiga o'qiladigan duo."] },
    { q: ["Кто такие салары и сарханги?", "Salor va sarhanglar kimlar?"], a: ["Салар — высший военачальник, сарханг — средний военный чин.", "Salor — oliy sarkarda, sarhang — o'rta harbiy unvon."] }
  ],
  quiz: [
    { q: ["Где находится Газна?", "G'azna qayerda joylashgan?"], o: [["На юго-востоке Афганистана", "Afg'oniston janubi-sharqida"], ["В Хорезме", "Xorazmda"], ["В Индии", "Hindistonda"], ["В Иране", "Eronda"]], a: 0 },
    { q: ["Титул Себук-тегина означал…", "Sabuktegin unvoni … degani"], o: [["Правитель Востока", "Sharq hukmdori"], ["Защитник веры и государства", "Din va davlat himoyachisi"], ["Столп религии", "Din ustuni"], ["Порядок царства", "Mulk tartibi"]], a: 1 },
    { q: ["Сколько слонов было у Махмуда в 1008 году?", "1008-yilda Mahmudning nechta fili bo'lgan?"], o: ["100", "200", "500", "1000"], a: 2 },
    { q: ["Когда Махмуд захватил Хорезм?", "Mahmud Xorazmni qachon egallagan?"], o: ["1006", "1008", "1017", "1030"], a: 2 },
    { q: ["Кто был вторым человеком после султана?", "Sultondan keyingi ikkinchi shaxs kim?"], o: [["Визирь", "Vazir"], ["Главный хаджиб", "Bosh hojib"], ["Салар", "Salor"], ["Сарханг", "Sarhang"]], a: 1 },
    { q: ["Высший военачальник у Газневидов?", "G'aznaviylarda oliy sarkarda?"], o: [["Сарханг", "Sarhang"], ["Салар", "Salor"], ["Шад", "Shad"], ["Тудун", "Tudun"]], a: 1 }
  ],
  cards: [
    { f: ["Алп-тегин", "Alp tegin"], b: ["Основатель Газневидов", "G'aznaviylar asoschisi"] },
    { f: ["Себук-тегин", "Sabuktegin"], b: ["977–997; «защитник веры и государства»", "977–997; «din va davlat himoyachisi»"] },
    { f: ["Махмуд Газневи", "Mahmud G'aznaviy"], b: ["997–1030; сильнейший правитель", "997–1030; eng kuchli hukmdor"] },
    { f: ["Алтунташ", "Oltintosh"], b: ["Наместник Хорезма с 1017 г.", "1017-yildan Xorazm noibi"] },
    { f: ["Хутба", "Xutba"], b: ["Молитва за правителя в пятницу", "Juma kuni hukmdor nomiga duo"] },
    { f: ["Сарханг", "Sarhang"], b: ["Средний военный чин", "O'rta harbiy unvon"] }
  ],
  homework: ["Отметить на карте Газну, Кабул, Балх, Хорезм и походы Махмуда. Подготовить сообщение о султане Махмуде.", "Xaritada G'azna, Kobul, Balx, Xorazm va Mahmud yurishlarini belgilang. Sulton Mahmud haqida axborot tayyorlang."]
},
{
  id: 17, num: "30–31",
  title: ["Караханиды", "Qoraxoniylar"],
  sub: ["Первая тюркская мусульманская династия Мавераннахра", "Movarounnahrdagi ilk turkiy musulmon sulola"],
  slides: [
    { type: "map", title: ["Держава Караханидов", "Qoraxoniylar davlati"], view: [58, 34, 85, 47], steps: [
      { year: ["II пол. X в.", "X asr II yarmi"], text: ["Чигили, ягма, карлуки и огузы создали государство. Правитель — «карахан» (могущественный). Центры — Баласагун и Кашгар.", "Chigil, yag'mo, qarluq va o'g'uzlar davlat tuzdi. Hukmdor — «qoraxon» (qudratli). Markazlari — Bolasog'un va Qoshg'ar."], marks: [{ c: "balasogun", t: ["Центр", "Markaz"] }, { c: "qoshgar", t: ["Центр", "Markaz"] }] },
      { year: ["Тараз", "Taroz"], text: ["Когда Исмаил Самани взял Тараз, тюркские племена отошли в Западный Кашгар.", "Ismoil Somoniy Tarozni olgach, turk qabilalari G'arbiy Qoshg'arga chekindi."], color: "turq", routes: [["buxoro", "toshkent", "talas"], { p: ["talas", "qoshgar"], color: "gold", dashed: true }] },
      { year: "999–1005", text: ["Караханиды заняли Бухару, Самарканд и земли по Амударье — конец Саманидов.", "Qoraxoniylar Buxoro, Samarqand va Amudaryo bo'yidagi yerlarni egalladi — Somoniylar davri tugadi."], color: "gold", routes: [["balasogun", "toshkent", "samarqand", "buxoro"]], battles: [{ c: "buxoro" }] },
      { year: ["III четв. XI в.", "XI asr III choragi"], text: ["Распад: Восточный каганат (Вост. Туркестан, Семиречье) и Западный (Чаганиан, Хутталь, Бухара, Самарканд, Чач, Илак).", "Bo'linish: Sharqiy xoqonlik (Sharqiy Turkiston, Yettisuv) va G'arbiy (Chag'oniyon, Xuttalon, Buxoro, Samarqand, Choch, Iloq)."], marks: [{ c: "qoshgar", t: ["Восточный", "Sharqiy"] }, { c: "samarqand", t: ["Западный", "G'arbiy"] }] }
    ]},
    { type: "points", title: ["Титулы", "Unvonlar"], items: [
      { h: ["Карахан", "Qoraxon"], t: ["Верховный правитель — «могущественный хан».", "Oliy hukmdor — «qudratli xon»."] },
      { h: ["Тамгачхан, арсланхан, баграхан", "Tamg'achxon, arslonxon, bug'roxon"], t: ["Титулы правителей племён и уделов.", "Qabila va mulk hukmdorlarining unvonlari."] }
    ]},
    { type: "person", name: ["Юсуф Хас Хаджиб", "Yusuf Xos Hojib"], years: ["XI в.", "XI asr"], role: ["Поэт и мыслитель из Баласагуна, автор «Кутадгу билиг»", "Bolasog'unlik shoir va mutafakkir, «Qutadg'u bilig» muallifi"], look: { hat: "scholar", beard: "long", robe: "#2b5d3a", old: true }, facts: [
      ["«Кутадгу билиг» — «Знание, дающее счастье».", "«Qutadg'u bilig» — «Saodatga yo'llovchi bilim»."],
      ["Книга-наставление о том, как справедливо управлять государством.", "Davlatni adolat bilan boshqarish haqida pand-nasihat kitobi."],
      ["Написана на тюркском языке.", "Turkiy tilda yozilgan."]
    ]},
    { type: "person", name: ["Махмуд Кашгари", "Mahmud Koshg'ariy"], years: ["XI в.", "XI asr"], role: ["Языковед, автор «Дивану лугат ат-турк»", "Tilshunos, «Devonu lug'otit turk» muallifi"], look: { hat: "turban", beard: "long", robe: "#1d4d7a", old: true }, facts: [
      ["«Дивану лугат ат-турк» — первый большой словарь тюркских языков.", "«Devonu lug'otit turk» — turkiy tillarning birinchi katta lug'ati."],
      ["В книге — пословицы, стихи и карта мира тюрков.", "Kitobda maqollar, she'rlar va turkiy dunyo xaritasi bor."]
    ]}
  ],
  recap: [
    { h: ["Основатели", "Asoschilar"], t: ["Чигили, ягма, карлуки и огузы — II пол. X в.", "Chigil, yag'mo, qarluq va o'g'uzlar — X asr II yarmi."] },
    { h: ["Центры", "Markazlar"], t: ["Баласагун и Кашгар.", "Bolasog'un va Qoshg'ar."] },
    { h: "1005", t: ["Караханиды владеют Бухарой, Самаркандом и землями по Амударье.", "Qoraxoniylar Buxoro, Samarqand va Amudaryo bo'yini egallagan."] },
    { h: ["Книги", "Kitoblar"], t: ["«Кутадгу билиг» и «Дивану лугат ат-турк».", "«Qutadg'u bilig» va «Devonu lug'otit turk»."] }
  ],
  qa: [
    { q: ["Какие племена создали государство Караханидов?", "Qoraxoniylar davlatini qaysi qabilalar tuzgan?"], a: ["Чигили, ягма, карлуки и огузы.", "Chigil, yag'mo, qarluq va o'g'uzlar."] },
    { q: ["Какой титул носил правитель?", "Hukmdor qanday unvonga ega edi?"], a: ["Карахан — «могущественный».", "Qoraxon — «qudratli»."] },
    { q: ["Куда отошли племена после взятия Тараза Исмаилом?", "Ismoil Tarozni olgach, qabilalar qayerga chekingan?"], a: ["В Западный Кашгар.", "G'arbiy Qoshg'arga."] },
    { q: ["Какие города были политическими центрами Караханидов?", "Qoraxoniylarning siyosiy markazlari qaysilar?"], a: ["Баласагун и Кашгар.", "Bolasog'un va Qoshg'ar."] },
    { q: ["Когда распалось государство Караханидов?", "Qoraxoniylar davlati qachon bo'lingan?"], a: ["В третьей четверти XI века.", "XI asrning uchinchi choragida."] },
    { q: ["Кто написал «Кутадгу билиг»?", "«Qutadg'u bilig»ni kim yozgan?"], a: ["Юсуф Хас Хаджиб.", "Yusuf Xos Hojib."] },
    { q: ["Кто написал «Дивану лугат ат-турк»?", "«Devonu lug'otit turk»ni kim yozgan?"], a: ["Махмуд Кашгари.", "Mahmud Koshg'ariy."] }
  ],
  quiz: [
    { q: ["Что означает «карахан»?", "«Qoraxon» nimani anglatadi?"], o: [["Чёрный хан", "Qora xon"], ["Могущественный", "Qudratli"], ["Мудрый", "Dono"], ["Старший", "Katta"]], a: 1 },
    { q: ["Какой титул НЕ относится к Караханидам?", "Qaysi unvon Qoraxoniylarga tegishli EMAS?"], o: [["Тамгачхан", "Tamg'achxon"], ["Арсланхан", "Arslonxon"], ["Баграхан", "Bug'roxon"], ["Хорезмшах", "Xorazmshoh"]], a: 3 },
    { q: ["С какого года Караханиды владели Бухарой и Самаркандом?", "Qoraxoniylar Buxoro va Samarqandni qaysi yildan egallagan?"], o: ["888", "962", "1005", "1040"], a: 2 },
    { q: ["Кто разгромил Караханидов в 1008 году?", "1008-yilda Qoraxoniylarni kim yenggan?"], o: [["Исмаил Самани", "Ismoil Somoniy"], ["Махмуд Газневи", "Mahmud G'aznaviy"], ["Тугрулбек", "To'g'rulbek"], ["Атсыз", "Otsiz"]], a: 1 },
    { q: ["Что входило в Западный каганат?", "G'arbiy xoqonlikka nima kirgan?"], o: [["Семиречье", "Yettisuv"], ["Вост. Туркестан", "Sharqiy Turkiston"], ["Бухара и Самарканд", "Buxoro va Samarqand"], ["Монголия", "Mo'g'uliston"]], a: 2 },
    { q: ["Сколько примерно лет существовали Караханиды?", "Qoraxoniylar taxminan necha yil mavjud bo'lgan?"], o: ["50", "100", "200", "400"], a: 2 }
  ],
  cards: [
    { f: ["Карахан", "Qoraxon"], b: ["«Могущественный» — титул правителя", "«Qudratli» — hukmdor unvoni"] },
    { f: ["Баласагун", "Bolasog'un"], b: ["Один из центров Караханидов; родина Юсуфа Хас Хаджиба", "Qoraxoniylar markazlaridan biri; Yusuf Xos Hojib vatani"] },
    { f: ["«Кутадгу билиг»", "«Qutadg'u bilig»"], b: ["«Знание, дающее счастье» — Юсуф Хас Хаджиб", "«Saodatga yo'llovchi bilim» — Yusuf Xos Hojib"] },
    { f: ["«Дивану лугат ат-турк»", "«Devonu lug'otit turk»"], b: ["Словарь тюркских языков — Махмуд Кашгари", "Turkiy tillar lug'ati — Mahmud Koshg'ariy"] },
    { f: ["Чигили и ягма", "Chigil va yag'mo"], b: ["Тюркские племена — основатели державы", "Davlat asoschilari bo'lgan turk qabilalari"] }
  ],
  homework: ["Найти и выписать 3 пословицы из «Дивану лугат ат-турк» или мысли из «Кутадгу билиг» и объяснить их.", "«Devonu lug'otit turk»dan 3 ta maqol yoki «Qutadg'u bilig»dan fikr topib yozing va tushuntiring."]
},
{
  id: 18, num: "32–33",
  title: ["Сельджукиды", "Saljuqiylar"],
  sub: ["От Данданакана до Малой Азии", "Dandanaqondan Kichik Osiyogacha"],
  slides: [
    { type: "map", title: ["Походы сельджуков", "Saljuqiylar yurishlari"], view: [25, 28, 75, 46], steps: [
      { year: "1040", text: ["У Данданакана (близ Мерва) сельджуки разбили Газневидов.", "Dandanaqon (Marv yaqini) yonida saljuqiylar G'aznaviylarni tor-mor etdi."], view: [55, 33, 70, 41], color: "turq", battles: [{ c: "dandanakan", t: "1040" }] },
      { year: ["40-е гг. XI в.", "XI asr 40-yillari"], text: ["Походы в Хорезм, Иран и на Кавказ; затем взят Багдад — столица халифата.", "Xorazm, Eron va Kavkazga yurishlar; so'ng xalifalik poytaxti Bag'dod olindi."], color: "turq", routes: [["marv", "nishopur", "ray", "isfahon"], ["ray", "bagdod"], { p: ["ray", "tabriz"], color: "turq" }], marks: [{ c: "bagdod", t: "1055" }] },
      { year: "1071", text: ["Султан Алп-Арслан у Манцикерта разбил и пленил византийского императора Романа IV Диогена.", "Sulton Alp Arslon Malazgird yonida Vizantiya imperatori Roman IV Diogenni yengib, asir oldi."], color: "turq", routes: [["tabriz", "manzikert"]], battles: [{ c: "manzikert", t: "1071" }] },
      { year: ["Маликшах", "Malikshoh"], text: ["При Маликшахе под властью сельджуков были Самарканд, Бухара и Узген.", "Malikshoh davrida Samarqand, Buxoro va O'zgan saljuqiylar qo'l ostida edi."], view: [40, 32, 78, 46], color: "turq", routes: [["marv", "buxoro", "samarqand", "uzgan"]] },
      { year: ["XII в.", "XII asr"], text: ["В начале XII века держава распалась на восточную и западную части.", "XII asr boshida saltanat sharqiy va g'arbiy qismlarga bo'lindi."], marks: [{ c: "marv", t: ["Восточные", "Sharqiy"] }, { c: "isfahon", t: ["Западные", "G'arbiy"] }] }
    ]},
    { type: "battle", title: ["Битва при Данданакане", "Dandanaqon jangi"], year: "1040", place: ["Данданакан, близ Мерва", "Dandanaqon, Marv yaqini"], terrain: "desert",
      a: { n: ["Сельджуки (Тугрул, Чагры)", "Saljuqiylar (To'g'rul, Chag'ri)"], c: "turq" }, b: { n: ["Газневиды (султан Масуд)", "G'aznaviylar (sulton Mas'ud)"], c: "gold", k: "inf" },
      phases: [
        { t: ["Огромная армия султана Масуда со слонами идёт по пустыне к Мерву.", "Sulton Mas'udning fillari bilan ulkan qo'shini cho'l orqali Marvga yuradi."], a: [[130, 25], [130, 45], [130, 65]], b: [[20, 25], [20, 40], [20, 55], [20, 70], [8, 47]] },
        { t: ["Лёгкая конница сельджуков днями тревожит врага и отрезает его от колодцев.", "Saljuqiy yengil otliqlari dushmanni kunlab bezovta qilib, quduqlardan uzib qo'yadi."], a: [[80, 12], [100, 45], [80, 80]], b: [[45, 25], [45, 40], [45, 55], [45, 70], [32, 47]], fx: "arrowsA" },
        { t: ["Измученные жаждой воины Масуда вступают в бой у крепости Данданакан.", "Tashnalikdan holdan toygan Mas'ud askarlari Dandanaqon qal'asi yonida jangga kiradi."], a: [[72, 28], [78, 47], [72, 66]], b: [[62, 28], [62, 40], [62, 54], [62, 66], [50, 47]], fx: "clash" },
        { t: ["Газневиды разбиты. Хорасан перешёл к сельджукам — родилась новая держава.", "G'aznaviylar yengildi. Xuroson saljuqiylarga o'tdi — yangi saltanat tug'ildi."], a: [[60, 28], [66, 47], [60, 66]], b: [[10, 20], null, [10, 75], null, null], fx: "fleeB" }
      ]
    },
    { type: "person", name: ["Низам аль-Мульк", "Nizom ul-Mulk"], years: "1018–1092", role: ["Великий визирь сельджуков, автор «Сиясат-наме»", "Saljuqiylarning buyuk vaziri, «Siyosatnoma» muallifi"], look: { hat: "turban", beard: "long", robe: "#1d4d7a", old: true }, facts: [
      ["Настоящее имя — Абу Али Хасан ибн Али ат-Туси.", "Asl ismi — Abu Ali Hasan ibn Ali at-Tusiy."],
      ["Титул «Низам аль-Мульк» означает «порядок царства».", "«Nizom ul-Mulk» unvoni «mulk tartibi» degani."],
      ["«Сиясат-наме» — книга о том, как управлять государством.", "«Siyosatnoma» — davlatni boshqarish haqidagi kitob."]
    ]},
    { type: "points", title: ["Титулы сельджукских султанов", "Saljuqiy sultonlar unvonlari"], items: [
      { h: ["Тугрулбек", "To'g'rulbek"], t: ["Получил от халифа титулы «Малик аль-Машрик» (правитель Востока) и «Рукн ад-дин» (столп веры).", "Xalifadan «Malik al-Mashriq» (Sharq hukmdori) va «Rukn ad-din» (din ustuni) unvonlarini oldi."] },
      { h: ["Алп-Арслан", "Alp Arslon"], t: ["Победитель при Манцикерте (1071).", "Malazgird g'olibi (1071)."] },
      { h: ["Маликшах", "Malikshoh"], t: ["Расцвет державы, Мавераннахр под властью сельджуков.", "Saltanat gullagan davr, Movarounnahr saljuqiylar qo'lida."] }
    ]}
  ],
  recap: [
    { h: "1040", t: ["Данданакан: сельджуки разбили Газневидов.", "Dandanaqon: saljuqiylar G'aznaviylarni yengdi."] },
    { h: "1071", t: ["Алп-Арслан разбил Романа IV Диогена.", "Alp Arslon Roman IV Diogenni yengdi."] },
    { h: ["Тугрулбек", "To'g'rulbek"], t: ["«Правитель Востока» и «столп веры».", "«Sharq hukmdori» va «din ustuni»."] },
    { h: ["Низам аль-Мульк", "Nizom ul-Mulk"], t: ["Великий визирь, «Сиясат-наме».", "Buyuk vazir, «Siyosatnoma»."] }
  ],
  qa: [
    { q: ["Какая битва произошла в 1040 году и кто победил?", "1040-yilda qaysi jang bo'lgan va kim g'olib chiqqan?"], a: ["Данданакан; сельджуки победили Газневидов.", "Dandanaqon; saljuqiylar G'aznaviylarni yenggan."] },
    { q: ["Какую столицу халифата захватили сельджуки?", "Saljuqiylar xalifalikning qaysi poytaxtini egallagan?"], a: ["Багдад.", "Bag'dodni."] },
    { q: ["Кто победил византийского императора Романа IV Диогена?", "Vizantiya imperatori Roman IV Diogenni kim yenggan?"], a: ["Султан Алп-Арслан.", "Sulton Alp Arslon."] },
    { q: ["При ком Самарканд, Бухара и Узген были под властью сельджуков?", "Kim davrida Samarqand, Buxoro va O'zgan saljuqiylar qo'lida bo'lgan?"], a: ["При Маликшахе.", "Malikshoh davrida."] },
    { q: ["Какие титулы получил Тугрулбек?", "To'g'rulbek qanday unvonlar olgan?"], a: ["«Малик аль-Машрик» и «Рукн ад-дин».", "«Malik al-Mashriq» va «Rukn ad-din»."] },
    { q: ["Кто автор «Сиясат-наме»?", "«Siyosatnoma» muallifi kim?"], a: ["Низам аль-Мульк (Абу Али Хасан ат-Туси).", "Nizom ul-Mulk (Abu Ali Hasan at-Tusiy)."] }
  ],
  quiz: [
    { q: ["Год битвы при Данданакане?", "Dandanaqon jangi yili?"], o: ["1008", "1017", "1040", "1071"], a: 2 },
    { q: ["Кого разбили сельджуки при Данданакане?", "Saljuqiylar Dandanaqonda kimni yenggan?"], o: [["Караханидов", "Qoraxoniylar"], ["Газневидов", "G'aznaviylar"], ["Византию", "Vizantiya"], ["Саманидов", "Somoniylar"]], a: 1 },
    { q: ["Кто разбил Романа IV Диогена?", "Roman IV Diogenni kim yenggan?"], o: [["Тугрулбек", "To'g'rulbek"], ["Алп-Арслан", "Alp Arslon"], ["Маликшах", "Malikshoh"], ["Санджар", "Sanjar"]], a: 1 },
    { q: ["«Малик аль-Машрик» означает…", "«Malik al-Mashriq» … degani"], o: [["Столп веры", "Din ustuni"], ["Правитель Востока", "Sharq hukmdori"], ["Порядок царства", "Mulk tartibi"], ["Защитник веры", "Din himoyachisi"]], a: 1 },
    { q: ["«Низам аль-Мульк» означает…", "«Nizom ul-Mulk» … degani"], o: [["Порядок царства", "Mulk tartibi"], ["Правитель Востока", "Sharq hukmdori"], ["Меч веры", "Din qilichi"], ["Великий хан", "Buyuk xon"]], a: 0 },
    { q: ["Когда распалось государство сельджуков?", "Saljuqiylar davlati qachon bo'lingan?"], o: [["В начале XII в.", "XII asr boshida"], ["В X в.", "X asrda"], ["В конце XIII в.", "XIII asr oxirida"], ["В 1040 г.", "1040-yilda"]], a: 0 }
  ],
  cards: [
    { f: ["Данданакан", "Dandanaqon"], b: ["1040 — победа сельджуков над Газневидами", "1040 — saljuqiylarning G'aznaviylar ustidan g'alabasi"] },
    { f: ["Манцикерт", "Malazgird"], b: ["1071 — Алп-Арслан пленил императора Византии", "1071 — Alp Arslon Vizantiya imperatorini asir oldi"] },
    { f: ["Тугрулбек", "To'g'rulbek"], b: ["«Правитель Востока», «столп веры»", "«Sharq hukmdori», «din ustuni»"] },
    { f: ["Маликшах", "Malikshoh"], b: ["Султан, при котором сельджуки владели Мавераннахром", "Saljuqiylar Movarounnahrga egalik qilgan sulton"] },
    { f: ["«Сиясат-наме»", "«Siyosatnoma»"], b: ["Книга Низам аль-Мулька об управлении", "Nizom ul-Mulkning boshqaruv haqidagi kitobi"] }
  ],
  homework: ["Описать битву при Данданакане по плану: кто, где, почему победили сельджуки, к чему это привело.", "Dandanaqon jangini reja asosida tasvirlang: kimlar, qayerda, saljuqiylar nega yengdi, oqibati nima bo'ldi."]
},
{
  id: 19, num: "34–35",
  title: ["Государство Хорезмшахов-Ануштегинидов", "Xorazmshoh-Anushteginiylar davlati"],
  sub: ["Возвышение Хорезма (1077–1231)", "Xorazmning yuksalishi (1077–1231)"],
  slides: [
    { type: "timeline", title: ["Династия Ануштегинидов", "Anushteginiylar sulolasi"], events: [
      { y: "1077", t: ["Ануштегин — наместник («шихне») Хорезма при Маликшахе", "Anushtegin — Malikshoh davrida Xorazm noibi («shihna»)"] },
      { y: "1097", t: ["Наместник — его сын Кутбиддин Мухаммад", "Noib — o'g'li Qutbiddin Muhammad"] },
      { y: ["Атсыз", "Otsiz"], t: ["Первым начал самостоятельную политику; чеканил золотые монеты", "Birinchi bo'lib mustaqil siyosat yuritdi; oltin tanga zarb qildi"] },
      { y: ["Иль-Арслан", "El Arslon"], t: ["Разбил каракитаев в Мавераннахре", "Movarounnahrda qoraxitoylarni yengdi"] },
      { y: "1172–1200", t: ["Текеш — захватил большую часть Ирана и Керман", "Takash — Eronning katta qismi va Kirmonni egalladi"] },
      { y: "1200–1220", t: ["Мухаммад Хорезмшах — вершина могущества", "Muhammad Xorazmshoh — qudrat cho'qqisi"] }
    ]},
    { type: "map", title: ["Рост державы", "Saltanatning kengayishi"], view: [40, 26, 80, 46], steps: [
      { year: ["Атсыз", "Otsiz"], text: ["Султан Санджар разбил Атсыза и посадил его племянника Сулейманшаха, но Атсыз вернул Хорезм и взял Бухару, Мерв и Нишапур.", "Sulton Sanjar Otsizni yengib, jiyani Sulaymonshohni qo'ydi, ammo Otsiz Xorazmni qaytarib, Buxoro, Marv va Nishopurni oldi."], view: [55, 34, 68, 44], color: "turq", routes: [["urganch", "buxoro"], ["urganch", "marv", "nishopur"]] },
      { year: "1172–1200", text: ["Текеш захватил большую часть Ирана и мечтал о Багдаде.", "Takash Eronning katta qismini egallab, Bag'dodni ko'zlagan."], color: "turq", routes: [["nishopur", "ray", "isfahon"]], marks: [{ c: "isfahon", t: ["Иран", "Eron"] }] },
      { year: "1200–1220", text: ["Мухаммад изгнал каракитаев из Мавераннахра; держава протянулась от Азербайджана и Ирана до Индии.", "Muhammad qoraxitoylarni Movarounnahrdan quvdi; saltanat Ozarbayjon va Erondan Hindistongacha cho'zildi."], color: "turq", routes: [["urganch", "samarqand", "toshkent"], ["ray", "tabriz"], ["nishopur", "hirot", "gazna"]] },
      { year: ["Поход на Багдад", "Bag'dodga yurish"], text: ["Мухаммад повёл около 400 000 воинов на Багдад, но 3 дня и 3 ночи шёл снег — пришлось отступить.", "Muhammad Bag'dodga 400 mingga yaqin qo'shin tortdi, ammo 3 kun-u 3 tun qor yog'ib, ortga qaytishga majbur bo'ldi."], color: "turq", routes: [{ p: ["ray", "bagdod"], dashed: true }], marks: [{ c: "bagdod", t: ["❄ 3 дня снега", "❄ 3 kun qor"] }] }
    ]},
    { type: "person", name: ["Мухаммад Хорезмшах", "Muhammad Xorazmshoh"], years: "1200–1220", role: ["Сын Текеша, правитель огромной державы", "Takash o'g'li, ulkan saltanat hukmdori"], look: { hat: "crown", beard: "short", robe: "#2b5d3a", robe2: "#c9a227" }, facts: [
      ["Изгнал каракитаев из Мавераннахра.", "Qoraxitoylarni Movarounnahrdan haydab chiqardi."],
      ["Владел землями от Азербайджана до Индии.", "Ozarbayjondan Hindistongacha yerlarga egalik qildi."],
      ["Повёл 400 000 воинов на Багдад, но отступил из-за снегопада.", "Bag'dodga 400 ming qo'shin tortdi, lekin qor tufayli chekindi."]
    ]}
  ],
  recap: [
    { h: "1077", t: ["Ануштегин — наместник Хорезма; начало династии.", "Anushtegin — Xorazm noibi; sulola boshlanishi."] },
    { h: ["Атсыз", "Otsiz"], t: ["Первая самостоятельная политика, золотые монеты.", "Ilk mustaqil siyosat, oltin tangalar."] },
    { h: ["Текеш", "Takash"], t: ["1172–1200; Иран и Керман.", "1172–1200; Eron va Kirmon."] },
    { h: ["Мухаммад", "Muhammad"], t: ["1200–1220; от Азербайджана до Индии; поход на Багдад.", "1200–1220; Ozarbayjondan Hindistongacha; Bag'dodga yurish."] }
  ],
  qa: [
    { q: ["Годы правления Ануштегинидов?", "Anushteginiylar hukmronligi yillari?"], a: ["1077–1231.", "1077–1231."] },
    { q: ["Какую должность занимал Ануштегин при Маликшахе?", "Anushtegin Malikshoh huzurida qanday lavozimda edi?"], a: ["Муттасарриф (особый губернатор), «шихне Хорезма».", "Mutasarrif (maxsus hokim), «Xorazm shihnasi»."] },
    { q: ["Кто первым из хорезмшахов повёл самостоятельную политику?", "Xorazmshohlardan kim birinchi bo'lib mustaqil siyosat yuritgan?"], a: ["Атсыз.", "Otsiz."] },
    { q: ["Какие города покорил Атсыз?", "Otsiz qaysi shaharlarni egallagan?"], a: ["Бухару, Мерв и Нишапур.", "Buxoro, Marv va Nishopurni."] },
    { q: ["Кто разбил каракитаев при Иль-Арслане?", "Qoraxitoylarni kim yenggan?"], a: ["Иль-Арслан, сын Атсыза.", "Otsizning o'g'li El Arslon."] },
    { q: ["Годы правления Текеша?", "Takash hukmronligi yillari?"], a: ["1172–1200.", "1172–1200."] },
    { q: ["Почему поход Мухаммада на Багдад сорвался?", "Muhammadning Bag'dodga yurishi nega amalga oshmadi?"], a: ["Три дня и три ночи шёл снег — пришлось отступить.", "Uch kun-u uch tun qor yog'di — chekinishga to'g'ri keldi."] }
  ],
  quiz: [
    { q: ["В каком году Ануштегин стал наместником Хорезма?", "Anushtegin qaysi yili Xorazm noibi bo'lgan?"], o: ["1040", "1077", "1097", "1172"], a: 1 },
    { q: ["Кто разбил Атсыза и посадил Сулейманшаха?", "Otsizni kim yengib, Sulaymonshohni qo'ygan?"], o: [["Маликшах", "Malikshoh"], ["Санджар", "Sanjar"], ["Тугрулбек", "To'g'rulbek"], ["Текеш", "Takash"]], a: 1 },
    { q: ["Кто чеканил золотые монеты со своим именем?", "O'z nomi bilan oltin tanga kim zarb qilgan?"], o: [["Ануштегин", "Anushtegin"], ["Атсыз", "Otsiz"], ["Текеш", "Takash"], ["Иль-Арслан", "El Arslon"]], a: 1 },
    { q: ["Чей сын — Мухаммад Хорезмшах?", "Muhammad Xorazmshoh kimning o'g'li?"], o: [["Атсыза", "Otsiz"], ["Текеша", "Takash"], ["Иль-Арслана", "El Arslon"], ["Султаншаха", "Sultonshoh"]], a: 1 },
    { q: ["Сколько воинов Мухаммад повёл на Багдад?", "Muhammad Bag'dodga qancha qo'shin tortgan?"], o: ["40 000", "100 000", "200 000", "400 000"], a: 3 },
    { q: ["Кого Мухаммад изгнал из Мавераннахра?", "Muhammad Movarounnahrdan kimni haydagan?"], o: [["Сельджуков", "Saljuqiylar"], ["Каракитаев", "Qoraxitoylar"], ["Монголов", "Mo'g'ullar"], ["Газневидов", "G'aznaviylar"]], a: 1 }
  ],
  cards: [
    { f: ["Ануштегин", "Anushtegin"], b: ["Основатель династии; наместник Хорезма с 1077 г.", "Sulola asoschisi; 1077-yildan Xorazm noibi"] },
    { f: ["Атсыз", "Otsiz"], b: ["Первый самостоятельный хорезмшах; золотые монеты", "Ilk mustaqil xorazmshoh; oltin tangalar"] },
    { f: ["Иль-Арслан", "El Arslon"], b: ["Разбил каракитаев", "Qoraxitoylarni yengan"] },
    { f: ["Текеш", "Takash"], b: ["1172–1200; завоевал Иран", "1172–1200; Eronni egallagan"] },
    { f: ["Мухаммад Хорезмшах", "Muhammad Xorazmshoh"], b: ["1200–1220; держава до Индии", "1200–1220; Hindistongacha saltanat"] },
    { f: ["Шихне", "Shihna"], b: ["Наместник, представитель султана", "Sulton vakili, noib"] }
  ],
  order: [["Ануштегин", "Anushtegin"], ["Кутбиддин Мухаммад", "Qutbiddin Muhammad"], ["Атсыз", "Otsiz"], ["Иль-Арслан", "El Arslon"], ["Текеш", "Takash"], ["Мухаммад Хорезмшах", "Muhammad Xorazmshoh"]],
  orderTitle: ["Расставьте правителей по порядку", "Hukmdorlarni tartib bilan joylang"],
  homework: ["Составить «родословное древо» хорезмшахов-Ануштегинидов с годами и главным делом каждого.", "Xorazmshoh-Anushteginiylarning «shajara daraxti»ni yillar va har birining asosiy ishi bilan tuzing."]
},
{
  id: 20, num: "36–37",
  title: ["Управление и хозяйство в государстве хорезмшахов", "Xorazmshohlar davlatida boshqaruv va xo'jalik"],
  sub: ["Туркан-хатун, визири и придворные", "Turkon xotun, vazirlar va saroy amaldorlari"],
  slides: [
    { type: "person", name: ["Туркан-хатун", "Turkon xotun"], years: ["XII–XIII вв.", "XII–XIII asrlar"], role: ["Мать Мухаммада Хорезмшаха, «Властительница мира»", "Muhammad Xorazmshohning onasi, «Olam malikasi»"], look: { female: true, hat: "scarf", robe: "#7a2a1c", robe2: "#c9a227", hatColor: "#e9dcc0" }, facts: [
      ["Дочь хана Джанкиши из рода канглы.", "Qang'li urug'idan Jonkishi xonning qizi."],
      ["Хорезмшах всегда прислушивался к ней; у неё была своя печать (тугра) и дворец в Гургандже.", "Xorazmshoh doim uning so'ziga quloq solgan; o'z muhri (tug'ro) va Gurganjda saroyi bo'lgan."],
      ["На высокие посты выдвигала кипчаков — своих соплеменников.", "Yuqori lavozimlarga o'z qabiladoshlari — qipchoqlarni qo'ygan."],
      ["При нашествии монголов укрылась в крепости Илал; умерла в плену в Каракоруме.", "Mo'g'ullar bosqinida Ilal qal'asiga yashirindi; Qoraqurumda asirlikda vafot etdi."]
    ]},
    { type: "pyramid", title: ["Государственный аппарат", "Davlat apparati"], items: [
      { h: ["Хорезмшах", "Xorazmshoh"], t: ["Верховный правитель", "Oliy hukmdor"] },
      { h: ["Почётный меджлис", "Faxriy majlis"], t: ["Совет при правителе во главе с великим визирем", "Bosh vazir boshchiligidagi hukmdor kengashi"] },
      { h: ["Великий визирь", "Bosh vazir"], t: ["Посредник между народом и правителем; титулы — садр, дастур, ходжа-и бузург", "Xalq va hukmdor o'rtasida vositachi; unvonlari — sadr, dastur, xojai buzurg"] },
      { h: ["Диваны", "Devonlar"], t: ["Ведомства, подчинённые меджлису", "Majlisga bo'ysungan mahkamalar"] }
    ]},
    { type: "points", title: ["Придворные должности", "Saroy lavozimlari"], items: [
      { h: ["Хаджиб", "Hojib"], t: ["Докладывал о делах правителя, следил за церемониалом.", "Hukmdorga oid ishlarni bildirgan, marosimlarni kuzatgan."] },
      { h: ["Устаздар", "Ustozdor"], t: ["Хозяйственные службы дворца.", "Saroy xo'jalik xizmatlari."] },
      { h: ["Амир-ахур", "Amiraxur"], t: ["Начальник конюшни.", "Otxona boshlig'i."] },
      { h: ["Чашнигир", "Chashnigir"], t: ["Пробовал пищу и напитки султана.", "Sulton taomi va ichimligini tatib ko'rgan."] },
      { h: ["Даватдар", "Davotdor"], t: ["Секретарь правителя.", "Hukmdor kotibi."] },
      { h: ["Фарраш", "Farrosh"], t: ["Постели, ковры, шатры султана.", "Sulton to'shaklari, gilamlari, chodirlari."] }
    ]},
    { type: "points", title: ["Накануне нашествия", "Bosqin arafasida"], items: [
      { h: ["Без визиря", "Vazirsiz"], t: ["Ала ад-Дин Мухаммад упразднил должность визиря.", "Alouddin Muhammad vazir lavozimini bekor qildi."] },
      { h: ["6 вакилдаров", "6 vakildor"], t: ["Вместо визиря — совет из шести уполномоченных.", "Vazir o'rniga — olti vakildan iborat kengash."] },
      { h: ["Раскол", "Ixtilof"], t: ["Спор правителя с матерью и кипчакской знатью ослаблял страну.", "Hukmdorning onasi va qipchoq zodagonlari bilan nizosi davlatni zaiflashtirdi."] }
    ]}
  ],
  recap: [
    { h: ["Туркан-хатун", "Turkon xotun"], t: ["Мать хорезмшаха; своя печать-тугра; опора на кипчаков.", "Xorazmshoh onasi; o'z tug'rosi; qipchoqlarga tayangan."] },
    { h: ["Великий визирь", "Bosh vazir"], t: ["Глава почётного меджлиса; садр, дастур, ходжа-и бузург.", "Faxriy majlis boshlig'i; sadr, dastur, xojai buzurg."] },
    { h: ["6 вакилдаров", "6 vakildor"], t: ["Совет вместо визиря накануне нашествия.", "Bosqin arafasida vazir o'rniga kengash."] },
    { h: ["Чашнигир", "Chashnigir"], t: ["Пробовал пищу султана.", "Sulton taomini tatib ko'rgan."] }
  ],
  qa: [
    { q: ["К кому прислушивался Мухаммад Хорезмшах?", "Muhammad Xorazmshoh kimning so'ziga quloq solgan?"], a: ["К матери — Туркан-хатун.", "Onasi — Turkon xotunga."] },
    { q: ["Что такое тугра?", "Tug'ro nima?"], a: ["Личная печать правителя.", "Hukmdorning shaxsiy muhri."] },
    { q: ["Из какого рода была Туркан-хатун?", "Turkon xotun qaysi urug'dan edi?"], a: ["Из рода канглы; дочь хана Джанкиши.", "Qang'li urug'idan; Jonkishi xonning qizi."] },
    { q: ["Где умерла Туркан-хатун?", "Turkon xotun qayerda vafot etgan?"], a: ["В плену у монголов в Каракоруме.", "Mo'g'ullar asirligida, Qoraqurumda."] },
    { q: ["Какие титулы имели визири?", "Vazirlar qanday unvonlarga ega edi?"], a: ["Садр, дастур, ходжа-и бузург.", "Sadr, dastur, xojai buzurg."] },
    { q: ["Чем занимались амир-ахур и даватдар?", "Amiraxur va davotdor nima ish qilgan?"], a: ["Амир-ахур — конюшней, даватдар — был секретарём.", "Amiraxur — otxona boshlig'i, davotdor — kotib."] },
    { q: ["Кого учредил хорезмшах вместо визиря?", "Xorazmshoh vazir o'rniga nimani tuzgan?"], a: ["Совет из шести вакилдаров.", "Olti vakildordan iborat kengash."] }
  ],
  quiz: [
    { q: ["Прозвище Туркан-хатун?", "Turkon xotun laqabi?"], o: [["Властительница мира", "Olam malikasi"], ["Мать степи", "Dasht onasi"], ["Царица Хорезма", "Xorazm malikasi"], ["Звезда Востока", "Sharq yulduzi"]], a: 0 },
    { q: ["Где был дворец Туркан-хатун?", "Turkon xotun saroyi qayerda bo'lgan?"], o: [["Самарканд", "Samarqand"], ["Бухара", "Buxoro"], ["Гургандж", "Gurganj"], ["Мерв", "Marv"]], a: 2 },
    { q: ["В какой крепости укрылась Туркан-хатун?", "Turkon xotun qaysi qal'aga yashiringan?"], o: [["Илал", "Ilal"], ["Сом", "Som"], ["Арк", "Ark"], ["Кят", "Kot"]], a: 0 },
    { q: ["Кто пробовал пищу султана?", "Sulton taomini kim tatib ko'rgan?"], o: [["Фарраш", "Farrosh"], ["Чашнигир", "Chashnigir"], ["Устаздар", "Ustozdor"], ["Хаджиб", "Hojib"]], a: 1 },
    { q: ["Секретарь правителя — это…", "Hukmdor kotibi — bu…"], o: [["Даватдар", "Davotdor"], ["Амир-ахур", "Amiraxur"], ["Садр", "Sadr"], ["Тудун", "Tudun"]], a: 0 },
    { q: ["Сколько вакилдаров было в совете?", "Kengashda nechta vakildor bo'lgan?"], o: ["3", "4", "6", "12"], a: 2 }
  ],
  cards: [
    { f: ["Тугра", "Tug'ro"], b: ["Личная печать правителя", "Hukmdorning shaxsiy muhri"] },
    { f: ["Садр", "Sadr"], b: ["Один из титулов великого визиря", "Bosh vazir unvonlaridan biri"] },
    { f: ["Устаздар", "Ustozdor"], b: ["Глава хозяйственных служб дворца", "Saroy xo'jalik xizmatlari boshlig'i"] },
    { f: ["Амир-ахур", "Amiraxur"], b: ["Начальник конюшни", "Otxona boshlig'i"] },
    { f: ["Фарраш", "Farrosh"], b: ["Отвечал за ковры, постели и шатры", "Gilam, to'shak va chodirlarga mas'ul"] },
    { f: ["Вакилдар", "Vakildor"], b: ["Уполномоченный в совете из шести", "Olti kishilik kengash a'zosi"] }
  ],
  match: [[["Хаджиб", "Hojib"], ["Церемониал", "Marosim"]], [["Устаздар", "Ustozdor"], ["Хозяйство", "Xo'jalik"]], [["Амир-ахур", "Amiraxur"], ["Конюшня", "Otxona"]], [["Чашнигир", "Chashnigir"], ["Пробует пищу", "Taomni tatiydi"]], [["Даватдар", "Davotdor"], ["Секретарь", "Kotib"]], [["Фарраш", "Farrosh"], ["Ковры и шатры", "Gilam va chodirlar"]]],
  homework: ["Разыграть сценку «Один день при дворе хорезмшаха» — каждый ученик в роли одного придворного.", "«Xorazmshoh saroyida bir kun» sahnasini tayyorlang — har bir o'quvchi bitta saroy amaldori rolida."]
}
);
