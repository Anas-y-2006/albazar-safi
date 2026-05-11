// Card-style variant selector used on the Product Details page.
//
// Props:
//   options  - Array<{ label: string, price: number }> (weights, unit counts, etc.)
//   value    - the currently selected label
//   onChange - (nextOption) => void
//   currency - e.g. 'AED' - rendered above the price
//   label    - optional group label rendered above the cards (default "SELECT WEIGHT")
//
// Renders as a grid of card-shaped radio buttons. The selected card gets a
// saffron/emerald ring and a cream-50 fill. Implemented as a `role="radiogroup"`
// so screen readers understand the semantics.
export default function WeightSelector({
  options,
  value,
  onChange,
  currency = 'AED',
  label = 'SELECT WEIGHT',
}) {
  if (!options || options.length === 0) return null;

  return (
    <div>
      <p
        id="weight-selector-label"
        className="text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-brand-900/60"
      >
        {label}
      </p>
      <div
        role="radiogroup"
        aria-labelledby="weight-selector-label"
        className="mt-3 grid grid-cols-2 gap-3 sm:max-w-md"
      >
        {options.map((opt) => {
          const selected = opt.label === value;
          return (
            <button
              key={opt.label}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(opt)}
              className={
                selected
                  ? 'flex flex-col items-start gap-1 rounded-xl border-2 border-transparent bg-cream-50 px-4 py-3 text-left shadow-card ring-2 ring-brand-700 transition focus:outline-none focus-visible:ring-brand-700'
                  : 'flex flex-col items-start gap-1 rounded-xl border-2 border-cream-300 bg-cream-50 px-4 py-3 text-left transition hover:border-saffron-400 hover:shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-100'
              }
            >
              <span className="font-display text-lg font-semibold text-brand-900">
                {opt.label}
              </span>
              <span className="text-sm text-brand-900/70">
                <span className="text-[0.65rem] font-medium uppercase tracking-wider text-brand-900/50">
                  {currency}
                </span>{' '}
                {opt.price.toFixed(2)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
