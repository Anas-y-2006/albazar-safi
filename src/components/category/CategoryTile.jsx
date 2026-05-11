// Image-backed category tile used in the mobile "Explore by Category" grid.
// Optional `wide` prop lets a tile span two columns on narrow viewports
// (matches the "Artisanal Bakery" tile in the mobile mockup).
export default function CategoryTile({ label, imageUrl, wide = false }) {
  return (
    <button
      type="button"
      className={`group relative overflow-hidden rounded-2xl shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron-400 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-100 ${
        wide ? 'col-span-2 aspect-[2/1]' : 'aspect-[4/5]'
      }`}
    >
      <img
        src={imageUrl}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-brand-950/80 via-brand-950/30 to-transparent"
      />
      <span className="absolute inset-0 flex items-center justify-center px-4">
        <span className="font-display text-2xl font-semibold text-cream-50 drop-shadow-sm">
          {label}
        </span>
      </span>
    </button>
  );
}
