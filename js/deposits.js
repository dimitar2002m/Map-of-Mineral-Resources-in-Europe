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
 *                    За метали Fe, Cu, Au, Zn, Al се задават от категорията и не е нужно да се пишат тук.
 *   commodity      – какъв ресурс се добива
 *   desc           – кратко описание
 */

window.CATEGORIES = {
  // Цветът показва групата; формата – вида ресурс; запълването – статуса.
  // Горива: тъмнокафяво (лигнитът е по-светъл, за да се отличава от каменните въглища).
  coal:       { label: "Каменни въглища",                     color: "#3a2a1f", ink: "#ffffff", group: "Горива" },
  lignite:    { label: "Кафяви въглища (лигнит)",             color: "#a0703f", ink: "#ffffff", group: "Горива" },
  oil:        { label: "Нефт",                                color: "#3a2a1f", ink: "#ffffff", group: "Горива" },
  gas:        { label: "Природен газ",                        color: "#3a2a1f", ink: "#ffffff", group: "Горива" },
  // Метали: синьо
  iron:       { label: "Желязна руда",                        color: "#2c5f8a", ink: "#ffffff", group: "Метали" },
  copper:     { label: "Мед",                                 color: "#2c5f8a", ink: "#ffffff", group: "Метали" },
  zinc:       { label: "Полиметални руди (цинк, олово)",      color: "#2c5f8a", ink: "#ffffff", group: "Метали" },
  bauxite:    { label: "Боксит (алуминиева руда)",            color: "#2c5f8a", ink: "#ffffff", group: "Метали" },
  gold:       { label: "Злато",                               color: "#2c5f8a", ink: "#ffffff", group: "Метали" },
  // Критични и индустриални: зелено
  critical:   { label: "Критични суровини (литий, волфрам, никел, хром)", color: "#2a7f62", ink: "#ffffff", group: "Критични и индустриални" },
  industrial: { label: "Индустриални минерали (апатит, калиеви соли)", color: "#2a7f62", ink: "#ffffff", group: "Критични и индустриални" }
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
    desc: "Най-големият действащ въглищен басейн в Европейския съюз. Основен енергиен ресурс за Полша." },

  { id: "ostrava", name: "Остравско-карвински басейн", name_en: "Ostrava–Karviná Coal Basin", country: "Чехия",
    lat: 49.84, lon: 18.49, cat: "coal", status: "declining", imp: 2,
    commodity: "Каменни въглища",
    desc: "Исторически важен въглищен басейн в Чехия. Добивът постепенно намалява, а мините се затварят." },

  { id: "ruhr", name: "Рурски басейн", name_en: "Ruhr Coal Basin", country: "Германия",
    lat: 51.50, lon: 7.00, cat: "coal", status: "closed", imp: 3,
    commodity: "Каменни въглища",
    desc: "Бивш основен промишлен район на Германия. Последната въглищна мина (Prosper-Haniel) е затворена през 2018 г." },

  { id: "asturias", name: "Астурийски въглищен басейн", name_en: "Asturian Coal Basin", country: "Испания",
    lat: 43.27, lon: -5.68, cat: "coal", status: "closed", imp: 2,
    commodity: "Каменни въглища",
    desc: "Основният въглищен басейн в Испания. Повечето мини са затворени през 2018 г." },

  { id: "donbas", name: "Донецки въглищен басейн (Донбас)", name_en: "Donets Basin (Donbas)", country: "Украйна",
    lat: 48.00, lon: 37.80, cat: "coal", status: "declining", imp: 3,
    commodity: "Каменни въглища",
    desc: "Един от най-старите и най-големите въглищни басейни в Европа. Добивът е значително намален; част от басейна е извън контрола на украинското правителство." },

  { id: "vorkuta", name: "Воркутински район (Печорски басейн)", name_en: "Vorkuta (Pechora Basin)", country: "Русия",
    lat: 67.55, lon: 63.81, cat: "coal", status: "active", imp: 2,
    commodity: "Каменни въглища",
    desc: "Въглищен район в Република Коми, северно от Полярния кръг. Част от Печорския басейн и един от основните центрове за добив на каменни въглища в европейска Русия." },

  { id: "pernik", name: "Пернишки въглищен басейн", name_en: "Pernik Coal Basin", country: "България",
    lat: 42.61, lon: 23.03, cat: "coal", status: "declining", imp: 2,
    commodity: "Каменни въглища",
    desc: "Един от най-старите български въглищни басейни. Добивът е значително намален." },

  /* ---------- Кафяви въглища (лигнит) ---------- */
  { id: "maritsa", name: "Марица-Изток", name_en: "Maritsa East", country: "България",
    lat: 42.16, lon: 25.91, cat: "lignite", status: "active", imp: 3,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Основният български басейн за кафяви въглища. Три открити рудника снабдяват термичните централи край Галабово." },

  { id: "rhenish", name: "Рейнски район (Гарцвайлер – Хамбах)", name_en: "Rhenish Lignite District", country: "Германия",
    lat: 51.05, lon: 6.47, cat: "lignite", status: "active", imp: 3,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Рейнският лигнитен район край Кьолн, с открити рудници Гарцвайлер, Хамбах и Инден. Те снабдяват съседните термични централи." },

  { id: "lusatia", name: "Лаузитц (Лузация)", name_en: "Lusatia Lignite District", country: "Германия",
    lat: 51.59, lon: 14.24, cat: "lignite", status: "active", imp: 3,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Лигнитен район в Източна Германия (Саксония и Бранденбург). Открити рудници и термични централи; районът се преструктурира." },

  { id: "most", name: "Мостецки басейн (Бълина)", name_en: "Most Basin (Bílina)", country: "Чехия",
    lat: 50.57, lon: 13.72, cat: "lignite", status: "active", imp: 2,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Основният чешки район за кафяви въглища в Северна Бохемия. Рудник Бълина снабдява термичните централи." },

  { id: "kolubara", name: "Колубара", name_en: "Kolubara", country: "Сърбия",
    lat: 44.48, lon: 20.23, cat: "lignite", status: "active", imp: 2,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Най-големият лигнитен басейн в Сърбия. Рудниците край Лазаревац снабдяват ТЕ „Никола Тесла“ край Обреновац." },

  { id: "kosovo", name: "Косовски басейн (Обилич)", name_en: "Kosovo Basin (Obiliq)", country: "Косово",
    lat: 42.66, lon: 21.16, cat: "lignite", status: "active", imp: 2,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Лигнитен басейн край Обилич. Снабдява термичните централи „Косово А“ и „Косово Б“." },

  { id: "ptolemaida", name: "Птолемаида", name_en: "Ptolemaida", country: "Гърция",
    lat: 40.51, lon: 21.70, cat: "lignite", status: "active", imp: 2,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Основният район за добив на лигнит в Гърция (Западна Македония). Предвидено е поетапно прекратяване на въглищната енергетика." },

  { id: "oltenia", name: "Олтения (Ровинари – Турчени)", name_en: "Oltenia Lignite Basin", country: "Румъния",
    lat: 44.91, lon: 23.14, cat: "lignite", status: "active", imp: 2,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Основният румънски район за лигнит. Рудниците край Ровинари и Турчени снабдяват едноименните термични централи." },

  /* ---------- Нефт ---------- */
  { id: "ekofisk", name: "Екофиск", name_en: "Ekofisk", country: "Норвегия",
    lat: 56.55, lon: 3.21, cat: "oil", status: "active", imp: 3,
    commodity: "Нефт и газ",
    desc: "Едно от първите големи находища в Северно море, открито през 1969 г. Експлоатира се и днес." },

  { id: "sverdrup", name: "Йохан Свердруп", name_en: "Johan Sverdrup", country: "Норвегия",
    lat: 58.85, lon: 2.35, cat: "oil", status: "active", imp: 3,
    commodity: "Нефт",
    desc: "Едно от най-големите нефтени находища в Северно море. Открито е през 2010 г., а добивът започва през 2019 г." },

  { id: "brent", name: "Брент", name_en: "Brent", country: "Великобритания",
    lat: 61.05, lon: 1.70, cat: "oil", status: "declining", imp: 3,
    commodity: "Нефт и газ",
    desc: "Историческо находище в Северно море, от което е наречен сортът суров нефт Brent. Добивът намалява." },

  { id: "patos", name: "Патос-Маринза", name_en: "Patos-Marinza", country: "Албания",
    lat: 40.73, lon: 19.65, cat: "oil", status: "active", imp: 3,
    commodity: "Нефт",
    desc: "Едно от най-големите сухоземни нефтени находища в Европа, близо до Фиер." },

  { id: "romashkino", name: "Ромашкино", name_en: "Romashkino", country: "Русия",
    lat: 54.90, lon: 52.30, cat: "oil", status: "declining", imp: 3,
    commodity: "Нефт",
    desc: "Открито през 1948 г. в Татарстан. Беше едно от най-големите нефтени находища в света; днес добивът е значително намален." },

  { id: "usinsk", name: "Усинско находище", name_en: "Usinsk Field", country: "Русия",
    lat: 66.00, lon: 57.38, cat: "oil", status: "active", imp: 2,
    commodity: "Нефт",
    desc: "Голямо нефтено находище в Тимано-Печорския басейн, в Република Коми, близо до Полярния кръг." },

  { id: "ploiesti", name: "Плоещ (Прахова)", name_en: "Ploiești Oil Field", country: "Румъния",
    lat: 44.94, lon: 26.02, cat: "oil", status: "declining", imp: 2,
    commodity: "Нефт",
    desc: "Историческият център на румънската нефтена промишленост. Нефтопреработването в района има традиция от XIX век." },

  { id: "valdagri", name: "Валд'Агри", name_en: "Val d'Agri", country: "Италия",
    lat: 40.31, lon: 15.90, cat: "oil", status: "active", imp: 3,
    commodity: "Нефт",
    desc: "Сухоземен нефтен комплекс в Базиликата (Южна Италия), разработван от Eni." },

  /* ---------- Природен газ ---------- */
  { id: "groningen", name: "Гронинген", name_en: "Groningen", country: "Нидерландия",
    lat: 53.27, lon: 6.75, cat: "gas", status: "closed", imp: 3,
    commodity: "Природен газ",
    desc: "Най-голямото газово находище в Европа. Добивът е окончателно прекратен от 1 октомври 2023 г. поради земетресения, свързани с експлоатацията." },

  { id: "troll", name: "Тролл", name_en: "Troll", country: "Норвегия",
    lat: 60.64, lon: 3.72, cat: "gas", status: "active", imp: 3,
    commodity: "Природен газ",
    desc: "Едно от най-големите газови находища в Северно море. Добитият газ се транспортира по тръбопровод до континентална Европа." },

  { id: "orenburg", name: "Оренбургско газокондензатно находище", name_en: "Orenburg Gas Condensate Field", country: "Русия",
    lat: 51.80, lon: 55.10, cat: "gas", status: "active", imp: 2,
    commodity: "Природен газ и кондензат",
    desc: "Голямо газокондензатно находище в Оренбургска област, в европейската част на Русия." },

  { id: "algyo", name: "Алгьо", name_en: "Algyő", country: "Унгария",
    lat: 46.32, lon: 20.19, cat: "gas", status: "active", imp: 2,
    commodity: "Природен газ",
    desc: "Най-голямото газово находище в Унгария, край Сегед." },

  /* ---------- Желязна руда ---------- */
  { id: "kiruna", name: "Кируна (LKAB)", name_en: "Kiruna", country: "Швеция",
    lat: 67.84, lon: 20.18, cat: "iron", status: "active", imp: 3,
    commodity: "Желязна руда",
    desc: "Една от най-големите подземни железорудни мини в света (LKAB). Поради слягания, предизвикани от добива, градът Кируна се премества." },

  { id: "malmberget", name: "Малмберг (LKAB)", name_en: "Malmberget", country: "Швеция",
    lat: 67.17, lon: 20.67, cat: "iron", status: "active", imp: 2,
    commodity: "Желязна руда",
    desc: "Железорудна мина на LKAB. Слягания, предизвикани от добива, налагат преместване на част от града." },

  { id: "krivoy", name: "Криворожки басейн", name_en: "Kryvyi Rih Basin", country: "Украйна",
    lat: 47.91, lon: 33.39, cat: "iron", status: "active", imp: 3,
    commodity: "Желязна руда",
    desc: "Железорудният басейн край Кривой рог в централна Украйна. Районът дава голяма част от украинската желязна руда и има голям металургичен комплекс." },

  { id: "kma", name: "Курска магнитна аномалия", name_en: "Kursk Magnetic Anomaly", country: "Русия",
    lat: 51.24, lon: 37.78, cat: "iron", status: "active", imp: 3,
    commodity: "Желязна руда",
    desc: "Едно от най-големите находища на желязна руда в света. Открити рудници край Стари Оскол и Губкин (Белгородска област)." },

  /* ---------- Мед ---------- */
  { id: "bor", name: "Бор", name_en: "Bor", country: "Сърбия",
    lat: 44.08, lon: 22.11, cat: "copper", status: "active", imp: 3,
    commodity: "Мед (и злато, сребро)",
    desc: "Най-големият медодобивен център в Сърбия. Медните руди се добиват и преработват в района от началото на XX век." },

  { id: "lgom", name: "Легнико-Глогувски медно-рудни район (LGOM)", name_en: "Legnica–Głogów Copper District (LGOM)", country: "Полша",
    lat: 51.43, lon: 16.16, cat: "copper", status: "active", imp: 3,
    commodity: "Мед и сребро",
    desc: "Медният район на Полша, в който KGHM добива руда в дълбоки подземни мини." },

  { id: "aitik", name: "Айтик", name_en: "Aitik", country: "Швеция",
    lat: 67.09, lon: 20.96, cat: "copper", status: "active", imp: 3,
    commodity: "Мед (и злато, сребро)",
    desc: "Една от най-големите открити медни мини в Европа, край Гелливаре (Северна Швеция)." },

  { id: "neves", name: "Невеш-Корво", name_en: "Neves-Corvo", country: "Португалия",
    lat: 37.57, lon: -7.98, cat: "copper", status: "active", imp: 2,
    commodity: "Мед, цинк, олово, калай",
    desc: "Полиметално находище в Алентежо (Южна Португалия)." },

  { id: "rio", name: "Рио Тинто", name_en: "Rio Tinto", country: "Испания",
    lat: 37.69, lon: -6.60, cat: "copper", status: "active", imp: 2,
    commodity: "Мед и пирит",
    desc: "Част от Иберийския пиритен пояс. Рудният район се разработва от античността." },

  { id: "assarel", name: "Асарел-Медет", name_en: "Assarel-Medet", country: "България",
    lat: 42.50, lon: 24.19, cat: "copper", status: "active", imp: 3,
    commodity: "Мед (и злато, сребро)",
    desc: "Открит рудник за мед край Панагюрище. Като съпътстващи продукти се добиват злато и сребро." },

  { id: "skouries", name: "Скуриес", name_en: "Skouries", country: "Гърция",
    lat: 40.48, lon: 23.70, cat: "copper", status: "active", imp: 3,
    commodity: "Мед и злато",
    desc: "Медно-златен рудник на Eldorado Gold на полуостров Халкидики. През 2026 г. започва експлоатацията; първата руда е подадена за преработка през юли." },

  { id: "elatsite", name: "Елаците", name_en: "Elatsite", country: "България",
    lat: 42.77, lon: 24.03, cat: "copper", status: "active", imp: 2,
    commodity: "Мед и злато",
    desc: "Медно-златно находище в Софийска област, в близост до Челопеч." },

  { id: "cukaru", name: "Чукару Пеки", name_en: "Čukaru Peki", country: "Сърбия",
    lat: 44.02, lon: 22.13, cat: "copper", status: "active", imp: 3,
    commodity: "Мед и злато",
    desc: "Медно-златен рудник край Бор, собственост на Zijin. Пускането му в експлоатация значително увеличи добива на мед в Сърбия." },

  /* ---------- Полиметални руди (цинк, олово) ---------- */
  { id: "garpenberg", name: "Гарпенберг", name_en: "Garpenberg", country: "Швеция",
    lat: 60.32, lon: 16.23, sym: "Zn", cat: "zinc", status: "active", imp: 3,
    commodity: "Цинк, олово, сребро, мед",
    desc: "Подземен полиметален рудник на Boliden в Даларна (централна Швеция)." },

  { id: "zinkgruvan", name: "Зинкгрува", name_en: "Zinkgruvan", country: "Швеция",
    lat: 58.82, lon: 15.10, sym: "Zn", cat: "zinc", status: "active", imp: 2,
    commodity: "Цинк, мед, олово",
    desc: "Подземен рудник за цинк, мед и олово край Цинкгрува (централна Швеция)." },

  { id: "tara", name: "Тара (Навана)", name_en: "Tara (Navan)", country: "Ирландия",
    lat: 53.65, lon: -6.72, sym: "Zn", cat: "zinc", status: "active", imp: 3,
    commodity: "Цинк и олово",
    desc: "Най-големият цинков рудник в Европа, край Навана (графство Мийт). Работата е спряна през 2023 г. и е възобновена през 2024 г." },

  { id: "bolesl", name: "Болеслав (Буково)", name_en: "Bolesław (Bukowno)", country: "Полша",
    lat: 50.28, lon: 19.47, sym: "Zn", cat: "zinc", status: "active", imp: 2,
    commodity: "Цинк и олово (сребро)",
    desc: "Цинково-оловен рудник край Буково (Малополша), експлоатиран от ZGH „Bolesław“." },

  { id: "madan", name: "Петровица (Мадан)", name_en: "Petrovitsa (Madan)", country: "България",
    lat: 41.50, lon: 24.94, sym: "Pb", cat: "zinc", status: "active", imp: 2,
    commodity: "Олово и цинк (сребро)",
    desc: "Полиметално находище в Родопите, край Мадан (Смолянска област). Основните метали са олово, цинк и сребро." },

  { id: "lavrion", name: "Лаврио (сребърни мини)", name_en: "Lavrion", country: "Гърция",
    lat: 37.70, lon: 24.04, sym: "Pb", cat: "zinc", status: "closed", imp: 2,
    commodity: "Сребро, олово, цинк (исторически)",
    desc: "Сребърни, оловни и цинкови мини в Атика, разработвани още в античността. Съвременният добив е прекратен, а районът е превърнат в технологичен и културен парк." },

  /* ---------- Боксит (алуминиева руда) ---------- */
  { id: "amfissa", name: "Амфиса (Парнас–Гиона)", name_en: "Amfissa (Parnassos–Giona)", country: "Гърция",
    lat: 38.63, lon: 22.37, cat: "bauxite", status: "closed", imp: 2,
    commodity: "Боксит",
    desc: "Бокситов район в Централна Гърция, в планините Парнас и Гиона. Добивът е прекратен." },

  { id: "severo", name: "Севернооненски бокситов рудник", name_en: "Severo-Onezhsky Bauxite Mine", country: "Русия",
    lat: 62.57, lon: 39.73, cat: "bauxite", status: "active", imp: 2,
    commodity: "Боксит",
    desc: "Бокситов рудник в Архангелска област. Суровината се използва в руската алуминиева промишленост." },

  /* ---------- Злато ---------- */
  { id: "chelopech", name: "Челопеч", name_en: "Chelopech", country: "България",
    lat: 42.70, lon: 24.08, cat: "gold", status: "active", imp: 2,
    commodity: "Злато и мед",
    desc: "Златно-медно находище край Челопеч (Софийска област), експлоатирано от Dundee Precious Metals." },

  { id: "rosia", name: "Рошя Монтана", name_en: "Roșia Montană", country: "Румъния",
    lat: 46.30, lon: 23.11, cat: "gold", status: "project", imp: 3,
    commodity: "Злато и сребро",
    desc: "Едно от най-големите неразработени златни находища в Европа. Районът е разработван още през Римската епоха. Проектът за открит добив е спорен и не е реализиран." },

  { id: "ada", name: "Ада Тепе (Крумовград)", name_en: "Ada Tepe (Krumovgrad)", country: "България",
    lat: 41.43, lon: 25.65, cat: "gold", status: "closed", imp: 2,
    commodity: "Злато",
    desc: "Златен рудник край Крумовград. Добивът приключи през април 2026 г., а мината предстои да се закрие и рекултивира." },

  { id: "kittila", name: "Кития (Суурикуусикко)", name_en: "Kittilä (Suurikuusikko)", country: "Финландия",
    lat: 67.91, lon: 25.40, cat: "gold", status: "active", imp: 2,
    commodity: "Злато",
    desc: "Златна мина в Лапландия, една от най-големите в Европа. Експлоатира се от Agnico Eagle." },

  /* ---------- Критични суровини ---------- */
  { id: "cinovec", name: "Цинович", name_en: "Cínovec", country: "Чехия",
    lat: 50.73, lon: 13.77, sym: "Li", cat: "critical", status: "project", imp: 2,
    commodity: "Литий, калай, волфрам",
    desc: "Проект за добив на литий, калай и волфрам на границата между Чехия и Германия." },

  { id: "jadar", name: "Джадар", name_en: "Jadar", country: "Сърбия",
    lat: 44.52, lon: 19.36, sym: "Li", cat: "critical", status: "project", imp: 2,
    commodity: "Литий и бор",
    desc: "Проект на Rio Tinto за литий и бор край Лозница. Проектът е спорен и предизвиква протести." },

  { id: "panasqueira", name: "Панаскейра", name_en: "Panasqueira", country: "Португалия",
    lat: 40.15, lon: -7.75, sym: "W", cat: "critical", status: "active", imp: 2,
    commodity: "Волфрам и калай",
    desc: "Една от най-старите волфрамови мини в Европа, в Бейра (централна Португалия)." },

  { id: "kevitsa", name: "Кевитса", name_en: "Kevitsa", country: "Финландия",
    lat: 67.69, lon: 26.92, sym: "Ni", cat: "critical", status: "active", imp: 2,
    commodity: "Никел, мед, платинова група метали",
    desc: "Рудник за никел, мед и метали от платиновата група в Лапландия (Финландия)." },

  { id: "kemi", name: "Кеми (хромитен рудник)", name_en: "Kemi Chromite Mine", country: "Финландия",
    lat: 65.78, lon: 24.70, sym: "Cr", cat: "critical", status: "active", imp: 3,
    commodity: "Хром (хромит)",
    desc: "Подземен хромитен рудник на Outokumpu край Кеми (Лапландия). Един от малкото действащи хромитни рудници в ЕС." },

  /* ---------- Индустриални минерали ---------- */
  { id: "khibiny", name: "Хибини (Кировск)", name_en: "Khibiny (Kirovsk)", country: "Русия",
    lat: 67.66, lon: 33.73, sym: "P", cat: "industrial", status: "active", imp: 3,
    commodity: "Апатит (фосфатна руда)",
    desc: "Едно от най-големите находища на апатит в света. Суровина за производство на фосфорни торове (Мурманска област)." },

  { id: "siilinjarvi", name: "Сийлиняръви", name_en: "Siilinjärvi", country: "Финландия",
    lat: 63.10, lon: 27.73, sym: "P", cat: "industrial", status: "active", imp: 2,
    commodity: "Апатит (фосфатна руда)",
    desc: "Открита мина за апатит край Сийлиняръви. Продукцията е предназначена за производство на торове." },

  { id: "solikamsk", name: "Верхнекамско калиево находище", name_en: "Verkhnekamsk Potash Deposit", country: "Русия",
    lat: 59.45, lon: 56.80, sym: "K", cat: "industrial", status: "active", imp: 3,
    commodity: "Калиеви соли (калиеви торове)",
    desc: "Едно от най-големите находища на калиеви соли в света, разработвано край Соликамск и Березники (Пермски край)." },

  /* ---------- Допълнения по държави: едни от най-големите находища ---------- */
  { id: "belchatow", name: "Белхатов", name_en: "Bełchatów", country: "Полша",
    lat: 51.25, lon: 19.29, cat: "lignite", status: "active", imp: 3,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Открит рудник край Белхатув (Централна Полша). Снабдява едноименната термична централа, една от най-мощните в Европа." },

  { id: "turow", name: "Турув", name_en: "Turów", country: "Полша",
    lat: 50.94, lon: 14.92, cat: "lignite", status: "active", imp: 2,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Открит рудник за кафяви въглища край Богатиня, в близост до границите с Чехия и Германия. Снабдява ТЕЦ „Турув“." },

  { id: "bogdanka", name: "Богданка", name_en: "Bogdanka", country: "Полша",
    lat: 51.33, lon: 23.00, cat: "coal", status: "active", imp: 2,
    commodity: "Каменни въглища",
    desc: "Подземна мина за каменни въглища край Люблин (Източна Полша), експлоатирана от „Лубелски въглища Богданка“." },

  { id: "visonta", name: "Висонта (Матра)", name_en: "Visonta (Mátra)", country: "Унгария",
    lat: 47.75, lon: 20.07, cat: "lignite", status: "declining", imp: 2,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Рудник за кафяви въглища край Висонта, снабдявал ТЕЦ „Матра“. Предвидено е прекратяване на добива." },

  { id: "velenje", name: "Велене", name_en: "Velenje", country: "Словения",
    lat: 46.37, lon: 15.07, cat: "lignite", status: "declining", imp: 2,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Рудник за кафяви въглища в Словения, снабдяващ ТЕЦ „Шоштань“. Предвидено е окончателното му затваряне." },

  { id: "profen", name: "Профен", name_en: "Profen", country: "Германия",
    lat: 51.14, lon: 12.19, cat: "lignite", status: "active", imp: 2,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Открит рудник за кафяви въглища в Централногерманския район (Саксония-Анхалт). Закриването е предвидено в следващите години, последвано от рекултивация." },

  { id: "bobov_dol", name: "Бобов дол", name_en: "Bobov Dol", country: "България",
    lat: 42.28, lon: 23.03, cat: "lignite", status: "active", imp: 2,
    commodity: "Кафяви въглища (лигнит)",
    desc: "Рудник за кафяви въглища край Бобов дол, снабдяващ едноименната термична централа." },

  { id: "erzberg", name: "Ерцберг", name_en: "Erzberg", country: "Австрия",
    lat: 47.53, lon: 14.89, cat: "iron", status: "active", imp: 2,
    commodity: "Желязна руда (сидерит)",
    desc: "Открит рудник за сидерит (желязна руда) край Айзенерц (Щирия). Исторически е основният рудник за желязо в Австрия." },

  { id: "majdanpek", name: "Майданпек", name_en: "Majdanpek", country: "Сърбия",
    lat: 44.41, lon: 21.93, cat: "copper", status: "active", imp: 2,
    commodity: "Мед (и злато)",
    desc: "Медно находище в Източна Сърбия, в същия рудодобивен район като Бор." },

  { id: "buchim", name: "Бучим", name_en: "Bučim", country: "Северна Македония",
    lat: 41.67, lon: 22.35, cat: "copper", status: "active", imp: 2,
    commodity: "Мед",
    desc: "Медно находище в източната част на Северна Македония, край Радовиш." },

  { id: "pechenga", name: "Печенга (никел)", name_en: "Pechenga (nickel)", country: "Русия",
    lat: 69.41, lon: 30.79, sym: "Ni", cat: "critical", status: "active", imp: 2,
    commodity: "Никел и мед",
    desc: "Никел-медно находище в Мурманска област, край Запольярни. Един от основните източници на никел в Европа." },

  { id: "lovozero", name: "Ловозеро (редкоземни)", name_en: "Lovozero (rare earths)", country: "Русия",
    lat: 67.90, lon: 34.90, sym: "REE", cat: "critical", status: "active", imp: 2,
    commodity: "Редкоземни елементи, титан, ниобий",
    desc: "Комплекс за редкоземни елементи, титан и ниобий на Колския полуостров." },

  { id: "bulqize", name: "Булкиза", name_en: "Bulqizë", country: "Албания",
    lat: 41.48, lon: 20.20, sym: "Cr", cat: "critical", status: "active", imp: 2,
    commodity: "Хром (хромит)",
    desc: "Хромитен рудник в Албания. Един от основните хромитни рудници в Европа." },

  { id: "soligorsk", name: "Солигорск (калиеви соли)", name_en: "Salihorsk (potash)", country: "Беларус",
    lat: 52.78, lon: 27.54, sym: "K", cat: "industrial", status: "active", imp: 3,
    commodity: "Калиеви соли (калиеви торове)",
    desc: "Калиевият басейн край Солигорск (Беларус), разработван от „Беларускали“. Калиевите торове са основен износен продукт на страната." },

  { id: "suria", name: "Сурия (калиеви соли)", name_en: "Súria (potash)", country: "Испания",
    lat: 41.83, lon: 1.76, sym: "K", cat: "industrial", status: "active", imp: 2,
    commodity: "Калиеви соли",
    desc: "Калиеви и солни рудници край Сурия (Каталуния), разработвани от Iberpotash." },

  { id: "narva", name: "Нарва (нефтени шисти)", name_en: "Narva (oil shale)", country: "Естония",
    lat: 59.27, lon: 27.89, cat: "oil", status: "active", imp: 2,
    commodity: "Нефтени шисти (шистово масло)",
    desc: "Нефтени шисти в Ида-Вирумаа (североизточна Естония). Естония е сред малкото държави, които добиват нефтени шисти в голям мащаб." }
];
