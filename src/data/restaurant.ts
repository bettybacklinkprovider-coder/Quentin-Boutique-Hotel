export const RESTAURANT_IMAGES = {
  heroScallops: '/src/assets/images/hero_scallops_1797854198458.jpg',
  menuLamb: '/src/assets/images/menu_lamb_1797854197518.jpg',
  chefPlating: '/src/assets/images/chef_plating_1797854196817.jpg',
  reserveTable: '/src/assets/images/reserve_table_1797854200074.jpg',
} as const;

export const RESTAURANT_INFO = {
  name: 'Ember & Salt',
  addressLine1: '128 Maple Avenue',
  addressLine2: 'Rivermere, CA',
  phone: '(707) 555-0194',
  email: 'reservations@emberandsalt.example',
  hoursLabel: 'Wed – Sun, 5:00 PM – 10:00 PM',
  closedDaysLabel: 'Closed Monday & Tuesday',
  seasonLabel: 'Autumn / Winter Harvest Menu',
  tastingPrice: 145,
  pairingPrice: 95,
  nonAlcoholicPairingPrice: 55,
} as const;

export type DietaryTag = 'GF' | 'V' | 'DF';
export type CourseKey = 'first' | 'mains' | 'desserts' | 'cellar';

export interface MenuDish {
  id: string;
  name: string;
  subtitle: string;
  course: CourseKey;
  price: number;
  featured: boolean;
  description: string;
  sourcing: string;
  pairing: string;
  dietary: DietaryTag[];
  image?: string;
}

export const MENU_COURSES: { key: CourseKey; label: string }[] = [
  { key: 'first', label: 'First' },
  { key: 'mains', label: 'Mains' },
  { key: 'desserts', label: 'Desserts' },
  { key: 'cellar', label: 'Cellar' },
];

export const FEATURED_DISHES: MenuDish[] = [
  {
    id: 'squash-veloute',
    name: 'Roasted Squash Velouté',
    subtitle: 'Brown butter, roasted seeds, fresh herbs',
    course: 'first',
    price: 24,
    featured: true,
    description:
      'Honeynut and kuri squash roasted over white oak embers until deeply caramelized, folded with cultured brown butter, toasted pepitas, and garden chervil.',
    sourcing: 'Dry-farmed squash from Willow Creek Farm, Rivermere Valley.',
    pairing: '2022 Domaine Huet Vouvray Sec, Loire Valley',
    dietary: ['GF', 'V'],
  },
  {
    id: 'seared-scallops',
    name: 'Seared Sea Scallops',
    subtitle: 'Cauliflower purée, charred leek, citrus',
    course: 'first',
    price: 36,
    featured: true,
    description:
      'Dry-packed coastal scallops seared hard in cast iron over silky roasted cauliflower purée, charred leek ribbons, Meyer lemon zest, and pressed herb oil.',
    sourcing: 'Day-boat scallops from Fort Bragg; organic citrus from Ojai groves.',
    pairing: '2021 Chablis Premier Cru Montmains, Burgundy',
    dietary: ['GF'],
    image: RESTAURANT_IMAGES.heroScallops,
  },
  {
    id: 'herb-crusted-lamb',
    name: 'Herb-Crusted Lamb',
    subtitle: 'Spring vegetables, rosemary jus',
    course: 'mains',
    price: 58,
    featured: true,
    description:
      'Pasture-raised lamb loin rested in wild thyme, garlic, and juniper, served rosy beside glazed heirloom baby carrots, edible blossoms, and forty-eight-hour rosemary jus.',
    sourcing: 'Sonoma pasture-raised lamb; carrots pulled the morning of service.',
    pairing: '2020 Syrah, North Coast Estate, Sonoma',
    dietary: ['GF', 'DF'],
    image: RESTAURANT_IMAGES.menuLamb,
  },
  {
    id: 'dark-chocolate-terrine',
    name: 'Dark Chocolate Terrine',
    subtitle: 'Olive oil, sea salt, seasonal fruit',
    course: 'desserts',
    price: 21,
    featured: true,
    description:
      'Single-origin 72% dark chocolate set with whipped mascarpone, finished with first-press Arbequina olive oil, flaky Pacific sea salt, and roasted winter figs.',
    sourcing: 'Estate olive oil from Capay Hills; flake salt harvested off Mendocino.',
    pairing: '2016 Banyuls Rimage, Domaine de la Rectorie',
    dietary: ['GF', 'V'],
  },
];

export const FULL_MENU_DISHES: MenuDish[] = [
  ...FEATURED_DISHES,
  {
    id: 'charred-sunchoke',
    name: 'Coal-Charred Sunchoke',
    subtitle: 'Smoked hazelnut, black garlic, sorrel',
    course: 'first',
    price: 22,
    featured: false,
    description:
      'Whole sunchokes slow-baked in hearth ash, dressed with aged black garlic emulsion, crushed toasted hazelnuts, and crisp wood sorrel.',
    sourcing: 'Redwood Ridge Market Garden, 9 miles west of Rivermere.',
    pairing: '2022 Grüner Veltliner, Wachau',
    dietary: ['GF', 'V', 'DF'],
  },
  {
    id: 'hearth-turbot',
    name: 'Wood-Roasted Turbot',
    subtitle: 'Fennel pollen, saffron fumet, sea beans',
    course: 'mains',
    price: 54,
    featured: false,
    description:
      'Line-caught Pacific turbot roasted on the bone over fading coals, resting in delicate saffron shellfish broth with braised fennel and coastal sea beans.',
    sourcing: 'Hook-and-line day catch delivered daily from Bodega Bay.',
    pairing: '2021 Meursault Les Narvaux, Côte de Beaune',
    dietary: ['GF'],
  },
  {
    id: 'wild-mushroom-agnelotti',
    name: 'Chanterelle Agnolotti',
    subtitle: 'Aged parmigiano, pine needle butter, sage',
    course: 'mains',
    price: 42,
    featured: false,
    description:
      'Hand-folded egg pasta filled with roasted golden chanterelles and ricotta, glazed in brown butter steeped with crisp sage and young pine needles.',
    sourcing: 'Foraged coastal chanterelles; heritage durum milled in Petaluma.',
    pairing: '2019 Barbaresco, Piedmont',
    dietary: ['V'],
  },
  {
    id: 'poached-quince',
    name: 'Saffron-Poached Quince',
    subtitle: 'Cultured cream, buckwheat crisp, honey',
    course: 'desserts',
    price: 19,
    featured: false,
    description:
      'Autumn quince gently poached until ruby in verjus and saffron threads, served cool over tangy cultured cream with toasted buckwheat tuile.',
    sourcing: 'Heirloom quince trees at Alderbrook Orchard.',
    pairing: '2021 Riesling Auslese, Mosel',
    dietary: ['GF', 'V'],
  },
  {
    id: 'vintage-champagne',
    name: 'Extra Brut Champagne',
    subtitle: 'Grower Blanc de Blancs, by the glass',
    course: 'cellar',
    price: 32,
    featured: false,
    description:
      'Chalk-driven Côte des Blancs sparkling wine with toasted brioche, crisp green pear, and fine persistent mousse. Served in hand-blown crystal.',
    sourcing: 'Small-parcel grower bottling imported directly from Le Mesnil.',
    pairing: 'Ideal aperitif or alongside coastal shellfish',
    dietary: ['GF', 'V', 'DF'],
  },
  {
    id: 'non-alcoholic-infusion',
    name: 'Roasted Fig & Juniper Spritz',
    subtitle: 'House botanical infusion, verjus, soda',
    course: 'cellar',
    price: 16,
    featured: false,
    description:
      'Zero-proof seasonal aperitif steeped in fire-roasted fig leaf, crushed juniper berries, bitter orange peel, and bright unfermented grape verjus.',
    sourcing: 'Botanicals gathered weekly from our courtyard kitchen garden.',
    pairing: 'Crafted to bridge first courses and wood-fired mains',
    dietary: ['GF', 'V', 'DF'],
  },
];

export const CHEF_PROFILE = {
  name: 'Julian Mercer',
  role: 'Executive Chef & Founder',
  tenure: 'Est. 2018 · Rivermere, California',
  quote:
    'Fire strips away pretense. When you cook only with live embers, sea salt, and what was harvested that morning, the ingredient has nowhere to hide.',
  bio: [
    'Trained along the Pacific coast and in small wood-fired dining rooms across Copenhagen and San Sebastián, Julian Mercer opened Ember & Salt in 2018 as a forty-two-seat study in quiet seasonal restraint.',
    'Each evening menu is drafted at noon after reviewing crates from seven neighboring farms, orchardists, and day-boat fishers. Nothing travels more than a few hours before meeting the hearth.',
  ],
  purveyors: [
    { name: 'Willow Creek Farm', focus: 'Dry-farmed squash, roots & brassicas' },
    { name: 'Bodega Day-Boats', focus: 'Line-caught turbot, scallops & rockfish' },
    { name: 'Alderbrook Orchard', focus: 'Quince, winter figs & heirloom pears' },
    { name: 'Capay Hills Mill', focus: 'Single-estate first-press olive oils' },
  ],
};

export interface SeatingOption {
  id: 'dining-room' | 'chefs-counter' | 'terrace';
  label: string;
  description: string;
  maxParty: number;
}

export const SEATING_OPTIONS: SeatingOption[] = [
  {
    id: 'dining-room',
    label: 'Main Dining Room',
    description: 'Candlelit timber tables with quiet acoustics.',
    maxParty: 8,
  },
  {
    id: 'chefs-counter',
    label: "Chef's Counter",
    description: 'Six seats overlooking the hearth and plating pass.',
    maxParty: 4,
  },
  {
    id: 'terrace',
    label: 'Garden Terrace',
    description: 'Covered courtyard seating with radiant warmth.',
    maxParty: 6,
  },
];

export const TIME_SLOTS = [
  '5:00 PM',
  '5:30 PM',
  '6:00 PM',
  '6:30 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
] as const;

export const OCCASIONS = [
  'None',
  'Anniversary',
  'Birthday',
  'Business Dinner',
  'Celebration',
] as const;
