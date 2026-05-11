import { Beef, Carrot, Croissant, Flame, Nut } from 'lucide-react';
import AisleCard from '../components/category/AisleCard.jsx';
import CategoryTile from '../components/category/CategoryTile.jsx';
import ProductCard from '../components/product/ProductCard.jsx';
import { SIGNATURE_ITEMS } from '../lib/mockProducts.js';

// Five highlighted aisles shown on the home page, per the desktop mockup.
// The full 9-category list continues to live in `src/lib/constants.js` for
// the dedicated shop / browse surfaces.
const HOME_AISLES = [
  { label: 'Vegetables', Icon: Carrot },
  { label: 'Meat & Seafood', Icon: Beef },
  { label: 'Bakery', Icon: Croissant },
  { label: 'Spices', Icon: Flame },
  { label: 'Dates & Nuts', Icon: Nut },
];

// Mobile "Explore by Category" tiles - image-led, matching the mockup.
const MOBILE_CATEGORIES = [
  {
    label: 'Dates',
    imageUrl:
      'https://images.unsplash.com/photo-1609501676725-7186f017a4b7?auto=format&fit=crop&w=800&q=80',
  },
  {
    label: 'Spices',
    imageUrl:
      'https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=800&q=80',
  },
  {
    label: 'Artisanal Bakery',
    imageUrl:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80',
    wide: true,
  },
];

const HERO_DESKTOP_IMAGE =
  'https://images.unsplash.com/photo-1601897655071-f3ad8b4b24ce?auto=format&fit=crop&w=2000&q=80';

const HERO_MOBILE_IMAGE =
  'https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=1200&q=80';

export default function Home() {
  return (
    <>
      {/* ================= HERO ================= */}
      {/* Desktop / tablet hero: wide editorial photo with overlay copy. */}
      <section className="relative hidden min-h-[560px] overflow-hidden md:block">
        <img
          src={HERO_DESKTOP_IMAGE}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-brand-950/80 via-brand-950/55 to-brand-950/10"
        />

        <div className="container-page relative flex min-h-[560px] items-center py-20">
          <div className="max-w-xl text-cream-50">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.35em] text-saffron-300">
              <span aria-hidden="true">&#x2726;</span>
              Artisanal Selection
            </span>
            <h1 className="mt-6 font-display text-5xl font-semibold leading-tight text-cream-50 lg:text-6xl">
              Savor the
              <br />
              Heritage
            </h1>
            <p className="mt-5 max-w-md text-base text-cream-100/85 lg:text-lg">
              Discover curated collections of the finest ingredients,
              hand-selected to bring the authentic taste of the Gulf to your
              table.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#signature" className="btn-accent">
                Shop Collection
              </a>
              <a
                href="#story"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-cream-100/60 px-5 py-2.5 text-sm font-semibold text-cream-50 transition hover:bg-cream-50/10"
              >
                Our Story
              </a>
            </div>
          </div>
        </div>

        {/* Decorative divider under the hero */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-6 mx-auto h-px w-48 border-t border-dashed border-cream-100/40"
        />
      </section>

      {/* Mobile hero card */}
      <section className="md:hidden">
        <div className="container-page pt-4">
          <div className="relative overflow-hidden rounded-2xl shadow-card">
            <img
              src={HERO_MOBILE_IMAGE}
              alt=""
              className="h-72 w-full object-cover"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-brand-950/85 via-brand-950/40 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 text-cream-50">
              <h1 className="font-display text-2xl font-semibold leading-tight">
                Curated Artisanal
                <br />
                Goods
              </h1>
              <p className="mt-2 text-sm text-cream-100/85">
                Discover the finest selection of dates, spices, and baked
                goods.
              </p>
              <a href="#signature" className="btn-accent mt-4">
                Shop the Collection
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= EXPLORE OUR AISLES (desktop) ================= */}
      <section className="container-page hidden py-16 md:block">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-saffron-600">
            Browse
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-brand-900 sm:text-4xl">
            Explore Our Aisles
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {HOME_AISLES.map((aisle) => (
            <AisleCard
              key={aisle.label}
              label={aisle.label}
              Icon={aisle.Icon}
            />
          ))}
        </div>
      </section>

      {/* ================= EXPLORE BY CATEGORY (mobile) ================= */}
      <section className="container-page py-10 md:hidden">
        <h2 className="text-center font-display text-2xl font-semibold text-brand-900">
          Explore by Category
        </h2>

        <div className="mt-6 grid grid-cols-2 gap-3">
          {MOBILE_CATEGORIES.map((cat) => (
            <CategoryTile
              key={cat.label}
              label={cat.label}
              imageUrl={cat.imageUrl}
              wide={cat.wide}
            />
          ))}
        </div>
      </section>

      {/* ================= SIGNATURE ITEMS ================= */}
      <section id="signature" className="container-page py-10 md:py-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold text-brand-900 md:text-3xl">
            Signature Items
          </h2>
          <a
            href="/shop"
            className="text-sm font-semibold text-saffron-600 transition hover:text-saffron-700"
          >
            View All
          </a>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3">
          {SIGNATURE_ITEMS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
