import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

// Accessible sort-by dropdown used on the Product Listing page.
//
// Props:
//   value    - the currently selected option value
//   onChange - (nextValue) => void
//   options  - [{ value, label }, ...]
//
// Implements the ARIA listbox pattern:
//   - the trigger is a button with aria-haspopup="listbox" and aria-expanded
//   - the popup is a `<ul role="listbox">` whose children are `role="option"`
//     with aria-selected
// Closes on outside click and on Esc.
export default function SortDropdown({ value, onChange, options }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  const current = options.find((opt) => opt.value === value);

  useEffect(() => {
    if (!open) return undefined;
    const onDocClick = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const pick = (nextValue) => {
    onChange(nextValue);
    setOpen(false);
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex h-10 items-center gap-2 rounded-full border border-cream-300 bg-cream-50 px-4 text-sm font-medium text-brand-900 transition hover:border-saffron-400 hover:bg-saffron-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-100"
      >
        <span className="text-brand-900/60">Sort by:</span>
        <span className="text-brand-900">{current?.label ?? 'Select'}</span>
        <ChevronDown
          className={`h-4 w-4 text-brand-900/60 transition ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <ul
          role="listbox"
          aria-label="Sort options"
          className="absolute right-0 z-30 mt-2 w-60 overflow-hidden rounded-2xl border border-cream-300 bg-cream-50 shadow-card-hover"
        >
          {options.map((opt) => {
            const selected = opt.value === value;
            return (
              <li
                key={opt.value}
                role="option"
                aria-selected={selected}
                tabIndex={0}
                onClick={() => pick(opt.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    pick(opt.value);
                  }
                }}
                className={`flex cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-sm transition ${
                  selected
                    ? 'bg-saffron-50 text-brand-900'
                    : 'text-brand-900/80 hover:bg-cream-200 hover:text-brand-900'
                }`}
              >
                <span>{opt.label}</span>
                {selected ? (
                  <Check
                    className="h-4 w-4 text-saffron-600"
                    aria-hidden="true"
                    strokeWidth={2.5}
                  />
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
