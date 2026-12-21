COURSES["7-uzb"].topics.push(
{
  id: 5, num: "6–7",
  title: ["Эфталиты", "Eftaliylar"],
  sub: ["Великая держава V–VI веков", "V–VI asrlarning qudratli davlati"],
  slides: [
    { type: "map", title: ["Государство эфталитов", "Eftaliylar davlati"], view: [55, 24, 92, 47], steps: [
      { year: ["Основатель", "Asoschisi"], text: ["Основатель — Эфталан (по другим данным — Вахшунвар). Столицы — Пайкенд и Варахша.", "Asoschisi — Eftalon (boshqa ma'lumotda — Vaxshunvar). Poytaxtlari — Poykent va Varaxsha."], view: [60, 37, 70, 42], marks: [{ c: "poykent", t: ["Столица", "Poytaxt"] }, { c: "varaxsha", t: "" }] },
      { year: ["Территория", "Hududi"], text: ["Средняя Азия, Восточный Туркестан, Афганистан, Северная Индия и земли Пакистана.", "O'rta Osiyo, Sharqiy Turkiston, Afg'oniston, Shimoliy Hindiston va Pokiston yerlari."], routes: [["buxoro", "samarqand", "qoshgar"], ["samarqand", "balx", "kobul", "dehli"]], color: "turq" },
      { year: "484", text: ["Сасанидский шах Пероз погиб в битве с эфталитами.", "Sosoniy shoh Peroz eftaliylar bilan jangda halok bo'ldi."], view: [52, 30, 74, 44], color: "red", routes: [["ray", "nishopur", "marv"]], battles: [{ c: "marv", t: "484" }] }
    ]},
    { type: "battle", title: ["Гибель шаха Пероза", "Shoh Perozning halokati"], year: "484", place: ["Хорасан", "Xuroson"], terrain: "desert",
      a: { n: ["Сасаниды (Пероз)", "Sosoniylar (Peroz)"], c: "red" }, b: { n: ["Эфталиты", "Eftaliylar"], c: "turq" },
      phases: [
        { t: ["Пероз ведёт огромное войско на эфталитов.", "Peroz katta qo'shinni eftaliylarga qarshi boshlaydi."], a: [[15, 28], [15, 45], [15, 62], [28, 45]], b: [[125, 35], [125, 55], [140, 45]] },
        { t: ["По преданию, эфталиты заранее вырыли и замаскировали глубокий ров.", "Rivoyatga ko'ra, eftaliylar oldindan chuqur xandaq qazib, uni yashirib qo'yishgan."], a: [[40, 28], [40, 45], [40, 62], [50, 45]], b: [[118, 35], [118, 55], [132, 45]] },
        { t: ["Эфталиты притворно отступают, заманивая конницу Пероза.", "Eftaliylar go'yo chekinib, Peroz otliqlarini o'ziga tortadi."], a: [[78, 28], [78, 45], [78, 62], [70, 45]], b: [[132, 35], [132, 55], [146, 45]], fx: "arrowsB" },
        { t: ["Конница Сасанидов падает в ров; эфталиты атакуют. Пероз погибает.", "Sosoniy otliqlari xandaqqa qulaydi; eftaliylar hujum qiladi. Peroz halok bo'ladi."], a: [[96, 30], [96, 46], [96, 62], null], b: [[108, 36], [108, 54], [118, 45]], fx: "clash" },
        { t: ["Сасаниды разбиты. Эфталиты становятся сильнейшей державой региона.", "Sosoniylar tor-mor bo'ladi. Eftaliylar mintaqadagi eng kuchli davlatga aylanadi."], a: [[40, 34], [30, 56], null, null], b: [[90, 36], [90, 54], [100, 45]], fx: "fleeA" }
      ]
    },
    { type: "points", title: ["Власть, вера и язык", "Hokimiyat, e'tiqod va til"], items: [
      { h: ["Монархия", "Monarxiya"], t: ["Власть передавалась не от отца к сыну, а самому достойному из правящего рода.", "Hokimiyat otadan o'g'ilga emas, hukmron urug'ning eng munosib vakiliga o'tgan."] },
      { h: ["Религии", "Dinlar"], t: ["Главная — зороастризм; были также буддизм, тенгрианство, манихейство и маздеизм.", "Asosiysi — zardushtiylik; buddizm, tangrichilik, moniylik va mazdakiylik ham bo'lgan."] },
      { h: ["Языки", "Tillar"], t: ["Согдийский (международный язык торговли) и тюркский.", "So'g'd tili (xalqaro savdo tili) va turkiy til."] },
      { h: ["Письменность", "Yozuv"], t: ["На основе бактрийского алфавита — 25 букв.", "Baqtriya alifbosi asosida — 25 harf."] }
    ]},
    { type: "points", title: ["Хозяйство эпохи эфталитов", "Eftaliylar davri xo'jaligi"], items: [
      { h: ["Каналы (V в.)", "Kanallar (V asr)"], t: ["Зогарык и Бозсу поили юг Казахстана и Ташкент, Даргом — юг Самарканда.", "Zog'ariq va Bo'zsuv Janubiy Qozog'iston va Toshkentni, Darg'om — Samarqand janubini sug'organ."] },
      { h: ["Торговля", "Savdo"], t: ["Лидеры — согдийцы; платили сасанидскими монетами; торговали с Китаем, Индией, Ираном, Византией.", "Yetakchilar — so'g'dlar; sosoniy tangalari ishlatilgan; Xitoy, Hindiston, Eron, Vizantiya bilan savdo qilingan."] },
      { h: ["Стекло", "Shisha"], t: ["Среднеазиатское стекло было прозрачнее византийского; его ставили во дворцах китайских императоров.", "O'rta Osiyo shishasi Vizantiya shishasidan tiniqroq bo'lgan; uni Xitoy imperatorlari saroylariga o'rnatishgan."] },
      { h: ["Монеты", "Tangalar"], t: ["Самаркандский Согд — серебро с лучником; Бухара, Нахшеб, Хорезм — с портретом правителя.", "Samarqand So'g'di — kamonchi tasvirli kumush; Buxoro, Naxshab, Xorazm — hukmdor tasvirli."] }
    ]},
    { type: "points", title: ["Города", "Shaharlar"], items: [
      { h: ["Бухара — 21 га", "Buxoro — 21 ga"], t: ["С IV века — культурный и торговый центр Турана; 7 ворот.", "IV asrdan — Turonning madaniy va savdo markazi; 7 darvoza."] },
      { h: ["Пенджикент — 18 га", "Panjikent — 18 ga"], t: ["Город согдийских купцов и ремесленников.", "So'g'd savdogarlari va hunarmandlari shahri."] },
      { h: ["Пайкенд", "Poykent"], t: ["Состоял из трёх частей; арабы называли его «городом купцов».", "Uch qismdan iborat; arablar uni «savdogarlar shahri» deb atashgan."] },
      { h: ["Термез, Зартепа", "Termiz, Zartepa"], t: ["Развитие градостроительства; Зартепа — 17 га.", "Shaharsozlik rivoji; Zartepa — 17 ga."] }
    ]}
  ],
  recap: [
    { h: ["Эфталиты", "Eftaliylar"], t: ["Основатель Эфталан (Вахшунвар); столицы Пайкенд и Варахша.", "Asoschisi Eftalon (Vaxshunvar); poytaxtlari Poykent va Varaxsha."] },
    { h: "484", t: ["В битве с эфталитами погиб сасанидский шах Пероз.", "Eftaliylar bilan jangda sosoniy shoh Peroz halok bo'ldi."] },
    { h: ["Согдийский язык", "So'g'd tili"], t: ["Международный язык торговли; письмо — 25 бактрийских букв.", "Xalqaro savdo tili; yozuv — 25 ta baqtriya harfi."] },
    { h: ["Города", "Shaharlar"], t: ["Бухара (21 га, 7 ворот), Пенджикент (18 га), Пайкенд — «город купцов».", "Buxoro (21 ga, 7 darvoza), Panjikent (18 ga), Poykent — «savdogarlar shahri»."] }
  ],
  qa: [
    { q: ["Кто основал государство эфталитов?", "Eftaliylar davlatini kim asos solgan?"], a: ["Эфталан (или Вахшунвар).", "Eftalon (yoki Vaxshunvar)."] },
    { q: ["Какие города были столицами эфталитов?", "Eftaliylarning poytaxtlari qaysi shaharlar?"], a: ["Пайкенд и Варахша.", "Poykent va Varaxsha."] },
    { q: ["Как передавалась власть у эфталитов?", "Eftaliylarda hokimiyat qanday o'tgan?"], a: ["Самому достойному из правящего рода.", "Hukmron urug'ning eng munosib vakiliga."] },
    { q: ["Что случилось в 484 году?", "484-yilda nima bo'ldi?"], a: ["Сасанидский шах Пероз погиб в битве с эфталитами.", "Sosoniy shoh Peroz eftaliylar bilan jangda halok bo'ldi."] },
    { q: ["Какой язык был международным языком торговли?", "Qaysi til xalqaro savdo tili bo'lgan?"], a: ["Согдийский.", "So'g'd tili."] },
    { q: ["Какие каналы построили в V веке?", "V asrda qaysi kanallar qurilgan?"], a: ["Зогарык, Бозсу и Даргом.", "Zog'ariq, Bo'zsuv va Darg'om."] },
    { q: ["Чем славилось среднеазиатское стекло?", "O'rta Osiyo shishasi nimasi bilan mashhur edi?"], a: ["Было прозрачнее византийского; его ставили во дворцах Китая.", "Vizantiya shishasidan tiniqroq edi; uni Xitoy saroylariga o'rnatishgan."] }
  ],
  quiz: [
    { q: ["Столицы эфталитов?", "Eftaliylar poytaxtlari?"], o: [["Бухара и Самарканд", "Buxoro va Samarqand"], ["Пенджикент и Термез", "Panjikent va Termiz"], ["Пайкенд и Варахша", "Poykent va Varaxsha"], ["Балх и Ургенч", "Balx va Urganch"]], a: 2 },
    { q: ["Форма правления эфталитов?", "Eftaliylarning boshqaruv shakli?"], o: [["Республика", "Respublika"], ["Монархия", "Monarxiya"], ["Олигархия", "Oligarxiya"], ["Теократия", "Teokratiya"]], a: 1 },
    { q: ["Когда погиб шах Пероз?", "Shoh Peroz qachon halok bo'lgan?"], o: ["400", "450", "484", "500"], a: 2 },
    { q: ["Основная религия эфталитов?", "Eftaliylarning asosiy dini?"], o: [["Ислам", "Islom"], ["Зороастризм", "Zardushtiylik"], ["Буддизм", "Buddizm"], ["Христианство", "Xristianlik"]], a: 1 },
    { q: ["Сколько букв в письменности эфталитов?", "Eftaliylar yozuvida nechta harf bo'lgan?"], o: ["22", "25", "28", "33"], a: 1 },
    { q: ["Какой канал поил юг Самарканда?", "Qaysi kanal Samarqand janubini sug'organ?"], o: [["Зогарык", "Zog'ariq"], ["Бозсу", "Bo'zsuv"], ["Даргом", "Darg'om"], ["Шахруд", "Shohrud"]], a: 2 },
    { q: ["Какой город называли «городом купцов»?", "Qaysi shaharni «savdogarlar shahri» deyishgan?"], o: [["Термез", "Termiz"], ["Бухара", "Buxoro"], ["Пайкенд", "Poykent"], ["Пенджикент", "Panjikent"]], a: 2 },
    { q: ["Сколько ворот имела Бухара?", "Buxoroning nechta darvozasi bo'lgan?"], o: ["5", "6", "7", "8"], a: 2 },
    { q: ["Какими монетами пользовались в торговле?", "Savdoda qaysi tangalar ishlatilgan?"], o: [["Римскими", "Rim"], ["Греческими", "Yunon"], ["Сасанидскими", "Sosoniy"], ["Индийскими", "Hind"]], a: 2 }
  ],
  cards: [
    { f: ["Пайкенд", "Poykent"], b: ["Столица эфталитов, «город купцов», из 3 частей", "Eftaliylar poytaxti, «savdogarlar shahri», 3 qismli"] },
    { f: ["Пероз", "Peroz"], b: ["Сасанидский шах, погиб в битве с эфталитами (484)", "Sosoniy shoh, eftaliylar bilan jangda halok bo'lgan (484)"] },
    { f: ["Согдийский язык", "So'g'd tili"], b: ["Международный язык торговли", "Xalqaro savdo tili"] },
    { f: ["Даргом", "Darg'om"], b: ["Канал на юге Самарканда", "Samarqand janubidagi kanal"] },
    { f: ["Стеклоделие", "Shishasozlik"], b: ["Ремесло, в котором Средняя Азия превзошла Византию", "O'rta Osiyo Vizantiyadan o'zib ketgan hunar"] },
    { f: ["Зартепа", "Zartepa"], b: ["Городище у Термеза площадью 17 га", "Termiz yaqinidagi 17 ga lik shahar xarobasi"] }
  ],
  match: [["484", ["Гибель Пероза", "Perozning halokati"]], ["25", ["Букв в письменности", "Yozuvdagi harflar"]], ["21 га", ["Площадь Бухары", "Buxoro maydoni"]], ["18 га", ["Площадь Пенджикента", "Panjikent maydoni"]], ["17 га", ["Зартепа", "Zartepa"]], ["7", ["Ворот Бухары", "Buxoro darvozalari"]]],
  order: [["Возникновение державы эфталитов", "Eftaliylar davlatining paydo bo'lishi"], ["Поражение кидаритов", "Kidariylarning yengilishi"], ["Гибель Пероза (484)", "Perozning halokati (484)"], ["Строительство каналов", "Kanallar qurilishi"]],
  homework: ["Составить «паспорт государства эфталитов»: основатель, столицы, территория, религия, язык, города.", "«Eftaliylar davlati pasporti»ni tuzing: asoschisi, poytaxtlari, hududi, dini, tili, shaharlari."]
},
{
  id: 6, num: "8–9",
  title: ["Тюркский каганат", "Turk xoqonligi"],
  sub: ["От Алтая до Амударьи", "Oltoydan Amudaryogacha"],
  slides: [
    { type: "person", name: ["Бумин-каган", "Bumin xoqon"], years: "552", role: ["Основатель Тюркского каганата, из рода Ашина", "Turk xoqonligi asoschisi, Ashina urug'idan"], look: { hat: "fur", beard: "mustache", robe: "#2b5d3a", hatColor: "#8a2a1c" }, facts: [
      ["В середине VI века на Алтае и в Южной Сибири возник Тюркский каганат.", "VI asr o'rtalarida Oltoy va Janubiy Sibirda Turk xoqonligi vujudga keldi."],
      ["В 552 году Бумин принял титул кагана.", "552-yilda Bumin xoqon unvonini oldi."],
      ["Центр каганата — Алтай.", "Xoqonlik markazi — Oltoy."],
      ["Этноним «тюрк» означает «сильный, крепкий, честный».", "«Turk» etnonimi «kuchli, mustahkam, halol» degan ma'noni bildiradi."]
    ]},
    { type: "map", title: ["Поход Истеми на запад", "Istami xoqonning g'arbga yurishi"], view: [50, 30, 102, 56], steps: [
      { year: "552", text: ["Каганат возник на Алтае; Бумин стал каганом.", "Xoqonlik Oltoyda vujudga keldi; Bumin xoqon bo'ldi."], marks: [{ c: "oltoy", t: ["Центр", "Markaz"] }] },
      { year: ["Поход Истеми", "Istami yurishi"], text: ["Истеми-каган повёл войска на запад, в земли эфталитов.", "Istami xoqon qo'shinni g'arbga — eftaliylar yerlariga boshladi."], routes: [["oltoy", "suyab", "toshkent", "samarqand"]] },
      { year: ["Союз с Сасанидами", "Sosoniylar bilan ittifoq"], text: ["В союзе с Сасанидами тюрки разгромили эфталитов. Шах Хосров I Ануширван женился на дочери Истеми.", "Turklar Sosoniylar bilan ittifoqda eftaliylarni tor-mor etdi. Shoh Xusrav I Anushirvon Istamining qiziga uylandi."], view: [50, 32, 80, 46], color: "red", routes: [["ray", "nishopur", "marv"]], battles: [{ c: "samarqand", t: ["Разгром эфталитов", "Eftaliylar mag'lubiyati"] }] },
      { year: ["Граница — Амударья", "Chegara — Amudaryo"], text: ["Земли к северу от Амударьи отошли тюркам, к югу — Сасанидам (Тохаристан и Чаганиан).", "Amudaryodan shimoldagi yerlar turklarga, janubdagilar Sosoniylarga (Toxariston va Chag'oniyon) o'tdi."], marks: [{ c: "termiz", t: ["Амударья", "Amudaryo"] }] },
      { year: ["Конец 80-х гг. VI в.", "VI asr 80-yillari oxiri"], text: ["Каганат распался: Восточный (центр — Отукан, Монголия) и Западный (Семиречье, Восточный Туркестан, бассейны Сырдарьи и Амударьи).", "Xoqonlik bo'lindi: Sharqiy (markazi — O'tukan, Mo'g'uliston) va G'arbiy (Yettisuv, Sharqiy Turkiston, Sirdaryo va Amudaryo havzalari)."], view: [55, 34, 110, 54], marks: [{ c: "otukan", t: ["Восточный", "Sharqiy"] }, { c: "suyab", t: ["Западный", "G'arbiy"] }] }
    ]},
    { type: "battle", title: ["Тюрки и Сасаниды против эфталитов", "Turklar va Sosoniylar eftaliylarga qarshi"], year: ["60-е гг. VI в.", "VI asr 60-yillari"], place: ["Мавераннахр", "Movarounnahr"], terrain: "steppe",
      a: { n: ["Тюрки и Сасаниды", "Turklar va Sosoniylar"], c: "gold" }, b: { n: ["Эфталиты", "Eftaliylar"], c: "turq" },
      phases: [
        { t: ["Эфталиты оказались между двумя врагами: тюрки идут с севера, Сасаниды — с юга.", "Eftaliylar ikki dushman orasida qoldi: turklar shimoldan, Sosoniylar janubdan keladi."], a: [[40, 10], [70, 10], [100, 10], [60, 84], [95, 84]], b: [[60, 45], [80, 45], [100, 45]] },
        { t: ["Тюркская конница обрушивает дождь стрел.", "Turk otliqlari o'q yomg'irini yog'diradi."], a: [[45, 24], [75, 24], [105, 24], [60, 76], [95, 76]], b: [[60, 45], [80, 45], [100, 45]], fx: "arrowsA" },
        { t: ["Удар с двух сторон — войско эфталитов окружено.", "Ikki tomondan zarba — eftaliylar qo'shini qurshovda."], a: [[58, 36], [80, 36], [100, 36], [66, 56], [94, 56]], b: [[62, 46], [80, 46], [98, 46]], fx: "clash" },
        { t: ["Держава эфталитов пала. Север Амударьи — тюркам, юг — Сасанидам.", "Eftaliylar davlati quladi. Amudaryo shimoli — turklarga, janubi — Sosoniylarga."], a: [[60, 30], [80, 30], [100, 30], [66, 64], [94, 64]], b: [[150, 45], null, null], fx: "fleeB" }
      ]
    },
    { type: "pyramid", title: ["Общество каганата", "Xoqonlik jamiyati"], items: [
      { h: ["Каган", "Xoqon"], t: ["Верховный правитель", "Oliy hukmdor"] },
      { h: ["Ябгу (джабгу)", "Yabg'u (jabg'u)"], t: ["Предводитель союза кочевников", "Ko'chmanchilar ittifoqi boshlig'i"] },
      { h: ["Шад", "Shad"], t: ["Командир 10 000 воинов (тумена)", "10 000 askar (tuman) qo'mondoni"] },
      { h: ["Он ок эль (он ок будун)", "O'n o'q eli (o'n o'q budun)"], t: ["Союз кочевых племён", "Ko'chmanchi qabilalar ittifoqi"] },
      { h: ["Будун (кара будун)", "Budun (qora budun)"], t: ["Кочевник-скотовод, простой народ", "Ko'chmanchi chorvador, oddiy xalq"] }
    ]},
    { type: "points", title: ["Верования", "E'tiqodlar"], items: [
      { h: ["Тенгрианство", "Tangrichilik"], t: ["Вера в Небо — Тенгри.", "Osmon — Tangriga e'tiqod."] },
      { h: ["Шаманизм", "Shamanizm"], t: ["Вера в духов и души; шаманов тюрки называли «кам».", "Ruhlar va jonlarga ishonch; turklar shamanni «qam» deyishgan."] },
      { h: ["Зороастризм", "Zardushtiylik"], t: ["Добрые мысли, добрые слова, добрые дела.", "Ezgu fikr, ezgu so'z, ezgu amal."] },
      { h: ["Манихейство", "Moniylik"], t: ["Борьба добра и зла; обряды — молитва, подаяние, пост.", "Ezgulik va yovuzlik kurashi; marosimlari — ibodat, sadaqa, ro'za."] },
      { h: ["Буддизм и христианство", "Buddizm va xristianlik"], t: ["Также имели последователей в каганате.", "Xoqonlikda bularning ham tarafdorlari bo'lgan."] }
    ]}
  ],
  recap: [
    { h: "552", t: ["Бумин из рода Ашина стал каганом; центр — Алтай.", "Ashina urug'idan Bumin xoqon bo'ldi; markaz — Oltoy."] },
    { h: ["Истеми", "Istami"], t: ["Поход на запад; вместе с Сасанидами разгромил эфталитов.", "G'arbga yurish; Sosoniylar bilan birga eftaliylarni yengdi."] },
    { h: ["Распад", "Bo'linish"], t: ["Конец 80-х гг. VI в.: Восточный (Отукан) и Западный (Семиречье) каганаты.", "VI asr 80-yillari oxiri: Sharqiy (O'tukan) va G'arbiy (Yettisuv) xoqonliklar."] },
    { h: ["Шад", "Shad"], t: ["Командир тумена — 10 000 воинов.", "Tuman — 10 000 askar qo'mondoni."] }
  ],
  qa: [
    { q: ["Когда и где возник Тюркский каганат?", "Turk xoqonligi qachon va qayerda vujudga kelgan?"], a: ["В середине VI века на Алтае и в Южной Сибири.", "VI asr o'rtalarida Oltoy va Janubiy Sibirda."] },
    { q: ["Кто был первым каганом и когда?", "Birinchi xoqon kim va qachon bo'lgan?"], a: ["Бумин из рода Ашина, в 552 году.", "Ashina urug'idan Bumin, 552-yilda."] },
    { q: ["Что означает этноним «тюрк»?", "«Turk» etnonimi nimani anglatadi?"], a: ["Сильный, крепкий и честный.", "Kuchli, mustahkam va halol."] },
    { q: ["Кто возглавил поход на запад?", "G'arbga yurishni kim boshqargan?"], a: ["Истеми-каган.", "Istami xoqon."] },
    { q: ["Какая река стала границей тюрков и Сасанидов?", "Qaysi daryo turklar va Sosoniylar chegarasi bo'ldi?"], a: ["Амударья.", "Amudaryo."] },
    { q: ["На какие части распался каганат?", "Xoqonlik qanday qismlarga bo'lingan?"], a: ["Восточный (центр Отукан) и Западный (Семиречье).", "Sharqiy (markazi O'tukan) va G'arbiy (Yettisuv)."] },
    { q: ["Кто такой шад?", "Shad kim?"], a: ["Командир 10 000 воинов (тумена).", "10 000 askar (tuman) qo'mondoni."] }
  ],
  quiz: [
    { q: ["Первый каган и год?", "Birinchi xoqon va yili?"], o: [["Истеми, 550", "Istami, 550"], ["Бумин, 552", "Bumin, 552"], ["Хосров I, 554", "Xusrav I, 554"], ["Тун Ябгу, 618", "Tun Yabg'u, 618"]], a: 1 },
    { q: ["Центр Тюркского каганата?", "Turk xoqonligi markazi?"], o: [["Южная Сибирь", "Janubiy Sibir"], ["Алтай", "Oltoy"], ["Монголия", "Mo'g'uliston"], ["Согд", "So'g'd"]], a: 1 },
    { q: ["С кем в союзе тюрки разгромили эфталитов?", "Turklar kim bilan ittifoqda eftaliylarni yengdi?"], o: [["С Византией", "Vizantiya"], ["С Китаем", "Xitoy"], ["С Сасанидами", "Sosoniylar"], ["С арабами", "Arablar"]], a: 2 },
    { q: ["Кто женился на дочери Истеми?", "Istamining qiziga kim uylangan?"], o: [["Пероз", "Peroz"], ["Хосров I Ануширван", "Xusrav I Anushirvon"], ["Бумин", "Bumin"], ["Кидар", "Kidar"]], a: 1 },
    { q: ["Предводитель союза кочевников?", "Ko'chmanchilar ittifoqi boshlig'i?"], o: [["Каган", "Xoqon"], ["Шад", "Shad"], ["Будун", "Budun"], ["Ябгу", "Yabg'u"]], a: 3 },
    { q: ["Как тюрки называли шаманов?", "Turklar shamanlarni qanday atashgan?"], o: [["Ябгу", "Yabg'u"], ["Будун", "Budun"], ["Кам", "Qam"], ["Шад", "Shad"]], a: 2 },
    { q: ["Принцип зороастризма?", "Zardushtiylik tamoyili?"], o: [["Добрые мысли, слова, дела", "Ezgu fikr, so'z, amal"], ["Вера в духов", "Ruhlarga ishonch"], ["Вера в Тенгри", "Tangriga e'tiqod"], ["Пост и подаяние", "Ro'za va sadaqa"]], a: 0 },
    { q: ["Центр Восточного каганата?", "Sharqiy xoqonlik markazi?"], o: [["Суяб", "Suyab"], ["Отукан", "O'tukan"], ["Бешбалык", "Beshbaliq"], ["Самарканд", "Samarqand"]], a: 1 }
  ],
  cards: [
    { f: ["Каган", "Xoqon"], b: ["Верховный правитель тюрков", "Turklarning oliy hukmdori"] },
    { f: ["Ябгу", "Yabg'u"], b: ["Предводитель союза кочевников", "Ko'chmanchilar ittifoqi boshlig'i"] },
    { f: ["Шад", "Shad"], b: ["Командир тумена — 10 000 воинов", "Tuman — 10 000 askar qo'mondoni"] },
    { f: ["Будун", "Budun"], b: ["Кочевник-скотовод, простой народ", "Ko'chmanchi chorvador, oddiy xalq"] },
    { f: ["Тенгри", "Tangri"], b: ["Небо — главное божество тюрков", "Osmon — turklarning bosh xudosi"] },
    { f: ["Кам", "Qam"], b: ["Шаман у тюрков", "Turklarda shaman"] }
  ],
  homework: ["Нарисовать «лестницу власти» Тюркского каганата и объяснить каждую ступень.", "Turk xoqonligining «hokimiyat zinapoyasi»ni chizing va har bir pog'onani tushuntiring."]
},
{
  id: 7, num: "10–11",
  title: ["Западный Тюркский каганат", "G'arbiy Turk xoqonligi"],
  sub: ["Реформы Тун Ябгу", "Tun Yabg'u islohotlari"],
  slides: [
    { type: "person", name: ["Тун Ябгу-каган", "Tun Yabg'u xoqon"], years: "618–630", role: ["Правитель Западного Тюркского каганата, реформатор", "G'arbiy Turk xoqonligi hukmdori, islohotchi"], look: { hat: "fur", beard: "short", robe: "#7a2a1c", hatColor: "#2b5d3a" }, facts: [
      ["Местным правителям присвоил титул «ябгу».", "Mahalliy hukmdorlarga «yabg'u» unvonini berdi."],
      ["Для контроля над ними назначал своих наместников — тудунов.", "Ularni nazorat qilish uchun o'z noiblari — tudunlarni tayinladi."],
      ["Перенёс ставку в район Мингбулака близ Чача.", "Qarorgohini Choch yaqinidagi Mingbuloq hududiga ko'chirdi."],
      ["Центральные города каганата — Суяб и Бешбалык.", "Xoqonlikning markaziy shaharlari — Suyab va Beshbaliq."]
    ]},
    { type: "points", title: ["Задачи верховной власти", "Oliy hokimiyat vazifalari"], items: [
      { h: ["Порядок", "Tartib"], t: ["Поддержание порядка в государстве.", "Davlatda tartibni saqlash."] },
      { h: ["Границы", "Chegaralar"], t: ["Расширение и защита границ.", "Chegaralarni kengaytirish va himoya qilish."] },
      { h: ["Налоги", "Soliqlar"], t: ["Сбор налогов с подвластных земель.", "Tobe yerlardan soliq yig'ish."] },
      { h: ["Торговля и дипломатия", "Savdo va diplomatiya"], t: ["Внутренняя и внешняя торговля, отношения с соседями.", "Ichki va tashqi savdo, qo'shnilar bilan aloqalar."] }
    ]},
    { type: "map", title: ["Титулы местных правителей", "Mahalliy hukmdorlar unvonlari"], view: [57, 35, 76, 45], steps: [
      { year: ["Согд и Фергана", "So'g'd va Farg'ona"], text: ["Правители Согда и Ферганы носили титул «ихшид».", "So'g'd va Farg'ona hukmdorlari «ixshid» unvonini olgan."], marks: [{ c: "samarqand", t: ["Ихшид", "Ixshid"] }, { c: "quva", t: ["Ихшид", "Ixshid"] }] },
      { year: ["Бухара и Кеш", "Buxoro va Kesh"], text: ["Бухара — «худот» (бухархудат), Кеш — «ихрид».", "Buxoro — «xudot» (buxorxudot), Kesh — «ixrid»."], marks: [{ c: "buxoro", t: ["Худот", "Xudot"] }, { c: "kesh", t: ["Ихрид", "Ixrid"] }], keep: true },
      { year: ["Чач и Уструшана", "Choch va Ustrushona"], text: ["Чач — «тудун», Уструшана — «афшин».", "Choch — «tudun», Ustrushona — «afshin»."], marks: [{ c: "toshkent", t: ["Тудун", "Tudun"] }, { c: "panjikent", t: ["Афшин (Уструшана)", "Afshin (Ustrushona)"] }] },
      { year: ["Хорезм и Тохаристан", "Xorazm va Toxariston"], text: ["Хорезм — «хорезмшах», Тохаристан — «маликшах».", "Xorazm — «xorazmshoh», Toxariston — «malikshoh»."], view: [55, 34, 72, 45], marks: [{ c: "urganch", t: ["Хорезмшах", "Xorazmshoh"] }, { c: "balx", t: ["Маликшах", "Malikshoh"] }] }
    ]},
    { type: "points", title: ["Богатства и торговля", "Boyliklar va savdo"], items: [
      { h: ["Согд и Фергана", "So'g'd va Farg'ona"], t: ["Добывали золото, железо и медь.", "Oltin, temir va mis qazib olingan."] },
      { h: ["Илак", "Iloq"], t: ["Свинец, серебро и золото.", "Qo'rg'oshin, kumush va oltin."] },
      { h: ["Шахрисабз", "Shahrisabz"], t: ["Соль и полудрагоценные камни.", "Tuz va qimmatbaho toshlar."] },
      { h: ["Китай", "Xitoy"], t: ["В I половине VII в. 9 раз отправляли послов; купцы Бухары, Самарканда, Иштихана, Уструшаны.", "VII asr 1-yarmida 9 marta elchi yuborilgan; Buxoro, Samarqand, Ishtixon, Ustrushona savdogarlari."] }
    ]},
    { type: "battle", title: ["Восстание Абруя", "Abruy qo'zg'aloni"], year: "585–586", place: ["Бухара", "Buxoro"], terrain: "city",
      a: { n: ["Войско кагана (Шери Кишвар)", "Xoqon qo'shini (Sheri Kishvar)"], c: "gold" }, b: { n: ["Восставшие (Абруй)", "Qo'zg'olonchilar (Abruy)"], c: "red", k: "inf" },
      phases: [
        { t: ["Из-за гнёта дехкан в Бухаре вспыхнуло восстание под руководством Абруя.", "Dehqonlar zulmi sabab Buxoroda Abruy boshchiligida qo'zg'olon ko'tarildi."], a: [[10, 20], [10, 45], [10, 70]], b: [[115, 32], [115, 50], [108, 62]] },
        { t: ["Знатные дехкане бежали в Туркестан и Тараз и просили помощи у кагана.", "Zodagon dehqonlar Turkiston va Tarozga qochib, xoqondan yordam so'radi."], a: [[30, 20], [30, 45], [30, 70]], b: [[110, 32], [110, 50], [104, 62]] },
        { t: ["Каган Карачурин послал сына — Шери Кишвара — с войском.", "Qorachurin xoqon o'g'li — Sheri Kishvarni qo'shin bilan yubordi."], a: [[75, 26], [75, 45], [75, 64]], b: [[104, 32], [104, 50], [100, 62]], fx: "arrowsA" },
        { t: ["Восстание подавлено, власть дехкан восстановлена.", "Qo'zg'olon bostirildi, dehqonlar hokimiyati tiklandi."], a: [[100, 30], [100, 46], [100, 62]], b: [[150, 80], null, null], fx: "clash" }
      ]
    },
    { type: "points", title: ["Письменность", "Yozuv"], items: [
      { h: ["Древнетюркские руны", "Qadimgi turkiy run yozuvi"], t: ["Памятники Бильге-кагана и Кюль-тегина.", "Bilga xoqon va Kul tegin bitiktoshlari."] },
      { h: ["Согдийское письмо", "So'g'd yozuvi"], t: ["Широко использовалось купцами по всему Шёлковому пути.", "Butun Ipak yo'lida savdogarlar keng foydalangan."] },
      { h: ["Хорезмийское письмо", "Xorazm yozuvi"], t: ["Собственная письменность Хорезма.", "Xorazmning o'z yozuvi."] }
    ]}
  ],
  recap: [
    { h: ["Тун Ябгу", "Tun Yabg'u"], t: ["Реформы: местным правителям — титул ябгу, контроль — через тудунов.", "Islohotlar: mahalliy hukmdorlarga yabg'u unvoni, nazorat — tudunlar orqali."] },
    { h: ["Суяб и Бешбалык", "Suyab va Beshbaliq"], t: ["Центральные города Западного каганата.", "G'arbiy xoqonlikning markaziy shaharlari."] },
    { h: ["Титулы", "Unvonlar"], t: ["Ихшид — Согд и Фергана; худот — Бухара; афшин — Уструшана; тудун — Чач.", "Ixshid — So'g'd va Farg'ona; xudot — Buxoro; afshin — Ustrushona; tudun — Choch."] },
    { h: "585–586", t: ["Восстание Абруя в Бухаре против гнёта дехкан.", "Buxoroda dehqonlar zulmiga qarshi Abruy qo'zg'oloni."] }
  ],
  qa: [
    { q: ["Кто провёл реформы в Западном каганате?", "G'arbiy xoqonlikda islohotlarni kim o'tkazgan?"], a: ["Тун Ябгу-каган.", "Tun Yabg'u xoqon."] },
    { q: ["Кто такие тудуны?", "Tudunlar kimlar?"], a: ["Наместники кагана, контролировавшие местных правителей.", "Mahalliy hukmdorlarni nazorat qilgan xoqon noiblari."] },
    { q: ["Какие города были центральными в каганате?", "Xoqonlikning markaziy shaharlari qaysilar?"], a: ["Суяб и Бешбалык.", "Suyab va Beshbaliq."] },
    { q: ["Какой титул был у правителей Согда и Ферганы?", "So'g'd va Farg'ona hukmdorlarining unvoni qanday?"], a: ["Ихшид.", "Ixshid."] },
    { q: ["Какой титул был у правителя Бухары?", "Buxoro hukmdorining unvoni qanday?"], a: ["Худот (бухархудат).", "Xudot (buxorxudot)."] },
    { q: ["Сколько раз отправляли послов в Китай?", "Xitoyga necha marta elchi yuborilgan?"], a: ["9 раз.", "9 marta."] },
    { q: ["Когда, где и почему произошло восстание Абруя?", "Abruy qo'zg'aloni qachon, qayerda va nima sababdan bo'lgan?"], a: ["В 585–586 гг. в Бухаре, из-за гнёта дехкан.", "585–586-yillarda Buxoroda, dehqonlar zulmi sababli."] },
    { q: ["Кто подавил восстание Абруя?", "Abruy qo'zg'alonini kim bostirgan?"], a: ["Шери Кишвар, сын кагана Карачурина.", "Qorachurin xoqonning o'g'li Sheri Kishvar."] }
  ],
  quiz: [
    { q: ["Какой титул Тун Ябгу дал местным правителям?", "Tun Yabg'u mahalliy hukmdorlarga qanday unvon bergan?"], o: [["Каган", "Xoqon"], ["Ябгу", "Yabg'u"], ["Хорезмшах", "Xorazmshoh"], ["Маликшах", "Malikshoh"]], a: 1 },
    { q: ["Центральные города каганата?", "Xoqonlikning markaziy shaharlari?"], o: [["Бухара и Самарканд", "Buxoro va Samarqand"], ["Суяб и Бешбалык", "Suyab va Beshbaliq"], ["Термез и Пенджикент", "Termiz va Panjikent"], ["Кеш и Чач", "Kesh va Choch"]], a: 1 },
    { q: ["Титул правителя Тохаристана?", "Toxariston hukmdori unvoni?"], o: [["Хорезмшах", "Xorazmshoh"], ["Маликшах", "Malikshoh"], ["Афшин", "Afshin"], ["Тудун", "Tudun"]], a: 1 },
    { q: ["Титул правителя Кеша?", "Kesh hukmdori unvoni?"], o: [["Худот", "Xudot"], ["Афшин", "Afshin"], ["Ихрид", "Ixrid"], ["Тудун", "Tudun"]], a: 2 },
    { q: ["Титул правителя Уструшаны?", "Ustrushona hukmdori unvoni?"], o: [["Тудун", "Tudun"], ["Афшин", "Afshin"], ["Ихшид", "Ixshid"], ["Маликшах", "Malikshoh"]], a: 1 },
    { q: ["Чьи купцы занимали самое высокое положение?", "Qaysi savdogarlar eng yuqori mavqega ega bo'lgan?"], o: [["Хорезма", "Xorazm"], ["Согда", "So'g'd"], ["Тохаристана", "Toxariston"], ["Индии", "Hindiston"]], a: 1 },
    { q: ["Годы восстания Абруя?", "Abruy qo'zg'aloni yillari?"], o: ["580–581", "585–586", "590–591", "595–596"], a: 1 },
    { q: ["Куда бежали дехкане во время восстания?", "Qo'zg'olon paytida dehqonlar qayerga qochgan?"], o: [["В Хорезм и Согд", "Xorazm va So'g'dga"], ["В Туркестан и Тараз", "Turkiston va Tarozga"], ["В Китай", "Xitoyga"], ["В Балх", "Balxga"]], a: 1 }
  ],
  cards: [
    { f: ["Тудун", "Tudun"], b: ["Наместник кагана; также титул правителя Чача", "Xoqon noibi; Choch hukmdori unvoni ham"] },
    { f: ["Ихшид", "Ixshid"], b: ["Титул правителей Согда и Ферганы", "So'g'd va Farg'ona hukmdorlari unvoni"] },
    { f: ["Худот", "Xudot"], b: ["Титул правителя Бухары", "Buxoro hukmdori unvoni"] },
    { f: ["Афшин", "Afshin"], b: ["Титул правителя Уструшаны", "Ustrushona hukmdori unvoni"] },
    { f: ["Маликшах", "Malikshoh"], b: ["Титул правителя Тохаристана", "Toxariston hukmdori unvoni"] },
    { f: ["Ихрид", "Ixrid"], b: ["Титул правителя Кеша", "Kesh hukmdori unvoni"] }
  ],
  match: [[["Согд", "So'g'd"], ["Ихшид", "Ixshid"]], [["Бухара", "Buxoro"], ["Худот", "Xudot"]], [["Кеш", "Kesh"], ["Ихрид", "Ixrid"]], [["Чач", "Choch"], ["Тудун", "Tudun"]], [["Уструшана", "Ustrushona"], ["Афшин", "Afshin"]], [["Тохаристан", "Toxariston"], ["Маликшах", "Malikshoh"]]],
  order: [["Распад Тюркского каганата", "Turk xoqonligining bo'linishi"], ["Восстание Абруя (585–586)", "Abruy qo'zg'aloni (585–586)"], ["Реформы Тун Ябгу (618–630)", "Tun Yabg'u islohotlari (618–630)"], ["Расширение связей с Китаем (VII в.)", "Xitoy bilan aloqalar kengayishi (VII asr)"]],
  homework: ["Составить таблицу «Область — титул правителя — богатства». Выучить титулы.", "«Viloyat — hukmdor unvoni — boyliklari» jadvalini tuzing. Unvonlarni yodlang."]
}
);
