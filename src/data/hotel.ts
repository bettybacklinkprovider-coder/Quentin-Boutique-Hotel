export const HOTEL_IMAGES = {
  heroSuite: '/src/assets/images/hotel_hero_suite_1798096067690.jpg',
  roomDeluxe: '/src/assets/images/hotel_room_deluxe_1798096067989.jpg',
  breakfast: '/src/assets/images/hotel_breakfast_1798096067251.jpg',
  lounge: '/src/assets/images/hotel_lounge_1798096068366.jpg',
} as const;

export const HOTEL_INFO = {
  name: 'Quentin Boutique Hotel',
  tagline: 'A refined urban sanctuary along the historic Amsterdam canals.',
  addressLine1: 'Leidsekade 89',
  addressLine2: '1017 PN Amsterdam, Netherlands',
  phone: '+31 20 626 2187',
  email: 'stay@quentinbotiquehotel.example',
  checkInTime: '3:00 PM',
  checkOutTime: '11:00 AM',
} as const;

export interface RoomType {
  id: string;
  name: string;
  subtitle: string;
  pricePerNight: number;
  maxGuests: number;
  sizeSqM: number;
  bedType: string;
  description: string;
  features: string[];
  image: string;
}

export const ROOM_TYPES: RoomType[] = [
  {
    id: 'cosy-urban',
    name: 'Cosy Urban Double',
    subtitle: 'Warm courtyard view & bespoke queen bed',
    pricePerNight: 185,
    maxGuests: 2,
    sizeSqM: 22,
    bedType: 'Queen Size Bed',
    description:
      'Designed for intimate city getaways. Features herringbone parquet flooring, custom walnut joinery, rainfall walk-in shower, and Aesop botanical bath amenities.',
    features: ['Courtyard view', 'Rainfall shower', 'Espresso bar', 'High-speed Wi-Fi', 'Aesop toiletries'],
    image: HOTEL_IMAGES.roomDeluxe,
  },
  {
    id: 'deluxe-canal',
    name: 'Deluxe Canal Suite',
    subtitle: 'Panoramic canal view & sitting alcove',
    pricePerNight: 280,
    maxGuests: 3,
    sizeSqM: 35,
    bedType: 'King Size Bed',
    description:
      'Imposing arched windows framing historic Amsterdam waterways. Includes a velvet reading armchair, antique brass fixtures, plush king bedding, and complimentary minibar.',
    features: ['Direct canal view', 'Sitting alcove', 'Complimentary minibar', 'Marshall Bluetooth speaker', 'Bathrobes & slippers'],
    image: HOTEL_IMAGES.heroSuite,
  },
  {
    id: 'heritage-loft',
    name: 'Heritage Loft',
    subtitle: 'Exposed beams & vaulted top-floor charm',
    pricePerNight: 340,
    maxGuests: 3,
    sizeSqM: 42,
    bedType: 'King Size Bed + Daybed',
    description:
      'Located under the restored timber roof beams of our 18th-century canal house. Offers dramatic vertical space, skylight views over city rooftops, and a deep soaking bathtub.',
    features: ['Top-floor roof beams', 'Deep soaking tub', 'Nespresso Atelier', 'Skylight views', 'Turndown service'],
    image: HOTEL_IMAGES.lounge,
  },
];

export interface Amenity {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export const HOTEL_AMENITIES: Amenity[] = [
  {
    id: 'breakfast',
    title: 'Artisanal Morning Spread',
    subtitle: 'Served daily in the garden conservatory',
    description:
      'Freshly baked sourdough from local artisanal bakers, organic farm eggs, seasonal berries, Greek yogurt, and specialty barista coffee served until 11:00 AM.',
    image: HOTEL_IMAGES.breakfast,
  },
  {
    id: 'lounge',
    title: 'The Library & Fireplace Lounge',
    subtitle: 'Quiet retreat with curated art and rare books',
    description:
      'Unwind by the open hearth with a glass of European wine or tea from our curated library selection. Open exclusively for hotel guests 24 hours.',
    image: HOTEL_IMAGES.lounge,
  },
  {
    id: 'concierge',
    title: 'Bespoke City Concierge',
    subtitle: 'Curated Amsterdam experiences',
    description:
      'Our concierge team arranges private museum tours, canal boat charters on classic wooden sloops, bicycle rentals, and hard-to-find dining reservations.',
    image: HOTEL_IMAGES.heroSuite,
  },
];

export const NEIGHBORHOOD_SPOTS = [
  { name: 'Rijksmuseum & Van Gogh Museum', distance: '8 min walk', type: 'Culture' },
  { name: 'Vondelpark', distance: '5 min walk', type: 'Nature' },
  { name: '9 Streets (De Negen Straatjes)', distance: '10 min stroll', type: 'Shopping & Cafes' },
  { name: 'Concertgebouw', distance: '12 min walk', type: 'Music' },
];
