export type FlavorId = 'yuzu' | 'blood-orange' | 'peach';

export type BadgeRole = 'accent' | 'primary' | 'soft';

export interface FlavorThemeTokens {
  primaryHex: string;
  creamHex: string;
  accentHex: string;
  accentHoverHex: string;
  accentSoftHex: string;
  pillSoftHex: string;
  inkHex: string;
  primaryInkHex: string;
  onPrimaryHex: string;
  halftoneRgb: string;
}

export const FLAVOR_THEMES: Record<FlavorId, FlavorThemeTokens> = {
  yuzu: {
    primaryHex: '#FF4D1C',
    creamHex: '#FFF9ED',
    accentHex: '#FFD43B',
    accentHoverHex: '#FFE066',
    accentSoftHex: '#FFECB3',
    pillSoftHex: '#A7F3D0',
    inkHex: '#111111',
    primaryInkHex: '#B8290E',
    onPrimaryHex: '#111111',
    halftoneRgb: '255, 77, 28',
  },
  'blood-orange': {
    primaryHex: '#D83121',
    creamHex: '#FFF5F3',
    accentHex: '#FF785A',
    accentHoverHex: '#FF9077',
    accentSoftHex: '#FFD3C9',
    pillSoftHex: '#FFD1C4',
    inkHex: '#111111',
    primaryInkHex: '#B42416',
    onPrimaryHex: '#FFFFFF',
    halftoneRgb: '216, 49, 33',
  },
  peach: {
    primaryHex: '#EE5336',
    creamHex: '#FFF7EE',
    accentHex: '#FFBE6B',
    accentHoverHex: '#FFCE8E',
    accentSoftHex: '#FFE4C2',
    pillSoftHex: '#D1FAE5',
    inkHex: '#111111',
    primaryInkHex: '#B93014',
    onPrimaryHex: '#111111',
    halftoneRgb: '238, 83, 54',
  },
};

export interface FlavorInfo {
  id: FlavorId;
  pillLabel: string;
  name: string;
  tagline: string;
  accentHex: string;
  heroBgHex: string;
  cardBgHex: string;
  image: string;
  calories: number;
  sugar: string;
  juicePct: string;
  botanicals: string[];
  description: string;
  singlePrice: number;
  packPrice: number;
}

export const FLAVORS: FlavorInfo[] = [
  {
    id: 'yuzu',
    pillLabel: '[YUZU]',
    name: 'Kochi Yuzu',
    tagline: 'Electric tart citrus with cold-pressed lemon snap',
    accentHex: '#FFD43B',
    heroBgHex: '#FF4D1C',
    cardBgHex: '#FFF1B8',
    image: '/assets/can-yuzu.png',
    calories: 35,
    sugar: '7g organic agave',
    juicePct: '18% real juice',
    botanicals: ['Kochi Yuzu Peel', 'Meyer Lemon', 'Green Cardamom'],
    description:
      'Cold-pressed Japanese yuzu zest delivers bright aromatic bite, lifted by crisp mountain spring fizz and green cardamom.',
    singlePrice: 3.25,
    packPrice: 34,
  },
  {
    id: 'blood-orange',
    pillLabel: '[BLOOD ORANGE]',
    name: 'Blood Orange',
    tagline: 'Ruby Sicilian harvest with pink peppercorn kick',
    accentHex: '#FF785A',
    heroBgHex: '#D83121',
    cardBgHex: '#FFD1C4',
    image: '/assets/can-blood-orange.png',
    calories: 35,
    sugar: '8g organic agave',
    juicePct: '20% real juice',
    botanicals: ['Sicilian Blood Orange', 'Crushed Pink Pepper', 'Hibiscus'],
    description:
      'Sun-drenched ruby oranges pressed whole with rind oil, finished with subtle botanical warmth and sharp carbonation.',
    singlePrice: 3.25,
    packPrice: 34,
  },
  {
    id: 'peach',
    pillLabel: '[PEACH]',
    name: 'Wild Peach',
    tagline: 'Ripe orchard stone fruit balanced by garden mint',
    accentHex: '#FFBE6B',
    heroBgHex: '#EE5336',
    cardBgHex: '#FFE0D4',
    image: '/assets/can-peach.png',
    calories: 35,
    sugar: '7g organic agave',
    juicePct: '17% real juice',
    botanicals: ['Heirloom White Peach', 'Yuzu Squeeze', 'Fresh Mint'],
    description:
      'Velvety wild peach nectar cut with bright citrus acid and cold-steeped garden mint for a crisp dry finish.',
    singlePrice: 3.25,
    packPrice: 34,
  },
];

export interface PackPreset {
  id: string;
  label: string;
  themeFlavor: FlavorId;
  counts: Record<FlavorId, number>;
}

export const PACK_PRESETS: PackPreset[] = [
  {
    id: 'variety',
    label: 'Citrus Trifecta (4/4/4)',
    themeFlavor: 'yuzu',
    counts: { yuzu: 4, 'blood-orange': 4, peach: 4 },
  },
  {
    id: 'zest-duo',
    label: 'Blood Orange Mix (6/6)',
    themeFlavor: 'blood-orange',
    counts: { yuzu: 6, 'blood-orange': 6, peach: 0 },
  },
  {
    id: 'all-yuzu',
    label: 'Pure Yuzu Crate (12)',
    themeFlavor: 'yuzu',
    counts: { yuzu: 12, 'blood-orange': 0, peach: 0 },
  },
  {
    id: 'sunset',
    label: 'Sunset Peach Mix (6/6)',
    themeFlavor: 'peach',
    counts: { yuzu: 0, 'blood-orange': 6, peach: 6 },
  },
];

export interface IngredientPillar {
  title: string;
  origin: string;
  headline: string;
  body: string;
  badge: string;
  badgeRole: BadgeRole;
}

export const INGREDIENT_PILLARS: IngredientPillar[] = [
  {
    title: 'Whole-Pressed Yuzu Peel',
    origin: 'Kochi Prefecture harvest',
    headline: 'Aromatic oils from cold-pressed rind',
    body: 'Instead of lab-made citrus flavoring, we press fresh mountain-grown yuzu skins under cold pressure so every fizz carries real oil sparkle.',
    badge: 'COLD-PRESSED',
    badgeRole: 'accent',
  },
  {
    title: 'Sicilian Blood Orange',
    origin: 'Volcanic slopes of Mt. Etna',
    headline: 'Deep ruby pigment & natural tartness',
    body: 'Harvested at peak winter frost when anthocyanins spike, giving Blood Orange ZING! its vivid crimson hue and crisp bittersweet balance.',
    badge: 'ZERO DYES',
    badgeRole: 'primary',
  },
  {
    title: 'Wild Steeped Botanicals',
    origin: 'Small-batch herbal infusion',
    headline: 'Cardamom, rosemary & bruised mint',
    body: 'Gentle cold botanical extraction rounds out sharp fruit acidity with savory garden complexity — zero stevia aftertaste, ever.',
    badge: '35 CALORIES',
    badgeRole: 'soft',
  },
];

export interface StockistCity {
  city: string;
  state: string;
  spots: {
    name: string;
    neighborhood: string;
    address: string;
    aisle: string;
  }[];
}

export const STOCKISTS: StockistCity[] = [
  {
    city: 'Austin',
    state: 'TX',
    spots: [
      { name: 'Royal Blue Grocery', neighborhood: 'South Congress', address: '1629 S Congress Ave', aisle: 'Cold Grab-N-Go Cooler #2' },
      { name: 'Thom’s Market', neighborhood: 'Barton Springs', address: '1418 Barton Springs Rd', aisle: 'Craft Beverage Endcap' },
      { name: 'Tiny Grocer', neighborhood: 'Hyde Park', address: '4300 Speedway', aisle: 'Botanical Sodas Shelf' },
    ],
  },
  {
    city: 'Brooklyn',
    state: 'NY',
    spots: [
      { name: 'Marlow & Daughters', neighborhood: 'Williamsburg', address: '95 Broadway', aisle: 'Front Glass Fridge' },
      { name: 'Pop Up Grocer', neighborhood: 'Greenpoint', address: '181 Franklin St', aisle: 'Featured New Arrivals' },
      { name: 'Depanneur', neighborhood: 'Wythe Ave', address: '242 Wythe Ave', aisle: 'Counter Beverage Case' },
    ],
  },
  {
    city: 'Los Angeles',
    state: 'CA',
    spots: [
      { name: 'Erewhon Market', neighborhood: 'Silver Lake', address: '4121 Santa Monica Blvd', aisle: 'Tonic & Sparkling Wall' },
      { name: 'Larchmont Wine & Cheese', neighborhood: 'Larchmont', address: '223 N Larchmont Blvd', aisle: 'Lower Drink Fridge' },
      { name: 'Cookbook Market', neighborhood: 'Echo Park', address: '1549 Echo Park Ave', aisle: 'Center Produce Cooler' },
    ],
  },
  {
    city: 'Chicago',
    state: 'IL',
    spots: [
      { name: 'Foxtrot Corner Store', neighborhood: 'West Loop', address: '1019 W Fulton Market', aisle: 'Chilled Soda Case' },
      { name: 'L&M Fine Foods', neighborhood: 'Lincoln Square', address: '4539 N Lincoln Ave', aisle: 'Craft Mixers Aisle' },
      { name: 'All Together Now', neighborhood: 'Ukrainian Village', address: '2119 W Chicago Ave', aisle: 'Takeaway Fridge' },
    ],
  },
];

export interface JournalEntry {
  id: string;
  tag: string;
  readTime: string;
  title: string;
  excerpt: string;
  fullText: string[];
  badgeRole: BadgeRole;
}

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: 'cold-press',
    tag: 'CRAFT',
    readTime: '3 MIN READ',
    title: 'Why Cold-Pressing Citrus Skins Beats Concentrate Every Time',
    excerpt: 'Heat pasteurization flattens volatile terpenes in seconds. Here is how our 38°F cold-press run locks in sharp aroma.',
    fullText: [
      'Most canned sparkling drinks rely on shelf-stable citrus concentrates boiled down for freight efficiency. The first thing lost in that boil is limonene and floral zest aroma — the exact snap that makes fresh fruit feel alive.',
      'At ZING!, our fruit partners cold-press whole yuzu and blood orange rinds within 18 hours of harvest at 38°F. We blend the cold-pressed oil micro-emulsion straight into high-pressure carbonated spring water right before seaming.',
      'The result hits your nose before your first sip: crisp, bright, unmistakably real fruit with zero syrupy weight.',
    ],
    badgeRole: 'accent',
  },
  {
    id: 'loud-fizz',
    tag: 'FORMULA',
    readTime: '4 MIN READ',
    title: '35 Calories, Zero Stevia: Solving the Modern Soda Trap',
    excerpt: 'Why we ditched erythritol and monk fruit for a light touch of organic blue agave and culinary botanicals.',
    fullText: [
      'Take one sip of a typical "zero sugar" functional soda and you immediately recognize that metallic linger at the back of your palate. Artificial and hyper-sweet leaf extracts mask real fruit balance.',
      'Instead, ZING! uses 17–20% actual cold-pressed juice paired with just 7–8 grams of raw organic agave per can — keeping total calories at 35 while letting botanical rosemary, green cardamom, and bruised mint finish clean and dry.',
    ],
    badgeRole: 'primary',
  },
  {
    id: 'loud-stripes',
    tag: 'STUDIO',
    readTime: '2 MIN READ',
    title: 'Sunburst Stripes & Ink Borders: Inside the ZING! Can Redesign',
    excerpt: 'We threw out pastel minimalism in favor of bold editorial ink lines, halftone warmth, and joyful soda typography.',
    fullText: [
      'Walk down any grocery cooler aisle today and every beverage can looks like a muted meditation app. Soda is supposed to feel cold, loud, and celebratory.',
      'Inspired by 1970s citrus crate labels and screenprinted zine posters, our custom ZING! aluminum wrapper pairs tactile matte frost finish with loud sunburst stripes and chunky hand-lettered type that pops off the shelf.',
    ],
    badgeRole: 'soft',
  },
];

export function getBadgeStyle(role: BadgeRole): { backgroundColor: string; color: string } {
  switch (role) {
    case 'primary':
      return { backgroundColor: 'var(--theme-primary)', color: 'var(--theme-on-primary)' };
    case 'soft':
      return { backgroundColor: 'var(--theme-pill-soft)', color: 'var(--theme-ink)' };
    case 'accent':
    default:
      return { backgroundColor: 'var(--theme-accent)', color: 'var(--theme-ink)' };
  }
}
