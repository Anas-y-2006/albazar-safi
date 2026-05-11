import { SITE, SPECIAL_SECTIONS } from '../../lib/constants.js';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 bg-brand-950 text-cream-100">
      <div className="container-page grid gap-10 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-saffron-500 font-display text-lg font-bold text-brand-950"
            >
              AB
            </span>
            <span className="font-display text-xl font-semibold">
              {SITE.name}
            </span>
          </div>
          <p className="mt-3 max-w-sm text-sm text-cream-200/80">
            {SITE.tagline}
          </p>
        </div>

        <div>
          <h3 className="font-display text-base font-semibold text-saffron-300">
            Featured Collections
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-cream-200/80">
            {SPECIAL_SECTIONS.map((s) => (
              <li key={s.slug} className="transition hover:text-saffron-300">
                {s.name}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base font-semibold text-saffron-300">
            Help
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-cream-200/80">
            <li>Contact: {SITE.supportEmail}</li>
            <li>Delivery &amp; Returns</li>
            <li>Cash on Delivery available</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-brand-800/60">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-4 text-xs text-cream-200/60 sm:flex-row">
          <p>© {year} {SITE.name}. All rights reserved.</p>
          <p>Crafted with care for our community.</p>
        </div>
      </div>
    </footer>
  );
}
