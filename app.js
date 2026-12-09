// Единая конфигурация сайта франшизы Subtitle Factory KZ (SSOT из franchise_model_summary.json)
const SITE_CONFIG = {
  whatsappPhone: "77010271177",
  showcaseUrl: "https://subtitle-factory-kz.web.app/",
  franchiseeNotebookUrl: "https://notebooklm.google.com/notebook/068f7a90-0953-4469-ac7f-357c07fafd1f",
  investorNotebookUrl: "https://notebooklm.google.com/notebook/7cd3bb3c-923d-4844-a5b2-2032f167cab8",
  avgRetailReel: 2400,
  taxRate: 0.04,
  ipSocialMonthly: 22000,
  packages: {
    agent: {
      id: "agent",
      pauschal: 350000,
      hqShare: 35 / 100,
      hqUnit: 840,
      marginUnit: 1560,
      marginPct: 65,
      minReels: 0,
      planReels: 80,
      adOpex: 20000
    },
    city: {
      id: "city",
      pauschal: 950000,
      hqShare: 0.30,
      hqUnit: 720,
      marginUnit: 1680,
      marginPct: 70,
      minReels: 120,
      planReels: 180,
      adOpex: 55000
    },
    master: {
      id: "master",
      pauschal: 2500000,
      hqShare: 0.25,
      hqUnit: 600,
      marginUnit: 1800,
      marginPct: 75,
      minReels: 250,
      planReels: 400,
      adOpex: 160000
    }
  }
};

const I18N = {
  ru: {
    navModel: "Модель",
    navPackages: "Пакеты",
    navCalc: "Калькулятор",
    navStart: "Старт",
    navFaq: "FAQ",
    btnBookCity: "Забронировать город",
    heroEyebrow: "Пилот первой волны • 3–5 партнёров РК",
    heroTitle: 'Запустите представительство локализации видео <span class="gold">RU ↔ KK</span> с маржой <span class="mint">65–75%</span>',
    heroDesc: "Вы продаёте бизнесу перевод, субтитры и студийную озвучку роликов в вашем городе или нише — всю производственную часть, контроль 18 казахских букв и выдачу ≤ 25 МБ закрывает Центр под ключ.",
    bMargin: "Маржа партнёра 65–75%",
    bPayback: "Окупаемость 3–5 мес",
    bStart: "Старт за 3 дня",
    bHq: "100% производство в Центре",
    ctaWhatsapp: "Забронировать город в WhatsApp",
    ctaMentor: "Открыть ИИ-наставника франчайзи",
    chipMarginVal: "от 1 560 ₸",
    chipMarginLbl: "Ваша маржа с 1 ролика (при чеке 2 400 ₸)",
    chipSlaVal: "10–15 мин",
    chipSlaLbl: "Готовность бесплатного теста 0 ₸ для клиента",
    modelEyebrow: "Архитектура Hub-and-Spoke",
    modelTitle: "Франшиза продаж + Центральное производство",
    modelDesc: "Вам не нужно нанимать переводчиков, дикторов и монтажников или разбираться в сложной технике. Вы держите отношения с клиентами и забираете основную прибыль.",
    rolePartnerTitle: "Что делаете вы (Партнёр)",
    rolePartnerList: [
      "Привлекаете бизнес в городе или своей нише через бесплатный тест 1 ролика (0 ₸)",
      "Принимаете оплату на своё ИП или ТОО по единым розничным ценам (РРЦ от 2 400 ₸/Reel)",
      "За 2 минуты пересылаете клиенту таблицу перевода на согласование смысла перед выпуском",
      "Сдаёте готовый ролик и переводите клиента на ежемесячную подписку"
    ],
    roleHqTitle: "Что закрывает Центр под ключ",
    roleHqList: [
      "Полный цикл перевода, укладки титров и студийной озвучки поверх 10% или 0% фона",
      "Железный контроль всех 18 казахских букв (ӘәІіҢңҒғҮүҰұҚқӨөҺһ) без квадратов",
      "Оптимизация веса ≤ 25 МБ (идеально для WhatsApp и таргета) и единый контроль качества",
      "Ведение словаря терминов каждого клиента и соблюдение сроков SLA (до 24 часов)"
    ],
    nichesEyebrow: "Спрос на рынке Казахстана",
    nichesTitle: "5 горячих ниш, где бизнес теряет до 40–50% заявок без казахского видео",
    nichesDesc: "Пакет из 10 роликов за 24 000 ₸ окупается вашему клиенту буквально с первой продажи.",
    btnLiveShowcase: "Посмотреть живую витрину «До / После»",
    niches: [
      { id: "mebel", tab: "Мебель / Kaspi", pain: "Автотитры перекрывают диваны и ценники, а казахские буквы ломаются — регионы уходят к конкурентам.", solution: "Компактные нижние титры, 18 казахских букв и чистый звук шоурума поверх 10% фона.", roi: "Средний чек 120 000 ₸ → пакет 24 000 ₸ окупается с 1 проданного стола или комплекта." },
      { id: "clinic", tab: "Клиники и врачи", pain: "Пациенты не доверяют медицинской рекламе на одном языке и боятся непонятных терминов.", solution: "Перевод с проверкой врачебной терминологии до сборки и тёплой дикторской подачей.", roi: "Чек 350 000–850 000 ₸ → 1 пациент перекрывает весь пакет более чем в 10 раз." },
      { id: "auto", tab: "Авто и детейлинг", pain: "Сложно передать атмосферу обзора авто при дубляже — звук мотора и драйв пропадают.", solution: "Озвучка поверх 10% оригинального фона с сохранением звука двигателя и салона.", roi: "Чек от 150 000 ₸ → окупается с 1 услуги детейлинга или обращения." },
      { id: "realty", tab: "Юристы / Недвижимость", pain: "Переводчики ошибаются в юридических и строительных терминах, портя репутацию эксперта.", solution: "Персональный словарь бренда + обязательная 2-минутная сверка текста перед выпуском.", roi: "Комиссия от 150 000 ₸ → пакет окупается менее чем с 0.2 сделки." },
      { id: "school", tab: "Онлайн-школы", pain: "Запись курса заново на казахском стоит миллионы тенге и занимает месяцы.", solution: "Локализация уроков и вебинаров под ключ по тарифу 1 500 ₸/мин с точностью терминов.", roi: "Курс за 45 000 ₸ → 60-минутный курс окупается всего с 2 учеников нового потока." }
    ],
    pkgEyebrow: "Форматы участия",
    pkgTitle: "3 пакета входа с прозрачной маржой до 75%",
    pkgDesc: "Опт считается от базового хит-тарифа сайта (10 Reels = 24 000 ₸, или 2 400 ₸ за ролик).",
    upgradeNote: "<strong>Гарантия апгрейда:</strong> начните с «Агент-Старт» (350 000 ₸) — в течение первых 6 месяцев ваш взнос полностью засчитывается при переходе на эксклюзив города или мегаполиса.",
    packages: [
      { key: "agent", name: "Агент-Старт", territory: "Без эксклюзива (SMM-агентства, таргетологи, мобилографы)", pauschal: "350 000 ₸", opt: "840 ₸ (35%)", margin: "1 560 ₸ (65%)", quota: "Нет (0 Reels)", plan: "80 Reels (5 кл.)", profit: "75 120 / 117 120 ₸", payback: "4.66 / 2.99 мес", hit: false },
      { key: "city", name: "Городской Партнёр", territory: "Эксклюзив на 1 город РК (кроме Алматы, Астаны, Шымкента)", pauschal: "950 000 ₸", opt: "720 ₸ (30%)", margin: "1 680 ₸ (70%)", quota: "120 Reels / мес (с 4 мес)", plan: "180 Reels (12 кл.)", profit: "208 120 / 285 120 ₸", payback: "4.56 / 3.33 мес", hit: true },
      { key: "master", name: "Мастер-Мегаполис", territory: "Эксклюзив на Алматы, Астану, Шымкент или целую нишу", pauschal: "2 500 000 ₸", opt: "600 ₸ (25%)", margin: "1 800 ₸ (75%)", quota: "250 Reels / мес (с 4 мес)", plan: "400 Reels (25 кл.)", profit: "499 600 / 681 600 ₸", payback: "5.00 / 3.67 мес", hit: false }
    ],
    lblOpt: "Опт Центра / Reel",
    lblMargin: "Ваша маржа / Reel",
    lblQuota: "Мин. квота",
    lblPlan: "Плановый поток",
    lblNet: "Чистыми/мес (ИП / Аг.)",
    lblPayback: "Окупаемость (ИП / Аг.)",
    btnChoosePkg: "Выбрать пакет",
    hitLabel: "ХИТ ВЫБОР",
    calcEyebrow: "Интерактивный калькулятор",
    calcTitle: "Посчитайте вашу чистую прибыль и срок окупаемости",
    calcDesc: "Переключайте пакет, ваш текущий статус (действующее агентство со своей базой или старт с нуля) и объём роликов в месяц.",
    lblPkgSelect: "1. Выберите пакет",
    lblProfileSelect: "2. Ваш старт",
    profileAgency: "Действующее агентство",
    profileNewbie: "Старт с нуля (новый ИП)",
    lblVolume: "3. Объём продаж в месяц (по среднему чеку 2 400 ₸/Reel)",
    resRev: "Выручка от клиентов",
    resRevSub: "По базовому чеку 2 400 ₸",
    resOpt: "Опт Центру + Налог 4%",
    resNet: "Ваша чистая прибыль",
    resPayback: "Окупаемость взноса",
    flowEyebrow: "Операционный стандарт",
    flowTitle: "4 простых шага заказа и запуск за 3 дня",
    flowDesc: "Безотказный лид-магнит «Бесплатный тест 1 ролика за 15 минут» делает первую продажу уже на 3-й день обучения.",
    steps: [
      { t: "Бриф и закрепление клиента", d: "Регистрируете клиента в общем реестре, присылаете ссылку на видео, язык (RU↔KK), голос и термины." },
      { t: "Таблица текста за 5 мин – 4 ч", d: "Центр готовит точный перевод и отправляет вам таблицу «Таймкод | Оригинал | Перевод»." },
      { t: "Согласование с клиентом (2 мин)", d: "Клиент подтверждает термины до сборки — 0% споров по смыслу и качеству." },
      { t: "Готовый ролик ≤ 25 МБ", d: "Сдаёте видео клиенту (тест — 10–15 мин, пакет 10 Reels — до 24 ч) и продаёте подписку на месяц." }
    ],
    kitEyebrow: "Стартовый набор партнёра",
    kitTitle: "Что вы получаете в первый день подключения",
    kitCards: [
      { t: "ИИ-Наставник 24/7 для партнёров", d: "Закрытая партнёрская база знаний с ответами на возражения, калькулятором выгоды клиента и разбором 5 ниш." },
      { t: "Скрипты продаж RU + ҚАЗ", d: "Готовые сообщения для WhatsApp, переписок и дожима под мебельные шоурумы, клиники и онлайн-школы." },
      { t: "Защита клиентов в реестре", d: "Приведённые вами клиенты закрепляются за вами по договору; перехват внутри сети запрещён." },
      { t: "Честные правила и РРЦ", d: "Запрет демпинга ниже 2 400 ₸/Reel защищает маржу каждого партнёра от ценовых войн." }
    ],
    faqEyebrow: "Частые вопросы",
    faqTitle: "Честные ответы до подписания договора",
    faqs: [
      { q: "Почему мне выгоднее работать с Центром, чем делать переводы самому в CapCut?", a: "Вручную 10 роликов с проверкой 18 казахских букв, сведением голоса поверх 10% фона и сжатием до 25 МБ занимают 5–7 часов и требуют переводчика и монтажёра. С нами вы тратите 5 минут на коммуникацию и оставляете себе 65–75% маржи (1 560–1 800 ₸ с ролика)." },
      { q: "Не уйдут ли мои клиенты напрямую на сайт subtitle-factory-kz.web.app?", a: "На сайте действуют единые розничные цены (24 000 ₸ за 10 Reels), а все заведённые вами в реестр клиенты закрепляются за вами договором. В эксклюзивном городе входящие лиды также передаются городскому партнёру." },
      { q: "Как оформляются отношения в Казахстане?", a: "На время регистрации товарного знака в НИИС заключается законный смешанный Лицензионно-агентский договор (передача ноу-хау + оптовое производство), который затем переводится в официальный договор КПЛ без доплат." },
      { q: "Какие документы я выдаю своим клиентам?", a: "Вы принимаете оплату от клиентов на своё ИП или ТОО и выдаёте им свои закрывающие документы (АВР/ЭСФ), а с Центром рассчитываетесь по оптовому договору." },
      { q: "Что если в моём городе уже есть Агент-Старт?", a: "В тарифе Агент-Старт нет эксклюзива, но действует запрет демпинга и закрепление клиентов в реестре. Если хотите закрыть город под себя — выбирайте Городской Партнёр." },
      { q: "Как быстро я выйду на первую продажу?", a: "Обучение занимает 2 дня, а на 3-й день вы отправляете 2 бесплатных тестовых ролика своим клиентам — после демонстрации их видео на казахском покупка пакета за 24 000 ₸ происходит сразу." },
      { q: "Кто отвечает, если клиенту не понравился перевод специфического термина?", a: "Перед финальной сборкой Центр выдаёт вам таблицу текста на 2-минутную сверку с клиентом и ведёт персональный словарь бренда — все правки вносятся до выпуска." },
      { q: "Как устроено производство внутри Центра?", a: "Вся производственная и техническая часть полностью закрыта на защищённой централизованной платформе Центра, чтобы вы не тратили время на техническую рутину и фокусировались только на продажах и доходе." }
    ],
    ctaEyebrow: "Пилот первой волны • Ограничено 3–5 местами",
    ctaTitle: "Забронируйте город или нишу и проверьте продукт на 1 клиенте бесплатно",
    ctaDesc: "Выберите ваш город и пакет — сформируется готовое сообщение в WhatsApp руководителю сети.",
    phName: "Ваше имя",
    phCity: "Ваш город (например, Караганда, Шымкент, Алматы)",
    btnSendWa: "Отправить заявку в WhatsApp",
    footerCopy: "© 2026 Subtitle Factory KZ • Франшиза продаж и локализации видео RU ↔ KK",
    footerShowcase: "Клиентская витрина",
    footerFranchisee: "ИИ-Наставник партнёра",
    footerInvestor: "Для инвесторов: Data Room"
  },
  kk: {
    navModel: "Модель",
    navPackages: "Пакеттер",
    navCalc: "Калькулятор",
    navStart: "Іске қосу",
    navFaq: "Сұрақтар",
    btnBookCity: "Қаланы брондау",
    heroEyebrow: "Бірінші толқын пилоты • ҚР 3–5 серіктес",
    heroTitle: 'Өз қалаңызда <span class="gold">RU ↔ KK</span> видео локализация өкілдігін <span class="mint">65–75%</span> маржамен ашыңыз',
    heroDesc: "Сіз өз қалаңызда немесе салаңызда бизнеске аударма, субтитр және студиялық дауыстауды сатасыз — ал бүкіл өндірісті, 18 қазақ әрпін бақылауды және ≤ 25 МБ дайын видеоны Орталық толық өз мойнына алады.",
    bMargin: "Серіктес маржасы 65–75%",
    bPayback: "Ақталуы 3–5 ай",
    bStart: "3 күнде іске қосу",
    bHq: "100% өндіріс Орталықта",
    ctaWhatsapp: "WhatsApp-та қаланы брондау",
    ctaMentor: "Франчайзи ИИ-тәлімгерін ашу",
    chipMarginVal: "1 560 ₸-ден",
    chipMarginLbl: "1 роликтен таза маржаңыз (орташа чек 2 400 ₸)",
    chipSlaVal: "10–15 мин",
    chipSlaLbl: "Клиентке 0 ₸ тегін тест дайындау уақыты",
    modelEyebrow: "Hub-and-Spoke архитектурасы",
    modelTitle: "Сату франшизасы + Орталық өндіріс",
    modelDesc: "Аудармашы, диктор немесе монтажшы жалдаудың және техникалық жұмысқа бас қатырудың қажеті жоқ. Сіз клиентпен байланыс ұстап, негізгі табысты өзіңізге қалдырасыз.",
    rolePartnerTitle: "Сіз не істейсіз (Серіктес)",
    rolePartnerList: [
      "1 роликті тегін тест (0 ₸) арқылы өз қалаңыздағы бизнесті тартасыз",
      "Бірыңғай бөлшек бағамен (2 400 ₸/Reel бастап) өз ЖК немесе ЖШС-ға төлем қабылдайсыз",
      "Шығарар алдында 2 минут ішінде клиентке аударма кестесін тексертіп бекітесіз",
      "Дайын роликті тапсырып, клиентті ай сайынғы жазылымға ауыстырасыз"
    ],
    roleHqTitle: "Орталық нені толық жабады",
    roleHqList: [
      "10% немесе 0% фон үстінен аударма, субтитр және таза студиялық дауыстаудың толық циклі",
      "Барлық 18 қазақ әрпін (ӘәІіҢңҒғҮүҰұҚқӨөҺһ) квадратсыз 100% мінсіз бақылау",
      "WhatsApp пен таргетке ыңғайлы ≤ 25 МБ салмаққа келтіру және бірыңғай сапа бақылауы",
      "Әр брендтің терминдер сөздігін жүргізу және SLA мерзімін сақтау (24 сағатқа дейін)"
    ],
    nichesEyebrow: "Қазақстан нарығындағы сұраныс",
    nichesTitle: "Қазақша видеосыз өтінімдердің 40–50%-ын жоғалтатын 5 негізгі сала",
    nichesDesc: "24 000 ₸ тұратын 10 ролик пакеті клиентіңізге алғашқы 1 сатылымнан-ақ ақталады.",
    btnLiveShowcase: "«Дейін / Кейін» тірі витринасын көру",
    niches: [
      { id: "mebel", tab: "Жиһаз / Kaspi", pain: "Автотитрлар диван мен бағаны жауып қалады, қазақ әріптері бұзылады — өңірлік сатылым жоғалады.", solution: "Төменгі жинақы титрлар, 18 қазақ әрпі және шоурумның 10% тірі дыбысы сақталады.", roi: "Орташа чек 120 000 ₸ → 24 000 ₸ пакет 1 сатылған үстелден ақталады." },
      { id: "clinic", tab: "Клиника мен дәрігерлер", pain: "Пациенттер тек бір тілдегі медициналық жарнамаға сенбейді, терминдерді түсінбейді.", solution: "Медициналық терминдерді алдын ала сөздікпен бекіту және сенімді дауыстау.", roi: "Чек 350 000–850 000 ₸ → 1 пациент пакет бағасын 10 еседен аса ақтайды." },
      { id: "auto", tab: "Авто және детейлинг", pain: "Дубляж кезінде көліктің атмосферасы мен қозғалтқыш дыбысы жоғалып кетеді.", solution: "Түпнұсқа дыбыстың 10%-ын қалдырып, таза қазақша дауыстау.", roi: "Чек 150 000 ₸ бастап → 1 қызметтен толық ақталады." },
      { id: "realty", tab: "Заңгерлер / Жылжымайтын мүлік", pain: "Қарапайым аудармашылар заң және құрылыс терминдерінен қате жібереді.", solution: "Бренд сөздігі + шығарар алдында мәтінді клиентпен 2 минуттық міндетті тексеру.", roi: "Комиссия 150 000 ₸ бастап → 0.2 мәміледен-ақ ақталады." },
      { id: "school", tab: "Онлайн-мектептер", pain: "Курсты қазақша қайта түсіру миллиондаған теңге мен айларды алады.", solution: "Сабақтар мен вебинарларды 1 500 ₸/мин бағамен толық локализациялау.", roi: "Курс бағасы 45 000 ₸ → 60 минуттық курс бар болғаны 2 оқушыдан ақталады." }
    ],
    pkgEyebrow: "Қатысу форматтары",
    pkgTitle: "75%-ға дейін ашық маржасы бар 3 кіру пакеті",
    pkgDesc: "Көтерме баға сайттың негізгі хит-тарифынан есептеледі (10 Reels = 24 000 ₸, немесе 2 400 ₸/ролик).",
    upgradeNote: "<strong>Апгрейд кепілдігі:</strong> «Агент-Старт» (350 000 ₸) пакетінен бастаңыз — алғашқы 6 айда төленген жарнаңыз қала немесе мегаполис эксклюзивіне өткенде толық есептеледі.",
    packages: [
      { key: "agent", name: "Агент-Старт", territory: "Эксклюзивсіз (SMM-агенттіктер, таргетологтар, мобилографтар)", pauschal: "350 000 ₸", opt: "840 ₸ (35%)", margin: "1 560 ₸ (65%)", quota: "Жоқ (0 Reels)", plan: "80 Reels (5 кл.)", profit: "75 120 / 117 120 ₸", payback: "4.66 / 2.99 ай", hit: false },
      { key: "city", name: "Қалалық Серіктес", territory: "ҚР 1 қаласына эксклюзив (Алматы, Астана, Шымкенттен басқа)", pauschal: "950 000 ₸", opt: "720 ₸ (30%)", margin: "1 680 ₸ (70%)", quota: "120 Reels / ай (4-айдан)", plan: "180 Reels (12 кл.)", profit: "208 120 / 285 120 ₸", payback: "4.56 / 3.33 ай", hit: true },
      { key: "master", name: "Мастер-Мегаполис", territory: "Алматы, Астана, Шымкент немесе тұтас сала эксклюзиві", pauschal: "2 500 000 ₸", opt: "600 ₸ (25%)", margin: "1 800 ₸ (75%)", quota: "250 Reels / ай (4-айдан)", plan: "400 Reels (25 кл.)", profit: "499 600 / 681 600 ₸", payback: "5.00 / 3.67 ай", hit: false }
    ],
    lblOpt: "Орталық көтерме / Reel",
    lblMargin: "Сіздің маржаңыз / Reel",
    lblQuota: "Мин. квота",
    lblPlan: "Жоспарлы ағын",
    lblNet: "Таза табыс/ай (ЖК / Аг.)",
    lblPayback: "Ақталуы (ЖК / Аг.)",
    btnChoosePkg: "Пакетті таңдау",
    hitLabel: "ХИТ ТАҢДАУ",
    calcEyebrow: "Интерактивті калькулятор",
    calcTitle: "Ай сайынғы таза табысыңыз бен ақталу мерзімін есептеңіз",
    calcDesc: "Пакетті, ағымдағы статусыңызды (дайын базасы бар агенттік немесе нөлден бастау) және айлық ролик санын таңдаңыз.",
    lblPkgSelect: "1. Пакетті таңдаңыз",
    lblProfileSelect: "2. Бастау форматы",
    profileAgency: "Жұмыс істеп тұрған агенттік",
    profileNewbie: "Нөлден бастау (жаңа ЖК)",
    lblVolume: "3. Айлық сатылым көлемі (орташа чек 2 400 ₸/Reel)",
    resRev: "Клиенттерден түсім",
    resRevSub: "Негізгі чек 2 400 ₸ бойынша",
    resOpt: "Орталыққа көтерме + Салық 4%",
    resNet: "Сіздің таза табысыңыз",
    resPayback: "Жарнаның ақталуы",
    flowEyebrow: "Операциялық стандарт",
    flowTitle: "Тапсырыстың 4 қарапайым қадамы және 3 күнде старт",
    flowDesc: "«15 минутта 1 роликті тегін тест жасау» ұсынысы оқудың 3-ші күнінде-ақ алғашқы сатылымды әкеледі.",
    steps: [
      { t: "Бриф және клиентті бекіту", d: "Клиентті ортақ тізілімге тіркеп, видео сілтемесін, тілін (RU↔KK), дауысын және терминдерін жібересіз." },
      { t: "5 мин – 4 сағатта аударма кестесі", d: "Орталық дәл аударма жасап, сізге «Таймкод | Түпнұсқа | Аударма» кестесін жібереді." },
      { t: "Клиентпен келісу (2 мин)", d: "Клиент жинамас бұрын терминдерді растайды — мағына бойынша 0% дау." },
      { t: "Дайын ролик ≤ 25 МБ", d: "Клиентке видеоны тапсырасыз (тест — 10–15 мин, 10 Reels — 24 сағатқа дейін) және айлық жазылым сатасыз." }
    ],
    kitEyebrow: "Серіктестің старттық жиынтығы",
    kitTitle: "Қосылған бірінші күні не аласыз",
    kitCards: [
      { t: "Серіктестерге арналған 24/7 ИИ-Тәлімгер", d: "Қарсылықтармен жұмыс, клиент пайдасын есептеу және 5 сала талдауы бар жабық серіктестік білім базасы." },
      { t: "RU + ҚАЗ сату скрипттері", d: "Жиһаз дүкендеріне, клиникаларға және онлайн-мектептерге арналған дайын WhatsApp хабарламалары." },
      { t: "Тізілімде клиенттерді қорғау", d: "Сіз әкелген клиенттер келісімшартпен өзіңізге бекітіледі; желі ішінде тартып алуға тыйым салынады." },
      { t: "Әділ ережелер мен бірыңғай баға", d: "2 400 ₸/Reel-ден төмен демпингке тыйым салу әр серіктестің маржасын қорғайды." }
    ],
    faqEyebrow: "Жиі қойылатын сұрақтар",
    faqTitle: "Келісімшартқа қол қоймас бұрын адал жауаптар",
    faqs: [
      { q: "CapCut-та өзім аударғаннан гөрі Орталықпен жұмыс істеу неліктен тиімді?", a: "18 қазақ әрпін тексеріп, 10% фон үстінен дауыстап, 25 МБ-қа дейін сығу қолмен 10 роликке 5–7 сағат уақыт пен аудармашы-монтажшы жалақысын алады. Бізбен сіз 5 минут уақыт жұмсап, 65–75% маржаны (роликтен 1 560–1 800 ₸) өзіңізге қалдырасыз." },
      { q: "Клиенттерім subtitle-factory-kz.web.app сайтына тікелей кетіп қалмай ма?", a: "Сайтта бірыңғай бөлшек баға (10 Reels — 24 000 ₸) тұрады, ал сіз тіркеген барлық клиент келісімшартпен өзіңізге бекітіледі. Эксклюзивті қалада сайттан келген өтінімдер де қалалық серіктеске беріледі." },
      { q: "Қазақстанда келісімшарт қалай рәсімделеді?", a: "Тауар белгісін тіркеу кезеңінде ҚР заңы бойынша аралас Лицензиялық-агенттік келісімшарт (ноу-хау беру + көтерме өндіріс) жасалады, кейін қосымша төлемсіз ресми КПЛ келісімшартына ауысады." },
      { q: "Клиенттеріме қандай құжат беремін?", a: "Төлемді өз ЖК немесе ЖШС-ға қабылдап, клиенттерге өз жабу құжаттарыңызды (АВР/ЭСФ) бересіз, ал Орталықпен көтерме келісімшарт бойынша есептесесіз." },
      { q: "Менің қаламда Агент-Старт бар болса ше?", a: "Агент-Старт пакетінде эксклюзив жоқ, бірақ демпингке тыйым және клиенттерді бекіту бар. Қаланы толық өзіңізге жабу үшін Қалалық Серіктес пакетін таңдаңыз." },
      { q: "Алғашқы сатылымға қаншалықты тез шығамын?", a: "Оқу 2 күн алады, ал 3-ші күні клиенттеріңізге 2 тегін тест ролигін жібересіз — қазақша дайын видеоны көрген соң 24 000 ₸ пакет бірден сатылады." },
      { q: "Клиентке арнайы терминнің аудармасы ұнамаса кім жауап береді?", a: "Жинамас бұрын Орталық сізге 2 минуттық тексеріске мәтін кестесін жібереді және бренд сөздігін сақтайды — түзетулер шығарылымға дейін енгізіледі." },
      { q: "Орталық ішінде өндіріс қалай ұйымдастырылған?", a: "Бүкіл өндірістік және техникалық бөлік Орталықтың қорғалған платформасында толық жабық — сіз техникалық жұмысқа уақыт жоғалтпай, тек сатылым мен табысқа көңіл бөлесіз." }
    ],
    ctaEyebrow: "Бірінші толқын пилоты • 3–5 орын ғана",
    ctaTitle: "Қаланы немесе саланы брондап, 1 клиентке тегін тест жасап көріңіз",
    ctaDesc: "Қалаңыз бен пакетті таңдаңыз — желі басшысына WhatsApp-қа дайын хабарлама құрастырылады.",
    phName: "Есіміңіз",
    phCity: "Қалаңыз (мысалы, Қарағанды, Шымкент, Алматы)",
    btnSendWa: "WhatsApp-қа өтінім жіберу",
    footerCopy: "© 2026 Subtitle Factory KZ • RU ↔ KK видео локализация және сату франшизасы",
    footerShowcase: "Клиенттік витрина",
    footerFranchisee: "Серіктес ИИ-Тәлімгері",
    footerInvestor: "Инвесторлар үшін: Data Room"
  }
};

let currentLang = "ru";
let calcState = { pkg: "agent", mode: "agency", reels: 80 };
let activeNicheIdx = 0;

function fmtKzt(n) {
  return Math.round(n).toLocaleString("ru-RU") + " ₸";
}

function updateCalc() {
  const pkg = SITE_CONFIG.packages[calcState.pkg];
  const reels = calcState.reels;
  const grossRev = reels * SITE_CONFIG.avgRetailReel;
  const hqCost = reels * pkg.hqUnit;
  const grossMargin = grossRev - hqCost;
  const tax4 = Math.round(grossRev * SITE_CONFIG.taxRate);

  let netProfit = 0;
  let extraSub = "";
  if (calcState.mode === "agency") {
    netProfit = grossMargin - tax4;
    extraSub = currentLang === "ru"
      ? `Опт ${fmtKzt(hqCost)} + Налог 4% ${fmtKzt(tax4)}`
      : `Көтерме ${fmtKzt(hqCost)} + Салық 4% ${fmtKzt(tax4)}`;
  } else {
    netProfit = grossMargin - tax4 - SITE_CONFIG.ipSocialMonthly - pkg.adOpex;
    extraSub = currentLang === "ru"
      ? `Опт ${fmtKzt(hqCost)} + Налог + Соц. 22K + Рекл. ${Math.round(pkg.adOpex / 1000)}K`
      : `Көтерме ${fmtKzt(hqCost)} + Салық + Әлеум. 22K + Жарнама ${Math.round(pkg.adOpex / 1000)}K`;
  }

  const payback = netProfit > 0 ? (pkg.pauschal / netProfit) : null;
  const monthsUnit = currentLang === "ru" ? "мес" : "ай";

  document.getElementById("sliderVal").textContent = `${reels} Reels`;
  document.getElementById("resRev").textContent = fmtKzt(grossRev);
  document.getElementById("resOpt").textContent = fmtKzt(hqCost + tax4);
  document.getElementById("resOptSub").textContent = extraSub;

  const netEl = document.getElementById("resNet");
  netEl.textContent = fmtKzt(netProfit);
  netEl.style.color = netProfit >= 0 ? "var(--accent-mint)" : "var(--danger-soft)";
  document.getElementById("resNetSub").textContent =
    currentLang === "ru"
      ? `Ваша маржа ${pkg.marginPct}% (${fmtKzt(pkg.marginUnit)}/Reel)`
      : `Сіздің маржаңыз ${pkg.marginPct}% (${fmtKzt(pkg.marginUnit)}/Reel)`;

  document.getElementById("resPayback").textContent = payback ? `${payback.toFixed(2)} ${monthsUnit}` : "—";
  document.getElementById("resPaybackSub").textContent =
    currentLang === "ru"
      ? `Взнос ${fmtKzt(pkg.pauschal)}`
      : `Жарна ${fmtKzt(pkg.pauschal)}`;

  document.querySelectorAll("[data-calc-pkg]").forEach(b => {
    b.classList.toggle("active", b.dataset.calcPkg === calcState.pkg);
  });
  document.querySelectorAll("[data-calc-mode]").forEach(b => {
    b.classList.toggle("active", b.dataset.calcMode === calcState.mode);
  });
}

function renderNiches() {
  const t = I18N[currentLang];
  const tabsEl = document.getElementById("nicheTabs");
  const panelEl = document.getElementById("nichePanel");
  tabsEl.innerHTML = t.niches.map((n, idx) =>
    `<button class="tab-btn ${idx === activeNicheIdx ? "active" : ""}" data-niche="${idx}">${n.tab}</button>`
  ).join("");

  const cur = t.niches[activeNicheIdx];
  const lblPain = currentLang === "ru" ? "Боль бизнеса" : "Бизнестің түйткілі";
  const lblSol = currentLang === "ru" ? "Наше решение" : "Біздің шешім";
  const lblRoi = currentLang === "ru" ? "Окупаемость клиента" : "Клиенттің ақталуы";
  panelEl.innerHTML = `
    <div class="niche-box"><div class="k">${lblPain}</div><div class="v">${cur.pain}</div></div>
    <div class="niche-box"><div class="k">${lblSol}</div><div class="v">${cur.solution}</div></div>
    <div class="niche-box"><div class="k">${lblRoi}</div><div class="v">${cur.roi}</div></div>
  `;

  tabsEl.querySelectorAll("[data-niche]").forEach(btn => {
    btn.addEventListener("click", () => {
      activeNicheIdx = Number(btn.dataset.niche);
      renderNiches();
    });
  });
}

function renderPackages() {
  const t = I18N[currentLang];
  const grid = document.getElementById("pricingGrid");
  grid.innerHTML = t.packages.map(p => `
    <div class="price-card ${p.hit ? "featured" : ""}">
      ${p.hit ? `<div class="hit-badge">${t.hitLabel}</div>` : ""}
      <div>
        <h3 class="price-title">${p.name}</h3>
        <div class="price-territory">${p.territory}</div>
        <div class="price-amount">${p.pauschal}</div>
      </div>
      <div class="price-meta">
        <div class="meta-row"><span>${t.lblOpt}</span><strong>${p.opt}</strong></div>
        <div class="meta-row"><span>${t.lblMargin}</span><strong class="mint">${p.margin}</strong></div>
        <div class="meta-row"><span>${t.lblQuota}</span><strong>${p.quota}</strong></div>
        <div class="meta-row"><span>${t.lblPlan}</span><strong>${p.plan}</strong></div>
        <div class="meta-row"><span>${t.lblNet}</span><strong>${p.profit}</strong></div>
        <div class="meta-row"><span>${t.lblPayback}</span><strong class="gold">${p.payback}</strong></div>
      </div>
      <a href="#book" class="btn ${p.hit ? "btn-gold" : "btn-outline"} choose-pkg-btn" data-select-pkg="${p.key}">${t.btnChoosePkg}</a>
    </div>
  `).join("");

  grid.querySelectorAll("[data-select-pkg]").forEach(btn => {
    btn.addEventListener("click", () => {
      const k = btn.dataset.selectPkg;
      document.getElementById("leadPackage").value = k;
      calcState.pkg = k;
      calcState.reels = SITE_CONFIG.packages[k].planReels;
      document.getElementById("reelsSlider").value = calcState.reels;
      updateCalc();
    });
  });
}

function renderStepsAndKit() {
  const t = I18N[currentLang];
  document.getElementById("stepsGrid").innerHTML = t.steps.map((s, i) => `
    <div class="step-item">
      <div class="step-num">0${i + 1}</div>
      <div>
        <h3>${s.t}</h3>
        <div style="font-size:14px;color:var(--text-muted);margin-top:4px;">${s.d}</div>
      </div>
    </div>
  `).join("");

  document.getElementById("kitGrid").innerHTML = t.kitCards.map(c => `
    <div class="card">
      <h3>${c.t}</h3>
      <p style="font-size:14px;color:var(--text-muted);margin:8px 0 0;">${c.d}</p>
    </div>
  `).join("");
}

function renderFaq() {
  const t = I18N[currentLang];
  const list = document.getElementById("faqList");
  list.innerHTML = t.faqs.map((f, i) => `
    <div class="faq-item ${i === 0 ? "open" : ""}">
      <button class="faq-q" type="button">
        <span>${f.q}</span>
        <span class="gold">+</span>
      </button>
      <div class="faq-a">${f.a}</div>
    </div>
  `).join("");

  list.querySelectorAll(".faq-q").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.parentElement.classList.toggle("open");
    });
  });
}

function applyTranslations() {
  const t = I18N[currentLang];
  document.documentElement.lang = currentLang === "kk" ? "kk" : "ru";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.innerHTML = t[key];
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    const key = el.dataset.i18nPh;
    if (t[key] !== undefined) el.placeholder = t[key];
  });

  document.querySelectorAll(".lang-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.lang === currentLang);
  });

  renderNiches();
  renderPackages();
  renderStepsAndKit();
  renderFaq();
  updateCalc();
}

function setupEvents() {
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      currentLang = btn.dataset.lang;
      applyTranslations();
    });
  });

  document.querySelectorAll("[data-calc-pkg]").forEach(btn => {
    btn.addEventListener("click", () => {
      calcState.pkg = btn.dataset.calcPkg;
      calcState.reels = SITE_CONFIG.packages[calcState.pkg].planReels;
      document.getElementById("reelsSlider").value = calcState.reels;
      updateCalc();
    });
  });

  document.querySelectorAll("[data-calc-mode]").forEach(btn => {
    btn.addEventListener("click", () => {
      calcState.mode = btn.dataset.calcMode;
      updateCalc();
    });
  });

  document.getElementById("reelsSlider").addEventListener("input", e => {
    calcState.reels = Number(e.target.value);
    updateCalc();
  });

  document.querySelectorAll("[data-preset-reels]").forEach(btn => {
    btn.addEventListener("click", () => {
      calcState.reels = Number(btn.dataset.presetReels);
      document.getElementById("reelsSlider").value = calcState.reels;
      updateCalc();
    });
  });

  document.getElementById("leadForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("leadName").value.trim() || "Партнёр";
    const city = document.getElementById("leadCity").value.trim() || "Казахстан";
    const pkgKey = document.getElementById("leadPackage").value;
    const role = document.getElementById("leadRole").value;
    const pkgObj = I18N[currentLang].packages.find(x => x.key === pkgKey);
    const pkgName = pkgObj ? pkgObj.name : pkgKey;

    const msg = currentLang === "kk"
      ? `Сәлеметсіз бе! Мен ${name} (${city}, ${role}). Subtitle Factory KZ франшизасы бойынша «${pkgName}» пакетін талқылап, 1 клиентке тегін тест жасағым келеді.`
      : `Здравствуйте! Меня зовут ${name} (${city}, ${role}). Хочу обсудить пакет «${pkgName}» по франшизе Subtitle Factory KZ и протестировать сервис на 1 ролике моего клиента.`;

    const waUrl = `https://wa.me/${SITE_CONFIG.whatsappPhone}?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupEvents();
  applyTranslations();
});
