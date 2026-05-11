import { useState } from 'react';

// Product gallery used on the PDP. Shows a large main image and a row of
// clickable thumbnail tiles underneath. When there is only one image we skip
// the thumbnail row entirely.
//
// Props:
//   images - string[] of image URLs (order matters; index 0 is the default)
//   alt    - alt text applied to the main image and to every thumbnail
export default function ProductGallery({ images, alt }) {
  const safeImages = Array.isArray(images) && images.length > 0 ? images : [];
  const [activeIdx, setActiveIdx] = useState(0);

  if (safeImages.length === 0) {
    // Fallback placeholder so the layout doesn't collapse if data is missing.
    return (
      <div
        aria-hidden="true"
        className="aspect-square w-full rounded-2xl bg-cream-200"
      />
    );
  }

  const active = safeImages[Math.min(activeIdx, safeImages.length - 1)];

  return (
    <div className="flex flex-col gap-4">
      <div className="aspect-square w-full overflow-hidden rounded-2xl bg-cream-200 shadow-card">
        <img
          src={active}
          alt={alt}
          className="h-full w-full object-cover"
        />
      </div>

      {safeImages.length > 1 ? (
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-5">
          {safeImages.map((src, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={`${src}-${idx}`}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={`View image ${idx + 1} of ${safeImages.length}`}
                aria-pressed={isActive}
                className={
                  isActive
                    ? 'aspect-square overflow-hidden rounded-xl ring-2 ring-brand-700 ring-offset-2 ring-offset-cream-100 focus:outline-none'
                    : 'aspect-square overflow-hidden rounded-xl border border-cream-300 transition hover:border-saffron-400 hover:shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-100'
                }
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
