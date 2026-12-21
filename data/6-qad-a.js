// 6-sinf. Qadimgi dunyo tarixi — darslik bo'yicha (I bo'lim: §1–5)
COURSES["6-qad"].topics.push(
{
  id: 1, num: "1",
  title: ["У истоков древней истории", "Qadimgi tarix ildizlarida"],
  sub: ["Кто и как изучает прошлое", "O'tmishni kim va qanday o'rganadi"],
  slides: [
    { type: "points", title: ["Кто изучает древность", "Qadimiyatni kim o'rganadi"], items: [
      { h: ["Археологи", "Arxeologlar"], t: ["Раскапывают стоянки, поселения и захоронения древних людей.", "Qadimgi odamlarning manzilgohlari, qishloqlari va qabrlarini qazishadi."] },
      { h: ["Антропологи", "Antropologlar"], t: ["Изучают скелеты и черепа, восстанавливают внешний облик древних людей.", "Skelet va bosh suyaklarini o'rganib, qadimgi odamlar qiyofasini tiklashadi."] },
      { h: ["Этнографы", "Etnograflar"], t: ["Изучают народы, сохранившие древние обычаи, — так легче понять жизнь прошлого.", "Qadimiy urf-odatlarni saqlagan xalqlarni o'rganishadi — o'tmish hayotini tushunish osonlashadi."] }
    ]},
    { type: "relic", kind: "kulol", name: ["Вещественные источники", "Ashyoviy manbalar"], what: ["То, что находят при раскопках", "Qazishmalarda topiladigan narsalar"], facts: [
      ["Орудия труда, керамика (посуда), оружие, украшения — это вещественные источники.", "Mehnat qurollari, sopol idishlar, qurollar, taqinchoqlar — bular ashyoviy manbalar."],
      ["Древние руины, засыпанные песком каналы и крепости «рассказывают» о прошлом.", "Qadimiy xarobalar, qum bosgan kanallar va qal'alar o'tmish haqida «so'zlaydi»."],
      ["Но вещи не могут рассказать всё — поэтому учёные читают и письменные источники.", "Ammo ashyolar hammasini aytib bera olmaydi — shuning uchun olimlar yozma manbalarni ham o'qiydi."]
    ]},
    { type: "timeline", title: ["Письменные источники о нашем крае", "O'lkamiz haqidagi yozma manbalar"], events: [
      { y: ["«Авеста»", "«Avesto»"], t: ["Священная книга зороастрийцев — о древней истории и культуре Средней Азии", "Zardushtiylarning muqaddas kitobi — O'rta Osiyoning qadimiy tarixi va madaniyati haqida"] },
      { y: ["Бехистун", "Behistun"], t: ["Надпись Дария I на скале в Иране: перечислены покорённые народы, в том числе Средней Азии", "Doro I ning Erondagi qoyaga o'yilgan bitigi: bosib olingan xalqlar, jumladan O'rta Osiyo"] },
      { y: ["V в. до н. э.", "mil. avv. V asr"], t: ["Геродот, «История»", "Gerodot, «Tarix»"] },
      { y: ["I в. до н. э.", "mil. avv. I asr"], t: ["Страбон, «География»", "Strabon, «Geografiya»"] },
      { y: ["II в. н. э.", "milodiy II asr"], t: ["Арриан — о походах Александра Македонского в Среднюю Азию", "Arrian — Iskandar Makedonskiyning O'rta Osiyoga yurishlari haqida"] }
    ]},
    { type: "pyramid", title: ["Каменный век", "Tosh davri"], items: [
      { h: ["Палеолит", "Paleolit"], t: ["Древнекаменный век («палеос» — древний, «литос» — камень)", "Qadimgi tosh davri («paleos» — qadimgi, «litos» — tosh)"] },
      { h: ["Мезолит", "Mezolit"], t: ["Среднекаменный век («мезос» — средний)", "O'rta tosh davri («mezos» — o'rta)"] },
      { h: ["Неолит", "Neolit"], t: ["Новокаменный век («неос» — новый)", "Yangi tosh davri («neos» — yangi)"] },
      { h: ["Энеолит", "Eneolit"], t: ["Меднокаменный век («энеус» — медь)", "Mis-tosh davri («eneus» — mis)"] }
    ]},
    { type: "points", title: ["Матриархат и патриархат", "Matriarxat va patriarxat"], items: [
      { h: ["Первобытная община", "Ibtidoiy jamoa"], t: ["Люди объединялись в группы, чтобы вместе добывать пищу и защищаться от хищников.", "Odamlar oziq topish va yirtqichlardan himoyalanish uchun guruhlarga birlashgan."] },
      { h: ["Матриархат", "Matriarxat"], t: ["Родовые общины родственников по матери объединялись вокруг женщины-матери.", "Ona tomonidan qarindoshlar urug' jamoasi ayol-ona atrofida birlashgan."] },
      { h: ["Патриархат", "Patriarxat"], t: ["Позже главой семьи и рода стал мужчина.", "Keyinroq oila va urug' boshlig'i erkak bo'lgan."] }
    ]}
  ],
  recap: [
    { h: ["Источники", "Manbalar"], t: ["Вещественные (находки) и письменные («Авеста», Бехистун, Геродот).", "Ashyoviy (topilmalar) va yozma («Avesto», Behistun, Gerodot)."] },
    { h: ["Каменный век", "Tosh davri"], t: ["Палеолит → мезолит → неолит → энеолит.", "Paleolit → mezolit → neolit → eneolit."] }
  ],
  qa: [
    { q: ["Что изучают антропологи?", "Antropologlar nimani o'rganadi?"], a: ["Останки древних людей, чтобы восстановить их облик.", "Qadimgi odamlar qoldiqlarini, qiyofasini tiklash uchun."] },
    { q: ["Что такое вещественные источники?", "Ashyoviy manbalar nima?"], a: ["Находки археологов: орудия, посуда, оружие.", "Arxeologlar topilmalari: qurollar, idishlar, jang qurollari."] },
    { q: ["Почему начало истории назвали каменным веком?", "Nega tarix boshlanishi tosh davri deb ataldi?"], a: ["Первые орудия делали из камня.", "Ilk qurollar toshdan yasalgan."] },
    { q: ["Кто приказал высечь Бехистунскую надпись?", "Behistun bitigini kim o'ydirgan?"], a: ["Персидский царь Дарий I.", "Fors shohi Doro I."] }
  ],
  quiz: [
    { q: ["Кто раскапывает древние поселения?", "Qadimiy qishloqlarni kim qazadi?"], o: [["Этнографы", "Etnograflar"], ["Археологи", "Arxeologlar"], ["Антропологи", "Antropologlar"], ["Географы", "Geograflar"]], a: 1 },
    { q: ["Что значит «литос»?", "«Litos» nimani anglatadi?"], o: [["Медь", "Mis"], ["Камень", "Tosh"], ["Новый", "Yangi"], ["Древний", "Qadimgi"]], a: 1 },
    { q: ["Автор «Истории» (V в. до н. э.):", "«Tarix» muallifi (mil. avv. V asr):"], o: [["Страбон", "Strabon"], ["Арриан", "Arrian"], ["Геродот", "Gerodot"], ["Дарий", "Doro"]], a: 2 },
    { q: ["Как называется меднокаменный век?", "Mis-tosh davri qanday ataladi?"], o: [["Неолит", "Neolit"], ["Мезолит", "Mezolit"], ["Энеолит", "Eneolit"], ["Палеолит", "Paleolit"]], a: 2 }
  ],
  cards: [
    { f: ["Археология", "Arxeologiya"], b: ["Наука о прошлом по вещественным находкам", "Ashyoviy topilmalar orqali o'tmishni o'rganuvchi fan"] },
    { f: ["Матриархат", "Matriarxat"], b: ["Род во главе с женщиной-матерью", "Ayol-ona boshchiligidagi urug'"] },
    { f: ["Патриархат", "Patriarxat"], b: ["Род во главе с мужчиной", "Erkak boshchiligidagi urug'"] },
    { f: ["Палеолит", "Paleolit"], b: ["Древнекаменный век", "Qadimgi tosh davri"] }
  ],
  match: [[["Археологи", "Arxeologlar"], ["Раскопки", "Qazishmalar"]], [["Антропологи", "Antropologlar"], ["Облик людей", "Odamlar qiyofasi"]], [["Этнографы", "Etnograflar"], ["Обычаи народов", "Xalqlar urf-odati"]], [["Страбон", "Strabon"], ["«География»", "«Geografiya»"]]],
  order: [["Палеолит", "Paleolit"], ["Мезолит", "Mezolit"], ["Неолит", "Neolit"], ["Энеолит", "Eneolit"]],
  orderTitle: ["Расставьте эпохи по порядку", "Davrlarni tartib bilan joylang"],
  homework: ["Назвать по одному вещественному и письменному источнику и объяснить, чем они отличаются.", "Bittadan ashyoviy va yozma manba nomini aytib, farqini tushuntirish."]
},
{
  id: 2, num: "2",
  title: ["Ранние этапы развития древнейшего человека", "Eng qadimgi odamning ilk taraqqiyot bosqichlari"],
  sub: ["Человек умелый, Тешикташ, первые художники", "Mohir odam, Teshiktosh, ilk rassomlar"],
  slides: [
    { type: "points", title: ["Первые люди на Земле", "Yerdagi ilk odamlar"], items: [
      { h: ["«Человек умелый»", "«Mohir odam»"], t: ["Останки старше 2 млн лет найдены в Восточной Африке; умел делать простейшие орудия.", "2 mln yildan qadimgi qoldiqlar Sharqiy Afrikada topilgan; eng oddiy qurollarni yasay olgan."] },
      { h: ["«Человек прямоходящий»", "«Tik yuruvchi odam»"], t: ["Делал более сложные орудия, пользовался природным огнём, уходил далеко — найден в Африке, Европе и Азии.", "Murakkabroq qurollar yasagan, tabiiy olovdan foydalangan, uzoqlarga borgan — Afrika, Yevropa va Osiyoda topilgan."] },
      { h: ["Великое оледенение", "Buyuk muzlik"], t: ["В конце раннего палеолита наступил ледник — людям пришлось приспосабливаться к холоду.", "Ilk paleolit oxirida muzlik bostirib kelgan — odamlar sovuqqa moslashishga majbur bo'lgan."] }
    ]},
    { type: "relic", kind: "toshqurol", name: ["Чоппер — первое орудие", "Chopper — ilk qurol"], what: ["Галька, оббитая с одной стороны", "Bir tomoni ko'chirilgan shag'al tosh"], facts: [
      ["Древнейшие орудия Средней Азии найдены на стоянках Сельунгур (Фергана) и Кульбулак (Ташкентская область).", "O'rta Osiyoning eng qadimgi qurollari Selung'ur (Farg'ona) va Ko'lbuloq (Toshkent viloyati) manzilgohlarida topilgan."],
      ["Камень оббивали другим камнем, пока не получалось острие.", "Tosh boshqa tosh bilan urilib, o'tkir uch hosil qilingan."],
      ["С заострённым камнем, дубинкой и палкой-копалкой люди охотились и выкапывали корни.", "O'tkir tosh, toyoq va kovlagich tayoq bilan odamlar ov qilgan va ildiz kovlagan."]
    ]},
    { type: "points", title: ["Присваивающее хозяйство", "O'zlashtiruvchi xo'jalik"], items: [
      { h: ["Собирательство", "Termachilik"], t: ["Съедобные корни, плоды и клубни.", "Yeyiladigan ildiz, meva va tuganaklar."] },
      { h: ["Охота", "Ovchilik"], t: ["На мамонтов, оленей, диких лошадей — только сообща.", "Mamont, bug'u, yovvoyi otlarni — faqat birgalikda."] },
      { h: ["«Вместе — большая сила»", "«Birlikda — katta kuch»"], t: ["Пещерный лев отступил, когда люди с криком и дубинками плотной толпой пошли на него.", "Odamlar qichqirib, toyoqlar bilan zich to'da bo'lib unga qarab yurganda g'or arsloni chekingan."] }
    ]},
    { type: "points", title: ["Пещера Тешикташ (Байсун)", "Teshiktosh g'ori (Boysun)"], items: [
      { h: ["Средний палеолит", "O'rta paleolit"], t: ["100–40 тыс. лет до н. э.; орудия и кости горного козла, оленя, лошади, леопарда, зайца, птиц.", "Mil. avv. 100–40 ming yil; qurollar va tog' echkisi, bug'u, ot, qoplon, quyon, qushlar suyaklari."] },
      { h: ["Мальчик-неандерталец", "Neandertal bola"], t: ["Останки мальчика 8–9 лет — мировая находка.", "8–9 yoshli bola qoldiqlari — jahon ahamiyatidagi topilma."] },
      { h: ["Круг из рогов", "Shoxlar doirasi"], t: ["Вокруг погребения воткнули рога горных козлов — чтобы защищать умершего в другом мире.", "Qabr atrofiga tog' echkisi shoxlari qadalgan — marhumni narigi dunyoda himoya qilish uchun."] }
    ]},
    { type: "points", title: ["Первые верования и рисунки", "Ilk e'tiqodlar va suratlar"], items: [
      { h: ["Тотемизм", "Totemizm"], t: ["Вера в родство рода с животным, растением или явлением природы.", "Urug'ning hayvon, o'simlik yoki tabiat hodisasi bilan qarindoshligiga ishonch."] },
      { h: ["Анимизм", "Animizm"], t: ["Вера в духов и души.", "Ruhlar va jonga ishonch."] },
      { h: ["Фетишизм", "Fetishizm"], t: ["Вера в то, что предмет приносит удачу или отводит беду.", "Buyum omad keltiradi yoki baloni qaytaradi degan ishonch."] },
      { h: ["Петроглифы", "Petrogliflar"], t: ["Альтамира (Испания) — рисунки открыла дочь археолога: «Папа, быки на потолке!»; Ласко (Франция), Капова пещера. Краска — охра.", "Altamira (Ispaniya) — suratlarni arxeolog qizi topgan: «Dada, shiftda buqalar!»; Lasko (Fransiya), Kapova g'ori. Bo'yoq — oxra."] }
    ]}
  ],
  recap: [
    { h: ["2 млн лет", "2 mln yil"], t: ["Возраст «человека умелого».", "«Mohir odam» yoshi."] },
    { h: ["Тешикташ", "Teshiktosh"], t: ["Мальчик-неандерталец в горах Байсуна.", "Boysun tog'laridagi neandertal bola."] }
  ],
  qa: [
    { q: ["Что такое чоппер?", "Chopper nima?"], a: ["Грубое галечное орудие с острием с одной стороны.", "Bir tomoni o'tkirlangan qo'pol shag'al qurol."] },
    { q: ["Что нашли в Тешикташе?", "Teshiktoshda nima topilgan?"], a: ["Останки мальчика-неандертальца 8–9 лет и рога вокруг погребения.", "8–9 yoshli neandertal bola qoldiqlari va qabr atrofidagi shoxlar."] },
    { q: ["Почему хозяйство назвали присваивающим?", "Nega xo'jalik o'zlashtiruvchi deb atalgan?"], a: ["Человек брал готовое у природы — собирал и охотился.", "Odam tabiatdan tayyorini olgan — termachilik va ov."] },
    { q: ["Кто открыл рисунки Альтамиры?", "Altamira suratlarini kim topgan?"], a: ["Маленькая дочь археолога.", "Arxeologning kichik qizi."] }
  ],
  quiz: [
    { q: ["Где найдены древнейшие орудия в Средней Азии?", "O'rta Osiyodagi eng qadimgi qurollar qayerda?"], o: [["Сельунгур и Кульбулак", "Selung'ur va Ko'lbuloq"], ["Альтамира", "Altamira"], ["Джаркутан", "Jarqo'ton"], ["Ласко", "Lasko"]], a: 0 },
    { q: ["Вера в духов и души:", "Ruhlar va jonga ishonch:"], o: [["Тотемизм", "Totemizm"], ["Анимизм", "Animizm"], ["Фетишизм", "Fetishizm"], ["Зороастризм", "Zardushtiylik"]], a: 1 },
    { q: ["Чем рисовали петроглифы?", "Petrogliflar nima bilan chizilgan?"], o: [["Охрой", "Oxra bilan"], ["Чернилами", "Siyoh bilan"], ["Углём из печи", "Pech ko'miri bilan"], ["Мелом", "Bo'r bilan"]], a: 0 },
    { q: ["Сколько лет было мальчику из Тешикташа?", "Teshiktosh bolasi necha yoshda edi?"], o: ["3–4", "8–9", "12–13", "16"], a: 1 }
  ],
  cards: [
    { f: ["Тотемизм", "Totemizm"], b: ["Вера в родство с животным", "Hayvon bilan qarindoshlikka ishonch"] },
    { f: ["Фетишизм", "Fetishizm"], b: ["Вера в чудесные предметы", "Mo'jizaviy buyumlarga ishonch"] },
    { f: ["Петроглиф", "Petroglif"], b: ["Наскальный рисунок", "Qoyatosh surati"] }
  ],
  homework: ["Нарисовать «петроглиф» сцены охоты и объяснить, зачем древние люди рисовали.", "Ov manzarasi «petroglifi»ni chizib, qadimgi odamlar nega chizganini tushuntirish."]
},
{
  id: 3, num: "3",
  title: ["Родовое общество", "Urug'chilik jamiyati"],
  sub: ["Поздний палеолит, мезолит, неолит", "So'nggi paleolit, mezolit, neolit"],
  slides: [
    { type: "points", title: ["Поздний палеолит (40–12 тыс. лет до н. э.)", "So'nggi paleolit (mil. avv. 40–12 ming yil)"], items: [
      { h: ["Кроманьонец", "Kromanyon"], t: ["Появился человек современного типа.", "Zamonaviy qiyofadagi odam paydo bo'ldi."] },
      { h: ["Стоянки", "Manzilgohlar"], t: ["Самарканд, Ферганская долина, Кульбулак.", "Samarqand, Farg'ona vodiysi, Ko'lbuloq."] },
      { h: ["Умения", "Ko'nikmalar"], t: ["Добывал огонь, строил жилища, шил одежду из шкур, делал бусы и амулеты, режущие и прокалывающие орудия.", "Olov chiqargan, uy qurgan, teridan kiyim tikkan, munchoq va tumorlar, kesuvchi va teshuvchi qurollar yasagan."] },
      { h: ["Род и племя", "Urug' va qabila"], t: ["Люди переходили к оседлости; родовые общины на одной земле составили племя.", "Odamlar o'troqlashgan; bir yerdagi urug' jamoalari qabilani tashkil etgan."] }
    ]},
    { type: "relic", kind: "kamon", name: ["Лук и стрелы — изобретение мезолита", "Kamon va o'q — mezolit kashfiyoti"], what: ["12–7 тысячелетия до н. э.", "Mil. avv. 12–7-ming yilliklar"], facts: [
      ["Ледник отступил, стало теплее; появились лук и стрелы — охотиться стало легче и безопаснее.", "Muzlik chekindi, iliqlashdi; kamon va o'q paydo bo'ldi — ov osonroq va xavfsizroq bo'ldi."],
      ["Стоянки мезолита: Обишир, Кушилиш, Мачай (Фергана, Ташкент, Сурхандарья).", "Mezolit manzilgohlari: Obishir, Qo'shilish, Machay (Farg'ona, Toshkent, Surxondaryo)."],
      ["Люди начали приручать животных: первой стала собака; пойманных ягнят и козлят оставляли про запас.", "Odamlar hayvonlarni qo'lga o'rgata boshladi: birinchisi it bo'ldi; tutilgan qo'zi va uloqlar zaxiraga qoldirilgan."]
    ]},
    { type: "points", title: ["Как собака стала другом человека", "It qanday qilib odamning do'sti bo'ldi"], items: [
      { h: ["Голодный щенок", "Och kuchukcha"], t: ["Осиротевший щенок питался костями у пещеры.", "Yetim kuchukcha g'or yonidagi suyaklar bilan oziqlangan."] },
      { h: ["Жалость", "Rahm"], t: ["Спасаясь от волка, он вбежал в пещеру — сытые люди пожалели его, дети играли с ним.", "Bo'ridan qochib g'orga kirgan — to'q odamlar unga rahm qilgan, bolalar u bilan o'ynagan."] },
      { h: ["Спас людей", "Odamlarni qutqardi"], t: ["Ночью лаем предупредил о двух медведях — с тех пор собака — спутник человека.", "Kechasi vovullab ikki ayiqdan ogohlantirgan — o'shandan beri it odamning hamrohi."] }
    ]},
    { type: "points", title: ["Неолит: производящее хозяйство", "Neolit: ishlab chiqaruvchi xo'jalik"], items: [
      { h: ["Время", "Vaqti"], t: ["В Средней Азии — с 6 до 4 тысячелетия до н. э.", "O'rta Osiyoda — mil. avv. 6-dan 4-ming yillikkacha."] },
      { h: ["Земледелие и скотоводство", "Dehqonchilik va chorvachilik"], t: ["Вместо охоты и собирательства люди стали выращивать и разводить сами.", "Ov va termachilik o'rniga odamlar o'zlari yetishtirib, boqa boshlagan."] },
      { h: ["Камень по-новому", "Toshga yangicha ishlov"], t: ["Микролиты; шлифование, полирование, сверление отверстий.", "Mikrolitlar; silliqlash, jilolash, teshik ochish."] },
      { h: ["Керамика и ткачество", "Kulolchilik va to'quvchilik"], t: ["Посуда из обожжённой глины; одежда из волокон растений и шерсти.", "Pishirilgan loy idishlar; o'simlik tolasi va jundan kiyim."] }
    ]}
  ],
  recap: [
    { h: ["Мезолит", "Mezolit"], t: ["Лук и стрелы, приручение собаки.", "Kamon va o'q, itni qo'lga o'rgatish."] },
    { h: ["Неолит", "Neolit"], t: ["Земледелие, керамика, ткачество, оседлость.", "Dehqonchilik, kulolchilik, to'quvchilik, o'troqlik."] }
  ],
  qa: [
    { q: ["Кто такой кроманьонец?", "Kromanyon kim?"], a: ["Человек современного типа позднего палеолита.", "So'nggi paleolitdagi zamonaviy qiyofali odam."] },
    { q: ["Чем присваивающее хозяйство отличается от производящего?", "O'zlashtiruvchi xo'jalik ishlab chiqaruvchidan nimasi bilan farq qiladi?"], a: ["Первое берёт готовое у природы, второе — выращивает и разводит.", "Birinchisi tabiatdan tayyorini oladi, ikkinchisi — yetishtiradi va boqadi."] },
    { q: ["Какое животное приручили первым?", "Birinchi qaysi hayvon qo'lga o'rgatilgan?"], a: ["Собаку.", "It."] }
  ],
  quiz: [
    { q: ["Когда изобрели лук и стрелы?", "Kamon va o'q qachon ixtiro qilingan?"], o: [["Палеолит", "Paleolit"], ["Мезолит", "Mezolit"], ["Неолит", "Neolit"], ["Бронзовый век", "Bronza davri"]], a: 1 },
    { q: ["Стоянка мезолита:", "Mezolit manzilgohi:"], o: [["Мачай", "Machay"], ["Тешикташ", "Teshiktosh"], ["Джаркутан", "Jarqo'ton"], ["Сапаллитепа", "Sopollitepa"]], a: 0 },
    { q: ["Что такое микролиты?", "Mikrolitlar nima?"], o: [["Мелкие каменные орудия", "Mayda tosh qurollar"], ["Глиняные горшки", "Sopol xumchalar"], ["Наскальные рисунки", "Qoya suratlari"], ["Медные ножи", "Mis pichoqlar"]], a: 0 }
  ],
  cards: [
    { f: ["Племя", "Qabila"], b: ["Родовые общины на одной территории", "Bir hududdagi urug' jamoalari"] },
    { f: ["Керамика", "Keramika"], b: ["Посуда из обожжённой глины", "Pishirilgan loydan idish"] },
    { f: ["Оседлость", "O'troqlik"], b: ["Жизнь на одном месте", "Bir joyda yashash"] }
  ],
  homework: ["Составить таблицу «Палеолит — мезолит — неолит: что нового?».", "«Paleolit — mezolit — neolit: nima yangilik?» jadvalini tuzish."]
},
{
  id: 4, num: "4",
  title: ["Культура эпохи энеолита и бронзового века", "Eneolit va bronza davri madaniyati"],
  sub: ["Медь, бронза, Сапаллитепа и Джаркутан", "Mis, bronza, Sopollitepa va Jarqo'ton"],
  slides: [
    { type: "points", title: ["Энеолит (4 – сер. 3 тыс. до н. э.)", "Eneolit (mil. avv. 4 – 3-ming yillik o'rtasi)"], items: [
      { h: ["Медь", "Mis"], t: ["Первый металл: рядом с каменными появились медные орудия и обработка металла.", "Ilk metall: tosh qurollar yonida mis qurollar va metallga ishlov berish paydo bo'ldi."] },
      { h: ["Поливное земледелие", "Sug'orma dehqonchilik"], t: ["На юге Средней Азии — каналы, многокомнатные дома из сырцового кирпича, печи для обжига.", "O'rta Osiyo janubida — kanallar, xom g'ishtdan ko'p xonali uylar, pishirish pechlari."] },
      { h: ["Первые города", "Ilk shaharlar"], t: ["В 4 тыс. до н. э. на Древнем Востоке возникают первые города и государства.", "Mil. avv. 4-ming yillikda Qadimgi Sharqda ilk shahar va davlatlar paydo bo'ldi."] }
    ]},
    { type: "relic", kind: "kulol", name: ["Гончарный круг", "Kulolchilik charxi"], what: ["Изобретение бронзового века", "Bronza davri ixtirosi"], facts: [
      ["Бронза — сплав меди с оловом, свинцом или цинком; она твёрже меди. С середины 3 тыс. до н. э. — главный материал.", "Bronza — misning qalay, qo'rg'oshin yoki rux bilan qotishmasi; misdan qattiq. Mil. avv. 3-ming yillik o'rtasidan — asosiy material."],
      ["Изобрели гончарный круг и колесо — появились средства передвижения.", "Kulolchilik charxi va g'ildirak ixtiro qilindi — transport vositalari paydo bo'ldi."],
      ["Приручили верблюда, лошадь и крупный рогатый скот.", "Tuya, ot va yirik shoxli mol qo'lga o'rgatildi."],
      ["Посуду украшали зверями, птицами и цветами.", "Idishlar hayvonlar, qushlar va gullar bilan bezatilgan."]
    ]},
    { type: "map", title: ["Поселения бронзового века", "Bronza davri qishloqlari"], steps: [
      { view: [58, 35, 72, 43], year: ["Заманбаба", "Zamonbobo"], text: ["У озера Заманбаба в низовьях Зарафшана — одно из древнейших поселений земледельцев и скотоводов.", "Zarafshon quyisidagi Zamonbobo ko'li yonida — dehqon va chorvadorlarning eng qadimgi qishloqlaridan biri."], marks: [{ c: "buxoro", t: ["Заманбаба", "Zamonbobo"] }] },
      { view: [62, 35, 72, 41], year: ["Сапаллитепа", "Sopollitepa"], text: ["Музрабадский район, конец 3 – 2 тыс. до н. э.: стены, ловушки, 8 кварталов, одни ворота.", "Muzrabod tumani, mil. avv. 3-ming yillik oxiri – 2-ming yillik: devorlar, tuzoqlar, 8 mahalla, bitta darvoza."], marks: [{ c: "sopolli", t: ["Сапаллитепа", "Sopollitepa"] }] },
      { view: [62, 35, 72, 41], year: ["Джаркутан", "Jarqo'ton"], text: ["Около 4000 лет назад у Шерабада: цитадель с дворцом, дома горожан и храм огня и воды.", "Taxminan 4000 yil avval Sherobod yonida: saroyli ark, shaharliklar uylari va olov-suv ibodatxonasi."], marks: [{ c: "termiz", t: ["Джаркутан", "Jarqo'ton"] }] }
    ]},
    { type: "points", title: ["Прогулка по Сапаллитепе", "Sopollitepa bo'ylab sayr"], items: [
      { h: ["Ловушка у стен", "Devordagi tuzoq"], t: ["Разрушив одну стену, враг попадал в ловушку под тучи стрел и камней.", "Bitta devorni buzgan dushman tuzoqqa tushib, o'q va tosh yomg'iri ostida qolgan."] },
      { h: ["Площадь", "Maydon"], t: ["Гончары продают вазы на высоких ножках; женщины смотрят бронзовые зеркала, серьги и бусы.", "Kulollar baland oyoqli guldonlar sotadi; ayollar bronza ko'zgu, zirak va munchoqlarni ko'radi."] },
      { h: ["Будни", "Kundalik hayot"], t: ["Пастухи гонят скот, гончар месит глину, рядом плавят руду, женщины мелют зерно и учат детей.", "Cho'ponlar mol haydaydi, kulol loy qoradi, yonida ruda eritiladi, ayollar don tortib, bolalarni o'qitadi."] },
      { h: ["Патриархат", "Patriarxat"], t: ["Со скотоводством и плужным земледелием главой семьи стал мужчина; жена переходила в род мужа.", "Chorvachilik va omoch dehqonchiligi bilan oila boshlig'i erkak bo'ldi; xotin erning urug'iga o'tgan."] }
    ]}
  ],
  recap: [
    { h: ["Бронза", "Bronza"], t: ["Медь + олово (свинец, цинк).", "Mis + qalay (qo'rg'oshin, rux)."] },
    { h: ["Джаркутан", "Jarqo'ton"], t: ["Первый «город» у Шерабада, 4000 лет назад.", "Sherobod yonidagi ilk «shahar», 4000 yil avval."] }
  ],
  qa: [
    { q: ["Что такое бронза?", "Bronza nima?"], a: ["Сплав меди с оловом, свинцом или цинком.", "Misning qalay, qo'rg'oshin yoki rux bilan qotishmasi."] },
    { q: ["Какие изобретения сделали в бронзовом веке?", "Bronza davrida qanday ixtirolar qilindi?"], a: ["Гончарный круг и колесо.", "Kulolchilik charxi va g'ildirak."] },
    { q: ["На какие части делился Джаркутан?", "Jarqo'ton qanday qismlarga bo'lingan?"], a: ["Цитадель с дворцом правителя и дома жителей.", "Hukmdor saroyli ark va aholi uylari."] }
  ],
  quiz: [
    { q: ["Где находится Сапаллитепа?", "Sopollitepa qayerda?"], o: [["Сурхандарья", "Surxondaryo"], ["Хорезм", "Xorazm"], ["Фергана", "Farg'ona"], ["Ташкент", "Toshkent"]], a: 0 },
    { q: ["Чему поклонялись в Джаркутане?", "Jarqo'tonda nimaga sig'inishgan?"], o: [["Огню и воде", "Olov va suvga"], ["Солнцу и Луне", "Quyosh va Oyga"], ["Быку", "Buqaga"], ["Деревьям", "Daraxtlarga"]], a: 0 },
    { q: ["Первый металл человека:", "Odamning ilk metalli:"], o: [["Железо", "Temir"], ["Медь", "Mis"], ["Золото", "Oltin"], ["Олово", "Qalay"]], a: 1 }
  ],
  cards: [
    { f: ["Сырцовый кирпич", "Xom g'isht"], b: ["Необожжённый кирпич из глины", "Pishirilmagan loy g'isht"] },
    { f: ["Цитадель", "Ark (sitadel)"], b: ["Укреплённая часть города с дворцом", "Shaharning saroyli mustahkam qismi"] }
  ],
  homework: ["Составить рассказ «Один день в Сапаллитепе».", "«Sopollitepada bir kun» hikoyasini tuzish."]
},
{
  id: 5, num: "5",
  title: ["Средняя Азия при переходе к железному веку", "Temir davriga o'tishda O'rta Osiyo"],
  sub: ["Почему железо изменило жизнь", "Temir hayotni qanday o'zgartirdi"],
  slides: [
    { type: "relic", kind: "olov", name: ["Плавильная печь", "Eritish pechi"], what: ["Железо плавится при 1500 °C", "Temir 1500 °C da eriydi"], facts: [
      ["Медь и бронза быстро ломались; железо твёрже и долговечнее, но плавится при очень высокой температуре.", "Mis va bronza tez sinardi; temir qattiqroq va chidamliroq, lekin juda yuqori haroratda eriydi."],
      ["Для него нужны были специальные плавильные печи.", "Buning uchun maxsus eritish pechlari kerak edi."],
      ["Сначала железо было редким: железные украшения нашли в гробнице фараона Тутанхамона.", "Avval temir kamyob bo'lgan: temir taqinchoqlar Tutanxamon fir'avn qabridan topilgan."]
    ]},
    { type: "timeline", title: ["Путь железа", "Temir yo'li"], events: [
      { y: ["XIV–XIII вв. до н. э.", "mil. avv. XIV–XIII asr"], t: ["Хетты в Малой Азии первыми делают железные орудия", "Kichik Osiyodagi xettlar birinchi temir qurollar yasaydi"] },
      { y: ["IX–VIII вв. до н. э.", "mil. avv. IX–VIII asr"], t: ["Первые железные орудия в Средней Азии", "O'rta Osiyodagi ilk temir qurollar"] }
    ]},
    { type: "points", title: ["Что дало железо", "Temir nima berdi"], items: [
      { h: ["Плуг и топор", "Omoch va bolta"], t: ["Плуги с железными наконечниками, топоры и мотыги — поля стали больше.", "Temir uchli omochlar, boltalar va ketmonlar — dalalar kattalashdi."] },
      { h: ["Разделение труда", "Mehnat taqsimoti"], t: ["Население разделилось: жрецы, воины, скотоводы, земледельцы, ремесленники.", "Aholi bo'lindi: kohinlar, jangchilar, chorvadorlar, dehqonlar, hunarmandlar."] },
      { h: ["Большая семья («Авеста»)", "Katta oila («Avesto»)"], t: ["Основа общества — большая патриархальная семья: один дом, общее хозяйство, запасы и скот.", "Jamiyat asosi — katta patriarxal oila: bitta uy, umumiy xo'jalik, zaxira va chorva."] }
    ]}
  ],
  recap: [
    { h: ["1500 °C", "1500 °C"], t: ["Температура плавления железа.", "Temirning erish harorati."] },
    { h: ["IX–VIII вв. до н. э.", "mil. avv. IX–VIII asr"], t: ["Железо в Средней Азии.", "O'rta Osiyoda temir."] }
  ],
  qa: [
    { q: ["Почему железо распространялось медленно?", "Temir nega sekin tarqalgan?"], a: ["Нужна была высокая температура и особые печи; металл был редким и дорогим.", "Yuqori harorat va maxsus pech kerak edi; metall kamyob va qimmat edi."] },
    { q: ["На какие группы делилось население в начале железного века?", "Temir davri boshida aholi qanday guruhlarga bo'lingan?"], a: ["Жрецы, воины, скотоводы, земледельцы, ремесленники.", "Kohinlar, jangchilar, chorvadorlar, dehqonlar, hunarmandlar."] }
  ],
  quiz: [
    { q: ["Кто первым делал железные орудия?", "Birinchi bo'lib temir qurol kim yasagan?"], o: [["Египтяне", "Misrliklar"], ["Хетты", "Xettlar"], ["Греки", "Yunonlar"], ["Китайцы", "Xitoyliklar"]], a: 1 },
    { q: ["Где нашли железные украшения?", "Temir taqinchoqlar qayerda topilgan?"], o: [["В гробнице Тутанхамона", "Tutanxamon qabrida"], ["В Тешикташе", "Teshiktoshda"], ["В Риме", "Rimda"], ["В Вавилоне", "Bobilda"]], a: 0 }
  ],
  cards: [
    { f: ["Железный век", "Temir davri"], b: ["Время, когда главным металлом стало железо", "Temir asosiy metallga aylangan davr"] },
    { f: ["Жрец", "Kohin"], b: ["Служитель богов", "Xudolar xizmatchisi"] }
  ],
  homework: ["Сравнить медь, бронзу и железо: что твёрже и почему железо победило.", "Mis, bronza va temirni solishtirish: qaysi biri qattiq va nega temir g'olib chiqdi."]
}
);
