import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { useCartStore } from '../../store/useCartStore.js';

// Primary category links shown in the navbar center (desktop) and inside the
// mobile hamburger sheet. These are home-page shortcuts; the full category
// index lives in `src/lib/constants.js` and will be surfaced on the shop page.
const NAV_LINKS = [
  { to: '/shop/bakery', label: 'Bakery' },
  { to: '/shop/dates', label: 'Dates' },
  { to: '/shop/spices', label: 'Spices' },
  { to: '/shop/fresh-food', label: 'Fresh Food' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Read cart item count from Zustand. Using a selector so the component only
  // re-renders when the count actually changes.
  const cartCount = useCartStore((s) =>
    s.items.reduce((total, item) => total + (item.quantity || 0), 0),
  );

  // Close the mobile sheet on Esc and when the viewport hits md+.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-cream-300/70 bg-cream-50/95 backdrop-blur supports-[backdrop-filter]:bg-cream-50/80">
      <div className="container-page flex h-16 items-center gap-4">
        {/* Mobile hamburger - hidden on desktop */}
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-brand-900 transition hover:bg-brand-50 md:hidden"
          aria-label="Open menu"
          aria-expanded={menuOpen}
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Wordmark - centered on mobile, left on desktop */}
        <Link
          to="/"
          className="flex flex-1 items-center justify-center md:flex-none md:justify-start"
          aria-label="Al-Bazar Al-Safi home"
        >
          <span className="font-display text-xl font-semibold tracking-tight text-brand-900 sm:text-2xl">
            Al-Bazar Al-Safi
          </span>
        </Link>

        {/* Desktop search - pill input */}
        <div className="hidden flex-1 justify-center md:flex">
          <label className="relative w-full max-w-sm">
            <span className="sr-only">Search products</span>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-900/50"
              aria-hidden="true"
            />
            <input
              type="search"
              placeholder="Search premium goods..."
              className="w-full rounded-full border border-cream-300 bg-cream-100 py-2 pl-10 pr-4 text-sm text-brand-900 placeholder:text-brand-900/50 focus:border-saffron-400 focus:bg-cream-50 focus:outline-none focus:ring-2 focus:ring-saffron-200"
            />
          </label>
        </div>

        {/* Desktop nav links */}
        <nav
          className="hidden items-center gap-5 text-sm font-medium md:flex"
          aria-label="Primary"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `transition ${
                  isActive
                    ? 'text-saffron-600'
                    : 'text-brand-900/80 hover:text-brand-900'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right cluster */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Mobile-only search icon */}
          <button
            type="button"
            aria-label="Search"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-brand-900 transition hover:bg-brand-50 md:hidden"
          >
            <Search className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Desktop icons */}
          <Link
            to="/favorites"
            aria-label="Favorites"
            className="hidden h-10 w-10 items-center justify-center rounded-full text-brand-900 transition hover:bg-brand-50 md:inline-flex"
          >
            <Heart className="h-5 w-5" aria-hidden="true" />
          </Link>
          <Link
            to="/account"
            aria-label="Account"
            className="hidden h-10 w-10 items-center justify-center rounded-full text-brand-900 transition hover:bg-brand-50 md:inline-flex"
          >
            <User className="h-5 w-5" aria-hidden="true" />
          </Link>

          {/* Cart - styled pill on desktop, icon-only on mobile */}
          <Link
            to="/cart"
            aria-label={`Cart${cartCount > 0 ? `, ${cartCount} items` : ''}`}
            className="relative inline-flex h-10 items-center justify-center gap-2 rounded-full bg-saffron-500 px-3 font-semibold text-brand-950 shadow-card transition hover:bg-saffron-400 hover:shadow-card-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-100 md:px-4"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden text-sm md:inline">Cart</span>
            {cartCount > 0 ? (
              <>
                <span
                  aria-hidden="true"
                  className="absolute -right-1 -top-1 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-brand-800 px-1 text-[0.65rem] font-semibold text-cream-50 ring-2 ring-cream-50"
                >
                  {cartCount}
                </span>
                <span className="sr-only">{cartCount} items in cart</span>
              </>
            ) : null}
          </Link>
        </div>
      </div>

      {/* Mobile sheet - renders above the rest of the page */}
      {menuOpen ? (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Main menu"
        >
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-brand-950/50"
          />
          <div className="absolute inset-x-0 top-0 rounded-b-3xl bg-cream-50 p-6 shadow-card-hover">
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-semibold text-brand-900">
                Menu
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-brand-900 transition hover:bg-brand-50"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="mt-6 flex flex-col" aria-label="Mobile primary">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-cream-200 py-3 text-base font-medium text-brand-900 transition hover:text-saffron-600"
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/auth"
                onClick={() => setMenuOpen(false)}
                className="mt-6 btn-primary"
              >
                Sign in
              </Link>
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  );
}
