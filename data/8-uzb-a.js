// 8-sinf. O'zbekiston tarixi — I bo'lim: XIII asrda Movarounnahr va Xorazm
COURSES["8-uzb"].topics.push(
{
  id: 1, num: "1",
  title: ["Политическая ситуация в Хорезмском государстве в начале XIII века", "XIII asr boshida Xorazm davlatidagi siyosiy vaziyat"],
  sub: ["Алауддин Мухаммад Хорезмшах (1200–1220)", "Alouddin Muhammad Xorazmshoh (1200–1220)"],
  slides: [
    { type: "map", title: ["Империя Хорезмшахов", "Xorazmshohlar saltanati"], steps: [
      { view: [44, 28, 82, 50], year: "1200", text: ["Алауддин Мухаммад унаследовал от отца Текеша Хорезм и Хорасан; столица — Ургенч.", "Alouddin Muhammad otasi Takashdan Xorazm va Xurosonni meros oldi; poytaxt — Urganch."], marks: [{ c: "urganch", t: ["Ургенч", "Urganch"] }, { c: "nishopur", t: ["Хорасан", "Xuroson"] }] },
      { view: [44, 28, 82, 50], year: "1210", text: ["Разгромил каракитаев (у Таласа) и стал зваться «вторым Искандером».", "Qoraxitoylarni (Talas yonida) tor-mor qilib, «Ikkinchi Iskandar» deb atala boshladi."], battles: [{ c: "talas" }], routes: [["urganch", "buxoro", "samarqand", "talas"]] },
      { view: [44, 28, 82, 50], year: "1212", text: ["Подавил восстание Самарканда, покончил с Караханидами; Самарканд — вторая столица.", "Samarqand qo'zg'olonini bostirib, Qoraxoniylarga barham berdi; Samarqand — ikkinchi poytaxt."], battles: [{ c: "samarqand" }] },
      { view: [44, 28, 82, 50], year: "1215–1217", text: ["Взял Газни у Гуридов; поход на Багдад против халифа ан-Насира сорвался в снегах.", "G'oriylardan G'aznani oldi; xalifa an-Nosirga qarshi Bag'dod yurishi qorlarda barbod bo'ldi."], routes: [["hirot", "gazna"], ["ray", "hamadon"]] }
    ]},
    { type: "person", name: ["Алауддин Мухаммад Хорезмшах", "Alouddin Muhammad Xorazmshoh"], years: "1200–1220", role: ["Хорезмшах из династии Ануштегинидов", "Anushteginiylar sulolasidan Xorazmshoh"], look: { hat: "crown", beard: "short", robe: "#5a2a2a", robe2: "#d4af37", hair: "#2a2018", beardColor: "#2a2018" }, facts: [
      ["Создал огромную державу — от Ирака до Сырдарьи и Газни.", "Iroqdan Sirdaryo va G'aznagacha ulkan saltanat tuzdi."],
      ["Но держава была непрочной: многие земли завоёваны недавно, народ устал от налогов.", "Ammo saltanat mo'rt edi: ko'p yerlar yaqinda bosib olingan, xalq soliqlardan charchagan."],
      ["Ссора с халифом и с духовенством (казнь шейха Маджд ад-Дина Багдади) ослабила его авторитет.", "Xalifa va ruhoniylar bilan nizo (shayx Majdiddin Bag'dodiyning qatl etilishi) obro'sini tushirdi."]
    ]},
    { type: "points", title: ["Слабые места державы", "Saltanatning zaif tomonlari"], items: [
      { h: ["Двоевластие", "Ikki hokimiyatlilik"], t: ["Мать султана Туркан-хатун имела свой диван и указы; кипчакские эмиры слушались её.", "Sulton onasi Turkon xotunning o'z devoni va farmonlari bor edi; qipchoq amirlari unga bo'ysungan."] },
      { h: ["Наследник", "Valiahd"], t: ["Туркан-хатун добилась, чтобы наследником стал младший Узлаг-шах, а не храбрый Джалал ад-Дин.", "Turkon xotun valiahd qilib jasur Jaloliddinni emas, kichik O'zlog'shohni tayinlatdi."] },
      { h: ["Наёмники", "Yollanma qo'shin"], t: ["Армия из кипчаков и канглы — верна родне, а не стране.", "Qo'shin qipchoq va qang'lilardan — yurtga emas, qarindoshlariga sodiq."] }
    ]}
  ],
  recap: [
    { h: ["1200", "1200"], t: ["Алауддин Мухаммад на троне.", "Alouddin Muhammad taxtda."] },
    { h: ["Туркан-хатун", "Turkon xotun"], t: ["Двоевластие.", "Ikki hokimiyatlilik."] }
  ],
  qa: [
    { q: ["Почему огромная держава была слабой?", "Ulkan saltanat nega zaif edi?"], a: ["Двоевластие, недовольство народа, ненадёжная армия, ссора с халифом.", "Ikki hokimiyatlilik, xalq noroziligi, ishonchsiz qo'shin, xalifa bilan nizo."] },
    { q: ["Кто такая Туркан-хатун?", "Turkon xotun kim?"], a: ["Мать Хорезмшаха из кипчаков, имевшая собственную власть.", "Xorazmshohning qipchoq urug'idan bo'lgan, o'z hokimiyatiga ega onasi."] }
  ],
  quiz: [
    { q: ["Столица Хорезмшахов:", "Xorazmshohlar poytaxti:"], o: [["Ургенч", "Urganch"], ["Бухара", "Buxoro"], ["Мерв", "Marv"], ["Газни", "G'azna"]], a: 0 },
    { q: ["Кого разгромил Мухаммад в 1210 г.?", "Muhammad 1210-yilda kimni tor-mor qildi?"], o: [["Каракитаев", "Qoraxitoylarni"], ["Монголов", "Mo'g'ullarni"], ["Сельджуков", "Saljuqiylarni"], ["Османов", "Usmonlilarni"]], a: 0 }
  ],
  cards: [
    { f: ["Ануштегиниды", "Anushteginiylar"], b: ["Династия хорезмшахов", "Xorazmshohlar sulolasi"] },
    { f: ["Туркан-хатун", "Turkon xotun"], b: ["Мать султана, глава кипчакской знати", "Sulton onasi, qipchoq zodagonlari boshlig'i"] }
  ],
  order: [["Мухаммад на троне", "Muhammad taxtda"], ["Победа над каракитаями", "Qoraxitoylar ustidan g'alaba"], ["Конец Караханидов", "Qoraxoniylar tugashi"], ["Поход на Багдад", "Bag'dod yurishi"]],
  orderTitle: ["Порядок событий", "Voqealar tartibi"],
  homework: ["Назвать три причины слабости державы.", "Saltanat zaifligining uch sababini aytish."]
},
{
  id: 2, num: "2",
  title: ["Взаимоотношения между Хорезмом и Монгольским государством", "Xorazm va Mo'g'ullar davlati o'rtasidagi munosabatlar"],
  sub: ["Посольства и отрарская трагедия", "Elchiliklar va O'tror fojiasi"],
  slides: [
    { type: "timeline", title: ["Путь к войне", "Urushga yo'l"], events: [
      { y: "1206", t: ["Курултай на Ононе: Темучин провозглашён Чингисханом", "Onon bo'yidagi qurultoy: Temuchin Chingizxon deb e'lon qilindi"] },
      { y: "1215", t: ["Монголы взяли Пекин; Хорезмшах послал туда Бахауддина Рази — разведать силу монголов", "Mo'g'ullar Pekinni oldi; Xorazmshoh u yerga Bahouddin Roziyni — kuchlarini bilish uchun yubordi"] },
      { y: "1218", t: ["Посольство Махмуда Ялавача: договор о мире и торговле, Чингисхан назвал султана «сыном»", "Mahmud Yalavoch elchiligi: tinchlik va savdo shartnomasi, Chingizxon sultonni «o'g'lim» dedi"] },
      { y: "1218", t: ["Отрар: наместник Гайыр-хан (Иналчик) перебил караван из 450 купцов, назвав их шпионами", "O'tror: noib G'oyirxon (Inolchiq) 450 savdogarli karvonni josus deb qirib tashladi"] },
      { y: "1219", t: ["Султан казнил посла Ибн Кафраджа Бугру — война стала неизбежной", "Sulton elchi Ibn Kafroj Bug'roni qatl ettirdi — urush muqarrar bo'ldi"] }
    ]},
    { type: "relic", kind: "karvon", name: ["Отрарский караван", "O'tror karvoni"], what: ["Повод к войне", "Urush bahonasi"], facts: [
      ["Около 450 мусульманских купцов на 500 верблюдах везли золото, серебро, шёлк, меха.", "450 ga yaqin musulmon savdogar 500 tuyada oltin, kumush, ipak, mo'yna olib kelgan."],
      ["Гайыр-хан, родственник Туркан-хатун, обвинил их в шпионаже и казнил; спасся лишь один погонщик.", "Turkon xotunning qarindoshi G'oyirxon ularni josuslikda ayblab qatl etdi; faqat bitta tuyakash qochib qutuldi."],
      ["Товары были проданы в Бухаре, деньги отправлены султану.", "Mollar Buxoroda sotilib, puli sultonga jo'natildi."]
    ]},
    { type: "points", title: ["Кто был прав?", "Kim haq edi?"], items: [
      { h: ["Монголы", "Mo'g'ullar"], t: ["Действительно собирали сведения через купцов — разведка была частью их тактики.", "Haqiqatan ham savdogarlar orqali ma'lumot to'plaganlar — razvedka taktikaning bir qismi edi."] },
      { h: ["Султан", "Sulton"], t: ["Казнь послов нарушила древний обычай неприкосновенности посла.", "Elchilarni o'ldirish elchi daxlsizligi haqidagi qadimiy odatni buzdi."] },
      { h: ["Итог", "Natija"], t: ["Чингисхан получил повод для давно задуманного похода на запад.", "Chingizxon g'arbga oldindan rejalangan yurish uchun bahona topdi."] }
    ]}
  ],
  recap: [
    { h: ["1218", "1218"], t: ["Отрарская трагедия.", "O'tror fojiasi."] },
    { h: ["1206", "1206"], t: ["Чингисхан.", "Chingizxon."] }
  ],
  qa: [
    { q: ["Почему казнь посла считалась тяжким преступлением?", "Elchini o'ldirish nega og'ir jinoyat hisoblangan?"], a: ["Посол неприкосновенен — это древний закон всех народов.", "Elchi daxlsiz — bu barcha xalqlarning qadimiy qonuni."] },
    { q: ["Можно ли было избежать войны?", "Urushning oldini olish mumkin edimi?"], a: ["Обсудить: выдача Гайыр-хана, переговоры, но у Чингисхана были свои планы.", "Muhokama: G'oyirxonni topshirish, muzokara, ammo Chingizxonning o'z rejalari bor edi."] }
  ],
  quiz: [
    { q: ["Наместник Отрара:", "O'tror noibi:"], o: [["Гайыр-хан", "G'oyirxon"], ["Темур Малик", "Temur Malik"], ["Махмуд Ялавач", "Mahmud Yalavoch"], ["Тогай-хан", "Tog'oyxon"]], a: 0 },
    { q: ["Год отрарской трагедии:", "O'tror fojiasi yili:"], o: ["1206", "1215", "1218", "1221"], a: 2 }
  ],
  cards: [
    { f: ["Махмуд Ялавач", "Mahmud Yalavoch"], b: ["Хорезмиец, посол и позднее наместник монголов", "Xorazmlik, mo'g'ullar elchisi va keyin noibi"] },
    { f: ["Курултай", "Qurultoy"], b: ["Съезд знати у монголов", "Mo'g'ul zodagonlari qurultoyi"] }
  ],
  homework: ["Написать письмо от имени посла о судьбе каравана.", "Elchi nomidan karvon taqdiri haqida maktub yozish."]
},
{
  id: 3, num: "3",
  title: ["Меры Мухаммада Хорезмшаха по обороне страны и их последствия", "Muhammad Xorazmshohning mamlakat mudofaasi choralari va oqibatlari"],
  sub: ["Отрар, Бухара, Самарканд, Ходжент, Ургенч", "O'tror, Buxoro, Samarqand, Xo'jand, Urganch"],
  slides: [
    { type: "points", title: ["Роковое решение", "Halokatli qaror"], items: [
      { h: ["Совет", "Kengash"], t: ["Джалал ад-Дин предлагал собрать войско и дать бой в поле; султан решил раздать войска по крепостям.", "Jaloliddin qo'shinni to'plab ochiq jang qilishni taklif qildi; sulton qo'shinni qal'alarga bo'lib yubordi."] },
      { h: ["Налоги", "Soliqlar"], t: ["Трижды за год собрали налог на стены Самарканда — народ озлобился.", "Bir yilda uch marta Samarqand devori uchun soliq olindi — xalq g'azablandi."] },
      { h: ["Бегство", "Qochish"], t: ["Султан отступил в Хорасан и умер в 1220 г. на острове Абескун в Каспии.", "Sulton Xurosonga chekindi va 1220-yilda Kaspiydagi Abesqun orolida vafot etdi."] }
    ]},
    { type: "map", title: ["Поход Чингисхана 1219–1221", "Chingizxon yurishi 1219–1221"], steps: [
      { view: [55, 34, 76, 46], year: ["Осень 1219", "1219-yil kuzi"], text: ["200 тыс. воинов, 4 части: Чагатай и Угэдэй — Отрар, Джучи — Дженд и Сыгнак, Алак-нойон — Ходжент, Чингисхан — Бухара.", "200 ming askar, 4 qism: Chig'atoy va O'qtoy — O'tror, Jo'ji — Jand va Sig'noq, Olaq no'yon — Xo'jand, Chingizxon — Buxoro."], routes: [["otror", "jand", "signoq"], ["otror", "banokat", "xojand"], ["otror", "buxoro"]] },
      { view: [55, 34, 76, 46], year: ["Отрар, 5+1 мес.", "O'tror, 5+1 oy"], text: ["Гайыр-хан и Карача-хаджиб; Карача сдался — враг казнил предателя; Гайыр-хан бился до конца.", "G'oyirxon va Qoracha hojib; Qoracha taslim bo'ldi — dushman xoinni qatl qildi; G'oyirxon oxirigacha jang qildi."], battles: [{ c: "otror" }] },
      { view: [55, 34, 76, 46], year: ["16 февраля 1220", "1220-yil 16-fevral"], text: ["Бухара пала через 12 дней; город сожжён, жители засыпали песком мавзолей Саманидов; храбрый Кук-хан бился в цитадели.", "Buxoro 12 kunda quladi; shahar yondirildi, aholi Somoniylar maqbarasini qum bilan ko'mdi; botir Ko'kxon arkda jang qildi."], battles: [{ c: "buxoro" }] },
      { view: [55, 34, 76, 46], year: ["Март 1220", "1220-yil mart"], text: ["Самарканд: 110 тыс. воинов и 20 слонов; Чингисхан перекрыл водопровод Джуйи Арзиз, 30 тыс. ремесленников угнаны.", "Samarqand: 110 ming askar va 20 fil; Chingizxon Jo'yi Arziz suv yo'lini to'sdi, 30 ming hunarmand asir olindi."], battles: [{ c: "samarqand" }] },
      { view: [55, 34, 76, 46], year: ["1221, 7 месяцев", "1221, 7 oy"], text: ["Ургенч: 76-летний Наджм ад-Дин Кубро погиб с мечом; город затоплен водами Амударьи.", "Urganch: 76 yoshli Najmiddin Kubro qilich bilan halok bo'ldi; shahar Amudaryo suviga g'arq qilindi."], battles: [{ c: "urganch" }] }
    ]},
    { type: "person", name: ["Темур Малик", "Temur Malik"], years: ["† ок. 1230", "† 1230-yillar"], role: ["Правитель Ходжента, герой обороны", "Xo'jand hokimi, mudofaa qahramoni"], look: { hat: "helmet", beard: "short", robe: "#3a3a4a", robe2: "#a08050", hair: "#1e1610", beardColor: "#1e1610" }, facts: [
      ["Укрепился на острове Сырдарьи с 1000 воинов против 20 тыс. (потом ещё 50 тыс.) монголов.", "Sirdaryo orolida 1000 askar bilan 20 ming (keyin yana 50 ming) mo'g'ulga qarshi turdi."],
      ["Построил 12 лодок, обитых войлоком с глиной, — стрелы и огонь их не брали; с боями прошёл до Дженда.", "Kigiz va loy bilan qoplangan 12 qayiq yasadi — o'q va olov ta'sir qilmadi; jang bilan Jandgacha bordi."],
      ["Ушёл к Джалал ад-Дину; после его гибели жил в Оше, где был узнан и казнён монголами.", "Jaloliddin huzuriga ketdi; u halok bo'lgach O'shda yashadi, mo'g'ullar tanib qatl etdi."]
    ]},
    { type: "quote", text: ["«О Родина — или славная смерть!»", "«Yo Vatan, yo sharafli o'lim!»"], by: ["Наджм ад-Дин Кубро, Ургенч, 1221", "Najmiddin Kubro, Urganch, 1221"] }
  ],
  recap: [
    { h: ["1220", "1220"], t: ["Падение Бухары и Самарканда.", "Buxoro va Samarqandning qulashi."] },
    { h: ["1221", "1221"], t: ["Падение Ургенча.", "Urganchning qulashi."] }
  ],
  qa: [
    { q: ["В чём была ошибка Мухаммада?", "Muhammadning xatosi nimada edi?"], a: ["Раздробил армию по крепостям вместо одного сильного войска.", "Bitta kuchli qo'shin o'rniga qo'shinni qal'alarga bo'lib yubordi."] },
    { q: ["Чем знаменит Темур Малик?", "Temur Malik nimasi bilan mashhur?"], a: ["Обороной Ходжента и боевыми лодками.", "Xo'jand mudofaasi va jangovar qayiqlari bilan."] }
  ],
  quiz: [
    { q: ["Сколько дней держалась Бухара?", "Buxoro necha kun turdi?"], o: ["3", "12", "40", "200"], a: 1 },
    { q: ["Кто сказал «О Родина или славная смерть»?", "«Yo Vatan, yo sharafli o'lim» kim aytgan?"], o: [["Наджм ад-Дин Кубро", "Najmiddin Kubro"], ["Джалал ад-Дин", "Jaloliddin"], ["Гайыр-хан", "G'oyirxon"], ["Темур Малик", "Temur Malik"]], a: 0 },
    { q: ["Где умер Мухаммад Хорезмшах?", "Muhammad Xorazmshoh qayerda vafot etdi?"], o: [["Остров Абескун", "Abesqun oroli"], ["Ургенч", "Urganch"], ["Багдад", "Bag'dod"], ["Газни", "G'azna"]], a: 0 }
  ],
  cards: [
    { f: ["Джуйи Арзиз", "Jo'yi Arziz"], b: ["«Свинцовый канал» — водопровод Самарканда", "«Qo'rg'oshin ariq» — Samarqand suv quvuri"] },
    { f: ["Лашкари берун", "Lashkari berun"], b: ["Внешнее войско, присланное в Отрар", "O'trorga yuborilgan tashqi qo'shin"] }
  ],
  match: [[["Отрар", "O'tror"], ["Гайыр-хан", "G'oyirxon"]], [["Ходжент", "Xo'jand"], ["Темур Малик", "Temur Malik"]], [["Ургенч", "Urganch"], ["Наджм ад-Дин Кубро", "Najmiddin Kubro"]], [["Бухара", "Buxoro"], ["Кук-хан", "Ko'kxon"]]],
  order: [["Отрар", "O'tror"], ["Бухара", "Buxoro"], ["Самарканд", "Samarqand"], ["Ургенч", "Urganch"]],
  orderTitle: ["Порядок падения городов", "Shaharlarning qulash tartibi"],
  homework: ["Рассказ о защитнике одного города.", "Bitta shahar himoyachisi haqida hikoya."]
},
{
  id: 4, num: "4",
  title: ["Джалал ад-Дин Мангуберди", "Jaloliddin Manguberdi"],
  sub: ["От Нисы до Инда", "Nisodan Sindgacha"],
  slides: [
    { type: "person", name: ["Джалал ад-Дин Мангуберди", "Jaloliddin Manguberdi"], years: "1199–1231", role: ["Последний хорезмшах, полководец", "So'nggi Xorazmshoh, sarkarda"], look: { hat: "helmet", beard: "short", robe: "#1f3a5a", robe2: "#d4af37", hair: "#1e1610", beardColor: "#1e1610" }, facts: [
      ["Старший сын Мухаммада; «Мангуберди» — «Богом данный».", "Muhammadning to'ng'ich o'g'li; «Manguberdi» — «Tangri bergan»."],
      ["Перед смертью отец сам назначил его наследником.", "Otasi o'limi oldidan uni o'zi valiahd qilib tayinladi."],
      ["11 лет без отдыха сражался с монголами — от Инда до Кавказа.", "11 yil tinimsiz mo'g'ullar bilan jang qildi — Sinddan Kavkazgacha."]
    ]},
    { type: "map", title: ["Первые победы", "Ilk g'alabalar"], steps: [
      { view: [55, 28, 76, 42], year: ["Начало 1221", "1221-yil boshi"], text: ["Ниса: с 300 воинами разбил 700 монголов из засады.", "Niso: 300 askar bilan pistirmadagi 700 mo'g'ulni yengdi."], battles: [{ c: "nisa" }], routes: [["urganch", "nisa"]] },
      { view: [55, 28, 76, 42], year: ["Валиян", "Valiyon"], text: ["Первая крупная победа над монголами.", "Mo'g'ullar ustidan birinchi yirik g'alaba."], routes: [["nisa", "hirot", "gazna"]] },
      { view: [55, 28, 76, 42], year: "1221", text: ["Парван у Газни: разбито 45-тысячное войско Шики-Хутуху — крупнейшее поражение монголов в той войне.", "G'azna yonidagi Parvon: Shiki-Xutuxuning 45 minglik qo'shini yengildi — o'sha urushda mo'g'ullarning eng katta mag'lubiyati."], battles: [{ c: "parvon" }] },
      { view: [55, 28, 76, 42], year: ["После Парвана", "Parvondan keyin"], text: ["Ссора из-за арабского коня: Сайф ад-Дин Игрок, Азам Малик и Музаффар Малик ушли с войсками.", "Arab oti uchun janjal: Sayfiddin Ig'roq, A'zam Malik va Muzaffar Malik qo'shinlari bilan ketib qoldi."] }
    ]},
    { type: "battle", title: ["Битва на Инде", "Sind daryosi bo'yidagi jang"], year: ["25 ноября 1221", "1221-yil 25-noyabr"], place: ["Берег Инда", "Sind daryosi qirg'og'i"], terrain: "river",
      a: { n: ["Джалал ад-Дин", "Jaloliddin"], c: "gold", k: "cav" }, b: { n: ["Чингисхан", "Chingizxon"], c: "red", k: "cav" },
      phases: [
        { t: ["Войско втрое меньше выстроено полумесяцем: правый фланг у горы, левый — у реки. Окружить нельзя.", "Uch baravar kam qo'shin yarim oy shaklida: o'ng qanot tog' etagida, chap qanot daryo bo'yida. O'rab bo'lmaydi."], a: [[118, 20], [112, 48], [118, 76]], b: [[165, 15], [172, 35], [165, 50], [172, 65], [165, 82]] },
        { t: ["Чингисхан бьёт по флангам — начинается открытый бой.", "Chingizxon qanotlarga zarba beradi — ochiq jang boshlanadi."], a: [[125, 25], [120, 48], [125, 72]], b: [[140, 20], [145, 38], [140, 50], [145, 62], [140, 78]], fx: "clash" },
        { t: ["Из засады выходят 10 тыс. отборных воинов — хорезмийцы прижаты к реке.", "Pistirmadan 10 ming saralangan askar chiqadi — xorazmliklar daryoga qisiladi."], a: [[110, 35], [107, 50], [110, 65]], b: [[135, 15], [130, 35], [125, 50], [130, 65], [135, 85]], fx: "clash" },
        { t: ["Джалал ад-Дин на коне прыгнул с обрыва в Инд и переплыл с 4 тыс. воинов. Чингисхан: «У отца должен быть только такой сын!»", "Jaloliddin otda jarlikdan Sindga sakrab, 4 ming askar bilan suzib o'tdi. Chingizxon: «Otaning o'g'li shunday bo'lishi kerak!»"], a: [[45, 50], null, null], b: [[118, 25], [114, 40], [112, 50], [114, 60], [118, 75]] }
      ]
    },
    { type: "points", title: ["Память о прыжке", "Sakrash xotirasi"], items: [
      { h: ["«От сакраши»", "«Ot sakrashi»"], t: ["Один берег Инда и сегодня зовут «Прыжок коня», другой — «Чоли Джалоли».", "Sind daryosining bir qirg'og'i hozir ham «Ot sakrashi», ikkinchisi — «Cho'li Jaloliy» deb ataladi."] },
      { h: ["Конь", "Ot"], t: ["Султан больше не ездил на этом коне; конь жил с ним 5 лет и погиб при взятии Тбилиси.", "Sulton bu otni boshqa minmadi; ot u bilan 5 yil yashab, Tbilisi olinishida halok bo'ldi."] }
    ]}
  ],
  recap: [
    { h: ["Парван", "Parvon"], t: ["Крупнейшая победа.", "Eng katta g'alaba."] },
    { h: ["Инд, 1221", "Sind, 1221"], t: ["Легендарный прыжок.", "Afsonaviy sakrash."] }
  ],
  qa: [
    { q: ["Почему Джалал ад-Дин не удержал армию после Парвана?", "Jaloliddin Parvondan keyin qo'shinni nega saqlab qola olmadi?"], a: ["Эмиры поссорились из-за добычи и ушли.", "Amirlar o'lja uchun janjallashib ketib qoldi."] },
    { q: ["Как построение полумесяцем помогло на Инде?", "Sindda yarim oy shaklidagi saf qanday yordam berdi?"], a: ["Фланги упирались в гору и реку — окружить было нельзя.", "Qanotlar tog' va daryoga tiralgan — o'rab olib bo'lmasdi."] }
  ],
  quiz: [
    { q: ["Значение имени «Мангуберди»:", "«Manguberdi» ma'nosi:"], o: [["Богом данный", "Tangri bergan"], ["Железный", "Temir"], ["Лев", "Arslon"], ["Великий хан", "Ulug' xon"]], a: 0 },
    { q: ["Где Джалал ад-Дин разбил 45-тысячное войско?", "Jaloliddin 45 minglik qo'shinni qayerda yengdi?"], o: [["Парван", "Parvon"], ["Инд", "Sind"], ["Ниса", "Niso"], ["Арзинджан", "Arzinjon"]], a: 0 },
    { q: ["Дата битвы на Инде:", "Sind jangi sanasi:"], o: [["25 ноября 1221", "1221-yil 25-noyabr"], ["16 февраля 1220", "1220-yil 16-fevral"], ["1225", "1225"], ["1231", "1231"]], a: 0 }
  ],
  cards: [
    { f: ["Рикобдар", "Rikobdor"], b: ["Конюх, ведавший конями султана", "Sulton otlariga qarovchi otboqar"] },
    { f: ["Шики-Хутуху", "Shiki-Xutuxu"], b: ["Монгольский полководец, разбитый при Парване", "Parvonda yengilgan mo'g'ul sarkardasi"] }
  ],
  order: [["Ниса", "Niso"], ["Валиян", "Valiyon"], ["Парван", "Parvon"], ["Инд", "Sind"]],
  orderTitle: ["Порядок сражений", "Janglar tartibi"],
  homework: ["Нарисовать схему битвы на Инде.", "Sind jangi chizmasini chizish."]
},
{
  id: 5, num: "5",
  title: ["Джалал ад-Дин на пути восстановления государства Хорезмшахов", "Jaloliddin Xorazmshohlar davlatini tiklash yo'lida"],
  sub: ["Индия, Ирак, Кавказ — до 1231 года", "Hindiston, Iroq, Kavkaz — 1231-yilgacha"],
  slides: [
    { type: "map", title: ["Последние походы", "So'nggi yurishlar"], steps: [
      { view: [36, 28, 78, 46], year: "1222–1224", text: ["Северная Индия: 3 года правления; делийский султан Илтутмыш заключил союз, но переманил двух полководцев.", "Shimoliy Hindiston: 3 yillik hukmronlik; Dehli sultoni Iltutmish ittifoq tuzdi, lekin ikki sarkardani og'dirib oldi."], marks: [{ c: "dehli", t: ["Дели", "Dehli"] }] },
      { view: [36, 28, 78, 46], year: "1224", text: ["Ирак: Керман, Фарс, Исфахан признали его власть; брат Гийас ад-Дин недоволен.", "Iroq: Kirmon, Fors, Isfahon uning hokimiyatini tan oldi; ukasi G'iyosiddin norozi."], routes: [["dehli", "sheroz", "isfahon"]] },
      { view: [36, 28, 78, 46], year: "1225", text: ["Разбит 20-тысячный отряд халифа ан-Насира; взяты Марага и Тебриз (Азербайджан).", "Xalifa an-Nosirning 20 minglik qo'shini yengildi; Marog'a va Tabriz (Ozarbayjon) olindi."], routes: [["isfahon", "bagdod"], ["isfahon", "tabriz"]] },
      { view: [36, 28, 78, 46], year: "1225–1226", text: ["У Гарни разбито 60-тысячное войско грузин; Тбилиси взят, Грузия покорена.", "Garni yonida 60 minglik gruzin qo'shini yengildi; Tbilisi olindi, Gruziya bo'ysundirildi."], battles: [{ c: "tiflis" }], routes: [["tabriz", "tiflis"]] },
      { view: [36, 28, 78, 46], year: "1227", text: ["Под Исфаханом разбил монголов Тайнал-нойона: «Он настоящий богатырь своего времени».", "Isfahon yonida Taynal no'yon mo'g'ullarini yengdi: «U o'z zamonasining haqiqiy botiri»."], battles: [{ c: "isfahon" }] },
      { view: [36, 28, 78, 46], year: "1230–1231", text: ["Арзинджан: разбит союзом Конии, Джазиры, Дамаска и Египта; в 1231 г. погиб в горах Курдистана.", "Arzinjon: Konya, Jazira, Damashq va Misr ittifoqidan yengildi; 1231-yilda Kurdiston tog'larida halok bo'ldi."], battles: [{ c: "arzinjan" }, { c: "mardin" }] }
    ]},
    { type: "points", title: ["Предательства", "Xiyonatlar"], items: [
      { h: ["Брат", "Uka"], t: ["Гийас ад-Дин Пиршах первым встал на путь измены.", "G'iyosiddin Pirshoh birinchi bo'lib xiyonat yo'liga kirdi."] },
      { h: ["Визирь", "Vazir"], t: ["Шараф аль-Мульк писал соседям, прося отнять у султана власть, — казнён.", "Sharaf ul-Mulk qo'shnilarga sultondan hokimiyatni tortib olishni so'rab yozgan — qatl etildi."] },
      { h: ["Соседи", "Qo'shnilar"], t: ["Султан Конии Кайкубад объединил всех против Джалал ад-Дина.", "Konya sultoni Kayqubod hammani Jaloliddinga qarshi birlashtirdi."] }
    ]},
    { type: "quote", text: ["«Избавившись от тигра, погиб от шакала». Ибн Василь называл его «крепостью между монголами и мусульманами».", "«Yo'lbarsdan qutulib, chiyabo'ridan halok bo'ldi». Ibn Vosil uni «mo'g'ullar va musulmonlar orasidagi qal'a» deb atagan."], by: ["Историки XIII века", "XIII asr tarixchilari"] }
  ],
  recap: [
    { h: ["1225", "1225"], t: ["Победа у Гарни.", "Garni g'alabasi."] },
    { h: ["1231", "1231"], t: ["Гибель Джалал ад-Дина.", "Jaloliddinning halok bo'lishi."] }
  ],
  qa: [
    { q: ["Почему не удалось объединить мусульманских правителей против монголов?", "Musulmon hukmdorlarini mo'g'ullarga qarshi nega birlashtirib bo'lmadi?"], a: ["Они боялись Джалал ад-Дина больше, чем монголов, и предали его.", "Ular Jaloliddindan mo'g'ullardan ko'ra ko'proq qo'rqib, unga xiyonat qildi."] },
    { q: ["Что значит «крепость между монголами и мусульманами»?", "«Mo'g'ullar va musulmonlar orasidagi qal'a» nima degani?"], a: ["Пока он жил, монголы не шли дальше на запад.", "U tirik ekan, mo'g'ullar g'arbga ilgarilay olmadi."] }
  ],
  quiz: [
    { q: ["Где Джалал ад-Дин разбил грузин?", "Jaloliddin gruzinlarni qayerda yengdi?"], o: [["Гарни", "Garni"], ["Парван", "Parvon"], ["Басра", "Basra"], ["Ниса", "Niso"]], a: 0 },
    { q: ["Год гибели Джалал ад-Дина:", "Jaloliddin halok bo'lgan yil:"], o: ["1221", "1226", "1231", "1240"], a: 2 }
  ],
  cards: [
    { f: ["Тайнал-нойон", "Taynal no'yon"], b: ["Монгольский полководец, разбитый под Исфаханом", "Isfahon yonida yengilgan mo'g'ul sarkardasi"] },
    { f: ["Арзинджан", "Arzinjon"], b: ["Поражение 1230 г. от союза соседей", "1230-yil qo'shnilar ittifoqidan mag'lubiyat"] }
  ],
  order: [["Индия", "Hindiston"], ["Ирак", "Iroq"], ["Гарни", "Garni"], ["Исфахан", "Isfahon"], ["Арзинджан", "Arzinjon"]],
  orderTitle: ["Порядок событий", "Voqealar tartibi"],
  homework: ["Посмотреть фильм «Джалалиддин» и сравнить с учебником.", "«Jaloliddin» filmini ko'rib, darslik bilan solishtirish."]
}
);
