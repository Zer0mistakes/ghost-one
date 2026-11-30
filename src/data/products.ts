export type ProductStatus = 'undetected' | 'updating';

export interface ProductPlan {
  id: '1d' | '7d' | '30d';
  days: number;
  label: string;
  priceRub: number;
  description: string;
}

export interface FeatureGroup {
  id: string;
  title: string;
  items: { name: string; desc: string }[];
}

export interface ProductReview {
  id: string;
  author: string;
  rank: string;
  date: string;
  rating: number;
  text: string;
}

export interface Product {
  slug: string;
  title: string;
  gameId: string;
  gameName: string;
  status: ProductStatus;
  statusLabel: string;
  shortDesc: string;
  fullDesc: string;
  plans: ProductPlan[];
  accentTint: string;
  characterVariant: 'tactical' | 'stealth' | 'cyber' | 'sniper';
  features: FeatureGroup[];
  systemReqs: { label: string; value: string }[];
  reviews: ProductReview[];
  popular?: boolean;
}

export interface GameCategory {
  id: string;
  name: string;
  shortCode: string;
}

export const GAME_CATEGORIES: GameCategory[] = [
  { id: 'rob-run', name: 'Rob Run', shortCode: 'ROB\nRUN' },
  { id: 'arc-raiders', name: 'Arc Raiders', shortCode: 'ARC' },
  { id: 'wardogs', name: 'WARDOGS', shortCode: 'WD' },
  { id: 'tarkov', name: 'Escape from Tarkov', shortCode: 'EFT' },
  { id: 'delta-force', name: 'Delta Force', shortCode: 'DF' },
  { id: 'abi', name: 'Arena Breakout: Infinite', shortCode: 'ABI' },
  { id: 'cs2', name: 'Counter Strike 2', shortCode: 'CS2' },
  { id: 'fortnite', name: 'Fortnite', shortCode: 'F' },
  { id: 'deadlock', name: 'DeadLock', shortCode: 'DL' },
  { id: 'squad', name: 'Squad', shortCode: 'SQ' },
  { id: 'bodycam', name: 'Bodycam', shortCode: 'BC' },
  { id: 'dbd', name: 'Dead by Daylight', shortCode: 'DBD' },
  { id: 'apex', name: 'Apex Legends', shortCode: 'APX' },
];

const DEFAULT_FULL_FEATURES: FeatureGroup[] = [
  {
    id: 'aimbot',
    title: 'АИМБОТ',
    items: [
      { name: 'Enable', desc: 'включение / выключение' },
      { name: 'Aim Method', desc: 'Способ наведения ( Mouse / Silent / Memory ).' },
      { name: 'Hitbox', desc: 'Часть тела, куда будет наводиться Aim' },
      { name: 'Target Priority', desc: 'Приоритет выбора цели' },
      { name: 'Field of View', desc: 'Радиус в пределах которого аимбот захватывает цели.' },
      { name: 'Smoothness', desc: 'Плавность наведения' },
      { name: 'Target Lock', desc: 'Удержание цели, даже если она вышла за пределы поля зрения.' },
      { name: 'Prediction', desc: 'Учет движения цели для стрельбы на опережение.' },
      { name: 'Team Check', desc: 'Игнорирование союзников и друзей при наведении.' },
      { name: 'Max Distance', desc: 'Максимальное расстояние, на котором работает аимбот.' },
      { name: 'Shake', desc: 'Добавляет микро-тряску прицела во время наведения.' },
      { name: 'Dead Zone', desc: 'Радиус вокруг цели, в котором прицел не двигается автоматически.' },
      { name: 'Min Reaction / Max Reaction', desc: 'Задержка перед началом наведения.' },
      { name: 'Max Speed', desc: 'Ограничение максимальной скорости поворота камеры.' },
      { name: 'Hit Chance', desc: 'Вероятность того, что аимбот специально промахнется' },
      { name: 'Line to Target', desc: 'Рисует визуальную линию от вашего прицела до цели.' },
      { name: 'Preview', desc: 'Окно предпросмотра' },
    ],
  },
  {
    id: 'visuals',
    title: 'ВИЗУАЛЫ',
    items: [
      { name: '2D / Corner Box', desc: 'Аккуратная рамка вокруг моделей врагов и союзников.' },
      { name: 'Skeleton ESP', desc: 'Точный скелет с учётом видимости каждой кости.' },
      { name: 'Health & Armor Bar', desc: 'Индикатор здоровья и брони с плавной анимацией.' },
      { name: 'Distance & Nickname', desc: 'Дистанция до цели, никнейм и текущее оружие.' },
      { name: 'Visible Check', desc: 'Разделение цвета врагов за укрытиями и в прямой видимости.' },
      { name: 'Chams / Glow', desc: 'Мягкая подсветка силуэтов сквозь стены и дым.' },
    ],
  },
  {
    id: 'radar',
    title: 'РАДАР',
    items: [
      { name: '2D Minimap Radar', desc: 'Свободно перемещаемый радар с зумом и вращением.' },
      { name: 'Directional Arrows', desc: 'Стрелки направления взгляда противников.' },
      { name: 'Vehicle & Boss Icons', desc: 'Отметки техники и элитных ботов на карте.' },
    ],
  },
  {
    id: 'loot',
    title: 'ЛУТ',
    items: [
      { name: 'Smart Loot Filter', desc: 'Фильтрация предметов по ценности, редкости и цене.' },
      { name: 'Containers & Corpses', desc: 'Подсветка сейфов, ящиков и содержимого сумок.' },
      { name: 'Quest Items', desc: 'Выделение квестовых предметов отдельным цветом.' },
    ],
  },
  {
    id: 'world',
    title: 'МИР',
    items: [
      { name: 'Extraction Points', desc: 'Все доступные и условные выходы с локации.' },
      { name: 'Grenades & Traps', desc: 'Траектория гранат, мины и растяжки в реальном времени.' },
      { name: 'No Fog / Bright Night', desc: 'Очистка тумана и улучшение видимости в темноте.' },
    ],
  },
  {
    id: 'settings',
    title: 'НАСТРОЙКИ',
    items: [
      { name: 'Cloud Configs', desc: 'Мгновенное сохранение, загрузка и обмен профилями.' },
      { name: 'Stream Proof (OBS Bypass)', desc: 'Полное скрытие меню и ESP на записи экрана и стримах.' },
      { name: 'Custom Binds', desc: 'Горячие клавиши и panic-key для экстренного скрытия.' },
    ],
  },
  {
    id: 'ai-chat',
    title: 'AI CHAT',
    items: [
      { name: 'Smart Legit Advisor', desc: 'Встроенный помощник в меню для автоподбора легит-настроек.' },
      { name: 'Live Match Summary', desc: 'Быстрые подсказки по экономике и позициям прямо в оверлее.' },
    ],
  },
];

const ESP_ONLY_FEATURES: FeatureGroup[] = [
  DEFAULT_FULL_FEATURES[1],
  DEFAULT_FULL_FEATURES[2],
  DEFAULT_FULL_FEATURES[3],
  DEFAULT_FULL_FEATURES[4],
  DEFAULT_FULL_FEATURES[5],
];

const DEFAULT_SYSTEM_REQS = [
  { label: 'Операционная система', value: 'Windows 10 (1903–22H2) / Windows 11 (21H2–24H2)' },
  { label: 'Процессор', value: 'Intel & AMD (поддержка AVX / AVX2)' },
  { label: 'Режим игры', value: 'Оконный / Безрамочный (Stream-Proof OBS)' },
  { label: 'Защита и обход', value: 'Kernel-level hypervisor + уникальная сборка под каждого юзера' },
  { label: 'Флешка / Биос', value: 'Не требуется, запуск в 1 клик через Ghost Loader' },
];

const DEFAULT_REVIEWS: ProductReview[] = [
  {
    id: 'rev-1',
    author: 'korsar_x',
    rank: 'Владыка',
    date: '2 дня назад',
    rating: 5,
    text: 'Беру уже третий месяц подряд. Плавность аима космическая, на демках вообще не палится, обновления после патчей вылетают через час-два.',
  },
  {
    id: 'rev-2',
    author: 'ShadowWalker',
    rank: 'Жнец',
    date: '5 дней назад',
    rating: 5,
    text: 'Самый чистый интерфейс среди всего, что пробовал. Лут-фильтр и OBS-байпас работают идеально, FPS вообще не проседает.',
  },
];

function makePlans(d1: number, d7: number, d30: number): ProductPlan[] {
  return [
    {
      id: '1d',
      days: 1,
      label: '1 день',
      priceRub: d1,
      description: 'Сутки полного доступа. Удобно обкатать чит на своём железе и в своих играх, прежде чем брать длинный срок.',
    },
    {
      id: '7d',
      days: 7,
      label: '7 дней',
      priceRub: d7,
      description: 'Неделя без ограничений. Оптимально, если играешь по вечерам и на выходных.',
    },
    {
      id: '30d',
      days: 30,
      label: '30 дней',
      priceRub: d30,
      description: 'Самый выгодный срок в пересчёте на день — для тех, кто в игре постоянно.',
    },
  ];
}

export const PRODUCTS: Product[] = [
  {
    slug: 'ghost-rob-run',
    title: 'Rob Run FULL',
    gameId: 'rob-run',
    gameName: 'Rob Run',
    status: 'undetected',
    statusLabel: 'Безопасен',
    shortDesc: 'Превосходство в каждом бою и ограблении в Rob Run. Три вида аима, ESP на игроков и лут',
    fullDesc: 'Купить чит на Rob Run от проекта Ghost: полный набор функций — Aimbot, Visual и Misc. Защита от блокировок, регулярные обновления.',
    plans: makePlans(300, 1500, 2500),
    accentTint: '#98a6ff',
    characterVariant: 'tactical',
    features: DEFAULT_FULL_FEATURES,
    systemReqs: DEFAULT_SYSTEM_REQS,
    reviews: DEFAULT_REVIEWS,
    popular: true,
  },
  {
    slug: 'ghost-rob-run-esp',
    title: 'Rob Run ESP',
    gameId: 'rob-run',
    gameName: 'Rob Run',
    status: 'undetected',
    statusLabel: 'Безопасен',
    shortDesc: 'Преимущество в каждом ограблении Rob Run: чистый ESP по игрокам, полиции и луту.',
    fullDesc: 'Лёгкая и максимально безопасная версия для Rob Run без вмешательства в стрельбу: полный обзор игроков, патрулей, камер и дорогого лута.',
    plans: makePlans(200, 950, 1800),
    accentTint: '#7f92ff',
    characterVariant: 'stealth',
    features: ESP_ONLY_FEATURES,
    systemReqs: DEFAULT_SYSTEM_REQS,
    reviews: DEFAULT_REVIEWS,
    popular: true,
  },
  {
    slug: 'ghost-arc-raiders',
    title: 'Arc Raiders',
    gameId: 'arc-raiders',
    gameName: 'Arc Raiders',
    status: 'undetected',
    statusLabel: 'Безопасен',
    shortDesc: 'Мы делаем вас неуязвимыми. Идеальный ESP и безупречный AimBot — именно то, что вы искали',
    fullDesc: 'Приватный софт для Arc Raiders с адаптивным предсказанием баллистики, подсветкой дронов, рейдеров и ценных контейнеров.',
    plans: makePlans(350, 1650, 2900),
    accentTint: '#9faeff',
    characterVariant: 'cyber',
    features: DEFAULT_FULL_FEATURES,
    systemReqs: DEFAULT_SYSTEM_REQS,
    reviews: DEFAULT_REVIEWS,
    popular: true,
  },
  {
    slug: 'ghost-wardogs',
    title: 'WARDOGS',
    gameId: 'wardogs',
    gameName: 'WARDOGS',
    status: 'undetected',
    statusLabel: 'Безопасен',
    shortDesc: 'Преимущество в каждой перестрелке WARDOGS: ESP по игрокам и технике плюс ровный аим без резких рывков.',
    fullDesc: 'Точный и плавный аимбот с обходом серверной телеметрии, ESP по отрядам и бронетехнике для WARDOGS.',
    plans: makePlans(320, 1490, 2700),
    accentTint: '#8da0ff',
    characterVariant: 'tactical',
    features: DEFAULT_FULL_FEATURES,
    systemReqs: DEFAULT_SYSTEM_REQS,
    reviews: DEFAULT_REVIEWS,
  },
  {
    slug: 'ghost-wardogs-esp',
    title: 'WARDOGS ESP',
    gameId: 'wardogs',
    gameName: 'WARDOGS',
    status: 'undetected',
    statusLabel: 'Безопасен',
    shortDesc: 'Чистый ESP и LOOT для игры WARDOGS, вся информация о врагах и предметах — это то, что вы искали.',
    fullDesc: 'Только визуальные функции для WARDOGS: скелеты, дистанция, техника и радар с минимальной нагрузкой на систему.',
    plans: makePlans(220, 990, 1850),
    accentTint: '#8497ff',
    characterVariant: 'sniper',
    features: ESP_ONLY_FEATURES,
    systemReqs: DEFAULT_SYSTEM_REQS,
    reviews: DEFAULT_REVIEWS,
  },
  {
    slug: 'ghost-escape-from-tarkov',
    title: 'Escape from Tarkov',
    gameId: 'tarkov',
    gameName: 'Escape from Tarkov',
    status: 'undetected',
    statusLabel: 'Безопасен',
    shortDesc: 'Преимущество в каждом рейде: полный ESP по игрокам и выходам, плавный Aimbot и отображение лута на карте',
    fullDesc: 'Флагманский приватный чит для Escape from Tarkov: умный фильтр ценного лута, боссы, ЧВК/Дикие, квестовые предметы и безопасный Silent Aim.',
    plans: makePlans(450, 2200, 4200),
    accentTint: '#ab8fff',
    characterVariant: 'sniper',
    features: DEFAULT_FULL_FEATURES,
    systemReqs: DEFAULT_SYSTEM_REQS,
    reviews: DEFAULT_REVIEWS,
  },
  {
    slug: 'ghost-delta-force',
    title: 'Delta Force',
    gameId: 'delta-force',
    gameName: 'Delta Force',
    status: 'undetected',
    statusLabel: 'Безопасен',
    shortDesc: 'Полный контроль над полем боя Delta Force: враги, техника и лут на радаре, аим под любой ствол.',
    fullDesc: 'Комплексное решение для Delta Force (Operations & Warfare): точный предикшн на дальних дистанциях и детальный ESP лута.',
    plans: makePlans(350, 1590, 2890),
    accentTint: '#98a6ff',
    characterVariant: 'tactical',
    features: DEFAULT_FULL_FEATURES,
    systemReqs: DEFAULT_SYSTEM_REQS,
    reviews: DEFAULT_REVIEWS,
  },
  {
    slug: 'ghost-delta-chams',
    title: 'Delta Chams',
    gameId: 'delta-force',
    gameName: 'Delta Force',
    status: 'undetected',
    statusLabel: 'Безопасен',
    shortDesc: 'Чамсы для Delta Force: силуэты врагов подсвечены сквозь стены и дым. Ничего лишнего — только чистая видимость.',
    fullDesc: 'Ультра-чистые чамсы для Delta Force: настраиваемые цвета для видимых и скрытых целей с нулевым риском для аккаунта.',
    plans: makePlans(190, 790, 1490),
    accentTint: '#7b9aff',
    characterVariant: 'stealth',
    features: ESP_ONLY_FEATURES,
    systemReqs: DEFAULT_SYSTEM_REQS,
    reviews: DEFAULT_REVIEWS,
  },
  {
    slug: 'ghost-arena-breakout-chams',
    title: 'ABI Chams',
    gameId: 'abi',
    gameName: 'Arena Breakout: Infinite',
    status: 'undetected',
    statusLabel: 'Безопасен',
    shortDesc: 'Чамсы для Arena Breakout: силуэты врагов видны сквозь стены и препятствия. Ничего лишнего — только чистая видимость.',
    fullDesc: 'Безопасные чамсы для Arena Breakout: Infinite без инъекции оверлея и лишних зависимостей.',
    plans: makePlans(210, 890, 1650),
    accentTint: '#8e9eff',
    characterVariant: 'stealth',
    features: ESP_ONLY_FEATURES,
    systemReqs: DEFAULT_SYSTEM_REQS,
    reviews: DEFAULT_REVIEWS,
  },
  {
    slug: 'ghost-cs2',
    title: 'CS2',
    gameId: 'cs2',
    gameName: 'Counter Strike 2',
    status: 'undetected',
    statusLabel: 'Безопасен',
    shortDesc: 'Точный аим и ESP для CS2, собранные под конкурентную игру. Каждый раунд начинается с преимущества.',
    fullDesc: 'Внешний легит-софт для Counter Strike 2 (Premier / MM): тонкий RCS, триггербот, звуковой радар и скинченджер.',
    plans: makePlans(150, 590, 1190),
    accentTint: '#98a6ff',
    characterVariant: 'tactical',
    features: DEFAULT_FULL_FEATURES,
    systemReqs: DEFAULT_SYSTEM_REQS,
    reviews: DEFAULT_REVIEWS,
  },
  {
    slug: 'ghost-fortnite',
    title: 'Fortnite FULL',
    gameId: 'fortnite',
    gameName: 'Fortnite',
    status: 'undetected',
    statusLabel: 'Безопасен',
    shortDesc: 'Преимущество в каждой перестрелке: ESP по игрокам и Aimbot с идеальной плавностью — стабильный результат на любой дистанции',
    fullDesc: 'Мощный внешний софт для Fortnite с поддержкой турниров: плавный контроллер/мышь-аим, ESP сундуков, лам и игроков.',
    plans: makePlans(390, 1790, 3290),
    accentTint: '#a59bff',
    characterVariant: 'cyber',
    features: DEFAULT_FULL_FEATURES,
    systemReqs: DEFAULT_SYSTEM_REQS,
    reviews: DEFAULT_REVIEWS,
  },
  {
    slug: 'ghost-fortnite-esp',
    title: 'Fortnite ESP',
    gameId: 'fortnite',
    gameName: 'Fortnite',
    status: 'undetected',
    statusLabel: 'Безопасен',
    shortDesc: 'Полный контроль над матчем — легитный софт, приятные визуальные функции и максимальная незаметность для античита.',
    fullDesc: 'Чистый визуальный пакет для Fortnite: игроки, оружие по редкости, транспорт и безопасный стрим-пруф режим.',
    plans: makePlans(240, 1050, 1990),
    accentTint: '#8a98ff',
    characterVariant: 'stealth',
    features: ESP_ONLY_FEATURES,
    systemReqs: DEFAULT_SYSTEM_REQS,
    reviews: DEFAULT_REVIEWS,
  },
  {
    slug: 'ghost-deadlock',
    title: 'DeadLock',
    gameId: 'deadlock',
    gameName: 'DeadLock',
    status: 'undetected',
    statusLabel: 'Безопасен',
    shortDesc: 'Преимущество в каждом матче: ESP по героям и крипам, Aimbot с плавной наводкой на голову.',
    fullDesc: 'Софт для DeadLock: автодобивание душ (Soul Denier), аимбот с учётом скорости снарядов и полный ESP по способностям.',
    plans: makePlans(190, 750, 1450),
    accentTint: '#98a6ff',
    characterVariant: 'cyber',
    features: DEFAULT_FULL_FEATURES,
    systemReqs: DEFAULT_SYSTEM_REQS,
    reviews: DEFAULT_REVIEWS,
  },
  {
    slug: 'ghost-squad',
    title: 'Squad',
    gameId: 'squad',
    gameName: 'Squad',
    status: 'undetected',
    statusLabel: 'Безопасен',
    shortDesc: 'Squad без слепых зон: враги, техника и точки респауна на карте. Читаешь бой на всю глубину, а не на 50 метров.',
    fullDesc: 'Тактическое превосходство в Squad: отображение FOB, хабов, миномётов, техники и вражеских отделений на любой дистанции.',
    plans: makePlans(290, 1290, 2390),
    accentTint: '#8094ff',
    characterVariant: 'sniper',
    features: DEFAULT_FULL_FEATURES,
    systemReqs: DEFAULT_SYSTEM_REQS,
    reviews: DEFAULT_REVIEWS,
  },
  {
    slug: 'ghost-bodycam',
    title: 'Bodycam',
    gameId: 'bodycam',
    gameName: 'Bodycam',
    status: 'undetected',
    statusLabel: 'Безопасен',
    shortDesc: 'Полный контроль над BODYCAM — враги и дистанция на ESP + точный Aimbot.',
    fullDesc: 'Адаптивный софт под реалистичную камеру Bodycam: коррекция отдачи, точный ESP даже в полной темноте и тихий аим.',
    plans: makePlans(220, 890, 1690),
    accentTint: '#98a6ff',
    characterVariant: 'tactical',
    features: DEFAULT_FULL_FEATURES,
    systemReqs: DEFAULT_SYSTEM_REQS,
    reviews: DEFAULT_REVIEWS,
  },
  {
    slug: 'ghost-dbd',
    title: 'Dead By Daylight',
    gameId: 'dbd',
    gameName: 'Dead by Daylight',
    status: 'undetected',
    statusLabel: 'Безопасен',
    shortDesc: 'Видишь всю карту Dead by Daylight: генераторы, крюки и маньяка. Успеваешь к тиммейтам раньше, чем их найдут.',
    fullDesc: 'Умный ESP и Auto-Skillcheck для Dead by Daylight: тотемы, люки, паллеты, аура убийцы и мгновенные идеальные проверки.',
    plans: makePlans(160, 650, 1250),
    accentTint: '#ab8fff',
    characterVariant: 'stealth',
    features: ESP_ONLY_FEATURES,
    systemReqs: DEFAULT_SYSTEM_REQS,
    reviews: DEFAULT_REVIEWS,
  },
  {
    slug: 'ghost-arena-breakout-lite',
    title: 'ABI ESP',
    gameId: 'abi',
    gameName: 'Arena Breakout: Infinite',
    status: 'updating',
    statusLabel: 'Обновляется',
    shortDesc: 'Только визуал для Arena Breakout: игроки, боты и лут сквозь стены. Самый тихий вариант — в стрельбу ничего не вмешивается.',
    fullDesc: 'Временное обновление под свежий патч античита ACE. Подписки всех текущих пользователей заморожены до завершения работ.',
    plans: makePlans(290, 1250, 2290),
    accentTint: '#ffeca2',
    characterVariant: 'stealth',
    features: ESP_ONLY_FEATURES,
    systemReqs: DEFAULT_SYSTEM_REQS,
    reviews: DEFAULT_REVIEWS,
  },
  {
    slug: 'ghost-arena-breakout',
    title: 'ABI',
    gameId: 'abi',
    gameName: 'Arena Breakout: Infinite',
    status: 'updating',
    statusLabel: 'Обновляется',
    shortDesc: 'Полный арсенал для Arena Breakout: ESP, аим и радар в одной сборке. Видишь весь рейд ещё до первого выстрела.',
    fullDesc: 'Полная версия ABI на техническом обновлении для сохранения 100% статуса безопасности после патча игры.',
    plans: makePlans(420, 1890, 3490),
    accentTint: '#ffeca2',
    characterVariant: 'sniper',
    features: DEFAULT_FULL_FEATURES,
    systemReqs: DEFAULT_SYSTEM_REQS,
    reviews: DEFAULT_REVIEWS,
  },
  {
    slug: 'ghost-apex-legends',
    title: 'Apex Legends',
    gameId: 'apex',
    gameName: 'Apex Legends',
    status: 'updating',
    statusLabel: 'Обновляется',
    shortDesc: 'Держи темп Apex: подсветка врагов, лут и трекинг сквозь укрытия. Ротации читаются раньше, чем начинается замес.',
    fullDesc: 'Софт для Apex Legends с легит-трекингом, глоу-подсветкой и контролем отдачи. Сейчас проходит плановую адаптацию под сезон.',
    plans: makePlans(290, 1290, 2390),
    accentTint: '#ffeca2',
    characterVariant: 'cyber',
    features: DEFAULT_FULL_FEATURES,
    systemReqs: DEFAULT_SYSTEM_REQS,
    reviews: DEFAULT_REVIEWS,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getMinPrice(product: Product): number {
  return Math.min(...product.plans.map((p) => p.priceRub));
}
