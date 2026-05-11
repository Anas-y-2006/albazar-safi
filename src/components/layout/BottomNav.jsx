import { NavLink } from 'react-router-dom';
import {
  Heart,
  Home,
  ShoppingBag,
  Store,
  UserCircle,
} from 'lucide-react';
import { useCartStore } from '../../store/useCartStore.js';

// Fixed bottom navigation for mobile viewports. Hidden on md+ where the
// header provides the same destinations. Routes `/shop`, `/favorites`,
// `/cart`, `/account` are not wired up yet; they will land with the catalog
// and profile tasks.
const ITEMS = [
  { to: '/', label: 'Home', Icon: Home, end: true },
  { to: '/shop', label: 'Shop', Icon: Store },
  { to: '/favorites', label: 'Favorites', Icon: Heart },
  { to: '/cart', label: 'Cart', Icon: ShoppingBag, badge: true },
  { to: '/account', label: 'Account', Icon: UserCircle },
];

export default function BottomNav() {
  const cartCount = useCartStore((s) =>
    s.items.reduce((total, item) => total + (item.quantity || 0), 0),
  );

  return (
    <nav
      aria-label="Mobile primary"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-cream-300 bg-cream-50/95 backdrop-blur supports-[backdrop-filter]:bg-cream-50/80 md:hidden"
    >
      <ul className="mx-auto flex max-w-md items-stretch justify-between px-2 pb-[env(safe-area-inset-bottom)]">
        {ITEMS.map(({ to, label, Icon, end, badge }) => (
          <li key={to} className="flex-1">
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                `relative flex flex-col items-center justify-center gap-1 px-2 py-2.5 text-[0.65rem] font-medium transition ${
                  isActive
                    ? 'text-brand-700'
                    : 'text-brand-900/55 hover:text-brand-900'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="relative">
                    <Icon
                      className="h-5 w-5"
                      aria-hidden="true"
                      strokeWidth={isActive ? 2.25 : 1.75}
                      fill={
                        isActive && (label === 'Home' || label === 'Favorites')
                          ? 'currentColor'
                          : 'none'
                      }
                    />
                    {badge && cartCount > 0 ? (
                      <>
                        <span
                          aria-hidden="true"
                          className="absolute -right-2 -top-1 inline-flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-saffron-600 px-1 text-[0.6rem] font-semibold text-cream-50 ring-2 ring-cream-50"
                        >
                          {cartCount}
                        </span>
                        <span className="sr-only">
                          {cartCount} items in cart
                        </span>
                      </>
                    ) : null}
                  </span>
                  <span>{label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
