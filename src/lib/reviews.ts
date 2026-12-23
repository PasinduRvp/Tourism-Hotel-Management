export type Review = {
  name: string;
  country: string;
  text: string;
  trip?: string;
  /** Only when the customer actually gave stars (e.g. on Google). Leave out for messages. */
  rating?: 1 | 2 | 3 | 4 | 5;
  /** Where the words came from, shown on the card, e.g. 'WhatsApp', 'Email', 'Google'. */
  source?: string;
};

// Paste genuine customer feedback here, with the customer's permission, and the
// homepage carousel goes live with it automatically. Only real reviews belong
// in this list. Example:
//   { name: 'Nimali P.', country: 'United Kingdom', trip: '14-day tour', source: 'WhatsApp',
//     text: 'Thank you so much, the whole trip was perfect!' },
export const REAL_REVIEWS: Review[] = [];

// Your Google Business Profile "write a review" link. While empty, the homepage
// asks visitors to share their experience through the Contact page instead.
export const GOOGLE_REVIEW_URL = '';

// Layout previews only. These render in local development (npm run dev),
// badged "Sample", and are never shown on the live site.
export const SAMPLE_REVIEWS: Review[] = [
  { name: 'Sarah M.', country: 'United Kingdom', rating: 5, trip: '14-day tour', text: 'Our driver-guide made the whole trip. Sigiriya at sunrise, tea country by train and quiet beaches in the south, all perfectly timed.' },
  { name: 'Daniel K.', country: 'Germany', rating: 5, trip: '7-day tour', text: 'Seven days felt like a month in the best way. Every hotel was a good choice and the itinerary never felt rushed.' },
  { name: 'Priya & Arjun', country: 'Australia', rating: 5, trip: 'Custom trip', text: 'They built our honeymoon around exactly what we asked for. Quick replies on WhatsApp before and during the trip.' },
  { name: 'Emma L.', country: 'Netherlands', rating: 5, trip: 'One-Day Pranavya', text: 'Yoga beside a waterfall, then lunch by the river. A calm, beautiful day and very well organised.' },
  { name: 'James R.', country: 'United States', rating: 5, trip: '21-day tour', text: 'Three weeks covering the whole island with a family of five. The group discount was a nice surprise too.' },
  { name: 'Chloe B.', country: 'France', rating: 5, trip: 'Belihuloya Adventures', text: 'Night camping at Hawagala was the highlight. Great guides, good food and all the gear sorted for us.' },
];
