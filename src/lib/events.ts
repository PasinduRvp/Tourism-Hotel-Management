// Event prices are the partner's PDF prices plus our markup, shown in USD.
// Change the rate or the markup here and every event price updates.
const LKR_PER_USD = 300;
const MARKUP_PERCENT = 150;

// Integer maths so e.g. Rs 8,800 lands on exactly $44, then always round up
export const usdFromUsd = (usd: number) => Math.ceil((usd * MARKUP_PERCENT) / 100);
export const usdFromLkr = (lkr: number) => Math.ceil((lkr * MARKUP_PERCENT) / (LKR_PER_USD * 100));

// Photos taken from the partner's PDFs, stored under public/events/<event>/
export type EventPhoto = { src: string; alt: string };
const photo = (src: string, alt: string): EventPhoto => ({ src: `/events/${src}.webp`, alt });

export const EVENT_PHOTOS = {
  retreat: {
    hero: photo('yoga-retreat/adams-peak-sunrise', 'Sunrise over Sri Pada (Adam\'s Peak) above the clouds'),
    massage: photo('yoga-retreat/ayurvedic-massage', 'Ayurvedic oil massage'),
    negombo: photo('yoga-retreat/negombo-beach', 'Waves on the beach at Negombo'),
    palms: photo('yoga-retreat/palm-sunset', 'Palm trees at sunset'),
    pavilion: photo('yoga-retreat/yoga-pavilion', 'Yoga in an open pavilion facing the mountains'),
    falls: photo('yoga-retreat/bambarakanda-falls', 'Bambarakanda waterfall'),
    sriPada: photo('yoga-retreat/sri-pada-night', 'The lit path up Sri Pada at night'),
    temple: photo('yoga-retreat/temple-buddha', 'Buddha statue at an ancient temple'),
    matara: photo('yoga-retreat/matara-beach', 'Paravi Duwa temple island on Matara beach'),
    sunset: photo('yoga-retreat/beach-sunset', 'Sunset over the southern coast'),
  },
  pranavya: {
    hero: photo('pranavya/mountain-view', 'Looking out over the Belihuloya mountains'),
    meditation: photo('pranavya/waterfall-meditation', 'Meditating at the foot of a waterfall'),
    pose: photo('pranavya/waterfall-yoga', 'Yoga pose on the rocks below a waterfall'),
    forest: photo('pranavya/forest-yoga', 'Group yoga among the pine trees'),
    viewpoint: photo('pranavya/group-yoga-viewpoint', 'Group yoga at a mountain viewpoint'),
    lunch: photo('pranavya/group-at-falls', 'Group sharing lunch by the falls'),
    bambarakanda: photo('pranavya/bambarakanda', 'Bambarakanda falls framed by a tree'),
  },
  adventures: {
    hero: photo('belihuloya/grassland', 'Grassland and forest in the Belihuloya hills'),
    hiking: photo('belihuloya/hikers', 'Hikers on a grassy hillside'),
    summit: photo('belihuloya/summit', 'Hiker resting on a rocky summit'),
    camping: photo('belihuloya/camping', 'Tents pitched in the misty mountains'),
    safari: photo('belihuloya/jeep-safari', 'Group with their safari jeep'),
    kayaking: photo('belihuloya/reservoir-dusk', 'Samanalawawa reservoir at dusk'),
    stays: photo('belihuloya/pine-forest', 'Tall pine forest'),
  },
};

export type EventOption = {
  id: string;
  name: string;
  group: string;
  detail?: string;
  level?: 'Beginner' | 'Intermediate' | 'Pro';
  duration?: string;
  photo?: EventPhoto;
  price: number | null;
  /** person: price x participants. vehicle: price per vehicle of `capacity` people. */
  unit: 'person' | 'vehicle';
  capacity?: number;
  minPeople?: number;
};

export type EventSummary = {
  slug: string;
  path: string;
  title: string;
  tagline: string;
  duration: string;
  location: string;
  image: string;
  imageAlt: string;
  ledBy?: string;
  options: EventOption[];
};

export const PARTNER = {
  name: 'Yoga with Shyam',
  place: 'Belihuloya',
  lead: 'Master Shyam',
  bio: 'An accredited yoga instructor and martial arts teacher, Master Shyam was introduced to yoga by a Canadian monk in his early twenties and has spent his life practising it since. He has been a member of the Sri Lanka Jeet Kune Do Federation since 1982.',
};

export const YOGA_RETREAT: EventSummary = {
  slug: 'yoga-retreat',
  path: '/events/yoga-retreat',
  title: 'Sri Lanka Yoga Retreat',
  tagline: '10 days of breath, nature and inner stillness',
  duration: '10 days',
  location: 'Negombo · Belihuloya · Matara',
  image: EVENT_PHOTOS.retreat.hero.src,
  imageAlt: EVENT_PHOTOS.retreat.hero.alt,
  ledBy: `${PARTNER.name}, ${PARTNER.place}`,
  options: [
    { id: 'retreat-10', name: '10-Day Yoga Retreat', group: 'Retreat', price: null, unit: 'person', detail: 'Small group, 10-12 people' },
  ],
};

const PRANAVYA_MIN = 5;

export const PRANAVYA: EventSummary = {
  slug: 'pranavya',
  path: '/events/pranavya',
  title: 'One-Day Pranavya',
  tagline: 'Yoga, breathwork and meditation in the mountains of Belihuloya',
  duration: '1 day · about 7 hours',
  location: 'Belihuloya',
  image: EVENT_PHOTOS.pranavya.pose.src,
  imageAlt: EVENT_PHOTOS.pranavya.pose.alt,
  ledBy: `${PARTNER.name}, ${PARTNER.place}`,
  options: [
    {
      id: 'pranavya-hike', name: 'Hike Bambarakanda', group: 'One-day programme', duration: 'About 7 hours',
      detail: 'Hike to Sri Lanka\'s tallest waterfall, with yoga and breathwork at the falls.',
      photo: EVENT_PHOTOS.pranavya.bambarakanda, price: usdFromUsd(30), unit: 'person', minPeople: PRANAVYA_MIN,
    },
    {
      id: 'pranavya-safari', name: 'Mountain Safari to Baker\'s Bend', group: 'One-day programme', duration: 'About 7 hours',
      detail: 'Jeep safari to a 360° viewpoint at 5,000 ft, with yoga above the clouds.',
      photo: EVENT_PHOTOS.adventures.safari, price: usdFromUsd(30), unit: 'person', minPeople: PRANAVYA_MIN,
    },
    {
      id: 'pranavya-kayak', name: 'Kayak Samanalawawa', group: 'One-day programme', duration: 'About 7 hours',
      detail: 'Mindfulness kayaking and breathwork on the calm Samanala reservoir.',
      photo: EVENT_PHOTOS.adventures.kayaking, price: usdFromUsd(50), unit: 'person', minPeople: PRANAVYA_MIN,
    },
  ],
};

const HIKING_PRICE = usdFromLkr(4800);
const CAMPING_PRICE = usdFromLkr(8800);

export const HIKING_INCLUDES = ['Local tour guide', 'Breakfast and lunch', 'Camping equipment', 'First aid'];
export const CAMPING_INCLUDES = ['Local tour guide', 'Lunch, dinner and breakfast', 'Camping equipment', 'First aid'];

export const BELIHULOYA_ADVENTURES: EventSummary = {
  slug: 'belihuloya-adventures',
  path: '/events/belihuloya-adventures',
  title: 'Belihuloya Adventures',
  tagline: 'Waterfall hikes, night camping, jeep safaris and kayaking',
  duration: '30 minutes to overnight',
  location: 'Belihuloya',
  image: EVENT_PHOTOS.adventures.camping.src,
  imageAlt: EVENT_PHOTOS.adventures.camping.alt,
  options: [
    { id: 'hike-bambarakanda', name: 'Bambarakanda Waterfall Hunt', group: 'Hiking', level: 'Beginner', price: HIKING_PRICE, unit: 'person' },
    { id: 'hike-hawagala', name: 'Hawagala', group: 'Hiking', level: 'Intermediate', price: HIKING_PRICE, unit: 'person' },
    { id: 'hike-wangedigala', name: 'Wangedigala', group: 'Hiking', level: 'Intermediate', price: HIKING_PRICE, unit: 'person' },
    { id: 'hike-bakers-bend', name: 'Baker\'s Bend', group: 'Hiking', level: 'Pro', price: HIKING_PRICE, unit: 'person' },
    { id: 'camp-wali-wanguwa', name: 'Wali Wanguwa', group: 'Night camping', level: 'Beginner', detail: 'Camp site reachable by vehicle', duration: 'Overnight', price: CAMPING_PRICE, unit: 'person' },
    { id: 'camp-hawagala', name: 'Hawagala', group: 'Night camping', level: 'Intermediate', detail: 'Includes a hike to camp', duration: 'Overnight', price: CAMPING_PRICE, unit: 'person' },
    { id: 'camp-bakers-bend', name: 'Baker\'s Bend (Nonpareil waterfall)', group: 'Night camping', level: 'Pro', detail: 'Includes a hike to camp', duration: 'Overnight', price: CAMPING_PRICE, unit: 'person' },
    { id: 'safari-bambarakanda', name: 'Bambarakanda', group: 'Mountain safari', duration: '4 hours', price: usdFromLkr(12000), unit: 'vehicle', capacity: 8 },
    { id: 'safari-bakers-bend', name: 'Baker\'s Bend', group: 'Mountain safari', duration: '4 hours', price: usdFromLkr(18000), unit: 'vehicle', capacity: 8 },
    { id: 'safari-devils-staircase', name: 'Devil\'s Staircase', group: 'Mountain safari', duration: '8 hours', price: usdFromLkr(30000), unit: 'vehicle', capacity: 8 },
    { id: 'kayak-30', name: 'Short paddle', group: 'Kayaking Samanalawawa', duration: '30 minutes', price: usdFromLkr(500), unit: 'person' },
    { id: 'kayak-60', name: 'One-hour paddle', group: 'Kayaking Samanalawawa', duration: '1 hour', price: usdFromLkr(1250), unit: 'person' },
    { id: 'kayak-180', name: 'Half-day paddle', group: 'Kayaking Samanalawawa', duration: '3 hours', price: usdFromLkr(3000), unit: 'person' },
    { id: 'kayak-420', name: 'Kayaking expedition', group: 'Kayaking Samanalawawa', duration: '7 hours', price: usdFromLkr(7000), unit: 'person' },
  ],
};

// Bed & breakfast, per night. null = price on request.
export const BELIHULOYA_STAYS = [
  {
    tier: 'Luxury',
    hotels: [
      { name: 'The Glen Rock', price: usdFromLkr(126000) },
      { name: 'Tree House Chalets', price: usdFromLkr(69000) },
      { name: 'The Forestry', price: null },
      { name: 'Sennya Resort', price: null },
    ],
  },
  {
    tier: 'Mid-range',
    hotels: [
      { name: 'Ahaspokuna by Eco Team', price: usdFromLkr(49000) },
      { name: 'Forest Heaven', price: usdFromLkr(38000) },
      { name: 'River Garden', price: usdFromLkr(21000) },
      { name: 'Citrine', price: usdFromLkr(18000) },
    ],
  },
  {
    tier: 'Budget',
    hotels: [
      { name: 'Worlds End Base', price: usdFromLkr(16500) },
      { name: 'Mount Seven', price: usdFromLkr(16000) },
      { name: 'Eco Wild Glamping', price: usdFromLkr(14000) },
      { name: 'Belihuloya Adventure Camp', price: usdFromLkr(6600) },
    ],
  },
];

export const EVENTS: EventSummary[] = [YOGA_RETREAT, PRANAVYA, BELIHULOYA_ADVENTURES];

export const optionsIn = (event: EventSummary, group: string) => event.options.filter((o) => o.group === group);

export const lowestPrice = (event: EventSummary) => {
  const prices = event.options.map((o) => o.price).filter((p): p is number => p !== null);
  return prices.length ? Math.min(...prices) : null;
};

export const unitLabel = (o: EventOption) =>
  o.unit === 'vehicle' ? `per jeep (up to ${o.capacity} people)` : 'per person';

export const estimateTotal = (o: EventOption, people: number) => {
  if (o.price === null || !people) return null;
  if (o.unit === 'vehicle') {
    const vehicles = Math.ceil(people / (o.capacity ?? 1));
    return { total: vehicles * o.price, breakdown: `${vehicles} jeep${vehicles > 1 ? 's' : ''} × $${o.price}` };
  }
  return { total: people * o.price, breakdown: `${people} people × $${o.price}` };
};
