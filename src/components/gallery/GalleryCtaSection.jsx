import { ArrowRight, AtSign, ExternalLink, MapPin } from 'lucide-react';
import { BRAND } from '../../data/siteData';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';

export function GalleryCtaSection() {
  return (
    <section className="py-16 sm:py-24 bg-vanilla-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-chocolate-brown px-6 py-12 sm:px-12 sm:py-16 text-center text-vanilla-cream shadow-[var(--shadow-float)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -left-16 h-64 w-64 rounded-full bg-strawberry-pink/22 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -right-16 h-64 w-64 rounded-full bg-ice-cream-peach/18 blur-3xl"
            />

            <div className="relative mx-auto max-w-2xl">
              {/* <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-pure-white/12 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ice-cream-peach border border-pure-white/18 hover:bg-pure-white/20 transition-colors"
              >
                <AtSign className="h-3.5 w-3.5 text-strawberry-pink" />
                {BRAND.facebookHandle}
                <ExternalLink className="h-3 w-3" />
              </a> */}

              <h2 className="mt-5 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold text-pure-white leading-tight">
                Taste it fresh at our Kamrej parlour.
              </h2>

              <p className="mt-3 text-base text-vanilla-cream/80 leading-relaxed">
                Visit {BRAND.name} at {BRAND.address} or explore all 83 official menu
                items and prices online.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <Button to="/menu" variant="cream" size="lg">
                  Explore Full Menu
                  <ArrowRight className="h-4.5 w-4.5" />
                </Button>
                <Button to="/contact" variant="secondary" size="lg">
                  <MapPin className="h-4.5 w-4.5" />
                  Contact Us
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
