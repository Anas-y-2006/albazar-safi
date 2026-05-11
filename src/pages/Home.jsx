import { CATEGORIES, SPECIAL_SECTIONS } from '../lib/constants.js';

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-brand-900 via-brand-800 to-brand-950"
        />
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-saffron-500/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-saffron-400/15 blur-3xl"
        />

        <div className="container-page relative grid gap-10 py-20 text-cream-50 md:grid-cols-2 md:py-28">
          <div className="flex flex-col justify-center">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-saffron-400/40 bg-brand-950/40 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-saffron-300">
              <span aria-hidden="true">✦</span>
              Premium Arab Grocery
            </span>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-tight text-cream-50 sm:text-5xl md:text-6xl">
              Fresh from the souq,
              <br />
              <span className="text-saffron-400">delivered to your door.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base text-cream-200/90 sm:text-lg">
              Hand-picked dates, fragrant spices, warm bakery, and Middle
              Eastern staples - curated with care and brought to your home.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#shop" className="btn-accent">
                Shop now
              </a>
              <a
                href="#offers"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-cream-100/30 px-5 py-2.5 text-sm font-semibold text-cream-100 transition hover:bg-brand-800"
              >
                Today&apos;s offers
              </a>
            </div>
          </div>

          <div className="relative hidden items-center justify-center md:flex">
            <div className="relative h-80 w-80 rounded-full border border-saffron-400/30 bg-brand-900/40 shadow-card-hover">
              <div className="absolute inset-6 rounded-full border border-saffron-400/20" />
              <div className="absolute inset-12 rounded-full border border-saffron-400/10" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-6xl text-saffron-300">
                  ۞
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category preview */}
      <section id="shop" className="container-page py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-saffron-600">
              Shop by category
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-brand-900 sm:text-4xl">
              Everything your kitchen needs
            </h2>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.slug}
              className="group rounded-2xl border border-cream-300 bg-cream-50 p-5 shadow-card transition hover:-translate-y-0.5 hover:border-saffron-300 hover:shadow-card-hover"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition group-hover:bg-saffron-100 group-hover:text-saffron-700">
                <span aria-hidden="true" className="font-display text-lg">
                  {cat.name.charAt(0)}
                </span>
              </div>
              <h3 className="mt-4 font-display text-base font-semibold text-brand-900">
                {cat.name}
              </h3>
              <p className="mt-1 text-xs text-brand-900/60">Browse selection</p>
            </div>
          ))}
        </div>
      </section>

      {/* Offers strip */}
      <section id="offers" className="bg-cream-200/60 py-16">
        <div className="container-page">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-saffron-700">
            Featured collections
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-brand-900 sm:text-4xl">
            Seasonal favourites
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SPECIAL_SECTIONS.map((s) => (
              <article
                key={s.slug}
                className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-brand-800 to-brand-950 p-6 text-cream-50 shadow-card-hover"
              >
                <div>
                  <span className="inline-flex rounded-full bg-saffron-500/20 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-saffron-300">
                    Collection
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold">
                    {s.name}
                  </h3>
                </div>
                <p className="mt-6 text-sm text-cream-200/80">
                  Explore our curated picks - coming soon.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About placeholder */}
      <section id="about" className="container-page py-16">
        <div className="rounded-2xl border border-cream-300 bg-cream-50 p-8 shadow-card sm:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-saffron-600">
            About Al Bazar
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-brand-900">
            A modern take on the traditional souq.
          </h2>
          <p className="mt-4 max-w-3xl text-base text-brand-900/70">
            Al Bazar Safi brings the warmth of Middle Eastern groceries online -
            premium dates, fresh produce, aromatic spices, and pantry staples
            delivered with the care they deserve. Cash on delivery at launch,
            more payment options on the way.
          </p>
        </div>
      </section>
    </>
  );
}
