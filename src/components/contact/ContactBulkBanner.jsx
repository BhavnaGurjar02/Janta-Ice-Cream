import { ArrowRight, Phone } from 'lucide-react';
import { BRAND } from '../../data/siteData';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';

export function ContactBulkBanner() {
  return (
    <section className="py-16 sm:py-20 bg-pure-white">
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
              <span className="inline-flex items-center rounded-full bg-pure-white/12 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-ice-cream-peach border border-pure-white/18">
                We Accept Bulk Orders
              </span>
              <h2 className="mt-5 font-display text-3xl sm:text-4xl font-semibold text-pure-white leading-tight">
                Planning a celebration? Let us handle the ice cream.
              </h2>
              <p className="mt-3 text-base text-vanilla-cream/80 leading-relaxed">
                From 500 ML family packs and 1 Ltr tubs to classic favourites, call us
                directly to discuss bulk orders for your event in Surat.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <Button
                  href={`tel:${BRAND.phones[0].replace(/\s+/g, '')}`}
                  variant="cream"
                  size="lg"
                >
                  <Phone className="h-4.5 w-4.5" />
                  {BRAND.phones[0]}
                </Button>
                <Button to="/menu" variant="secondary" size="lg">
                  Browse Full Menu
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
