const FOOTER_LINKS = [
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms of Service', to: '/terms' },
  { label: 'Shipping Info', to: '/shipping' },
  { label: 'Contact Us', to: '/contact' },
];

// Minimal dark emerald footer. Deliberately bare per the Task 3 mockup:
// centered wordmark, a single row of policy links, one copyright line.
// Richer marketing content (newsletter, trust icons, etc.) lands later.
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 bg-brand-950 text-cream-100">
      <div className="container-page flex flex-col items-center gap-5 py-10 text-center">
        <span className="font-display text-2xl font-semibold text-saffron-300">
          Al-Bazar Al-Safi
        </span>

        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-cream-200/70">
          {FOOTER_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.to}
                className="transition hover:text-saffron-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="text-[0.7rem] text-cream-200/50">
          &copy; {year} Al-Bazar Al-Safi. Artisanal Excellence from the Gulf.
        </p>
      </div>
    </footer>
  );
}
