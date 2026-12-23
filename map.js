window.HMap = (() => {
  const S = 10, LON0 = -165, LAT0 = 72, LON1 = 180, LAT1 = -56;
  const W = (LON1 - LON0) * S, H = (LAT0 - LAT1) * S;
  const NS = "http://www.w3.org/2000/svg";
  const P = (lon, lat) => [(lon - LON0) * S, (LAT0 - lat) * S];
  const pts = a => a.map(([lo, la]) => P(lo, la).map(v => v.toFixed(1)).join(","));
  const poly = a => "M" + pts(a).join("L") + "Z";
  const pl = a => "M" + pts(a).join("L");

  /* qo'lda chizilgan zaxira (internet bo'lmasa) */
  const SEAS = [
    [[47.6,46.0],[48.6,46.6],[49.6,46.6],[51.2,47.0],[53.0,46.8],[53.2,45.6],[52.8,45.3],[51.3,44.7],[50.9,44.3],[51.5,43.4],[52.7,42.4],[53.0,41.6],[53.9,41.2],[52.9,40.3],[53.9,39.3],[53.9,37.9],[53.9,37.2],[52.0,36.7],[50.3,37.2],[49.0,37.6],[48.9,38.4],[49.2,39.4],[49.6,40.2],[50.3,40.4],[49.5,40.8],[48.6,41.8],[47.6,42.9],[47.4,43.6],[46.8,44.4],[47.2,45.0]],
    [[30.0,46.4],[30.7,46.5],[31.6,46.6],[33.6,46.1],[32.6,45.4],[33.5,44.6],[34.5,44.4],[35.5,45.0],[36.5,45.3],[37.3,44.9],[38.0,44.4],[39.7,43.6],[41.6,41.6],[41.5,41.2],[40.0,40.9],[38.3,40.9],[36.5,41.3],[35.0,42.0],[33.5,42.0],[32.0,41.7],[31.2,41.1],[29.1,41.2],[28.0,41.6],[27.8,42.7],[28.6,43.7],[28.8,44.9],[29.7,45.3]],
    [[-12,36],[-5.6,36.0],[0,38.8],[3,42.5],[6,43.1],[9,44.3],[12.4,41.6],[15.6,38.0],[18.5,40.2],[12.3,45.4],[19.5,41.7],[22.5,36.5],[24,40.9],[26.7,40.4],[26.6,38.1],[27.6,36.8],[29.6,36.2],[32.8,36.1],[36.2,36.6],[35.9,34.6],[34.5,31.5],[32.3,31.2],[30.0,31.4],[25.0,31.6],[20,30.5],[15,32.5],[10.5,34],[10,37],[2,36.6],[-12,33]],
    [[48.0,30.0],[50.1,30.0],[51.4,27.9],[54.4,26.7],[56.3,27.2],[57.3,25.8],[61.5,25.2],[66.5,25.4],[67.6,23.9],[69.0,22.4],[72.6,21.0],[73.5,15.0],[76.5,8.5],[80,4],[52,4],[52.0,16.0],[57.8,18.9],[59.8,22.5],[56.6,24.5],[56.4,26.3],[55.5,25.6],[51.6,24.3],[50.1,25.9],[48.6,28.0]],
    [[32.5,30.0],[34.6,25.5],[37.0,21.5],[39.0,12.0],[44.0,12.0],[40.0,20.0],[38.0,24.0],[35.0,28.0],[34.3,27.8]],
    [[80,15],[80.3,13],[82.3,17],[86.0,19.5],[88.2,21.6],[91.8,22.3],[94,18],[98,16],[98,4],[80,4]],
    [[106,20],[108,21.5],[110,20],[113,22.3],[117,23.5],[120,26.5],[122,30.5],[121,32],[120,34.5],[119,37],[122,37.5],[121.5,39],[118,39],[121,41],[125,39.5],[126,37],[126.5,34.5],[129.2,35.2],[129.5,37.5],[128,40],[130,42.5],[135,43.5],[140,48],[145,50],[145,4],[104,4],[105,9],[109,12],[108.5,16]],
    [[-12,62],[5,62],[5,58],[8,57],[10,59],[13,55.5],[20,54.5],[21.5,57],[24,57.2],[24,59.4],[30,60],[22.5,60],[22,63],[-12,63]],
    [[-12,36],[-9,37],[-9.5,39],[-8.8,42],[-9.3,43.2],[-1.6,43.4],[-1.2,46],[-2.8,47.3],[-4.7,48.4],[-1.6,48.8],[1.5,50.2],[4.5,51.5],[4.9,53],[8.6,53.9],[8.6,57.1],[5,58],[5,62],[-12,62]]
  ];
  const BRIT = [[-5.7,50.0],[1.4,51.2],[1.7,52.7],[0.3,53.4],[-1.6,55.5],[-2.1,57.7],[-3.1,58.6],[-5.0,58.6],[-6.2,57.5],[-5.6,55.4],[-3.1,54.9],[-4.9,53.3],[-4.6,52.0],[-5.3,51.7]];
  const IRL = [[-6.0,52.2],[-6.2,54.0],[-5.5,55.2],[-8.2,55.2],[-10.0,53.5],[-10.3,51.8],[-8.0,51.6]];
  const LAKES = [
    [[59.2,46.6],[60.3,46.5],[61.3,46.4],[61.8,45.3],[61.2,44.2],[60.3,43.6],[59.0,43.6],[58.4,44.5],[58.6,45.6]],
    [[73.6,46.2],[74.6,46.7],[76.0,46.6],[77.5,46.3],[79.0,46.9],[79.3,46.5],[78.0,45.9],[76.5,46.0],[75.0,45.8],[74.0,45.6]],
    [[76.2,42.5],[77.0,42.75],[78.2,42.65],[78.4,42.35],[77.4,42.2],[76.4,42.25]]
  ];
  const RIV = [
    [[71.8,37.1],[70.2,37.6],[69.0,37.2],[67.8,37.2],[66.5,37.4],[65.6,38.2],[64.2,39.0],[63.0,40.0],[62.0,40.9],[61.0,41.6],[60.2,42.2],[59.8,43.0],[59.6,43.8]],
    [[72.8,40.9],[71.3,40.9],[70.2,40.4],[69.0,40.5],[68.6,41.3],[68.2,42.4],[67.0,43.9],[65.6,44.8],[64.2,45.5],[62.5,46.0],[61.3,46.1]],
    [[70.0,39.4],[68.5,39.5],[67.0,39.7],[65.5,39.9],[64.4,39.6]],
    [[49.0,61],[48.8,55.4],[48.6,54.3],[49.3,53.3],[48.0,52.2],[46.5,51.3],[45.6,50.0],[44.5,48.8],[45.4,48.0],[46.6,47.3],[47.6,46.6],[48.0,46.2]],
    [[79.0,33.0],[76.5,34.8],[74.6,35.6],[73.0,34.0],[72.1,33.0],[71.2,31.0],[70.3,28.7],[68.8,27.0],[68.3,25.3],[67.6,24.2]],
    [[78.2,30.6],[79.0,28.0],[80.6,26.6],[83.0,25.5],[85.5,25.4],[87.5,24.8],[88.4,23.5],[88.6,22.0]],
    [[39.5,39.4],[38.8,37.8],[38.2,36.5],[40.0,35.2],[41.4,34.4],[43.0,33.5],[44.4,32.5],[45.8,31.2],[47.0,30.9],[48.0,30.0]],
    [[40.6,38.4],[42.0,37.3],[43.1,36.3],[43.6,35.0],[44.4,33.3],[45.6,32.5],[46.8,31.6],[47.4,31.0],[48.0,30.0]],
    [[31.0,24.0],[32.9,24.1],[32.6,26.0],[31.2,28.0],[31.2,30.1],[30.8,31.4]],
    [[8.2,48.0],[9.0,47.6],[7.6,47.6],[8.2,49.0],[7.6,50.3],[6.8,51.2],[5.9,51.9],[4.5,51.9]],
    [[8.2,48.0],[10.0,48.4],[13.4,48.6],[16.4,48.2],[18.9,47.6],[19.0,45.6],[20.5,44.8],[22.6,44.6],[25.0,43.7],[28.0,44.4],[29.7,45.2]],
    [[30.5,55.0],[30.6,52.0],[30.5,50.45],[32.0,49.0],[33.5,47.6],[32.0,46.6]],
    [[96.0,35.0],[100.0,36.0],[103.6,36.1],[106.5,39.0],[110.0,40.5],[111.5,38.5],[110.4,35.5],[113.6,34.8],[116.5,35.6],[118.5,37.5]],
    [[91.0,33.5],[97.0,32.6],[99.5,28.0],[102.0,27.0],[104.6,28.8],[106.5,29.6],[111.3,30.7],[114.3,30.6],[117.0,31.0],[121.2,31.6]]
  ];
  const MT = [[72.5,38.6],[73.8,38.0],[74.6,38.9],[75.2,41.4],[77.2,41.7],[79.2,42.0],[69.8,35.9],[71.4,36.3],[79.5,31.4],[81.6,30.3],[84.0,29.4],[86.5,28.7],[42.5,43.0],[44.6,42.6],[46.6,41.9],[47.6,34.2],[49.4,32.4],[33.6,37.4],[36.6,38.0],[80.5,36.2],[84.5,35.6],[88.5,49.5],[86.5,48.5],[8.0,46.4],[10.5,46.6],[0.5,42.7],[25.0,46.2]];
  const REG = [
    ["Movarounnahr","Мавераннахр",65.0,41.4,1],["Xorazm","Хорезм",57.4,41.0,1],["Xuroson","Хорасан",59.5,35.6,1],["Dashti Qipchoq","Дешт-и-Кипчак",63.5,49.2,1],
    ["Farg'ona","Фергана",72.4,41.6,2],["So'g'd","Согд",66.2,40.2,2],["Toxariston","Тохаристан",68.6,36.6,2],["Yettisuv","Семиречье",77.5,44.6,1],
    ["Hindiston","Индия",79.0,22.5,0],["Eron","Иран",55.0,32.0,0],["Arabiston","Аравия",44.0,24.0,0],["Kichik Osiyo","Малая Азия",31.0,38.6,0],
    ["Xitoy","Китай",108.0,32.0,0],["Mo'g'uliston","Монголия",101.0,46.0,0],["Yevropa","Европа",12.0,50.5,0],["Rus","Русь",34.0,54.0,0],["Misr","Египет",29.0,26.5,0],["Koreya","Корея",127.4,38.6,1],["Yaponiya","Япония",137.0,37.0,1],["Shimoliy Amerika","Северная Америка",-100.0,45.0,0],["Janubiy Amerika","Южная Америка",-60.0,-10.0,0],["Afrika","Африка",20.0,5.0,0],["Avstraliya","Австралия",134.0,-25.0,0],["Lotin Amerikasi","Латинская Америка",-90.0,15.0,1]
  ];
  const SEAL = [["Kaspiy","Каспий",50.7,42.6],["Orol","Арал",60.1,45.1],["Qora dengiz","Чёрное море",34.8,43.3],["O'rta yer dengizi","Средиземное море",18.0,35.0],["Arab dengizi","Аравийское море",64.0,17.0],["Hind okeani","Индийский океан",80.0,8.0],["Tinch okeani","Тихий океан",140.0,28.0],["Atlantika","Атлантика",-9.0,46.0],["Shimoliy dengiz","Северное море",3.5,56.0],["Boltiq","Балтика",19.0,56.8],["Fors ko'rfazi","Персидский залив",51.5,27.2],["Qizil dengiz","Красное море",38.0,21.0]];
  const C = {
    samarqand:["Самарканд","Samarqand",66.96,39.65,"r"], kesh:["Кеш (Шахрисабз)","Kesh (Shahrisabz)",66.83,39.05,"b"], buxoro:["Бухара","Buxoro",64.42,39.77,"l"],
    urganch:["Ургенч","Urganch",59.15,42.33,"l"], kat:["Кят","Kot",60.75,41.65,"r"], tuproqqala:["Топраккала","Tuproqqal'a",61.2,42.05,"t"], xiva:["Хива","Xiva",60.36,41.38,"b"],
    balx:["Балх","Balx",66.9,36.76,"l"], termiz:["Термез","Termiz",67.28,37.22,"r"], hirot:["Герат","Hirot",62.2,34.35,"l"], marv:["Мерв","Marv",62.2,37.66,"l"],
    nishopur:["Нишапур","Nishopur",58.8,36.2,"l"], toshkent:["Ташкент (Чач)","Toshkent (Choch)",69.24,41.3,"r"], chinoz:["Чиназ","Chinoz",68.76,40.94,"l"],
    otror:["Отрар","O'tror",68.3,42.85,"l"], turkiston:["Туркестан","Turkiston",68.25,43.3,"r"], isfijob:["Исфиджаб","Isfijob",69.6,42.3,"r"],
    poykent:["Пайкенд","Poykent",63.93,39.6,"b"], varaxsha:["Варахша","Varaxsha",64.0,40.2,"t"], panjikent:["Пенджикент","Panjikent",67.6,39.48,"r"],
    chagoniyon:["Чаганиан","Chag'oniyon",67.9,38.27,"r"], axsikat:["Ахсикет","Axsikat",71.53,40.88,"t"], quva:["Кува","Quva",72.07,40.52,"r"], uzgan:["Узген","O'zgan",73.3,40.77,"r"],
    talas:["Талас","Talas",71.4,42.9,"r"], suyab:["Суяб","Suyab",75.0,42.8,"l"], balasogun:["Баласагун","Bolasog'un",75.4,42.6,"r"], beshbaliq:["Бешбалык","Beshbaliq",89.2,44.1,"r"],
    qoshgar:["Кашгар","Qoshg'ar",75.99,39.47,"r"], otukan:["Отукан","O'tukan",101.5,47.5,"r"], oltoy:["Алтай","Oltoy",88.0,49.8,"r",1],
    kobul:["Кабул","Kobul",69.17,34.53,"l"], gazna:["Газни","G'azna",68.42,33.55,"b"], dehli:["Дели","Dehli",77.2,28.6,"r"], dandanakan:["Данданакан","Dandanaqon",61.9,37.1,"b"],
    ray:["Рей","Ray",51.43,35.6,"r"], isfahon:["Исфахан","Isfahon",51.67,32.65,"r"], tabriz:["Тебриз","Tabriz",46.3,38.08,"r"], sheroz:["Шираз","Sheroz",52.53,29.6,"r"],
    bagdod:["Багдад","Bag'dod",44.4,33.3,"l"], kufa:["Куфа","Kufa",44.4,32.03,"b"], damashq:["Дамаск","Damashq",36.3,33.5,"l"], quddus:["Иерусалим","Quddus",35.21,31.77,"l"],
    makka:["Мекка","Makka",39.83,21.42,"r"], madina:["Медина","Madina",39.61,24.47,"r"], qohira:["Каир","Qohira",31.24,30.04,"l"], antioxiya:["Антиохия","Antioxiya",36.16,36.2,"r"],
    anqara:["Анкара","Anqara",32.85,39.93,"t"], manzikert:["Манцикерт","Malazgird",42.5,39.15,"r"], konstantinopol:["Константинополь","Konstantinopol",28.97,41.01,"t"],
    rim:["Рим","Rim",12.5,41.9,"l"], ravenna:["Равенна","Ravenna",12.2,44.4,"r"], parij:["Париж","Parij",2.35,48.86,"l"], axen:["Ахен","Axen",6.08,50.78,"r"],
    london:["Лондон","London",-0.13,51.5,"l"], gastings:["Гастингс","Gastings",0.57,50.85,"b"], puatye:["Пуатье","Puatye",0.34,46.58,"l"], kordova:["Кордова","Kordova",-4.78,37.88,"r"],
    venetsiya:["Венеция","Venetsiya",12.33,45.44,"r"], praga:["Прага","Praga",14.42,50.08,"r"], krakov:["Краков","Krakov",19.94,50.06,"r"], kiyev:["Киев","Kiyev",30.5,50.45,"r"],
    novgorod:["Новгород","Novgorod",31.27,58.52,"r"], vladimir:["Владимир","Vladimir",40.4,56.13,"r"], saroy:["Сарай","Saroy",46.6,47.6,"r"], akka:["Акра","Akka",35.07,32.93,"l"],
    xanbaliq:["Пекин (Ханбалык)","Pekin (Xonbaliq)",116.4,39.9,"r"], chanan:["Чанъань","Chan'an",108.94,34.34,"b"], qoraqurum:["Каракорум","Qoraqurum",102.8,47.2,"r"],
    kesong:["Кэсон","Kesong",126.55,37.97,"l"], kyongju:["Кёнджу","Kyonju",129.2,35.84,"r"], kioto:["Киото","Kioto",135.76,35.0,"b"], nara:["Нара","Nara",135.8,34.68,"r"],
    kannauj:["Каннаудж","Kannauj",79.9,27.05,"r"], pataliputra:["Паталипутра","Pataliputra",85.1,25.6,"r"], kalka:["Калка","Kalka",37.5,47.4,"b"], yangikent:["Янгикент","Yangikent",62.1,45.5,"r"], ramitan:["Рамитан","Romitan",64.35,39.95,"b"], jand:["Дженд","Jand",64.9,44.6,"l"], sabron:["Сабран","Sabron",68.6,43.6,"r"], hamadon:["Хамадан","Hamadon",48.5,34.8,"l"], afshona:["Афшана","Afshona",64.6,40.0,"t"], rishton:["Риштан","Rishton",71.28,40.36,"b"], suasson:["Суассон","Suasson",3.32,49.38,"r"], lex:["р. Лех (Аугсбург)","Lex daryosi (Augsburg)",10.9,48.37,"r"], verden:["Верден","Verden",5.38,49.16,"b"], klermon:["Клермон","Klermon",3.08,45.78,"r"], pliska:["Плиска","Pliska",27.0,43.4,"r"], aynjolut:["Айн-Джалут","Ayn Jolut",35.35,32.55,"r"], onon:["р. Онон","Onon daryosi",111.5,48.8,"r",1], xanchjou:["Ханчжоу","Xanchjou",120.15,30.27,"r"], loyan:["Лоян","Loyan",112.45,34.62,"l"], pxenyan:["Пхеньян","Pxenyan",125.75,39.03,"l"], kamakura:["Камакура","Kamakura",139.55,35.32,"r"], aleppo:["Алеппо","Halab",37.16,36.2,"t"], genuya:["Генуя","Genuya",8.93,44.41,"l"], florensiya:["Флоренция","Florensiya",11.25,43.77,"b"], lyubek:["Любек","Lyubek",10.69,53.87,"r"], brugge:["Брюгге","Brugge",3.22,51.21,"l"], marsel:["Марсель","Marsel",5.37,43.3,"b"],
    memfis:["Мемфис","Memfis",31.25,29.85,"l"], fiva:["Фивы","Fiva",32.65,25.7,"r"], iskandariya:["Александрия","Iskandariya",29.9,31.2,"l"], ur:["Ур","Ur",46.1,30.96,"r"], bobil:["Вавилон","Bobil",44.42,32.54,"r"], nineviya:["Ниневия","Nineviya",43.15,36.36,"r"], suza:["Сузы","Suza",48.25,32.19,"r"], persepol:["Персеполь","Persepol",52.89,29.93,"r"], sard:["Сарды","Sard",28.04,38.48,"l"], afina:["Афины","Afina",23.73,37.98,"b"], sparta:["Спарта","Sparta",22.43,37.07,"l"], troya:["Троя","Troya",26.24,39.96,"t"], marafon:["Марафон","Marafon",23.96,38.15,"r"], pella:["Пелла","Pella",22.52,40.76,"t"], gavgamela:["Гавгамелы","Gavgamela",43.4,36.5,"l"], iss:["Исс","Iss",36.2,36.85,"l"], karfagen:["Карфаген","Karfagen",10.32,36.85,"b"], kanny:["Канны","Kanny",16.13,41.3,"r"], tir:["Тир","Tir",35.2,33.27,"l"], xarappa:["Хараппа","Xarappa",72.86,30.63,"r"], moxenjodaro:["Мохенджо-Даро","Moxenjo-Doro",68.14,27.33,"l"], kiropol:["Кирополь","Kiropol",69.0,40.0,"b"], xojand:["Александрия Эсхата (Худжанд)","Iskandariya Esxata (Xo'jand)",69.62,40.28,"r"], ershi:["Эрши","Ershi",71.0,40.8,"t"], dalvarzin:["Дальверзинтепе","Dalvarzintepa",67.9,37.85,"b"], sopolli:["Сапаллитепа","Sopollitepa",67.4,37.6,"l"], marafon2:["Фермопилы","Fermopil",22.53,38.8,"l"], salamin:["Саламин","Salamin",23.5,37.95,"l"], olimpiya:["Олимпия","Olimpiya",21.63,37.64,"l"], knoss:["Кносс","Knoss",25.16,35.3,"b"],
    omsk:["Омск","Omsk",73.37,54.99,"r"], tomsk:["Томск","Tomsk",84.97,56.5,"r"], navoiy:["Навои","Navoiy",65.37,40.1,"r"], stalingrad:["Сталинград","Stalingrad",44.5,48.7,"r"], uchquduq:["Учкудук","Uchquduq",63.55,42.16,"r"], fargona:["Фергана","Farg'ona",71.78,40.39,"b"], guliston:["Гулистан","Guliston",68.78,40.49,"r"], boysun:["Байсун","Boysun",67.2,38.2,"r"],
    andijon:["Андижан","Andijon",72.34,40.78,"r"], osh:["Ош","O'sh",72.8,40.53,"r"], signoq:["Сыгнак","Sig'noq",68.25,44.2,"r"], tura:["Тура","Tura",65.53,57.15,"r"], qarshi:["Карши","Qarshi",65.79,38.86,"l"], gijduvon:["Гиждуван","G'ijduvon",64.68,40.1,"l"], panipat:["Панипат","Panipat",76.97,29.39,"r"], mashhad:["Мешхед","Mashhad",59.6,36.3,"l"], qoqon:["Коканд","Qo'qon",70.94,40.53,"b"], namangan:["Наманган","Namangan",71.67,41.0,"r"], margilon:["Маргилан","Marg'ilon",71.72,40.47,"r"], oqmasjid:["Ак-Мечеть","Oqmasjid",65.5,44.85,"r"], chimkent:["Чимкент","Chimkent",69.6,42.3,"r"], pishpek:["Пишпек","Pishpek",74.6,42.87,"r"], qongirot:["Кунград","Qo'ng'irot",58.9,43.05,"l"], chorjoy:["Чарджоу","Chorjo'y",63.58,39.1,"l"], orenburg:["Оренбург","Orenburg",55.1,51.77,"r"], astraxan:["Астрахань","Astraxan",48.03,46.35,"l"], qozon:["Казань","Qozon",49.1,55.8,"l"], jizzax:["Джизак","Jizzax",67.84,40.12,"r"], hisor:["Гиссар","Hisor",68.6,38.53,"r"], agra:["Агра","Agra",78.0,27.18,"r"], sibir:["Искер (Сибирь)","Isker (Sibir)",68.25,58.2,"r"], nukus:["Нукус","Nukus",59.6,42.46,"l"], uratepa:["Ура-Тюбе","O'ratepa",69.0,39.9,"b"], mangit:["Мангит","Mang'it",60.0,42.1,"b"],
    parvon:["Парван","Parvon",69.2,35.1,"r"], sind:["Инд (переправа)","Sind daryosi",71.6,33.6,"r"], nisa:["Ниса","Niso",58.2,38.0,"l"], tiflis:["Тбилиси","Tbilisi",44.8,41.7,"l"], arzinjan:["Арзинджан","Arzinjon",39.5,39.75,"l"], mardin:["Мардин","Mardin",40.7,37.3,"b"], terek:["Терек","Terek",45.7,43.6,"r"], qunduzcha:["Кундузча","Qunduzcha",50.8,53.6,"r"], banokat:["Бенакент","Banokat",68.9,40.95,"l"], ulugtog:["Улуг-Таг","Ulug'tog'",67.6,48.0,"r"], issiqkol:["Иссык-Куль","Issiqko'l",77.3,42.4,"r"], almaliq:["Алмалык","Olmaliq",81.0,43.9,"r"],
    madrid:["Мадрид","Madrid",-3.7,40.42,"r"], lissabon:["Лиссабон","Lissabon",-9.14,38.72,"l"], sevilya:["Севилья","Sevilya",-5.98,37.39,"b"], granada:["Гранада","Granada",-3.6,37.18,"r"], orlean:["Орлеан","Orlean",1.9,47.9,"b"], kresi:["Креси","Kresi",1.88,50.25,"l"], kale:["Кале","Kale",1.86,50.95,"t"], azenkur:["Азенкур","Azenkur",2.13,50.46,"r"], bordo:["Бордо","Bordo",-0.58,44.84,"l"], versal:["Версаль","Versal",2.12,48.8,"b"], lion:["Лион","Lion",4.83,45.76,"r"], vena:["Вена","Vena",16.37,48.21,"r"], berlin:["Берлин","Berlin",13.4,52.52,"r"], myunxen:["Мюнхен","Myunxen",11.58,48.14,"b"], gamburg:["Гамбург","Gamburg",9.99,53.55,"l"], vittenberg:["Виттенберг","Vittenberg",12.65,51.87,"t"], myunster:["Мюнстер","Myunster",7.63,51.96,"l"], amsterdam:["Амстердам","Amsterdam",4.9,52.37,"l"], bryussel:["Брюссель","Bryussel",4.35,50.85,"l"], vaterloo:["Ватерлоо","Vaterloo",4.4,50.68,"b"], austerlits:["Аустерлиц","Austerlits",16.76,49.15,"b"], borodino:["Бородино","Borodino",35.82,55.52,"b"], moskva:["Москва","Moskva",37.62,55.75,"r"], peterburg:["Санкт-Петербург","Sankt-Peterburg",30.32,59.94,"r"], varshava:["Варшава","Varshava",21.01,52.23,"r"], budapesht:["Будапешт","Budapesht",19.04,47.5,"r"], belgrad:["Белград","Belgrad",20.46,44.8,"r"], sofiya:["София","Sofiya",23.32,42.7,"r"], buxarest:["Бухарест","Buxarest",26.1,44.43,"r"], milan:["Милан","Milan",9.19,45.46,"l"], neapol:["Неаполь","Neapol",14.27,40.85,"r"], turin:["Турин","Turin",7.69,45.07,"l"], sedan:["Седан","Sedan",4.94,49.7,"r"], marna:["Марна","Marna",3.5,48.95,"b"], stalingrad:["Сталинград","Stalingrad",44.5,48.7,"r"], kursk:["Курск","Kursk",36.19,51.73,"r"], normandiya:["Нормандия","Normandiya",-0.6,49.35,"l"], edinburg:["Эдинбург","Edinburg",-3.19,55.95,"l"], dublin:["Дублин","Dublin",-6.26,53.35,"l"], stokgolm:["Стокгольм","Stokgolm",18.07,59.33,"r"], oslo:["Осло","Oslo",10.75,59.91,"l"], kopengagen:["Копенгаген","Kopengagen",12.57,55.68,"r"], xelsinki:["Хельсинки","Xelsinki",24.94,60.17,"r"], jeneva:["Женева","Jeneva",6.14,46.2,"l"], poltava:["Полтава","Poltava",34.55,49.59,"r"], lepanto:["Лепанто","Lepanto",21.83,38.37,"b"], trafalgar:["Трафальгар","Trafalgar",-6.03,36.18,"b"], sevastopol:["Севастополь","Sevastopol",33.52,44.6,"b"], yalta:["Ялта","Yalta",34.16,44.5,"r"], potsdam:["Потсдам","Potsdam",13.06,52.4,"b"], minsk:["Минск","Minsk",27.56,53.9,"r"], kishinyov:["Кишинёв","Kishinyov",28.86,47.01,"r"], yerevan:["Ереван","Yerevan",44.51,40.18,"b"], boku:["Баку","Boku",49.87,40.41,"r"], astana:["Астана","Astana",71.43,51.13,"r"], dushanbe:["Душанбе","Dushanbe",68.78,38.56,"b"], ashxobod:["Ашхабад","Ashxobod",58.38,37.95,"b"], strasburg:["Страсбург","Strasburg",7.75,48.58,"r"], nyurnberg:["Нюрнберг","Nyurnberg",11.08,49.45,"r"], maastrixt:["Маастрихт","Maastrixt",5.69,50.85,"t"], istanbul:["Стамбул","Istanbul",28.97,41.01,"t"], tokio:["Токио (Эдо)","Tokio (Edo)",139.69,35.69,"r"], nagasaki:["Нагасаки","Nagasaki",129.87,32.75,"l"], xirosima:["Хиросима","Xirosima",132.46,34.39,"b"], seul:["Сеул","Seul",126.98,37.57,"l"], pekin:["Пекин","Pekin",116.4,39.9,"r"], nankin:["Нанкин","Nankin",118.8,32.06,"r"], shanxay:["Шанхай","Shanxay",121.47,31.23,"r"], guanchjou:["Гуанчжоу (Кантон)","Guanchjou (Kanton)",113.26,23.13,"l"], gonkong:["Гонконг","Gonkong",114.17,22.3,"b"], makao:["Макао","Makao",113.54,22.2,"l"], taybey:["Тайбэй","Taybey",121.56,25.04,"r"], xanoy:["Ханой","Xanoy",105.85,21.03,"l"], saygon:["Сайгон","Saygon",106.7,10.78,"r"], bangkok:["Бангкок","Bangkok",100.5,13.75,"l"], singapur:["Сингапур","Singapur",103.82,1.35,"r"], jakarta:["Джакарта","Jakarta",106.85,-6.2,"r"], manila:["Манила","Manila",120.98,14.6,"r"], kalkutta:["Калькутта","Kalkutta",88.36,22.57,"r"], madras:["Мадрас","Madras",80.27,13.08,"r"], bombey:["Бомбей","Bombey",72.88,19.08,"l"], kalikut:["Каликут","Kalikut",75.78,11.25,"l"], goa:["Гоа","Goa",73.83,15.49,"l"], plassi:["Плесси","Plassi",88.25,23.8,"l"], karachi:["Карачи","Karachi",67.0,24.86,"l"], islomobod:["Исламабад","Islomobod",73.05,33.68,"r"], lahor:["Лахор","Lahor",74.36,31.55,"b"], kandahor:["Кандагар","Qandahor",65.7,31.62,"l"], tehron:["Тегеран","Tehron",51.39,35.69,"r"], telaviv:["Тель-Авив","Tel-Aviv",34.78,32.08,"l"], riyod:["Эр-Рияд","Ar-Riyod",46.68,24.71,"r"], quvayt:["Кувейт","Quvayt",47.98,29.37,"r"], dubay:["Дубай","Dubay",55.27,25.2,"r"], aden:["Аден","Aden",45.03,12.8,"r"], portartur:["Порт-Артур","Port-Artur",121.26,38.81,"l"], tsusima:["Цусима","Sushima",129.3,34.4,"r"], mukden:["Мукден","Mukden",123.43,41.8,"r"], vladivostok:["Владивосток","Vladivostok",131.89,43.12,"r"], suvaysh:["Суэц","Suvaysh",32.55,29.97,"r"], xartum:["Хартум","Xartum",32.53,15.5,"r"], addisabeba:["Аддис-Абеба","Addis-Abeba",38.75,9.02,"r"], adua:["Адуа","Adua",38.9,14.17,"l"], keyptaun:["Кейптаун","Keyptaun",18.42,-33.92,"l"], yoxannesburg:["Йоханнесбург","Yoxannesburg",28.05,-26.2,"r"], lagos:["Лагос","Lagos",3.38,6.52,"b"], akkra:["Аккра","Akkra",-0.19,5.6,"b"], dakar:["Дакар","Dakar",-17.45,14.69,"l"], kinshasa:["Киншаса (Конго)","Kinshasa (Kongo)",15.27,-4.44,"l"], nayrobi:["Найроби","Nayrobi",36.82,-1.29,"r"], jazoir:["Алжир","Jazoir",3.06,36.75,"t"], tunis:["Тунис","Tunis",10.18,36.8,"r"], fes:["Фес","Fes",-5.0,34.03,"l"], tripoli:["Триполи","Tripoli",13.19,32.89,"b"], monroviya:["Монровия","Monroviya",-10.8,6.3,"l"], timbuktu:["Тимбукту","Timbuktu",-3.0,16.77,"r"], benin:["Бенин","Benin",5.63,6.34,"r"], zanzibar:["Занзибар","Zanzibar",39.2,-6.16,"r"], luanda:["Луанда","Luanda",13.23,-8.84,"l"], mozambik:["Мозамбик","Mozambik",40.73,-15.03,"r"], alamayn:["Эль-Аламейн","Al-Alamayn",28.95,30.83,"b"], zimbabve:["Великий Зимбабве","Buyuk Zimbabve",30.93,-20.27,"r"], vashington:["Вашингтон","Vashington",-77.04,38.9,"l"], nyuyork:["Нью-Йорк","Nyu-York",-74.0,40.71,"r"], boston:["Бостон","Boston",-71.06,42.36,"r"], filadelfiya:["Филадельфия","Filadelfiya",-75.17,39.95,"r"], yorktaun:["Йорктаун","Yorktaun",-76.51,37.24,"b"], getisberg:["Геттисберг","Gettisberg",-77.23,39.83,"l"], chikago:["Чикаго","Chikago",-87.63,41.88,"l"], sanfransisko:["Сан-Франциско","San-Fransisko",-122.42,37.77,"r"], losanjeles:["Лос-Анджелес","Los-Anjeles",-118.24,34.05,"r"], novorlean:["Новый Орлеан","Yangi Orlean",-90.07,29.95,"b"], meksiko:["Мехико (Теночтитлан)","Mexiko (Tenochtitlan)",-99.13,19.43,"l"], gavana:["Гавана","Gavana",-82.38,23.13,"t"], sansalvador:["Сан-Сальвадор (Багамы)","San-Salvador (Bagama)",-74.5,24.05,"r"], lima:["Лима","Lima",-77.04,-12.05,"l"], kusko:["Куско","Kusko",-71.97,-13.53,"r"], buenosayres:["Буэнос-Айрес","Buenos-Ayres",-58.38,-34.6,"r"], rio:["Рио-де-Жанейро","Rio-de-Janeyro",-43.17,-22.91,"r"], santyago:["Сантьяго","Santyago",-70.67,-33.45,"l"], karakas:["Каракас","Karakas",-66.9,10.48,"r"], bogota:["Богота","Bogota",-74.07,4.71,"l"], panama:["Панама","Panama",-79.52,8.98,"b"], kvebek:["Квебек","Kvebek",-71.21,46.81,"r"], ottava:["Оттава","Ottava",-75.7,45.42,"l"], jeymstaun:["Джеймстаун","Jeymstaun",-76.78,37.21,"l"], perlxarbor:["Пёрл-Харбор","Pyorl-Xarbor",-157.95,21.35,"r"], magellan:["Магелланов пролив","Magellan bo'g'ozi",-70.9,-53.0,"r"], umidburni:["Мыс Доброй Надежды","Umid burni",18.47,-34.36,"r"], sidney:["Сидней","Sidney",151.2,-33.87,"r"], gavayi:["Гавайи","Gavayi",-155.5,19.6,"r"], kuba:["Куба","Kuba",-79.5,21.8,"b"], braziliya:["Бразилиа","Braziliya",-47.88,-15.79,"r"], mexiko2:["Мексика","Meksika",-102.0,23.6,"b"],
    sopollitepa:["Сополлитепа","Sopollitepa",67.32,37.55,"t"], jarqoton:["Джаркутан","Jarqo'ton",67.12,37.72,"t"], selungur:["Селунгур","Selung'ur",71.33,40.03,"t"], teshiktosh:["Тешик-Таш","Teshiktosh",66.55,38.17,"t"], obirahmat:["Обирахмат","Obirahmat",70.15,41.57,"t"], zarautsoy:["Зараутсай","Zarautsoy",66.85,37.95,"t"], sarmishsoy:["Сармышсай","Sarmishsoy",65.6,40.35,"t"], boykent:["Пайкенд","Poykent",64.18,39.66,"t"], karmana:["Кармана (Навои)","Karmana (Navoiy)",65.36,40.14,"r"], xazorasp:["Хазарасп","Hazorasp",61.07,41.32,"t"], qoyqirilgan:["Кой-Крылган-кала","Qo'yqirilganqal'a",61.9,41.82,"t"], kohnaurganch:["Куня-Ургенч","Ko'hna Urganch",59.15,42.33,"r"], xolchayon:["Халчаян","Xolchayon",67.95,38.3,"t"], temirdarvoza:["Железные ворота","Temir darvoza",66.88,38.3,"t"], janbasqala:["Джанбас-кала","Jonbosqal'a",60.85,41.7,"t"], pavlov:["Павлов","Pavlov",16.67,48.87,"t"], siypantosh:["Сийпантош","Siypantosh",66.6,39.6,"t"],
    moynoq:["Муйнак","Mo'ynoq",59.02,43.77,"r"], 
    almati:["Алматы","Olmaota",76.95,43.24,"r"], bishkek:["Бишкек","Bishkek",74.6,42.87,"r"], bandaabbos:["Бендер-Аббас","Bandar-Abbos",56.27,27.18,"r"], gaza:["Газа","G'azo",34.47,31.5,"r"], mosul:["Мосул","Mosul",43.13,36.34,"r"], abudabi:["Абу-Даби","Abu-Dabi",54.37,24.45,"r"], doha:["Доха","Doha",51.53,25.29,"r"], izmir:["Измир","Izmir",27.14,38.42,"r"], raqqa:["Ракка","Raqqa",39.0,35.95,"r"], mozorisharif:["Мазари-Шариф","Mozori Sharif",67.11,36.71,"r"], xoshimin:["Хошимин","Xoshimin",106.63,10.8,"r"], kualalumpur:["Куала-Лумпур","Kuala-Lumpur",101.69,3.14,"r"], shenchjen:["Шэньчжэнь","Shenchjen",114.06,22.54,"r"], uxan:["Ухань","Uxan",114.3,30.59,"r"], bangalor:["Бангалор","Bangalor",77.59,12.97,"r"], sanpaulu:["Сан-Паулу","San-Paulu",-46.63,-23.55,"r"], abuja:["Абуджа","Abuja",7.49,9.06,"r"], kigali:["Кигали","Kigali",30.06,-1.95,"r"], pretoriya:["Претория","Pretoriya",28.19,-25.75,"r"], davos:["Давос","Davos",9.84,46.8,"r"],
    sarayevo:["Сараево","Sarayevo",18.41,43.86,"r"], bandung:["Бандунг","Bandung",107.6,-6.9,"r"], chernobil:["Чернобыль","Chernobil",30.1,51.27,"r"], dakka:["Дакка","Dakka",90.41,23.81,"r"],
    kosovo:["Косово поле","Kosovo maydoni",21.1,42.7,"r"], kaldiran:["Чалдыран","Chaldiron",44.0,39.1,"r"], kulikovo:["Куликово поле","Kulikovo maydoni",38.65,53.67,"r"],
  };
  const COL = { gold: "#d9480f", red: "#c1121f", turq: "#0b7285", green: "#2b8a3e", white: "#343a40" };
  /* davlatlar ranglari (raqamlar data/hb/*.json va hb-map.js da) */
  const PAL = ["#f4776a", "#63cf73", "#ffd84d", "#5fa8f5", "#b089ec", "#ffab55", "#35c9b4", "#f78fc0", "#bfe05a", "#cd9769", "#7cd9f2", "#e36a88", "#8b95ee", "#b9ba58", "#efc59a", "#9fe0b2"];
  const SNAP = {};
  const snapLoad = k => SNAP[k] || (SNAP[k] = fetch(`data/hb/${k}.json?v=3`).then(r => r.ok ? r.json() : []).catch(() => []));
  let hbDone = false;
  function attach() {
    if (hbDone || !window.HBMAP || !window.COURSES) return; hbDone = true;
    for (const id in HBMAP) { const [c, t, i] = id.split("|"), T = COURSES[c] && COURSES[c].topics.find(x => String(x.id) === t); if (T && T.slides[i] && T.slides[i].type === "map") T.slides[i].hb = HBMAP[id]; }
  }
  const FULL = [20, 15, 100, 58];
  const ease = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const frame = () => new Promise(r => requestAnimationFrame(r));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  let LAND = null;
  function land() {
    if (LAND !== null) return LAND;
    LAND = "";
    try {
      const topo = window.Datamap && Datamap.prototype.worldTopo;
      if (!topo || !window.topojson) return LAND;
      const fc = topojson.feature(topo, topo.objects.world);
      let d = "";
      fc.features.forEach(f => {
        const g = f.geometry; if (!g) return;
        const polys = g.type === "Polygon" ? [g.coordinates] : g.type === "MultiPolygon" ? g.coordinates : [];
        polys.forEach(p => p.forEach(ring => {
          let mn = 999, mx = -999;
          ring.forEach(([lo]) => { mn = Math.min(mn, lo); mx = Math.max(mx, lo); });
          if (mn > 175) return;
          if (mx - mn > 200) { if (ring.some(q => q[1] < -60)) return; ring = ring.map(q => [q[0] < -100 ? q[0] + 360 : q[0], q[1]]); }
          let last = null, s = "";
          ring.forEach(([lo, la]) => {
            const q = P(lo, la);
            if (last && Math.abs(q[0] - last[0]) + Math.abs(q[1] - last[1]) < .6) return;
            s += (s ? "L" : "M") + q[0].toFixed(1) + "," + q[1].toFixed(1); last = q;
          });
          d += s + "Z";
        }));
      });
      LAND = d;
    } catch (e) { LAND = ""; }
    return LAND;
  }

  function create(host, slide, lang, tr) {
    tr = tr || (x => Array.isArray(x) ? x[lang === "ru" ? 0 : 1] : x);
    const li = lang === "ru" ? 0 : 1;
    const keys = new Set(slide.cities || []);
    (slide.steps || []).forEach(s => {
      (s.routes || []).forEach(r => (Array.isArray(r) ? r : r.p).forEach(k => keys.add(k)));
      (s.battles || []).forEach(b => keys.add(b.c));
      (s.marks || []).forEach(m => keys.add(m.c));
    });
    attach();
    const yr0 = slide.hb && +String([].concat(slide.hb.y)[0]).slice(1), modern = yr0 >= 1500; // yangi davr xaritasida eski nomlarni ko'rsatmaymiz
    const NEW = { xojand: ["Худжанд", "Xo'jand"], kesh: ["Шахрисабз", "Shahrisabz"], meksiko: ["Мехико", "Mexiko"] };
    const cityName = key => modern ? (NEW[key] || C[key])[li].replace(/\s*\(.*\)/, "") : C[key][li];
    const hb = slide.hb, uid = "cq" + Math.random().toString(36).slice(2, 7);
    const L0 = land();
    const base = L0
      ? `<rect class="m-sea" x="-2000" y="-2000" width="${W + 4000}" height="${H + 4000}"/><path class="m-land" d="${L0}"/>`
      : `<rect class="m-land" x="-2000" y="-2000" width="${W + 4000}" height="${H + 4000}"/>${SEAS.map(s => `<path class="m-sea" d="${poly(s)}"/>`).join("")}<path class="m-isl" d="${poly(BRIT)}"/><path class="m-isl" d="${poly(IRL)}"/>`;
    host.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${esc(tr(slide.title) || "")}">
      ${base}
      <g class="l-state"></g><g class="l-cqo"></g><g class="l-cq"></g>
      ${LAKES.map(s => `<path class="m-lake" d="${poly(s)}"/>`).join("")}
      ${RIV.map(r => `<path class="m-riv" d="${pl(r)}"/>`).join("")}
      <g class="l-st"></g><g class="l-lab"></g><g class="l-old"></g><g class="l-cur"></g><g class="l-city"></g><g class="l-dyn"></g>
    </svg>`;
    const svg = host.querySelector("svg");
    const Lr = n => svg.querySelector(".l-" + n);
    const st = Lr("st"), old = Lr("old"), cur = Lr("cur"), city = Lr("city"), dyn = Lr("dyn"), stG = Lr("state"), cqo = Lr("cqo"), cq = Lr("cq"), lab = Lr("lab");
    let vb = [0, 0, W, H], k = 1, gen = 0;
    const pins = new Set(), regs = [];

    function place(g) { g.setAttribute("transform", `translate(${g._x.toFixed(2)},${g._y.toFixed(2)}) scale(${k.toFixed(4)}) rotate(${g._r || 0})`); }
    function pin(layer, x, y, html, cls = "", r = 0) {
      const g = document.createElementNS(NS, "g");
      g.setAttribute("class", "pin " + cls);
      g._x = x; g._y = y; g._r = r;
      g.innerHTML = html;
      layer.appendChild(g); pins.add(g); place(g);
      return g;
    }
    function clear(layer) { [...layer.children].forEach(c => pins.delete(c)); layer.innerHTML = ""; }
    function rescale() {
      const w = svg.clientWidth || 800, h = svg.clientHeight || 450;
      k = 1 / Math.min(w / vb[2], h / vb[3]);
      pins.forEach(g => g.isConnected ? place(g) : pins.delete(g));
      const span = vb[2] / S;
      regs.forEach(g => g.style.display = (g._lvl === 0 && span < 14) || (g._lvl === 2 && span > 40) ? "none" : "");
    }
    function setVB(v) { vb = v; svg.setAttribute("viewBox", v.map(n => n.toFixed(2)).join(" ")); rescale(); }
    const box = v => { const [a, b] = P(v[0], v[3]); return [a, b, (v[2] - v[0]) * S, (v[3] - v[1]) * S]; };
    let tw = 0;
    async function tweenTo(v) {
      const to = box(v), from = vb.slice(), id = ++tw;
      if (reduce) { setVB(to); return; }
      const t0 = performance.now(), dur = 1000;
      while (true) {
        await frame();
        if (id !== tw) return;
        const t = Math.min(1, (performance.now() - t0) / dur), e = ease(t);
        setVB(from.map((f, i) => f + (to[i] - f) * e));
        if (t >= 1) return;
      }
    }
    const txt = (t, x, y, a, cls) => `<text x="${x}" y="${y}" text-anchor="${a}" class="${cls}">${esc(t)}</text>`;
    MT.forEach(([lo, la]) => { const [x, y] = P(lo, la); pin(st, x, y, `<path class="mt" d="M-10,5 L-3,-6 L1,0 L5,-5 L11,5"/>`); });
    if (!hb) REG.forEach(r => { const [x, y] = P(r[2], r[3]); const g = pin(st, x, y, txt(r[li === 0 ? 1 : 0], 0, 0, "middle", "reg")); g._lvl = r[4]; regs.push(g); });
    SEAL.forEach(r => { const [x, y] = P(r[2], r[3]); pin(st, x, y, txt(r[li === 0 ? 1 : 0], 0, 0, "middle", "seal")); });
    keys.forEach(key => {
      const c = C[key]; if (!c) return;
      const [x, y] = P(c[2], c[3]);
      const o = { r: [14, 5, "start"], l: [-14, 5, "end"], t: [0, -11, "middle"], b: [0, 21, "middle"] }[c[4] || "r"];
      pin(city, x, y, (c[5] ? "" : `<circle r="5"/>`) + txt(cityName(key), o[0], o[1], o[2], c[5] ? "ghost" : "cname"), "city");
    });
    const cp = key => { const c = C[key]; if (!c) { console.warn("city?", key); return P(60, 40); } return P(c[2], c[3]); };

    function route(r) {
      const p = r.p.map(cp);
      let d = `M${p[0]}`;
      for (let i = 1; i < p.length; i++) {
        const a = p[i - 1], b = p[i], dx = b[0] - a[0], dy = b[1] - a[1], o = .16;
        d += ` Q${(a[0] + b[0]) / 2 - dy * o},${(a[1] + b[1]) / 2 + dx * o} ${b[0]},${b[1]}`;
      }
      const ref = document.createElementNS(NS, "path");
      ref.setAttribute("d", d); ref.setAttribute("fill", "none"); ref.setAttribute("stroke", "none");
      svg.appendChild(ref);
      const len = ref.getTotalLength(), n = Math.max(40, Math.round(len / 2)), out = [];
      for (let i = 0; i <= n; i++) { const q = ref.getPointAtLength(len * i / n); out.push([q.x, q.y]); }
      ref.remove();
      return { pts: out, len };
    }
    const dOf = (a, m) => "M" + a.slice(0, m).map(q => q[0].toFixed(1) + "," + q[1].toFixed(1)).join("L");
    function arrow(layer, a, color, cls) {
      const q = a[a.length - 1], p = a[Math.max(0, a.length - 4)];
      const ang = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI;
      pin(layer, q[0], q[1], `<g class="${cls}"><path d="M2,0 L-15,-9 L-10,0 L-15,9Z" fill="${color}" stroke="#fff" stroke-width="2"/></g>`, "", ang);
    }
    const norm = r => Array.isArray(r) ? { p: r } : r;
    function pathEl(layer, color, cls, dashed) {
      const mk = (c, col) => { const e = document.createElementNS(NS, "path"); e.setAttribute("class", c); e.setAttribute("stroke", col); layer.appendChild(e); return e; };
      const a = mk("route case " + cls, "#fff"), b = mk("route " + cls + (dashed ? " dash" : ""), color);
      return { setAttribute(k, v) { a.setAttribute(k, v); b.setAttribute(k, v); } };
    }
    function battle(layer, b, fresh) {
      const [x, y] = cp(b.c);
      pin(layer, x, y, `<g class="${fresh ? "pop" : ""}">${fresh ? `<circle class="pulse" r="20"/>` : ""}<circle class="bat-bg" r="13"/><path class="sw" d="M-8,-8 L8,8 M8,-8 L-8,8 M-9,-3 L-3,-9 M3,-9 L9,-3"/>${b.t ? txt(tr(b.t), 0, -20, "middle", "btxt") : ""}</g>`);
    }
    function mark(layer, m, fresh) {
      const [x, y] = cp(m.c);
      pin(layer, x, y, `<g class="${fresh ? "pop" : "dim"}">${fresh ? `<circle class="pulse gold" r="22"/>` : ""}<circle class="ring" r="12"/>${m.t && tr(m.t) !== cityName(m.c) ? txt(tr(m.t), 0, fresh ? 38 : 32, "middle", "mtxt") : ""}</g>`);
    }
    /* ---- davlatlar: rangli hududlar ---- */
    let curKey = null, curStates = [];
    const keyAt = i => hb ? (Array.isArray(hb.y) ? hb.y[i] : hb.y) : null;
    const cqAt = i => hb && hb.q && hb.q[i] || null;
    const el = (tag, at, par) => { const e = document.createElementNS(NS, tag); for (const n in at) e.setAttribute(n, at[n]); par && par.appendChild(e); return e; };
    async function showStates(i, g) {
      const key = keyAt(i); if (!key) return;
      if (key !== curKey) {
        const data = await snapLoad(key);
        if (g !== gen) return;
        curKey = key;
        const G = el("g", { class: "snap" }, stG);
        curStates = data.map(d => ({ n: d[2], id: d[3], c: d[0], b: d[4], e: el("path", { d: d[1], fill: PAL[d[0]], class: "state" }, G) }));
        const olds = [...stG.children].filter(x => x !== G);
        setTimeout(() => olds.forEach(x => x.remove()), reduce ? 0 : 750);
      }
      cqo.innerHTML = "";
      for (let j = 0; j < i; j++) if (keyAt(j) === key) (cqAt(j) || []).forEach(q => q && el("path", { d: q[1], fill: PAL[q[0]], class: "state cqd" }, cqo));
    }
    function labels(v) {
      clear(lab); if (!hb || !curStates.length) return;
      const B = box(v), w = svg.clientWidth || 800, h = svg.clientHeight || 450, sc = Math.min(w / B[2], h / B[3]);
      const X0 = B[0] + B[2] / 2 - w / sc / 2, Y0 = B[1] + B[3] / 2 - h / sc / 2, W1 = w / sc, H1 = h / sc, nx = 34, ny = 20;
      const pt = svg.createSVGPoint(), own = new Map(), cqs = [...cqo.children, ...cq.querySelectorAll(".cqd")];
      const cx = [...keys].map(k => C[k] && P(C[k][2], C[k][3])).filter(Boolean);
      const vis = curStates.filter(s => s.n && s.b[2] > X0 && s.b[0] < X0 + W1 && s.b[3] > Y0 && s.b[1] < Y0 + H1);
      const cell = {};
      for (let a = 1; a < nx; a++) for (let b = 1; b < ny; b++) {
        if (b > ny * .72 && a < nx * .5) continue;               /* matn oynasi ostida qolmasin */
        pt.x = X0 + W1 * a / nx; pt.y = Y0 + H1 * b / ny;
        if (cqs.some(e => e.isPointInFill(pt))) continue;
        const s = vis.find(s => pt.x > s.b[0] && pt.x < s.b[2] && pt.y > s.b[1] && pt.y < s.b[3] && s.e.isPointInFill(pt));
        if (s) { cell[a + "," + b] = s; if (!own.has(s)) own.set(s, []); own.get(s).push([a, b, pt.x, pt.y]); }
      }
      const placed = [];
      [...own].sort((p, q) => q[1].length - p[1].length).slice(0, 16).forEach(([s, L]) => {
        const nm = s.n[li], fs = L.length > 60 ? 21 : L.length > 22 ? 17 : L.length > 6 ? 14 : 12, need = nm.length * fs * .3 / sc;
        let best = null, bs = -1e9;
        L.forEach(([a, b, x, y]) => {
          let r = 0; while (r < 9 && cell[(a - r - 1) + "," + b] === s && cell[(a + r + 1) + "," + b] === s) r++;
          let v2 = 0; while (v2 < 4 && cell[a + "," + (b - v2 - 1)] === s && cell[a + "," + (b + v2 + 1)] === s) v2++;
          let sco = Math.min(r * W1 / nx, need) / need * 5 + v2 * .8;
          cx.forEach(c => { const dx = Math.abs(c[0] - x) * sc, dy = Math.abs(c[1] - y) * sc; if (dx < need * sc + 45 && dy < 24) sco -= 2.2; });
          placed.forEach(c => { if (Math.abs(c[0] - x) < need + c[2] && Math.abs(c[1] - y) * sc < 26) sco -= 7; });
          if (x - need < X0 || x + need > X0 + W1) sco -= 4;
          if (sco > bs) { bs = sco; best = [x, y]; }
        });
        if (!best || bs < -4) return;
        placed.push([best[0], best[1], need]);
        pin(lab, best[0], best[1], `<text text-anchor="middle" dominant-baseline="middle" class="stn" style="font-size:${fs}px">${esc(nm)}</text>`);
      });
    }
    function conquer(q) {
      if (!q) return null;
      const id = uid + "_" + cq.children.length, G = el("g", {}, cq);
      el("path", { d: q[1] }, el("clipPath", { id }, G));
      const st = el("path", { fill: "none", stroke: PAL[q[0]], "stroke-width": q[2], "stroke-linecap": "round", "stroke-linejoin": "round", "clip-path": `url(#${id})` }, G);
      const pre = q[3] || ""; return { draw: d => st.setAttribute("d", pre + d), end() { st.remove(); el("path", { d: q[1], fill: PAL[q[0]], class: "state cqd flash" }, G); } };
    }
    function drawOld(s) {
      const color = COL[s.color || "gold"];
      (s.routes || []).map(norm).forEach(r => {
        const g = route(r), c = r.color ? COL[r.color] : color;
        pathEl(old, c, "old", r.dashed).setAttribute("d", dOf(g.pts, g.pts.length));
        arrow(old, g.pts, c, "oldar");
      });
      (s.battles || []).forEach(b => battle(dyn, { c: b.c, t: b.t }, false));
      if (s.keep) (s.marks || []).forEach(m => mark(dyn, m, false));
    }
    async function animRoute(r, color, g, q) {
      const R = route(r), ln = pathEl(cur, color, "now", r.dashed), war = conquer(q);
      const tok = pin(dyn, R.pts[0][0], R.pts[0][1], `<circle r="11" fill="${color}" stroke="#0b1a2e" stroke-width="3"/><path d="M-2,6 V-13 L10,-9 L-2,-5" fill="#fff" stroke="#0b1a2e" stroke-width="1.5"/>`, "tok");
      const n = R.pts.length, dur = reduce ? 1 : Math.min(2800, 700 + R.len / k * 2.2), t0 = performance.now();
      while (true) {
        await frame();
        if (g !== gen) return;
        const t = Math.min(1, (performance.now() - t0) / dur), m = Math.max(2, Math.round(ease(t) * (n - 1)) + 1);
        const dd = dOf(R.pts, m); ln.setAttribute("d", dd); war && war.draw(dd);
        tok._x = R.pts[m - 1][0]; tok._y = R.pts[m - 1][1]; place(tok);
        if (t >= 1) break;
      }
      tok.remove(); pins.delete(tok);
      arrow(cur, R.pts, color, "pop");
      war && war.end();
    }
    async function go(i) {
      const g = ++gen, steps = slide.steps || [];
      clear(old); clear(cur); clear(dyn); clear(lab); cq.innerHTML = "";
      for (let j = 0; j < i; j++) drawOld(steps[j]);
      const s = steps[i] || {};
      let v = slide.view || FULL;
      for (let j = 0; j <= i; j++) if (steps[j] && steps[j].view) v = steps[j].view;
      tweenTo(v);
      await Promise.all([showStates(i, g), sleep(reduce ? 0 : 650)]);
      if (g !== gen) return;
      await sleep(reduce ? 0 : 400);
      if (g !== gen) return;
      labels(v);
      const color = COL[s.color || "gold"];
      const Q = cqAt(i); let ri = 0;
      for (const r of (s.routes || []).map(norm)) {
        await animRoute(r, r.color ? COL[r.color] : color, g, Q && Q[ri]);
        if (g !== gen) return;
        ri++;
      }
      if (Q && !(s.routes || []).length) Q.forEach(q => { const w = conquer(q); w && w.end(); });
      if (Q) labels(v);
      (s.battles || []).forEach(b => battle(dyn, b, true));
      (s.marks || []).forEach(m => mark(dyn, m, true));
    }
    const ro = new ResizeObserver(rescale); ro.observe(svg);
    setVB(box(slide.view || FULL));
    return { go, destroy() { gen++; tw++; ro.disconnect(); } };
  }

  function hero(host, lang) {
    const ctl = create(host, { title: ["Карта походов", "Yurishlar xaritasi"], view: [-6, 18, 122, 60], hb: { y: "c1206" }, steps: [{ routes: [["makka", "bagdod", "samarqand"], ["qoraqurum", "samarqand", "saroy", "kiyev"], ["parij", "konstantinopol"], ["samarqand", "dehli"]] }] }, lang);
    ctl.go(0);
    return ctl;
  }
  attach(); /* pics.js slaydlar tartibini o'zgartirishidan OLDIN ulanishi shart */
  return { create, hero, cities: C };
})();
