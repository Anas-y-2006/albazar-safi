import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronRight,
  Heart,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import Breadcrumb from '../components/product/Breadcrumb.jsx';
import ProductCard from '../components/product/ProductCard.jsx';
import ProductGallery from '../components/product/ProductGallery.jsx';
import WeightSelector from '../components/product/WeightSelector.jsx';
import { SIGNATURE_ITEMS, getProductById } from '../lib/mockProducts.js';
import { useCartStore } from '../store/useCartStore.js';

function NotFoundBlock() {
  return (
    <div className="container-page py-20 text-center">
      <h1 className="font-display text-3xl font-semibold text-brand-900">
        Product not found
      </h1>
      <p className="mt-3 text-sm text-brand-900/70">
        The product you are looking for could not be found in our catalog.
      </p>
      <Link to="/shop" className="btn-primary mt-6 inline-flex">
        Back to Shop
      </Link>
    </div>
  );
}

export default function ProductDetails() {
  const { id } = useParams();
  const product = useMemo(() => getProductById(id), [id]);

  // `options` is whichever of weights / units the product exposes. Components
  // stay generic so future products can use either. Falls back to a
  // single-option array built from the product's base price.
  const options = useMemo(() => {
    if (!product) return [];
    if (product.weights && product.weights.length > 0) return product.weights;
    if (product.units && product.units.length > 0) return product.units;
    return [{ label: 'Standard', price: product.price }];
  }, [product]);

  const [selectedLabel, setSelectedLabel] = useState(
    () => options[0]?.label ?? null,
  );
  // TODO: persist favorites against the authenticated profile once the
  // favorites / auth task lands. For now this is local component state.
  const [favorited, setFavorited] = useState(false);

  const addItem = useCartStore((s) => s.addItem);

  if (!product) return <NotFoundBlock />;

  const selectedOption =
    options.find((o) => o.label === selectedLabel) ?? options[0];

  const currentPrice = selectedOption?.price ?? product.price;
  const showCompareAt =
    typeof product.compareAtPrice === 'number' &&
    product.compareAtPrice > currentPrice;

  const galleryImages =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : [product.imageUrl];

  const pairings = SIGNATURE_ITEMS.filter((p) => p.id !== product.id).slice(
    0,
    4,
  );

  const handleAddToCart = () => {
    addItem(
      {
        id: `${product.id}-${selectedOption.label}`,
        name: `${product.name} (${selectedOption.label})`,
        price: selectedOption.price,
        currency: product.currency,
        imageUrl: galleryImages[0],
      },
      1,
    );
  };

  const toggleFavorite = () => setFavorited((v) => !v);

  return (
    <>
      {/* ================= BREADCRUMB ================= */}
      <div className="container-page py-4">
        <Breadcrumb
          items={[
            { label: 'Home', to: '/' },
            { label: 'Premium Goods', to: '/shop' },
            { label: product.name },
          ]}
        />
      </div>

      {/* ================= TWO-COLUMN HERO ================= */}
      <section className="container-page pb-12 pt-2 md:pb-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left column - gallery */}
          <ProductGallery images={galleryImages} alt={product.name} />

          {/* Right column - info */}
          <div className="flex flex-col gap-6">
            {product.badges && product.badges.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {product.badges.map((b) => (
                  <span
                    key={b.label}
                    className={
                      b.tone === 'saffron' ? 'badge-saffron' : 'badge-emerald'
                    }
                  >
                    {b.label}
                  </span>
                ))}
              </div>
            ) : null}

            <div>
              <h1 className="font-display text-4xl font-semibold leading-tight text-brand-900 sm:text-5xl">
                {product.name}
              </h1>
              {product.origin ? (
                <p className="mt-2 font-display text-lg italic text-brand-700">
                  {product.origin}
                </p>
              ) : null}
            </div>

            <div className="flex items-baseline gap-3">
              <p className="font-display text-3xl font-semibold text-brand-900">
                <span className="text-sm font-medium uppercase tracking-wider text-brand-900/60">
                  {product.currency}
                </span>{' '}
                {currentPrice.toFixed(2)}
              </p>
              {showCompareAt ? (
                <p className="text-base text-brand-900/50 line-through">
                  <span className="text-xs uppercase tracking-wider">
                    {product.currency}
                  </span>{' '}
                  {product.compareAtPrice.toFixed(2)}
                </p>
              ) : null}
            </div>

            <p className="text-base leading-relaxed text-brand-900/80">
              {product.longDescription ?? product.description}
            </p>

            <WeightSelector
              options={options}
              value={selectedOption?.label}
              onChange={(opt) => setSelectedLabel(opt.label)}
              currency={product.currency}
            />

            <div className="flex items-stretch gap-3 pt-2">
              <button
                type="button"
                onClick={handleAddToCart}
                className="inline-flex h-14 flex-1 items-center justify-center gap-2 rounded-xl bg-saffron-500 px-6 text-base font-semibold text-brand-950 shadow-card transition hover:bg-saffron-400 hover:shadow-card-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-100"
              >
                <ShoppingBag className="h-5 w-5" aria-hidden="true" />
                Add to Cart
              </button>
              <button
                type="button"
                onClick={toggleFavorite}
                aria-label={
                  favorited ? 'Remove from favorites' : 'Add to favorites'
                }
                aria-pressed={favorited}
                className={
                  favorited
                    ? 'inline-flex h-14 w-14 items-center justify-center rounded-xl border-2 border-saffron-500 bg-saffron-50 text-saffron-600 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-100'
                    : 'inline-flex h-14 w-14 items-center justify-center rounded-xl border-2 border-cream-300 bg-cream-50 text-brand-900 transition hover:border-saffron-400 hover:text-saffron-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-100'
                }
              >
                <Heart
                  className="h-6 w-6"
                  aria-hidden="true"
                  fill={favorited ? 'currentColor' : 'none'}
                  strokeWidth={2}
                />
              </button>
            </div>

            {/* Info row - promises */}
            <div className="mt-2 grid grid-cols-1 gap-4 border-t border-cream-300 pt-6 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700"
                >
                  <Truck className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-brand-900">
                    Express Delivery
                  </p>
                  <p className="text-xs text-brand-900/60">
                    Next day delivery within the Gulf region for peak
                    freshness.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700"
                >
                  <CheckCircle2 className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-brand-900">
                    100% Authenticity Guaranteed
                  </p>
                  <p className="text-xs text-brand-900/60">
                    Sourced directly from certified organic farms.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PERFECT PAIRINGS ================= */}
      {pairings.length > 0 ? (
        <section className="container-page border-t border-cream-300 py-12 md:py-16">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold text-brand-900 md:text-3xl">
              Perfect Pairings
            </h2>
            <Link
              to="/shop"
              className="inline-flex items-center gap-1 text-sm font-semibold text-saffron-600 transition hover:text-saffron-700"
            >
              View Collection
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {pairings.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
