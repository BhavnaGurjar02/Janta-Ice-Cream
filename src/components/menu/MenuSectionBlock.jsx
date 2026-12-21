import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

function PricePill({ label, amount }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl bg-vanilla-cream px-3 py-1.5 border border-chocolate-brown/8 min-w-[74px]">
      {label && (
        <span className="text-[10px] font-semibold uppercase tracking-wider text-chocolate-brown/60">
          {label}
        </span>
      )}
      <span className="text-sm font-bold text-chocolate-brown tabular-nums">
        ₹{amount}/-
      </span>
    </div>
  );
}

export function MenuSectionBlock({ category, showGujarati }) {
  return (
    <motion.section
      id={category.id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-36"
    >
      {/* Editorial Category Banner */}
      <div
        className={`rounded-[2.25rem] p-5 sm:p-7 border border-chocolate-brown/8 shadow-[var(--shadow-soft)] ${category.bgClass}`}
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="h-32 w-full sm:h-32 sm:w-40 md:h-36 md:w-48 shrink-0 overflow-hidden rounded-[1.5rem] bg-pure-white p-1.5 shadow-sm border border-chocolate-brown/6">
            <img
              src={category.image}
              alt={category.title}
              className="h-full w-full object-cover rounded-[1.15rem]"
              loading="lazy"
            />
          </div>

          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`inline-flex items-center rounded-full px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-chocolate-brown border border-chocolate-brown/8 ${category.badgeClass}`}
              >
                {category.items.length} {category.items.length === 1 ? 'Item' : 'Items'}
              </span>
              {showGujarati && (
                <span className="text-sm font-semibold text-chocolate-brown/70">
                  {category.gujaratiTitle}
                </span>
              )}
            </div>

            <h2 className="mt-2.5 font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-semibold text-chocolate-brown leading-tight">
              {category.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-[15px] leading-relaxed text-chocolate-brown/75">
              {category.description}
            </p>
          </div>
        </div>
      </div>

      {/* Multi-Size Ice Cream Pricing Table / Cards */}
      {category.type === 'multi-size' && (
        <div className="mt-5 overflow-hidden rounded-[2rem] bg-pure-white border border-chocolate-brown/8 shadow-[var(--shadow-soft)]">
          {/* Desktop Column Header */}
          <div className="hidden md:grid grid-cols-12 items-center gap-4 bg-chocolate-brown px-7 py-4 text-vanilla-cream">
            <div className="col-span-6 text-xs font-semibold uppercase tracking-[0.16em]">
              Flavour Name
            </div>
            {category.sizes.map((size) => (
              <div
                key={size}
                className="col-span-2 text-center text-xs font-semibold uppercase tracking-[0.16em]"
              >
                {size}
              </div>
            ))}
          </div>

          <div className="divide-y divide-chocolate-brown/8">
            {category.items.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 md:grid-cols-12 items-center gap-3 md:gap-4 px-5 py-4 sm:px-7 hover:bg-vanilla-cream/70 transition-colors"
              >
                <div className="md:col-span-6 flex flex-col">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-[15px] sm:text-base text-chocolate-brown">
                      {item.name}
                    </span>
                    {item.featured && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-strawberry-pink/55 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-chocolate-brown">
                        <Star className="h-2.5 w-2.5 fill-chocolate-brown" />
                        Special
                      </span>
                    )}
                  </div>
                  {showGujarati && (
                    <span className="mt-0.5 text-xs sm:text-[13px] text-chocolate-brown/60">
                      {item.gujarati}
                    </span>
                  )}
                </div>

                {/* Mobile stacked pills */}
                <div className="flex flex-wrap gap-2 md:hidden">
                  {category.sizes.map((size) => (
                    <PricePill key={size} label={size} amount={item.prices[size]} />
                  ))}
                </div>

                {/* Desktop aligned columns */}
                {category.sizes.map((size) => (
                  <div
                    key={size}
                    className="hidden md:flex md:col-span-2 justify-center"
                  >
                    <span className="inline-flex items-center justify-center rounded-full bg-vanilla-cream px-4 py-1.5 text-sm font-bold text-chocolate-brown border border-chocolate-brown/8 tabular-nums min-w-[78px]">
                      ₹{item.prices[size]}/-
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Single-Price Cards */}
      {category.type === 'single-price' && (
        <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {category.items.map((item) => (
            <div
              key={item.id}
              className="group flex items-center justify-between gap-4 rounded-[1.5rem] bg-pure-white px-5 py-4 border border-chocolate-brown/8 shadow-[0_8px_22px_-16px_rgba(91,53,40,0.2)] hover:shadow-[var(--shadow-soft)] hover:-translate-y-0.5 hover:border-chocolate-brown/18 transition-all duration-200"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <h3 className="font-semibold text-[15px] sm:text-base text-chocolate-brown leading-snug">
                    {item.name}
                  </h3>
                  {item.featured && (
                    <Star
                      className="h-3.5 w-3.5 text-[#c95f76] fill-strawberry-pink shrink-0"
                      aria-label="Popular special"
                    />
                  )}
                </div>
                {showGujarati && (
                  <p className="mt-0.5 text-xs sm:text-[13px] text-chocolate-brown/60 truncate">
                    {item.gujarati}
                  </p>
                )}
              </div>

              <span className="shrink-0 inline-flex items-center justify-center rounded-full bg-chocolate-brown px-3.5 py-1.5 text-sm font-bold text-vanilla-cream tabular-nums shadow-xs">
                ₹{item.price}/-
              </span>
            </div>
          ))}
        </div>
      )}

      {/* List-Only Items (Cones & Bars) — avoids inventing unprinted prices */}
      {category.type === 'list-only' && (
        <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {category.items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-3 rounded-[1.5rem] bg-pure-white px-5 py-4 border border-chocolate-brown/8 shadow-[0_8px_22px_-16px_rgba(91,53,40,0.2)] hover:shadow-[var(--shadow-soft)] hover:-translate-y-0.5 transition-all duration-200"
            >
              <div>
                <h3 className="font-semibold text-[15px] text-chocolate-brown leading-snug">
                  {item.name}
                </h3>
                {showGujarati && (
                  <p className="mt-0.5 text-xs text-chocolate-brown/60">
                    {item.gujarati}
                  </p>
                )}
              </div>

              <div>
                {typeof item.price === 'number' ? (
                  <span className="inline-flex items-center rounded-full bg-chocolate-brown px-3.5 py-1 text-xs font-bold text-vanilla-cream tabular-nums">
                    ₹{item.price}/-
                  </span>
                ) : (
                  <span className="inline-flex items-center rounded-full bg-soft-mint/75 px-3 py-1 text-[11px] font-semibold text-chocolate-brown">
                    Available at counter
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.section>
  );
}
