import { CheckCircle2, Mail, PartyPopper, Phone } from 'lucide-react';
import { BRAND } from '../../data/siteData';
import { Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';

const BULK_OCCASIONS = [
  'Weddings & family receptions',
  'Birthday parties & school events',
  'Festivals, gatherings & celebrations',
  '500 ML packs, 1 Ltr tubs & parlour varieties',
];

export function BulkOrdersSection() {
  return (
    <section className="py-20 sm:py-24 bg-pure-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 rounded-[2.5rem] bg-ice-cream-peach/65 p-6 sm:p-10 lg:p-12 border border-chocolate-brown/8 shadow-[var(--shadow-cream)]">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-pure-white/92 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-chocolate-brown border border-chocolate-brown/8">
                <PartyPopper className="h-3.5 w-3.5 text-[#c95f76]" />
                We Accept Bulk Orders
              </span>

              <h2 className="mt-5 font-display text-3xl sm:text-4xl font-semibold leading-[1.12] tracking-[-0.02em] text-chocolate-brown">
                Bringing Real Janta Ice Cream to your next celebration.
              </h2>

              <p className="mt-4 text-base leading-relaxed text-chocolate-brown/80 max-w-xl">
                Planning a family function or festive gathering around Surat? Call us
                directly or visit our counter at Kamrej Char Rasta to arrange bulk orders
                of your favourite ice cream tubs, kulfi, and seasonal treats.
              </p>

              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {BULK_OCCASIONS.map((occasion) => (
                  <li
                    key={occasion}
                    className="flex items-center gap-2.5 text-sm font-medium text-chocolate-brown"
                  >
                    <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#2f855a]" />
                    <span>{occasion}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                {BRAND.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 rounded-full bg-chocolate-brown px-4 py-2.5 text-sm font-semibold text-vanilla-cream hover:bg-[#49291e] transition-colors shadow-xs tabular-nums"
                  >
                    <Phone className="h-4 w-4 text-strawberry-pink" />
                    {phone}
                  </a>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-chocolate-brown hover:text-[#49291e] underline decoration-strawberry-pink decoration-2 underline-offset-4 break-all"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  {BRAND.email}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[2rem] bg-pure-white p-2.5 shadow-[var(--shadow-soft)]">
                <div className="aspect-square overflow-hidden rounded-[1.5rem]">
                  <img
                    src="/images/hero/hero-scoops.jpg"
                    alt="Assorted ice cream scoops ready for celebrations"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="mt-4 flex justify-center">
                <Button to="/menu" variant="outline" size="md">
                  Check Full Tub &amp; Cup Prices
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
