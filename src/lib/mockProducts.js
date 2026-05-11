// Hardcoded signature items shown on the home page + product listing + product
// details. This is temporary seed data for the storefront UI - real products
// will be fetched from Supabase in a later task.
//
// Field conventions:
// - `badge` (singular, optional): legacy single-badge used by ProductCard's
//   corner ribbon. `tone` is 'saffron' | 'emerald' | null.
// - `badges` (plural, optional): list of badges rendered on the PDP header.
//   Each entry is { label, tone } with the same tone constraint.
// - `gallery` (optional): array of image URLs. The first entry should match
//   `imageUrl` so the PDP and the listing agree on the hero shot.
// - `origin` (optional): short editorial origin line for the PDP.
// - `longDescription` (optional): 3-4 sentence PDP description.
// - `weights` (optional): array of `{ label, price }`. Used by the PDP weight
//   selector. For products sold by the piece a `units` array with labels like
//   '6-pack' / '12-pack' is also accepted - WeightSelector takes a generic
//   `options` prop, so callers decide which field to pass.
// - `compareAtPrice` (optional): number used for the strikethrough price on
//   the PDP. Ignored when absent.

export const SIGNATURE_ITEMS = [
  {
    id: 'ajwa-dates',
    name: 'Premium Ajwa Dates',
    description: 'Authentic, rich, and naturally sweet dates sourced from Madinah.',
    longDescription:
      "Grown in the black volcanic soil surrounding Madinah, Ajwa dates are prized for their soft, almost fudge-like bite and their layered, fig-sweet flavor. Each fruit is hand-harvested at peak ripeness and cured gently to preserve its silken texture. A daily companion to Arabic coffee, they also elevate a simple cheese board into something quietly luxurious.",
    price: 120,
    currency: 'AED',
    imageUrl:
      'https://images.unsplash.com/photo-1601897655071-f3ad8b4b24ce?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1601897655071-f3ad8b4b24ce?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1609501676725-7186f017a4b7?auto=format&fit=crop&w=1200&q=80',
    ],
    origin: 'Madinah Oasis',
    badge: { label: 'Best Seller', tone: 'saffron' },
    badges: [{ label: 'BEST SELLER', tone: 'saffron' }],
    weights: [
      { label: '500g', price: 120 },
      { label: '1kg', price: 220 },
    ],
  },
  {
    id: 'persian-saffron',
    name: 'Persian Saffron Threads',
    description: 'Delicate crimson threads prized for their deep aroma and color.',
    longDescription:
      "Our saffron is cultivated in the high plateaus of Khorasan, where cool nights and dry days concentrate the stigmas' crocin and picrocrocin. Each tin is sorted by hand to include only the deepest red 'sargol' threads, yielding a honeyed aroma and a generous golden bloom. A single pinch transforms rice, stews, and sweet milk into something ceremonial.",
    price: 185,
    currency: 'AED',
    imageUrl:
      'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=1200&q=80',
    ],
    origin: 'Khorasan Province',
    badge: { label: 'Organic', tone: 'emerald' },
    badges: [{ label: 'ORGANIC', tone: 'emerald' }],
    weights: [
      { label: '1g', price: 185 },
      { label: '5g', price: 860 },
    ],
  },
  {
    id: 'aleppo-pepper',
    name: 'Aleppo Pepper Flakes',
    description: 'Sun-dried flakes with a mild heat and subtle fruity sweetness.',
    longDescription:
      "Harvested from the Halaby chili, our Aleppo pepper is slow sun-dried, de-stemmed, and coarsely milled with a whisper of sea salt and olive oil. The result is a rich, raisin-dark flake that carries warmth without overwhelming the palate. Scatter generously over hummus, labneh, roasted lamb, or eggs.",
    price: 48,
    currency: 'AED',
    imageUrl:
      'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=1200&q=80',
    ],
    origin: 'Aleppo Highlands',
    badge: null,
    badges: [],
    weights: [
      { label: '100g', price: 48 },
      { label: '250g', price: 110 },
    ],
  },
  {
    id: 'zaatar-blend',
    name: "Za'atar Blend",
    description: 'Wild thyme, sumac, and sesame stone-ground the traditional way.',
    longDescription:
      "Our za'atar begins with wild hyssop gathered on the terraced hills of the Levant, air-dried and stone-milled with toasted sesame, tangy sumac, and a trace of sea salt. The balance is herbaceous and citrus-bright, never dusty. Stir into olive oil for man'oushe, dust over fresh labneh, or finish a warm flatbread straight from the oven.",
    price: 32,
    currency: 'AED',
    imageUrl:
      'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80',
    ],
    origin: 'Levantine Hills',
    badge: null,
    badges: [],
    weights: [
      { label: '150g', price: 32 },
      { label: '400g', price: 78 },
    ],
  },
  {
    id: 'maamoul-cookies',
    name: "Ma'amoul Date Cookies",
    description: 'Buttery semolina shells filled with spiced date paste.',
    longDescription:
      "Shaped by hand in carved wooden molds, our ma'amoul hold a tender semolina crust around a filling of cardamom-scented date paste and toasted walnut. Each cookie is dusted in powdered sugar and packed in a linen-lined box that keeps them at their most fragrant. A staple of Eid and weekend gatherings across the Gulf.",
    price: 68,
    currency: 'AED',
    imageUrl:
      'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80',
    ],
    origin: 'Damascene Bakery',
    badge: null,
    badges: [],
    units: [
      { label: '6-pack', price: 68 },
      { label: '12-pack', price: 128 },
    ],
  },
  {
    id: 'aleppo-pistachios',
    name: 'Aleppo Pistachios',
    description: 'Slow-roasted, lightly salted, with a signature emerald heart.',
    longDescription:
      "Grown in the stone-walled groves north of Aleppo, these pistachios are harvested ripe, cured in their shells, and slow-roasted over low heat with a whisper of sea salt. The kernels open to a vivid emerald interior with a buttery, faintly resinous sweetness. They belong on the table alongside aged cheeses, a glass of arak, or simply a good conversation.",
    price: 95,
    currency: 'AED',
    imageUrl:
      'https://images.unsplash.com/photo-1615485925600-97237c4fc1ec?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1615485925600-97237c4fc1ec?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=1200&q=80',
    ],
    origin: 'Aleppo Groves',
    badge: null,
    badges: [],
    weights: [
      { label: '250g', price: 95 },
      { label: '500g', price: 180 },
    ],
  },
  {
    id: 'royal-medjool-dates',
    name: 'Royal Medjool Dates',
    description: 'Jordan Valley Medjool dates, soft, caramel-like, and luxuriously large.',
    longDescription:
      'Hand-harvested from the ancient groves of the Jordan Valley, our Royal Medjool dates are renowned for their extraordinary size, soft caramel-like texture, and rich, complex sweetness. Each date is carefully selected to meet our rigorous standards for artisanal excellence, offering a naturally luxurious treat or the perfect accompaniment to strong Arabic coffee.',
    price: 45,
    compareAtPrice: 55,
    currency: 'AED',
    imageUrl:
      'https://images.unsplash.com/photo-1609501676725-7186f017a4b7?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1609501676725-7186f017a4b7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1601897655071-f3ad8b4b24ce?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
    ],
    origin: 'Jordan Valley Reserve',
    badge: { label: 'Organic', tone: 'emerald' },
    badges: [
      { label: 'ORGANIC', tone: 'emerald' },
      { label: 'NEW HARVEST', tone: 'saffron' },
    ],
    weights: [
      { label: '500g', price: 45 },
      { label: '1kg', price: 80 },
    ],
  },
];

// Lookup helper used by the PDP route.
export function getProductById(id) {
  return SIGNATURE_ITEMS.find((p) => p.id === id);
}

// Padded catalog used by the Product Listing page (`/shop`) so the pagination
// has enough rows to render eight pages of four cards each (= 32 cards).
// The list cycles through the seven signature items, and every cycle past the
// first is labeled as a numbered "reserve" so the catalog reads as a range of
// related cuts/lots rather than blunt duplicates. Ids stay unique so React
// keys and cart dedupe behave; prices are lightly perturbed per reserve so the
// Price sort visibly reorders the list. The first seven entries keep the
// original ids/names/prices so the PLP's first page still leads with the
// unembellished signature items.
const SHOP_TOTAL = 32;
const RESERVE_LABELS = ['', ' - Reserve II', ' - Reserve III', ' - Reserve IV', ' - Reserve V'];
const RESERVE_PRICE_MULTIPLIERS = [1, 1.15, 1.3, 0.85, 1.45];

export const SHOP_PRODUCTS = Array.from({ length: SHOP_TOTAL }, (_, idx) => {
  const base = SIGNATURE_ITEMS[idx % SIGNATURE_ITEMS.length];
  const reserveIdx = Math.floor(idx / SIGNATURE_ITEMS.length);
  const suffix = RESERVE_LABELS[reserveIdx] ?? ` - Reserve ${reserveIdx + 1}`;
  const multiplier = RESERVE_PRICE_MULTIPLIERS[reserveIdx] ?? 1;
  const isOriginal = reserveIdx === 0;
  return {
    ...base,
    id: isOriginal ? base.id : `${base.id}-r${reserveIdx + 1}`,
    name: isOriginal ? base.name : `${base.name}${suffix}`,
    price: isOriginal ? base.price : Math.round(base.price * multiplier),
    // Synthetic ordering key for the Newest sort. Higher = newer.
    createdAt: SHOP_TOTAL - idx,
    // Only the original signature entries keep their compareAtPrice.
    compareAtPrice: isOriginal ? base.compareAtPrice : undefined,
  };
});
