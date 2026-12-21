import { motion } from 'framer-motion';
import { Languages, Search, Sparkles, X } from 'lucide-react';
import { TOTAL_MENU_ITEMS, MENU_CATEGORIES } from '../../data/menuData';

export function MenuHero({
  searchQuery,
  onSearchChange,
  showGujarati,
  onToggleGujarati,
}) {
  return (
    <section className="relative overflow-hidden bg-vanilla-cream cream-pattern pt-10 pb-12 sm:pt-14 sm:pb-16">
      {/* Soft ambient pastel blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-16 h-72 w-72 rounded-full bg-strawberry-pink/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-16 h-64 w-64 rounded-full bg-ice-cream-peach/65 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full bg-pure-white/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-chocolate-brown border border-chocolate-brown/10 shadow-xs"
          >
            <Sparkles className="h-3.5 w-3.5 text-strawberry-pink" />
            Official Parlour Menu &amp; Prices
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06 }}
            className="mt-5 font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-[-0.025em] text-chocolate-brown"
          >
            Scooped fresh, priced honestly.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="mt-4 text-base sm:text-lg leading-relaxed text-chocolate-brown/75"
          >
            Browse every ice cream flavour, falooda, cold coco, lassi, kulfi, and seasonal
            special directly from the Janta Ice Cream parlour menu board.
          </motion.p>

          {/* Compact stat pills */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-xs sm:text-sm font-semibold text-chocolate-brown"
          >
            <span className="rounded-full bg-ice-cream-peach/80 px-4 py-1.5 border border-chocolate-brown/8">
              {TOTAL_MENU_ITEMS} Menu Items
            </span>
            <span className="rounded-full bg-soft-mint/80 px-4 py-1.5 border border-chocolate-brown/8">
              {MENU_CATEGORIES.length} Categories
            </span>
            <span className="rounded-full bg-strawberry-pink/55 px-4 py-1.5 border border-chocolate-brown/8">
              100% Vegetarian
            </span>
          </motion.div>

          {/* Search & Gujarati script toggle */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28 }}
            className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3"
          >
            <div className="relative flex-1 max-w-md mx-auto sm:mx-0 w-full">
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-chocolate-brown/50" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search flavours, falooda, coco, lassi..."
                aria-label="Search menu items"
                className="w-full rounded-full bg-pure-white pl-11 pr-10 py-3.5 text-sm sm:text-[15px] text-chocolate-brown placeholder:text-chocolate-brown/45 border border-chocolate-brown/12 shadow-[var(--shadow-soft)] focus:outline-none focus:ring-2 focus:ring-strawberry-pink/70 focus:border-chocolate-brown/30 transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-chocolate-brown/55 hover:text-chocolate-brown hover:bg-vanilla-cream transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onToggleGujarati}
              aria-pressed={showGujarati}
              className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold border transition-all cursor-pointer shrink-0 ${
                showGujarati
                  ? 'bg-chocolate-brown text-vanilla-cream border-chocolate-brown shadow-[0_10px_24px_-10px_rgba(91,53,40,0.4)]'
                  : 'bg-pure-white text-chocolate-brown border-chocolate-brown/12 hover:bg-ice-cream-peach/45 shadow-xs'
              }`}
            >
              <Languages className="h-4 w-4" />
              <span>{showGujarati ? 'Gujarati Names: On' : 'Show Gujarati'}</span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
