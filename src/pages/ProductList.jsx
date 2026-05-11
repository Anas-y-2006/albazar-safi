import { useMemo, useRef, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import FilterDrawer from '../components/product/FilterDrawer.jsx';
import Pagination from '../components/product/Pagination.jsx';
import ProductCard from '../components/product/ProductCard.jsx';
import SortDropdown from '../components/product/SortDropdown.jsx';
import { SHOP_PRODUCTS } from '../lib/mockProducts.js';

const SORT_OPTIONS = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest' },
];

const PAGE_SIZE = 4;

function applySort(products, sort) {
  const copy = [...products];
  switch (sort) {
    case 'price-asc':
      return copy.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return copy.sort((a, b) => b.price - a.price);
    case 'newest':
      return copy.sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));
    case 'recommended':
    default:
      return copy; // preserve mock source order
  }
}

export default function ProductList() {
  const [sort, setSort] = useState('recommended');
  const [page, setPage] = useState(1);
  const [filterOpen, setFilterOpen] = useState(false);
  const gridRef = useRef(null);

  const sortedProducts = useMemo(
    () => applySort(SHOP_PRODUCTS, sort),
    [sort],
  );

  const totalPages = Math.max(1, Math.ceil(sortedProducts.length / PAGE_SIZE));
  // Guard against `page` falling off the end when the list shrinks.
  const currentPage = Math.min(page, totalPages);
  const pageStart = (currentPage - 1) * PAGE_SIZE;
  const pageItems = sortedProducts.slice(pageStart, pageStart + PAGE_SIZE);

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
    // Scroll back to the top of the grid so the next page is immediately in
    // view. Real data pagination lands with Supabase.
    if (gridRef.current) {
      gridRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSortChange = (nextSort) => {
    setSort(nextSort);
    setPage(1);
  };

  return (
    <>
      {/* ================= HEADER ================= */}
      <section className="container-page py-12 md:py-16">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-saffron-600">
            Shop
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-brand-900 sm:text-5xl">
            Premium Provisions
          </h1>
          <p className="mt-4 text-base text-brand-900/70 sm:text-lg">
            Discover our curated selection of artisanal goods from the Gulf.
          </p>
        </div>
      </section>

      {/* ================= FILTER / SORT BAR ================= */}
      <section className="container-page">
        <div className="flex flex-col-reverse items-stretch justify-between gap-3 border-b border-cream-300 pb-4 sm:flex-row sm:items-center">
          {/* Result count - left side. Real counts wire up with Supabase. */}
          <p className="text-sm text-brand-900/60">
            Showing {sortedProducts.length === 0 ? 0 : pageStart + 1}
            {sortedProducts.length === 0
              ? ''
              : `-${Math.min(pageStart + PAGE_SIZE, sortedProducts.length)}`}{' '}
            of {sortedProducts.length} items
          </p>

          <div className="flex items-center justify-end gap-2">
            <SortDropdown
              value={sort}
              onChange={handleSortChange}
              options={SORT_OPTIONS}
            />
            <button
              type="button"
              onClick={() => setFilterOpen(true)}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-cream-300 bg-cream-50 px-4 text-sm font-medium text-brand-900 transition hover:border-saffron-400 hover:bg-saffron-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-100"
              aria-haspopup="dialog"
              aria-expanded={filterOpen}
            >
              <SlidersHorizontal
                className="h-4 w-4 text-brand-900/60"
                aria-hidden="true"
              />
              Filters
            </button>
          </div>
        </div>
      </section>

      {/* ================= PRODUCT GRID ================= */}
      <section ref={gridRef} className="container-page py-10">
        {pageItems.length === 0 ? (
          <p className="py-12 text-center text-sm text-brand-900/60">
            No products match the current selection.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {pageItems.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* ================= PAGINATION ================= */}
      <section className="container-page pb-16">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </section>

      <FilterDrawer open={filterOpen} onClose={() => setFilterOpen(false)} />
    </>
  );
}
