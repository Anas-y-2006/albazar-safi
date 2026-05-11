import { Link } from 'react-router-dom';

// Minimal breadcrumb used at the top of the Product Details page.
// Accepts an array of `{ label, to? }` items. The last item is rendered as
// plain text (the current page) and does not link anywhere, matching the
// standard breadcrumb a11y pattern.
export default function Breadcrumb({ items }) {
  if (!items || items.length === 0) return null;
  return (
    <nav
      aria-label="Breadcrumb"
      className="text-xs font-medium text-brand-900/60 sm:text-sm"
    >
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className="transition hover:text-brand-900"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={isLast ? 'text-brand-900' : ''}
                >
                  {item.label}
                </span>
              )}
              {isLast ? null : (
                <span aria-hidden="true" className="text-brand-900/40">
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
