import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <p className="font-display text-7xl font-semibold text-saffron-500">404</p>
      <h1 className="mt-4 font-display text-3xl font-semibold text-brand-900">
        This aisle is empty.
      </h1>
      <p className="mt-3 max-w-md text-sm text-brand-900/70">
        The page you are looking for does not exist. Let us get you back to the
        market.
      </p>
      <Link to="/" className="btn-primary mt-6">
        Back to storefront
      </Link>
    </section>
  );
}
