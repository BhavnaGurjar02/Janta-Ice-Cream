import { ArrowRight, MapPin } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';

export function VisitBannerSection() {
  return (
    <section className="py-16 sm:py-24 bg-vanilla-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-chocolate-brown px-6 py-14 sm:px-12 sm:py-20 text-center shadow-[var(--shadow-float)]">
            {/* Soft organic colour blobs */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-strawberry-pink/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-ice-cream-peach/22 blur-3xl"
            />

            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-pure-white/12 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-ice-cream-peach border border-pure-white/18">
                Drop By For A Scoop
              </span>

              <h2 className="mt-6 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.1] tracking-[-0.02em] text-vanilla-cream">
                Make your next sweet memory at Janta Ice Cream.
              </h2>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-vanilla-cream/80">
                Bring your friends, family, and sweet tooth—we are waiting to scoop your
                favourite classic fresh from the parlour.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <Button to="/contact" variant="cream" size="lg">
                  <MapPin className="h-4.5 w-4.5" />
                  Plan Your Visit
                </Button>
                <Button
                  to="/menu"
                  variant="secondary"
                  size="lg"
                >
                  Explore Menu
                  <ArrowRight className="h-4.5 w-4.5" />
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
