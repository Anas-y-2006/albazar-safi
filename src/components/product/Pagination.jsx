import { ChevronLeft, ChevronRight } from 'lucide-react';

// Reusable pagination strip. For up to 5 pages we render every number; beyond
// that we render `1, 2, 3, ..., total` to match the mockup.
//
// Props:
//   currentPage     - 1-indexed current page
//   totalPages      - total number of pages (>= 1)
//   onPageChange    - (nextPage: number) => void
//
// Accessibility: the wrapping `<nav>` has aria-label="Pagination" and the
// active page number carries aria-current="page".
export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const go = (page) => {
    const clamped = Math.min(Math.max(page, 1), totalPages);
    if (clamped !== currentPage) onPageChange(clamped);
  };

  // Compute the list of slots. Each slot is either a number or the string
  // 'ellipsis'. For totalPages <= 5 we render all of them; otherwise the
  // mockup pattern is 1, 2, 3, ..., totalPages.
  const slots = [];
  if (totalPages <= 5) {
    for (let p = 1; p <= totalPages; p += 1) slots.push(p);
  } else {
    slots.push(1, 2, 3, 'ellipsis', totalPages);
  }

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center">
      <ul className="flex items-center gap-2">
        <li>
          <button
            type="button"
            onClick={() => go(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label="Previous page"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream-300 bg-cream-50 text-brand-900 transition hover:border-saffron-400 hover:bg-saffron-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-100 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-cream-300 disabled:hover:bg-cream-50"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
        </li>

        {slots.map((slot, idx) => {
          if (slot === 'ellipsis') {
            return (
              <li
                key={`ellipsis-${idx}`}
                aria-hidden="true"
                className="inline-flex h-10 w-10 items-center justify-center text-brand-900/50"
              >
                ...
              </li>
            );
          }
          const isActive = slot === currentPage;
          return (
            <li key={slot}>
              <button
                type="button"
                onClick={() => go(slot)}
                aria-label={`Go to page ${slot}`}
                aria-current={isActive ? 'page' : undefined}
                className={
                  isActive
                    ? 'inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-800 text-sm font-semibold text-cream-50 shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron-400 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-100'
                    : 'inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream-300 bg-cream-50 text-sm font-medium text-brand-900 transition hover:border-saffron-400 hover:bg-saffron-50 hover:text-brand-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-100'
                }
              >
                {slot}
              </button>
            </li>
          );
        })}

        <li>
          <button
            type="button"
            onClick={() => go(currentPage + 1)}
            disabled={currentPage === totalPages}
            aria-label="Next page"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream-300 bg-cream-50 text-brand-900 transition hover:border-saffron-400 hover:bg-saffron-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-100 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-cream-300 disabled:hover:bg-cream-50"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </li>
      </ul>
    </nav>
  );
}
