import { useEffect } from 'react';
import { X } from 'lucide-react';

// Right-side slide-in filter drawer. This task only ships the shell plus a
// placeholder body. Real filter controls (category, price range, origin) land
// with the catalog / filtering task.
//
// Props:
//   open     - whether the drawer is visible
//   onClose  - () => void
//
// A11y: role="dialog", aria-modal="true", closes on Esc and on backdrop click.
export default function FilterDrawer({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-label="Filters"
    >
      <button
        type="button"
        aria-label="Close filters"
        onClick={onClose}
        className="absolute inset-0 bg-brand-950/50"
      />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream-50 shadow-card-hover">
        <div className="flex items-center justify-between border-b border-cream-200 px-6 py-4">
          <h2 className="font-display text-xl font-semibold text-brand-900">
            Filters
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-brand-900 transition hover:bg-brand-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-700"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-8">
          <p className="text-sm text-brand-900/70">
            Filter options coming soon. You will be able to refine by
            category, origin, price range, and dietary labels.
          </p>
        </div>

        <div className="border-t border-cream-200 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="btn-primary w-full"
          >
            Close
          </button>
        </div>
      </aside>
    </div>
  );
}
