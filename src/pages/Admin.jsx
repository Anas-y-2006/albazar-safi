export default function Admin() {
  return (
    <div className="rounded-2xl border border-brand-800 bg-brand-900/60 p-8 shadow-card-hover">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-saffron-300">
        Admin dashboard
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-cream-50">
        Control centre
      </h1>
      <p className="mt-3 max-w-2xl text-sm text-cream-200/80">
        Products, categories, orders, and promotions will be managed from here
        once the Supabase schema is in place. This is a scaffold placeholder.
      </p>
    </div>
  );
}
