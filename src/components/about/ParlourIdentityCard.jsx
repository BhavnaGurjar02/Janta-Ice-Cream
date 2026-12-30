import { ArrowRight, AtSign, ExternalLink, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND } from '../../data/siteData';
import { Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';

export function ParlourIdentityCard() {
  return (
    <section className="py-16 sm:py-24 bg-vanilla-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-chocolate-brown px-6 py-12 sm:px-12 sm:py-16 text-vanilla-cream shadow-[var(--shadow-float)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-16 h-72 w-72 rounded-full bg-strawberry-pink/22 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-soft-mint/15 blur-3xl"
            />

            <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center rounded-full bg-pure-white/12 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-ice-cream-peach border border-pure-white/18">
                  {BRAND.badge} &middot; Est. {BRAND.established}
                </span>
                <h2 className="mt-5 font-display text-3xl sm:text-4xl font-semibold text-pure-white leading-tight">
                  Visit {BRAND.name} in Surat
                </h2>
                <p className="mt-3 text-base text-vanilla-cream/80 leading-relaxed max-w-lg">
                  &ldquo;{BRAND.tagline}&rdquo; — Drop by our parlour with family and
                  friends, or connect with us online and on Facebook.
                </p>

                <div className="mt-8 flex flex-wrap gap-3.5">
                  <Button to="/contact" variant="cream" size="lg">
                    <MapPin className="h-4.5 w-4.5" />
                    Contact Us
                  </Button>
                  <Button to="/gallery" variant="secondary" size="lg">
                    View Gallery
                    <ArrowRight className="h-4.5 w-4.5" />
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-[2rem] bg-pure-white/10 backdrop-blur-sm border border-pure-white/15 p-6 sm:p-7 space-y-4 text-sm sm:text-[15px]">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 shrink-0 text-strawberry-pink mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-ice-cream-peach/80">
                        Parlour Address
                      </p>
                      <p className="mt-0.5 font-medium text-pure-white">
                        {BRAND.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 shrink-0 text-ice-cream-peach mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-ice-cream-peach/80">
                        Phone Numbers
                      </p>
                      <div className="mt-0.5 flex flex-wrap gap-x-4 gap-y-1 font-medium text-pure-white tabular-nums">
                        {BRAND.phones.map((phone) => (
                          <a
                            key={phone}
                            href={`tel:${phone.replace(/\s+/g, '')}`}
                            className="hover:text-strawberry-pink transition-colors"
                          >
                            {phone}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 shrink-0 text-soft-mint mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-ice-cream-peach/80">
                        Email
                      </p>
                      <a
                        href={`mailto:${BRAND.email}`}
                        className="mt-0.5 inline-block font-medium text-pure-white hover:text-strawberry-pink transition-colors break-all"
                      >
                        {BRAND.email}
                      </a>
                    </div>
                  </div>

                  
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
