import { Link, Outlet } from 'react-router-dom';

// Minimal admin shell so /admin is visibly separate from the storefront.
// The real sidebar/navigation lands once admin features exist.
export default function AdminLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-950 text-cream-50">
      <header className="border-b border-brand-800/60 bg-brand-900/80">
        <div className="container-page flex h-14 items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-saffron-500 text-xs font-bold text-brand-950">
              AB
            </span>
            <span className="font-display text-base font-semibold">
              Al Bazar · Admin
            </span>
          </div>
          <Link
            to="/"
            className="rounded-full border border-brand-700 px-3 py-1.5 text-xs font-medium text-cream-100 transition hover:bg-brand-800"
          >
            Back to storefront
          </Link>
        </div>
      </header>

      <main className="container-page flex-1 py-10">
        <Outlet />
      </main>
    </div>
  );
}
