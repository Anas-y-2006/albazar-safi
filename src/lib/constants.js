// Central catalog of the content buckets defined in the PRD.
// Keeping these here means UI, routing, and seed data can all share one source of truth.

export const CATEGORIES = [
  { slug: 'vegetables-fruits', name: 'Vegetables & Fruits' },
  { slug: 'meat', name: 'Meat' },
  { slug: 'bakery', name: 'Bakery' },
  { slug: 'drinks', name: 'Drinks' },
  { slug: 'canned-food', name: 'Canned Food' },
  { slug: 'middle-eastern', name: 'Middle Eastern Products' },
  { slug: 'spices', name: 'Spices' },
  { slug: 'nuts', name: 'Nuts' },
  { slug: 'dates', name: 'Dates' },
];

export const SPECIAL_SECTIONS = [
  { slug: 'ramadan-special', name: 'Ramadan Special' },
  { slug: 'eid-collection', name: 'Eid Collection' },
  { slug: 'weekend-offers', name: 'Weekend Offers' },
  { slug: 'todays-offers', name: "Today's Offers" },
  { slug: 'best-sellers', name: 'Best Sellers' },
  { slug: 'new-arrivals', name: 'New Arrivals' },
];

export const SITE = {
  name: 'Al Bazar Safi',
  tagline: 'Fresh from the souq, delivered to your door.',
  supportEmail: 'hello@albazar-safi.example',
};
