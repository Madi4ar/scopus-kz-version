const SUPABASE_URL = "https://umhkzeqlscfpkdrndrhl.supabase.co";
const SUPABASE_KEY = "sb_publishable_WmU4DLFiqpWGyc_0VscZjQ_J_rb73nT";
// Вход и личный кабинет скрыты, пока не настроен бэкенд авторизации.
const ACCOUNTS_ENABLED = false;
const KOKSNVO_LISTS = [1, 2, 3];

let currentLang = (() => {
  try {
    const saved = localStorage.getItem('dereksci-language');
    return ['kk', 'ru', 'en'].includes(saved) ? saved : 'kk';
  }
  catch (e) { return 'kk'; }
})();
const localeCode = () => ({ kk: 'kk-KZ', ru: 'ru-RU', en: 'en-US' }[currentLang] || 'kk-KZ');

const KK_TEXT = {
  "Выбор языка": "Тілді таңдау",
  "Научные публикации": "Ғылыми жарияланымдар",
  "О платформе": "Платформа туралы",
  "О нас": "Біз туралы",
  "Помощь": "Көмек",
  "Поиск": "Іздеу",
  "Источники": "Дереккөздер",
  "Подсказки по поиску": "Іздеу бойынша кеңестер",
  "Каталог журналов": "Журналдар каталогы",
  "Начните исследование": "Зерттеуді бастаңыз",
  "Каждое открытие начинается с поиска": "Әрбір жаңалық ізденістен басталады",
  "Находите публикации, авторов и научные журналы Казахстана в одном проверяемом каталоге.": "Қазақстанның жарияланымдарын, авторларын және ғылыми журналдарын бір тексерілген каталогтан табыңыз.",
  "Статьи": "Мақалалар",
  "Авторы": "Авторлар",
  "Учебно-игровые ресурсы": "Оқу-ойын ресурстары",
  "Поиск статей": "Мақалаларды іздеу",
  "Поиск авторов": "Авторларды іздеу",
  "Название, аннотация, ключевые слова": "Атауы, аңдатпасы, түйінді сөздер",
  "Имя автора или ORCID iD": "Автордың аты немесе ORCID iD",
  "Введите тему, название статьи или ключевые слова": "Тақырыпты, мақала атауын немесе түйінді сөздерді енгізіңіз",
  "Введите имя автора или ORCID iD": "Автордың атын немесе ORCID iD енгізіңіз",
  "Искать": "Іздеу",
  "Можно искать по ORCID iD": "ORCID iD бойынша іздеуге болады",
  "Выбрать журнал": "Журналды таңдау",
  "Загрузка каталога…": "Каталог жүктелуде…",
  "Точный поиск публикаций": "Жарияланымдарды дәл іздеу",
  "Ищите по названиям, аннотациям, авторам и ключевым словам с фильтрацией по годам и направлениям.": "Атауы, аңдатпасы, авторлары мен түйінді сөздері бойынша іздеп, жылдар мен бағыттар бойынша сүзгіден өткізіңіз.",
  "Перейти к поиску": "Іздеуге өту",
  "Профили исследователей": "Зерттеушілер профильдері",
  "Смотрите публикации, цитирование, соавторов и связывайте профиль автора с его ORCID iD.": "Жарияланымдарды, дәйексөздерді, бірлескен авторларды қарап, автор профилін ORCID iD-мен байланыстырыңыз.",
  "Найти автора": "Авторды табу",
  "Проверенные источники": "Тексерілген дереккөздер",
  "Изучайте карточки казахстанских журналов, ISSN, издателей, тематику и статус обновления данных.": "Қазақстандық журналдардың карточкаларын, ISSN, баспаларын, тақырыптарын және деректердің жаңару күйін қараңыз.",
  "Открыть каталог": "Каталогты ашу",
  "Аналитика исследований": "Зерттеу аналитикасы",
  "Наукометрические показатели": "Ғылыми-метрикалық көрсеткіштер",
  "Основные данные для оценки публикационной активности и видимости исследователей в индексах цитирования.": "Жарияланым белсенділігін және зерттеушілердің дәйексөз индекстеріндегі көрінуін бағалауға арналған негізгі деректер.",
  "проиндексированных научных статей": "индекстелген ғылыми мақалалар",
  "научных журналов в каталоге": "каталогтағы ғылыми журналдар",
  "источники данных об индексах цитирования": "дәйексөз индекстерінің дереккөздері",
  "Цитирование": "Дәйексөз",
  "авторская метрика на основе найденных цитирований": "табылған дәйексөздерге негізделген авторлық метрика",
  "Образовательная экосистема": "Білім беру экожүйесі",
  "Каталоги для педагогов": "Педагогтерге арналған каталогтар",
  "Отдельные направления DerekSci для профессионального развития и интерактивного обучения.": "Кәсіби даму мен интерактивті оқытуға арналған DerekSci бағыттары.",
  "Каталог курсов повышения квалификации педагогов: программы, направления подготовки и провайдеры обучения.": "Педагогтердің біліктілігін арттыру курстарының каталогы: бағдарламалар, дайындық бағыттары және оқу провайдерлері.",
  "Открыть каталог курсов": "Курстар каталогын ашу",
  "Учебные игры Beyim Ustaz с системой результатов и общим рейтингом для авторизованных пользователей.": "Нәтижелер жүйесі және тіркелген пайдаланушыларға арналған жалпы рейтингі бар Beyim Ustaz оқу ойындары.",
  "Игра с очками и еженедельным рейтингом участников.": "Ұпайлар мен қатысушылардың апталық рейтингі бар ойын.",
  "Учебная словесная игра с сохранением результата после входа.": "Жүйеге кіргеннен кейін нәтижені сақтайтын сөздік оқу ойыны.",
  "Что такое DerekSci?": "DerekSci деген не?",
  "DerekSci — поисковая платформа по научным публикациям Казахстана. Она объединяет статьи, сведения об авторах и проверяемые данные журналов в одном открытом каталоге.": "DerekSci — Қазақстанның ғылыми жарияланымдарын іздеу платформасы. Ол мақалаларды, авторлар туралы мәліметтерді және журналдардың тексерілген деректерін бір ашық каталогқа біріктіреді.",
  "Разделы": "Бөлімдер",
  "Поиск публикаций": "Жарияланымдарды іздеу",
  "Техническая поддержка": "Техникалық қолдау",
  "Если поиск работает некорректно или вы нашли ошибку в данных, напишите нам.": "Іздеу дұрыс жұмыс істемесе немесе деректерден қате тапсаңыз, бізге жазыңыз.",
  "Помогите сделать DerekSci лучше": "DerekSci-ді жақсартуға көмектесіңіз",
  "Пройдите короткий опрос и поделитесь своим мнением о платформе. Ваши ответы помогут нам улучшить поиск и сделать сервис удобнее.": "Қысқа сауалнамадан өтіп, платформа туралы пікіріңізбен бөлісіңіз. Жауаптарыңыз іздеуді жақсартып, сервисті ыңғайлы етуге көмектеседі.",
  "Пройти опрос": "Сауалнамадан өту",
  "Напомнить позже": "Кейінірек еске салу",
  "Научные данные Казахстана": "Қазақстанның ғылыми деректері",
  "Данные обновляются из открытых источников журналов": "Деректер журналдардың ашық дереккөздерінен жаңартылады",
  "Фильтры": "Сүзгілер",
  "Сбросить все": "Барлығын тазарту",
  "Перечень КОКСНВО": "ҒЖБССҚК тізімі",
  "Направление": "Бағыт",
  "Издательство": "Баспа",
  "Издание": "Басылым",
  "Год публикации": "Жарияланған жылы",
  "Любое время": "Кез келген уақыт",
  "Указать период…": "Кезеңді көрсету…",
  "Применить": "Қолдану",
  "Сбросить все фильтры": "Барлық сүзгіні тазарту",
  "Карточка реестра: издатель, ISSN, отрасль, тип источника, платформа и статус харвестинга по каждому журналу.": "Тізілім карточкасы: әр журнал бойынша баспа, ISSN, сала, дереккөз түрі, платформа және деректерді жинау күйі.",
  "посещений сайта": "сайтқа кіру",
  "Сбросить": "Тазарту",
  "Готово": "Дайын",
  "Под выбранные фильтры ничего нет": "Таңдалған сүзгілерге сәйкес ештеңе жоқ",
  "Все журналы": "Барлық журналдар",
  "Все направления": "Барлық бағыттар",
  "Все издательства": "Барлық баспалар",
  "Все издания": "Барлық басылымдар",
  "Загрузка журналов…": "Журналдар жүктелуде…",
  "Найти журнал…": "Журналды табу…",
  "Найти направление…": "Бағытты табу…",
  "Найти издательство…": "Баспаны табу…",
  "Найти издание…": "Басылымды табу…",
  "Загрузка…": "Жүктелуде…",
  "Назад": "Артқа", "Вперёд": "Алға", "Страницы": "Беттер", "Статей нет": "Мақала жоқ",
  "Показаны первые 200 результатов. Уточните запрос или фильтры, чтобы найти остальное.": "Алғашқы 200 нәтиже көрсетілді. Қалғанын табу үшін сұрауды не сүзгілерді нақтылаңыз.",
  "Загрузка профиля…": "Профиль жүктелуде…",
  "Загрузка профиля из ORCID…": "ORCID профилі жүктелуде…",
  "Загрузка профилей…": "Профильдер жүктелуде…",
  "Ничего не найдено. Попробуйте другой запрос или ослабьте фильтры.": "Ештеңе табылмады. Басқа сұрау енгізіңіз немесе сүзгілерді жеңілдетіңіз.",
  "Введите запрос для поиска выше": "Жоғарыдағы іздеу өрісіне сұрау енгізіңіз",
  "Название статьи, автор, ключевые слова или ORCID iD. Или выберите журнал, направление либо год слева.": "Мақала атауын, авторды, түйінді сөздерді немесе ORCID iD енгізіңіз. Немесе сол жақтан журналды, бағытты не жылды таңдаңыз.",
  "Ослабьте фильтры: снимите направление, издательство или список.": "Сүзгілерді жеңілдетіңіз: бағытты, баспаны немесе тізімді алып тастаңыз.",
  "Показать аннотацию целиком ▾": "Аңдатпаны толық көрсету ▾",
  "Свернуть аннотацию ▴": "Аңдатпаны жинау ▴",
  "Цитировать": "Дәйексөз келтіру",
  "Скрыть цитирование": "Дәйексөзді жасыру",
  "Копировать": "Көшіру",
  "Скопировано": "Көшірілді",
  "Не удалось": "Орындалмады",
  "Страница статьи": "Мақала беті",
  "Название": "Атауы",
  "Цитируется": "Дәйексөздер",
  "Год": "Жыл",
  "Цитирования": "Дәйексөздер",
  "Все": "Барлығы",
  "По данным OpenAlex; учтены статьи с DOI.": "OpenAlex деректері бойынша; DOI бар мақалалар есепке алынды.",
  "Соавторы": "Бірлескен авторлар",
  "Журналы": "Журналдар",
  "Также пишется": "Басқа жазылуы",
  "В статьях": "Мақалаларда",
  "Ищем в ORCID…": "ORCID жүйесінде ізделуде…",
  "Нет написания имени латиницей — искать в ORCID не по чему.": "Аты латынша жазылмаған — ORCID жүйесінде іздеу мүмкін емес.",
  "В ORCID никого не нашлось.": "ORCID жүйесінен ешкім табылмады.",
  "ORCID сейчас не отвечает. Обновите страницу позже, чтобы увидеть кандидатов.": "ORCID қазір жауап бермейді. Үміткерлерді көру үшін бетті кейін жаңартыңыз.",
  "ISSN печ.": "Баспа ISSN",
  "ISSN онлайн": "Онлайн ISSN",
  "Тип источника": "Дереккөз түрі",
  "Платформа": "Платформа",
  "Язык": "Тіл",
  "Открытый доступ": "Ашық қолжетімділік",
  "Статей собрано": "Жиналған мақалалар",
  "Обновлено": "Жаңартылды",
  "Да": "Иә",
  "Нет": "Жоқ",
  "не в перечне": "тізімде жоқ",
  "нет OAI-PMH": "OAI-PMH жоқ",
  "Отрасль не указана": "Сала көрсетілмеген",
  "Издатель не указан": "Баспа көрсетілмеген",
  "Показать статьи этого журнала": "Осы журналдың мақалаларын көрсету",
  "Нет журналов этого направления.": "Бұл бағытта журналдар жоқ.",
  "Не удалось загрузить каталог": "Каталогты жүктеу мүмкін болмады",
  "Физика": "Физика",
  "Математика": "Математика",
  "Химия": "Химия",
  "Компьютерные науки и ИКТ": "Компьютерлік ғылымдар және АКТ",
  "Биология": "Биология",
  "Медицина и здоровье": "Медицина және денсаулық",
  "Ветеринария": "Ветеринария",
  "Сельское хозяйство": "Ауыл шаруашылығы",
  "Науки о Земле и экология": "Жер туралы ғылымдар және экология",
  "Технические науки": "Техникалық ғылымдар",
  "Экономика и бизнес": "Экономика және бизнес",
  "Педагогика и образование": "Педагогика және білім беру",
  "Психология": "Психология",
  "Социология": "Әлеуметтану",
  "Филология и лингвистика": "Филология және лингвистика",
  "История и археология": "Тарих және археология",
  "Философия и религиоведение": "Философия және дінтану",
  "Право": "Құқық",
  "Политология и международные отношения": "Саясаттану және халықаралық қатынастар",
  "Военное дело и безопасность": "Әскери іс және қауіпсіздік",
  "Журналистика и медиа": "Журналистика және медиа",
  "Искусство и культура": "Өнер және мәдениет",
  "Гуманитарные науки": "Гуманитарлық ғылымдар",
  "Другое": "Басқа"
};

const EN_TEXT = {
  "Выбор языка": "Language selection",
  "Научные публикации": "Research publications",
  "О платформе": "About the platform",
  "О нас": "About us",
  "Помощь": "Help",
  "Поиск": "Search",
  "Источники": "Sources",
  "Подсказки по поиску": "Search tips",
  "Каталог журналов": "Journal catalogue",
  "Начните исследование": "Start your research",
  "Каждое открытие начинается с поиска": "Every discovery starts with a search",
  "Находите публикации, авторов и научные журналы Казахстана в одном проверяемом каталоге.": "Find publications, authors, and academic journals from Kazakhstan in one verified catalogue.",
  "Статьи": "Articles", "Авторы": "Authors", "Журналы": "Journals",
  "Учебно-игровые ресурсы": "Learning games",
  "Поиск статей": "Search articles", "Поиск авторов": "Search authors",
  "Название, аннотация, ключевые слова": "Title, abstract, keywords",
  "Имя автора или ORCID iD": "Author name or ORCID iD",
  "Введите тему, название статьи или ключевые слова": "Enter a topic, article title, or keywords",
  "Введите имя автора или ORCID iD": "Enter an author name or ORCID iD",
  "Статьи, авторы, ключевые слова…": "Articles, authors, keywords…",
  "Искать": "Search", "Можно искать по ORCID iD": "You can also search by ORCID iD",
  "Выбрать журнал": "Choose a journal", "Загрузка каталога…": "Loading catalogue…",
  "Точный поиск публикаций": "Precise publication search",
  "Ищите по названиям, аннотациям, авторам и ключевым словам с фильтрацией по годам и направлениям.": "Search titles, abstracts, authors, and keywords, with filters by year and field.",
  "Перейти к поиску": "Go to search", "Профили исследователей": "Researcher profiles",
  "Смотрите публикации, цитирование, соавторов и связывайте профиль автора с его ORCID iD.": "Explore publications, citations, and co-authors, and link an author profile to its ORCID iD.",
  "Найти автора": "Find an author", "Проверенные источники": "Verified sources",
  "Изучайте карточки казахстанских журналов, ISSN, издателей, тематику и статус обновления данных.": "Explore Kazakhstan journal profiles, ISSNs, publishers, subject areas, and data update status.",
  "Открыть каталог": "Open catalogue", "Аналитика исследований": "Research analytics",
  "Наукометрические показатели": "Research metrics",
  "Основные данные для оценки публикационной активности и видимости исследователей в индексах цитирования.": "Core indicators for assessing publication activity and researcher visibility in citation indexes.",
  "проиндексированных научных статей": "indexed research articles",
  "научных журналов в каталоге": "academic journals in the catalogue",
  "источники данных об индексах цитирования": "citation index data sources",
  "Цитирование": "Citations", "авторская метрика на основе найденных цитирований": "author metric based on detected citations",
  "Образовательная экосистема": "Education ecosystem", "Каталоги для педагогов": "Catalogues for educators",
  "Отдельные направления DerekSci для профессионального развития и интерактивного обучения.": "Dedicated DerekSci resources for professional development and interactive learning.",
  "Каталог курсов повышения квалификации педагогов: программы, направления подготовки и провайдеры обучения.": "A professional development course catalogue for educators: programmes, study areas, and training providers.",
  "Открыть каталог курсов": "Open course catalogue",
  "Учебные игры Beyim Ustaz с системой результатов и общим рейтингом для авторизованных пользователей.": "Beyim Ustaz learning games with scores and a shared leaderboard for signed-in users.",
  "Игра с очками и еженедельным рейтингом участников.": "A game with points and a weekly participant leaderboard.",
  "Учебная словесная игра с сохранением результата после входа.": "A learning word game that saves your result after sign-in.",
  "Что такое DerekSci?": "What is DerekSci?",
  "DerekSci — поисковая платформа по научным публикациям Казахстана. Она объединяет статьи, сведения об авторах и проверяемые данные журналов в одном открытом каталоге.": "DerekSci is a discovery platform for research publications from Kazakhstan. It brings together articles, author information, and verified journal data in one open catalogue.",
  "Разделы": "Sections", "Поиск публикаций": "Search publications", "Техническая поддержка": "Technical support",
  "Если поиск работает некорректно или вы нашли ошибку в данных, напишите нам.": "If search is not working correctly or you find a data error, contact us.",
  "Помогите сделать DerekSci лучше": "Help us improve DerekSci",
  "Пройдите короткий опрос и поделитесь своим мнением о платформе. Ваши ответы помогут нам улучшить поиск и сделать сервис удобнее.": "Take a short survey and share your thoughts about the platform. Your answers will help us improve search and usability.",
  "Пройти опрос": "Take the survey", "Напомнить позже": "Remind me later",
  "Научные данные Казахстана": "Research data from Kazakhstan",
  "Данные обновляются из открытых источников журналов": "Data is updated from open journal sources",
  "Фильтры": "Filters", "Сбросить все": "Clear all", "Перечень КОКСНВО": "CQAFSHE journal list",
  "Направление": "Field", "Издательство": "Publisher", "Издание": "Publication", "Год публикации": "Publication year",
  "Любое время": "Any time", "Указать период…": "Set date range…", "Применить": "Apply",
  "Сбросить все фильтры": "Clear all filters",
  "Карточка реестра: издатель, ISSN, отрасль, тип источника, платформа и статус харвестинга по каждому журналу.": "Registry profile: publisher, ISSN, subject area, source type, platform, and harvesting status for each journal.",
  "посещений сайта": "site visits", "Сбросить": "Clear", "Готово": "Done",
  "Под выбранные фильтры ничего нет": "No results match the selected filters",
  "Все журналы": "All journals", "Все направления": "All fields", "Все издательства": "All publishers", "Все издания": "All publications",
  "Загрузка журналов…": "Loading journals…", "Найти журнал…": "Find a journal…", "Найти направление…": "Find a field…",
  "Найти издательство…": "Find a publisher…", "Найти издание…": "Find a publication…", "Загрузка…": "Loading…",
  "Назад": "Previous", "Вперёд": "Next", "Страницы": "Pages", "Статей нет": "No articles",
  "Показаны первые 200 результатов. Уточните запрос или фильтры, чтобы найти остальное.": "Showing the first 200 results. Refine the query or filters to find the rest.",
  "Загрузка профиля…": "Loading profile…", "Загрузка профиля из ORCID…": "Loading profile from ORCID…", "Загрузка профилей…": "Loading profiles…",
  "Ничего не найдено. Попробуйте другой запрос или ослабьте фильтры.": "Nothing found. Try a different query or broaden the filters.",
  "Введите запрос для поиска выше": "Enter a search query above",
  "Название статьи, автор, ключевые слова или ORCID iD. Или выберите журнал, направление либо год слева.": "Enter an article title, author, keywords, or ORCID iD. You can also choose a journal, field, or year on the left.",
  "Ослабьте фильтры: снимите направление, издательство или список.": "Broaden the filters by removing a field, publisher, or list.",
  "Показать аннотацию целиком ▾": "Show full abstract ▾", "Свернуть аннотацию ▴": "Collapse abstract ▴",
  "Цитировать": "Cite", "Скрыть цитирование": "Hide citation", "Копировать": "Copy", "Скопировано": "Copied", "Не удалось": "Failed",
  "Страница статьи": "Article page", "Название": "Title", "Цитируется": "Cited by", "Год": "Year", "Цитирования": "Citations", "Все": "All",
  "По данным OpenAlex; учтены статьи с DOI.": "Based on OpenAlex data; articles with a DOI are included.",
  "Соавторы": "Co-authors", "Также пишется": "Also published as", "В статьях": "In articles", "Ищем в ORCID…": "Searching ORCID…",
  "Нет написания имени латиницей — искать в ORCID не по чему.": "No Latin-script name is available for an ORCID search.",
  "В ORCID никого не нашлось.": "No matches found in ORCID.",
  "ORCID сейчас не отвечает. Обновите страницу позже, чтобы увидеть кандидатов.": "ORCID is not responding. Refresh the page later to see candidates.",
  "ISSN печ.": "Print ISSN", "ISSN онлайн": "Online ISSN", "Тип источника": "Source type", "Платформа": "Platform", "Язык": "Language",
  "Открытый доступ": "Open access", "Статей собрано": "Articles collected", "Обновлено": "Updated", "Да": "Yes", "Нет": "No",
  "не в перечне": "not listed", "нет OAI-PMH": "no OAI-PMH", "Отрасль не указана": "Subject area not specified",
  "Издатель не указан": "Publisher not specified", "Показать статьи этого журнала": "Show articles from this journal",
  "Нет журналов этого направления.": "There are no journals in this field.", "Не удалось загрузить каталог": "Could not load the catalogue",
  "Физика": "Physics", "Математика": "Mathematics", "Химия": "Chemistry", "Компьютерные науки и ИКТ": "Computer science and ICT",
  "Биология": "Biology", "Медицина и здоровье": "Medicine and health", "Ветеринария": "Veterinary science", "Сельское хозяйство": "Agriculture",
  "Науки о Земле и экология": "Earth and environmental sciences", "Технические науки": "Engineering and technology",
  "Экономика и бизнес": "Economics and business", "Педагогика и образование": "Education", "Психология": "Psychology", "Социология": "Sociology",
  "Филология и лингвистика": "Philology and linguistics", "История и археология": "History and archaeology",
  "Философия и религиоведение": "Philosophy and religious studies", "Право": "Law",
  "Политология и международные отношения": "Political science and international relations", "Военное дело и безопасность": "Military studies and security",
  "Журналистика и медиа": "Journalism and media", "Искусство и культура": "Arts and culture", "Гуманитарные науки": "Humanities", "Другое": "Other"
};

function translateKkText(raw) {
  if (!raw || !raw.trim()) return raw;
  const core = raw.trim();
  let value = KK_TEXT[core];
  if (!value) {
    const rules = [
      [/^С (\d{4})$/, '$1 жылдан бастап'],
      [/^Выбрано: (\d+)$/, 'Таңдалды: $1'],
      [/^Все журналы \((\d+)\)$/, 'Барлық журналдар ($1)'],
      [/^Все издания \((\d+)\)$/, 'Барлық басылымдар ($1)'],
      [/^Показано (\d+) из (\d+)$/, '$1 / $2 көрсетілді'],
      [/^Найдено (\d+) по запросу «(.+)»$/, '«$2» сұрауы бойынша $1 нәтиже табылды'],
      [/^Последние (\d+) (?:статья|статьи|статей)$/, 'Соңғы $1 мақала'],
      [/^Статьи (\d+)–(\d+)$/, '$1–$2 мақалалар'],
      [/^(\d[\d\s,.]*) (?:статья|статьи|статей)$/, '$1 мақала'],
      [/^(\d[\d\s,.]*) (?:журнал|журнала|журналов)$/, '$1 журнал'],
      [/^(\d[\d\s,.]*) (?:публикация|публикации|публикаций)$/, '$1 жарияланым'],
      [/^(\d[\d\s,.]*) (?:цитирование|цитирования|цитирований)$/, '$1 дәйексөз'],
      [/^(\d[\d\s,.]*) (?:направление|направления|направлений)$/, '$1 бағыт'],
      [/^(\d[\d\s,.]*) (?:издательство|издательства|издательств)$/, '$1 баспа'],
      [/^Цитируется: (\d+)$/, 'Дәйексөздер: $1'],
      [/^Scopus: (\d+) из (\d+)$/, 'Scopus: $1 / $2'],
      [/^Профили авторов по запросу «(.+)»$/, '«$1» сұрауы бойынша автор профильдері'],
      [/^Автор «(.+)» не найден\.$/, '«$1» авторы табылмады.'],
      [/^ORCID iD (.+) не найден\. Проверьте номер\.$/, 'ORCID iD $1 табылмады. Нөмірді тексеріңіз.'],
      [/^Список (\d+)$/, '$1-тізім'],
      [/^за (\d{4}) г\.$/, '$1 жыл'],
      [/^с (\d{4}) г\.$/, '$1 жылдан бастап'],
      [/^до (\d{4}) г\.$/, '$1 жылға дейін'],
      [/^Запись (\d+)$/, '$1-жазба'],
      [/^Найдено: (\d+)$/, 'Табылды: $1'],
      [/^Сохранено: (\d+)$/, 'Сақталды: $1'],
      [/^Организация: (.+)$/, 'Ұйым: $1'],
      [/^В ORCID: (.+)$/, 'ORCID жүйесінде: $1'],
      [/^Условия использования приняты (.+)$/, 'Пайдалану шарттары қабылданды: $1'],
      [/^Мы отправили письмо на (.+)\. Перейдите по ссылке в письме, чтобы подтвердить учётную запись\.$/, '$1 мекенжайына хат жібердік. Есептік жазбаны растау үшін хаттағы сілтемеге өтіңіз.'],
      [/^Заполните поле «(.+)»\.$/, (_, l) => `«${KK_TEXT[l] || l}» өрісін толтырыңыз.`],
      [/^«(.+)»: укажите год от 1900 до 2100\.$/, (_, l) => `«${KK_TEXT[l] || l}»: 1900 бен 2100 аралығындағы жылды көрсетіңіз.`],
      [/^«(.+)»: адрес должен начинаться с https:\/\/$/, (_, l) => `«${KK_TEXT[l] || l}»: мекенжай https:// деп басталуы керек.`],
      [/^«DOI»: ожидается вид 10\.xxxx\/…$/, '«DOI»: 10.xxxx/… түрінде болуы керек.']
    ];
    for (const [pattern, replacement] of rules) {
      if (pattern.test(core)) { value = core.replace(pattern, replacement); break; }
    }
  }
  if (!value || value === core) return raw;
  return raw.replace(core, value);
}

function translateEnText(raw) {
  if (!raw || !raw.trim()) return raw;
  const core = raw.trim();
  let value = EN_TEXT[core];
  if (!value) {
    const rules = [
      [/^С (\d{4})$/, 'Since $1'],
      [/^Выбрано: (\d+)$/, '$1 selected'],
      [/^Все журналы \((\d+)\)$/, 'All journals ($1)'],
      [/^Все издания \((\d+)\)$/, 'All publications ($1)'],
      [/^Показано (\d+) из (\d+)$/, 'Showing $1 of $2'],
      [/^Найдено (\d+) по запросу «(.+)»$/, '$1 results for “$2”'],
      [/^Последние (\d+) (?:статья|статьи|статей)$/, 'Latest $1 articles'],
      [/^Статьи (\d+)–(\d+)$/, 'Articles $1–$2'],
      [/^(\d[\d\s,.]*) (?:статья|статьи|статей)$/, '$1 articles'],
      [/^(\d[\d\s,.]*) (?:журнал|журнала|журналов)$/, '$1 journals'],
      [/^(\d[\d\s,.]*) (?:публикация|публикации|публикаций)$/, '$1 publications'],
      [/^(\d[\d\s,.]*) (?:цитирование|цитирования|цитирований)$/, '$1 citations'],
      [/^(\d[\d\s,.]*) (?:направление|направления|направлений)$/, '$1 fields'],
      [/^(\d[\d\s,.]*) (?:издательство|издательства|издательств)$/, '$1 publishers'],
      [/^Цитируется: (\d+)$/, 'Cited by: $1'],
      [/^Scopus: (\d+) из (\d+)$/, 'Scopus: $1 of $2'],
      [/^Профили авторов по запросу «(.+)»$/, 'Author profiles for “$1”'],
      [/^Автор «(.+)» не найден\.$/, 'Author “$1” was not found.'],
      [/^ORCID iD (.+) не найден\. Проверьте номер\.$/, 'ORCID iD $1 was not found. Check the number.'],
      [/^Список (\d+)$/, 'List $1'],
      [/^за (\d{4}) г\.$/, 'in $1'], [/^с (\d{4}) г\.$/, 'since $1'], [/^до (\d{4}) г\.$/, 'through $1'],
      [/^Запись (\d+)$/, 'Entry $1'], [/^Найдено: (\d+)$/, 'Found: $1'], [/^Сохранено: (\d+)$/, 'Saved: $1'],
      [/^Организация: (.+)$/, 'Organisation: $1'], [/^В ORCID: (.+)$/, 'In ORCID: $1'],
      [/^Условия использования приняты (.+)$/, 'Terms accepted on $1'],
      [/^Мы отправили письмо на (.+)\. Перейдите по ссылке в письме, чтобы подтвердить учётную запись\.$/, 'We sent an email to $1. Follow the link in the message to confirm your account.'],
      [/^Заполните поле «(.+)»\.$/, (_, l) => `Complete the “${EN_TEXT[l] || l}” field.`],
      [/^«(.+)»: укажите год от 1900 до 2100\.$/, (_, l) => `“${EN_TEXT[l] || l}”: enter a year from 1900 to 2100.`],
      [/^«(.+)»: адрес должен начинаться с https:\/\/$/, (_, l) => `“${EN_TEXT[l] || l}”: the address must start with https://.`],
      [/^«DOI»: ожидается вид 10\.xxxx\/…$/, '“DOI”: expected format is 10.xxxx/….']
    ];
    for (const [pattern, replacement] of rules) {
      if (pattern.test(core)) { value = core.replace(pattern, replacement); break; }
    }
  }
  if (!value || value === core) return raw;
  return raw.replace(core, value);
}

function translateText(raw) {
  if (currentLang === 'kk') return translateKkText(raw);
  if (currentLang === 'en') return translateEnText(raw);
  return raw;
}

const I18N_ATTRIBUTES = ['placeholder', 'title', 'aria-label'];

function applyTranslation(root) {
  if (currentLang === 'ru' || !root) return;
  const translateNode = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const parent = node.parentElement;
      if (!parent || /^(SCRIPT|STYLE|CODE|PRE)$/.test(parent.tagName)) return;
      const translated = translateText(node.nodeValue);
      if (translated !== node.nodeValue) node.nodeValue = translated;
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE && node.nodeType !== Node.DOCUMENT_NODE) return;
    const elements = node.nodeType === Node.ELEMENT_NODE ? [node, ...node.querySelectorAll('*')] : [...node.querySelectorAll('*')];
    elements.forEach((el) => I18N_ATTRIBUTES.forEach((attr) => {
      if (!el.hasAttribute(attr)) return;
      const before = el.getAttribute(attr);
      const after = translateText(before);
      if (after !== before) el.setAttribute(attr, after);
    }));
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    let textNode;
    while ((textNode = walker.nextNode())) translateNode(textNode);
  };
  translateNode(root);
}

function initLanguage() {
  document.documentElement.lang = currentLang;
  document.querySelectorAll('[data-lang]').forEach((button) => {
    const active = button.dataset.lang === currentLang;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
    button.addEventListener('click', () => {
      const next = button.dataset.lang;
      if (next === currentLang) return;
      try { localStorage.setItem('dereksci-language', next); } catch (e) { /* без сохранения */ }
      location.reload();
    });
  });
  if (currentLang === 'ru') return;
  applyTranslation(document);
  new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === 'childList') mutation.addedNodes.forEach(applyTranslation);
      else if (mutation.type === 'characterData') applyTranslation(mutation.target);
      else if (mutation.type === 'attributes') applyTranslation(mutation.target);
    });
  }).observe(document.documentElement, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: I18N_ATTRIBUTES,
  });
}

const $ = (id) => document.getElementById(id);
const homeView = $('homeView'), appView = $('appView');
const qHome = $('qHome'), qInput = $('q');
const statusEl = $('status'), resultsEl = $('results');
const eyebrowEl = $('eyebrow');
const tabSearch = $('tabSearch'), tabJournals = $('tabJournals');
const searchView = $('searchView'), journalsView = $('journalsView');
const journalProfilesEl = $('journalProfiles');
const yearGroup = $('yearGroup'), customRange = $('customRange');

// Состояние поиска — синхронизируется с URL (?q=&list=&journal=id1,id2&from=&to=&by=)
// byAuthor — фильтр выдачи по автору; author/orcid — открытый профиль автора.
const state = { q: '', list: null, fields: [], publishers: [], journals: [], from: null, to: null, byAuthor: null, page: 1, author: null, orcid: null, accountTab: null };
let journalsReady = Promise.resolve();
let journalProfilesData = [];
let journalTabFields = [];
let journals = [];
let profilesLoaded = false;

async function sb(path, opts = {}) {
  const res = await fetch(SUPABASE_URL + path, {
    ...opts,
    headers: {
      apikey: SUPABASE_KEY,
      'Content-Type': 'application/json',
      ...(opts.headers || {}),
    },
  });
  if (!res.ok) {
    const err = new Error('Supabase request failed: ' + res.status);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

async function sbCount(path) {
  const res = await fetch(SUPABASE_URL + path, {
    // count=exact по articles (~800 МБ) не укладывается в statement_timeout anon (3s) → 500;
    // estimated берёт оценку планировщика, расхождение — десятки статей из десятков тысяч.
    headers: { apikey: SUPABASE_KEY, Prefer: 'count=estimated', Range: '0-0' },
  });
  const range = res.headers.get('content-range') || '';
  const total = range.split('/')[1];
  return total ? parseInt(total, 10) : null;
}

async function loadVisitCounter() {
  let shouldIncrement = true;
  try {
    shouldIncrement = sessionStorage.getItem('dereksci-visit-counted') !== '1';
  } catch (e) { /* sessionStorage может быть отключён настройками приватности */ }

  try {
    const total = await sb('/rest/v1/rpc/record_site_visit', {
      method: 'POST',
      body: JSON.stringify({ p_increment: shouldIncrement }),
    });
    const count = Number(total);
    if (!Number.isFinite(count)) return;
    $('visitCount').textContent = count.toLocaleString(localeCode());
    $('visitorCounter').hidden = false;
    if (shouldIncrement) {
      try { sessionStorage.setItem('dereksci-visit-counted', '1'); } catch (e) { /* без сохранения */ }
    }
  } catch (e) {
    // Счётчик необязателен: его ошибка не должна мешать поиску и профилям.
    $('visitorCounter').hidden = true;
  }
}

function setupSurvey() {
  const dialog = $('surveyDialog');
  const trigger = $('surveyTrigger');
  const closeButton = $('surveyClose');
  const laterButton = $('surveyLater');
  const surveyLink = $('surveyLink');

  const closeSurvey = () => {
    if (dialog.open) dialog.close();
  };
  const openSurvey = () => {
    if (!dialog.open && !$('authDialog').open) dialog.showModal();
  };

  trigger.addEventListener('click', openSurvey);
  closeButton.addEventListener('click', closeSurvey);
  laterButton.addEventListener('click', closeSurvey);
  surveyLink.addEventListener('click', closeSurvey);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeSurvey();
  });

  let alreadyShown = false;
  try { alreadyShown = sessionStorage.getItem('dereksci-survey-shown') === '1'; }
  catch (e) { /* sessionStorage может быть отключён */ }
  if (!alreadyShown) {
    window.setTimeout(() => {
      openSurvey();
      if (dialog.open) {
        try { sessionStorage.setItem('dereksci-survey-shown', '1'); } catch (e) { /* без сохранения */ }
      }
    }, 900);
  }
}

// Понятное пользователю сообщение вместо «Supabase request failed: 500».
function friendlyError(e, what = 'данные') {
  const status = e && e.status;
  if (!status && e instanceof TypeError) {
    return { title: 'Нет соединения с сервером', text: 'Проверьте подключение к интернету и обновите страницу.' };
  }
  if (status >= 500 || status === 408 || status === 429) {
    return { title: 'Сервер не успел ответить', text: `Не удалось загрузить ${what} — сервер перегружен или запрос оказался слишком тяжёлым. Обновите страницу или попробуйте ещё раз через минуту. Если повторяется, упростите запрос или ослабьте фильтры.` };
  }
  return { title: 'Что-то пошло не так', text: `Не удалось загрузить ${what}. Обновите страницу; если ошибка повторяется, сообщите нам.` };
}

function errorBox(e, what, retry) {
  const f = friendlyError(e, what);
  const box = document.createElement('div');
  box.className = 'error-box';
  box.setAttribute('role', 'alert');
  box.innerHTML = `
    <strong>${escapeHtml(f.title)}</strong>
    <p>${escapeHtml(f.text)}</p>
    <div class="error-actions">
      ${retry ? '<button type="button" data-act="retry">Повторить</button>' : ''}
      <button type="button" class="${retry ? 'secondary' : ''}" data-act="reload">Обновить страницу</button>
    </div>`;
  box.querySelector('[data-act="reload"]').addEventListener('click', () => location.reload());
  if (retry) box.querySelector('[data-act="retry"]').addEventListener('click', retry);
  return box;
}

function showError(container, e, what, retry) {
  container.innerHTML = '';
  container.append(errorBox(e, what, retry));
}

function escapeHtml(s) {
  return (s || '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function parseAuthors(str) {
  if (!str) return [];
  return str.split(';').map(s => s.trim()).filter(Boolean).map(name => {
    const parts = name.split(',');
    if (parts.length >= 2) return { last: parts[0].trim(), first: parts.slice(1).join(',').trim() };
    return { last: name.trim(), first: '' };
  });
}

function citeYear(dateStr) { return dateStr ? dateStr.slice(0, 4) : 'б.г.'; }

function citeAPA(r) {
  const authors = parseAuthors(r.authors);
  const formatted = authors.map(a => a.first ? `${a.last}, ${a.first}` : a.last);
  let authorStr = '';
  if (formatted.length === 1) authorStr = formatted[0];
  else if (formatted.length > 1) authorStr = formatted.slice(0, -1).join(', ') + ', & ' + formatted[formatted.length - 1];
  const y = citeYear(r.publication_date);
  const vol = r.volume ? `, ${r.volume}` : '';
  const issue = r.issue ? `(${r.issue})` : '';
  const pages = r.pages ? `, ${r.pages}` : '';
  const doi = r.doi ? ` https://doi.org/${r.doi}` : '';
  return `${authorStr}${authorStr ? ' ' : ''}(${y}). ${r.title}. ${r.journal_name || ''}${vol}${issue}${pages}.${doi}`.replace(/\s+/g, ' ').trim();
}

function citeGOST(r) {
  const authors = parseAuthors(r.authors);
  const authorStr = authors.map(a => a.first ? `${a.last} ${a.first}` : a.last).join(', ');
  const y = citeYear(r.publication_date);
  let tail = ` – ${y}.`;
  if (r.volume) tail += ` – Т. ${r.volume}`;
  if (r.issue) tail += `${r.volume ? ',' : ' –'} № ${r.issue}`;
  if (r.volume || r.issue) tail += '.';
  if (r.pages) tail += ` – С. ${r.pages}.`;
  return `${authorStr ? authorStr + ' ' : ''}${r.title} // ${r.journal_name || ''}.${tail}`.replace(/\s+/g, ' ').trim();
}

function citeBibTeX(r) {
  const authors = parseAuthors(r.authors);
  const bibAuthors = authors.map(a => a.first ? `${a.last}, ${a.first}` : a.last).join(' and ');
  const y = citeYear(r.publication_date);
  const slug = (authors[0] ? authors[0].last : 'Unknown').replace(/[^a-zA-Zа-яА-Я]/g, '');
  const lines = [
    `@article{${slug}${y},`,
    `  author  = {${bibAuthors}},`,
    `  title   = {${r.title}},`,
    `  journal = {${r.journal_name || ''}},`,
    `  year    = {${y}},`,
  ];
  if (r.volume) lines.push(`  volume  = {${r.volume}},`);
  if (r.issue) lines.push(`  number  = {${r.issue}},`);
  if (r.pages) lines.push(`  pages   = {${r.pages}},`);
  if (r.doi) lines.push(`  doi     = {${r.doi}},`);
  if (r.article_url) lines.push(`  url     = {${r.article_url}},`);
  lines.push('}');
  return lines.join('\n');
}

function renderCitingList(r) {
  if (!r.cited_by_count || !Array.isArray(r.citing_works) || !r.citing_works.length) return '';
  const items = r.citing_works.map(w => `
    <div class="citing-item${w.in_scopus ? ' in-scopus' : ''}">
      <span class="ci-title">${escapeHtml(w.title || 'Без названия')}</span>
      ${w.in_scopus ? '<span class="ci-scopus-tag">Scopus</span>' : ''}
      <div class="ci-meta">${escapeHtml(w.journal || '')}${w.year ? ', ' + w.year : ''}${w.doi ? ` · ${escapeHtml(w.doi)}` : ''}</div>
    </div>
  `).join('');
  return `<div class="citing-list" hidden>${items}</div>`;
}


// Раньше (пилот на 3 журналах) здесь были сокращения по подстроке — «Karaganda» →
// «Buketov Philology» и т.п. В полном реестре это склеивало разные журналы одного
// вуза (Karaganda Mathematics/Physics тоже становились «Buketov Philology»),
// поэтому показываем настоящее название.
function shortName(name) {
  return (name || '').trim();
}

function koksnvoLabel(n) {
  return n === 4 ? 'Журналы ВСУЗов' : `Список ${n}`;
}

function plural(n, one, few, many) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

// ---------- Фильтр «Список 1/2/3» + журналы выбранного списка ----------

function renderListChips() {
  const chips = [{ n: null, label: 'Все журналы' }, ...KOKSNVO_LISTS.map(n => ({ n, label: koksnvoLabel(n) }))];
  [$('topLists')].forEach(container => {
    container.innerHTML = chips.map(c => `
      <button type="button" class="side-link${state.list === c.n ? ' active' : ''}" role="radio"
            aria-checked="${state.list === c.n}" data-list="${c.n ?? ''}">${c.label}</button>
    `).join('');
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.alignItems = 'flex-start';
    container.querySelectorAll('.side-link').forEach(chip => {
      const pick = () => selectList(chip.dataset.list ? Number(chip.dataset.list) : null, true);
      chip.addEventListener('click', pick);
    });
  });
  renderFilterSummary();
}

function activeFilterCount() {
  return (state.list ? 1 : 0) + (state.fields.length ? 1 : 0) + (state.publishers.length ? 1 : 0)
    + (state.journals.length ? 1 : 0) + (state.from || state.to ? 1 : 0) + (state.byAuthor ? 1 : 0);
}

// «Сбросить все» в панели и счётчик на кнопке «Фильтры» (телефон)
function renderFilterSummary() {
  const n = activeFilterCount();
  $('filtersReset').hidden = n === 0;
  $('filtersResetBottom').hidden = n === 0;
  $('filtersBadge').hidden = n === 0;
  $('filtersBadge').textContent = n;
  renderActiveFilters();
}

// Над выдачей — выбранные фильтры с крестиком, чтобы снять любой одним нажатием.
function renderActiveFilters() {
  const box = $('activeFilters');
  const chips = [];
  if (state.list) chips.push({ label: koksnvoLabel(state.list), clear: () => { state.list = null; } });
  state.fields.forEach(f => chips.push({ label: fieldLabel(f), clear: () => { state.fields = state.fields.filter(x => x !== f); } }));
  state.publishers.forEach(x => chips.push({ label: x, clear: () => { state.publishers = state.publishers.filter(y => y !== x); } }));
  state.journals.forEach(id => chips.push({ label: journalName(id) || 'Журнал', clear: () => { state.journals = state.journals.filter(y => y !== id); } }));
  if (state.from || state.to) chips.push({ label: yearLabel(), clear: () => { state.from = null; state.to = null; customRange.hidden = true; } });
  if (state.byAuthor) chips.push({ label: 'Автор: ' + state.byAuthor, clear: () => { state.byAuthor = null; } });
  box.hidden = !chips.length;
  box.innerHTML = chips.map((c, i) => `<span class="filter-chip"><span>${escapeHtml(c.label)}</span><button type="button" data-chip="${i}" aria-label="Убрать фильтр">×</button></span>`).join('');
  box.querySelectorAll('[data-chip]').forEach(b => b.addEventListener('click', () => {
    multiSelects.forEach(m => m.open(false));
    chips[Number(b.dataset.chip)].clear();
    pruneSelections();
    refine();
  }));
}

function setupSidebar() {
  $('filtersToggle').addEventListener('click', () => {
    const open = $('sidebar').classList.toggle('open');
    $('filtersToggle').setAttribute('aria-expanded', String(open));
  });
  const resetAll = () => {
    multiSelects.forEach(m => m.open(false)); // сначала закрыть меню — иначе их отложенное применение вернёт старый выбор
    Object.assign(state, { list: null, fields: [], publishers: [], journals: [], from: null, to: null, byAuthor: null });
    customRange.hidden = true;
    refine();
  };
  $('filtersReset').addEventListener('click', resetAll);
  $('filtersResetBottom').addEventListener('click', resetAll);
  // липкая панель встаёт сразу под шапкой, высота шапки зависит от ширины экрана
  const topbar = document.querySelector('.topbar');
  const syncTop = () => document.documentElement.style.setProperty('--topbar-h', (topbar.offsetHeight + 16) + 'px');
  if (window.ResizeObserver) new ResizeObserver(syncTop).observe(topbar);
  syncTop();
}

// Направления: поле journals.discipline — свободный текст (в основном на казахском),
// поэтому сводим его к укрупнённым направлениям по ключевым словам. Журнал может
// попасть в несколько направлений («Физика және химия ғылымдары»).
const FIELDS = [
  { id: 'physics',   label: 'Физика',                         re: /физик|physics|астроном|ядролық/i },
  { id: 'chemistry', label: 'Химия',                          re: /хими|chemi/i },
  { id: 'math',      label: 'Математика и механика',          re: /математ|механика/i },
  { id: 'it',        label: 'Информатика и ИКТ',              re: /компьютер|информатик|ақпарат|коммуникациялық технол|телекоммуникац/i },
  { id: 'biology',   label: 'Биология',                       re: /биолог|биотехнол/i },
  { id: 'medicine',  label: 'Медицина и здоровье',            re: /медицин|денсаулық|стоматолог|фармац|эпидемиолог/i },
  { id: 'vet',       label: 'Ветеринария',                    re: /ветеринар/i },
  { id: 'agro',      label: 'Сельское хозяйство',             re: /ауыл ?шаруашылы|агро/i },
  { id: 'earth',     label: 'Науки о Земле и экология',       re: /жер туралы|жер және планета|геолог|географ|су ресурс|эколог/i },
  { id: 'tech',      label: 'Технические науки',              re: /техникалық|инженер|инжиниринг|машина|машинажасау|мехатроника|материалтан|металлург|құрылыс|энергетик|көлік|мұнай|тау-кен|өндіріс|сәулет|тамақ|жеңіл|женіл|автоматика|автоматтандыру|нанотехнол/i },
  { id: 'economics', label: 'Экономика и бизнес',             re: /экономик|бизнес|менеджмент|туризм|қонақжай|еңбек нарығ|демограф/i },
  { id: 'education', label: 'Педагогика и образование',       re: /педагог|білім беру/i },
  { id: 'psychology',label: 'Психология',                     re: /психолог/i },
  { id: 'sociology', label: 'Социология',                     re: /социолог|әлеуметтан|әлеуметтік/i },
  { id: 'philology', label: 'Филология и лингвистика',        re: /филолог|лингвист|тілтану|әдебиеттан|литератур|переводовед/i },
  { id: 'history',   label: 'История и археология',           re: /тарих|археолог|өлкетану/i },
  { id: 'philosophy',label: 'Философия и религиоведение',     re: /философ|дінтану|исламтану/i },
  { id: 'law',       label: 'Право',                          re: /заң|құқық/i },
  { id: 'politics',  label: 'Политология и международные отношения', re: /саяс|халықаралық қатынас|аймақтану|шығыстану/i },
  { id: 'military',  label: 'Военное дело и безопасность',    re: /әскери|қауіпсіздік|құқық қорғау/i },
  { id: 'media',     label: 'Журналистика и медиа',           re: /журналист|медиа/i },
  { id: 'arts',      label: 'Искусство и культура',           re: /өнер(?!кәсіп)|мәдениет|хореограф|театр/i },
  { id: 'humanities',label: 'Гуманитарные науки',             re: /гуманитар/i },
];
const OTHER_FIELD = { id: 'other', label: 'Другое' };

function journalFields(discipline) {
  const ids = FIELDS.filter(f => f.re.test(discipline || '')).map(f => f.id);
  return ids.length ? ids : [OTHER_FIELD.id];
}

function fieldLabel(id) {
  return (FIELDS.find(f => f.id === id) || OTHER_FIELD).label;
}

// ---------- Фильтры: список → направление → издательство → издание ----------
// Все они в итоге сужают набор журналов, который уходит в поиск как journal_filter.

const inList = (j) => !state.list || j.koksnvo_list === state.list;
const inFields = (j) => !state.fields.length || j.fields.some(f => state.fields.includes(f));
const inPublishers = (j) => !state.publishers.length || state.publishers.includes(j.publisher);

function journalPool() {
  return journals.filter(j => inList(j) && inFields(j) && inPublishers(j));
}

// null — без ограничения по журналам; [] — под фильтры не подходит ни один журнал
function effectiveJournalIds() {
  if (!state.fields.length && !state.publishers.length) return state.journals.length ? state.journals : null;
  const pool = journalPool().map(j => j.id);
  return state.journals.length ? state.journals.filter(id => pool.includes(id)) : pool;
}

// при смене верхнего фильтра снимаем выбор, который ему больше не соответствует
function pruneSelections() {
  if (!journals.length) return;
  const pubs = new Set(journals.filter(j => inList(j) && inFields(j)).map(j => j.publisher));
  state.publishers = state.publishers.filter(x => pubs.has(x));
  const pool = new Set(journalPool().map(j => j.id));
  state.journals = state.journals.filter(id => pool.has(id));
}

function journalName(id) {
  const j = journals.find(x => x.id === id);
  return j ? shortName(j.name) : '';
}

function selectedJournalsLabel() {
  const n = state.journals.length;
  if (n === 1) return journalName(state.journals[0]) || '1 журнал';
  return `${n} ${plural(n, 'журнал', 'журнала', 'журналов')}`;
}

function selectedFieldsLabel() {
  const n = state.fields.length;
  return n === 1 ? fieldLabel(state.fields[0]) : `${n} ${plural(n, 'направление', 'направления', 'направлений')}`;
}

function selectedPublishersLabel() {
  const n = state.publishers.length;
  return n === 1 ? state.publishers[0] : `${n} ${plural(n, 'издательство', 'издательства', 'издательств')}`;
}

// Выпадающий список с галочками и поиском. Галочки — черновик, в state попадают по «Применить».
const multiSelects = [];

function createMultiSelect(root, cfg) {
  root.innerHTML = `
    <button type="button" class="jms-button" aria-haspopup="true" aria-expanded="false">
      <span class="jms-label"></span><i data-lucide="chevron-down" aria-hidden="true"></i>
    </button>
    <div class="jms-panel" role="dialog" aria-label="${cfg.title}" hidden>
      <input type="search" placeholder="${cfg.searchPlaceholder}" autocomplete="off" aria-label="${cfg.searchPlaceholder}" />
      <div class="jms-list"></div>
      <div class="jms-footer">
        <button type="button" class="jms-clear">Сбросить</button>
        <span class="jms-count"></span>
        <button type="button" class="jms-apply">Готово</button>
      </div>
    </div>`;
  if (window.lucide) window.lucide.createIcons({ root });
  const button = root.querySelector('.jms-button');
  const panel = root.querySelector('.jms-panel');
  const list = root.querySelector('.jms-list');
  const search = root.querySelector('input[type="search"]');
  const countEl = root.querySelector('.jms-count');
  const draft = () => [...list.querySelectorAll('input:checked')].map(i => i.value);
  const updateCount = () => {
    const k = draft().length;
    countEl.textContent = k ? `Выбрано: ${k}` : cfg.allShort;
  };

  function render() {
    const sel = cfg.selected();
    root.querySelector('.jms-label').textContent = sel.length ? cfg.selectedText() : cfg.allText();
    button.classList.toggle('has-value', sel.length > 0);
  }

  function renderList() {
    const sel = cfg.selected();
    const opts = [...cfg.options()].sort((x, y) => sel.includes(y.value) - sel.includes(x.value));
    list.innerHTML = opts.length
      ? opts.map(o => `
          <label class="jms-item">
            <input type="checkbox" value="${escapeHtml(o.value)}"${sel.includes(o.value) ? ' checked' : ''} />
            <span>${escapeHtml(o.label)}</span>${o.count != null ? `<span class="jms-n">${o.count}</span>` : ''}
          </label>`).join('')
      : '<div class="jms-empty">Под выбранные фильтры ничего нет</div>';
    search.value = '';
    updateCount();
  }

  // В левой панели на широком экране меню всплывает справа от кнопки.
  const floats = () => Boolean(root.closest('.sidebar')) && window.matchMedia('(min-width: 761px)').matches;

  function place() {
    if (panel.hidden || !floats()) return;
    const b = button.getBoundingClientRect();
    const listH = Math.max(160, Math.min(420, window.innerHeight - 190));
    panel.style.setProperty('--pop-list-h', listH + 'px');
    const h = panel.offsetHeight;
    panel.style.left = Math.min(b.right + 12, window.innerWidth - panel.offsetWidth - 16) + 'px';
    panel.style.top = Math.max(16, Math.min(b.top - 8, window.innerHeight - h - 16)) + 'px';
  }

  function open(isOpen) {
    if (!isOpen) flush();
    if (isOpen) {
      multiSelects.forEach(m => { if (m !== api) m.open(false); });
      renderList();
    }
    panel.classList.toggle('floating', isOpen && floats());
    panel.hidden = !isOpen;
    button.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) {
      place();
      search.focus({ preventScroll: true });
    }
  }

  window.addEventListener('resize', () => { if (!panel.hidden) { panel.classList.toggle('floating', floats()); place(); } });
  root.closest('.sidebar')?.addEventListener('scroll', place);
  window.addEventListener('scroll', place, { passive: true });

  button.addEventListener('click', () => open(panel.hidden));
  search.addEventListener('input', () => {
    const needle = search.value.trim().toLowerCase();
    list.querySelectorAll('.jms-item').forEach(item => {
      item.hidden = Boolean(needle) && !item.textContent.toLowerCase().includes(needle);
    });
  });
  // Галочка применяется сама (с паузой 300 мс, чтобы серия кликов дала один поиск);
  // меню при этом остаётся открытым, можно отметить ещё.
  let applyTimer = null;
  const flush = () => {
    if (!applyTimer) return;
    clearTimeout(applyTimer);
    applyTimer = null;
    cfg.apply(draft());
  };
  list.addEventListener('change', () => {
    updateCount();
    clearTimeout(applyTimer);
    applyTimer = setTimeout(() => { applyTimer = null; cfg.apply(draft()); }, 300);
  });
  root.querySelector('.jms-clear').addEventListener('click', () => {
    list.querySelectorAll('input:checked').forEach(i => { i.checked = false; });
    updateCount();
    clearTimeout(applyTimer);
    applyTimer = null;
    cfg.apply([]);
  });
  root.querySelector('.jms-apply').addEventListener('click', () => open(false));
  document.addEventListener('click', (e) => {
    if (!panel.hidden && !root.contains(e.target)) open(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) { open(false); button.focus(); }
  });

  const api = { render, open };
  multiSelects.push(api);
  return api;
}

function countBy(items, keyFn) {
  const m = new Map();
  items.forEach(x => [].concat(keyFn(x)).forEach(k => m.set(k, (m.get(k) || 0) + 1)));
  return m;
}

function setupFilters() {
  createMultiSelect($('homeJournalPicker'), {
    title: 'Журналы для поиска',
    searchPlaceholder: 'Найти журнал…',
    allShort: 'Все журналы',
    allText: () => journals.length ? `Все журналы (${journalPool().length})` : 'Загрузка журналов…',
    selectedText: () => state.journals.length === 1 ? selectedJournalsLabel() : `Выбрано: ${state.journals.length}`,
    selected: () => state.journals,
    options: () => journalPool().map(j => ({ value: j.id, label: shortName(j.name) })),
    apply: (v) => { state.journals = v; renderFilters(); },
  });
  createMultiSelect($('msFields'), {
    title: 'Выбор направлений',
    searchPlaceholder: 'Найти направление…',
    allShort: 'Все направления',
    allText: () => 'Все направления',
    selectedText: selectedFieldsLabel,
    selected: () => state.fields,
    options: () => {
      const counts = countBy(journals.filter(inList), j => j.fields);
      return [...FIELDS, OTHER_FIELD]
        .filter(f => counts.get(f.id))
        .map(f => ({ value: f.id, label: f.label, count: counts.get(f.id) }))
        .sort((x, y) => x.label.localeCompare(y.label, localeCode()));
    },
    apply: (v) => { state.fields = v; pruneSelections(); refine(); },
  });
  createMultiSelect($('msPublishers'), {
    title: 'Выбор издательств',
    searchPlaceholder: 'Найти издательство…',
    allShort: 'Все издательства',
    allText: () => 'Все издательства',
    selectedText: selectedPublishersLabel,
    selected: () => state.publishers,
    options: () => {
      const counts = countBy(journals.filter(j => inList(j) && inFields(j)), j => j.publisher || '');
      return [...counts].filter(([name]) => name)
        .map(([name, count]) => ({ value: name, label: name, count }))
        .sort((x, y) => y.count - x.count || x.label.localeCompare(y.label, localeCode()));
    },
    apply: (v) => { state.publishers = v; pruneSelections(); refine(); },
  });
  createMultiSelect($('msJournals'), {
    title: 'Выбор изданий',
    searchPlaceholder: 'Найти издание…',
    allShort: 'Все издания',
    allText: () => `Все издания (${journalPool().length})`,
    selectedText: () => state.journals.length === 1 ? selectedJournalsLabel() : `Выбрано: ${selectedJournalsLabel()}`,
    selected: () => state.journals,
    options: () => journalPool().map(j => ({ value: j.id, label: shortName(j.name) })),
    apply: (v) => { state.journals = v; refine(); },
  });
}

function setupJournalTabFilter() {
  createMultiSelect($('msJournalFields'), {
    title: 'Выбор направлений',
    searchPlaceholder: 'Найти направление…',
    allShort: 'Все направления',
    allText: () => 'Все направления',
    selected: () => journalTabFields,
    selectedText: () => journalTabFields.length === 1
      ? fieldLabel(journalTabFields[0])
      : `${journalTabFields.length} ${plural(journalTabFields.length, 'направление', 'направления', 'направлений')}`,
    options: () => {
      const counts = countBy(journalProfilesData, j => j.fields);
      return [...FIELDS, OTHER_FIELD]
        .filter(f => counts.get(f.id))
        .map(f => ({ value: f.id, label: f.label, count: counts.get(f.id) }))
        .sort((x, y) => x.label.localeCompare(y.label, localeCode()));
    },
    apply: (v) => { journalTabFields = v; renderJournalProfiles(); },
  });
}

function renderFilters() {
  multiSelects.forEach(m => m.render());
}

function selectList(list, search) {
  state.list = list;
  pruneSelections();
  renderListChips();
  renderFilters();
  if (search) go();
}

// ---------- Фильтр по годам (левая панель) ----------

const thisYear = new Date().getFullYear();
const SINCE_YEARS = [thisYear, thisYear - 1, thisYear - 4];

function renderYearLinks() {
  const anchor = $('customToggle');
  SINCE_YEARS.forEach(y => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'side-link';
    b.dataset.since = String(y);
    b.textContent = `С ${y}`;
    yearGroup.insertBefore(b, anchor);
  });
  yearGroup.querySelectorAll('[data-since]').forEach(b => {
    b.addEventListener('click', () => {
      state.from = b.dataset.since ? Number(b.dataset.since) : null;
      state.to = null;
      customRange.hidden = true;
      go();
    });
  });
  anchor.addEventListener('click', () => {
    customRange.hidden = !customRange.hidden;
    if (!customRange.hidden) $('yearFrom').focus();
  });
  ['yearFrom', 'yearTo'].forEach(idName => $(idName).addEventListener('change', () => customRange.requestSubmit()));
  customRange.addEventListener('submit', (e) => {
    e.preventDefault();
    let from = parseInt($('yearFrom').value, 10) || null;
    let to = parseInt($('yearTo').value, 10) || null;
    if (from && to && from > to) [from, to] = [to, from];
    state.from = from;
    state.to = to;
    go();
  });
}

function syncYearUI() {
  const isSince = !state.to && (state.from === null || SINCE_YEARS.includes(state.from));
  yearGroup.querySelectorAll('[data-since]').forEach(b => {
    b.classList.toggle('active', isSince && (b.dataset.since ? Number(b.dataset.since) : null) === state.from);
  });
  $('customToggle').classList.toggle('active', !isSince);
  if (!isSince) customRange.hidden = false;
  $('yearFrom').value = isSince ? '' : (state.from ?? '');
  $('yearTo').value = isSince ? '' : (state.to ?? '');
}

function yearFilterParam() {
  const parts = [];
  if (state.from) parts.push(`publication_date.gte.${state.from}-01-01`);
  if (state.to) parts.push(`publication_date.lte.${state.to}-12-31`);
  return parts.length ? `&and=(${parts.join(',')})` : '';
}

function setupAuthorFilter() {
  $('authorFilterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.byAuthor = $('authorFilterInput').value.trim() || null;
    go();
  });
}

function yearLabel() {
  if (state.from && state.to) return state.from === state.to ? `за ${state.from} г.` : `за ${state.from}–${state.to} гг.`;
  if (state.from) return `с ${state.from} г.`;
  if (state.to) return `до ${state.to} г.`;
  return '';
}

// ---------- Загрузка каталога ----------

async function loadJournals() {
  const rows = await sb('/rest/v1/journals?select=id,name,koksnvo_list,publisher,discipline&order=name');
  journals = rows.map(j => ({ ...j, fields: journalFields(j.discipline) }));
  renderFilters();
  const total = await sbCount('/rest/v1/articles?select=id');
  $('metricArticles').textContent = total != null ? total.toLocaleString(localeCode()) : '—';
  $('metricJournals').textContent = journals.length.toLocaleString(localeCode());
  eyebrowEl.innerHTML = `<span>${total != null ? total.toLocaleString(localeCode()) : '—'} статей</span><span class="dot">·</span><span>${journals.length} ${plural(journals.length, 'журнал', 'журнала', 'журналов')}</span><span class="dot">·</span><span class="motto">Каждое открытие начинается с поиска</span>`;
}

// ---------- Выдача ----------

function renderResults(rows) {
  lastRows = rows;
  if (!rows.length) {
    resultsEl.innerHTML = '<div class="empty">Ничего не найдено. Попробуйте другой запрос или ослабьте фильтры.</div>';
    return;
  }
  resultsEl.innerHTML = rows.map(r => {
    const year = r.publication_date ? r.publication_date.slice(0, 4) : '';
    const venue = [shortName(r.journal_name || ''), year].filter(Boolean).join(', ');
    const byline = [authorLinks(r.authors), escapeHtml(venue)].filter(Boolean).join(' — ');
    const tech = [];
    if (r.volume) tech.push(`Vol. ${escapeHtml(r.volume)}${r.issue ? ', No. ' + escapeHtml(r.issue) : ''}`);
    if (r.pages) tech.push(`pp. ${escapeHtml(r.pages)}`);
    if (r.doi) tech.push(`doi:${escapeHtml(r.doi)}`);
    return `
    <div class="card" data-id="${r.id}">
      <label class="card-pick" title="Выбрать статью"><input type="checkbox" data-pick="${r.id}"${picked.has(r.id) ? ' checked' : ''} aria-label="Выбрать статью"></label>
      <h3><a href="${escapeHtml(r.article_url || '#')}" target="_blank" rel="noopener">${escapeHtml(r.title)}</a></h3>
      ${byline ? `<div class="byline">${byline}</div>` : ''}
      ${tech.length ? `<div class="techline">${tech.map(t => `<span>${t}</span>`).join('')}</div>` : ''}
      ${r.abstract ? `
        <div class="abstract">${escapeHtml(r.abstract)}</div>
        <button class="toggle-abstract" type="button">Показать аннотацию целиком ▾</button>
      ` : ''}
      <div class="links">
        <button class="cite-toggle" type="button">Цитировать</button>
        ${saveButton(r.id)}
        ${r.cited_by_count > 0 ? `
          <button class="cite-badge${r.cited_by_scopus_count > 0 ? ' has-scopus' : ''}" type="button">
            ${r.cited_by_scopus_count > 0 ? `Scopus: ${r.cited_by_scopus_count} из ${r.cited_by_count}` : `Цитируется: ${r.cited_by_count}`}
          </button>
        ` : ''}
        ${r.article_url ? `<a href="${escapeHtml(r.article_url)}" target="_blank" rel="noopener">${
          // старые выпуски, выложенные журналом одним PDF на номер: ссылка открывает этот PDF на странице статьи
          r.pdf_url && r.pdf_url === r.article_url ? `PDF выпуска${r.pages ? `, стр. ${escapeHtml(r.pages)}` : ''}` : 'Страница статьи'
        }</a>` : ''}
        ${r.doi ? `<a href="https://doi.org/${escapeHtml(r.doi)}" target="_blank" rel="noopener">DOI</a>` : ''}
        ${r.metadata_quality ? `<span class="quality">${escapeHtml(r.metadata_quality)}</span>` : ''}
      </div>
      ${renderCitingList(r)}
      <div class="cite-panel" hidden>
        <div>
          <div class="cite-format-label"><span>APA</span><button class="copy-btn" type="button" data-fmt="apa">Копировать</button></div>
          <p class="cite-text" data-fmt="apa">${escapeHtml(citeAPA(r))}</p>
        </div>
        <div>
          <div class="cite-format-label"><span>ГОСТ Р 7.0.5</span><button class="copy-btn" type="button" data-fmt="gost">Копировать</button></div>
          <p class="cite-text" data-fmt="gost">${escapeHtml(citeGOST(r))}</p>
        </div>
        <div>
          <div class="cite-format-label"><span>BibTeX</span><button class="copy-btn" type="button" data-fmt="bibtex">Копировать</button></div>
          <pre class="cite-text bibtex" data-fmt="bibtex">${escapeHtml(citeBibTeX(r))}</pre>
        </div>
      </div>
    </div>
  `;
  }).join('');
  resultsEl.querySelectorAll('.card').forEach(card => {
    const abstractBtn = card.querySelector('.toggle-abstract');
    if (abstractBtn) {
      abstractBtn.addEventListener('click', () => {
        card.classList.toggle('expanded');
        abstractBtn.textContent = card.classList.contains('expanded')
          ? 'Свернуть аннотацию ▴'
          : 'Показать аннотацию целиком ▾';
      });
    }
    const citeBtn = card.querySelector('.cite-toggle');
    const citePanel = card.querySelector('.cite-panel');
    if (citeBtn && citePanel) {
      citeBtn.addEventListener('click', () => {
        citePanel.hidden = !citePanel.hidden;
        citeBtn.textContent = citePanel.hidden ? 'Цитировать' : 'Скрыть цитирование';
      });
    }
    const citeBadge = card.querySelector('.cite-badge');
    const citingList = card.querySelector('.citing-list');
    if (citeBadge && citingList) {
      citeBadge.addEventListener('click', () => { citingList.hidden = !citingList.hidden; });
    }
    card.querySelectorAll('.copy-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        const text = card.querySelector(`.cite-text[data-fmt="${btn.dataset.fmt}"]`).textContent;
        try {
          await navigator.clipboard.writeText(text);
          const original = btn.textContent;
          btn.textContent = 'Скопировано';
          setTimeout(() => { btn.textContent = original; }, 1500);
        } catch (e) {
          btn.textContent = 'Не удалось';
        }
      });
    });
  });
}

let searchSeq = 0;
const PAGE_SIZE = 20;
const SEARCH_CAP = 200;
let searchCache = { key: null, rows: [] };

function renderPager(page, hasNext, pages, capped) {
  if (page === 1 && !hasNext) return;
  let nums = [];
  if (pages) {
    // 1 … 4 5 [6] 7 8 … 10; на телефоне соседей по одному, чтобы ряд влез в строку
    const near = window.matchMedia('(max-width: 760px)').matches ? 1 : 2;
    for (let i = 1; i <= pages; i++) {
      if (i === 1 || i === pages || Math.abs(i - page) <= near) nums.push(i);
      else if (nums[nums.length - 1] !== '…') nums.push('…');
    }
  }
  const btn = (p, label, cls = '', name = '') => `<button type="button" class="pager-btn${cls}" data-page="${p}"${name ? ` aria-label="${name}"` : ''}>${label}</button>`;
  const nav = document.createElement('nav');
  nav.className = 'pager';
  nav.setAttribute('aria-label', 'Страницы');
  nav.innerHTML = `<div class="pager-row">
      ${page > 1 ? btn(page - 1, '‹ <span class="pager-label">Назад</span>', ' pager-step', 'Назад') : ''}
      ${pages
        ? nums.map(n => n === '…' ? '<span class="pager-gap">…</span>'
            : n === page ? `<span class="pager-btn current" aria-current="page">${n}</span>` : btn(n, n)).join('')
        : `<span class="pager-btn current" aria-current="page">${page}</span>`}
      ${hasNext ? btn(page + 1, '<span class="pager-label">Вперёд</span> ›', ' pager-step', 'Вперёд') : ''}
    </div>
    ${capped ? '<p class="pager-note">Показаны первые 200 результатов. Уточните запрос или фильтры, чтобы найти остальное.</p>' : ''}`;
  nav.addEventListener('click', (e) => {
    const b = e.target.closest('[data-page]');
    if (!b) return;
    state.page = Number(b.dataset.page);
    history.pushState(null, '', stateToUrl('search'));
    runSearch();
    window.scrollTo(0, 0);
  });
  resultsEl.append(nav);
}

async function runSearch() {
  const query = state.q;
  const seq = ++searchSeq;
  renderFilterSummary();
  // Пустой запрос без фильтров — не показываем «последние статьи», а просим ввести запрос.
  // С фильтрами (журнал, направление, год…) пустой запрос по-прежнему листает статьи.
  if (!query && !activeFilterCount()) {
    statusEl.textContent = '';
    lastRows = [];
    resultsEl.innerHTML = `<div class="prompt"><strong>Введите запрос для поиска выше</strong>
      Название статьи, автор, ключевые слова или ORCID iD. Или выберите журнал, направление либо год слева.
      <div id="recentSearches"></div></div>`;
    renderRecentSearches($('recentSearches'));
    qInput.focus();
    return;
  }
  statusEl.textContent = 'Загрузка…';
  resultsEl.innerHTML = '';
  const years = yearFilterParam();
  try {
    // направления/издательства считаются по каталогу журналов — дождаться его
    if (state.fields.length || state.publishers.length) await journalsReady;
    const ids = effectiveJournalIds();
    const scope = [
      state.list ? koksnvoLabel(state.list) : '',
      state.fields.length ? selectedFieldsLabel() : '',
      state.publishers.length ? selectedPublishersLabel() : '',
      state.journals.length ? selectedJournalsLabel() : '',
      yearLabel(),
      state.byAuthor ? 'автор: ' + state.byAuthor : '',
    ].filter(Boolean).join(', ');
    if (ids && !ids.length) {
      statusEl.textContent = `Нет журналов под выбранные фильтры · ${scope}`;
      resultsEl.innerHTML = '<div class="empty">Ослабьте фильтры: снимите направление, издательство или список.</div>';
      return;
    }
    const page = state.page;
    const from = (page - 1) * PAGE_SIZE;
    let rows, total = null, hasNext, fresh = true;
    if (query || state.byAuthor) {
      // RPC отдаёт выдачу по релевантности без offset — берём до SEARCH_CAP строк одним
      // запросом и листаем их на клиенте; при смене страницы повторно не запрашиваем.
      const body = { query, limit_count: SEARCH_CAP, journal_filter: ids, koksnvo_filter: state.list };
      if (state.from) body.year_from = state.from;
      if (state.to) body.year_to = state.to;
      if (state.byAuthor) body.author_filter = state.byAuthor;
      const key = JSON.stringify(body);
      if (searchCache.key === key) fresh = false;
      else searchCache = { key, rows: await sb('/rest/v1/rpc/search_articles', { method: 'POST', body: key }) };
      total = searchCache.rows.length;
      rows = searchCache.rows.slice(from, from + PAGE_SIZE);
      hasNext = from + PAGE_SIZE < total;
    } else {
      // каталог по фильтрам — постранично на сервере; count=exact тут не успевает
      // (statement_timeout), поэтому берём на строку больше, чтобы знать про следующую страницу
      let filter = ids ? `&journal_id=in.(${ids.join(',')})` : '';
      if (state.list) filter += `&journals.koksnvo_list=eq.${state.list}`;
      rows = await sb(`/rest/v1/articles?select=*,journals!inner(name,koksnvo_list)${filter}${years}&order=publication_date.desc.nullslast,id&limit=${PAGE_SIZE + 1}&offset=${from}`);
      hasNext = rows.length > PAGE_SIZE;
      rows = rows.slice(0, PAGE_SIZE).map(r => ({ ...r, journal_name: r.journals?.name }));
      fresh = page === 1;
    }
    if (seq !== searchSeq) return; // пока ждали ответ, фильтры уже поменяли
    if (!rows.length && page > 1) { // страница из старой ссылки вышла за конец выдачи
      state.page = 1;
      history.replaceState(null, '', stateToUrl('search'));
      return runSearch();
    }
    statusEl.textContent = (query
      ? `Найдено ${total} по запросу «${query}»`
      : rows.length ? `Статьи ${from + 1}–${from + rows.length}` : 'Статей нет') + (scope ? ` · ${scope}` : '');
    renderResults(rows);
    renderPager(page, hasNext, total != null ? Math.ceil(total / PAGE_SIZE) : null, total === SEARCH_CAP);
    if (query && page === 1) renderAuthorHits(query);
    if (fresh) recordSearch(total ?? rows.length);
  } catch (e) {
    if (seq !== searchSeq) return;
    statusEl.textContent = '';
    showError(resultsEl, e, 'результаты поиска', runSearch);
  }
}

// ---------- Профиль автора ----------

const authorView = $('authorView'), authorProfileEl = $('authorProfile');
let authorData = null;
let authorSort = 'year';

function authorHref(name) { return '?author=' + encodeURIComponent(name); }

function authorLinks(str) {
  if (!str) return '';
  return str.split(';').map(x => x.trim()).filter(Boolean)
    .map(n => `<a class="author-link" href="${authorHref(n)}" data-author="${escapeHtml(n)}">${escapeHtml(n)}</a>`)
    .join(', ');
}

function openAuthor(name) {
  state.author = name;
  state.orcid = null;
  navigate('author');
}

async function renderAuthorHits(query) {
  if (query.split(/\s+/).length > 3) return;
  try {
    const hits = await sb('/rest/v1/rpc/search_authors', { method: 'POST', body: JSON.stringify({ q: query, limit_count: 4 }) });
    if (!hits.length || state.q !== query) return;
    const block = document.createElement('div');
    block.className = 'author-hits';
    block.innerHTML = `<div class="side-title">Профили авторов по запросу «${escapeHtml(query)}»</div>` +
      hits.map(h => `
        <div class="author-hit">
          <a class="author-link" href="${authorHref(h.name)}" data-author="${escapeHtml(h.name)}">${escapeHtml(h.name)}</a>
          <span class="hit-meta"> · ${h.article_count} ${plural(h.article_count, 'статья', 'статьи', 'статей')}${h.citations ? ` · цитируется: ${h.citations}` : ''}</span>
        </div>`).join('');
    resultsEl.prepend(block);
  } catch (e) { /* профили — необязательный блок */ }
}

function hIndex(counts) {
  const sorted = [...counts].sort((a, b) => b - a);
  let h = 0;
  while (h < sorted.length && sorted[h] >= h + 1) h++;
  return h;
}

function initials(name) {
  const clean = name.replace(/[^\p{L}\s,]/gu, ' ').split(/[\s,]+/).filter(Boolean);
  return ((clean[0] || '?')[0] + (clean[1] ? clean[1][0] : '')).toUpperCase();
}

function citationChart(byYear, fromYear, toYear) {
  const years = [];
  for (let y = fromYear; y <= toYear; y++) years.push(y);
  const max = Math.max(1, ...years.map(y => byYear[y] || 0));
  const W = 268, H = 120, padB = 18, padT = 14, slot = W / years.length;
  const barW = Math.min(18, slot * 0.6), r = Math.min(4, barW / 2);
  const plotH = H - padB - padT;
  const bars = years.map((y, i) => {
    const v = byYear[y] || 0;
    const h = (v / max) * plotH;
    const x = i * slot + (slot - barW) / 2;
    const base = H - padB;
    const bar = v ? `<path class="bar" d="M${x},${base} V${base - h + r} Q${x},${base - h} ${x + r},${base - h} H${x + barW - r} Q${x + barW},${base - h} ${x + barW},${base - h + r} V${base} Z"/>` : '';
    const showLabel = years.length <= 8 || i % 2 === (years.length - 1) % 2;
    return `<g>
      <rect class="hit" x="${i * slot}" y="0" width="${slot}" height="${H}" data-year="${y}" data-v="${v}" data-x="${i * slot + slot / 2}" data-y="${base - h}"/>
      ${bar}
      ${showLabel ? `<text x="${i * slot + slot / 2}" y="${H - 4}" text-anchor="middle">${String(y).slice(2)}</text>` : ''}
    </g>`;
  }).join('');
  return `<div class="cite-chart">
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Цитирования по годам: ${years.map(y => `${y} — ${byYear[y] || 0}`).join(', ')}">
      <line class="axis" x1="0" x2="${W}" y1="${H - padB}" y2="${H - padB}"/>
      <text x="${W}" y="${padT - 4}" text-anchor="end">${max}</text>
      ${bars}
    </svg>
    <div class="chart-tip" hidden></div>
  </div>`;
}

function bindChart(root) {
  const chart = root.querySelector('.cite-chart');
  if (!chart) return;
  const svg = chart.querySelector('svg'), tip = chart.querySelector('.chart-tip');
  chart.querySelectorAll('.hit').forEach(hit => {
    hit.addEventListener('mouseenter', () => {
      const scale = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
      const v = Number(hit.dataset.v);
      tip.textContent = `${hit.dataset.year}: ${v} ${plural(v, 'цитирование', 'цитирования', 'цитирований')}`;
      tip.style.left = (Number(hit.dataset.x) * scale) + 'px';
      tip.style.top = (Number(hit.dataset.y) * scale) + 'px';
      tip.hidden = false;
      hit.nextElementSibling?.classList?.add('hover');
    });
    hit.addEventListener('mouseleave', () => {
      tip.hidden = true;
      hit.nextElementSibling?.classList?.remove('hover');
    });
  });
}

function renderAuthorArticles() {
  const arts = [...authorData.articles];
  if (authorSort === 'cited') arts.sort((a, b) => b.cited_by_count - a.cited_by_count || (b.publication_date || '').localeCompare(a.publication_date || ''));
  return `
    <table class="art-table">
      <thead><tr>
        <th>Название</th>
        <th class="num"><button class="sort-btn${authorSort === 'cited' ? ' active' : ''}" type="button" data-sort="cited">Цитируется</button></th>
        <th class="num"><button class="sort-btn${authorSort === 'year' ? ' active' : ''}" type="button" data-sort="year">Год</button></th>
      </tr></thead>
      <tbody>${arts.map(a => `
        <tr>
          <td>
            <a class="art-title" href="${escapeHtml(a.article_url || (a.doi ? 'https://doi.org/' + a.doi : '#'))}" target="_blank" rel="noopener">${escapeHtml(a.title)}</a>
            <div class="art-sub">${authorLinks(a.authors)}</div>
            <div class="art-sub">${escapeHtml(shortName(a.journal_name || ''))}</div>
          </td>
          <td class="num">${a.cited_by_count ? `<span class="cited">${a.cited_by_count}</span>${a.cited_by_scopus_count ? `<div class="art-sub">Scopus: ${a.cited_by_scopus_count}</div>` : ''}` : '—'}</td>
          <td class="num">${a.publication_date ? a.publication_date.slice(0, 4) : '—'}</td>
        </tr>`).join('')}
      </tbody>
    </table>`;
}

function renderAuthor() {
  const p = authorData;
  const thisY = new Date().getFullYear(), sinceY = thisY - 5;
  const all = p.articles.map(a => a.cited_by_count);
  const since = p.articles.map(a => (a.citing_years || []).filter(y => y >= sinceY).length);
  const byYear = {};
  p.articles.forEach(a => (a.citing_years || []).forEach(y => { byYear[y] = (byYear[y] || 0) + 1; }));
  const citedYears = Object.keys(byYear).map(Number);
  const sum = (xs) => xs.reduce((s, x) => s + x, 0);
  const total = sum(all);
  const fromY = citedYears.length ? Math.max(Math.min(...citedYears), thisY - 9) : null;
  const pubYears = p.articles.map(a => a.publication_date && Number(a.publication_date.slice(0, 4))).filter(Boolean);
  const span = pubYears.length ? (Math.min(...pubYears) === Math.max(...pubYears) ? `${Math.min(...pubYears)}` : `${Math.min(...pubYears)}–${Math.max(...pubYears)}`) : '';
  const otherVariants = p.variants.filter(v => v !== p.name);

  authorProfileEl.innerHTML = `
    <div class="author-wrap">
      <div>
        <div class="author-head">
          <div class="avatar" aria-hidden="true">${escapeHtml(initials(p.name))}</div>
          <div>
            <h2>${escapeHtml(p.name)}</h2>
            ${p.orcid ? `<a class="orcid-badge" href="https://orcid.org/${escapeHtml(p.orcid.id)}" target="_blank" rel="noopener">${orcidIcon()}orcid.org/${escapeHtml(p.orcid.id)}</a>` : ''}
            ${p.orcid?.affiliations.length ? `<div class="author-meta">${p.orcid.affiliations.slice(0, 3).map(escapeHtml).join('; ')}</div>` : ''}
            <div class="author-meta">
              ${p.articles.length} ${plural(p.articles.length, 'публикация', 'публикации', 'публикаций')}${span ? ` · ${span}` : ''}
              ${p.journals.length ? `<br>${p.journals.slice(0, 3).map(j => escapeHtml(shortName(j.name))).join('; ')}` : ''}
            </div>
            ${otherVariants.length ? `<div class="author-variants">${p.orcid ? 'В статьях' : 'Также пишется'}: ${otherVariants.slice(0, 6).map(escapeHtml).join('; ')}</div>` : ''}
            ${p.orcid?.keywords.length ? `<div class="author-keywords">${p.orcid.keywords.slice(0, 8).map(k => `<span>${escapeHtml(k)}</span>`).join('')}</div>` : ''}
          </div>
        </div>
        ${p.articles.length ? `<div id="authorArticles">${renderAuthorArticles()}</div>`
          : '<div class="empty">В DerekSci пока нет статей из ORCID этого автора (сопоставление по DOI).</div>'}
      </div>
      <aside>
        <div class="side-card">
          <h4>Цитирования</h4>
          <table class="metrics">
            <thead><tr><th></th><th>Все</th><th>С ${sinceY}</th></tr></thead>
            <tbody>
              <tr><td>Цитирования</td><td>${total}</td><td>${sum(since)}</td></tr>
              <tr><td>h-индекс</td><td>${hIndex(all)}</td><td>${hIndex(since)}</td></tr>
              <tr><td>i10-индекс</td><td>${all.filter(c => c >= 10).length}</td><td>${since.filter(c => c >= 10).length}</td></tr>
            </tbody>
          </table>
          ${fromY ? citationChart(byYear, fromY, thisY) : '<div class="chart-note">Цитирований пока не найдено.</div>'}
          <div class="chart-note">По данным OpenAlex; учтены статьи с DOI.</div>
        </div>
        <div class="side-card">
          <h4>ORCID</h4>
          ${p.orcid
            ? `<div class="chart-note" style="margin-top:0">Работ в ORCID: ${p.orcid.works}, с DOI: ${p.orcid.dois}. Найдено в DerekSci по DOI: ${p.articles.length}.</div>`
            : '<div id="orcidCandidates"><div class="chart-note" style="margin-top:0">Ищем в ORCID…</div></div>'}
        </div>
        ${p.coauthors.length ? `
        <div class="side-card">
          <h4>Соавторы</h4>
          <div class="co-list">${p.coauthors.slice(0, 15).map(c => `
            <div class="co-item">
              <a class="author-link" href="${authorHref(c.name)}" data-author="${escapeHtml(c.name)}">${escapeHtml(c.name)}</a>
              <span>${c.count} ${plural(c.count, 'статья', 'статьи', 'статей')}</span>
            </div>`).join('')}
          </div>
        </div>` : ''}
        ${p.journals.length ? `
        <div class="side-card">
          <h4>Журналы</h4>
          <div class="co-list">${p.journals.map(j => `
            <div class="co-item">
              <button class="j-link" type="button" data-journal="${j.id}">${escapeHtml(shortName(j.name))}</button>
              <span>${j.count}</span>
            </div>`).join('')}
          </div>
        </div>` : ''}
      </aside>
    </div>`;
  bindChart(authorProfileEl);
  if (!p.orcid) loadOrcidCandidates();
  authorProfileEl.querySelectorAll('.j-link').forEach(b => {
    b.addEventListener('click', () => {
      Object.assign(state, { q: '', list: null, from: null, to: null });
      selectJournalFilter(b.dataset.journal);
    });
  });
}

authorProfileEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.sort-btn');
  if (!btn) return;
  authorSort = btn.dataset.sort;
  $('authorArticles').innerHTML = renderAuthorArticles();
});

async function loadAuthor() {
  authorProfileEl.innerHTML = '<div class="journals-wrap"><div class="loading">Загрузка профиля…</div></div>';
  try {
    const p = await sb('/rest/v1/rpc/author_profile', { method: 'POST', body: JSON.stringify({ p_name: state.author }) });
    if (!p || !p.articles || !p.articles.length) {
      authorProfileEl.innerHTML = `<div class="journals-wrap"><div class="empty">Автор «${escapeHtml(state.author)}» не найден.</div></div>`;
      return;
    }
    authorData = { ...p, orcid: null };
    authorSort = 'year';
    document.title = `${p.name} — DerekSci`;
    renderAuthor();
  } catch (e) {
    authorProfileEl.innerHTML = '<div class="journals-wrap"></div>';
    showError(authorProfileEl.firstChild, e, 'профиль автора', loadAuthor);
  }
}

// ---------- ORCID (публичный API, без ключа, CORS открыт) ----------

async function orcidApi(path) {
  const res = await fetch('https://pub.orcid.org/v3.0/' + path, { headers: { Accept: 'application/json' } });
  if (!res.ok) {
    const err = new Error('ORCID: ' + res.status);
    err.status = res.status;
    err.orcidStatus = res.status;
    throw err;
  }
  return res.json();
}

function orcidDois(worksGroups) {
  const dois = new Set();
  (worksGroups || []).forEach(g => (g['external-ids']?.['external-id'] || []).forEach(e => {
    if (e['external-id-type'] === 'doi' && e['external-id-relationship'] === 'self') {
      const v = (e['external-id-normalized']?.value || e['external-id-value'] || '')
        .trim().toLowerCase().replace(/^https?:\/\/(dx\.)?doi\.org\//, '').replace(/^doi:\s*/, '');
      if (v.startsWith('10.')) dois.add(v);
    }
  }));
  return [...dois];
}

function orcidIcon() { return '<span class="orcid-icon" aria-hidden="true">iD</span>'; }

async function loadOrcid() {
  const id = state.orcid;
  authorProfileEl.innerHTML = '<div class="journals-wrap"><div class="loading">Загрузка профиля из ORCID…</div></div>';
  try {
    const rec = await orcidApi(`${id}/record`);
    const nm = rec.person?.name || {};
    const given = nm['given-names']?.value || '';
    const family = nm['family-name']?.value || '';
    const fullName = nm['credit-name']?.value || [given, family].filter(Boolean).join(' ') || id;
    const groups = rec['activities-summary']?.works?.group || [];
    const dois = orcidDois(groups);
    const affiliations = (rec['activities-summary']?.employments?.['affiliation-group'] || [])
      .map(g => g.summaries?.[0]?.['employment-summary'])
      .filter(e => e && !e['end-date'])
      .map(e => e.organization?.name).filter(Boolean);
    const keywords = (rec.person?.keywords?.keyword || []).map(k => k.content).filter(Boolean);

    const p = await sb('/rest/v1/rpc/orcid_profile', {
      method: 'POST',
      body: JSON.stringify({ p_dois: dois, p_family: family, p_given: given }),
    });
    if (state.orcid !== id) return;
    authorData = {
      ...p,
      name: fullName,
      variants: p.variants || [],
      orcid: { id, affiliations: [...new Set(affiliations)], keywords, works: groups.length, dois: dois.length },
    };
    authorSort = 'year';
    document.title = `${fullName} — DerekSci`;
    renderAuthor();
  } catch (e) {
    authorProfileEl.innerHTML = '<div class="journals-wrap"></div>';
    if (e.orcidStatus === 404) {
      authorProfileEl.firstChild.innerHTML = `<div class="empty">ORCID iD ${escapeHtml(id)} не найден. Проверьте номер.</div>`;
    } else {
      showError(authorProfileEl.firstChild, e, e.orcidStatus ? `данные из ORCID (сервис ORCID ответил ошибкой ${e.orcidStatus})` : 'профиль', loadOrcid);
    }
  }
}

// Имя из профиля → фамилия + первый инициал (латиницей) для поиска в ORCID.
function latinNameParts(variants) {
  const latin = variants.find(v => /^[A-Za-z][A-Za-z.\s,'-]*$/.test(v));
  if (!latin) return null;
  const n = latin.replace(/\s+/g, ' ').replace(/ ,/g, ',').trim();
  let family, given;
  if (n.includes(',')) {
    [family, given] = [n.split(',')[0], n.split(',').slice(1).join(',')];
  } else {
    const t = n.split(' ');
    if (t.length > 1 && (/\.$/.test(t[0]) || t[0].length <= 2)) { family = t[t.length - 1]; given = t.slice(0, -1).join(' '); }
    else { family = t[0]; given = t.slice(1).join(' '); }
  }
  family = family.trim();
  const initial = (given || '').replace(/[^A-Za-z]/g, '').charAt(0);
  return family ? { family, initial } : null;
}

async function loadOrcidCandidates() {
  const box = $('orcidCandidates');
  if (!box || !authorData) return;
  const forKey = authorData.key;
  const parts = latinNameParts([authorData.name, ...authorData.variants]);
  if (!parts) { box.innerHTML = '<div class="chart-note">Нет написания имени латиницей — искать в ORCID не по чему.</div>'; return; }
  const q = `family-name:"${parts.family.replace(/"/g, '')}"` + (parts.initial ? ` AND given-names:${parts.initial}*` : '');
  try {
    const res = await orcidApi(`expanded-search/?q=${encodeURIComponent(q)}&rows=5`);
    const cands = res['expanded-result'] || [];
    if (!cands.length) { box.innerHTML = '<div class="chart-note">В ORCID никого не нашлось.</div>'; return; }
    const myDois = new Set(authorData.articles.map(a => (a.doi || '').toLowerCase()).filter(Boolean));
    // общие статьи по DOI — главный признак, что это тот самый человек
    const scored = await Promise.all(cands.map(async c => {
      let overlap = null;
      try {
        const w = await orcidApi(`${c['orcid-id']}/works`);
        overlap = orcidDois(w.group).filter(d => myDois.has(d)).length;
      } catch (e) { /* без счёта совпадений */ }
      return { ...c, overlap };
    }));
    if (!authorData || authorData.key !== forKey) return;
    scored.sort((a, b) => (b.overlap ?? -1) - (a.overlap ?? -1));
    box.innerHTML = scored.map(c => {
      const name = [c['given-names'], c['family-names']].filter(Boolean).join(' ') || c['orcid-id'];
      const inst = (c['institution-name'] || []).slice(0, 2).join('; ');
      const ov = c.overlap == null ? '' : c.overlap > 0
        ? `<span class="overlap match">✓ общих статей: ${c.overlap}</span>`
        : '<span class="overlap">нет общих статей</span>';
      return `<div class="orcid-cand">
        <div class="cand-top">
          <a class="cand-name" href="?orcid=${escapeHtml(c['orcid-id'])}" data-orcid="${escapeHtml(c['orcid-id'])}">${escapeHtml(name)}</a>
          ${ov}
        </div>
        ${inst ? `<div class="cand-inst">${escapeHtml(inst)}</div>` : ''}
        <a class="orcid-badge" href="https://orcid.org/${escapeHtml(c['orcid-id'])}" target="_blank" rel="noopener">${orcidIcon()}${escapeHtml(c['orcid-id'])}</a>
      </div>`;
    }).join('');
    box.querySelectorAll('[data-orcid]').forEach(a => a.addEventListener('click', (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      state.orcid = a.dataset.orcid;
      state.author = null;
      navigate('author');
    }));
  } catch (e) {
    box.innerHTML = '<div class="chart-note">ORCID сейчас не отвечает. Обновите страницу позже, чтобы увидеть кандидатов.</div>';
  }
}

// ссылки на авторов где угодно на странице — без перезагрузки
document.addEventListener('click', (e) => {
  const a = e.target.closest('a.author-link');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
  e.preventDefault();
  openAuthor(a.dataset.author);
});

// ---------- Учётная запись (Supabase Auth) ----------
// Вход, регистрация и личный кабинет. Данные пользователя (profiles, search_history,
// saved_articles, organization_members) читаются через supabase-js с токеном сессии;
// RLS отдаёт каждому только его строки. Каталог и поиск по-прежнему идут через sb().

const db = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;
const accountView = $('accountView'), accountRoot = $('accountRoot');
const authDialog = $('authDialog');
let authReady = false;
let currentUser = null;
let loadedFor = null; // id пользователя, для которого загружены профиль и сохранённые статьи
let currentProfile = null;
let profileLoading = null;
let savedIds = new Set();
let lastRows = [];
const picked = new Map(); // id статьи → строка выдачи; выбор сохраняется между поисками
let afterAuth = null;

const CATEGORY_OPTIONS = [['pupil', 'Учащийся'], ['student', 'Студент'], ['teacher', 'Педагог'], ['researcher', 'Исследователь']];
const WORK_TYPES = [
  ['article', 'Статья'], ['book', 'Книга'], ['conference', 'Доклад'], ['dissertation', 'Диссертация'],
  ['dataset', 'Набор данных'], ['school_project', 'Школьный проект'], ['student_project', 'Студенческий проект'],
  ['methodical', 'Методическая разработка'], ['other', 'Другое'],
];
const ACTIVITY_TYPES = [
  ['membership', 'Членство в профессиональном объединении'], ['expert', 'Экспертная работа'],
  ['editorial', 'Редакционная работа'], ['invited', 'Приглашённая должность'], ['award', 'Награда или отличие'],
];
const REVIEW_TYPES = [['article', 'Статья'], ['book', 'Книга'], ['conference', 'Материалы конференции'], ['grant', 'Грантовая заявка'], ['other', 'Другое']];
const MENTOR_ROLES = [['supervisor', 'Научный руководитель'], ['mentor', 'Наставник']];
const ORG_ROLES = { member: 'Участник', curator: 'Куратор', admin: 'Администратор' };

const yearField = (k, label) => ({ k, label, type: 'year' });

// Разделы профиля по документу «Данные после регистрации». kind: fields — колонки profiles,
// entries — jsonb-массив записей в колонке column (scalar — массив строк).
const PROFILE_SECTIONS = {
  basic: {
    title: 'Основные сведения', kind: 'fields',
    hint: 'Имя, фамилия и категория перенесены из формы регистрации. Остальные сведения добавляются по желанию.',
    fields: [
      { k: 'first_name', label: 'Имя', req: true, max: 100 },
      { k: 'last_name', label: 'Фамилия', req: true, max: 100 },
      { k: 'display_name', label: 'Имя для отображения', max: 200, hint: 'Если не заполнено, показываются имя и фамилия.' },
      { k: 'country', label: 'Страна или регион', max: 100 },
      { k: 'category', label: 'Категория пользователя', type: 'select', options: CATEGORY_OPTIONS, req: true, wide: true },
      { k: 'bio', label: 'Краткая биография', type: 'textarea', max: 3000 },
    ],
  },
  names: {
    title: 'Имя в публикациях', kind: 'entries', column: 'publication_names', scalar: 'value', addLabel: 'Добавить вариант',
    hint: 'Имя для публикаций, написание на латинице, инициалы и другие варианты имени, под которыми выходили работы. Можно указать несколько вариантов.',
    fields: [{ k: 'value', label: 'Вариант имени', req: true, wide: true, max: 200, placeholder: 'Например: Ivanov I. I.' }],
  },
  links: {
    title: 'Профессиональные ссылки', kind: 'entries', column: 'links',
    hint: 'Страница на сайте организации, персональный сайт, профиль в научном репозитории или другом профессиональном ресурсе. Для каждой ссылки укажите название и адрес.',
    fields: [
      { k: 'title', label: 'Название', req: true, max: 200 },
      { k: 'url', label: 'Адрес', type: 'url', req: true, max: 500 },
    ],
  },
  research: {
    title: 'Направления исследований', kind: 'fields',
    hint: 'Заполняется по желанию. Используется для рекомендаций.',
    fields: [
      { k: 'research_area', label: 'Область исследований', wide: true, max: 300 },
      { k: 'research_topics', label: 'Темы профессиональных интересов', type: 'tags', wide: true },
      { k: 'keywords', label: 'Ключевые слова', type: 'tags', wide: true },
    ],
  },
  education: {
    title: 'Образование и квалификация', kind: 'entries', column: 'education',
    hint: 'Можно добавить несколько записей.',
    fields: [
      { k: 'institution', label: 'Учебное заведение', req: true, wide: true, max: 300 },
      { k: 'country', label: 'Страна', max: 100 },
      { k: 'program', label: 'Программа или специальность', max: 300 },
      { k: 'degree', label: 'Квалификация или степень', max: 200 },
      yearField('start_year', 'Год начала обучения'),
      yearField('end_year', 'Год окончания или присуждения степени'),
    ],
  },
  employment: {
    title: 'Опыт работы', kind: 'entries', column: 'employment',
    hint: 'Можно указать текущие и предыдущие места работы.',
    fields: [
      { k: 'organization', label: 'Организация', req: true, wide: true, max: 300 },
      { k: 'department', label: 'Подразделение', max: 300 },
      { k: 'position', label: 'Должность', max: 200 },
      { k: 'country', label: 'Страна', max: 100 },
      { k: 'start', label: 'Дата начала', type: 'month' },
      { k: 'end', label: 'Дата окончания', type: 'month', hint: 'Не заполняйте, если работаете здесь сейчас.' },
    ],
  },
  works: {
    title: 'Научные, учебно-исследовательские и методические работы', kind: 'entries', column: 'works', importable: true,
    hint: 'Статьи, книги, доклады, диссертации, наборы данных, школьные и студенческие проекты, методические разработки. Работы добавляются вручную или импортируются — проверьте запись перед сохранением.',
    fields: [
      { k: 'title', label: 'Название', req: true, wide: true, max: 1000 },
      { k: 'type', label: 'Тип работы', type: 'select', options: WORK_TYPES, req: true },
      yearField('year', 'Год'),
      { k: 'authors', label: 'Авторы', wide: true, max: 2000 },
      { k: 'venue', label: 'Издание или организация', wide: true, max: 500 },
      { k: 'doi', label: 'DOI', type: 'doi', max: 200 },
      { k: 'url', label: 'Ссылка', type: 'url', max: 500 },
    ],
  },
  grants: {
    title: 'Гранты и финансирование', kind: 'entries', column: 'grants',
    hint: 'Заполняется при наличии.',
    fields: [
      { k: 'project', label: 'Название проекта', req: true, wide: true, max: 1000 },
      { k: 'funder', label: 'Финансирующая организация', max: 300 },
      { k: 'number', label: 'Номер гранта', max: 100 },
      { k: 'role', label: 'Роль исследователя', max: 200 },
      yearField('start_year', 'Год начала'),
      yearField('end_year', 'Год окончания'),
    ],
  },
  activities: {
    title: 'Профессиональная деятельность и достижения', kind: 'entries', column: 'activities',
    hint: 'Членство в профессиональных объединениях, экспертная и редакционная работа, приглашённые должности, награды и отличия. Для каждого вида деятельности или достижения — отдельная запись.',
    fields: [
      { k: 'kind', label: 'Вид', type: 'select', options: ACTIVITY_TYPES, req: true, wide: true },
      { k: 'title', label: 'Название', req: true, wide: true, max: 500 },
      { k: 'organization', label: 'Организация', wide: true, max: 300 },
      yearField('start_year', 'Год начала или получения'),
      yearField('end_year', 'Год окончания'),
    ],
  },
  reviews: {
    title: 'Рецензирование', kind: 'entries', column: 'reviews',
    hint: 'Журнал, издательство или конференция, год и вид рецензирования. Не указывайте название рукописи и имена её авторов — эти сведения конфиденциальны.',
    fields: [
      { k: 'venue', label: 'Журнал, издательство или конференция', req: true, wide: true, max: 500 },
      yearField('year', 'Год'),
      { k: 'kind', label: 'Вид рецензирования', type: 'select', options: REVIEW_TYPES },
      { k: 'public', label: 'Показывать эту запись в профиле', type: 'checkbox', wide: true },
    ],
  },
  mentoring: {
    title: 'Научное руководство и наставничество', kind: 'entries', column: 'mentoring',
    hint: 'Раздел для педагогов и научных руководителей.',
    fields: [
      { k: 'role', label: 'Роль', type: 'select', options: MENTOR_ROLES, req: true },
      { k: 'work_kind', label: 'Вид работы', max: 300, placeholder: 'Например: школьный проект, магистерская диссертация' },
      { k: 'organization', label: 'Организация', wide: true, max: 300 },
      yearField('start_year', 'Год начала'),
      yearField('end_year', 'Год окончания'),
    ],
  },
};

const ACCOUNT_NAV = [
  { title: 'Профиль', items: [
    ['basic', 'Основные сведения'], ['names', 'Имя в публикациях'], ['ids', 'Идентификаторы'],
    ['links', 'Профессиональные ссылки'], ['research', 'Направления исследований'],
    ['education', 'Образование и квалификация'], ['employment', 'Опыт работы'], ['works', 'Работы'],
    ['grants', 'Гранты и финансирование'], ['activities', 'Деятельность и достижения'],
    ['reviews', 'Рецензирование'], ['mentoring', 'Научное руководство'],
  ] },
  { title: 'Поиск', items: [['saved', 'Сохранённые статьи'], ['history', 'История поиска']] },
  { title: 'Учётная запись', items: [['org', 'Организация'], ['security', 'Вход и безопасность']] },
];
const ACCOUNT_TABS = ACCOUNT_NAV.flatMap(g => g.items.map(i => i[0]));

// alert/confirm не проходят через перевод страницы — переводим текст сами
const tr = (text) => translateText(text);

Object.assign(KK_TEXT, {
  "Войти": "Кіру",
  "Личный кабинет": "Жеке кабинет",
  "Фамилия, например Иванов И.": "Тегі, мысалы Иванов И.",
  "Фильтр по автору": "Автор бойынша сүзгі",
  "Убрать фильтр": "Сүзгіні алып тастау",
  "Выбрать статью": "Мақаланы таңдау",
  "Сохранить": "Сақтау",
  "Сохранено": "Сақталды",
  "Выбранные статьи": "Таңдалған мақалалар",
  "Копировать APA": "APA көшіру",
  "Копировать ГОСТ": "ГОСТ көшіру",
  "Копировать BibTeX": "BibTeX көшіру",
  "Сохранить выбранные": "Таңдалғандарды сақтау",
  "Выбрать все на странице": "Беттегінің барлығын таңдау",
  "Снять выделение": "Таңдауды алып тастау",
  "Недавние запросы": "Соңғы сұраулар",
  "Без запроса": "Сұраусыз",

  "Вход в DerekSci": "DerekSci жүйесіне кіру",
  "Закрыть": "Жабу",
  "Вход": "Кіру",
  "Регистрация": "Тіркелу",
  "Восстановление доступа": "Қолжетімділікті қалпына келтіру",
  "Электронная почта": "Электрондық пошта",
  "Пароль": "Құпиясөз",
  "Забыли пароль?": "Құпиясөзді ұмыттыңыз ба?",
  "Имя": "Аты",
  "Фамилия": "Тегі",
  "Для подтверждения учётной записи, входа и восстановления доступа. Другие пользователи её не видят.": "Есептік жазбаны растау, жүйеге кіру және қолжетімділікті қалпына келтіру үшін. Оны басқа пайдаланушылар көрмейді.",
  "Не короче 8 символов.": "Кемінде 8 таңба.",
  "Категория пользователя": "Пайдаланушы санаты",
  "Выберите категорию": "Санатты таңдаңыз",
  "Учащийся": "Оқушы",
  "Исследователь": "Зерттеуші",
  "Помогает подобрать темы и материалы. Её можно изменить в профиле.": "Тақырыптар мен материалдарды іріктеуге көмектеседі. Оны профильде өзгертуге болады.",
  "Код приглашения": "Шақыру коды",
  "Если вас пригласила школа, вуз или другая организация.": "Егер сізді мектеп, ЖОО немесе басқа ұйым шақырса.",
  "Я принимаю условия использования и ознакомлен(а) с политикой конфиденциальности": "Пайдалану шарттарын қабылдаймын және құпиялылық саясатымен таныстым",
  "Условия использования": "Пайдалану шарттары",
  "Политика конфиденциальности": "Құпиялылық саясаты",
  "Создать учётную запись": "Есептік жазба құру",
  "Укажите почту, с которой регистрировались, — пришлём ссылку для смены пароля.": "Тіркелген поштаңызды көрсетіңіз — құпиясөзді өзгерту сілтемесін жібереміз.",
  "Отправить ссылку": "Сілтемені жіберу",
  "Вернуться ко входу": "Кіруге оралу",
  "Новый пароль": "Жаңа құпиясөз",
  "Сохранить пароль": "Құпиясөзді сақтау",

  "Неверная почта или пароль.": "Пошта немесе құпиясөз қате.",
  "Почта ещё не подтверждена. Откройте письмо от DerekSci и перейдите по ссылке.": "Пошта әлі расталмаған. DerekSci жіберген хатты ашып, сілтемеге өтіңіз.",
  "Учётная запись с этой почтой уже есть. Войдите или восстановите пароль.": "Бұл поштамен есептік жазба бар. Жүйеге кіріңіз немесе құпиясөзді қалпына келтіріңіз.",
  "Пароль слишком простой: нужно не меньше 8 символов.": "Құпиясөз тым қарапайым: кемінде 8 таңба қажет.",
  "Слишком много попыток. Подождите несколько минут и попробуйте снова.": "Әрекет тым көп. Бірнеше минут күтіп, қайталап көріңіз.",
  "Регистрация временно закрыта.": "Тіркелу уақытша жабық.",
  "Нет соединения с сервером. Проверьте интернет и попробуйте ещё раз.": "Сервермен байланыс жоқ. Интернетті тексеріп, қайталап көріңіз.",
  "Не удалось выполнить действие. Попробуйте ещё раз; если ошибка повторяется, напишите в поддержку.": "Әрекетті орындау мүмкін болмады. Қайталап көріңіз; қате қайталанса, қолдау қызметіне жазыңыз.",
  "Войдите или зарегистрируйтесь, чтобы сохранять статьи и историю поиска.": "Мақалалар мен іздеу тарихын сақтау үшін жүйеге кіріңіз немесе тіркеліңіз.",
  "Не удалось проверить код. Попробуйте ещё раз.": "Кодты тексеру мүмкін болмады. Қайталап көріңіз.",
  "Код не найден. Проверьте его или оставьте поле пустым.": "Код табылмады. Оны тексеріңіз немесе өрісті бос қалдырыңыз.",
  "Если такая почта зарегистрирована, мы отправили на неё ссылку для смены пароля.": "Егер бұл пошта тіркелген болса, оған құпиясөзді өзгерту сілтемесін жібердік.",
  "Пароль изменён.": "Құпиясөз өзгертілді.",
  "Не удалось сохранить статью. Попробуйте ещё раз.": "Мақаланы сақтау мүмкін болмады. Қайталап көріңіз.",
  "Не удалось сохранить статьи. Попробуйте ещё раз.": "Мақалаларды сақтау мүмкін болмады. Қайталап көріңіз.",

  "Личный кабинет сейчас недоступен. Обновите страницу позже.": "Жеке кабинет қазір қолжетімсіз. Бетті кейінірек жаңартыңыз.",
  "Войдите, чтобы вести профиль исследователя, сохранять статьи и видеть историю поиска.": "Зерттеуші профилін жүргізу, мақалаларды сақтау және іздеу тарихын көру үшін жүйеге кіріңіз.",
  "Зарегистрироваться": "Тіркелу",
  "Профиль не найден. Напишите нам на dereksci-support@cpm.kz — мы восстановим его.": "Профиль табылмады. dereksci-support@cpm.kz мекенжайына жазыңыз — біз оны қалпына келтіреміз.",
  "Разделы кабинета": "Кабинет бөлімдері",
  "Учётная запись": "Есептік жазба",
  "Основные сведения": "Негізгі мәліметтер",
  "Имя в публикациях": "Жарияланымдардағы аты",
  "Идентификаторы": "Сәйкестендіргіштер",
  "Профессиональные ссылки": "Кәсіби сілтемелер",
  "Направления исследований": "Зерттеу бағыттары",
  "Образование и квалификация": "Білімі және біліктілігі",
  "Опыт работы": "Жұмыс тәжірибесі",
  "Работы": "Жұмыстар",
  "Гранты и финансирование": "Гранттар және қаржыландыру",
  "Деятельность и достижения": "Қызметі және жетістіктері",
  "Рецензирование": "Рецензиялау",
  "Научное руководство": "Ғылыми жетекшілік",
  "Сохранённые статьи": "Сақталған мақалалар",
  "История поиска": "Іздеу тарихы",
  "Организация": "Ұйым",
  "Вход и безопасность": "Кіру және қауіпсіздік",
  "Выйти": "Шығу",
  "Есть несохранённые изменения. Перейти без сохранения?": "Сақталмаған өзгерістер бар. Сақтамай өту керек пе?",
  "Есть несохранённые изменения. Выйти без сохранения?": "Сақталмаған өзгерістер бар. Сақтамай шығу керек пе?",

  "Имя, фамилия и категория перенесены из формы регистрации. Остальные сведения добавляются по желанию.": "Аты, тегі және санаты тіркелу формасынан алынды. Қалған мәліметтер қалауыңыз бойынша толтырылады.",
  "Имя для отображения": "Көрсетілетін аты",
  "Если не заполнено, показываются имя и фамилия.": "Толтырылмаса, аты мен тегі көрсетіледі.",
  "Страна или регион": "Ел немесе өңір",
  "Краткая биография": "Қысқаша өмірбаян",
  "Имя для публикаций, написание на латинице, инициалы и другие варианты имени, под которыми выходили работы. Можно указать несколько вариантов.": "Жарияланымдарға арналған аты, латынша жазылуы, инициалдары және жұмыстар шыққан басқа нұсқалары. Бірнеше нұсқа көрсетуге болады.",
  "Добавить вариант": "Нұсқа қосу",
  "Вариант имени": "Аты нұсқасы",
  "Например: Ivanov I. I.": "Мысалы: Ivanov I. I.",
  "Страница на сайте организации, персональный сайт, профиль в научном репозитории или другом профессиональном ресурсе. Для каждой ссылки укажите название и адрес.": "Ұйым сайтындағы бет, жеке сайт, ғылыми репозиторийдегі немесе басқа кәсіби ресурстағы профиль. Әр сілтеменің атауы мен мекенжайын көрсетіңіз.",
  "Адрес": "Мекенжайы",
  "Заполняется по желанию. Используется для рекомендаций.": "Қалауыңыз бойынша толтырылады. Ұсыныстар үшін қолданылады.",
  "Область исследований": "Зерттеу саласы",
  "Темы профессиональных интересов": "Кәсіби қызығушылық тақырыптары",
  "Ключевые слова": "Түйінді сөздер",
  "Через запятую.": "Үтір арқылы.",
  "Можно добавить несколько записей.": "Бірнеше жазба қосуға болады.",
  "Учебное заведение": "Оқу орны",
  "Страна": "Ел",
  "Программа или специальность": "Бағдарлама немесе мамандық",
  "Квалификация или степень": "Біліктілік немесе дәреже",
  "Год начала обучения": "Оқудың басталған жылы",
  "Год окончания или присуждения степени": "Оқуды аяқтаған немесе дәреже берілген жыл",
  "Можно указать текущие и предыдущие места работы.": "Қазіргі және бұрынғы жұмыс орындарын көрсетуге болады.",
  "Подразделение": "Бөлімше",
  "Должность": "Лауазымы",
  "Дата начала": "Басталған күні",
  "Дата окончания": "Аяқталған күні",
  "Не заполняйте, если работаете здесь сейчас.": "Қазір осында жұмыс істесеңіз, толтырмаңыз.",
  "Научные, учебно-исследовательские и методические работы": "Ғылыми, оқу-зерттеу және әдістемелік жұмыстар",
  "Статьи, книги, доклады, диссертации, наборы данных, школьные и студенческие проекты, методические разработки. Работы добавляются вручную или импортируются — проверьте запись перед сохранением.": "Мақалалар, кітаптар, баяндамалар, диссертациялар, деректер жиынтықтары, мектеп және студенттік жобалар, әдістемелік әзірлемелер. Жұмыстар қолмен қосылады немесе импортталады — сақтар алдында жазбаны тексеріңіз.",
  "Тип работы": "Жұмыс түрі",
  "Издание или организация": "Басылым немесе ұйым",
  "Ссылка": "Сілтеме",
  "Статья": "Мақала",
  "Книга": "Кітап",
  "Доклад": "Баяндама",
  "Набор данных": "Деректер жиынтығы",
  "Школьный проект": "Мектеп жобасы",
  "Студенческий проект": "Студенттік жоба",
  "Методическая разработка": "Әдістемелік әзірлеме",
  "Заполняется при наличии.": "Бар болса толтырылады.",
  "Название проекта": "Жоба атауы",
  "Финансирующая организация": "Қаржыландырушы ұйым",
  "Номер гранта": "Грант нөмірі",
  "Роль исследователя": "Зерттеушінің рөлі",
  "Год начала": "Басталған жылы",
  "Год окончания": "Аяқталған жылы",
  "Профессиональная деятельность и достижения": "Кәсіби қызметі және жетістіктері",
  "Членство в профессиональных объединениях, экспертная и редакционная работа, приглашённые должности, награды и отличия. Для каждого вида деятельности или достижения — отдельная запись.": "Кәсіби бірлестіктерге мүшелік, сараптамалық және редакциялық жұмыс, шақырылған лауазымдар, марапаттар мен айырмашылық белгілері. Әр қызмет түріне немесе жетістікке — жеке жазба.",
  "Вид": "Түрі",
  "Год начала или получения": "Басталған немесе алынған жылы",
  "Членство в профессиональном объединении": "Кәсіби бірлестікке мүшелік",
  "Экспертная работа": "Сараптамалық жұмыс",
  "Редакционная работа": "Редакциялық жұмыс",
  "Приглашённая должность": "Шақырылған лауазым",
  "Награда или отличие": "Марапат немесе айырмашылық белгісі",
  "Журнал, издательство или конференция, год и вид рецензирования. Не указывайте название рукописи и имена её авторов — эти сведения конфиденциальны.": "Журнал, баспа немесе конференция, жылы және рецензиялау түрі. Қолжазба атауын және оның авторларының аттарын көрсетпеңіз — бұл мәліметтер құпия.",
  "Журнал, издательство или конференция": "Журнал, баспа немесе конференция",
  "Вид рецензирования": "Рецензиялау түрі",
  "Показывать эту запись в профиле": "Бұл жазбаны профильде көрсету",
  "Материалы конференции": "Конференция материалдары",
  "Грантовая заявка": "Гранттық өтінім",
  "Научное руководство и наставничество": "Ғылыми жетекшілік және тәлімгерлік",
  "Раздел для педагогов и научных руководителей.": "Педагогтер мен ғылыми жетекшілерге арналған бөлім.",
  "Роль": "Рөлі",
  "Вид работы": "Жұмыс түрі",
  "Например: школьный проект, магистерская диссертация": "Мысалы: мектеп жобасы, магистрлік диссертация",
  "Научный руководитель": "Ғылыми жетекші",
  "Наставник": "Тәлімгер",
  "Участник": "Қатысушы",
  "Администратор": "Әкімші",
  "Добавить запись": "Жазба қосу",
  "Записей пока нет.": "Әзірге жазбалар жоқ.",
  "Удалить": "Жою",
  "импорт из ORCID": "ORCID-тан импорт",
  "импорт из DerekSci": "DerekSci-дан импорт",
  "Импорт работ": "Жұмыстарды импорттау",
  "Выберите источник. Импортированные записи появятся в списке ниже — проверьте их и нажмите «Сохранить».": "Дереккөзді таңдаңыз. Импортталған жазбалар төмендегі тізімде пайда болады — оларды тексеріп, «Сақтау» батырмасын басыңыз.",
  "Из ORCID": "ORCID-тан",
  "Из сохранённых статей DerekSci": "DerekSci-да сақталған мақалалардан",
  "Сохранено.": "Сақталды.",
  "Не удалось сохранить. Проверьте поля и попробуйте ещё раз.": "Сақтау мүмкін болмады. Өрістерді тексеріп, қайталап көріңіз.",
  "уже в профиле": "профильде бар",
  "Добавить выбранные": "Таңдалғандарды қосу",
  "Работы добавлены в список ниже. Проверьте записи и нажмите «Сохранить».": "Жұмыстар төмендегі тізімге қосылды. Жазбаларды тексеріп, «Сақтау» батырмасын басыңыз.",
  "Сначала укажите ORCID iD в разделе «Идентификаторы».": "Алдымен «Сәйкестендіргіштер» бөлімінде ORCID iD көрсетіңіз.",
  "Загрузка работ из ORCID…": "ORCID-тан жұмыстар жүктелуде…",
  "В ORCID нет работ для импорта.": "ORCID-та импорттауға жұмыстар жоқ.",
  "ORCID сейчас не отвечает. Попробуйте позже.": "ORCID қазір жауап бермейді. Кейінірек көріңіз.",
  "Сохранённых статей нет. Сохраняйте свои статьи из результатов поиска, чтобы добавить их сюда.": "Сақталған мақалалар жоқ. Оларды осында қосу үшін іздеу нәтижелерінен өз мақалаларыңызды сақтаңыз.",
  "Не удалось загрузить сохранённые статьи.": "Сақталған мақалаларды жүктеу мүмкін болмады.",

  "Идентификаторы исследователя": "Зерттеуші сәйкестендіргіштері",
  "Идентификатор DerekSci присваивается автоматически. Внешние идентификаторы добавляются при наличии.": "DerekSci сәйкестендіргіші автоматты түрде беріледі. Сыртқы сәйкестендіргіштер бар болса қосылады.",
  "Идентификатор DerekSci": "DerekSci сәйкестендіргіші",
  "17 цифр. Присваивается при создании профиля и не меняется.": "17 цифр. Профиль құрылғанда беріледі және өзгермейді.",
  "Подтверждён": "Расталған",
  "Не подтверждён": "Расталмаған",
  "Подтверждение через вход в учётную запись ORCID будет добавлено позже.": "ORCID есептік жазбасы арқылы растау кейінірек қосылады.",
  "Например: 57190000000": "Мысалы: 57190000000",
  "Номер из адреса профиля автора в Scopus.": "Scopus-тағы автор профилі мекенжайындағы нөмір.",
  "Открыть профиль ORCID": "ORCID профилін ашу",
  "Похоже на опечатку: не сходится контрольная цифра.": "Қате терілген сияқты: бақылау цифры сәйкес келмейді.",
  "Профиль ORCID найден.": "ORCID профилі табылды.",
  "Такой ORCID iD не найден.": "Мұндай ORCID iD табылмады.",
  "ORCID iD указан неверно: ожидается вид 0000-0000-0000-0000.": "ORCID iD қате көрсетілген: 0000-0000-0000-0000 түрінде болуы керек.",
  "Scopus Author ID — это число из 5–15 цифр.": "Scopus Author ID — 5–15 цифрдан тұратын сан.",

  "Статьи, отмеченные кнопкой «Сохранить» в результатах поиска.": "Іздеу нәтижелерінде «Сақтау» батырмасымен белгіленген мақалалар.",
  "Пока ничего не сохранено. Отмечайте статьи в результатах поиска кнопкой «Сохранить».": "Әзірге ештеңе сақталмаған. Іздеу нәтижелеріндегі мақалаларды «Сақтау» батырмасымен белгілеңіз.",
  "Копировать все: APA": "Барлығын көшіру: APA",
  "Копировать все: ГОСТ": "Барлығын көшіру: ГОСТ",
  "Копировать все: BibTeX": "Барлығын көшіру: BibTeX",
  "Скачать .bib": ".bib жүктеп алу",
  "Убрать": "Алып тастау",
  "Не удалось убрать статью. Попробуйте ещё раз.": "Мақаланы алып тастау мүмкін болмады. Қайталап көріңіз.",

  "Запросы сохраняются автоматически, пока вы вошли в учётную запись. Хранятся последние 200.": "Есептік жазбаға кіріп тұрғанда сұраулар автоматты түрде сақталады. Соңғы 200 сұрау сақталады.",
  "История пуста. Выполните поиск — запрос появится здесь.": "Тарих бос. Іздеу жүргізіңіз — сұрау осында пайда болады.",
  "Очистить историю": "Тарихты тазарту",
  "Удалить всю историю поиска?": "Бүкіл іздеу тарихын жою керек пе?",
  "Не удалось очистить историю. Попробуйте ещё раз.": "Тарихты тазарту мүмкін болмады. Қайталап көріңіз.",

  "Код приглашения связывает учётную запись с кабинетом школы, вуза или другой организации. Права куратора или администратора предоставляются отдельно.": "Шақыру коды есептік жазбаны мектептің, ЖОО-ның немесе басқа ұйымның кабинетімен байланыстырады. Куратор немесе әкімші құқықтары бөлек беріледі.",
  "Присоединиться": "Қосылу",
  "Учётная запись не связана ни с одной организацией.": "Есептік жазба ешбір ұйыммен байланыспаған.",
  "Код не найден. Проверьте его и попробуйте ещё раз.": "Код табылмады. Оны тексеріп, қайталап көріңіз.",
  "Не удалось присоединиться. Попробуйте ещё раз.": "Қосылу мүмкін болмады. Қайталап көріңіз.",

  "Используется для входа и восстановления доступа. Другим пользователям не видна.": "Жүйеге кіру және қолжетімділікті қалпына келтіру үшін қолданылады. Басқа пайдаланушыларға көрінбейді.",
  "Сменить пароль": "Құпиясөзді өзгерту",
  "Выйти из учётной записи": "Есептік жазбадан шығу"
});

Object.assign(EN_TEXT, {
  "Войти": "Sign in", "Личный кабинет": "Account",
  "Фамилия, например Иванов И.": "Last name, for example Smith J.", "Фильтр по автору": "Filter by author",
  "Убрать фильтр": "Remove filter", "Выбрать статью": "Select article", "Сохранить": "Save", "Сохранено": "Saved",
  "Выбранные статьи": "Selected articles", "Копировать APA": "Copy APA", "Копировать ГОСТ": "Copy GOST", "Копировать BibTeX": "Copy BibTeX",
  "Сохранить выбранные": "Save selected", "Выбрать все на странице": "Select all on page", "Снять выделение": "Clear selection",
  "Недавние запросы": "Recent searches", "Без запроса": "No query",
  "Вход в DerekSci": "Sign in to DerekSci", "Закрыть": "Close", "Вход": "Sign in", "Регистрация": "Create account",
  "Восстановление доступа": "Restore access", "Электронная почта": "Email", "Пароль": "Password", "Забыли пароль?": "Forgot password?",
  "Имя": "First name", "Фамилия": "Last name",
  "Для подтверждения учётной записи, входа и восстановления доступа. Другие пользователи её не видят.": "Used to confirm your account, sign in, and restore access. Other users cannot see it.",
  "Не короче 8 символов.": "At least 8 characters.", "Категория пользователя": "User category", "Выберите категорию": "Select a category",
  "Учащийся": "Student", "Исследователь": "Researcher",
  "Помогает подобрать темы и материалы. Её можно изменить в профиле.": "Helps tailor topics and materials. You can change it in your profile.",
  "Код приглашения": "Invitation code", "Если вас пригласила школа, вуз или другая организация.": "If you were invited by a school, university, or another organisation.",
  "Я принимаю условия использования и ознакомлен(а) с политикой конфиденциальности": "I accept the terms of use and acknowledge the privacy policy",
  "Условия использования": "Terms of use", "Политика конфиденциальности": "Privacy policy", "Создать учётную запись": "Create account",
  "Укажите почту, с которой регистрировались, — пришлём ссылку для смены пароля.": "Enter the email you registered with and we will send a password reset link.",
  "Отправить ссылку": "Send link", "Вернуться ко входу": "Back to sign in", "Новый пароль": "New password", "Сохранить пароль": "Save password",
  "Неверная почта или пароль.": "Incorrect email or password.",
  "Почта ещё не подтверждена. Откройте письмо от DerekSci и перейдите по ссылке.": "Your email has not been confirmed yet. Open the message from DerekSci and follow the link.",
  "Учётная запись с этой почтой уже есть. Войдите или восстановите пароль.": "An account with this email already exists. Sign in or reset your password.",
  "Пароль слишком простой: нужно не меньше 8 символов.": "The password is too short: use at least 8 characters.",
  "Слишком много попыток. Подождите несколько минут и попробуйте снова.": "Too many attempts. Wait a few minutes and try again.",
  "Регистрация временно закрыта.": "Registration is temporarily unavailable.",
  "Нет соединения с сервером. Проверьте интернет и попробуйте ещё раз.": "Could not connect to the server. Check your internet connection and try again.",
  "Не удалось выполнить действие. Попробуйте ещё раз; если ошибка повторяется, напишите в поддержку.": "The action could not be completed. Try again; if the error persists, contact support.",
  "Войдите или зарегистрируйтесь, чтобы сохранять статьи и историю поиска.": "Sign in or create an account to save articles and search history.",
  "Если такая почта зарегистрирована, мы отправили на неё ссылку для смены пароля.": "If this email is registered, we sent it a password reset link.",
  "Пароль изменён.": "Password changed.", "Не удалось сохранить статью. Попробуйте ещё раз.": "Could not save the article. Try again.",
  "Не удалось сохранить статьи. Попробуйте ещё раз.": "Could not save the articles. Try again.",
  "Личный кабинет сейчас недоступен. Обновите страницу позже.": "Your account is currently unavailable. Refresh the page later.",
  "Войдите, чтобы вести профиль исследователя, сохранять статьи и видеть историю поиска.": "Sign in to manage your researcher profile, save articles, and view search history.",
  "Зарегистрироваться": "Create account", "Разделы кабинета": "Account sections", "Учётная запись": "Account",
  "Профиль": "Profile", "Основные сведения": "Basic information", "Имя в публикациях": "Publication name", "Идентификаторы": "Identifiers",
  "Профессиональные ссылки": "Professional links", "Направления исследований": "Research areas", "Образование и квалификация": "Education and qualifications",
  "Опыт работы": "Employment", "Работы": "Works", "Гранты и финансирование": "Grants and funding", "Деятельность и достижения": "Activities and achievements",
  "Рецензирование": "Peer review", "Научное руководство": "Supervision", "Сохранённые статьи": "Saved articles", "История поиска": "Search history",
  "Организация": "Organisation", "Вход и безопасность": "Sign-in and security", "Выйти": "Sign out",
  "Есть несохранённые изменения. Перейти без сохранения?": "You have unsaved changes. Continue without saving?",
  "Есть несохранённые изменения. Выйти без сохранения?": "You have unsaved changes. Sign out without saving?",
  "Имя для отображения": "Display name", "Если не заполнено, показываются имя и фамилия.": "If left blank, your first and last name are shown.",
  "Страна или регион": "Country or region", "Краткая биография": "Short biography", "Добавить вариант": "Add name variant", "Вариант имени": "Name variant",
  "Например: Ivanov I. I.": "For example: Smith J. A.", "Адрес": "URL", "Область исследований": "Research area",
  "Темы профессиональных интересов": "Professional interests", "Ключевые слова": "Keywords", "Через запятую.": "Separate with commas.",
  "Можно добавить несколько записей.": "You can add multiple entries.", "Учебное заведение": "Institution", "Страна": "Country",
  "Программа или специальность": "Programme or field of study", "Квалификация или степень": "Qualification or degree",
  "Год начала обучения": "Start year", "Год окончания или присуждения степени": "Graduation or degree year",
  "Подразделение": "Department", "Должность": "Position", "Дата начала": "Start date", "Дата окончания": "End date",
  "Не заполняйте, если работаете здесь сейчас.": "Leave blank if you currently work here.", "Тип работы": "Work type",
  "Издание или организация": "Publication or organisation", "Ссылка": "Link", "Статья": "Article", "Книга": "Book", "Доклад": "Conference paper",
  "Набор данных": "Dataset", "Школьный проект": "School project", "Студенческий проект": "Student project", "Методическая разработка": "Teaching resource",
  "Название проекта": "Project title", "Финансирующая организация": "Funding organisation", "Номер гранта": "Grant number",
  "Роль исследователя": "Researcher role", "Год начала": "Start year", "Год окончания": "End year", "Вид": "Type",
  "Год начала или получения": "Start or award year", "Членство в профессиональном объединении": "Professional membership",
  "Экспертная работа": "Expert work", "Редакционная работа": "Editorial work", "Приглашённая должность": "Visiting position", "Награда или отличие": "Award or honour",
  "Журнал, издательство или конференция": "Journal, publisher, or conference", "Вид рецензирования": "Review type",
  "Показывать эту запись в профиле": "Show this entry on my profile", "Материалы конференции": "Conference proceedings", "Грантовая заявка": "Grant application",
  "Научное руководство и наставничество": "Supervision and mentoring", "Раздел для педагогов и научных руководителей.": "A section for educators and research supervisors.",
  "Роль": "Role", "Вид работы": "Type of work", "Например: школьный проект, магистерская диссертация": "For example: school project, master's thesis",
  "Научный руководитель": "Supervisor", "Наставник": "Mentor", "Участник": "Participant", "Администратор": "Administrator",
  "Добавить запись": "Add entry", "Записей пока нет.": "No entries yet.", "Удалить": "Delete", "импорт из ORCID": "import from ORCID",
  "импорт из DerekSci": "import from DerekSci", "Импорт работ": "Import works", "Из ORCID": "From ORCID",
  "Из сохранённых статей DerekSci": "From saved DerekSci articles", "Сохранено.": "Saved.",
  "Не удалось сохранить. Проверьте поля и попробуйте ещё раз.": "Could not save. Check the fields and try again.",
  "Добавить выбранные": "Add selected", "Загрузка работ из ORCID…": "Loading works from ORCID…", "В ORCID нет работ для импорта.": "ORCID has no works to import.",
  "ORCID сейчас не отвечает. Попробуйте позже.": "ORCID is not responding. Try again later.",
  "Идентификаторы исследователя": "Researcher identifiers", "Идентификатор DerekSci": "DerekSci identifier", "Подтверждён": "Verified", "Не подтверждён": "Not verified",
  "Открыть профиль ORCID": "Open ORCID profile", "Профиль ORCID найден.": "ORCID profile found.", "Такой ORCID iD не найден.": "This ORCID iD was not found.",
  "Копировать все: APA": "Copy all: APA", "Копировать все: ГОСТ": "Copy all: GOST", "Копировать все: BibTeX": "Copy all: BibTeX",
  "Скачать .bib": "Download .bib", "Убрать": "Remove", "Очистить историю": "Clear history", "Удалить всю историю поиска?": "Delete all search history?",
  "Присоединиться": "Join", "Сменить пароль": "Change password", "Выйти из учётной записи": "Sign out"
  ,"17 цифр. Присваивается при создании профиля и не меняется.": "17 digits. Assigned when the profile is created and cannot be changed."
  ,"ORCID iD указан неверно: ожидается вид 0000-0000-0000-0000.": "The ORCID iD is invalid; expected format is 0000-0000-0000-0000."
  ,"Scopus Author ID — это число из 5–15 цифр.": "A Scopus Author ID is a number containing 5–15 digits."
  ,"Выберите источник. Импортированные записи появятся в списке ниже — проверьте их и нажмите «Сохранить».": "Choose a source. Imported records will appear below; review them and click Save."
  ,"Журнал, издательство или конференция, год и вид рецензирования. Не указывайте название рукописи и имена её авторов — эти сведения конфиденциальны.": "Enter the journal, publisher, or conference, year, and review type. Do not include the manuscript title or author names; that information is confidential."
  ,"Заполняется по желанию. Используется для рекомендаций.": "Optional. Used for recommendations."
  ,"Заполняется при наличии.": "Complete if available."
  ,"Запросы сохраняются автоматически, пока вы вошли в учётную запись. Хранятся последние 200.": "Searches are saved automatically while you are signed in. The latest 200 are retained."
  ,"Идентификатор DerekSci присваивается автоматически. Внешние идентификаторы добавляются при наличии.": "Your DerekSci identifier is assigned automatically. Add external identifiers if available."
  ,"Имя для публикаций, написание на латинице, инициалы и другие варианты имени, под которыми выходили работы. Можно указать несколько вариантов.": "Add the name used in publications, Latin-script spelling, initials, and other name variants under which your works appeared. You can add multiple variants."
  ,"Имя, фамилия и категория перенесены из формы регистрации. Остальные сведения добавляются по желанию.": "Your first name, last name, and category come from registration. All other information is optional."
  ,"Используется для входа и восстановления доступа. Другим пользователям не видна.": "Used for sign-in and account recovery. It is not visible to other users."
  ,"История пуста. Выполните поиск — запрос появится здесь.": "Your history is empty. Run a search and the query will appear here."
  ,"Код не найден. Проверьте его и попробуйте ещё раз.": "Code not found. Check it and try again."
  ,"Код не найден. Проверьте его или оставьте поле пустым.": "Code not found. Check it or leave the field blank."
  ,"Код приглашения связывает учётную запись с кабинетом школы, вуза или другой организации. Права куратора или администратора предоставляются отдельно.": "An invitation code links your account to a school, university, or other organisation. Curator or administrator permissions are granted separately."
  ,"Можно указать текущие и предыдущие места работы.": "You can add current and previous employment."
  ,"Например: 57190000000": "For example: 57190000000"
  ,"Научные, учебно-исследовательские и методические работы": "Research, educational, and teaching works"
  ,"Не удалось загрузить сохранённые статьи.": "Could not load saved articles."
  ,"Не удалось очистить историю. Попробуйте ещё раз.": "Could not clear history. Try again."
  ,"Не удалось присоединиться. Попробуйте ещё раз.": "Could not join. Try again."
  ,"Не удалось проверить код. Попробуйте ещё раз.": "Could not verify the code. Try again."
  ,"Не удалось убрать статью. Попробуйте ещё раз.": "Could not remove the article. Try again."
  ,"Номер из адреса профиля автора в Scopus.": "The number from the author's Scopus profile URL."
  ,"Подтверждение через вход в учётную запись ORCID будет добавлено позже.": "Verification through ORCID sign-in will be added later."
  ,"Пока ничего не сохранено. Отмечайте статьи в результатах поиска кнопкой «Сохранить».": "Nothing saved yet. Use the Save button on articles in search results."
  ,"Похоже на опечатку: не сходится контрольная цифра.": "This may contain a typo: the check digit does not match."
  ,"Профессиональная деятельность и достижения": "Professional activities and achievements"
  ,"Профиль не найден. Напишите нам на dereksci-support@cpm.kz — мы восстановим его.": "Profile not found. Email dereksci-support@cpm.kz and we will restore it."
  ,"Работы добавлены в список ниже. Проверьте записи и нажмите «Сохранить».": "Works were added to the list below. Review the records and click Save."
  ,"Сначала укажите ORCID iD в разделе «Идентификаторы».": "First add your ORCID iD in the Identifiers section."
  ,"Сохранённых статей нет. Сохраняйте свои статьи из результатов поиска, чтобы добавить их сюда.": "There are no saved articles. Save your articles from search results to add them here."
  ,"Статьи, книги, доклады, диссертации, наборы данных, школьные и студенческие проекты, методические разработки. Работы добавляются вручную или импортируются — проверьте запись перед сохранением.": "Articles, books, conference papers, theses, datasets, school and student projects, and teaching resources. Works can be added manually or imported; review each record before saving."
  ,"Статьи, отмеченные кнопкой «Сохранить» в результатах поиска.": "Articles marked with the Save button in search results."
  ,"Страница на сайте организации, персональный сайт, профиль в научном репозитории или другом профессиональном ресурсе. Для каждой ссылки укажите название и адрес.": "A page on your organisation's website, a personal site, or a profile in a research repository or other professional resource. Enter a label and URL for each link."
  ,"уже в профиле": "already in profile"
  ,"Учётная запись не связана ни с одной организацией.": "This account is not linked to an organisation."
  ,"Членство в профессиональных объединениях, экспертная и редакционная работа, приглашённые должности, награды и отличия. Для каждого вида деятельности или достижения — отдельная запись.": "Professional memberships, expert and editorial work, visiting positions, awards, and honours. Add a separate entry for each activity or achievement."
});

async function dbq(promise) {
  const { data, error } = await promise;
  if (error) throw error;
  return data;
}

function authErrorText(e) {
  const m = String((e && e.message) || '').toLowerCase();
  if (m.includes('invalid login credentials')) return 'Неверная почта или пароль.';
  if (m.includes('email not confirmed')) return 'Почта ещё не подтверждена. Откройте письмо от DerekSci и перейдите по ссылке.';
  if (m.includes('already registered') || m.includes('already been registered')) return 'Учётная запись с этой почтой уже есть. Войдите или восстановите пароль.';
  if (m.includes('password') && (m.includes('least') || m.includes('weak') || m.includes('short'))) return 'Пароль слишком простой: нужно не меньше 8 символов.';
  if (m.includes('rate limit') || (e && e.status === 429)) return 'Слишком много попыток. Подождите несколько минут и попробуйте снова.';
  if (m.includes('signups not allowed') || m.includes('signup is disabled')) return 'Регистрация временно закрыта.';
  if (e instanceof TypeError || m.includes('failed to fetch')) return 'Нет соединения с сервером. Проверьте интернет и попробуйте ещё раз.';
  return 'Не удалось выполнить действие. Попробуйте ещё раз; если ошибка повторяется, напишите в поддержку.';
}

async function copyWithFeedback(btn, text) {
  const original = btn.textContent;
  try {
    await navigator.clipboard.writeText(text);
    btn.textContent = 'Скопировано';
  } catch (e) {
    btn.textContent = 'Не удалось';
  }
  setTimeout(() => { btn.textContent = original; }, 1500);
}

// Список ссылок из нескольких статей: ГОСТ — нумерованный, APA — по алфавиту.
function bibliography(rows, fmt) {
  if (fmt === 'bibtex') return rows.map(citeBibTeX).join('\n\n');
  if (fmt === 'gost') return rows.map((r, i) => `${i + 1}. ${citeGOST(r)}`).join('\n');
  return rows.map(citeAPA).sort((a, b) => a.localeCompare(b, localeCode())).join('\n\n');
}

function downloadText(filename, text, type = 'text/plain') {
  const url = URL.createObjectURL(new Blob([text], { type: type + ';charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ---------- окно входа и регистрации ----------

const AUTH_TITLES = { login: 'Вход в DerekSci', signup: 'Регистрация', reset: 'Восстановление доступа', newpass: 'Новый пароль' };
const AUTH_FORMS = { login: 'loginForm', signup: 'signupForm', reset: 'resetForm', newpass: 'newPasswordForm' };

function showAuthMsg(text, kind = '') {
  const box = $('authMsg');
  box.hidden = !text;
  box.className = 'form-msg' + (kind ? ' ' + kind : '');
  box.textContent = text || '';
}

function setAuthMode(mode) {
  Object.entries(AUTH_FORMS).forEach(([m, id]) => { $(id).hidden = m !== mode; });
  $('authTitle').textContent = AUTH_TITLES[mode];
  $('authTabs').hidden = mode !== 'login' && mode !== 'signup';
  $('authTabs').querySelectorAll('[data-auth-mode]').forEach(b => {
    b.classList.toggle('active', b.dataset.authMode === mode);
    b.setAttribute('aria-selected', String(b.dataset.authMode === mode));
  });
  showAuthMsg('');
  const first = $(AUTH_FORMS[mode]).querySelector('input');
  if (first && authDialog.open) first.focus();
}

function openAuth(mode = 'login', note = '') {
  if (!db) return;
  setAuthMode(mode);
  if (!authDialog.open) authDialog.showModal();
  const first = $(AUTH_FORMS[mode]).querySelector('input');
  if (first) first.focus();
  if (note) showAuthMsg(note);
}

function closeAuth() {
  if (authDialog.open) authDialog.close();
}

// Действие, для которого нужен вход: без сессии открывает окно входа и выполнит его после.
function requireAuth(action, note) {
  if (currentUser) return true;
  afterAuth = action;
  openAuth('login', note || 'Войдите или зарегистрируйтесь, чтобы сохранять статьи и историю поиска.');
  return false;
}

function busy(form, on) {
  form.querySelectorAll('button, input, select').forEach(el => { el.disabled = on; });
}

const redirectUrl = () => location.origin + location.pathname;

let inviteCheck = { code: '', org: null };

async function checkInvite(input) {
  const code = input.value.trim().toUpperCase();
  const hint = $('inviteHint');
  if (!code) {
    inviteCheck = { code: '', org: null };
    hint.className = '';
    hint.textContent = 'Если вас пригласила школа, вуз или другая организация.';
    return true;
  }
  if (inviteCheck.code === code) return Boolean(inviteCheck.org);
  try {
    const org = await sb('/rest/v1/rpc/check_invite_code', { method: 'POST', body: JSON.stringify({ p_code: code }) });
    inviteCheck = { code, org: org || null };
  } catch (e) {
    inviteCheck = { code: '', org: null };
    hint.className = 'bad';
    hint.textContent = 'Не удалось проверить код. Попробуйте ещё раз.';
    return false;
  }
  hint.className = inviteCheck.org ? 'ok' : 'bad';
  hint.textContent = inviteCheck.org ? `Организация: ${inviteCheck.org}` : 'Код не найден. Проверьте его или оставьте поле пустым.';
  return Boolean(inviteCheck.org);
}

function setupAuth() {
  document.querySelectorAll('[data-account-link]').forEach(b => b.addEventListener('click', () => {
    if (currentUser) { state.accountTab = null; navigate('account'); return; }
    afterAuth = () => { state.accountTab = null; navigate('account'); };
    openAuth('login');
  }));
  if (!db || !ACCOUNTS_ENABLED) {
    document.querySelectorAll('[data-account-link]').forEach(b => { b.hidden = true; });
    $('saveSelected').hidden = true;
    return;
  }
  $('authClose').addEventListener('click', closeAuth);
  authDialog.addEventListener('click', (e) => { if (e.target === authDialog) closeAuth(); });
  authDialog.addEventListener('close', () => { afterAuth = null; });
  authDialog.querySelectorAll('[data-auth-mode]').forEach(b => b.addEventListener('click', () => setAuthMode(b.dataset.authMode)));

  $('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    busy(form, true);
    const { data, error } = await db.auth.signInWithPassword({ email: form.email.value.trim(), password: form.password.value });
    busy(form, false);
    if (error) { showAuthMsg(authErrorText(error), 'bad'); return; }
    // onAuthStateChange отработает позже — отложенному действию сессия нужна уже сейчас
    currentUser = data.user;
    const action = afterAuth;
    form.reset();
    closeAuth();
    if (action) action();
  });

  const signupForm = $('signupForm');
  signupForm.invite_code.addEventListener('change', () => checkInvite(signupForm.invite_code));
  signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    if (form.password.value.length < 8) { showAuthMsg('Пароль слишком простой: нужно не меньше 8 символов.', 'bad'); return; }
    if (!(await checkInvite(form.invite_code))) { form.invite_code.focus(); return; }
    busy(form, true);
    const email = form.email.value.trim();
    const { data, error } = await db.auth.signUp({
      email,
      password: form.password.value,
      options: {
        emailRedirectTo: redirectUrl() + '?view=account',
        data: {
          first_name: form.first_name.value.trim(),
          last_name: form.last_name.value.trim(),
          category: form.category.value,
          invite_code: form.invite_code.value.trim().toUpperCase(),
          terms_accepted: form.terms.checked,
        },
      },
    });
    busy(form, false);
    if (error) { showAuthMsg(authErrorText(error), 'bad'); return; }
    // при включённом подтверждении почты повторная регистрация возвращает пользователя без identities
    if (data.user && Array.isArray(data.user.identities) && !data.user.identities.length) {
      showAuthMsg('Учётная запись с этой почтой уже есть. Войдите или восстановите пароль.', 'bad');
      return;
    }
    form.reset();
    inviteCheck = { code: '', org: null };
    if (!data.session) {
      showAuthMsg(`Мы отправили письмо на ${email}. Перейдите по ссылке в письме, чтобы подтвердить учётную запись.`, 'ok');
      return;
    }
    closeAuth();
    state.accountTab = null;
    navigate('account');
  });

  $('resetForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    busy(form, true);
    const { error } = await db.auth.resetPasswordForEmail(form.email.value.trim(), { redirectTo: redirectUrl() });
    busy(form, false);
    if (error) { showAuthMsg(authErrorText(error), 'bad'); return; }
    showAuthMsg('Если такая почта зарегистрирована, мы отправили на неё ссылку для смены пароля.', 'ok');
  });

  $('newPasswordForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    if (form.password.value.length < 8) { showAuthMsg('Пароль слишком простой: нужно не меньше 8 символов.', 'bad'); return; }
    busy(form, true);
    const { error } = await db.auth.updateUser({ password: form.password.value });
    busy(form, false);
    if (error) { showAuthMsg(authErrorText(error), 'bad'); return; }
    form.reset();
    showAuthMsg('Пароль изменён.', 'ok');
    setTimeout(closeAuth, 1200);
  });

  db.auth.onAuthStateChange((event, session) => {
    // supabase-js не советует ждать другие запросы внутри обработчика — откладываем
    setTimeout(() => onAuthChange(event, session), 0);
  });
}

async function onAuthChange(event, session) {
  currentUser = session ? session.user : null;
  const uid = currentUser ? currentUser.id : null;
  const firstEvent = !authReady;
  authReady = true;
  if (event === 'PASSWORD_RECOVERY') openAuth('newpass');
  // SIGNED_IN приходит и при возврате на вкладку — перерисовываем кабинет, только если
  // сменился пользователь, иначе пропадут несохранённые правки
  const changed = uid !== loadedFor;
  if (changed) {
    loadedFor = uid;
    currentProfile = null;
    profileLoading = null;
    savedIds = new Set();
    if (currentUser) {
      loadProfile().catch(() => {}).finally(updateAccountLinks);
      loadSavedIds();
    }
    refreshSaveButtons();
  }
  updateAccountLinks();
  if (!accountView.hidden && (changed || firstEvent)) {
    panelDirty = false;
    renderAccount();
  }
}

function updateAccountLinks() {
  const label = currentUser ? 'Кабинет' : 'Войти';
  document.querySelectorAll('[data-account-link] span').forEach(s => { s.textContent = label; });
  document.querySelectorAll('[data-account-link]').forEach(b => {
    b.title = currentUser ? (currentUser.email || '') : '';
  });
}

function loadProfile() {
  if (!currentUser) return Promise.resolve(null);
  if (!profileLoading) {
    profileLoading = dbq(db.from('profiles').select('*').eq('id', currentUser.id).maybeSingle())
      .then(p => { currentProfile = p; return p; })
      .catch(e => { profileLoading = null; throw e; });
  }
  return profileLoading;
}

// ---------- сохранённые статьи и выбор в выдаче ----------

async function loadSavedIds() {
  try {
    const rows = await dbq(db.from('saved_articles').select('article_id').limit(5000));
    savedIds = new Set(rows.map(r => r.article_id));
    refreshSaveButtons();
  } catch (e) { /* кнопки останутся в состоянии «Сохранить» */ }
}

function saveButton(id) {
  if (!ACCOUNTS_ENABLED) return '';
  const saved = savedIds.has(id);
  return `<button class="save-btn${saved ? ' saved' : ''}" type="button" data-save="${id}" aria-pressed="${saved}">${saved ? 'Сохранено' : 'Сохранить'}</button>`;
}

function refreshSaveButtons() {
  document.querySelectorAll('[data-save]').forEach(b => { b.outerHTML = saveButton(b.dataset.save); });
}

async function toggleSave(id) {
  if (!requireAuth(() => toggleSave(id))) return;
  const wasSaved = savedIds.has(id);
  try {
    if (wasSaved) {
      await dbq(db.from('saved_articles').delete().eq('user_id', currentUser.id).eq('article_id', id));
      savedIds.delete(id);
    } else {
      await dbq(db.from('saved_articles').upsert({ user_id: currentUser.id, article_id: id }, { onConflict: 'user_id,article_id', ignoreDuplicates: true }));
      savedIds.add(id);
    }
  } catch (e) {
    alert(tr('Не удалось сохранить статью. Попробуйте ещё раз.'));
  }
  refreshSaveButtons();
}

async function saveMany(ids, btn) {
  if (!requireAuth(() => saveMany(ids, btn))) return;
  const fresh = ids.filter(id => !savedIds.has(id));
  try {
    if (fresh.length) {
      await dbq(db.from('saved_articles').upsert(fresh.map(article_id => ({ user_id: currentUser.id, article_id })), { onConflict: 'user_id,article_id', ignoreDuplicates: true }));
      fresh.forEach(id => savedIds.add(id));
    }
    refreshSaveButtons();
    if (btn) {
      const original = btn.textContent;
      btn.textContent = `Сохранено: ${ids.length}`;
      setTimeout(() => { btn.textContent = original; }, 1800);
    }
  } catch (e) {
    alert(tr('Не удалось сохранить статьи. Попробуйте ещё раз.'));
  }
}

function renderSelectBar() {
  const n = picked.size;
  const show = n > 0 && !appView.hidden && !searchView.hidden;
  $('selectBar').hidden = !show;
  document.body.classList.toggle('has-selection', show);
  $('selectCount').textContent = `Выбрано: ${n}`;
  resultsEl.querySelectorAll('[data-pick]').forEach(cb => { cb.checked = picked.has(cb.dataset.pick); });
}

function setupSelection() {
  resultsEl.addEventListener('change', (e) => {
    const cb = e.target.closest('[data-pick]');
    if (!cb) return;
    const row = lastRows.find(r => r.id === cb.dataset.pick);
    if (cb.checked && row) picked.set(row.id, row); else picked.delete(cb.dataset.pick);
    renderSelectBar();
  });
  resultsEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-save]');
    if (b) toggleSave(b.dataset.save);
  });
  $('selectBar').querySelectorAll('[data-copy-selected]').forEach(btn => btn.addEventListener('click', () => {
    copyWithFeedback(btn, bibliography([...picked.values()], btn.dataset.copySelected));
  }));
  $('saveSelected').addEventListener('click', (e) => saveMany([...picked.keys()], e.currentTarget));
  $('pickAll').addEventListener('click', () => { lastRows.forEach(r => picked.set(r.id, r)); renderSelectBar(); });
  $('clearPicked').addEventListener('click', () => { picked.clear(); renderSelectBar(); });
}

// ---------- история поиска ----------

function currentFilters() {
  const f = {};
  if (state.list) f.list = state.list;
  if (state.fields.length) f.fields = state.fields;
  if (state.publishers.length) f.publishers = state.publishers;
  if (state.journals.length) f.journals = state.journals;
  if (state.from) f.from = state.from;
  if (state.to) f.to = state.to;
  if (state.byAuthor) f.by = state.byAuthor;
  return f;
}

function recordSearch(count) {
  if (!db || !currentUser) return;
  const filters = currentFilters();
  if (!state.q && !Object.keys(filters).length) return;
  db.rpc('record_search', { p_query: state.q, p_filters: filters, p_result_count: count })
    .then(() => {}, () => {}); // история необязательна и не должна мешать поиску
}

function applyHistoryEntry(h) {
  const f = h.filters || {};
  Object.assign(state, {
    q: h.query || '', list: f.list || null, fields: f.fields || [], publishers: f.publishers || [],
    journals: f.journals || [], from: f.from || null, to: f.to || null, byAuthor: f.by || null,
    author: null, orcid: null,
  });
  customRange.hidden = true;
  go();
}

function historyHref(h) {
  const f = h.filters || {};
  const p = new URLSearchParams();
  p.set('q', h.query || '');
  if (f.list) p.set('list', f.list);
  if (f.fields && f.fields.length) p.set('field', f.fields.join(','));
  (f.publishers || []).forEach(x => p.append('pub', x));
  if (f.journals && f.journals.length) p.set('journal', f.journals.join(','));
  if (f.from) p.set('from', f.from);
  if (f.to) p.set('to', f.to);
  if (f.by) p.set('by', f.by);
  return '?' + p.toString();
}

function historyFiltersText(f = {}) {
  const parts = [];
  if (f.list) parts.push(koksnvoLabel(f.list));
  if (f.fields && f.fields.length) parts.push(f.fields.map(fieldLabel).join(', '));
  if (f.publishers && f.publishers.length) parts.push(f.publishers.join(', '));
  if (f.journals && f.journals.length) {
    const names = f.journals.map(journalName).filter(Boolean);
    parts.push(names.length === f.journals.length && names.length <= 2
      ? names.join(', ')
      : `${f.journals.length} ${plural(f.journals.length, 'журнал', 'журнала', 'журналов')}`);
  }
  if (f.from && f.to) parts.push(f.from === f.to ? `${f.from}` : `${f.from}–${f.to}`);
  else if (f.from) parts.push(`с ${f.from} г.`);
  else if (f.to) parts.push(`до ${f.to} г.`);
  if (f.by) parts.push('автор: ' + f.by);
  return parts.join(' · ');
}

function formatDateTime(iso) {
  return new Date(iso).toLocaleString(localeCode(), { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

async function loadHistory(limit) {
  return dbq(db.from('search_history').select('id,query,filters,result_count,created_at').order('created_at', { ascending: false }).limit(limit));
}

function bindHistoryLinks(root, rows) {
  root.querySelectorAll('[data-history]').forEach(a => a.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    const h = rows.find(x => String(x.id) === a.dataset.history);
    if (h) applyHistoryEntry(h);
  }));
}

// Под приглашением «Введите запрос» — последние запросы вошедшего пользователя.
async function renderRecentSearches(box) {
  if (!box || !db || !currentUser) return;
  try {
    const rows = await loadHistory(5);
    if (!rows.length || !box.isConnected) return;
    box.innerHTML = `<div class="recent-searches"><div class="side-title">Недавние запросы</div>${rows.map(h => `
      <a href="${escapeHtml(historyHref(h))}" data-history="${h.id}">${escapeHtml(h.query || 'Без запроса')}
        ${historyFiltersText(h.filters) ? `<small> · ${escapeHtml(historyFiltersText(h.filters))}</small>` : ''}</a>`).join('')}</div>`;
    bindHistoryLinks(box, rows);
  } catch (e) { /* без недавних запросов */ }
}

// ---------- личный кабинет ----------

let panelDirty = false;
let entriesDraft = [];
let fieldSeq = 0;

function profileName(p) {
  if (!p) return '';
  return p.display_name || [p.first_name, p.last_name].filter(Boolean).join(' ');
}

function renderAccount() {
  renderSelectBar();
  if (!db) {
    accountRoot.innerHTML = '<div class="journals-wrap"><div class="empty">Личный кабинет сейчас недоступен. Обновите страницу позже.</div></div>';
    return;
  }
  if (!authReady) {
    accountRoot.innerHTML = '<div class="journals-wrap"><div class="loading">Загрузка…</div></div>';
    return;
  }
  if (!currentUser) {
    accountRoot.innerHTML = `
      <div class="journals-wrap">
        <div class="account-panel" style="max-width:560px">
          <h2>Личный кабинет</h2>
          <p class="panel-hint">Войдите, чтобы вести профиль исследователя, сохранять статьи и видеть историю поиска.</p>
          <div class="form-actions">
            <button type="button" class="btn" data-open-auth="login">Войти</button>
            <button type="button" class="btn secondary" data-open-auth="signup">Зарегистрироваться</button>
          </div>
        </div>
      </div>`;
    accountRoot.querySelectorAll('[data-open-auth]').forEach(b => b.addEventListener('click', () => {
      afterAuth = () => renderAccount();
      openAuth(b.dataset.openAuth);
    }));
    return;
  }
  if (!currentProfile) {
    accountRoot.innerHTML = '<div class="journals-wrap"><div class="loading">Загрузка профиля…</div></div>';
    loadProfile().then(p => {
      if (accountView.hidden) return;
      if (p) { renderAccount(); return; }
      accountRoot.innerHTML = '<div class="journals-wrap"><div class="empty">Профиль не найден. Напишите нам на dereksci-support@cpm.kz — мы восстановим его.</div></div>';
    }, (e) => {
      accountRoot.innerHTML = '<div class="journals-wrap"></div>';
      showError(accountRoot.firstChild, e, 'профиль', renderAccount);
    });
    return;
  }
  const tab = ACCOUNT_TABS.includes(state.accountTab) ? state.accountTab : 'basic';
  accountRoot.innerHTML = `
    <div class="account-wrap">
      <nav class="account-nav" aria-label="Разделы кабинета">
        <div class="account-user"><strong>${escapeHtml(profileName(currentProfile) || currentUser.email)}</strong><small>${escapeHtml(currentUser.email || '')}</small></div>
        ${ACCOUNT_NAV.map(g => `<div class="side-title">${g.title}</div>${g.items.map(([id, label]) =>
          `<button type="button" data-tab="${id}" class="${id === tab ? 'active' : ''}"${id === tab ? ' aria-current="page"' : ''}>${label}</button>`).join('')}`).join('')}
        <button type="button" id="navSignOut">Выйти</button>
      </nav>
      <div class="account-panel" id="accountPanel"></div>
    </div>`;
  accountRoot.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => switchAccountTab(b.dataset.tab)));
  $('navSignOut').addEventListener('click', signOut);
  $('accountPanel').addEventListener('input', () => { panelDirty = true; });
  renderAccountPanel(tab);
}

function switchAccountTab(tab) {
  if (panelDirty && !confirm(tr('Есть несохранённые изменения. Перейти без сохранения?'))) return;
  state.accountTab = tab;
  history.replaceState(null, '', stateToUrl('account'));
  accountRoot.querySelectorAll('[data-tab]').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === tab);
    if (b.dataset.tab === tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
  });
  renderAccountPanel(tab);
  const panel = $('accountPanel');
  if (panel.getBoundingClientRect().top < 0) panel.scrollIntoView({ block: 'start' });
}

async function signOut() {
  if (panelDirty && !confirm(tr('Есть несохранённые изменения. Выйти без сохранения?'))) return;
  panelDirty = false;
  await db.auth.signOut();
}

function renderAccountPanel(tab) {
  panelDirty = false;
  const panel = $('accountPanel');
  const section = PROFILE_SECTIONS[tab];
  if (section && section.kind === 'fields') renderFieldsPanel(panel, section);
  else if (section) renderEntriesPanel(panel, section);
  else if (tab === 'ids') renderIdsPanel(panel);
  else if (tab === 'saved') renderSavedPanel(panel);
  else if (tab === 'history') renderHistoryPanel(panel);
  else if (tab === 'org') renderOrgPanel(panel);
  else if (tab === 'security') renderSecurityPanel(panel);
}

function panelHead(title, hint) {
  return `<h2>${escapeHtml(title)}</h2>${hint ? `<p class="panel-hint">${escapeHtml(hint)}</p>` : ''}`;
}

function fieldHtml(f, value) {
  const id = 'pf' + (++fieldSeq);
  const wide = f.wide || f.type === 'textarea' ? ' wide' : '';
  const req = f.req ? '<b class="req">*</b>' : '';
  const v = value == null ? '' : value;
  const common = `id="${id}" data-k="${f.k}"${f.req ? ' required' : ''}${f.max ? ` maxlength="${f.max}"` : ''}${f.placeholder ? ` placeholder="${escapeHtml(f.placeholder)}"` : ''}`;
  let input;
  if (f.type === 'checkbox') {
    return `<label class="check-row${wide}"><input type="checkbox" data-k="${f.k}"${v ? ' checked' : ''}><span>${escapeHtml(f.label)}</span></label>`;
  } else if (f.type === 'select') {
    input = `<select ${common}><option value="">—</option>${f.options.map(([val, label]) =>
      `<option value="${val}"${val === v ? ' selected' : ''}>${escapeHtml(label)}</option>`).join('')}</select>`;
  } else if (f.type === 'textarea') {
    input = `<textarea ${common}>${escapeHtml(String(v))}</textarea>`;
  } else if (f.type === 'tags') {
    input = `<input ${common} value="${escapeHtml((Array.isArray(v) ? v : []).join(', '))}">`;
  } else if (f.type === 'year') {
    input = `<input type="number" inputmode="numeric" min="1900" max="2100" ${common} value="${escapeHtml(String(v))}">`;
  } else if (f.type === 'month') {
    input = `<input type="month" ${common} value="${escapeHtml(String(v))}">`;
  } else if (f.type === 'url') {
    input = `<input type="url" ${common} value="${escapeHtml(String(v))}"${f.placeholder ? '' : ' placeholder="https://"'}>`;
  } else {
    input = `<input ${common} value="${escapeHtml(String(v))}">`;
  }
  const hint = f.hint || (f.type === 'tags' ? 'Через запятую.' : '');
  return `<label class="field${wide}" for="${id}"><span>${escapeHtml(f.label)}${req}</span>${input}${hint ? `<small>${escapeHtml(hint)}</small>` : ''}</label>`;
}

// Значение поля из формы; { error } — если значение не проходит проверку.
function readField(root, f) {
  const el = root.querySelector(`[data-k="${f.k}"]`);
  if (!el) return { value: null };
  if (f.type === 'checkbox') return { value: el.checked };
  const raw = el.value.trim();
  if (f.type === 'tags') return { value: [...new Set(raw.split(',').map(x => x.trim()).filter(Boolean))].slice(0, 50) };
  if (f.type === 'year') {
    if (!raw) return { value: null };
    const y = parseInt(raw, 10);
    if (!(y >= 1900 && y <= 2100)) return { el, error: `«${f.label}»: укажите год от 1900 до 2100.` };
    return { value: y };
  }
  if (f.type === 'url' && raw && !/^https?:\/\/\S+\.\S+/i.test(raw)) return { el, error: `«${f.label}»: адрес должен начинаться с https://` };
  if (f.type === 'doi' && raw) {
    const doi = raw.replace(/^https?:\/\/(dx\.)?doi\.org\//i, '').replace(/^doi:\s*/i, '');
    if (!/^10\.\d{4,9}\/\S+$/.test(doi)) return { el, error: '«DOI»: ожидается вид 10.xxxx/…' };
    return { value: doi };
  }
  return { value: raw };
}

function isEmptyValue(v) {
  return v == null || v === '' || v === false || (Array.isArray(v) && !v.length);
}

function panelMessage(panel, text, kind) {
  const box = panel.querySelector('.panel-msg');
  if (!box) return;
  box.hidden = !text;
  box.className = 'form-msg panel-msg' + (kind ? ' ' + kind : '');
  box.textContent = text || '';
}

async function saveProfile(panel, patch, btn) {
  btn.disabled = true;
  panelMessage(panel, '');
  try {
    const row = await dbq(db.from('profiles').update(patch).eq('id', currentUser.id).select('*').single());
    currentProfile = row;
    profileLoading = Promise.resolve(row);
    panelDirty = false;
    panelMessage(panel, 'Сохранено.', 'ok');
    const user = accountRoot.querySelector('.account-user strong');
    if (user) user.textContent = profileName(row) || currentUser.email;
    return row;
  } catch (e) {
    panelMessage(panel, 'Не удалось сохранить. Проверьте поля и попробуйте ещё раз.', 'bad');
    return null;
  } finally {
    btn.disabled = false;
  }
}

function renderFieldsPanel(panel, section) {
  panel.innerHTML = `${panelHead(section.title, section.hint)}
    <form novalidate>
      <div class="form-grid">${section.fields.map(f => fieldHtml(f, currentProfile[f.k])).join('')}</div>
      <div class="form-actions"><button type="submit" class="btn">Сохранить</button></div>
      <div class="form-msg panel-msg" hidden></div>
    </form>`;
  const form = panel.querySelector('form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const patch = {};
    for (const f of section.fields) {
      const r = readField(form, f);
      if (r.error) { panelMessage(panel, r.error, 'bad'); r.el.focus(); return; }
      if (f.req && isEmptyValue(r.value)) {
        panelMessage(panel, `Заполните поле «${f.label}».`, 'bad');
        form.querySelector(`[data-k="${f.k}"]`).focus();
        return;
      }
      patch[f.k] = r.value === '' && !f.req ? null : r.value;
    }
    saveProfile(panel, patch, form.querySelector('[type="submit"]'));
  });
}

// ---------- разделы-списки (образование, работы, гранты…) ----------

function entriesFromProfile(section) {
  const list = currentProfile[section.column] || [];
  return section.scalar ? list.map(v => ({ [section.scalar]: v })) : list.map(x => ({ ...x }));
}

// Снять значения из формы в entriesDraft. validate — с проверкой обязательных полей.
function collectEntries(panel, section, validate) {
  const out = [];
  for (const el of panel.querySelectorAll('.entry')) {
    const prev = entriesDraft[Number(el.dataset.i)] || {};
    const entry = { ...prev };
    let filled = false;
    for (const f of section.fields) {
      const r = readField(el, f);
      if (r.error) {
        if (validate) return { error: r.error, el: r.el };
        continue;
      }
      entry[f.k] = r.value;
      if (!isEmptyValue(r.value)) filled = true;
    }
    if (validate) {
      if (!filled) continue; // пустую запись просто не сохраняем
      const missing = section.fields.find(f => f.req && isEmptyValue(entry[f.k]));
      if (missing) return { error: `Заполните поле «${missing.label}».`, el: el.querySelector(`[data-k="${missing.k}"]`) };
    }
    out.push(entry);
  }
  return { entries: out };
}

const SOURCE_LABELS = { orcid: 'импорт из ORCID', dereksci: 'импорт из DerekSci' };

function renderEntriesList(panel, section) {
  const list = panel.querySelector('.entries');
  list.innerHTML = entriesDraft.length ? entriesDraft.map((e, i) => `
    <div class="entry" data-i="${i}">
      <div class="entry-head">
        <span><strong>Запись ${i + 1}</strong>${e._source ? `<span class="entry-badge">${SOURCE_LABELS[e._source] || ''}</span>` : ''}</span>
        <button type="button" class="link-btn danger" data-remove="${i}">Удалить</button>
      </div>
      <div class="form-grid">${section.fields.map(f => fieldHtml(f, e[f.k])).join('')}</div>
    </div>`).join('') : '<div class="empty-note">Записей пока нет.</div>';
}

function renderEntriesPanel(panel, section) {
  entriesDraft = entriesFromProfile(section);
  panel.innerHTML = `${panelHead(section.title, section.hint)}
    ${section.importable ? `
      <div class="import-box">
        <h3>Импорт работ</h3>
        <p class="panel-hint" style="margin:0">Выберите источник. Импортированные записи появятся в списке ниже — проверьте их и нажмите «Сохранить».</p>
        <div class="form-actions" style="margin-top:10px">
          <button type="button" class="btn secondary small" data-import="orcid">Из ORCID</button>
          <button type="button" class="btn secondary small" data-import="saved">Из сохранённых статей DerekSci</button>
        </div>
        <div class="import-area"></div>
      </div>` : ''}
    <form novalidate>
      <div class="entries"></div>
      <div class="form-actions">
        <button type="button" class="btn secondary" data-add>${escapeHtml(section.addLabel || 'Добавить запись')}</button>
        <button type="submit" class="btn">Сохранить</button>
      </div>
      <div class="form-msg panel-msg" hidden></div>
    </form>`;
  renderEntriesList(panel, section);
  const form = panel.querySelector('form');
  form.addEventListener('click', (e) => {
    const rm = e.target.closest('[data-remove]');
    if (rm) {
      entriesDraft = collectEntries(panel, section, false).entries;
      entriesDraft.splice(Number(rm.dataset.remove), 1);
      panelDirty = true;
      renderEntriesList(panel, section);
      return;
    }
    if (e.target.closest('[data-add]')) {
      entriesDraft = collectEntries(panel, section, false).entries;
      entriesDraft.push({});
      renderEntriesList(panel, section);
      const last = panel.querySelector('.entry:last-child input, .entry:last-child select');
      if (last) last.focus();
    }
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const r = collectEntries(panel, section, true);
    if (r.error) { panelMessage(panel, r.error, 'bad'); if (r.el) r.el.focus(); return; }
    const entries = r.entries.map(x => {
      const clean = {};
      Object.entries(x).forEach(([k, v]) => { if (!isEmptyValue(v)) clean[k] = v; });
      return clean;
    });
    const value = section.scalar ? [...new Set(entries.map(x => x[section.scalar]))] : entries;
    saveProfile(panel, { [section.column]: value }, form.querySelector('[type="submit"]')).then(row => {
      if (!row) return;
      entriesDraft = entriesFromProfile(section);
      renderEntriesList(panel, section);
    });
  });
  panel.querySelectorAll('[data-import]').forEach(b => b.addEventListener('click', () => {
    entriesDraft = collectEntries(panel, section, false).entries;
    if (b.dataset.import === 'orcid') importFromOrcid(panel, section); else importFromSaved(panel, section);
  }));
}

const workKey = (w) => (w.doi ? 'doi:' + w.doi.toLowerCase() : 't:' + (w.title || '').toLowerCase().replace(/\s+/g, ' ').trim());

function orcidWorkType(t) {
  if (t === 'journal-article') return 'article';
  if (/^book/.test(t)) return 'book';
  if (/^conference/.test(t)) return 'conference';
  if (/^dissertation/.test(t)) return 'dissertation';
  if (t === 'data-set') return 'dataset';
  return 'other';
}

// Кандидаты на импорт: пользователь отмечает нужные, они добавляются в черновик раздела.
function showImportCandidates(panel, section, cands, sourceNote) {
  const area = panel.querySelector('.import-area');
  const have = new Set(entriesDraft.map(workKey));
  if (!cands.length) { area.innerHTML = `<div class="form-msg">${escapeHtml(sourceNote.empty)}</div>`; return; }
  area.innerHTML = `
    <div class="import-list">${cands.map((c, i) => {
      const dup = have.has(workKey(c));
      return `<label class="check-row"><input type="checkbox" data-cand="${i}"${dup ? ' disabled' : ' checked'}>
        <span>${escapeHtml(c.title)}<small>${escapeHtml([c.venue, c.year, c.doi].filter(Boolean).join(' · '))}${dup ? ' · <span>уже в профиле</span>' : ''}</small></span></label>`;
    }).join('')}</div>
    <div class="form-actions" style="margin-top:0"><button type="button" class="btn small" data-add-cands>Добавить выбранные</button></div>`;
  area.querySelector('[data-add-cands]').addEventListener('click', () => {
    const chosen = [...area.querySelectorAll('[data-cand]:checked')].map(cb => cands[Number(cb.dataset.cand)]);
    if (!chosen.length) return;
    entriesDraft.push(...chosen);
    panelDirty = true;
    area.innerHTML = `<div class="form-msg ok">${escapeHtml(sourceNote.added)}</div>`;
    renderEntriesList(panel, section);
  });
}

async function importFromOrcid(panel, section) {
  const area = panel.querySelector('.import-area');
  const orcid = currentProfile.orcid_id;
  if (!orcid) { area.innerHTML = '<div class="form-msg">Сначала укажите ORCID iD в разделе «Идентификаторы».</div>'; return; }
  area.innerHTML = '<div class="loading" style="padding:12px 0">Загрузка работ из ORCID…</div>';
  try {
    const res = await orcidApi(`${orcid}/works`);
    const cands = (res.group || []).map(g => {
      const w = (g['work-summary'] || [])[0] || {};
      const doi = orcidDois([g])[0] || '';
      return {
        title: w.title?.title?.value || '',
        type: orcidWorkType(w.type || ''),
        year: Number(w['publication-date']?.year?.value) || null,
        venue: w['journal-title']?.value || '',
        doi,
        url: doi ? 'https://doi.org/' + doi : (w.url?.value || ''),
        _source: 'orcid',
      };
    }).filter(c => c.title);
    showImportCandidates(panel, section, cands, {
      empty: 'В ORCID нет работ для импорта.',
      added: 'Работы добавлены в список ниже. Проверьте записи и нажмите «Сохранить».',
    });
  } catch (e) {
    area.innerHTML = '<div class="form-msg bad">ORCID сейчас не отвечает. Попробуйте позже.</div>';
  }
}

async function loadSavedArticles() {
  const rows = await dbq(db.from('saved_articles')
    .select('created_at, article:articles(id,title,authors,doi,publication_date,volume,issue,pages,article_url,pdf_url,journal:journals(name))')
    .order('created_at', { ascending: false }).limit(500));
  return rows.filter(r => r.article).map(r => ({ ...r.article, journal_name: r.article.journal?.name || '', saved_at: r.created_at }));
}

async function importFromSaved(panel, section) {
  const area = panel.querySelector('.import-area');
  area.innerHTML = '<div class="loading" style="padding:12px 0">Загрузка…</div>';
  try {
    const rows = await loadSavedArticles();
    const cands = rows.map(r => ({
      title: r.title || '', type: 'article', year: r.publication_date ? Number(r.publication_date.slice(0, 4)) : null,
      authors: r.authors || '', venue: r.journal_name, doi: r.doi || '', url: r.article_url || '', _source: 'dereksci',
    })).filter(c => c.title);
    showImportCandidates(panel, section, cands, {
      empty: 'Сохранённых статей нет. Сохраняйте свои статьи из результатов поиска, чтобы добавить их сюда.',
      added: 'Работы добавлены в список ниже. Проверьте записи и нажмите «Сохранить».',
    });
  } catch (e) {
    area.innerHTML = '<div class="form-msg bad">Не удалось загрузить сохранённые статьи.</div>';
  }
}

// ---------- идентификаторы ----------

// Контрольная цифра ORCID (ISO 7064 MOD 11-2) — ловит опечатки в номере.
function orcidChecksumOk(id) {
  const d = id.replace(/-/g, '');
  let total = 0;
  for (let i = 0; i < 15; i++) total = (total + Number(d[i])) * 2;
  const r = (12 - (total % 11)) % 11;
  return (r === 10 ? 'X' : String(r)) === d[15];
}

function renderIdsPanel(panel) {
  const p = currentProfile;
  const pid = p.platform_id || '';
  panel.innerHTML = `${panelHead('Идентификаторы исследователя', 'Идентификатор DerekSci присваивается автоматически. Внешние идентификаторы добавляются при наличии.')}
    <form novalidate>
      <div class="form-grid">
        <div class="field wide"><span>Идентификатор DerekSci</span>
          <div class="id-row"><span class="platform-id">${escapeHtml(pid.replace(/(\d{5})(\d{4})(\d{4})(\d{4})/, '$1 $2 $3 $4'))}</span>
            <button type="button" class="copy-btn" data-copy-pid>Копировать</button></div>
          <small>17 цифр. Присваивается при создании профиля и не меняется.</small></div>
        <label class="field" for="orcidInput"><span>ORCID iD</span>
          <input id="orcidInput" data-k="orcid_id" value="${escapeHtml(p.orcid_id || '')}" placeholder="0000-0000-0000-0000" spellcheck="false">
          <small><span class="status-pill${p.orcid_verified ? ' ok' : ''}">${p.orcid_verified ? 'Подтверждён' : 'Не подтверждён'}</span>
            ${p.orcid_verified ? '' : ' Подтверждение через вход в учётную запись ORCID будет добавлено позже.'}</small>
          <small id="orcidCheck"></small></label>
        <label class="field" for="scopusInput"><span>Scopus Author ID</span>
          <input id="scopusInput" data-k="scopus_author_id" inputmode="numeric" value="${escapeHtml(p.scopus_author_id || '')}" placeholder="Например: 57190000000" spellcheck="false">
          <small>Номер из адреса профиля автора в Scopus.</small></label>
      </div>
      <div class="form-actions">
        <button type="submit" class="btn">Сохранить</button>
        ${p.orcid_id ? `<a class="link-btn" href="https://orcid.org/${escapeHtml(p.orcid_id)}" target="_blank" rel="noopener">Открыть профиль ORCID</a>` : ''}
      </div>
      <div class="form-msg panel-msg" hidden></div>
    </form>`;
  panel.querySelector('[data-copy-pid]').addEventListener('click', (e) => copyWithFeedback(e.currentTarget, pid));
  const form = panel.querySelector('form');
  const orcidInput = $('orcidInput');
  orcidInput.addEventListener('change', async () => {
    const check = $('orcidCheck');
    const m = orcidInput.value.match(ORCID_RE);
    check.className = '';
    check.textContent = '';
    if (!m) return;
    const id = m[1].toUpperCase();
    orcidInput.value = id;
    if (!orcidChecksumOk(id)) { check.className = 'bad'; check.textContent = 'Похоже на опечатку: не сходится контрольная цифра.'; return; }
    try {
      const person = await orcidApi(`${id}/person`);
      const nm = person.name || {};
      const name = nm['credit-name']?.value || [nm['given-names']?.value, nm['family-name']?.value].filter(Boolean).join(' ');
      check.className = 'ok';
      check.textContent = name ? `В ORCID: ${name}` : 'Профиль ORCID найден.';
    } catch (e) {
      if (e.orcidStatus === 404) { check.className = 'bad'; check.textContent = 'Такой ORCID iD не найден.'; }
    }
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const rawOrcid = orcidInput.value.trim();
    let orcid = null;
    if (rawOrcid) {
      const m = rawOrcid.match(ORCID_RE);
      if (!m || !orcidChecksumOk(m[1].toUpperCase())) { panelMessage(panel, 'ORCID iD указан неверно: ожидается вид 0000-0000-0000-0000.', 'bad'); orcidInput.focus(); return; }
      orcid = m[1].toUpperCase();
    }
    const scopus = $('scopusInput').value.replace(/\D/g, '');
    if ($('scopusInput').value.trim() && !/^\d{5,15}$/.test(scopus)) { panelMessage(panel, 'Scopus Author ID — это число из 5–15 цифр.', 'bad'); $('scopusInput').focus(); return; }
    saveProfile(panel, { orcid_id: orcid, scopus_author_id: scopus || null }, form.querySelector('[type="submit"]'))
      .then(row => { if (row) renderIdsPanel(panel); });
  });
}

// ---------- сохранённые статьи ----------

async function renderSavedPanel(panel) {
  panel.innerHTML = `${panelHead('Сохранённые статьи', 'Статьи, отмеченные кнопкой «Сохранить» в результатах поиска.')}<div class="loading">Загрузка…</div>`;
  let rows;
  try {
    rows = await loadSavedArticles();
  } catch (e) {
    panel.querySelector('.loading').replaceWith(errorBox(e, 'сохранённые статьи', () => renderSavedPanel(panel)));
    return;
  }
  if (!panel.isConnected) return;
  const body = document.createElement('div');
  if (!rows.length) {
    body.innerHTML = '<div class="empty-note">Пока ничего не сохранено. Отмечайте статьи в результатах поиска кнопкой «Сохранить».</div>';
  } else {
    body.innerHTML = `
      <div class="toolbar">
        <button type="button" class="btn secondary small" data-copy-all="apa">Копировать все: APA</button>
        <button type="button" class="btn secondary small" data-copy-all="gost">Копировать все: ГОСТ</button>
        <button type="button" class="btn secondary small" data-copy-all="bibtex">Копировать все: BibTeX</button>
        <button type="button" class="btn secondary small" data-download-bib>Скачать .bib</button>
      </div>
      <div class="row-list">${rows.map(r => {
        const year = r.publication_date ? r.publication_date.slice(0, 4) : '';
        const meta = [r.authors, [r.journal_name, year].filter(Boolean).join(', '), r.doi ? 'doi:' + r.doi : ''].filter(Boolean).join(' — ');
        return `<div class="row-item">
          <div class="row-main">
            <a class="row-title" href="${escapeHtml(r.article_url || (r.doi ? 'https://doi.org/' + r.doi : '#'))}" target="_blank" rel="noopener">${escapeHtml(r.title)}</a>
            <div class="row-meta">${escapeHtml(meta)}</div>
          </div>
          <div class="row-actions">
            <button type="button" class="link-btn" data-copy-one="${r.id}">Копировать ГОСТ</button>
            <button type="button" class="link-btn danger" data-unsave="${r.id}">Убрать</button>
          </div>
        </div>`;
      }).join('')}</div>`;
    body.querySelectorAll('[data-copy-all]').forEach(b => b.addEventListener('click', () => copyWithFeedback(b, bibliography(rows, b.dataset.copyAll))));
    body.querySelector('[data-download-bib]').addEventListener('click', () => downloadText('dereksci.bib', bibliography(rows, 'bibtex'), 'application/x-bibtex'));
    body.querySelectorAll('[data-copy-one]').forEach(b => b.addEventListener('click', () => {
      const r = rows.find(x => x.id === b.dataset.copyOne);
      if (r) copyWithFeedback(b, citeGOST(r));
    }));
    body.querySelectorAll('[data-unsave]').forEach(b => b.addEventListener('click', async () => {
      b.disabled = true;
      try {
        await dbq(db.from('saved_articles').delete().eq('user_id', currentUser.id).eq('article_id', b.dataset.unsave));
        savedIds.delete(b.dataset.unsave);
        renderSavedPanel(panel);
      } catch (e) {
        b.disabled = false;
        alert(tr('Не удалось убрать статью. Попробуйте ещё раз.'));
      }
    }));
  }
  panel.querySelector('.loading').replaceWith(body);
}

// ---------- история поиска ----------

async function renderHistoryPanel(panel) {
  panel.innerHTML = `${panelHead('История поиска', 'Запросы сохраняются автоматически, пока вы вошли в учётную запись. Хранятся последние 200.')}<div class="loading">Загрузка…</div>`;
  let rows;
  try {
    rows = await loadHistory(200);
  } catch (e) {
    panel.querySelector('.loading').replaceWith(errorBox(e, 'историю поиска', () => renderHistoryPanel(panel)));
    return;
  }
  if (!panel.isConnected) return;
  const body = document.createElement('div');
  if (!rows.length) {
    body.innerHTML = '<div class="empty-note">История пуста. Выполните поиск — запрос появится здесь.</div>';
  } else {
    body.innerHTML = `
      <div class="toolbar"><span class="spacer"></span><button type="button" class="link-btn danger" data-clear-history>Очистить историю</button></div>
      <div class="row-list">${rows.map(h => {
        const filters = historyFiltersText(h.filters);
        return `<div class="row-item">
          <div class="row-main">
            <a class="row-title" href="${escapeHtml(historyHref(h))}" data-history="${h.id}">${escapeHtml(h.query || 'Без запроса')}</a>
            <div class="row-meta">${[filters ? escapeHtml(filters) : '', h.result_count != null ? `Найдено: ${h.result_count}` : '', escapeHtml(formatDateTime(h.created_at))].filter(Boolean).map(x => `<span>${x}</span>`).join(' · ')}</div>
          </div>
          <div class="row-actions"><button type="button" class="link-btn danger" data-del-history="${h.id}">Удалить</button></div>
        </div>`;
      }).join('')}</div>`;
    bindHistoryLinks(body, rows);
    body.querySelectorAll('[data-del-history]').forEach(b => b.addEventListener('click', async () => {
      b.disabled = true;
      try {
        await dbq(db.from('search_history').delete().eq('id', Number(b.dataset.delHistory)));
        b.closest('.row-item').remove();
        if (!body.querySelector('.row-item')) renderHistoryPanel(panel);
      } catch (e) {
        b.disabled = false;
      }
    }));
    body.querySelector('[data-clear-history]').addEventListener('click', async () => {
      if (!confirm(tr('Удалить всю историю поиска?'))) return;
      try {
        await dbq(db.from('search_history').delete().eq('user_id', currentUser.id));
        renderHistoryPanel(panel);
      } catch (e) {
        alert(tr('Не удалось очистить историю. Попробуйте ещё раз.'));
      }
    });
  }
  panel.querySelector('.loading').replaceWith(body);
}

// ---------- организация ----------

async function renderOrgPanel(panel) {
  panel.innerHTML = `${panelHead('Организация', 'Код приглашения связывает учётную запись с кабинетом школы, вуза или другой организации. Права куратора или администратора предоставляются отдельно.')}
    <div class="org-list"><div class="loading">Загрузка…</div></div>
    <form novalidate style="margin-top:18px">
      <div class="form-grid">
        <label class="field" for="joinCode"><span>Код приглашения</span><input id="joinCode" autocomplete="off" maxlength="32" spellcheck="false" required></label>
      </div>
      <div class="form-actions"><button type="submit" class="btn">Присоединиться</button></div>
      <div class="form-msg panel-msg" hidden></div>
    </form>`;
  const listBox = panel.querySelector('.org-list');
  const loadList = async () => {
    try {
      const rows = await dbq(db.from('organization_members').select('role, joined_at, organization:organizations(name)').order('joined_at'));
      listBox.innerHTML = rows.length
        ? `<div class="row-list">${rows.map(r => `<div class="row-item"><div class="row-main">
            <strong>${escapeHtml(r.organization?.name || '—')}</strong>
            <div class="row-meta"><span>${escapeHtml(ORG_ROLES[r.role] || r.role)}</span> · <span>${escapeHtml(formatDateTime(r.joined_at))}</span></div>
          </div></div>`).join('')}</div>`
        : '<div class="empty-note">Учётная запись не связана ни с одной организацией.</div>';
    } catch (e) {
      listBox.innerHTML = '';
      listBox.append(errorBox(e, 'список организаций', loadList));
    }
  };
  loadList();
  const form = panel.querySelector('form');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const code = $('joinCode').value.trim();
    if (!code) { $('joinCode').focus(); return; }
    const btn = form.querySelector('[type="submit"]');
    btn.disabled = true;
    const { data, error } = await db.rpc('join_organization', { p_code: code });
    btn.disabled = false;
    if (error) {
      panelMessage(panel, error.code === 'P0002' ? 'Код не найден. Проверьте его и попробуйте ещё раз.' : 'Не удалось присоединиться. Попробуйте ещё раз.', 'bad');
      return;
    }
    form.reset();
    panelDirty = false;
    panelMessage(panel, `Организация: ${data}`, 'ok');
    loadList();
  });
}

// ---------- вход и безопасность ----------

function renderSecurityPanel(panel) {
  const accepted = currentProfile.terms_accepted_at;
  panel.innerHTML = `${panelHead('Вход и безопасность', '')}
    <div class="form-grid">
      <div class="field wide"><span>Электронная почта</span><div>${escapeHtml(currentUser.email || '')}</div>
        <small>Используется для входа и восстановления доступа. Другим пользователям не видна.</small></div>
      ${accepted ? `<div class="field wide"><span>Условия использования</span><div>${escapeHtml(`Условия использования приняты ${formatDateTime(accepted)}`)}</div>
        <small><a href="/terms" target="_blank" rel="noopener">Условия использования</a> · <a href="/privacy" target="_blank" rel="noopener">Политика конфиденциальности</a></small></div>` : ''}
    </div>
    <form novalidate style="margin-top:20px">
      <h3 style="margin:0 0 10px; font-size:15px; color:var(--navy)">Сменить пароль</h3>
      <div class="form-grid">
        <label class="field" for="newPass"><span>Новый пароль</span><input type="password" id="newPass" autocomplete="new-password" minlength="8" required><small>Не короче 8 символов.</small></label>
      </div>
      <div class="form-actions">
        <button type="submit" class="btn">Сменить пароль</button>
        <button type="button" class="btn secondary" data-signout>Выйти из учётной записи</button>
      </div>
      <div class="form-msg panel-msg" hidden></div>
    </form>`;
  panel.querySelector('[data-signout]').addEventListener('click', signOut);
  const form = panel.querySelector('form');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const pass = $('newPass').value;
    if (pass.length < 8) { panelMessage(panel, 'Пароль слишком простой: нужно не меньше 8 символов.', 'bad'); return; }
    const btn = form.querySelector('[type="submit"]');
    btn.disabled = true;
    const { error } = await db.auth.updateUser({ password: pass });
    btn.disabled = false;
    if (error) { panelMessage(panel, authErrorText(error), 'bad'); return; }
    form.reset();
    panelDirty = false;
    panelMessage(panel, 'Пароль изменён.', 'ok');
  });
}

// ---------- Навигация и URL ----------

function stateToUrl(view) {
  const p = new URLSearchParams();
  if (view === 'journals') p.set('view', 'journals');
  else if (view === 'account') { p.set('view', 'account'); if (state.accountTab) p.set('tab', state.accountTab); }
  else if (view === 'author') { if (state.orcid) p.set('orcid', state.orcid); else p.set('author', state.author); }
  else {
    if (state.q) p.set('q', state.q);
    if (state.list) p.set('list', state.list);
    if (state.fields.length) p.set('field', state.fields.join(','));
    state.publishers.forEach(x => p.append('pub', x));
    if (state.journals.length) p.set('journal', state.journals.join(','));
    if (state.from) p.set('from', state.from);
    if (state.to) p.set('to', state.to);
    if (state.byAuthor) p.set('by', state.byAuthor);
    if (![...p.keys()].length) p.set('q', '');
    if (state.page > 1) p.set('page', state.page);
  }
  return '?' + p.toString();
}

function readUrl() {
  const p = new URLSearchParams(location.search);
  const num = (k) => (p.get(k) ? parseInt(p.get(k), 10) || null : null);
  state.q = p.get('q') || '';
  state.list = KOKSNVO_LISTS.includes(num('list')) ? num('list') : null;
  state.fields = (p.get('field') || '').split(',').filter(Boolean);
  state.publishers = p.getAll('pub').filter(Boolean);
  state.journals = (p.get('journal') || '').split(',').filter(Boolean);
  state.from = num('from');
  state.to = num('to');
  state.byAuthor = (p.get('by') || '').trim() || null;
  state.page = num('page') || 1;
  state.accountTab = p.get('tab') || null;
  state.author = p.get('author') || null;
  state.orcid = (p.get('orcid') || '').match(ORCID_RE)?.[1]?.toUpperCase() || null;
  if (state.author || state.orcid) return 'author';
  if (p.get('view') === 'journals') return 'journals';
  if (p.get('view') === 'account' && ACCOUNTS_ENABLED) return 'account';
  return [...p.keys()].length ? 'search' : 'home';
}

function render(view) {
  qHome.value = qInput.value = state.q;
  $('authorFilterInput').value = state.byAuthor || '';
  renderListChips();
  renderFilters();
  syncYearUI();
  if (view === 'home') {
    homeView.hidden = false;
    appView.hidden = true;
    renderSelectBar();
    document.title = 'DerekSci';
    return;
  }
  homeView.hidden = true;
  appView.hidden = false;
  const isSearch = view === 'search';
  searchView.hidden = !isSearch;
  journalsView.hidden = view !== 'journals';
  authorView.hidden = view !== 'author';
  accountView.hidden = view !== 'account';
  renderSelectBar();
  tabSearch.classList.toggle('active', isSearch);
  tabJournals.classList.toggle('active', view === 'journals');
  if (view === 'author') {
    document.title = `${state.orcid || state.author} — DerekSci`;
    if (state.orcid) loadOrcid(); else loadAuthor();
  } else if (view === 'account') {
    document.title = 'Личный кабинет — DerekSci';
    renderAccount();
  } else if (isSearch) {
    document.title = state.q ? `${state.q} — DerekSci` : 'DerekSci';
    runSearch();
  } else {
    document.title = 'Журналы — DerekSci';
    if (!profilesLoaded) loadJournalProfiles();
  }
}

function navigate(view, { replace = false, keepScroll = false } = {}) {
  const url = view === 'home' ? location.pathname : stateToUrl(view);
  if (replace) history.replaceState(null, '', url);
  else history.pushState(null, '', url);
  render(view);
  if (!keepScroll) window.scrollTo(0, 0);
}

function refine() {
  state.page = 1;
  navigate('search', { replace: true, keepScroll: true });
}

const ORCID_RE = /(\d{4}-\d{4}-\d{4}-\d{3}[\dX])/i;

function go() {
  const m = state.q.match(ORCID_RE);
  if (m) {
    state.orcid = m[1].toUpperCase();
    state.author = null;
    state.q = '';
    navigate('author');
    return;
  }
  state.page = 1;
  navigate('search');
}

function selectJournalFilter(id) {
  state.journals = id ? [id] : [];
  state.fields = [];
  state.publishers = [];
  const j = journals.find(x => x.id === id);
  if (j && state.list && j.koksnvo_list !== state.list) state.list = null;
  go();
}

function formatDate(iso) {
  if (!iso) return 'ещё не запускался';
  return new Date(iso).toLocaleString(localeCode(), { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function renderJournalProfiles() {
  const shown = journalTabFields.length
    ? journalProfilesData.filter(p => p.fields.some(f => journalTabFields.includes(f)))
    : journalProfilesData;
  $('journalsCount').textContent = journalTabFields.length
    ? `Показано ${shown.length} из ${journalProfilesData.length}`
    : `${journalProfilesData.length} ${plural(journalProfilesData.length, 'журнал', 'журнала', 'журналов')}`;
  multiSelects.forEach(m => m.render());
  journalProfilesEl.innerHTML = shown.length ? shown.map(p => `
      <div class="profile-card">
        <div class="profile-discipline">${escapeHtml(p.discipline || 'Отрасль не указана')}</div>
        ${p.fields.some(f => f !== 'other') ? `<div class="field-tags">${p.fields.filter(f => f !== 'other').map(f => `<span>${escapeHtml(fieldLabel(f))}</span>`).join('')}</div>` : ''}
        <h3><a href="${escapeHtml(p.base_url)}" target="_blank" rel="noopener">${escapeHtml(p.name)}</a></h3>
        <div class="profile-publisher">${escapeHtml(p.publisher || 'Издатель не указан')}</div>
        <div class="stat-grid">
          <div class="stat"><span class="stat-label">ISSN печ.</span><span class="stat-value">${escapeHtml(p.issn_print || '—')}</span></div>
          <div class="stat"><span class="stat-label">ISSN онлайн</span><span class="stat-value">${escapeHtml(p.issn_online || '—')}</span></div>
          <div class="stat"><span class="stat-label">Тип источника</span><span class="stat-value">${escapeHtml(p.source_type || '—')}</span></div>
          <div class="stat"><span class="stat-label">КОКСНВО</span><span class="stat-value">${p.koksnvo_list ? koksnvoLabel(p.koksnvo_list) : 'не в перечне'}</span></div>
          <div class="stat"><span class="stat-label">Платформа</span><span class="stat-value">${escapeHtml(p.platform || '—')}</span></div>
          <div class="stat"><span class="stat-label">Язык</span><span class="stat-value">${escapeHtml(p.language || '—')}</span></div>
          <div class="stat"><span class="stat-label">Открытый доступ</span><span class="stat-value">${p.open_access ? 'Да' : 'Нет'}</span></div>
          <div class="stat"><span class="stat-label">Статей собрано</span><span class="stat-value">${p.article_count}</span></div>
          <div class="stat"><span class="stat-label">Обновлено</span><span class="stat-value">${p.oai_endpoint ? formatDate(p.last_crawled_at) : 'нет OAI-PMH'}</span></div>
        </div>
        ${p.koksnvo_order ? `<div class="profile-publisher" style="margin-top:-6px;">${escapeHtml(p.koksnvo_order)}</div>` : ''}
        ${p.harvest_error ? `<div class="profile-publisher" style="margin-top:-6px;">Ошибка харвеста: ${escapeHtml(p.harvest_error)}</div>` : ''}
        <div class="links">
          ${p.oai_endpoint ? `<a class="icon-link" href="${escapeHtml(p.oai_endpoint)}?verb=Identify" target="_blank" rel="noopener">OAI-PMH endpoint <i data-lucide="external-link" aria-hidden="true"></i></a>` : ''}
          <a class="icon-link" href="/journal/${p.id}">Страница журнала <i data-lucide="arrow-right" aria-hidden="true"></i></a>
          <a href="#" class="show-articles icon-link" data-id="${p.id}">Показать статьи этого журнала <i data-lucide="arrow-right" aria-hidden="true"></i></a>
        </div>
      </div>
    `).join('') : '<div class="empty">Нет журналов этого направления.</div>';
  if (window.lucide) window.lucide.createIcons({ root: journalProfilesEl });
  journalProfilesEl.querySelectorAll('.show-articles').forEach(a => {
    a.addEventListener('click', (e) => { e.preventDefault(); selectJournalFilter(a.dataset.id); });
  });
}

async function loadJournalProfiles() {
  journalProfilesEl.innerHTML = '<div class="loading">Загрузка профилей…</div>';
  try {
    const profiles = await sb('/rest/v1/rpc/journal_profiles', { method: 'POST', body: JSON.stringify({}) });
    journalProfilesData = profiles.map(p => ({ ...p, fields: journalFields(p.discipline) }));
    profilesLoaded = true;
    renderJournalProfiles();
  } catch (e) {
    showError(journalProfilesEl, e, 'список журналов', loadJournalProfiles);
  }
}


$('homeForm').addEventListener('submit', (e) => { e.preventDefault(); state.q = qHome.value.trim(); go(); });
function setHomeSearchMode(mode) {
  const authors = mode === 'authors';
  $('homeDocsTab').classList.toggle('active', !authors);
  $('homeAuthorsTab').classList.toggle('active', authors);
  $('homeDocsTab').setAttribute('aria-selected', String(!authors));
  $('homeAuthorsTab').setAttribute('aria-selected', String(authors));
  $('homeSearchLabel').textContent = authors ? 'Поиск авторов' : 'Поиск статей';
  $('homeScopeText').textContent = authors ? 'Имя автора или ORCID iD' : 'Название, аннотация, ключевые слова';
  qHome.placeholder = authors ? 'Введите имя автора или ORCID iD' : 'Введите тему, название статьи или ключевые слова';
  qHome.focus();
}
$('homeDocsTab').addEventListener('click', () => setHomeSearchMode('documents'));
$('homeAuthorsTab').addEventListener('click', () => setHomeSearchMode('authors'));
$('authorSearchLink').addEventListener('click', () => setHomeSearchMode('authors'));
$('topForm').addEventListener('submit', (e) => { e.preventDefault(); state.q = qInput.value.trim(); go(); });
setupFilters();
setupSidebar();
setupJournalTabFilter();
setupAuthorFilter();
setupSelection();
setupAuth();
$('logoLink').addEventListener('click', (e) => { e.preventDefault(); navigate('home'); });
$('homeJournalsLink').addEventListener('click', (e) => { e.preventDefault(); navigate('journals'); });
tabSearch.addEventListener('click', () => go());
tabJournals.addEventListener('click', () => navigate('journals'));
window.addEventListener('popstate', () => render(readUrl()));

renderYearLinks();
journalsReady = loadJournals().catch(() => { eyebrowEl.textContent = 'Не удалось загрузить каталог'; });
const initialView = readUrl();
render(initialView);
if (window.lucide) window.lucide.createIcons();
initLanguage();
setupSurvey();
loadVisitCounter();
if (initialView === 'home') qHome.focus();
