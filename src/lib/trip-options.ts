// Choices offered in the Customize Your Trip form, grouped so long lists stay scannable.
// Existing ids are kept so earlier enquiries and templates still read the same.

export type TripChoice = { id: string; name: string; icon?: string };
export type TripChoiceGroup = { title: string; items: TripChoice[] };

export const DESTINATION_GROUPS: TripChoiceGroup[] = [
  {
    title: 'Cultural Triangle',
    items: [
      { id: 'sigiriya', name: 'Sigiriya' },
      { id: 'dambulla', name: 'Dambulla' },
      { id: 'anuradhapura', name: 'Anuradhapura' },
      { id: 'polonnaruwa', name: 'Polonnaruwa' },
    ],
  },
  {
    title: 'Hill country',
    items: [
      { id: 'kandy', name: 'Kandy' },
      { id: 'nuwara-eliya', name: 'Nuwara Eliya' },
      { id: 'ella', name: 'Ella' },
      { id: 'horton-plains', name: "Horton Plains (World's End)" },
      { id: 'sri-pada', name: "Sri Pada (Adam's Peak)" },
      { id: 'knuckles', name: 'Knuckles Range' },
      { id: 'belihuloya', name: 'Belihuloya' },
    ],
  },
  {
    title: 'West & south coast',
    items: [
      { id: 'colombo', name: 'Colombo' },
      { id: 'negombo', name: 'Negombo' },
      { id: 'bentota', name: 'Bentota' },
      { id: 'hikkaduwa', name: 'Hikkaduwa' },
      { id: 'galle', name: 'Galle' },
      { id: 'unawatuna', name: 'Unawatuna' },
      { id: 'mirissa', name: 'Mirissa' },
      { id: 'matara', name: 'Matara' },
      { id: 'tangalle', name: 'Tangalle' },
    ],
  },
  {
    title: 'East coast',
    items: [
      { id: 'trincomalee', name: 'Trincomalee' },
      { id: 'pasikudah', name: 'Pasikudah' },
      { id: 'arugam-bay', name: 'Arugam Bay' },
    ],
  },
  {
    title: 'Wildlife parks',
    items: [
      { id: 'yala', name: 'Yala' },
      { id: 'udawalawe', name: 'Udawalawe' },
      { id: 'wilpattu', name: 'Wilpattu' },
      { id: 'minneriya', name: 'Minneriya' },
    ],
  },
  {
    title: 'The north',
    items: [{ id: 'jaffna', name: 'Jaffna' }],
  },
];

export const ACTIVITY_GROUPS: TripChoiceGroup[] = [
  {
    title: 'Nature & wildlife',
    items: [
      { id: 'safari', name: 'Wildlife Safari', icon: '🐘' },
      { id: 'hiking', name: 'Hiking & Trekking', icon: '🥾' },
      { id: 'train', name: 'Scenic Train Ride', icon: '🚂' },
      { id: 'photography', name: 'Photography Tour', icon: '📸' },
    ],
  },
  {
    title: 'Water adventures',
    items: [
      { id: 'beach', name: 'Beach Time', icon: '🏖️' },
      { id: 'whale-watching', name: 'Whale Watching', icon: '🐋' },
      { id: 'surfing', name: 'Surfing', icon: '🏄' },
      { id: 'snorkelling', name: 'Snorkelling & Diving', icon: '🤿' },
      { id: 'rafting', name: 'White-Water Rafting', icon: '🛶' },
      { id: 'kayaking', name: 'Kayaking', icon: '🚣' },
    ],
  },
  {
    title: 'Wellness & spiritual',
    items: [
      { id: 'spa', name: 'Spa & Wellness', icon: '💆' },
      { id: 'ayurveda', name: 'Ayurveda Treatments', icon: '🌿' },
      { id: 'yoga', name: 'Yoga & Meditation', icon: '🧘' },
      { id: 'temples', name: 'Temple Visits & Monk Blessing', icon: '🛕' },
      { id: 'sri-pada-climb', name: 'Sri Pada Pilgrimage Climb', icon: '⛰️' },
    ],
  },
  {
    title: 'Culture & local life',
    items: [
      { id: 'cultural', name: 'Cultural Sites', icon: '🏛️' },
      { id: 'cooking', name: 'Cooking Class', icon: '👨‍🍳' },
      { id: 'tea', name: 'Tea Factory & Plantation', icon: '🍃' },
      { id: 'dance', name: 'Kandyan Dance Show', icon: '🥁' },
      { id: 'village', name: 'Village & Farm Experience', icon: '🌾' },
      { id: 'market', name: 'Market & Street-Food Tour', icon: '🍛' },
    ],
  },
  {
    title: 'Air & land adventure',
    items: [
      { id: 'balloon', name: 'Hot-Air Balloon', icon: '🎈' },
      { id: 'cycling', name: 'Cycling Tour', icon: '🚲' },
      { id: 'jeep-safari', name: 'Mountain Jeep Safari', icon: '🚙' },
      { id: 'camping', name: 'Camping', icon: '⛺' },
    ],
  },
];

const flatten = (groups: TripChoiceGroup[]) => groups.flatMap((g) => g.items);
export const DESTINATIONS = flatten(DESTINATION_GROUPS);
export const ACTIVITIES = flatten(ACTIVITY_GROUPS);

export const namesFor = (ids: string[], list: TripChoice[]) =>
  list.filter((c) => ids.includes(c.id)).map((c) => c.name).join(', ');
