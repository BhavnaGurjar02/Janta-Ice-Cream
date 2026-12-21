import { ArrowRight, Info, MapPin } from 'lucide-react';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';

export function MenuFooterNote() {
  return (
    <section className="py-16 sm:py-20 bg-vanilla-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-chocolate-brown px-6 py-12 sm:px-12 sm:py-14 text-vanilla-cream shadow-[var(--shadow-float)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-strawberry-pink/22 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-ice-cream-peach/18 blur-3xl"
            />

            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-pure-white/12 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ice-cream-peach border border-pure-white/15">
                  <Info className="h-3.5 w-3.5" />
                  Parlour Menu Note
                </div>
                <h2 className="mt-4 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-pure-white leading-tight">
                  Ready to enjoy your favourite scoop fresh?
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-vanilla-cream/80">
                  Prices shown reflect our parlour menu boards. Cones &amp; bars without
                  printed rates are priced directly at the counter. Seasonal fruit items
                  are served based on daily availability.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Button to="/contact" variant="cream" size="lg">
                  <MapPin className="h-4 w-4" />
                  Visit Parlour
                </Button>
                <Button to="/gallery" variant="secondary" size="lg">
                  View Gallery
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
