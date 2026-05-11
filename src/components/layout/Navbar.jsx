import { NavLink, Link } from 'react-router-dom';
import { CATEGORIES } from '../../lib/constants.js';

const primaryLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/#shop', label: 'Shop' },
  { to: '/#offers', label: 'Offers' },
  { to: '/#about', label: 'About' },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-cream-300/70 bg-cream-50/90 backdrop-blur supports-[backdrop-filter]:bg-cream-50/70">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-700 font-display text-lg font-bold text-saffron-300 shadow-card"
          >
            AB
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-semibold text-brand-900">
              Al Bazar
            </span>
            <span className="text-[0.65rem] uppercase tracking-[0.24em] text-saffron-600">
              Safi
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {primaryLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `rounded-full px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-brand-50 text-brand-800'
                    : 'text-brand-900/80 hover:bg-brand-50 hover:text-brand-800'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/auth" className="btn-ghost hidden sm:inline-flex">
            Sign in
          </Link>
          <Link to="/#cart" className="btn-accent" aria-label="Open cart">
            <span aria-hidden="true">🛒</span>
            <span>Cart</span>
          </Link>
        </div>
      </div>

      {/* Category ticker - horizontal scroll on mobile, flex row on desktop. */}
      <div className="border-t border-cream-300/70 bg-brand-950 text-cream-100">
        <div className="container-page flex items-center gap-6 overflow-x-auto py-2 text-xs font-medium">
          {CATEGORIES.map((cat) => (
            <span
              key={cat.slug}
              className="whitespace-nowrap text-cream-200/90 transition hover:text-saffron-300"
            >
              {cat.name}
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
