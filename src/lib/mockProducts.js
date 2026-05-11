// Hardcoded signature items shown on the home page. This is temporary seed
// data for the storefront UI - real products will be fetched from Supabase
// in a later task.
//
// `badge.tone` must be one of 'saffron' | 'emerald' | null to match the
// badge utility classes in index.css.

export const SIGNATURE_ITEMS = [
  {
    id: 'ajwa-dates',
    name: 'Premium Ajwa Dates',
    description: 'Authentic, rich, and naturally sweet dates sourced from Madinah.',
    price: 120,
    currency: 'AED',
    imageUrl:
      'https://images.unsplash.com/photo-1601897655071-f3ad8b4b24ce?auto=format&fit=crop&w=800&q=80',
    badge: { label: 'Best Seller', tone: 'saffron' },
  },
  {
    id: 'persian-saffron',
    name: 'Persian Saffron Threads',
    description: 'Delicate crimson threads prized for their deep aroma and color.',
    price: 185,
    currency: 'AED',
    imageUrl:
      'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=800&q=80',
    badge: { label: 'Organic', tone: 'emerald' },
  },
  {
    id: 'aleppo-pepper',
    name: 'Aleppo Pepper Flakes',
    description: 'Sun-dried flakes with a mild heat and subtle fruity sweetness.',
    price: 48,
    currency: 'AED',
    imageUrl:
      'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
    badge: null,
  },
  {
    id: 'zaatar-blend',
    name: "Za'atar Blend",
    description: 'Wild thyme, sumac, and sesame stone-ground the traditional way.',
    price: 32,
    currency: 'AED',
    imageUrl:
      'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80',
    badge: null,
  },
  {
    id: 'maamoul-cookies',
    name: "Ma'amoul Date Cookies",
    description: 'Buttery semolina shells filled with spiced date paste.',
    price: 68,
    currency: 'AED',
    imageUrl:
      'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80',
    badge: null,
  },
  {
    id: 'aleppo-pistachios',
    name: 'Aleppo Pistachios',
    description: 'Slow-roasted, lightly salted, with a signature emerald heart.',
    price: 95,
    currency: 'AED',
    imageUrl:
      'https://images.unsplash.com/photo-1615485925600-97237c4fc1ec?auto=format&fit=crop&w=800&q=80',
    badge: null,
  },
];
