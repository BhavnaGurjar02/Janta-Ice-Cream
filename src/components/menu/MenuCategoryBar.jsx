import { motion } from 'framer-motion';

export function MenuCategoryBar({ categories, activeCategory, onSelectCategory }) {
  const allTabs = [
    { id: 'all', label: 'All Categories' },
    ...categories.map((cat) => ({ id: cat.id, label: cat.label })),
  ];

  return (
    <div className="sticky top-[90px] sm:top-[90px] z-30 border-y border-chocolate-brown/10 bg-pure-white/92 backdrop-blur-md shadow-[0_10px_26px_-18px_rgba(91,53,40,0.2)]">
      <div className="mx-auto max-w-[82rem] px-4 sm:px-6 lg:px-8">
        <div
          role="tablist"
          aria-label="Filter menu by category"
          className="flex items-center gap-1 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {allTabs.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onSelectCategory(tab.id)}
                className={`relative shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'text-vanilla-cream'
                    : 'text-chocolate-brown/72 hover:text-chocolate-brown hover:bg-vanilla-cream'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="menu-category-active-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-chocolate-brown shadow-xs"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
