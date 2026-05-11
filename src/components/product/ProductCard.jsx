import { Plus } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore.js';

// Reusable product tile used on Home and (later) shop/category pages.
// Keeps the UI premium: soft border, subtle shadow, hover lift, saffron
// plus-button. Cart wiring is intentionally minimal for this task - the full
// flow lands with the cart / checkout task.
export default function ProductCard({ product, onAdd }) {
  const addItem = useCartStore((s) => s.addItem);

  const handleAdd = () => {
    if (onAdd) {
      onAdd(product);
      return;
    }
    addItem(product, 1);
  };

  const badgeClass =
    product.badge?.tone === 'emerald'
      ? 'badge-emerald'
      : product.badge?.tone === 'saffron'
      ? 'badge-saffron'
      : null;

  return (
    <article className="card-surface group flex flex-col overflow-hidden">
      <div className="relative aspect-square w-full overflow-hidden bg-cream-200">
        <img
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {product.badge && badgeClass ? (
          <span className={`absolute left-3 top-3 ${badgeClass}`}>
            {product.badge.label}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-display text-base font-semibold leading-snug text-brand-900">
          {product.name}
        </h3>
        <p className="line-clamp-2 text-xs text-brand-900/60">
          {product.description}
        </p>

        <div className="mt-auto flex items-end justify-between pt-3">
          <p className="text-sm font-semibold text-brand-900">
            <span className="text-[0.7rem] font-medium uppercase tracking-wider text-brand-900/60">
              {product.currency}
            </span>{' '}
            {product.price}
          </p>
          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Add ${product.name} to cart`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-saffron-500 text-brand-950 shadow-card transition hover:bg-saffron-400 hover:shadow-card-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-50"
          >
            <Plus className="h-4 w-4" aria-hidden="true" strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </article>
  );
}
