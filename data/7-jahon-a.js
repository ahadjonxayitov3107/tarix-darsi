COURSES["7-jahon"].topics.push(
{
  id: 1, num: "1",
  title: ["Германские племена и Римская империя", "German qabilalari va Rim imperiyasi"],
  sub: ["Как закончилась Античность и началось Средневековье", "Antik davr qanday tugab, O'rta asrlar boshlandi"],
  slides: [
    { type: "points", title: ["Что такое Средневековье", "O'rta asrlar nima"], items: [
      { h: ["Рамки", "Chegaralari"], t: ["Конец V – конец XV века.", "V asr oxiri – XV asr oxiri."] },
      { h: ["Феодалы и крестьяне", "Feodallar va dehqonlar"], t: ["Земля стала наследственной собственностью крупных владельцев; крестьяне зависели от них.", "Yer yirik egalarning merosiy mulkiga aylandi; dehqonlar ularga qaram bo'ldi."] },
      { h: ["Источники", "Manbalar"], t: ["Вещественные (оружие, монеты, здания) и письменные (летописи, указы, записки послов).", "Ashyoviy (qurol, tanga, binolar) va yozma (yilnomalar, farmonlar, elchilar xotiralari)."] },
      { h: ["Книгопечатание", "Kitob bosish"], t: ["В Китае — с XI века, в Европе — с XV века.", "Xitoyda — XI asrdan, Yevropada — XV asrdan."] }
    ]},
    { type: "points", title: ["Германцы", "Germanlar"], items: [
      { h: ["Где жили", "Qayerda yashagan"], t: ["На севере Европы, у Рейна и Эльбы. О них писали Юлий Цезарь и Тацит.", "Yevropa shimolida, Reyn va Elba bo'yida. Ular haqida Yuliy Sezar va Tatsit yozgan."] },
      { h: ["Хозяйство", "Xo'jalik"], t: ["Земледелие, скотоводство, охота; ремёсла; торговали с Римом янтарём, кожей и скотом.", "Dehqonchilik, chorvachilik, ovchilik; hunarlar; Rim bilan qahrabo, teri va chorva savdosi."] },
      { h: ["Власть", "Hokimiyat"], t: ["Вождь — конунг, главное решало народное собрание. В IV–V вв. — союзы алеманнов, готов, франков.", "Boshliq — konung, asosiy masalalarni xalq yig'ini hal qilgan. IV–V asrlarda — alemann, got, frank ittifoqlari."] }
    ]},
    { type: "map", title: ["Падение Западной Римской империи", "G'arbiy Rim imperiyasining qulashi"], view: [-10, 30, 40, 58], steps: [
      { year: "395", text: ["Римская империя разделилась на Западную (Рим) и Восточную (Константинополь).", "Rim imperiyasi G'arbiy (Rim) va Sharqiy (Konstantinopol) qismlarga bo'lindi."], marks: [{ c: "rim", t: ["Запад", "G'arb"] }, { c: "konstantinopol", t: ["Восток", "Sharq"] }] },
      { year: "410", text: ["Вестготы во главе с Аларихом захватили Рим.", "Alarix boshchiligidagi vestgotlar Rimni egalladi."], color: "red", routes: [["konstantinopol", "ravenna", "rim"]], battles: [{ c: "rim", t: "410" }] },
      { year: ["V в.", "V asr"], text: ["Великое переселение народов: варварские королевства — вестготы и франки в Галлии, вандалы в Африке, остготы в Италии, англосаксы в Британии.", "Xalqlarning buyuk ko'chishi: varvar qirolliklari — Galliyada vestgot va franklar, Afrikada vandallar, Italiyada ostgotlar, Britaniyada anglosakslar."], color: "red", routes: [["axen", "parij", "puatye"], { p: ["praga", "ravenna"], color: "red" }, { p: ["axen", "london"], color: "red" }] },
      { year: "476", text: ["Вождь Одоакр сверг последнего императора Ромула Августула — конец Западной Римской империи.", "Sarkarda Odoakr oxirgi imperator Romul Avgustulni taxtdan tushirdi — G'arbiy Rim imperiyasi tugadi."], marks: [{ c: "ravenna", t: "476" }] },
      { year: ["Остготы", "Ostgotlar"], text: ["Король Теодорих правил из Равенны и берёг римскую культуру; его советник — философ Боэций.", "Qirol Teodorix Ravennadan boshqarib, Rim madaniyatini asragan; maslahatchisi — faylasuf Boetsiy."], marks: [{ c: "ravenna", t: ["Теодорих", "Teodorix"] }] }
    ]}
  ],
  recap: [
    { h: "476", t: ["Падение Западной Римской империи — начало Средневековья.", "G'arbiy Rim imperiyasining qulashi — O'rta asrlar boshlanishi."] },
    { h: "395", t: ["Раздел Римской империи на Западную и Восточную.", "Rim imperiyasining G'arbiy va Sharqiy qismlarga bo'linishi."] },
    { h: "410", t: ["Аларих с вестготами взял Рим.", "Alarix vestgotlar bilan Rimni oldi."] },
    { h: ["Конунг", "Konung"], t: ["Вождь германского племени.", "German qabilasi boshlig'i."] }
  ],
  qa: [
    { q: ["Каковы рамки Средневековья?", "O'rta asrlar qaysi davrni qamraydi?"], a: ["Конец V – конец XV века.", "V asr oxiri – XV asr oxiri."] },
    { q: ["Где жили германцы?", "Germanlar qayerda yashagan?"], a: ["На севере Европы, у Рейна и Эльбы.", "Yevropa shimolida, Reyn va Elba bo'yida."] },
    { q: ["Кто писал о германцах в древности?", "Qadimda germanlar haqida kim yozgan?"], a: ["Юлий Цезарь и Тацит.", "Yuliy Sezar va Tatsit."] },
    { q: ["Что случилось в 410 году?", "410-yilda nima bo'ldi?"], a: ["Вестготы во главе с Аларихом захватили Рим.", "Alarix boshchiligidagi vestgotlar Rimni egalladi."] },
    { q: ["Кто сверг последнего западного императора?", "Oxirgi g'arbiy imperatorni kim ag'dargan?"], a: ["Одоакр в 476 году.", "476-yilda Odoakr."] },
    { q: ["Какова столица остготов?", "Ostgotlar poytaxti qaysi?"], a: ["Равенна.", "Ravenna."] }
  ],
  quiz: [
    { q: ["Год падения Западной Римской империи?", "G'arbiy Rim imperiyasi qulagan yil?"], o: ["395", "410", "476", "800"], a: 2 },
    { q: ["Как назывался вождь германцев?", "German boshlig'i qanday atalgan?"], o: [["Конунг", "Konung"], ["Каган", "Xoqon"], ["Василевс", "Basilevs"], ["Шах", "Shoh"]], a: 0 },
    { q: ["Кто захватил Рим в 410 году?", "410-yilda Rimni kim egallagan?"], o: [["Франки", "Franklar"], ["Вестготы", "Vestgotlar"], ["Вандалы", "Vandallar"], ["Гунны", "Hunlar"]], a: 1 },
    { q: ["Где обосновались вандалы?", "Vandallar qayerda o'rnashgan?"], o: [["В Британии", "Britaniyada"], ["В Северной Африке", "Shimoliy Afrikada"], ["В Италии", "Italiyada"], ["В Галлии", "Galliyada"]], a: 1 },
    { q: ["Советник Теодориха?", "Teodorix maslahatchisi?"], o: [["Тацит", "Tatsit"], ["Боэций", "Boetsiy"], ["Алкуин", "Alkuin"], ["Одоакр", "Odoakr"]], a: 1 },
    { q: ["Где раньше всего начали печатать книги?", "Kitob bosish eng avval qayerda boshlangan?"], o: [["В Европе", "Yevropada"], ["В Китае", "Xitoyda"], ["В Индии", "Hindistonda"], ["В Византии", "Vizantiyada"]], a: 1 }
  ],
  cards: [
    { f: ["Феодал", "Feodal"], b: ["Крупный землевладелец", "Yirik yer egasi"] },
    { f: ["Конунг", "Konung"], b: ["Вождь германского племени", "German qabilasi boshlig'i"] },
    { f: ["Одоакр", "Odoakr"], b: ["Сверг последнего императора Запада (476)", "G'arbning oxirgi imperatorini ag'dargan (476)"] },
    { f: ["Аларих", "Alarix"], b: ["Вождь вестготов, взял Рим (410)", "Vestgotlar boshlig'i, Rimni olgan (410)"] },
    { f: ["Теодорих", "Teodorix"], b: ["Король остготов, столица — Равенна", "Ostgotlar qiroli, poytaxti — Ravenna"] }
  ],
  homework: ["Составить ленту времени 395 — 410 — 476. Объяснить, почему пала Западная Римская империя (3 причины).", "395 — 410 — 476 vaqt chizig'ini tuzing. G'arbiy Rim imperiyasi nega qulaganini tushuntiring (3 sabab)."]
},
{
  id: 2, num: "2–3",
  title: ["Франкское государство: от королевства к империи", "Franklar davlati: qirollikdan imperiyagacha"],
  sub: ["Хлодвиг, Карл Мартелл, Карл Великий", "Xlodvig, Karl Martell, Buyuk Karl"],
  slides: [
    { type: "timeline", title: ["Путь франков", "Franklar yo'li"], events: [
      { y: "486", t: ["Хлодвиг побеждает римлян при Суассоне", "Xlodvig Suassonda rimliklarni yengadi"] },
      { y: "496", t: ["Хлодвиг принимает христианство", "Xlodvig xristianlikni qabul qiladi"] },
      { y: "732", t: ["Карл Мартелл останавливает арабов при Пуатье", "Karl Martell Puatyeda arablarni to'xtatadi"] },
      { y: "751", t: ["Пипин Короткий — король, начало Каролингов", "Pipin Pakana — qirol, Karolinglar boshlanishi"] },
      { y: "800", t: ["Карла Великого коронуют императором", "Buyuk Karl imperator qilib toj kiydiriladi"] },
      { y: "843", t: ["Верденский договор — раздел империи", "Verden shartnomasi — imperiyaning bo'linishi"] }
    ]},
    { type: "battle", title: ["Битва при Пуатье", "Puatye jangi"], year: "732", place: ["Пуатье, Галлия", "Puatye, Galliya"], terrain: "steppe",
      a: { n: ["Франки (Карл Мартелл)", "Franklar (Karl Martell)"], c: "gold", k: "inf" }, b: { n: ["Арабы", "Arablar"], c: "green" },
      phases: [
        { t: ["Арабская конница из Испании идёт на север, к Пуатье.", "Ispaniyadan arab otliqlari shimolga, Puatye tomon yuradi."], a: [[30, 30], [30, 45], [30, 60]], b: [[140, 25], [140, 45], [140, 65], [150, 45]] },
        { t: ["Франки встают плотной стеной щитов на холме.", "Franklar tepalikda qalqonlardan zich devor bo'lib turadi."], a: [[45, 30], [45, 45], [45, 60]], b: [[100, 25], [100, 45], [100, 65], [112, 45]] },
        { t: ["Атаки арабской конницы разбиваются о строй франков.", "Arab otliqlarining hujumlari franklar safiga urilib, sinadi."], a: [[50, 30], [50, 45], [50, 60]], b: [[62, 28], [62, 45], [62, 62], [75, 45]], fx: "clash" },
        { t: ["Арабы отступают. Карла прозвали «Мартелл» — «Молот».", "Arablar chekinadi. Karlni «Martell» — «Bolg'a» deb atashdi."], a: [[75, 30], [75, 45], [75, 60]], b: [[150, 20], [150, 70], null, null], fx: "fleeB" }
      ]
    },
    { type: "person", name: ["Карл Великий", "Buyuk Karl"], years: "768–814", role: ["Король франков, с 800 года — император", "Franklar qiroli, 800-yildan — imperator"], look: { hat: "crown", beard: "long", robe: "#1d4d7a", robe2: "#c9a227", skin: "light", hair: "#d8d2c4", beardColor: "#e6e0d2", old: true }, facts: [
      ["Совершил 53 похода: против лангобардов, саксов, арабов Испании.", "53 ta yurish qilgan: langobardlar, sakslar, Ispaniya arablariga qarshi."],
      ["Его империя почти равнялась Западной Римской; столица — Ахен.", "Imperiyasi deyarli G'arbiy Rim bilan teng; poytaxti — Axen."],
      ["В 800 году папа Лев III короновал его императором.", "800-yilda papa Lev III unga imperator tojini kiydirdi."],
      ["Управлял через герцогов, графов и маркграфов (охраняли границы).", "Gersog, graf va markgraflar (chegara qo'riqchilari) orqali boshqargan."]
    ]},
    { type: "map", title: ["Империя и её раздел", "Imperiya va uning bo'linishi"], view: [-8, 38, 22, 56], steps: [
      { year: "486", text: ["Хлодвиг из рода Меровингов разбил римлян при Суассоне и создал королевство в Северной Галлии.", "Merovinglar urug'idan Xlodvig Suassonda rimliklarni yengib, Shimoliy Galliyada qirollik tuzdi."], color: "gold", battles: [{ c: "suasson", t: "486" }] },
      { year: "800", text: ["Карл Великий — император. Столица — Ахен.", "Buyuk Karl — imperator. Poytaxt — Axen."], color: "gold", routes: [["axen", "rim"]], marks: [{ c: "axen", t: ["Столица", "Poytaxt"] }, { c: "rim", t: ["Коронация", "Toj kiyish"] }] },
      { year: "843", text: ["По Верденскому договору внуки Карла поделили империю: Западное королевство (Франция), Восточное (Германия) и Срединное (Италия).", "Verden shartnomasiga ko'ra Karlning nabiralari imperiyani bo'lishdi: G'arbiy qirollik (Fransiya), Sharqiy (Germaniya) va O'rta (Italiya)."], marks: [{ c: "verden", t: "843" }, { c: "parij", t: ["Франция", "Fransiya"] }, { c: "praga", t: ["Германия", "Germaniya"] }, { c: "rim", t: ["Италия", "Italiya"] }] }
    ]},
    { type: "points", title: ["Важные реформы", "Muhim islohotlar"], items: [
      { h: ["«Салическая правда»", "«Salik haqiqati»"], t: ["Первый свод законов франков на латыни: штрафы за преступления, земля — по мужской линии.", "Franklarning lotincha ilk qonunlar to'plami: jinoyat uchun jarima, yer — erkak avlodga."] },
      { h: ["Бенефиций", "Benefitsiy"], t: ["Карл Мартелл давал землю за военную службу. Позже такие земли стали наследственными — феодами.", "Karl Martell harbiy xizmat uchun yer bergan. Keyinchalik bunday yerlar merosiy — feodga aylandi."] },
      { h: ["Папская область (756)", "Papa viloyati (756)"], t: ["Пипин Короткий подарил папе земли в Италии.", "Pipin Pakana papaga Italiyadagi yerlarni hadya qildi."] }
    ]}
  ],
  recap: [
    { h: ["Хлодвиг", "Xlodvig"], t: ["Основатель королевства франков; 486 — Суассон, 496 — крещение.", "Franklar qirolligi asoschisi; 486 — Suasson, 496 — cho'qinish."] },
    { h: "732", t: ["Пуатье: Карл Мартелл остановил арабов.", "Puatye: Karl Martell arablarni to'xtatdi."] },
    { h: "800", t: ["Карл Великий стал императором.", "Buyuk Karl imperator bo'ldi."] },
    { h: "843", t: ["Верденский договор — три королевства.", "Verden shartnomasi — uch qirollik."] }
  ],
  qa: [
    { q: ["Кто основал Франкское королевство?", "Franklar qirolligiga kim asos solgan?"], a: ["Хлодвиг из династии Меровингов.", "Merovinglar sulolasidan Xlodvig."] },
    { q: ["Что такое «Салическая правда»?", "«Salik haqiqati» nima?"], a: ["Первый свод законов франков.", "Franklarning birinchi qonunlar to'plami."] },
    { q: ["Почему Карла прозвали «Мартелл»?", "Nega Karlni «Martell» deb atashgan?"], a: ["«Молот» — за победу над арабами при Пуатье (732).", "«Bolg'a» — Puatyedagi arablar ustidan g'alabasi uchun (732)."] },
    { q: ["Что такое бенефиций?", "Benefitsiy nima?"], a: ["Земля, выдаваемая за военную службу.", "Harbiy xizmat uchun beriladigan yer."] },
    { q: ["Кто и когда короновал Карла Великого?", "Buyuk Karlga kim va qachon toj kiydirgan?"], a: ["Папа Лев III в 800 году.", "Papa Lev III, 800-yilda."] },
    { q: ["Что решил Верденский договор?", "Verden shartnomasi nimani hal qildi?"], a: ["Раздел империи на три королевства (843).", "Imperiyani uch qirollikka bo'lish (843)."] }
  ],
  quiz: [
    { q: ["Династия Хлодвига?", "Xlodvig sulolasi?"], o: [["Каролинги", "Karolinglar"], ["Меровинги", "Merovinglar"], ["Капетинги", "Kapetinglar"], ["Штауфены", "Shtaufenlar"]], a: 1 },
    { q: ["Когда Хлодвиг принял христианство?", "Xlodvig xristianlikni qachon qabul qilgan?"], o: ["476", "486", "496", "511"], a: 2 },
    { q: ["Кто основал династию Каролингов?", "Karolinglar sulolasiga kim asos solgan?"], o: [["Карл Мартелл", "Karl Martell"], ["Пипин Короткий", "Pipin Pakana"], ["Карл Великий", "Buyuk Karl"], ["Хлодвиг", "Xlodvig"]], a: 1 },
    { q: ["Столица Карла Великого?", "Buyuk Karl poytaxti?"], o: [["Париж", "Parij"], ["Рим", "Rim"], ["Ахен", "Axen"], ["Равенна", "Ravenna"]], a: 2 },
    { q: ["Сколько походов совершил Карл Великий?", "Buyuk Karl nechta yurish qilgan?"], o: ["12", "25", "53", "100"], a: 2 },
    { q: ["Кто охранял границы империи?", "Imperiya chegaralarini kim qo'riqlagan?"], o: [["Герцоги", "Gersoglar"], ["Графы", "Graflar"], ["Маркграфы", "Markgraflar"], ["Епископы", "Episkoplar"]], a: 2 },
    { q: ["Династия Франции с 987 года?", "987-yildan Fransiya sulolasi?"], o: [["Капетинги", "Kapetinglar"], ["Меровинги", "Merovinglar"], ["Каролинги", "Karolinglar"], ["Тюдоры", "Tyudorlar"]], a: 0 }
  ],
  cards: [
    { f: ["Хлодвиг", "Xlodvig"], b: ["Основатель Франкского королевства", "Franklar qirolligi asoschisi"] },
    { f: ["Карл Мартелл", "Karl Martell"], b: ["«Молот», победитель при Пуатье", "«Bolg'a», Puatye g'olibi"] },
    { f: ["Бенефиций", "Benefitsiy"], b: ["Земля за военную службу", "Harbiy xizmat uchun yer"] },
    { f: ["Феод", "Feod"], b: ["Наследственное земельное владение", "Merosiy yer mulki"] },
    { f: ["Карл Великий", "Buyuk Karl"], b: ["Император с 800 г., столица Ахен", "800-yildan imperator, poytaxti Axen"] },
    { f: ["Верденский договор", "Verden shartnomasi"], b: ["843 — раздел империи", "843 — imperiyaning bo'linishi"] }
  ],
  homework: ["Составить таблицу «Три правителя франков»: Хлодвиг, Карл Мартелл, Карл Великий — годы и главные дела.", "«Franklarning uch hukmdori» jadvalini tuzing: Xlodvig, Karl Martell, Buyuk Karl — yillari va asosiy ishlari."]
},
{
  id: 3, num: "4",
  title: ["От Британии к Англии", "Britaniyadan Angliyaga"],
  sub: ["Римляне, англосаксы, викинги, норманны", "Rimliklar, anglosakslar, vikinglar, normanlar"],
  slides: [
    { type: "timeline", title: ["История острова", "Orol tarixi"], events: [
      { y: "43", t: ["Римляне захватили юг Британии, основали Лондон", "Rimliklar Britaniya janubini olib, Londonga asos soldi"] },
      { y: "407", t: ["Римские легионы покинули остров", "Rim legionlari orolni tark etdi"] },
      { y: ["V–VI вв.", "V–VI asrlar"], t: ["Вторжение англов, саксов и ютов", "Angl, sakslar va yutlar bosqini"] },
      { y: "829", t: ["Экберт Уэссекский объединил королевства — Англия", "Uesseks qiroli Ekbert qirolliklarni birlashtirdi — Angliya"] },
      { y: "871–900", t: ["Альфред Великий сдерживает викингов", "Buyuk Alfred vikinglarni to'xtatadi"] },
      { y: "1066", t: ["Нормандское завоевание", "Normanlar istilosi"] }
    ]},
    { type: "points", title: ["Англосаксы", "Anglosakslar"], items: [
      { h: ["Пришли как союзники", "Ittifoqchi bo'lib kelishgan"], t: ["Бритты позвали их против пиктов и скоттов, а англосаксы сами захватили остров.", "Brittlar ularni piktlar va skottlarga qarshi chaqirgan, ammo anglosakslar orolni o'zlari bosib oldi."] },
      { h: ["Король Артур", "Qirol Artur"], t: ["Легенда выросла из памяти о вожде, долго боровшемся с англосаксами. Круглый стол — знак равенства рыцарей.", "Afsona anglosakslarga qarshi uzoq kurashgan sarkarda xotirasidan tug'ilgan. Davra stoli — ritsarlar tengligi ramzi."] },
      { h: ["Витан", "Vitan"], t: ["«Совет мудрых» из знати: утверждал законы, судил, мог выбрать или сместить короля. Графствами управляли шерифы.", "Zodagonlardan iborat «Donolar kengashi»: qonunlarni tasdiqlagan, sud qilgan, qirolni saylab yoki ag'darishi mumkin edi. Grafliklarni sheriflar boshqargan."] }
    ]},
    { type: "person", name: ["Альфред Великий", "Buyuk Alfred"], years: "871–900", role: ["Король Уэссекса, защитник Англии от викингов", "Uesseks qiroli, Angliyani vikinglardan himoya qilgan"], look: { hat: "crown", beard: "short", robe: "#7a2a1c", skin: "light", hair: "#8a5a2b", beardColor: "#8a5a2b" }, facts: [
      ["Построил крепости, создал флот, перестроил армию.", "Qal'alar qurdi, flot tuzdi, qo'shinni qayta tashkil etdi."],
      ["Ввёл налог «датские деньги» и в 879 г. заключил договор с норманнами.", "«Daniya puli» solig'ini joriy qildi va 879-yilda normanlar bilan shartnoma tuzdi."],
      ["Начал «Англосаксонскую хронику», издал свод законов, переводил латинские книги.", "«Anglosakson yilnomasi»ni boshlatdi, qonunlar to'plamini chiqardi, lotincha kitoblarni tarjima qildi."]
    ]},
    { type: "battle", title: ["Битва при Гастингсе", "Gastings jangi"], year: "1066", place: ["Гастингс, Англия", "Gastings, Angliya"], terrain: "steppe",
      a: { n: ["Норманны (Вильгельм)", "Normanlar (Vilgelm)"], c: "red" }, b: { n: ["Англосаксы (Гарольд)", "Anglosakslar (Garold)"], c: "gold", k: "inf" },
      phases: [
        { t: ["Герцог Нормандии Вильгельм высаживается в Англии. Англосаксы стоят на холме стеной щитов.", "Normandiya gersogi Vilgelm Angliyaga tushadi. Anglosakslar tepalikda qalqon devori bo'lib turadi."], a: [[20, 30], [20, 50], [32, 40]], b: [[115, 30], [115, 45], [115, 60]] },
        { t: ["Норманнские лучники стреляют по холму.", "Norman kamonchilari tepalikka o'q uzadi."], a: [[50, 30], [50, 50], [62, 40]], b: [[110, 30], [110, 45], [110, 60]], fx: "arrowsA" },
        { t: ["Норманны притворно отступают — часть англосаксов бросается в погоню и ломает строй.", "Normanlar go'yo chekinadi — anglosakslarning bir qismi ta'qibga tashlanib, safni buzadi."], a: [[40, 30], [40, 50], [50, 40]], b: [[85, 30], [110, 45], [110, 60]] },
        { t: ["Удар конницы — король Гарольд погиб. Вильгельм Завоеватель становится королём Англии.", "Otliqlar zarbasi — qirol Garold halok bo'ldi. Vilgelm Fotih Angliya qiroli bo'ladi."], a: [[90, 30], [100, 46], [96, 60]], b: [[150, 15], null, [150, 75]], fx: "clash" }
      ]
    }
  ],
  recap: [
    { h: "43–407", t: ["Римское правление в Британии; основан Лондон.", "Britaniyada Rim hukmronligi; London asos solindi."] },
    { h: "829", t: ["Экберт объединил королевства — появилась Англия.", "Ekbert qirolliklarni birlashtirdi — Angliya paydo bo'ldi."] },
    { h: ["Альфред", "Alfred"], t: ["Остановил викингов; законы и летопись.", "Vikinglarni to'xtatdi; qonunlar va yilnoma."] },
    { h: "1066", t: ["Гастингс: Вильгельм Завоеватель.", "Gastings: Vilgelm Fotih."] }
  ],
  qa: [
    { q: ["Кто жил в Британии до римлян?", "Rimliklardan oldin Britaniyada kimlar yashagan?"], a: ["Кельты-бритты; на севере — пикты и скотты.", "Kelt-brittlar; shimolda — piktlar va skottlar."] },
    { q: ["Какие племена называют англосаксами?", "Qaysi qabilalar anglosakslar deyiladi?"], a: ["Англы, саксы и юты.", "Anglar, sakslar va yutlar."] },
    { q: ["Что такое Витан?", "Vitan nima?"], a: ["«Совет мудрых» — собрание знати при короле.", "«Donolar kengashi» — qirol huzuridagi zodagonlar yig'ini."] },
    { q: ["Кто и когда объединил англосаксонские королевства?", "Anglosakson qirolliklarini kim va qachon birlashtirgan?"], a: ["Экберт Уэссекский в 829 году.", "Uesseks qiroli Ekbert, 829-yilda."] },
    { q: ["Как называли скандинавов в Западной Европе и на Руси?", "G'arbiy Yevropa va Rusda skandinavlarni qanday atashgan?"], a: ["Норманны; на Руси — варяги.", "Normanlar; Rusda — varyaglar."] },
    { q: ["Что произошло в 1066 году?", "1066-yilda nima bo'ldi?"], a: ["Вильгельм Нормандский победил при Гастингсе и стал королём Англии.", "Normandiyalik Vilgelm Gastingsda g'alaba qilib, Angliya qiroli bo'ldi."] }
  ],
  quiz: [
    { q: ["Когда римляне покинули Британию?", "Rimliklar Britaniyani qachon tark etgan?"], o: ["43", "407", "476", "829"], a: 1 },
    { q: ["Кто основал Лондон?", "Londonga kim asos solgan?"], o: [["Англосаксы", "Anglosakslar"], ["Римляне", "Rimliklar"], ["Норманны", "Normanlar"], ["Бритты", "Brittlar"]], a: 1 },
    { q: ["Кто управлял графствами?", "Grafliklarni kim boshqargan?"], o: [["Шерифы", "Sheriflar"], ["Конунги", "Konunglar"], ["Маркграфы", "Markgraflar"], ["Тудуны", "Tudunlar"]], a: 0 },
    { q: ["Область расселения датчан в Англии?", "Angliyada daniyaliklar o'rnashgan hudud?"], o: [["Уэльс", "Uels"], ["Денло", "Denlo"], ["Бретань", "Bretan"], ["Мерсия", "Mersiya"]], a: 1 },
    { q: ["Годы правления Альфреда Великого?", "Buyuk Alfred hukmronligi yillari?"], o: ["829–871", "871–900", "1013–1035", "1154–1189"], a: 1 },
    { q: ["Кто стал королём Англии в 1066 году?", "1066-yilda Angliya qiroli kim bo'lgan?"], o: [["Канут", "Knut"], ["Альфред", "Alfred"], ["Вильгельм", "Vilgelm"], ["Генрих II", "Genrix II"]], a: 2 }
  ],
  cards: [
    { f: ["Англосаксы", "Anglosakslar"], b: ["Англы, саксы и юты", "Anglar, sakslar va yutlar"] },
    { f: ["Витан", "Vitan"], b: ["«Совет мудрых» при короле", "Qirol huzuridagi «Donolar kengashi»"] },
    { f: ["Шериф", "Sherif"], b: ["Представитель короля в графстве", "Graflikdagi qirol vakili"] },
    { f: ["Денло", "Denlo"], b: ["Область датчан в Англии", "Angliyadagi daniyaliklar hududi"] },
    { f: ["Норманны", "Normanlar"], b: ["Скандинавы-викинги", "Skandinav-vikinglar"] },
    { f: ["Вильгельм Завоеватель", "Vilgelm Fotih"], b: ["Герцог Нормандии, король Англии с 1066 г.", "Normandiya gersogi, 1066-yildan Angliya qiroli"] }
  ],
  homework: ["Составить комикс из 4 кадров: римляне — англосаксы — Альфред и викинги — Гастингс.", "4 kadrli komiks chizing: rimliklar — anglosakslar — Alfred va vikinglar — Gastings."]
},
{
  id: 4, num: "5",
  title: ["Священная Римская империя", "Muqaddas Rim imperiyasi"],
  sub: ["Оттон I и германские императоры", "Otton I va german imperatorlari"],
  slides: [
    { type: "timeline", title: ["Рождение империи", "Imperiyaning tug'ilishi"], events: [
      { y: "911", t: ["Конец Каролингов в Восточно-Франкском королевстве", "Sharqiy Frank qirolligida Karolinglar davri tugadi"] },
      { y: "919", t: ["Генрих I Птицелов избран королём — начало Германского королевства", "Genrix I Qushbegi qirol saylandi — German qirolligi boshlanishi"] },
      { y: "955", t: ["Оттон I разбил венгров на реке Лех", "Otton I Lex daryosida vengrlarni yengdi"] },
      { y: "962", t: ["Папа короновал Оттона I императором", "Papa Otton I ga imperator tojini kiydirdi"] },
      { y: "1152–1190", t: ["Фридрих I Барбаросса", "Fridrix I Barbarossa"] },
      { y: "1806", t: ["Конец Священной Римской империи", "Muqaddas Rim imperiyasining tugashi"] }
    ]},
    { type: "battle", title: ["Битва на реке Лех", "Lex daryosidagi jang"], year: "955", place: ["Река Лех, у Аугсбурга", "Lex daryosi, Augsburg yonida"], terrain: "river",
      a: { n: ["Немцы (Оттон I)", "Nemislar (Otton I)"], c: "gold" }, b: { n: ["Венгры", "Vengrlar"], c: "red" },
      phases: [
        { t: ["Венгерская лёгкая конница осаждает Аугсбург.", "Vengr yengil otliqlari Augsburgni qamal qiladi."], a: [[20, 30], [20, 45], [20, 60]], b: [[110, 25], [120, 45], [110, 65]] },
        { t: ["Венгры обстреливают немцев из луков.", "Vengrlar nemislarni kamondan o'qqa tutadi."], a: [[45, 30], [45, 45], [45, 60]], b: [[95, 25], [100, 45], [95, 65]], fx: "arrowsB" },
        { t: ["Тяжёлая конница Оттона идёт в лобовую атаку.", "Ottonning og'ir otliqlari to'g'ridan-to'g'ri hujumga o'tadi."], a: [[80, 30], [80, 45], [80, 60]], b: [[90, 28], [92, 45], [90, 62]], fx: "clash" },
        { t: ["Венгры разбиты, набеги прекратились; они перешли к оседлой жизни и приняли христианство.", "Vengrlar yengildi, bosqinlar to'xtadi; ular o'troq hayotga o'tib, xristianlikni qabul qildi."], a: [[100, 30], [100, 45], [100, 60]], b: [[150, 20], [150, 70], null], fx: "fleeB" }
      ]
    },
    { type: "person", name: ["Оттон I Великий", "Buyuk Otton I"], years: "936–973", role: ["Германский король, первый император Священной Римской империи", "German qiroli, Muqaddas Rim imperiyasining birinchi imperatori"], look: { hat: "crown", beard: "long", robe: "#5a1f6b", robe2: "#c9a227", skin: "light", hair: "#b8862b", beardColor: "#b8862b" }, facts: [
      ["Сын Генриха I Птицелова.", "Genrix I Qushbegining o'g'li."],
      ["В 955 году разгромил венгров на реке Лех.", "955-yilda Lex daryosida vengrlarni tor-mor etdi."],
      ["В 962 году в Риме папа Иоанн XII провозгласил его императором.", "962-yilda Rimda papa Ioann XII uni imperator deb e'lon qildi."]
    ]},
    { type: "points", title: ["Особенности империи", "Imperiyaning xususiyatlari"], items: [
      { h: ["«Священная»", "«Muqaddas»"], t: ["Под покровительством католической церкви. Состав — Германия и Северная Италия.", "Katolik cherkovi homiyligida. Tarkibi — Germaniya va Shimoliy Italiya."] },
      { h: ["Без столицы", "Poytaxtsiz"], t: ["Постоянной столицы не было; каждый король шёл в Италию за короной в Рим.", "Doimiy poytaxt bo'lmagan; har bir qirol toj uchun Italiyaga, Rimga borgan."] },
      { h: ["Оттоновское возрождение", "Otton uyg'onishi"], t: ["Скриптории, школы для мальчиков и девочек; учёный монах Герберт стал папой Сильвестром II.", "Skriptoriylar, o'g'il va qizlar uchun maktablar; olim rohib Gerbert papa Silvestr II bo'ldi."] },
      { h: ["Барбаросса", "Barbarossa"], t: ["Фридрих I (1152–1190) усилил империю, но его итальянские походы окончились неудачей.", "Fridrix I (1152–1190) imperiyani kuchaytirdi, ammo Italiyaga yurishlari muvaffaqiyatsiz tugadi."] }
    ]}
  ],
  recap: [
    { h: "919", t: ["Генрих I — начало Германского королевства.", "Genrix I — German qirolligi boshlanishi."] },
    { h: "955", t: ["Битва на Лехе — конец венгерских набегов.", "Lex jangi — vengr bosqinlarining tugashi."] },
    { h: "962", t: ["Оттон I — император, рождение Священной Римской империи.", "Otton I — imperator, Muqaddas Rim imperiyasining tug'ilishi."] },
    { h: "962–1806", t: ["Столько существовала империя.", "Imperiya shuncha yil mavjud bo'lgan."] }
  ],
  qa: [
    { q: ["Какой год считают датой основания Германского королевства?", "German qirolligi qaysi yil asos solingan deb hisoblanadi?"], a: ["919 год — избрание Генриха I.", "919-yil — Genrix I saylangan yil."] },
    { q: ["Как Генрих I подготовился к войне с венграми?", "Genrix I vengrlar bilan urushga qanday tayyorlangan?"], a: ["Заключил перемирие на 9 лет, создал конницу и крепости.", "9 yillik sulh tuzib, otliq qo'shin va qal'alar barpo etdi."] },
    { q: ["Что произошло в 955 году?", "955-yilda nima bo'ldi?"], a: ["Оттон I разбил венгров на реке Лех.", "Otton I Lex daryosida vengrlarni yengdi."] },
    { q: ["Почему империя «Священная»?", "Imperiya nega «Muqaddas»?"], a: ["Она находилась под покровительством католической церкви.", "U katolik cherkovi homiyligida bo'lgan."] },
    { q: ["Кто такой Фридрих Барбаросса?", "Fridrix Barbarossa kim?"], a: ["Император из династии Штауфенов (1152–1190).", "Shtaufenlar sulolasidan imperator (1152–1190)."] }
  ],
  quiz: [
    { q: ["Прозвище Генриха I?", "Genrix I laqabi?"], o: [["Лев", "Arslon"], ["Птицелов", "Qushbegi"], ["Великий", "Buyuk"], ["Барбаросса", "Barbarossa"]], a: 1 },
    { q: ["На сколько лет Генрих I заключил перемирие с венграми?", "Genrix I vengrlar bilan necha yillik sulh tuzgan?"], o: ["3", "5", "9", "12"], a: 2 },
    { q: ["Год образования Священной Римской империи?", "Muqaddas Rim imperiyasi tashkil topgan yil?"], o: ["800", "919", "955", "962"], a: 3 },
    { q: ["Какой папа короновал Оттона I?", "Otton I ga qaysi papa toj kiydirgan?"], o: [["Лев III", "Lev III"], ["Иоанн XII", "Ioann XII"], ["Урбан II", "Urban II"], ["Сильвестр II", "Silvestr II"]], a: 1 },
    { q: ["Кто стал папой Сильвестром II?", "Kim papa Silvestr II bo'lgan?"], o: [["Герберт", "Gerbert"], ["Алкуин", "Alkuin"], ["Боэций", "Boetsiy"], ["Оттон III", "Otton III"]], a: 0 },
    { q: ["Когда прекратила существование империя?", "Imperiya qachon tugagan?"], o: ["1453", "1648", "1806", "1871"], a: 2 }
  ],
  cards: [
    { f: ["Генрих I Птицелов", "Genrix I Qushbegi"], b: ["Первый король Германии (919)", "Germaniyaning birinchi qiroli (919)"] },
    { f: ["Оттон I", "Otton I"], b: ["Победитель на Лехе, император с 962 г.", "Lex g'olibi, 962-yildan imperator"] },
    { f: ["Скрипторий", "Skriptoriy"], b: ["Мастерская переписчиков книг", "Kitob ko'chiruvchilar ustaxonasi"] },
    { f: ["Штауфены", "Shtaufenlar"], b: ["Династия Фридриха Барбароссы", "Fridrix Barbarossa sulolasi"] },
    { f: ["Коронация", "Toj kiydirish"], b: ["Торжественное возложение короны", "Tantanali ravishda toj kiydirish"] }
  ],
  homework: ["Объяснить в 5 предложениях, почему императоры часто ходили в Италию и как это ослабило Германию.", "Imperatorlar nega tez-tez Italiyaga borgani va bu Germaniyani qanday zaiflashtirganini 5 gapda tushuntiring."]
},
{
  id: 5, num: "6",
  title: ["Византия: между Западом и Востоком", "Vizantiya: G'arb va Sharq o'rtasida"],
  sub: ["Империя ромеев", "Romeylar imperiyasi"],
  slides: [
    { type: "map", title: ["Восточная Римская империя", "Sharqiy Rim imperiyasi"], view: [10, 24, 50, 48], steps: [
      { year: "395", text: ["После раздела империи Восточная часть (Византия) получила Балканы, Малую Азию, Сирию, Палестину и Египет. Столица — Константинополь.", "Imperiya bo'lingach, Sharqiy qism (Vizantiya)ga Bolqon, Kichik Osiyo, Suriya, Falastin va Misr tegdi. Poytaxt — Konstantinopol."], marks: [{ c: "konstantinopol", t: ["Столица", "Poytaxt"] }, { c: "antioxiya", t: "" }, { c: "qohira", t: ["Египет", "Misr"] }] },
      { year: ["«Золотой мост»", "«Oltin ko'prik»"], text: ["Константинополь соединял Европу и Азию; византийская золотая монета ходила по всему миру.", "Konstantinopol Yevropa va Osiyoni bog'lagan; Vizantiya oltin tangasi butun dunyoda yurgan."], routes: [["rim", "konstantinopol", "antioxiya", "bagdod"], { p: ["konstantinopol", "qohira"], dashed: true }] },
      { year: "527–565", text: ["Юстиниан I вернул Северную Африку и большую часть Италии.", "Yustinian I Shimoliy Afrika va Italiyaning katta qismini qaytarib oldi."], color: "gold", routes: [["konstantinopol", "ravenna", "rim"]], marks: [{ c: "ravenna", t: ["Сан-Витале", "San-Vitale"] }] },
      { year: ["VII–XI вв.", "VII–XI asrlar"], text: ["Враги со всех сторон: арабы забрали Египет и Сирию, с севера — славяне, болгары, печенеги, с востока — сельджуки.", "Har tomondan dushmanlar: arablar Misr va Suriyani oldi, shimoldan — slavyanlar, bulg'orlar, pecheneglar, sharqdan — saljuqiylar."], color: "red", routes: [["madina", "damashq", "antioxiya"], { p: ["kiyev", "konstantinopol"], color: "red" }, { p: ["isfahon", "manzikert"], color: "red" }] }
    ]},
    { type: "person", name: ["Юстиниан I", "Yustinian I"], years: "527–565", role: ["Император Византии", "Vizantiya imperatori"], look: { hat: "crown", beard: "none", robe: "#5a1f6b", robe2: "#c9a227", skin: "light" }, facts: [
      ["Родом из бедной крестьянской семьи; трон достался благодаря дяде Юстину.", "Kambag'al dehqon oilasidan; taxtni amakisi Yustin tufayli olgan."],
      ["Построил собор Святой Софии (532–537).", "Avliyo Sofiya soborini qurdirgan (532–537)."],
      ["Издал Свод римского права.", "Rim huquqi to'plamini chiqargan."],
      ["При нём Византия достигла наибольшего могущества, но казна опустела.", "Uning davrida Vizantiya eng qudratli bo'ldi, lekin xazina bo'shab qoldi."]
    ]},
    { type: "pyramid", title: ["Власть василевса", "Basilevs hokimiyati"], items: [
      { h: ["Василевс", "Basilevs"], t: ["«Царь» по-гречески: законы, армия, войны и мир", "Yunoncha «podsho»: qonunlar, qo'shin, urush va sulh"] },
      { h: ["Чиновники и полководцы", "Amaldorlar va sarkardalar"], t: ["Без них император не мог править; перевороты были частыми", "Ularsiz imperator boshqara olmasdi; to'ntarishlar tez-tez bo'lgan"] },
      { h: ["Ромеи", "Romeylar"], t: ["Так называли себя жители; европейцы звали их греками", "Aholi o'zini shunday atagan; yevropaliklar ularni yunonlar deyishgan"] }
    ]}
  ],
  recap: [
    { h: "395", t: ["Рождение Византии; столица — Константинополь.", "Vizantiyaning tug'ilishi; poytaxti — Konstantinopol."] },
    { h: ["Василевс", "Basilevs"], t: ["Император Византии («царь»).", "Vizantiya imperatori («podsho»)."] },
    { h: ["Юстиниан", "Yustinian"], t: ["527–565; Святая София, Свод законов.", "527–565; Avliyo Sofiya, qonunlar to'plami."] },
    { h: ["Ромеи", "Romeylar"], t: ["Самоназвание жителей Византии.", "Vizantiya aholisining o'z nomi."] }
  ],
  qa: [
    { q: ["Как возникла Византия?", "Vizantiya qanday paydo bo'lgan?"], a: ["В 395 году при разделе Римской империи — это её восточная часть.", "395-yilda Rim imperiyasi bo'linganda — uning sharqiy qismi."] },
    { q: ["Почему Константинополь называли «золотым мостом»?", "Nega Konstantinopolni «oltin ko'prik» deyishgan?"], a: ["Он соединял торговлю Европы и Азии.", "U Yevropa va Osiyo savdosini bog'lagan."] },
    { q: ["Что означает «василевс»?", "«Basilevs» nimani anglatadi?"], a: ["«Царь» — титул императора Византии.", "«Podsho» — Vizantiya imperatori unvoni."] },
    { q: ["Какие постройки связаны с Юстинианом?", "Yustinian bilan qaysi binolar bog'liq?"], a: ["Собор Святой Софии в Константинополе и храм Сан-Витале в Равенне.", "Konstantinopoldagi Avliyo Sofiya sobori va Ravennadagi San-Vitale ibodatxonasi."] },
    { q: ["Кто угрожал Византии?", "Vizantiyaga kimlar tahdid solgan?"], a: ["Арабы, славяне, болгары, печенеги, норманны, сельджуки.", "Arablar, slavyanlar, bulg'orlar, pecheneglar, normanlar, saljuqiylar."] }
  ],
  quiz: [
    { q: ["Столица Византии?", "Vizantiya poytaxti?"], o: [["Рим", "Rim"], ["Афины", "Afina"], ["Константинополь", "Konstantinopol"], ["Антиохия", "Antioxiya"]], a: 2 },
    { q: ["Годы правления Юстиниана?", "Yustinian hukmronligi yillari?"], o: ["395–408", "527–565", "610–641", "976–1025"], a: 1 },
    { q: ["Какой язык вытеснил латынь в Византии?", "Vizantiyada lotin tilini qaysi til siqib chiqargan?"], o: [["Арабский", "Arab"], ["Греческий", "Yunon"], ["Славянский", "Slavyan"], ["Армянский", "Arman"]], a: 1 },
    { q: ["Как называли себя жители Византии?", "Vizantiya aholisi o'zini qanday atagan?"], o: [["Греки", "Yunonlar"], ["Ромеи", "Romeylar"], ["Латиняне", "Lotinlar"], ["Франки", "Franklar"]], a: 1 },
    { q: ["Годы строительства Святой Софии?", "Avliyo Sofiya qurilgan yillar?"], o: ["395–400", "476–480", "532–537", "1054–1060"], a: 2 }
  ],
  cards: [
    { f: ["Византия", "Vizantiya"], b: ["Восточная Римская империя", "Sharqiy Rim imperiyasi"] },
    { f: ["Василевс", "Basilevs"], b: ["Император («царь»)", "Imperator («podsho»)"] },
    { f: ["Святая София", "Avliyo Sofiya"], b: ["Собор в Константинополе (532–537)", "Konstantinopoldagi sobor (532–537)"] },
    { f: ["Свод законов Юстиниана", "Yustinian qonunlari to'plami"], b: ["Собрание древнеримского права", "Qadimgi Rim huquqi to'plami"] },
    { f: ["Ромеи", "Romeylar"], b: ["Самоназвание византийцев", "Vizantiyaliklarning o'z nomi"] }
  ],
  homework: ["Подготовить «путеводитель» по Константинополю VI века: 3 места, которые увидел бы путешественник.", "VI asr Konstantinopoli bo'yicha «yo'riqnoma» tayyorlang: sayyoh ko'radigan 3 joy."]
},
{
  id: 6, num: "7",
  title: ["Возникновение славянских государств", "Slavyan davlatlarining paydo bo'lishi"],
  sub: ["Моравия, Болгария, Чехия, Польша, Русь", "Moraviya, Bolgariya, Chexiya, Polsha, Rus"],
  slides: [
    { type: "map", title: ["Расселение славян", "Slavyanlarning tarqalishi"], view: [5, 38, 45, 60], steps: [
      { year: ["Прародина", "Ilk vatan"], text: ["От верховьев Эльбы до среднего Днепра. «Славяне» — «говорящие понятно».", "Elba yuqori oqimidan O'rta Dneprgacha. «Slavyanlar» — «tushunarli so'zlovchilar»."], marks: [{ c: "krakov", t: ["Прародина", "Ilk vatan"] }] },
      { year: ["Три ветви", "Uch tarmoq"], text: ["Западные (поляки, чехи, словаки), восточные (русские, украинцы, белорусы), южные (болгары, сербы, хорваты и др.).", "G'arbiy (polyaklar, chexlar, slovaklar), sharqiy (ruslar, ukrainlar, beloruslar), janubiy (bolgarlar, serblar, xorvatlar va b.)."], routes: [{ p: ["krakov", "praga"], color: "turq" }, { p: ["krakov", "kiyev", "novgorod"], color: "gold" }, { p: ["krakov", "pliska"], color: "green" }] },
      { year: "681", text: ["Хан Аспарух основал Болгарское государство на Дунае.", "Xon Asparux Dunay bo'yida Bolgar davlatiga asos soldi."], marks: [{ c: "pliska", t: ["Болгария", "Bolgariya"] }] },
      { year: "882", text: ["Князь Олег захватил Киев — возникла Киевская Русь.", "Knyaz Oleg Kiyevni egalladi — Kiyev Rusi vujudga keldi."], routes: [["novgorod", "kiyev"]], marks: [{ c: "kiyev", t: "882" }] },
      { year: "988", text: ["Князь Владимир принял христианство из Византии.", "Knyaz Vladimir xristianlikni Vizantiyadan qabul qildi."], routes: [{ p: ["konstantinopol", "kiyev"], dashed: true }], marks: [{ c: "kiyev", t: "988" }] }
    ]},
    { type: "person", name: ["Кирилл и Мефодий", "Kirill va Mefodiy"], years: "863", role: ["Братья-просветители из Византии, создатели славянской азбуки", "Vizantiyalik ma'rifatparvar aka-ukalar, slavyan alifbosi yaratuvchilari"], look: { hat: "hood", beard: "long", robe: "#3a3a3a", skin: "light", old: true }, facts: [
      ["В 863 году прибыли в Великую Моравию по просьбе князя.", "863-yilda knyaz iltimosiga ko'ra Buyuk Moraviyaga kelishdi."],
      ["Создали славянскую азбуку и перевели на неё священные книги.", "Slavyan alifbosini yaratib, unga muqaddas kitoblarni tarjima qilishdi."],
      ["Их азбука легла в основу кириллицы — её используют болгары, сербы, русские.", "Ularning alifbosi kirill yozuviga asos bo'ldi — undan bolgarlar, serblar, ruslar foydalanadi."]
    ]},
    { type: "points", title: ["Славянские государства", "Slavyan davlatlari"], items: [
      { h: ["Болгария", "Bolgariya"], t: ["681 — Аспарух; царь Симеон (893–927) успешно воевал с Византией.", "681 — Asparux; podsho Simeon (893–927) Vizantiya bilan muvaffaqiyatli urushgan."] },
      { h: ["Чехия и Польша", "Chexiya va Polsha"], t: ["Государства в X веке; в 966 г. польский князь Мешко I принял христианство.", "X asrda davlatlar; 966-yilda Polsha knyazi Meshko I xristianlikni qabul qildi."] },
      { h: ["Киевская Русь", "Kiyev Rusi"], t: ["Олег (882), Владимир (988), расцвет при Ярославе Мудром (1019–1054).", "Oleg (882), Vladimir (988), Donishmand Yaroslav davrida gullash (1019–1054)."] },
      { h: ["Хозяйство", "Xo'jalik"], t: ["Земледелие, скотоводство, охота, пчеловодство; продавали мех, мёд и воск.", "Dehqonchilik, chorvachilik, ovchilik, asalarichilik; mo'yna, asal va mum sotishgan."] }
    ]}
  ],
  recap: [
    { h: "863", t: ["Кирилл и Мефодий создали славянскую азбуку.", "Kirill va Mefodiy slavyan alifbosini yaratdi."] },
    { h: "681", t: ["Аспарух основал Болгарию.", "Asparux Bolgariyaga asos soldi."] },
    { h: "882", t: ["Олег взял Киев — Киевская Русь.", "Oleg Kiyevni oldi — Kiyev Rusi."] },
    { h: "988", t: ["Владимир принял христианство.", "Vladimir xristianlikni qabul qildi."] }
  ],
  qa: [
    { q: ["Что означает слово «славяне»?", "«Slavyanlar» so'zi nimani anglatadi?"], a: ["«Говорящие на понятном языке».", "«Tushunarli tilda so'zlovchilar»."] },
    { q: ["На какие ветви делятся славяне?", "Slavyanlar qanday tarmoqlarga bo'linadi?"], a: ["Западные, восточные и южные.", "G'arbiy, sharqiy va janubiy."] },
    { q: ["Что создали Кирилл и Мефодий?", "Kirill va Mefodiy nimani yaratgan?"], a: ["Славянскую азбуку (863).", "Slavyan alifbosini (863)."] },
    { q: ["Кто основал Болгарское государство?", "Bolgar davlatiga kim asos solgan?"], a: ["Хан Аспарух в 681 году.", "681-yilda xon Asparux."] },
    { q: ["Когда Русь приняла христианство?", "Rus xristianlikni qachon qabul qilgan?"], a: ["В 988 году при князе Владимире.", "988-yilda knyaz Vladimir davrida."] }
  ],
  quiz: [
    { q: ["Поляки, чехи, словаки — это…", "Polyak, chex, slovaklar — bu…"], o: [["Восточные славяне", "Sharqiy slavyanlar"], ["Западные славяне", "G'arbiy slavyanlar"], ["Южные славяне", "Janubiy slavyanlar"], ["Германцы", "Germanlar"]], a: 1 },
    { q: ["Где работали Кирилл и Мефодий?", "Kirill va Mefodiy qayerda ishlagan?"], o: [["В Киеве", "Kiyevda"], ["В Великой Моравии", "Buyuk Moraviyada"], ["В Польше", "Polshada"], ["В Риме", "Rimda"]], a: 1 },
    { q: ["Годы правления царя Симеона?", "Podsho Simeon hukmronligi yillari?"], o: ["681–700", "893–927", "966–992", "1019–1054"], a: 1 },
    { q: ["Кто принял христианство в 966 году?", "966-yilda xristianlikni kim qabul qilgan?"], o: [["Владимир", "Vladimir"], ["Мешко I", "Meshko I"], ["Аспарух", "Asparux"], ["Олег", "Oleg"]], a: 1 },
    { q: ["Кто захватил Киев в 882 году?", "882-yilda Kiyevni kim egallagan?"], o: [["Олег", "Oleg"], ["Ярослав", "Yaroslav"], ["Владимир", "Vladimir"], ["Рюрик", "Ryurik"]], a: 0 }
  ],
  cards: [
    { f: ["Кириллица", "Kirill yozuvi"], b: ["Азбука, выросшая из труда Кирилла и Мефодия", "Kirill va Mefodiy mehnatidan o'sib chiqqan alifbo"] },
    { f: ["Аспарух", "Asparux"], b: ["Основатель Болгарии (681)", "Bolgariya asoschisi (681)"] },
    { f: ["Мешко I", "Meshko I"], b: ["Польский князь, крестился в 966 г.", "Polsha knyazi, 966-yilda cho'qingan"] },
    { f: ["Ярослав Мудрый", "Donishmand Yaroslav"], b: ["Князь Киева (1019–1054), расцвет Руси", "Kiyev knyazi (1019–1054), Rus gullagan davr"] },
    { f: ["Варяги", "Varyaglar"], b: ["Так на Руси называли скандинавов", "Rusda skandinavlarni shunday atashgan"] }
  ],
  homework: ["Заполнить таблицу «Славянские государства»: государство — когда возникло — кто правил — когда приняло христианство.", "«Slavyan davlatlari» jadvalini to'ldiring: davlat — qachon paydo bo'lgan — kim hukmronlik qilgan — qachon xristianlikni qabul qilgan."]
},
{
  id: 7, num: "8",
  title: ["Колыбель новой религии", "Yangi dinning beshigi"],
  sub: ["Аравия и возникновение ислама", "Arabiston va islomning paydo bo'lishi"],
  slides: [
    { type: "points", title: ["Аравия до ислама", "Islomgacha Arabiston"], items: [
      { h: ["Бедуины", "Badaviylar"], t: ["Кочевники разводили верблюдов, овец и лошадей; верблюд давал молоко, мясо, шерсть и был транспортом.", "Ko'chmanchilar tuya, qo'y va ot boqqan; tuya sut, go'sht, jun bergan va transport bo'lgan."] },
      { h: ["Оседлые жители", "O'troq aholi"], t: ["Финиковые рощи и виноградники в оазисах; караванная торговля с Византией, Африкой, Индией.", "Vohalarda xurmozor va uzumzorlar; Vizantiya, Afrika, Hindiston bilan karvon savdosi."] },
      { h: ["Мекка", "Makka"], t: ["Торговый город на караванном пути; Кааба — место поклонения племён.", "Karvon yo'lidagi savdo shahri; Ka'ba — qabilalar sig'inadigan joy."] }
    ]},
    { type: "map", title: ["Возникновение ислама", "Islomning paydo bo'lishi"], view: [28, 15, 56, 36], steps: [
      { year: "570", text: ["В Мекке, в роду хашимитов из племени курайш, родился пророк Мухаммад (с.а.в.).", "Makkada Quraysh qabilasining Hoshimiylar urug'ida Muhammad payg'ambar (s.a.v.) tavallud topdi."], marks: [{ c: "makka", t: "570" }] },
      { year: "610", text: ["Начало пророческой миссии и проповеди единобожия; откровения составили Коран.", "Payg'ambarlik va yakkaxudolik da'vati boshlandi; vahiylar Qur'onni tashkil etdi."], marks: [{ c: "makka", t: "610" }] },
      { year: "622", text: ["Хиджра — переселение из Мекки в Ясриб (Медину). С этого года ведётся мусульманское летоисчисление.", "Hijrat — Makkadan Yasribga (Madina) ko'chish. Musulmon yil hisobi shu yildan boshlanadi."], color: "green", routes: [["makka", "madina"]], marks: [{ c: "madina", t: ["Хиджра", "Hijrat"] }] },
      { year: "630", text: ["Мекка вошла в состав мусульманской общины без боя; Кааба очищена от идолов.", "Makka jangsiz musulmon jamoasiga qo'shildi; Ka'ba butlardan tozalandi."], color: "green", routes: [["madina", "makka"]], marks: [{ c: "makka", t: "630" }] }
    ]},
    { type: "points", title: ["Чудеса света в учебнике", "Darslikdagi dunyo mo'jizalari"], items: [
      { h: ["Великая Китайская стена", "Buyuk Xitoy devori"], t: ["«Чанчэн» — «длинная стена»; строилась с IV в. до н. э. до 1644 г. для защиты от кочевников.", "«Chanchen» — «uzun devor»; ko'chmanchilardan himoya uchun mil. avv. IV asrdan 1644-yilgacha qurilgan."] },
      { h: ["Мачу-Пикчу", "Machu-Pikchu"], t: ["Город инков в горах Перу из плотно подогнанных камней без раствора.", "Peru tog'laridagi inklar shahri — qorishmasiz zich terilgan toshlardan."] }
    ]}
  ],
  recap: [
    { h: "570", t: ["Рождение пророка Мухаммада в Мекке.", "Makkada Muhammad payg'ambarning tavalludi."] },
    { h: "610", t: ["Начало проповеди ислама.", "Islom da'vatining boshlanishi."] },
    { h: "622", t: ["Хиджра — начало мусульманского календаря.", "Hijrat — musulmon taqvimining boshlanishi."] },
    { h: "630", t: ["Мекка без боя стала мусульманской.", "Makka jangsiz musulmon bo'ldi."] }
  ],
  qa: [
    { q: ["Чем занимались бедуины?", "Badaviylar nima bilan shug'ullangan?"], a: ["Кочевым скотоводством — верблюды, овцы, лошади.", "Ko'chmanchi chorvachilik — tuya, qo'y, ot."] },
    { q: ["Что такое Кааба?", "Ka'ba nima?"], a: ["Святилище в Мекке.", "Makkadagi muqaddas joy."] },
    { q: ["Когда и где родился пророк Мухаммад?", "Muhammad payg'ambar qachon va qayerda tug'ilgan?"], a: ["В 570 году в Мекке.", "570-yilda Makkada."] },
    { q: ["Что такое хиджра?", "Hijrat nima?"], a: ["Переселение из Мекки в Медину в 622 году.", "622-yilda Makkadan Madinaga ko'chish."] },
    { q: ["Из скольких сур состоит Коран?", "Qur'on nechta suradan iborat?"], a: ["Из 114 сур.", "114 ta suradan."] }
  ],
  quiz: [
    { q: ["Год хиджры?", "Hijrat yili?"], o: ["570", "610", "622", "630"], a: 2 },
    { q: ["Старое название Медины?", "Madinaning eski nomi?"], o: [["Ясриб", "Yasrib"], ["Хиджаз", "Hijoz"], ["Йемен", "Yaman"], ["Басра", "Basra"]], a: 0 },
    { q: ["Из какого племени был пророк Мухаммад?", "Muhammad payg'ambar qaysi qabiladan?"], o: [["Курайш", "Quraysh"], ["Бану Сауд", "Banu Saud"], ["Аббас", "Abbos"], ["Омейя", "Umayya"]], a: 0 },
    { q: ["Когда Мекка стала мусульманской?", "Makka qachon musulmon bo'lgan?"], o: ["610", "622", "630", "632"], a: 2 },
    { q: ["Что означает «Чанчэн»?", "«Chanchen» nimani anglatadi?"], o: [["Великая река", "Buyuk daryo"], ["Длинная стена", "Uzun devor"], ["Небесный город", "Samoviy shahar"], ["Золотой мост", "Oltin ko'prik"]], a: 1 }
  ],
  cards: [
    { f: ["Бедуины", "Badaviylar"], b: ["Кочевники Аравии", "Arabiston ko'chmanchilari"] },
    { f: ["Кааба", "Ka'ba"], b: ["Святыня в Мекке", "Makkadagi muqaddas joy"] },
    { f: ["Хиджра", "Hijrat"], b: ["Переселение в Медину, 622 г.", "Madinaga ko'chish, 622-yil"] },
    { f: ["Коран", "Qur'on"], b: ["Священная книга ислама, 114 сур", "Islomning muqaddas kitobi, 114 sura"] },
    { f: ["Мачу-Пикчу", "Machu-Pikchu"], b: ["Каменный город инков в Перу", "Perudagi inklarning tosh shahri"] }
  ],
  homework: ["Составить ленту времени 570 — 610 — 622 — 630 и объяснить, почему 622 год — начало календаря.", "570 — 610 — 622 — 630 vaqt chizig'ini tuzing va nega 622-yil taqvim boshlanishi ekanini tushuntiring."]
},
{
  id: 8, num: "9",
  title: ["Арабский халифат: создание исламского мира", "Arab xalifaligi: islom olamining yaratilishi"],
  sub: ["Праведные халифы, Омейяды, Аббасиды", "Roshid xalifalar, Umaviylar, Abbosiylar"],
  slides: [
    { type: "timeline", title: ["Халифы и династии", "Xalifalar va sulolalar"], events: [
      { y: "632–634", t: ["Абу Бакр: объединение Аравии", "Abu Bakr: Arabistonni birlashtirish"] },
      { y: "634–644", t: ["Умар: Сирия, Палестина, Египет, Иран; «справедливый»", "Umar: Suriya, Falastin, Misr, Eron; «odil»"] },
      { y: "644–656", t: ["Усман: собран и разослан текст Корана", "Usmon: Qur'on matni jamlanib, tarqatildi"] },
      { y: "656–661", t: ["Али ибн Абу Талиб", "Ali ibn Abu Tolib"] },
      { y: "661–750", t: ["Омейяды, столица Дамаск", "Umaviylar, poytaxt Damashq"] },
      { y: "750–1258", t: ["Аббасиды, столица Багдад", "Abbosiylar, poytaxt Bag'dod"] }
    ]},
    { type: "map", title: ["Завоевания халифата", "Xalifalik fathlari"], view: [-12, 18, 75, 48], steps: [
      { year: "632–656", text: ["За четверть века — Сирия, Палестина, Египет и Иран.", "Chorak asrda — Suriya, Falastin, Misr va Eron."], color: "green", routes: [["madina", "damashq"], ["madina", "kufa", "ray", "marv"], ["madina", "qohira"]] },
      { year: "711–714", text: ["Завоеван Пиренейский полуостров (Аль-Андалус): Кордова, Севилья, Лиссабон.", "Pireney yarimoroli (al-Andalus) fath etildi: Kordova, Sevilya, Lissabon."], color: "green", routes: [["qohira", "kordova"]], marks: [{ c: "kordova", t: ["Аль-Андалус", "al-Andalus"] }] },
      { year: "732", text: ["Продвижение на север остановлено при Пуатье.", "Shimolga yurish Puatyeda to'xtatildi."], color: "green", routes: [["kordova", "puatye"]], battles: [{ c: "puatye", t: "732" }] },
      { year: ["Восток", "Sharq"], text: ["На востоке халифат дошёл до Мавераннахра и Инда.", "Sharqda xalifalik Movarounnahr va Hindgacha yetdi."], color: "green", routes: [["marv", "buxoro", "samarqand"], ["marv", "kobul"]] },
      { year: "762", text: ["Аббасиды построили новую столицу — Багдад.", "Abbosiylar yangi poytaxt — Bag'dodni qurdi."], marks: [{ c: "bagdod", t: ["Столица", "Poytaxt"] }] }
    ]},
    { type: "points", title: ["Управление халифатом", "Xalifalikni boshqarish"], items: [
      { h: ["Халиф", "Xalifa"], t: ["«Заместитель» — глава государства и общины.", "«O'rinbosar» — davlat va jamoa boshlig'i."] },
      { h: ["Вали и диваны", "Voliy va devonlar"], t: ["Наместники областей; служащие получали жалованье через диван.", "Viloyat noiblari; xizmatchilar devon orqali maosh olgan."] },
      { h: ["Арабский язык", "Arab tili"], t: ["При Омейядах стал государственным.", "Umaviylar davrida davlat tiliga aylandi."] },
      { h: ["Харун ар-Рашид", "Horun ar-Rashid"], t: ["Самый известный аббасидский халиф (786–809).", "Abbosiylarning eng mashhur xalifasi (786–809)."] }
    ]}
  ],
  recap: [
    { h: ["Халиф", "Xalifa"], t: ["«Заместитель», глава халифата.", "«O'rinbosar», xalifalik boshlig'i."] },
    { h: "661–750", t: ["Омейяды, столица Дамаск.", "Umaviylar, poytaxt Damashq."] },
    { h: "750–1258", t: ["Аббасиды, столица Багдад.", "Abbosiylar, poytaxt Bag'dod."] },
    { h: "711–714", t: ["Завоевание Испании (Аль-Андалус).", "Ispaniyaning fath etilishi (al-Andalus)."] }
  ],
  qa: [
    { q: ["Что означает слово «халиф»?", "«Xalifa» so'zi nimani anglatadi?"], a: ["«Заместитель».", "«O'rinbosar»."] },
    { q: ["Кто был первым халифом?", "Birinchi xalifa kim bo'lgan?"], a: ["Абу Бакр (632–634).", "Abu Bakr (632–634)."] },
    { q: ["При каком халифе собрали текст Корана?", "Qaysi xalifa davrida Qur'on matni jamlangan?"], a: ["При Усмане.", "Usmon davrida."] },
    { q: ["Столица Омейядов?", "Umaviylar poytaxti?"], a: ["Дамаск.", "Damashq."] },
    { q: ["Где остановили продвижение арабов в Европе?", "Arablarning Yevropaga yurishi qayerda to'xtatilgan?"], a: ["При Пуатье в 732 году.", "732-yilda Puatyeda."] },
    { q: ["Кто самый известный халиф Аббасидов?", "Abbosiylarning eng mashhur xalifasi kim?"], a: ["Харун ар-Рашид.", "Horun ar-Rashid."] }
  ],
  quiz: [
    { q: ["Кого прозвали «справедливым»?", "Kimni «odil» deb atashgan?"], o: [["Абу Бакр", "Abu Bakr"], ["Умар", "Umar"], ["Усман", "Usmon"], ["Али", "Ali"]], a: 1 },
    { q: ["Годы правления Омейядов?", "Umaviylar hukmronligi yillari?"], o: ["632–661", "661–750", "750–1258", "786–809"], a: 1 },
    { q: ["Как называли арабскую Испанию?", "Arab Ispaniyasi qanday atalgan?"], o: [["Аль-Андалус", "al-Andalus"], ["Магриб", "Mag'rib"], ["Хиджаз", "Hijoz"], ["Ифрикия", "Ifriqiya"]], a: 0 },
    { q: ["Столица Аббасидов?", "Abbosiylar poytaxti?"], o: [["Дамаск", "Damashq"], ["Мекка", "Makka"], ["Багдад", "Bag'dod"], ["Каир", "Qohira"]], a: 2 },
    { q: ["Кто назначался правителем области?", "Viloyatga kim hokim qilib tayinlangan?"], o: [["Вали", "Voliy"], ["Шад", "Shad"], ["Граф", "Graf"], ["Тудун", "Tudun"]], a: 0 }
  ],
  cards: [
    { f: ["Халифат", "Xalifalik"], b: ["Государство во главе с халифом", "Xalifa boshchiligidagi davlat"] },
    { f: ["Умар", "Umar"], b: ["Второй халиф, «справедливый»", "Ikkinchi xalifa, «odil»"] },
    { f: ["Омейяды", "Umaviylar"], b: ["661–750, Дамаск", "661–750, Damashq"] },
    { f: ["Аббасиды", "Abbosiylar"], b: ["750–1258, Багдад", "750–1258, Bag'dod"] },
    { f: ["Вали", "Voliy"], b: ["Наместник области", "Viloyat noibi"] }
  ],
  homework: ["Отметить на карте границы халифата от Испании до Мавераннахра и подписать столицы.", "Xaritada Ispaniyadan Movarounnahrgacha xalifalik chegaralarini belgilab, poytaxtlarni yozing."]
},
{
  id: 9, num: "10",
  title: ["Государство Сельджуков", "Saljuqiylar davlati"],
  sub: ["Тюрки-огузы от Сырдарьи до Средиземного моря", "Sirdaryodan O'rta yer dengizigacha o'g'uz turklari"],
  slides: [
    { type: "map", title: ["Путь сельджуков", "Saljuqiylar yo'li"], view: [25, 28, 75, 48], steps: [
      { year: ["X в.", "X asr"], text: ["Огузы во главе с Сельджуком приняли ислам в Дженде на нижней Сырдарье.", "Saljuq boshchiligidagi o'g'uzlar quyi Sirdaryodagi Jandda islomni qabul qildi."], marks: [{ c: "jand", t: ["Дженд", "Jand"] }] },
      { year: "1025", text: ["С разрешения Махмуда Газневи сельджуки переселились в Хорасан.", "Mahmud G'aznaviy ruxsati bilan saljuqiylar Xurosonga ko'chdi."], color: "turq", routes: [["jand", "buxoro", "marv"]] },
      { year: "1040", text: ["Победа при Данданакане — рождение государства.", "Dandanaqondagi g'alaba — davlat tug'ildi."], color: "turq", battles: [{ c: "dandanakan", t: "1040" }] },
      { year: "1055", text: ["Тугрулбек вошёл в Багдад; халиф признал его султаном.", "To'g'rulbek Bag'dodga kirdi; xalifa uni sulton deb tan oldi."], color: "turq", routes: [["marv", "nishopur", "ray", "bagdod"]], marks: [{ c: "bagdod", t: "1055" }] },
      { year: "1071", text: ["Алп-Арслан разбил Византию при Манцикерте; тюрки пошли в Малую Азию — возник Конийский султанат.", "Alp Arslon Malazgirdda Vizantiyani yengdi; turklar Kichik Osiyoga kirdi — Ko'nyo sultonligi paydo bo'ldi."], color: "turq", routes: [["tabriz", "manzikert", "anqara"]], battles: [{ c: "manzikert", t: "1071" }] }
    ]},
    { type: "battle", title: ["Битва при Манцикерте", "Malazgird jangi"], year: "1071", place: ["Манцикерт, Восточная Анатолия", "Malazgird, Sharqiy Anado'li"], terrain: "steppe",
      a: { n: ["Сельджуки (Алп-Арслан)", "Saljuqiylar (Alp Arslon)"], c: "turq" }, b: { n: ["Византия (Роман IV)", "Vizantiya (Roman IV)"], c: "gold", k: "inf" },
      phases: [
        { t: ["Огромная армия императора Романа IV Диогена идёт на восток.", "Imperator Roman IV Diogenning ulkan qo'shini sharqqa yuradi."], a: [[25, 30], [25, 50], [15, 40]], b: [[130, 25], [130, 40], [130, 55], [130, 70]] },
        { t: ["Сельджуки отходят полумесяцем, осыпая врага стрелами.", "Saljuqiylar yarim oy shaklida chekinib, dushmanga o'q yog'diradi."], a: [[40, 15], [40, 75], [30, 45]], b: [[85, 25], [85, 40], [85, 55], [85, 70]], fx: "arrowsA" },
        { t: ["Византийцы растягиваются — сельджуки бьют с флангов и окружают.", "Vizantiyaliklar cho'zilib ketadi — saljuqiylar qanotlardan urib, qurshab oladi."], a: [[75, 15], [75, 80], [60, 45]], b: [[70, 30], [70, 42], [70, 54], [70, 66]], fx: "clash" },
        { t: ["Император Роман IV попал в плен. Путь в Малую Азию открыт.", "Imperator Roman IV asir tushdi. Kichik Osiyoga yo'l ochildi."], a: [[80, 25], [80, 65], [68, 45]], b: [[150, 20], null, null, [150, 75]], fx: "fleeB" }
      ]
    },
    { type: "points", title: ["Управление", "Boshqaruv"], items: [
      { h: ["Султан", "Sulton"], t: ["Власть переходила от отца к сыну; хутба и монеты — от имени султана.", "Hokimiyat otadan o'g'ilga o'tgan; xutba va tangalar sulton nomidan."] },
      { h: ["Диваны и визирь", "Devonlar va vazir"], t: ["Главный визирь Низам аль-Мульк руководил всеми делами и написал «Сиясат-наме».", "Bosh vazir Nizom ul-Mulk barcha ishlarni boshqargan va «Siyosatnoma»ni yozgan."] },
      { h: ["Распад", "Parchalanish"], t: ["После Маликшаха (1072–1092) — борьба за трон и раскол на восточную и западную части.", "Malikshoh (1072–1092) dan keyin — taxt uchun kurash va sharqiy hamda g'arbiy qismlarga bo'linish."] }
    ]}
  ],
  recap: [
    { h: "1038–1308", t: ["Годы династии Сельджуков.", "Saljuqiylar sulolasi yillari."] },
    { h: "1055", t: ["Тугрулбек в Багдаде — «правитель Востока и Запада».", "To'g'rulbek Bag'dodda — «Sharq va G'arb hukmdori»."] },
    { h: "1071", t: ["Манцикерт: Алп-Арслан пленил Романа IV.", "Malazgird: Alp Arslon Roman IV ni asir oldi."] },
    { h: ["Конья", "Ko'nyo"], t: ["Центр сельджуков Малой Азии.", "Kichik Osiyo saljuqiylari markazi."] }
  ],
  qa: [
    { q: ["Где сельджуки приняли ислам?", "Saljuqiylar islomni qayerda qabul qilgan?"], a: ["В Дженде на нижней Сырдарье.", "Quyi Sirdaryodagi Jandda."] },
    { q: ["Когда сельджуки переселились в Хорасан?", "Saljuqiylar Xurosonga qachon ko'chgan?"], a: ["В 1025 году, с разрешения Махмуда Газневи.", "1025-yilda, Mahmud G'aznaviy ruxsati bilan."] },
    { q: ["Кто был первым султаном сельджуков?", "Saljuqiylarning birinchi sultoni kim?"], a: ["Тугрулбек (1038–1063), внук Сельджука.", "To'g'rulbek (1038–1063), Saljuqning nabirasi."] },
    { q: ["Что произошло в 1071 году?", "1071-yilda nima bo'ldi?"], a: ["Битва при Манцикерте: Алп-Арслан разбил Византию.", "Malazgird jangi: Alp Arslon Vizantiyani yengdi."] },
    { q: ["Кто был главным визирем сельджуков?", "Saljuqiylarning bosh vaziri kim edi?"], a: ["Низам аль-Мульк, автор «Сиясат-наме».", "«Siyosatnoma» muallifi Nizom ul-Mulk."] }
  ],
  quiz: [
    { q: ["Годы правления Маликшаха?", "Malikshoh hukmronligi yillari?"], o: ["1038–1063", "1063–1072", "1072–1092", "1118–1157"], a: 2 },
    { q: ["Когда Тугрулбек вошёл в Багдад?", "To'g'rulbek Bag'dodga qachon kirgan?"], o: ["1025", "1040", "1055", "1071"], a: 2 },
    { q: ["Кого разбил Алп-Арслан при Манцикерте?", "Alp Arslon Malazgirdda kimni yenggan?"], o: [["Газневидов", "G'aznaviylar"], ["Византию", "Vizantiya"], ["Крестоносцев", "Salibchilar"], ["Монголов", "Mo'g'ullar"]], a: 1 },
    { q: ["Центр сельджуков Малой Азии?", "Kichik Osiyo saljuqiylari markazi?"], o: [["Багдад", "Bag'dod"], ["Мерв", "Marv"], ["Конья", "Ko'nyo"], ["Исфахан", "Isfahon"]], a: 2 },
    { q: ["От кого произошло название «сельджуки»?", "«Saljuqiylar» nomi kimdan kelib chiqqan?"], o: [["От Сельджукбека", "Saljuqbekdan"], ["От Тугрулбека", "To'g'rulbekdan"], ["От Огуз-хана", "O'g'uzxondan"], ["От Маликшаха", "Malikshohdan"]], a: 0 }
  ],
  cards: [
    { f: ["Сельджук", "Saljuq"], b: ["Вождь огузов, давший имя династии", "Sulolaga nom bergan o'g'uz boshlig'i"] },
    { f: ["Тугрулбек", "To'g'rulbek"], b: ["Первый султан (1038–1063)", "Birinchi sulton (1038–1063)"] },
    { f: ["Алп-Арслан", "Alp Arslon"], b: ["Победитель при Манцикерте", "Malazgird g'olibi"] },
    { f: ["Конийский султанат", "Ko'nyo sultonligi"], b: ["Государство сельджуков в Малой Азии", "Kichik Osiyodagi saljuqiylar davlati"] },
    { f: ["Низам аль-Мульк", "Nizom ul-Mulk"], b: ["Великий визирь, «Сиясат-наме»", "Buyuk vazir, «Siyosatnoma»"] }
  ],
  homework: ["Нарисовать стрелками на контурной карте путь сельджуков: Дженд — Хорасан — Багдад — Малая Азия, с датами.", "Kontur xaritada saljuqiylar yo'lini strelkalar bilan chizing: Jand — Xuroson — Bag'dod — Kichik Osiyo, sanalari bilan."]
},
{
  id: 10, num: "11",
  title: ["Государство монголов", "Mo'g'ullar davlati"],
  sub: ["Чингисхан и его наследники", "Chingizxon va uning vorislari"],
  slides: [
    { type: "person", name: ["Чингисхан (Темучин)", "Chingizxon (Temuchin)"], years: "1155–1227", role: ["Основатель Монгольской империи", "Mo'g'ul imperiyasi asoschisi"], look: { hat: "fur", beard: "long", robe: "#4a3b2a", hatColor: "#3a2a1a", old: true }, facts: [
      ["Победил в междоусобных войнах монгольских племён.", "Mo'g'ul qabilalari o'rtasidagi urushlarda g'olib chiqdi."],
      ["В 1206 году на курултае у реки Онон провозглашён великим ханом.", "1206-yilda Onon daryosi bo'yidagi qurultoyda buyuk xon deb e'lon qilindi."],
      ["Имя «Чингис» связывают со значением «сильный, могучий».", "«Chingiz» ismi «kuchli, qudratli» ma'nosiga bog'lanadi."],
      ["Столица — Каракорум.", "Poytaxt — Qoraqurum."]
    ]},
    { type: "map", title: ["Завоевания монголов", "Mo'g'ullar istilolari"], view: [30, 28, 125, 56], steps: [
      { year: "1206", text: ["Курултай на Ононе: Темучин стал Чингисханом.", "Onondagi qurultoy: Temuchin Chingizxon bo'ldi."], marks: [{ c: "onon", t: "1206" }, { c: "qoraqurum", t: ["Столица", "Poytaxt"] }] },
      { year: "1211", text: ["Война с Северным Китаем.", "Shimoliy Xitoy bilan urush."], color: "red", routes: [["qoraqurum", "xanbaliq"]] },
      { year: "1218", text: ["Покорены Семиречье и Восточный Туркестан.", "Yettisuv va Sharqiy Turkiston bo'ysundirildi."], color: "red", routes: [["qoraqurum", "beshbaliq", "suyab"]] },
      { year: "1219–1221", text: ["Разгром государства Хорезмшахов: Отрар, Бухара, Самарканд, Ургенч.", "Xorazmshohlar davlatining tor-mor etilishi: O'tror, Buxoro, Samarqand, Urganch."], color: "red", routes: [["suyab", "otror", "buxoro", "samarqand"], { p: ["samarqand", "urganch"], color: "red" }], battles: [{ c: "otror", t: "1219" }, { c: "urganch", t: "1221" }] },
      { year: "1223", text: ["Битва на Калке: разбиты кипчаки и русские князья.", "Kalka jangi: qipchoqlar va rus knyazlari yengildi."], color: "red", routes: [["urganch", "saroy", "kalka"]], battles: [{ c: "kalka", t: "1223" }] },
      { year: "1237–1258", text: ["Батый покорил Русь — Золотая Орда; Хулагу взял Багдад (1258).", "Botu Rusni bosib oldi — Oltin O'rda; Hulagu Bag'dodni oldi (1258)."], color: "red", routes: [["saroy", "vladimir", "kiyev"], ["samarqand", "marv", "ray", "bagdod"]], battles: [{ c: "bagdod", t: "1258" }] }
    ]},
    { type: "battle", title: ["Тактика монголов", "Mo'g'ullar taktikasi"], year: ["XIII в.", "XIII asr"], place: ["Степь", "Dasht"], terrain: "steppe",
      a: { n: ["Монголы", "Mo'g'ullar"], c: "red" }, b: { n: ["Противник", "Dushman"], c: "gold", k: "inf" },
      phases: [
        { t: ["Войско делится на центр, левое и правое крыло.", "Qo'shin markaz, chap va o'ng qanotga bo'linadi."], a: [[40, 15], [40, 45], [40, 75]], b: [[120, 30], [120, 45], [120, 60]] },
        { t: ["Центр атакует и притворно отступает.", "Markaz hujum qilib, go'yo chekinadi."], a: [[60, 15], [85, 45], [60, 75]], b: [[110, 30], [110, 45], [110, 60]], fx: "arrowsA" },
        { t: ["Враг бросается в погоню за центром…", "Dushman markazni ta'qib qiladi…"], a: [[70, 12], [40, 45], [70, 78]], b: [[70, 32], [70, 45], [70, 58]] },
        { t: ["…и крылья захлопывают ловушку — окружение.", "…va qanotlar tuzoqni yopadi — qurshov."], a: [[72, 30], [50, 45], [72, 60]], b: [[66, 38], [66, 45], [66, 52]], fx: "clash" }
      ]
    },
    { type: "pyramid", title: ["Десятичная армия", "O'nlik qo'shin"], items: [
      { h: ["Туманбаши", "Tumanboshi"], t: ["10 000 воинов", "10 000 askar"] },
      { h: ["Минбаши", "Mingboshi"], t: ["1000 воинов", "1000 askar"] },
      { h: ["Юзбаши", "Yuzboshi"], t: ["100 воинов", "100 askar"] },
      { h: ["Кешик", "Keshik"], t: ["Личная гвардия Чингисхана", "Chingizxonning shaxsiy gvardiyasi"] }
    ]},
    { type: "points", title: ["Улусы и судьба империи", "Uluslar va imperiya taqdiri"], items: [
      { h: ["1224 — улусы", "1224 — uluslar"], t: ["Земли разделены между сыновьями: Джучи, Чагатай, Угэдей (наследник трона), Толуй.", "Yerlar o'g'illarga bo'lib berildi: Jo'ji, Chig'atoy, O'qtoy (taxt vorisi), Tuluy."] },
      { h: ["Золотая Орда", "Oltin O'rda"], t: ["Создана Батыем после похода на Русь, Польшу, Венгрию.", "Botu Rus, Polsha, Vengriyaga yurishdan keyin tuzgan."] },
      { h: ["Хулагуиды", "Hulaguiylar"], t: ["Хулагу, сын Толуя, завоевал Иран (1256) и разрушил Багдад (1258).", "Tuluy o'g'li Hulagu Eronni (1256) bosib, Bag'dodni (1258) vayron qildi."] },
      { h: ["Айн-Джалут (1260)", "Ayn Jolut (1260)"], t: ["Мамлюки Египта под командованием Кутуза впервые остановили монголов.", "Qutuz boshchiligidagi Misr mamluklari mo'g'ullarni ilk bor to'xtatdi."] }
    ]}
  ],
  recap: [
    { h: "1206", t: ["Курултай на Ононе — Чингисхан.", "Onondagi qurultoy — Chingizxon."] },
    { h: "1219–1221", t: ["Разгром государства Хорезмшахов.", "Xorazmshohlar davlatining tor-mor etilishi."] },
    { h: "1258", t: ["Хулагу взял Багдад — конец Аббасидов.", "Hulagu Bag'dodni oldi — Abbosiylar tugadi."] },
    { h: ["Улус", "Ulus"], t: ["Удел сына Чингисхана.", "Chingizxon o'g'liga berilgan mulk."] }
  ],
  qa: [
    { q: ["Где жили монгольские племена?", "Mo'g'ul qabilalari qayerda yashagan?"], a: ["В Южной Сибири, Маньчжурии и Монголии.", "Janubiy Sibir, Manchjuriya va Mo'g'ulistonda."] },
    { q: ["Что такое курултай?", "Qurultoy nima?"], a: ["Собрание знати, где решали вопросы войны, мира и выбирали хана.", "Urush, sulh masalalarini hal qilib, xon saylaydigan zodagonlar yig'ini."] },
    { q: ["Когда Темучин стал Чингисханом?", "Temuchin qachon Chingizxon bo'lgan?"], a: ["В 1206 году на реке Онон.", "1206-yilda Onon daryosi bo'yida."] },
    { q: ["В чём состояла тактика монголов?", "Mo'g'ullar taktikasi nimadan iborat?"], a: ["Ложное отступление центра, удар с флангов, окружение.", "Markazning soxta chekinishi, qanotlardan zarba, qurshov."] },
    { q: ["Кому Чингисхан передал улусы?", "Chingizxon uluslarni kimlarga bergan?"], a: ["Джучи, Чагатаю, Угэдею и Толую.", "Jo'ji, Chig'atoy, O'qtoy va Tuluyga."] },
    { q: ["Где впервые остановили монголов?", "Mo'g'ullar ilk bor qayerda to'xtatilgan?"], a: ["При Айн-Джалуте (1260), мамлюки Египта.", "Ayn Jolutda (1260), Misr mamluklari."] }
  ],
  quiz: [
    { q: ["Столица Монгольской империи?", "Mo'g'ul imperiyasi poytaxti?"], o: [["Пекин", "Pekin"], ["Каракорум", "Qoraqurum"], ["Сарай", "Saroy"], ["Самарканд", "Samarqand"]], a: 1 },
    { q: ["Командир 1000 воинов?", "1000 askar qo'mondoni?"], o: [["Юзбаши", "Yuzboshi"], ["Минбаши", "Mingboshi"], ["Туманбаши", "Tumanboshi"], ["Нойон", "No'yon"]], a: 1 },
    { q: ["Когда монголы напали на Хорезмшахов?", "Mo'g'ullar Xorazmshohlarga qachon hujum qilgan?"], o: ["1206", "1211", "1219", "1237"], a: 2 },
    { q: ["Кто основал Золотую Орду?", "Oltin O'rdaga kim asos solgan?"], o: [["Хулагу", "Hulagu"], ["Батый", "Botu"], ["Угэдей", "O'qtoy"], ["Чагатай", "Chig'atoy"]], a: 1 },
    { q: ["Кто был наследником трона Чингисхана?", "Chingizxon taxtining vorisi kim bo'lgan?"], o: [["Джучи", "Jo'ji"], ["Чагатай", "Chig'atoy"], ["Угэдей", "O'qtoy"], ["Толуй", "Tuluy"]], a: 2 },
    { q: ["Как называлась гвардия Чингисхана?", "Chingizxon gvardiyasi qanday atalgan?"], o: [["Кешик", "Keshik"], ["Тумен", "Tuman"], ["Айл", "Ayl"], ["Улус", "Ulus"]], a: 0 }
  ],
  cards: [
    { f: ["Курултай", "Qurultoy"], b: ["Собрание монгольской знати", "Mo'g'ul zodagonlari yig'ini"] },
    { f: ["Нойон", "No'yon"], b: ["Родоплеменной вождь", "Urug'-qabila boshlig'i"] },
    { f: ["Айл", "Ayl"], b: ["Отдельное кочевое хозяйство", "Alohida ko'chmanchi xo'jalik"] },
    { f: ["Улус", "Ulus"], b: ["Удел сына Чингисхана", "Chingizxon o'g'li mulki"] },
    { f: ["Кешик", "Keshik"], b: ["Личная гвардия хана", "Xonning shaxsiy gvardiyasi"] },
    { f: ["Айн-Джалут", "Ayn Jolut"], b: ["1260 — первая победа над монголами", "1260 — mo'g'ullar ustidan ilk g'alaba"] }
  ],
  order: [["Курултай на Ононе (1206)", "Onon qurultoyi (1206)"], ["Война с Северным Китаем (1211)", "Shimoliy Xitoy bilan urush (1211)"], ["Поход на Хорезмшахов (1219)", "Xorazmshohlarga yurish (1219)"], ["Битва на Калке (1223)", "Kalka jangi (1223)"], ["Падение Багдада (1258)", "Bag'dodning qulashi (1258)"]],
  homework: ["Объяснить по карте, почему монголы побеждали (5 причин), и почему их остановили при Айн-Джалуте.", "Xarita asosida mo'g'ullar nega g'alaba qilganini (5 sabab) va Ayn Jolutda nega to'xtatilganini tushuntiring."]
}
);
