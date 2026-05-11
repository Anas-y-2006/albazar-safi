// Icon-led category card used in the desktop "Explore Our Aisles" row.
// `Icon` is a lucide-react component passed in as a prop so this stays
// presentational.
export default function AisleCard({ Icon, label }) {
  return (
    <button
      type="button"
      className="card-surface group flex flex-col items-center gap-3 p-5 text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron-400 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-100"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-700 transition group-hover:bg-saffron-100 group-hover:text-saffron-700">
        {Icon ? <Icon className="h-6 w-6" aria-hidden="true" /> : null}
      </span>
      <span className="font-display text-sm font-semibold text-brand-900">
        {label}
      </span>
    </button>
  );
}
