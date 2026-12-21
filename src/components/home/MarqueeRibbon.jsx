import { IceCreamCone } from 'lucide-react';
import { MARQUEE_ITEMS } from '../../data/siteData';

export function MarqueeRibbon() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className="relative w-full overflow-hidden bg-chocolate-brown py-4 text-vanilla-cream border-y border-chocolate-brown/20"
      aria-label="Janta Ice Cream highlights"
    >
      <div className="animate-marquee flex items-center gap-8">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8 shrink-0">
            <span className="font-display text-lg sm:text-xl font-normal tracking-wide text-vanilla-cream/95">
              {item}
            </span>
            <IceCreamCone
              className="h-4 w-4 text-strawberry-pink shrink-0"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
