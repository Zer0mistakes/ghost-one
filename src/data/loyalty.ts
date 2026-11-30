export interface RankTier {
  level: string;
  id: 'ghost' | 'phantom' | 'abyss' | 'reaper' | 'lord';
  name: string;
  thresholdRub: number;
  discountPercent: number;
  summary: string;
  perks: string[];
}

export const RANKS: RankTier[] = [
  {
    level: 'Уровень 01',
    id: 'ghost',
    name: 'Призрак',
    thresholdRub: 0,
    discountPercent: 0,
    summary: 'Пока без спец-привилегий — базовый доступ и твоя стартовая цена. Дальше открывается больше.',
    perks: ['Базовый доступ к магазину и рулетке «Душ»'],
  },
  {
    level: 'Уровень 02',
    id: 'phantom',
    name: 'Фантом',
    thresholdRub: 1000,
    discountPercent: 5,
    summary: 'Постоянная скидка 5% на любые покупки и повышенный множитель «Душ» с заказов.',
    perks: ['Скидка 5% на все продукты навсегда'],
  },
  {
    level: 'Уровень 03',
    id: 'abyss',
    name: 'Бездна',
    thresholdRub: 2500,
    discountPercent: 7.5,
    summary: 'Увеличенная постоянная скидка и доступ к закрытому тестированию новых продуктов.',
    perks: [
      'Ранний доступ к новым читам — закрытые бета-сборки за 1–2 недели до релиза, пока остальные ждут в очереди',
    ],
  },
  {
    level: 'Уровень 04',
    id: 'reaper',
    name: 'Жнец',
    thresholdRub: 5000,
    discountPercent: 10,
    summary: 'Двузначная скидка на весь арсенал, ранний доступ и выделенная линия поддержки.',
    perks: [
      'Ранний доступ к новым читам — закрытые бета-сборки за 1–2 недели до релиза, пока остальные ждут в очереди',
      'Приоритетная поддержка — твой тикет вне общей очереди, ответ за пару минут даже в час-пик',
    ],
  },
  {
    level: 'Уровень 05',
    id: 'lord',
    name: 'Владыка',
    thresholdRub: 15000,
    discountPercent: 15,
    summary: 'Максимальный статус в Ghost: максимальная скидка, закрытый чат и эксклюзивные промокоды.',
    perks: [
      'Ранний доступ к новым читам — закрытые бета-сборки за 1–2 недели до релиза, пока остальные ждут в очереди',
      'Приоритетная поддержка — твой тикет вне общей очереди, ответ за пару минут даже в час-пик',
      'VIP-чат в Telegram — сливы, релизы и анонсы прилетают туда раньше публички',
      'Закрытые промокоды — скидки на распродажах, которых нет в открытом доступе',
    ],
  },
];

export const REFERRAL_STEPS = [
  {
    num: '01',
    title: 'Берёшь ссылку',
    desc: 'Персональная ссылка и промокод уже ждут в личном кабинете — создавать ничего не нужно, просто скопируй и кидай.',
  },
  {
    num: '02',
    title: 'Друг переходит',
    desc: 'Он регистрируется по твоей ссылке или вводит промокод — и сразу получает скидку на первую покупку (размер — на карточке выше).',
  },
  {
    num: '03',
    title: 'Друг покупает',
    desc: 'Как только он оплатил первый заказ, тебе на баланс автоматически капает бонус. Ты в этот момент можешь вообще спать.',
  },
  {
    num: '04',
    title: 'Тратишь бонус',
    desc: 'Баланс идёт скидкой на любые твои следующие покупки. Не кэшбэк на карту — магазинный кредит, но тратится так же приятно.',
  },
];

export const REFERRAL_RULES = [
  'Один аккаунт — одна привязка. Себя пригласить нельзя, уже приглашённого переписать на себя — тоже.',
  'До 20 приглашённых в месяц на одного человека. Пачки регистраций с одного IP не засчитываются.',
  'Временные и одноразовые почты не проходят — друг должен быть настоящим.',
  'Скидка друга — только на его первую покупку. Твой бонус приходит после того, как он её оплатил.',
  'Бонусный баланс живёт 90 дней с момента начисления, дальше сгорает — не копи, трать.',
  'Накрутка и мультиаккаунты палятся и обнуляются — играй честно, так выгоднее.',
];

export interface PartnerTier {
  level: string;
  name: string;
  commission: number;
  requirement: string;
  desc: string;
}

export const PARTNER_TIERS: PartnerTier[] = [
  {
    level: 'Уровень 01',
    name: 'Тень',
    commission: 20,
    requirement: 'Сразу после одобрения',
    desc: 'Старт — сразу после одобрения заявки. База для каждого партнёра, уже жирные 20 %.',
  },
  {
    level: 'Уровень 02',
    name: 'Спектр',
    commission: 30,
    requirement: '50+ приведённых и $500 оборота',
    desc: '50+ приведённых и $500 оборота. Повышение само — как только пробьёшь порог.',
  },
  {
    level: 'Уровень 03',
    name: 'Астрал',
    commission: 40,
    requirement: '150+ приведённых и $2 000 оборота',
    desc: '150+ приведённых и $2 000 оборота. Топ-ставка для тех, кто реально гонит трафик.',
  },
];

export const PARTNER_PLATFORMS = [
  'Telegram-каналы',
  'YouTube-каналы',
  'Twitch-стримеры',
  'Discord-серверы',
  'TikTok-авторы',
  'VK-паблики',
  'Twitter / X',
  'Instagram-блогеры',
];

export const PARTNER_PERKS = [
  {
    num: '01',
    title: 'Персональный промокод',
    desc: 'Уникальный код только для тебя. Подписчик применяет — получает скидку 10 % на заказ, а тебе капает твой процент с суммы.',
  },
  {
    num: '02',
    title: 'Реф-ссылка с UTM',
    desc: 'Готовые ссылки для Twitch, YouTube, Telegram, TikTok и других. Клик запоминается на 30 дней — покупка засчитывается, даже если купят позже, без промокода или как гость.',
  },
  {
    num: '03',
    title: 'Живой дашборд',
    desc: 'Клики, регистрации, заказы, комиссии — всё в реальном времени. Графики по дням за 7, 30, 90 и 365 дней.',
  },
  {
    num: '04',
    title: 'Вывод в своей валюте',
    desc: 'Баланс показывается в твоей валюте, выводишь в долларах или рублях — конвертировать туда-сюда не нужно.',
  },
  {
    num: '05',
    title: 'Автоповышение уровня',
    desc: 'Добрал порог по приведённым и обороту — процент вырос сам, сразу после заказа, который пробил порог. Без заявок и ожиданий.',
  },
  {
    num: '06',
    title: 'VIP-сообщество',
    desc: 'С уровня Спектр и выше — закрытый Telegram-чат топов, приоритетная поддержка, ранний доступ к новинкам и анонсам.',
  },
];

export interface RouletteDrop {
  id: string;
  label: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  type: 'balance' | 'souls' | 'promo' | 'key';
  value: number | string;
  weight: number;
}

export interface RouletteCase {
  id: string;
  name: string;
  subtitle: string;
  costSouls: number;
  accent: string;
  drops: RouletteDrop[];
}

export const ROULETTE_CASES: RouletteCase[] = [
  {
    id: 'ghost-case',
    name: 'Призрачный кейс',
    subtitle: 'Лёгкий старт: души, бонус на баланс и промокоды',
    costSouls: 100,
    accent: '#98a6ff',
    drops: [
      { id: 'd1', label: '50 ₽ на баланс', rarity: 'common', type: 'balance', value: 50, weight: 35 },
      { id: 'd2', label: '80 Душ', rarity: 'common', type: 'souls', value: 80, weight: 28 },
      { id: 'd3', label: '150 ₽ на баланс', rarity: 'rare', type: 'balance', value: 150, weight: 20 },
      { id: 'd4', label: 'Промокод −15%', rarity: 'rare', type: 'promo', value: 'GHOST15', weight: 10 },
      { id: 'd5', label: 'Ключ CS2 (1 день)', rarity: 'epic', type: 'key', value: 'CS2 · 1 день', weight: 5 },
      { id: 'd6', label: '500 ₽ на баланс', rarity: 'legendary', type: 'balance', value: 500, weight: 2 },
    ],
  },
  {
    id: 'phantom-case',
    name: 'Фантомный кейс',
    subtitle: 'Повышенный шанс на ключи и крупные пополнения',
    costSouls: 350,
    accent: '#ab8fff',
    drops: [
      { id: 'p1', label: '150 ₽ на баланс', rarity: 'common', type: 'balance', value: 150, weight: 32 },
      { id: 'p2', label: '250 Душ', rarity: 'common', type: 'souls', value: 250, weight: 24 },
      { id: 'p3', label: '350 ₽ на баланс', rarity: 'rare', type: 'balance', value: 350, weight: 22 },
      { id: 'p4', label: 'Ключ Rob Run FULL (1д)', rarity: 'epic', type: 'key', value: 'Rob Run FULL · 1 день', weight: 14 },
      { id: 'p5', label: 'Промокод VIP −20%', rarity: 'epic', type: 'promo', value: 'VIP20', weight: 6 },
      { id: 'p6', label: '1 500 ₽ на баланс', rarity: 'legendary', type: 'balance', value: 1500, weight: 2 },
    ],
  },
  {
    id: 'lord-case',
    name: 'Кейс Владыки',
    subtitle: 'Элитные дропы: недельные ключи и джекпоты до 3 000 ₽',
    costSouls: 900,
    accent: '#8fffb6',
    drops: [
      { id: 'l1', label: '450 ₽ на баланс', rarity: 'common', type: 'balance', value: 450, weight: 30 },
      { id: 'l2', label: '700 Душ', rarity: 'common', type: 'souls', value: 700, weight: 22 },
      { id: 'l3', label: '1 000 ₽ на баланс', rarity: 'rare', type: 'balance', value: 1000, weight: 22 },
      { id: 'l4', label: 'Ключ Delta Force (7д)', rarity: 'epic', type: 'key', value: 'Delta Force · 7 дней', weight: 15 },
      { id: 'l5', label: 'Ключ EFT (7д)', rarity: 'legendary', type: 'key', value: 'Escape from Tarkov · 7 дней', weight: 7 },
      { id: 'l6', label: '3 000 ₽ на баланс', rarity: 'legendary', type: 'balance', value: 3000, weight: 4 },
    ],
  },
];

export interface PromoDefinition {
  code: string;
  kind: 'discount' | 'balance' | 'souls';
  value: number;
  label: string;
  desc: string;
}

export const PROMO_CODES: Record<string, PromoDefinition> = {
  GHOST15: {
    code: 'GHOST15',
    kind: 'discount',
    value: 15,
    label: '−15% на заказ',
    desc: 'Приветственная скидка 15% за регистрацию на следующую покупку',
  },
  TG5: {
    code: 'TG5',
    kind: 'discount',
    value: 5,
    label: '−5% за Telegram',
    desc: 'Бонусная скидка 5% подписчикам @GhostsHere',
  },
  VIP20: {
    code: 'VIP20',
    kind: 'discount',
    value: 20,
    label: '−20% VIP скидка',
    desc: 'Эксклюзивная скидка 20% из рулетки и закрытых дропов',
  },
  WELCOME: {
    code: 'WELCOME',
    kind: 'balance',
    value: 250,
    label: '+250 ₽ на баланс',
    desc: 'Мгновенное пополнение внутреннего баланса на 250 ₽',
  },
  SOULS: {
    code: 'SOULS',
    kind: 'souls',
    value: 500,
    label: '+500 Душ',
    desc: 'Начисление 500 Душ для открытия кейсов в рулетке Ghost',
  },
};

export interface InstructionGuide {
  slug: string;
  title: string;
  game: string;
  stepsCount: number;
  readTime: string;
  steps: { title: string; body: string }[];
}

export const INSTRUCTIONS: InstructionGuide[] = [
  {
    slug: 'ghost-rob-run',
    title: 'Rob Run FULL / ESP',
    game: 'Rob Run',
    stepsCount: 4,
    readTime: '2 мин',
    steps: [
      { title: 'Отключение антивируса и Defender', body: 'Временно отключите Windows Defender (Защита в реальном времени) или добавьте папку C:\\GhostLoader в исключения, чтобы драйвер не блокировался.' },
      { title: 'Скачивание и запуск Ghost Loader', body: 'Скачайте актуальный лоадер из личного кабинета и запустите его от имени Администратора.' },
      { title: 'Активация лицензионного ключа', body: 'Вставьте ключ вида GHOST-XXXX-XXXX-XXXX, выберите продукт Rob Run и дождитесь статуса «Готов к запуску игры».' },
      { title: 'Запуск игры и открытие меню', body: 'Запустите Rob Run в безрамочном режиме. Нажмите клавишу Insert (или Home) для открытия оверлея Ghost.' },
    ],
  },
  {
    slug: 'ghost-arc-raiders',
    title: 'Arc Raiders',
    game: 'Arc Raiders',
    stepsCount: 4,
    readTime: '3 мин',
    steps: [
      { title: 'Подготовка системы', body: 'Убедитесь, что Secure Boot и Core Isolation (Изоляция ядра) отключены в настройках Windows.' },
      { title: 'Инжект до запуска клиента', body: 'Авторизуйтесь в Ghost Loader и нажмите Launch до старта игры.' },
      { title: 'Автоматический маппинг', body: 'После звукового сигнала окно консоли закроется само — можно запускать Arc Raiders.' },
      { title: 'Настройка меню', body: 'Меню открывается на кнопку Insert. Рекомендуем сразу загрузить облачный конфиг Legit.' },
    ],
  },
  {
    slug: 'ghost-escape-from-tarkov',
    title: 'Escape from Tarkov',
    game: 'Escape from Tarkov',
    stepsCount: 5,
    readTime: '4 мин',
    steps: [
      { title: 'Проверка режима экрана', body: 'Переведите игру в режим «Без рамок» (Borderless) для идеальной работы Stream-Proof оверлея.' },
      { title: 'Запуск лоадера с правами администратора', body: 'Закройте лаунчер BSG, откройте Ghost Loader и активируйте ключ EFT.' },
      { title: 'Инициализация ядра', body: 'Дождитесь загрузки гипервизора (10–15 секунд) и уведомления в правом нижнем углу.' },
      { title: 'Вход в игру', body: 'Запустите игру через BSG Launcher. В главном меню появится водяной знак Ghost.' },
      { title: 'Фильтры лута', body: 'Нажмите F2 для быстрого переключения фильтра дорогого лута и клавишу Insert для полного меню.' },
    ],
  },
  {
    slug: 'ghost-delta-force',
    title: 'Delta Force & Chams',
    game: 'Delta Force',
    stepsCount: 4,
    readTime: '2 мин',
    steps: [
      { title: 'Подготовка ACE античита', body: 'Не запускайте игру до инициализации лоадера Ghost — наш модуль перехватывает телеметрию на старте.' },
      { title: 'Выбор профиля', body: 'Выберите Delta Force FULL или Delta Chams в окне лоадера.' },
      { title: 'Запуск', body: 'После сообщения «Waiting for game» запустите игру через Steam или Garena.' },
      { title: 'Управление', body: 'Меню открывается на Insert. Все настройки сохраняются в облаке автоматически.' },
    ],
  },
  {
    slug: 'ghost-cs2',
    title: 'Counter Strike 2',
    game: 'Counter Strike 2',
    stepsCount: 3,
    readTime: '2 мин',
    steps: [
      { title: 'Запуск Steam и CS2', body: 'Внешний режим Ghost работает поверх полноэкранного окна без внедрения в процесс игры.' },
      { title: 'Старт лоадера', body: 'Запустите Ghost Loader, вставьте ключ и нажмите Inject.' },
      { title: 'Выбор конфига', body: 'Активируйте пресет Premier Legit — он уже настроен под минимальный Smoothing и безопасный FOV.' },
    ],
  },
  {
    slug: 'ghost-fortnite',
    title: 'Fortnite FULL / ESP',
    game: 'Fortnite',
    stepsCount: 4,
    readTime: '3 мин',
    steps: [
      { title: 'Отключение оверлеев', body: 'Выключите сторонние оверлеи (GeForce Experience, Discord Overlay) перед запуском.' },
      { title: 'Выбор DirectX 12', body: 'Для максимального FPS рекомендуется DirectX 12 и режим без рамок.' },
      { title: 'Запуск лоадера', body: 'Активируйте подписку до открытия Epic Games Launcher.' },
      { title: 'Горячие клавиши', body: 'Insert — меню, End — экстренное выключение всех визуалов (Panic Key).' },
    ],
  },
];

export const FAQ_CATEGORIES = [
  {
    id: 'before-buy',
    num: '01',
    title: 'До покупки',
    items: [
      { q: 'Насколько безопасен софт Ghost?', a: 'Каждый продукт использует собственную обфускацию, kernel-драйвер с уникальной подписью под каждого пользователя и встроенный Stream-Proof. Статус всех продуктов обновляется в реальном времени.' },
      { q: 'Работает ли чит на Windows 11 24H2?', a: 'Да, все наши активные сборки полностью поддерживают Windows 10 и Windows 11 включая свежие билды 24H2.' },
    ],
  },
  {
    id: 'account',
    num: '02',
    title: 'Аккаунт',
    items: [
      { q: 'Зачем регистрироваться перед покупкой?', a: 'Аккаунт даёт доступ к накопительному рангу (скидка до 15%), внутреннему балансу, реферальной программе, рулетке «Душ» и хранению всех ваших ключей в одном месте.' },
    ],
  },
  {
    id: 'payment',
    num: '03',
    title: 'Оплата',
    items: [
      { q: 'Как быстро приходит ключ после оплаты?', a: 'Мгновенно — сразу после подтверждения оплаты ключ появляется в окне заказа, в личном кабинете и дублируется на ваш Email.' },
      { q: 'Можно ли оплатить балансом и применить промокод?', a: 'Да! Скидка по вашему рангу, промокод и оплата внутренним балансом корректно суммируются на кассе.' },
    ],
  },
  {
    id: 'launch',
    num: '04',
    title: 'Запуск',
    items: [
      { q: 'Нужна ли флешка для запуска?', a: 'Нет. Наш лоадер сам подготавливает окружение и очищает следы после завершения игровой сессии.' },
    ],
  },
  {
    id: 'usage',
    num: '05',
    title: 'Работа чита',
    items: [
      { q: 'Видно ли софт на записи OBS или в Discord?', a: 'Нет, функция Stream-Proof скрывает меню и ESP от любого захвата экрана (OBS, Discord, ShadowPlay).' },
    ],
  },
  {
    id: 'bans',
    num: '06',
    title: 'Баны',
    items: [
      { q: 'Что происходит при обновлении игры?', a: 'Если игра выпускает крупный патч, статус продукта временно меняется на «Обновляется», а время подписки всех пользователей замораживается.' },
    ],
  },
  {
    id: 'refunds',
    num: '07',
    title: 'Возвраты',
    items: [
      { q: 'Можно ли вернуть средства, если чит не запустился?', a: 'Если наша техническая поддержка 24/7 не сможет помочь с запуском на вашей конфигурации ПК, мы гарантируем возврат средств.' },
    ],
  },
  {
    id: 'ranks',
    num: '08',
    title: 'Ранги',
    items: [
      { q: 'Сгорает ли ранг в конце месяца?', a: 'Никогда. Ваш ранг рассчитывается по сумме всех трат за всё время и закрепляется за аккаунтом навсегда.' },
    ],
  },
  {
    id: 'contacts',
    num: '09',
    title: 'Контакты',
    items: [
      { q: 'Как связаться с поддержкой?', a: 'Через виджет поддержки в правом нижнем углу сайта, тикет-систему или официальный Telegram / Discord — среднее время ответа 5–15 минут.' },
    ],
  },
];

export const HALL_OF_FAME = [
  {
    id: 'hof-1',
    winner: 'Виталий',
    event: 'Июльский розыгрыш!',
    prize: '5 000 RUB на баланс',
    date: 'Июль 2026',
  },
  {
    id: 'hof-2',
    winner: 'Artyom_K',
    event: 'Весенний дроп Ghost',
    prize: 'Rob Run FULL (30 дней) + 1 500 Душ',
    date: 'Май 2026',
  },
  {
    id: 'hof-3',
    winner: 'Miras_07',
    event: 'Турнир сообщества',
    prize: '3 000 RUB на баланс',
    date: 'Апрель 2026',
  },
];
