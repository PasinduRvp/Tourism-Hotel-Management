// Single source of truth for per-day rates (USD). Every price shown on the
// site and every total in the booking form is derived from these.
export const VEHICLE_TIERS = [
  { id: 'wagon-r', label: 'Hatchback', emoji: '🚗', rate: 70,  seats: 4, description: 'Compact & economical' },
  { id: 'sedan',   label: 'Sedan',     emoji: '🚙', rate: 80,  seats: 4, description: 'Comfortable & stylish' },
  { id: 'suv',     label: 'SUV',       emoji: '🚐', rate: 120, seats: 7, description: 'Spacious & premium' },
] as const;

export const HOTEL_TIERS = [
  { id: 'budget',    label: 'Budget',    emoji: '🏠', rate: 60,  description: 'Budget Hotels & Guesthouses' },
  { id: 'mid-range', label: 'Mid-range', emoji: '🏨', rate: 100, description: 'Comfortable Mid-range Hotels' },
  { id: 'luxury',    label: 'Luxury',    emoji: '🏰', rate: 125, description: 'Luxury Resorts & Villas' },
] as const;

export type VehicleId = typeof VEHICLE_TIERS[number]['id'];
export type HotelId = typeof HOTEL_TIERS[number]['id'];

type PriceTier = { label: string; emoji: string; rate: number };

// What a traveller pays is one vehicle plus one hotel type, so prices are
// always shown as these two groups side by side.
export const PRICE_GROUPS: ReadonlyArray<{ title: string; tiers: ReadonlyArray<PriceTier> }> = [
  { title: 'Vehicle options', tiers: VEHICLE_TIERS },
  { title: 'Hotel options', tiers: HOTEL_TIERS },
];

// Party-size discounts, applied automatically from the passenger count.
// A booking gets this OR a promo code, whichever is larger, never both.
export const GROUP_DISCOUNTS = [
  { id: 'couple', label: 'Couple', audience: 'Couples',         name: 'Couples',  size: '2 travellers',   emoji: '👫', min: 2, max: 2,        percent: 5 },
  { id: 'family', label: 'Family', audience: 'Families of 3-5', name: 'Families', size: '3-5 travellers', emoji: '👨‍👩‍👧', min: 3, max: 5,        percent: 8 },
  { id: 'group',  label: 'Group',  audience: 'Groups of 6+',    name: 'Groups',   size: '6+ travellers',  emoji: '👥', min: 6, max: Infinity, percent: 10 },
] as const;

export const getGroupDiscount = (passengers: number) =>
  GROUP_DISCOUNTS.find((g) => passengers >= g.min && passengers <= g.max) ?? null;

export const GROUP_DISCOUNT_SUMMARY = GROUP_DISCOUNTS
  .map((g) => `${g.audience} ${g.percent}% off`)
  .join(' · ');
