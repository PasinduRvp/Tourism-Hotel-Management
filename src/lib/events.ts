// Event prices are the partner's PDF prices plus our markup, shown in USD.
// Change the rate or the markup here and every event price updates.
const LKR_PER_USD = 300;
const MARKUP_PERCENT = 150;

// Integer maths so e.g. Rs 8,800 lands on exactly $44, then always round up
export const usdFromUsd = (usd: number) => Math.ceil((usd * MARKUP_PERCENT) / 100);
export const usdFromLkr = (lkr: number) => Math.ceil((lkr * MARKUP_PERCENT) / (LKR_PER_USD * 100));

// South coast prices are the partner's USD prices plus 25%.
const SOUTH_COAST_MARGIN_PERCENT = 25;
export const southCoastPrice = (usd: number) => Math.ceil((usd * (100 + SOUTH_COAST_MARGIN_PERCENT)) / 100);

// SAMPLE PRICE: a placeholder until the partner sends the real one. It shows on
// the local dev site only; the live site says "Price on request" instead, so no
// guest is ever quoted an invented price. When the real price arrives, change
// samplePrice(...) to southCoastPrice(<partner's price in USD>).
const samplePrice = (usd: number) => (import.meta.env.DEV ? southCoastPrice(usd) : null);

// Photos taken from the partner's PDFs, stored under public/events/<event>/
// position: the part to keep in view when a card crops the photo (CSS object-position)
export type EventPhoto = { src: string; alt: string; position?: string };
const photo = (src: string, alt: string, position?: string): EventPhoto => ({ src: `/events/${src}.webp`, alt, position });

export const EVENT_PHOTOS = {
  // banner: a large, sharp photo for the full-width top of the page
  retreat: {
    banner: { src: '/bbb.webp', alt: 'Waterfall in the forested Sri Lankan hills', position: '50% 30%' } as EventPhoto,
    hero: photo('yoga-retreat/adams-peak-sunrise', 'Sunrise over Sri Pada (Adam\'s Peak) above the clouds'),
    massage: photo('yoga-retreat/ayurvedic-massage', 'Ayurvedic oil massage'),
    negombo: photo('yoga-retreat/negombo-beach', 'Waves on the beach at Negombo'),
    palms: photo('yoga-retreat/palm-sunset', 'Palm trees at sunset'),
    pavilion: photo('pranavya/mountain-view', 'Looking out over the Belihuloya mountains', '88% 50%'),
    falls: photo('yoga-retreat/bambarakanda-falls', 'Bambarakanda waterfall'),
    sriPada: photo('yoga-retreat/sri-pada-night', 'The lit path up Sri Pada at night'),
    temple: photo('yoga-retreat/temple-buddha', 'Buddha statue at an ancient temple'),
    matara: { src: '/package images/sun.jpg', alt: 'Purple sunset over a palm-lined beach' },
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
  southCoast: {
    banner: { src: '/b.webp', alt: 'Aerial view of a sandy cove and rocky shore', position: '50% 60%' } as EventPhoto,
    hero: photo('south-coast/turtle-reef', 'Sea turtle swimming over a shallow reef'),
    turtleSun: photo('south-coast/turtle-sunlight', 'Sea turtle rising through rays of sunlight'),
    turtleClose: photo('south-coast/turtle-close', 'Close view of a sea turtle in clear water'),
    whale: photo('south-coast/whale-tail', 'Watching a whale\'s tail rise from the sea', '100% 20%'),
    surf: photo('south-coast/surf-lesson', 'Surf lesson on the sand beside a row of surfboards'),
    elephants: photo('south-coast/udawalawe-elephants', 'Elephant and calf dust-bathing at Udawalawe'),
    palmRoad: photo('south-coast/palm-road', 'Road lined with tall coconut palms'),
  },
  // Cropped so that no patient's face is shown
  ayurveda: {
    hero: photo('ayurveda/consultation', 'Dr. Madhuwanthi listening with a stethoscope during a consultation', '16% 50%'),
    checkUp: photo('ayurveda/blood-pressure', 'Dr. Madhuwanthi taking a blood pressure reading', '4% 50%'),
    herbalBowl: photo('ayurveda/herbal-bowl', 'Dr. Madhuwanthi mixing a herbal preparation in a bowl', '75% 50%'),
    treatment: photo('ayurveda/herbal-treatment', 'Herbal paste being applied to a hand', '70% 50%'),
    doctorSteam: photo('ayurveda/doctor-steam', 'Dr. Madhuwanthi beside the wooden steam bath', '10% 50%'),
    steamBath: photo('ayurveda/steam-bath', 'Traditional wooden herbal steam bath', '35% 40%'),
    table: photo('ayurveda/massage-table', 'Wooden Ayurvedic massage table'),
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
  /** What a 'vehicle' is called on the page. Defaults to jeep. */
  vehicleName?: 'jeep' | 'boat';
  /** The price is a starting price, shown as "From $75". */
  priceFrom?: boolean;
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
  imagePosition?: string;
  ledBy?: string;
  /** When it runs. Defaults to "available year-round". */
  season?: string;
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

export const SOUTH_COAST: EventSummary = {
  slug: 'south-coast-adventures',
  path: '/events/south-coast-adventures',
  title: 'South Coast Adventures',
  tagline: 'Snorkelling, whale watching, surfing, safari and village bike tours',
  duration: '1.5 hours to a day trip',
  location: 'Weligama · Mirissa · Polhena · Udawalawe',
  season: 'sea activities depend on the season',
  image: EVENT_PHOTOS.southCoast.hero.src,
  imageAlt: EVENT_PHOTOS.southCoast.hero.alt,
  options: [
    { id: 'snorkel-polhena', name: 'Guided snorkelling at Polhena', group: 'Snorkelling', duration: '1.5 hours', detail: 'Guide and equipment included. Transport and meals are not included.', price: southCoastPrice(20), unit: 'person' },
    { id: 'whales-shared', name: 'Shared boat', group: 'Whale watching', duration: 'About 3.5 hours', detail: 'Join other guests on a boat from Mirissa.', price: southCoastPrice(60), priceFrom: true, unit: 'person' },
    { id: 'whales-private', name: 'Private speed boat', group: 'Whale watching', duration: 'About 3.5 hours', detail: 'Your own boat, with harbour transfers and breakfast included.', price: southCoastPrice(600), unit: 'vehicle', vehicleName: 'boat', capacity: 6 },
    { id: 'surf-lesson', name: 'Surfing lesson', group: 'Surfing', detail: 'For first-timers and beginners, in Weligama Bay.', price: samplePrice(20), unit: 'person' }, // SAMPLE PRICE
    { id: 'surf-session', name: 'Surfing', group: 'Surfing', detail: 'For guests who can already surf. Tell us if you need a board.', price: samplePrice(10), unit: 'person' }, // SAMPLE PRICE
    { id: 'safari-udawalawe', name: 'Udawalawe National Park safari', group: 'Safari', detail: 'A wildlife safari in a park known for its wild elephants.', price: samplePrice(50), unit: 'person' }, // SAMPLE PRICE
    { id: 'bike-14', name: '14 km village ride', group: 'Village bike tour', detail: 'The shorter guided route.', price: samplePrice(20), unit: 'person' }, // SAMPLE PRICE
    { id: 'bike-30', name: '30 km village ride', group: 'Village bike tour', detail: 'The longer guided route, for keen cyclists.', price: samplePrice(32), unit: 'person' }, // SAMPLE PRICE
  ],
};

export const AYURVEDA: EventSummary = {
  slug: 'ayurveda-wellness',
  path: '/events/ayurveda-wellness',
  title: 'Ayurveda Wellness',
  tagline: 'Consultations, herbal oil massage and steam baths with Dr. Madhuwanthi',
  duration: 'By appointment',
  location: 'Sri Lanka',
  season: 'by appointment',
  image: EVENT_PHOTOS.ayurveda.hero.src,
  imageAlt: EVENT_PHOTOS.ayurveda.hero.alt,
  imagePosition: EVENT_PHOTOS.ayurveda.hero.position,
  ledBy: 'Dr. Madhuwanthi Thalpehewa',
  options: [
    { id: 'ayurveda-consultation', name: 'Ayurvedic consultation', group: 'Treatments', detail: 'A one-to-one talk with the doctor about your health and habits.', photo: EVENT_PHOTOS.ayurveda.checkUp, price: samplePrice(20), unit: 'person' }, // SAMPLE PRICE
    { id: 'ayurveda-massage', name: 'Herbal oil massage', group: 'Treatments', detail: 'A traditional body treatment with herbal oils.', photo: EVENT_PHOTOS.ayurveda.table, price: samplePrice(40), unit: 'person' }, // SAMPLE PRICE
    { id: 'ayurveda-steam', name: 'Herbal steam bath', group: 'Treatments', detail: 'Lie back in a traditional wooden steam bath.', photo: EVENT_PHOTOS.ayurveda.steamBath, price: samplePrice(30), unit: 'person' }, // SAMPLE PRICE
    { id: 'ayurveda-plan', name: 'Personal wellness plan', group: 'Treatments', detail: 'Ayurvedic lifestyle guidance to take home with you.', photo: EVENT_PHOTOS.ayurveda.herbalBowl, price: samplePrice(25), unit: 'person' }, // SAMPLE PRICE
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

export const EVENTS: EventSummary[] = [YOGA_RETREAT, PRANAVYA, BELIHULOYA_ADVENTURES, SOUTH_COAST, AYURVEDA];

export const optionsIn = (event: EventSummary, group: string) => event.options.filter((o) => o.group === group);

export const lowestPrice = (event: EventSummary) => {
  const prices = event.options.map((o) => o.price).filter((p): p is number => p !== null);
  return prices.length ? Math.min(...prices) : null;
};

export const unitLabel = (o: EventOption) =>
  o.unit === 'vehicle' ? `per ${o.vehicleName ?? 'jeep'} (up to ${o.capacity} people)` : 'per person';

export const estimateTotal = (o: EventOption, people: number) => {
  if (o.price === null || !people) return null;
  if (o.unit === 'vehicle') {
    const vehicles = Math.ceil(people / (o.capacity ?? 1));
    return { total: vehicles * o.price, breakdown: `${vehicles} ${o.vehicleName ?? 'jeep'}${vehicles > 1 ? 's' : ''} × $${o.price}` };
  }
  return { total: people * o.price, breakdown: `${people} people × $${o.price}` };
};
