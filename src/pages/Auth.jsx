export default function Auth() {
  return (
    <section className="container-page flex min-h-[60vh] items-center justify-center py-16">
      <div className="w-full max-w-md rounded-2xl border border-cream-300 bg-cream-50 p-8 shadow-card">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-saffron-600">
          Account
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-brand-900">
          Sign in to Al Bazar
        </h1>
        <p className="mt-3 text-sm text-brand-900/70">
          Authentication is powered by Supabase and will be enabled in an
          upcoming task. This page is a placeholder so the route is reachable.
        </p>
        <button type="button" disabled className="btn-primary mt-6 w-full opacity-60">
          Coming soon
        </button>
      </div>
    </section>
  );
}
