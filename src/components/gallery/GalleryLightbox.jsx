import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export function GalleryLightbox({ items, activeIndex, onClose, onNavigate }) {
  const isOpen = activeIndex !== null && items[activeIndex];
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNavigate((activeIndex + 1) % items.length);
      if (event.key === 'ArrowLeft')
        onNavigate((activeIndex - 1 + items.length) % items.length);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-chocolate-brown/85 backdrop-blur-md p-4 sm:p-6"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery preview"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-vanilla-cream text-chocolate-brown shadow-lg hover:bg-pure-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Previous Button */}
          {items.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate((activeIndex - 1 + items.length) % items.length);
              }}
              aria-label="Previous photo"
              className="hidden sm:flex absolute left-4 lg:left-8 z-20 h-12 w-12 items-center justify-center rounded-full bg-vanilla-cream/95 text-chocolate-brown shadow-lg hover:bg-pure-white hover:scale-105 transition-all cursor-pointer"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          )}

          {/* Content Card */}
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-[2rem] bg-vanilla-cream p-3 sm:p-4 shadow-2xl border border-pure-white/30"
          >
            <div className="relative max-h-[66vh] w-full overflow-hidden rounded-[1.5rem] bg-pure-white flex items-center justify-center">
              <img
                src={current.src}
                alt={current.alt}
                className="max-h-[66vh] w-full object-contain bg-chocolate-brown/5"
              />
            </div>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between px-2 pb-1">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-strawberry-pink/55 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-chocolate-brown">
                    {current.categoryLabel}
                  </span>
                  <span className="text-xs font-semibold text-chocolate-brown/60 tabular-nums">
                    {activeIndex + 1} / {items.length}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-semibold text-chocolate-brown">
                  {current.title}
                </h3>
                <p className="mt-1 text-sm text-chocolate-brown/75 max-w-2xl">
                  {current.caption}
                </p>
              </div>

              {/* Mobile Prev / Next controls */}
              {items.length > 1 && (
                <div className="flex sm:hidden items-center gap-2 shrink-0 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate((activeIndex - 1 + items.length) % items.length)
                    }
                    aria-label="Previous photo"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-pure-white text-chocolate-brown border border-chocolate-brown/12 cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate((activeIndex + 1) % items.length)}
                    aria-label="Next photo"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-chocolate-brown text-vanilla-cream cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>

          {/* Next Button */}
          {items.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate((activeIndex + 1) % items.length);
              }}
              aria-label="Next photo"
              className="hidden sm:flex absolute right-4 lg:right-8 z-20 h-12 w-12 items-center justify-center rounded-full bg-vanilla-cream/95 text-chocolate-brown shadow-lg hover:bg-pure-white hover:scale-105 transition-all cursor-pointer"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
