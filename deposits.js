/*
 * Полезни изкопаеми в Европа – данни
 *
 * Всяко находище е един обект в масива DEPOSITS. За да добавите или поправите
 * находище, редактирайте само този файл.
 *
 *   name, name_en  – име на български и на английски
 *   country        – държава
 *   lat, lon       – координати (десетични градуси; ориентировъчни)
 *   cat            – ключ от CATEGORIES
 *   status         – active | declining | closed | project  (вж. STATUS)
 *   imp            – значимост: 3 = голямо европейско значение, 2 = значимо за държавата
 *   sym            – химичен знак или буква върху символа (Li, W, Ni, P, K).
 *                    За метали Fe, Cu, Au се задават от категорията и не е нужно да се пишат тук.
 *   commodity      – какъв ресурс се добива
 *   desc           – кратко описание
 */

window.CATEGORIES = {
  coal:       { label: "Каменни въглища",                     color: "#2d2d2d", ink: "#ffffff", group: "Горива" },
  lignite:    { label: "Кафяви въглища (лигнит)",             color: "#a0522d", ink: "#ffffff", group: "Горива" },
  oil:        { label: "Нефт",                                color: "#e63946", ink: "#ffffff", group: "Горива" },
  gas:        { label: "Природен газ",                        color: "#1d7fbf", ink: "#ffffff", group: "Горива" },
  iron:       { label: "Желязна руда",                        color: "#f4a261", ink: "#1f2328", group: "Метали" },
  copper:     { label: "Мед",                                 color: "#b87333", ink: "#ffffff", group: "Метали" },
  zinc:       { label: "Полиметални руди (цинк, олово)",      color: "#6b7b8c", ink: "#ffffff", group: "Метали" },
  bauxite:    { label: "Боксит (алуминиева руда)",            color: "#6a994e", ink: "#ffffff", group: "Метали" },
  gold:       { label: "Злато",                               color: "#d4a017", ink: "#1f2328", group: "Метали" },
  critical:   { label: "Критични суровини (литий, волфрам, никел, хром)", color: "#2a9d8f", ink: "#ffffff", group: "Критични и индустриални" },
  industrial: { label: "Индустриални минерали (апатит, калиеви соли)", color: "#9b5de5", ink: "#ffffff", group: "Критични и индустриални" }
};

window.STATUS = {
  active:    "Действащ",
  declining: "Намаляващ добив",
  closed:    "Затворен",
  project:   "Проект (неразработен)"
};

window.DEPOSITS = [
  /* ---------- Каменни въглища ---------- */
  { id: "silesia", name: "Горносилезийски въглищен басейн", name_en: "Upper Silesian Coal Basin", country: "Полша",
    lat: 50.15, lon: 18.85, cat: "coal", status: "active", imp: 3,
    commodity: "Каменни въглища",
    desc: "Най-големият действащ басейн за каменни въглища в ЕС и основен енергиен ресурс за Полша." },

  { id: "ostrava", name: "Остравско-карвински басейн", name_en: "Ostrava–Karviná Coal Basin", country: "Чехия",
    lat: 49.84, lon: 18.49, cat: "coal", status: "declining", imp: 2,
    commodity: "Каменни въглища",
    desc: "Исторически важен чешки басейн за каменни въглища. Добивът постепенно намалява и мините се затварят." },

  { id: "ruhr", name: "Рурски басейн", name_en: "Ruhr Coal Basin", country: "Германия",
    lat: 51.50, lon: 7.00, cat: "coal", status: "closed", imp: 3,
    commodity: "Каменни въглища",
    desc: "Някога основният промишлен район на Германия. Последната въглищна мина (Prosper-Haniel) е затворена през 2018 г." },

  { id: "asturias", name: "Астурийски въглищен басейн", name_en: "Asturian Coal Basin", country: "Испания",
    lat: 43.27, lon: -5.68, cat: "coal", status: "closed", imp: 2,
    commodity: "Каменни въглища",
    desc: "Основният испански басейн за каменни въглища. Добивът в по-голямата си част е прекратен до 2018 г.; днес районът е известен с минни музеи." },

  { id: "donbas", name: "Донецки въглищен басейн (Донбас)", name_en: "Donets Basin (Donbas)", country: "Украйна",
    lat: 48.00, lon: 37.80, cat: "coal", status: "declining", imp: 3,
    commodity: "Каменни въглища",
    desc: "Един от най-големите въглищни басейни в Европа с дълга история на добив. Добивът е силно намален, а част от басейна е извън контрола на украинското правителство." },

  { id: "vorkuta", name: "Воркутински район (Печорски басейн)", name_en: "Vorkuta (Pechora Basin)", country: "Русия",
    lat: 67.55, lon: 63.81, cat: "coal", status: "active", imp: 2,
    commodity: "Каменни въглища",
    desc: "Въглищен район в Коми, северно от Полярния кръг. Един от най-големите центрове за добив на каменни въглища в европейска Русия." },

  { id: "pernik", name: "Пернишки въглищен басейн", name_en: "Pernik Coal Basin", country: "България",
    lat: 42.61, lon: 23.03, cat: "coal", status: "declining", imp: 2,
    commodity: "Каменни въглища",
    desc: "Един от най-старите български басейни за каменни въглища. Добивът е значително намален; мината в Перник днес е и музей." },

  /* ---------- Кафяви въглища (лигнит) ---------- */
  { id: "maritsa", name: "Марица-Изток", name_en: "Maritsa East", country: "България",
    lat: 42.16, lon: 25.91, cat: "lignite", status: "active", imp: 3,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Най-големият комплекс за добив на лигнит в България: три открити рудника, които захранват няколко термични централи край Галабово." },

  { id: "rhenish", name: "Рейнски район (Гарцвайлер – Хамбах)", name_en: "Rhenish Lignite District", country: "Германия",
    lat: 51.05, lon: 6.47, cat: "lignite", status: "active", imp: 3,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Един от най-големите райони за добив на кафяви въглища в света. Огромни открити рудници и свързаните с тях термични централи." },

  { id: "lusatia", name: "Лаузитц (Лузация)", name_en: "Lusatia Lignite District", country: "Германия",
    lat: 51.59, lon: 14.24, cat: "lignite", status: "active", imp: 3,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Големият лигнитен район в Източна Германия (Саксония и Бранденбург). Открити рудници и термични централи; районът е в процес на преход." },

  { id: "most", name: "Мостецки басейн (Бълина)", name_en: "Most Basin (Bílina)", country: "Чехия",
    lat: 50.57, lon: 13.72, cat: "lignite", status: "active", imp: 2,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Основният чешки район за кафяви въглища. Рудник Бълина захранва термични централи в Северна Бохемия." },

  { id: "kolubara", name: "Колубара", name_en: "Kolubara", country: "Сърбия",
    lat: 44.48, lon: 20.23, cat: "lignite", status: "active", imp: 2,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Най-големият лигнитен басейн в Сърбия. Въглищата от рудниците край Лазаревац захранват ТЕЦ „Никола Тесла“ край Обреновац." },

  { id: "kosovo", name: "Косовски басейн (Обилич)", name_en: "Kosovo Basin (Obiliq)", country: "Косово",
    lat: 42.66, lon: 21.16, cat: "lignite", status: "active", imp: 2,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Един от най-големите запаси от лигнит в Европа. Снабдява термичните централи край Обилич. Координатите са приблизителни." },

  { id: "ptolemaida", name: "Птолемаида", name_en: "Ptolemaida", country: "Гърция",
    lat: 40.51, lon: 21.70, cat: "lignite", status: "active", imp: 2,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Основният гръцки център за добив на лигнит (Западна Македония). Гърция планира постепенно да се откаже от въглищната енергетика." },

  { id: "oltenia", name: "Олтения (Ровинари – Турчени)", name_en: "Oltenia Lignite Basin", country: "Румъния",
    lat: 44.91, lon: 23.14, cat: "lignite", status: "active", imp: 2,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Основният румънски район за лигнит. Рудниците край Ровинари и Турчени захранват едноименните термични централи." },

  /* ---------- Нефт ---------- */
  { id: "ekofisk", name: "Екофиск", name_en: "Ekofisk", country: "Норвегия",
    lat: 56.55, lon: 3.21, cat: "oil", status: "active", imp: 3,
    commodity: "Нефт и газ",
    desc: "Едно от първите големи нефтени находища в Северно море, открито през 1969 г. Още се експлоатира." },

  { id: "sverdrup", name: "Йохан Свердруп", name_en: "Johan Sverdrup", country: "Норвегия",
    lat: 58.85, lon: 2.35, cat: "oil", status: "active", imp: 3,
    commodity: "Нефт",
    desc: "Едно от най-големите нефтени находища в Северно море. Открито през 2010 г., пуснато в експлоатация през 2019 г." },

  { id: "brent", name: "Брент", name_en: "Brent", country: "Великобритания",
    lat: 61.05, lon: 1.70, cat: "oil", status: "declining", imp: 3,
    commodity: "Нефт и газ",
    desc: "Историческо находище в Северно море, което дава името на световния сорт суров нефт Brent. Добивът намалява." },

  { id: "patos", name: "Патос-Маринза", name_en: "Patos-Marinza", country: "Албания",
    lat: 40.73, lon: 19.65, cat: "oil", status: "active", imp: 3,
    commodity: "Нефт",
    desc: "Един от най-големите сухоземни нефтени находища в Европа, близо до град Фиер." },

  { id: "romashkino", name: "Ромашкино", name_en: "Romashkino", country: "Русия",
    lat: 54.90, lon: 52.30, cat: "oil", status: "declining", imp: 3,
    commodity: "Нефт",
    desc: "Едно от най-големите нефтени находища в света в своя разцвет, в Татарстан. Днес добивът е силно намален." },

  { id: "usinsk", name: "Усинско находище", name_en: "Usinsk Field", country: "Русия",
    lat: 66.00, lon: 57.38, cat: "oil", status: "active", imp: 2,
    commodity: "Нефт",
    desc: "Голямо нефтено находище в Коми, в Тимано-Печорския басейн, близо до Полярния кръг." },

  { id: "ploiesti", name: "Плоещ (Прахова)", name_en: "Ploiești Oil Field", country: "Румъния",
    lat: 44.94, lon: 26.02, cat: "oil", status: "declining", imp: 2,
    commodity: "Нефт",
    desc: "Историческият център на нефтената промишленост в Румъния. Нефтопреработвателни заводи работят в района от 19 век." },

  { id: "valdagri", name: "Валд'Агри", name_en: "Val d'Agri", country: "Италия",
    lat: 40.31, lon: 15.90, cat: "oil", status: "active", imp: 3,
    commodity: "Нефт",
    desc: "Един от най-големите сухоземни нефтени комплекси в Западна Европа, в областта Базиликата (Южна Италия)." },

  /* ---------- Природен газ ---------- */
  { id: "groningen", name: "Гронинген", name_en: "Groningen", country: "Нидерландия",
    lat: 53.27, lon: 6.75, cat: "gas", status: "closed", imp: 3,
    commodity: "Природен газ",
    desc: "Най-голямото газово находище в Европа. Експлоатацията е окончателно прекратена от 1 октомври 2023 г. заради земетресенията, предизвикани от добива." },

  { id: "troll", name: "Тролл", name_en: "Troll", country: "Норвегия",
    lat: 60.64, lon: 3.72, cat: "gas", status: "active", imp: 3,
    commodity: "Природен газ",
    desc: "Едно от най-големите газови находища в Северно море. Газът се транспортира по тръбопровод към континентална Европа." },

  { id: "orenburg", name: "Оренбургско газокондензатно находище", name_en: "Orenburg Gas Condensate Field", country: "Русия",
    lat: 51.80, lon: 55.10, cat: "gas", status: "active", imp: 2,
    commodity: "Природен газ и кондензат",
    desc: "Голямо газокондензатно находище в Оренбургска област, в европейската част на Русия." },

  { id: "algyo", name: "Алгьо", name_en: "Algyő", country: "Унгария",
    lat: 46.32, lon: 20.19, cat: "gas", status: "active", imp: 2,
    commodity: "Природен газ",
    desc: "Най-голямото газово находище в Унгария, близо до Сегед." },

  /* ---------- Желязна руда ---------- */
  { id: "kiruna", name: "Кируна (LKAB)", name_en: "Kiruna", country: "Швеция",
    lat: 67.84, lon: 20.18, cat: "iron", status: "active", imp: 3,
    commodity: "Желязна руда",
    desc: "Една от най-големите подземни железорудни мини в света (LKAB). Градът Кируна се премества заради слягания, предизвикани от добива." },

  { id: "malmberget", name: "Малмберг (LKAB)", name_en: "Malmberget", country: "Швеция",
    lat: 67.17, lon: 20.67, cat: "iron", status: "active", imp: 2,
    commodity: "Желязна руда",
    desc: "Голям железорудник на LKAB. Минният добив е причинил слягания под града и част от него се премества." },

  { id: "krivoy", name: "Криворожки басейн", name_en: "Kryvyi Rih Basin", country: "Украйна",
    lat: 47.91, lon: 33.39, cat: "iron", status: "active", imp: 3,
    commodity: "Желязна руда",
    desc: "Един от най-големите железорудни басейни в Европа. Около него са съсредоточени добивът на руда и металургията в Украйна." },

  { id: "kma", name: "Курска магнитна аномалия", name_en: "Kursk Magnetic Anomaly", country: "Русия",
    lat: 51.24, lon: 37.78, cat: "iron", status: "active", imp: 3,
    commodity: "Желязна руда",
    desc: "Едно от най-големите находища на желязна руда в света. Открити рудници около Стари Оскол и Губкин (Белгородска област)." },

  /* ---------- Мед ---------- */
  { id: "bor", name: "Бор", name_en: "Bor", country: "Сърбия",
    lat: 44.08, lon: 22.11, cat: "copper", status: "active", imp: 3,
    commodity: "Мед (и злато, сребро)",
    desc: "Най-големият медодобивен център в Сърбия. Рудникът е сред най-значимите медни находища в Европа." },

  { id: "lgom", name: "Легнико-Глогувски медно-рудни район (LGOM)", name_en: "Legnica–Głogów Copper District (LGOM)", country: "Полша",
    lat: 51.43, lon: 16.16, cat: "copper", status: "active", imp: 3,
    commodity: "Мед и сребро",
    desc: "Един от най-големите медни райони в Европа. Добивът се извършва от KGHM в дълбоки подземни мини." },

  { id: "aitik", name: "Айтик", name_en: "Aitik", country: "Швеция",
    lat: 67.09, lon: 20.96, cat: "copper", status: "active", imp: 3,
    commodity: "Мед (и злато, сребро)",
    desc: "Една от най-големите открити медни мини в Европа, край Гелливаре (Северна Швеция)." },

  { id: "neves", name: "Невеш-Корво", name_en: "Neves-Corvo", country: "Португалия",
    lat: 37.57, lon: -7.98, cat: "copper", status: "active", imp: 2,
    commodity: "Мед, цинк, олово, калай",
    desc: "Значимо полиметално находище в Алентежо (Португалия)." },

  { id: "rio", name: "Рио Тинто", name_en: "Rio Tinto", country: "Испания",
    lat: 37.69, lon: -6.60, cat: "copper", status: "active", imp: 2,
    commodity: "Мед и пирит",
    desc: "Част от Иберийския пиритен пояс, един от най-старите рудни райони в Европа. Добивът има дълга история, включително от античността." },

  { id: "assarel", name: "Асарел-Медет", name_en: "Assarel-Medet", country: "България",
    lat: 42.50, lon: 24.19, cat: "copper", status: "active", imp: 3,
    commodity: "Мед (и злато, сребро)",
    desc: "Един от най-големите медни рудници в България, край Панагюрище. Добивът включва и злато и сребро като попътни продукти." },

  { id: "skouries", name: "Скуриес", name_en: "Skouries", country: "Гърция",
    lat: 40.48, lon: 23.70, cat: "copper", status: "active", imp: 3,
    commodity: "Мед и злато",
    desc: "Нов медно-златен рудник на Eldorado Gold на полуостров Халкидики. Пусковият период е през 2026 г.; първата руда е подадена за преработка през юли 2026 г." },

  { id: "elatsite", name: "Елаците", name_en: "Elatsite", country: "България",
    lat: 42.77, lon: 24.03, cat: "copper", status: "active", imp: 2,
    commodity: "Мед и злато",
    desc: "Медно-златно находище в Софийска област, близо до Челопеч." },

  { id: "cukaru", name: "Чукару Пеки", name_en: "Čukaru Peki", country: "Сърбия",
    lat: 44.02, lon: 22.13, cat: "copper", status: "active", imp: 3,
    commodity: "Мед и злато",
    desc: "Най-големият медно-златен рудник в Сърбия, край Бор (Zijin). Пускането му направи Сърбия вторият по големина производител на мед в Европа. Координатите са ориентировъчни." },

  /* ---------- Полиметални руди (цинк, олово) ---------- */
  { id: "garpenberg", name: "Гарпенберг", name_en: "Garpenberg", country: "Швеция",
    lat: 60.32, lon: 16.23, sym: "Zn", cat: "zinc", status: "active", imp: 3,
    commodity: "Цинк, олово, сребро, мед",
    desc: "Един от най-модерните подземни рудници в Европа (Boliden), в Даларна (централна Швеция)." },

  { id: "zinkgruvan", name: "Зинкгрува", name_en: "Zinkgruvan", country: "Швеция",
    lat: 58.82, lon: 15.10, sym: "Zn", cat: "zinc", status: "active", imp: 2,
    commodity: "Цинк, мед, олово",
    desc: "Подземен рудник за цинк, мед и олово в централна Швеция." },

  { id: "tara", name: "Тара (Навана)", name_en: "Tara (Navan)", country: "Ирландия",
    lat: 53.65, lon: -6.72, sym: "Zn", cat: "zinc", status: "active", imp: 3,
    commodity: "Цинк и олово",
    desc: "Най-големият цинков рудник в Европа, край Навана (графство Мийт). Работата е спряна през 2023 г. и е възобновена постепенно от 2024 г." },

  { id: "bolesl", name: "Болеслав (Буково)", name_en: "Bolesław (Bukowno)", country: "Полша",
    lat: 50.28, lon: 19.47, sym: "Zn", cat: "zinc", status: "active", imp: 2,
    commodity: "Цинк и олово (сребро)",
    desc: "Цинково-оловен рудник край Буково (Малополша), управляван от ZGH „Bolesław“. Полша е традиционен център на добива на цинк и олово в Европа." },

  { id: "madan", name: "Петровица (Мадан)", name_en: "Petrovitsa (Madan)", country: "България",
    lat: 41.50, lon: 24.94, sym: "Pb", cat: "zinc", status: "active", imp: 2,
    commodity: "Олово и цинк (сребро)",
    desc: "Полиметално находище край Мадан в Родопите. Концесията е удължена с 15 години." },

  { id: "lavrion", name: "Лаврио (сребърни мини)", name_en: "Lavrion", country: "Гърция",
    lat: 37.70, lon: 24.04, sym: "Pb", cat: "zinc", status: "closed", imp: 2,
    commodity: "Сребро, олово, цинк (исторически)",
    desc: "Древни сребърни, оловни и цинкови мини в Атика. Добивът е прекратен; районът е археологически обект и музей." },

  /* ---------- Боксит (алуминиева руда) ---------- */
  { id: "amfissa", name: "Амфиса (Парнас–Гиона)", name_en: "Amfissa (Parnassos–Giona)", country: "Гърция",
    lat: 38.63, lon: 22.37, cat: "bauxite", status: "closed", imp: 2,
    commodity: "Боксит",
    desc: "Исторически бокситов район в Централна Гърция. Старите рудни галерии са музей; добивът е прекратен." },

  { id: "severo", name: "Севернооненски бокситов рудник", name_en: "Severo-Onezhsky Bauxite Mine", country: "Русия",
    lat: 62.57, lon: 39.73, cat: "bauxite", status: "active", imp: 2,
    commodity: "Боксит",
    desc: "Бокситов рудник в Архангелска област (Северна Русия). Бокситите са основна суровина за руската алуминиева промишленост." },

  /* ---------- Злато ---------- */
  { id: "chelopech", name: "Челопеч", name_en: "Chelopech", country: "България",
    lat: 42.70, lon: 24.08, cat: "gold", status: "active", imp: 2,
    commodity: "Злато и мед",
    desc: "Основното златно-медно находище в България, край Челопеч (Софийска област). Експлоатира се от канадската компания Dundee Precious Metals." },

  { id: "rosia", name: "Рошя Монтана", name_en: "Roșia Montană", country: "Румъния",
    lat: 46.30, lon: 23.11, cat: "gold", status: "project", imp: 3,
    commodity: "Злато и сребро",
    desc: "Смята се за едно от най-големите неразработени златни находища в Европа. Районът има античен минен произход. Проектът за открит добив е спорен и не е реализиран." },

  { id: "ada", name: "Ада Тепе (Крумовград)", name_en: "Ada Tepe (Krumovgrad)", country: "България",
    lat: 41.43, lon: 25.65, cat: "gold", status: "closed", imp: 2,
    commodity: "Злато",
    desc: "Златен рудник край Крумовград (Родопите). Добивът приключи през април 2026 г.; мината предстои да се закрие и рекултивира." },

  { id: "kittila", name: "Кития (Суурикуусикко)", name_en: "Kittilä (Suurikuusikko)", country: "Финландия",
    lat: 67.91, lon: 25.40, cat: "gold", status: "active", imp: 2,
    commodity: "Злато",
    desc: "Златна мина в Лапландия, една от най-големите в Европа. Оперира се от Agnico Eagle." },

  /* ---------- Критични суровини ---------- */
  { id: "cinovec", name: "Цинович", name_en: "Cínovec", country: "Чехия",
    lat: 50.73, lon: 13.77, sym: "Li", cat: "critical", status: "project", imp: 2,
    commodity: "Литий, калай, волфрам",
    desc: "Проект за добив на литий (с калай и волфрам) на границата между Чехия и Германия." },

  { id: "jadar", name: "Джадар", name_en: "Jadar", country: "Сърбия",
    lat: 44.52, lon: 19.36, sym: "Li", cat: "critical", status: "project", imp: 2,
    commodity: "Литий и бор",
    desc: "Проект на Rio Tinto за добив на литий и бор край Лозница. Проектът е силно спорен и предизвиква протести." },

  { id: "panasqueira", name: "Панаскейра", name_en: "Panasqueira", country: "Португалия",
    lat: 40.15, lon: -7.75, sym: "W", cat: "critical", status: "active", imp: 2,
    commodity: "Волфрам и калай",
    desc: "Една от най-старите и значими волфрамови мини в Европа, в Бейра (централна Португалия)." },

  { id: "kevitsa", name: "Кевитса", name_en: "Kevitsa", country: "Финландия",
    lat: 67.69, lon: 26.92, sym: "Ni", cat: "critical", status: "active", imp: 2,
    commodity: "Никел, мед, платинова група метали",
    desc: "Голям рудник за никел, мед и платинова група метали в Лапландия (Финландия)." },

  { id: "kemi", name: "Кеми (хромитен рудник)", name_en: "Kemi Chromite Mine", country: "Финландия",
    lat: 65.78, lon: 24.70, sym: "Cr", cat: "critical", status: "active", imp: 3,
    commodity: "Хром (хромит)",
    desc: "Подземен хромитен рудник на Outokumpu край Кеми (Лапландия), един от малкото действащи хромитни рудници в ЕС. Хромът е критична суровина за Европа." },

  /* ---------- Индустриални минерали ---------- */
  { id: "khibiny", name: "Хибини (Кировск)", name_en: "Khibiny (Kirovsk)", country: "Русия",
    lat: 67.66, lon: 33.73, sym: "P", cat: "industrial", status: "active", imp: 3,
    commodity: "Апатит (фосфатна руда)",
    desc: "Едно от най-големите находища на апатит в света. Основен източник на суровина за фосфорни торове (Мурманска област)." },

  { id: "siilinjarvi", name: "Сийлиняръви", name_en: "Siilinjärvi", country: "Финландия",
    lat: 63.10, lon: 27.73, sym: "P", cat: "industrial", status: "active", imp: 2,
    commodity: "Апатит (фосфатна руда)",
    desc: "Голяма открита мина за апатит край Сийлиняръви, за производство на торове." },

  { id: "solikamsk", name: "Верхнекамско калиево находище", name_en: "Verkhnekamsk Potash Deposit", country: "Русия",
    lat: 59.45, lon: 56.80, sym: "K", cat: "industrial", status: "active", imp: 3,
    commodity: "Калиеви соли (калиеви торове)",
    desc: "Едно от най-големите находища на калиеви соли в света. Разработва се край Соликамск и Березники (Пермски край)." },

  /* ---------- Допълнения по държави: едни от най-големите находища ---------- */
  { id: "belchatow", name: "Белхатов", name_en: "Bełchatów", country: "Полша",
    lat: 51.25, lon: 19.29, cat: "lignite", status: "active", imp: 3,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Един от най-големите рудници за кафяви въглища в Европа. Захранва едноименната термична централа." },

  { id: "turow", name: "Турув", name_en: "Turów", country: "Полша",
    lat: 50.94, lon: 14.92, cat: "lignite", status: "active", imp: 2,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Открит рудник за кафяви въглища край Богатиня, на границата с Чехия и Германия. Захранва ТЕЦ „Турув“." },

  { id: "bogdanka", name: "Богданка", name_en: "Bogdanka", country: "Полша",
    lat: 51.33, lon: 23.00, cat: "coal", status: "active", imp: 2,
    commodity: "Каменни въглища",
    desc: "Подземна мина за каменни въглища край Люблин (Източна Полша), собственост на „Лубелски въглища Богданка“." },

  { id: "visonta", name: "Висонта (Матра)", name_en: "Visonta (Mátra)", country: "Унгария",
    lat: 47.75, lon: 20.07, cat: "lignite", status: "declining", imp: 2,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Рудник за кафяви въглища край Висонта, който захранваше ТЕЦ „Матра“. Унгария закрива последната си въглищна централа; рудникът е в процес на затваряне." },

  { id: "velenje", name: "Велене", name_en: "Velenje", country: "Словения",
    lat: 46.37, lon: 15.07, cat: "lignite", status: "declining", imp: 2,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Рудник за кафяви въглища в Словения. Захранва ТЕЦ „Шоштань“. Предстои окончателното му затваряне." },

  { id: "profen", name: "Профен", name_en: "Profen", country: "Германия",
    lat: 51.14, lon: 12.19, cat: "lignite", status: "active", imp: 2,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Открит рудник за кафяви въглища в Централногерманския район (Саксония-Анхалт). Предвидено е закриване в следващите години и рекултивация." },

  { id: "bobov_dol", name: "Бобов дол", name_en: "Bobov Dol", country: "България",
    lat: 42.28, lon: 23.03, cat: "lignite", status: "active", imp: 2,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Рудник за кафяви въглища край Бобов дол, който захранва едноименната термична централа." },

  { id: "erzberg", name: "Ерцберг", name_en: "Erzberg", country: "Австрия",
    lat: 47.53, lon: 14.89, cat: "iron", status: "active", imp: 2,
    commodity: "Желязна руда (сидерит)",
    desc: "Открит рудник за желязна руда край Айзенерц (Щирия). Исторически е най-важният рудник за желязо в Австрия." },

  { id: "majdanpek", name: "Майданпек", name_en: "Majdanpek", country: "Сърбия",
    lat: 44.41, lon: 21.93, cat: "copper", status: "active", imp: 2,
    commodity: "Мед (и злато)",
    desc: "Медно находище в Източна Сърбия, в същия медно-рудников район като Бор." },

  { id: "buchim", name: "Бучим", name_en: "Bučim", country: "Северна Македония",
    lat: 41.67, lon: 22.35, cat: "copper", status: "active", imp: 2,
    commodity: "Мед",
    desc: "Медно находище край Радовиш. Рудникът работи повече от 15 години." },

  { id: "pechenga", name: "Печенга (никел)", name_en: "Pechenga (nickel)", country: "Русия",
    lat: 69.41, lon: 30.79, sym: "Ni", cat: "critical", status: "active", imp: 2,
    commodity: "Никел и мед",
    desc: "Никел-медно находище в Мурманска област, около Запольярни. Един от основните източници на никел в Европа." },

  { id: "lovozero", name: "Ловозеро (редкоземни)", name_en: "Lovozero (rare earths)", country: "Русия",
    lat: 67.90, lon: 34.90, sym: "REE", cat: "critical", status: "active", imp: 2,
    commodity: "Редкоземни елементи, титан, ниобий",
    desc: "Комплекс за редкоземни елементи на Кола (Русия). Координатите са ориентировъчни." },

  { id: "bulqize", name: "Булкиза", name_en: "Bulqizë", country: "Албания",
    lat: 41.48, lon: 20.20, sym: "Cr", cat: "critical", status: "active", imp: 2,
    commodity: "Хром (хромит)",
    desc: "Голям хромитен рудник в Албания. Хромът е критична суровина за Европа." },

  { id: "soligorsk", name: "Солигорск (калиеви соли)", name_en: "Salihorsk (potash)", country: "Беларус",
    lat: 52.78, lon: 27.54, sym: "K", cat: "industrial", status: "active", imp: 3,
    commodity: "Калиеви соли (калиеви торове)",
    desc: "Един от най-големите калиеви басейни в света, разработван от „Беларускали“ край Солигорск. Калиевите торове са важен износен продукт на Беларус." },

  { id: "suria", name: "Сурия (калиеви соли)", name_en: "Súria (potash)", country: "Испания",
    lat: 41.83, lon: 1.76, sym: "K", cat: "industrial", status: "active", imp: 2,
    commodity: "Калиеви соли",
    desc: "Калиеви и солни рудници в Каталуния край Сурия, разработвани от Iberpotash." },

  { id: "narva", name: "Нарва (нефтени шисти)", name_en: "Narva (oil shale)", country: "Естония",
    lat: 59.27, lon: 27.89, cat: "oil", status: "active", imp: 2,
    commodity: "Нефтени шисти (шистово масло)",
    desc: "Нефтени шисти в Ида-Вирумаа (североизточна Естония). Естония е сред малкото страни, които добиват нефтени шисти в голям мащаб." }
];
