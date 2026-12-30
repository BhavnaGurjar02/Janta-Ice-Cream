import { useState } from 'react';
import { Check, Clock, Copy, ExternalLink, MapPin, Phone } from 'lucide-react';
import { BRAND } from '../../data/siteData';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const MAP_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(
  'Laxmi Residency, Kamrej Char Rasta, Surat, Gujarat'
)}&output=embed`;

const MAPS_OPEN_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${BRAND.name}, ${BRAND.address}`
)}`;

export function VisitLocationSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${BRAND.name}, ${BRAND.address}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="relative py-16 sm:py-24 bg-vanilla-cream cream-pattern">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Find Us"
          title="Easy to find at Kamrej Char Rasta"
          description="Use the interactive map below for directions to Laxmi Residency, or call ahead before your visit."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Interactive Map */}
          <Reveal className="lg:col-span-7">
            <div className="h-full overflow-hidden rounded-[2.25rem] bg-pure-white p-3 border border-chocolate-brown/8 shadow-[var(--shadow-cream)] flex flex-col">
              <div className="relative min-h-[340px] flex-1 w-full overflow-hidden rounded-[1.75rem] bg-ice-cream-peach/30">
                <iframe
                  title="Real Janta Ice Cream at Laxmi Residency, Kamrej Char Rasta, Surat"
                  src={MAP_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full min-h-[340px] border-0"
                  allowFullScreen
                />
              </div>
            </div>
          </Reveal>

          {/* Before You Visit Card */}
          <Reveal delay={0.1} className="lg:col-span-5 flex flex-col gap-5">
            <div className="rounded-[2.25rem] bg-pure-white p-7 border border-chocolate-brown/8 shadow-[var(--shadow-cream)] flex-1 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-strawberry-pink/45 text-chocolate-brown">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-chocolate-brown">
                      Parlour Address
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-chocolate-brown/80">
                      {BRAND.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-ice-cream-peach/75 text-chocolate-brown">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-chocolate-brown">
                      Daily Timings
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-chocolate-brown/80">
                      Opening hours vary on festivals and special occasions. Please call
                      ahead to confirm today&apos;s hours.
                    </p>
                  </div>
                </div>

                <div className=" flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-soft-mint/75 text-chocolate-brown">
              
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-chocolate-brown">
                      Parlour Phone Numbers
                    </h3>
                    <div className=" text-sm font-semibold text-chocolate-brown tabular-nums grid grid-cols-2 gap-x-8 gap-y-3 ">
                      {BRAND.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/\s+/g, '')}`}
                          className="hover:text-[#c95f76] transition-colors w-fit"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-chocolate-brown/10 flex flex-wrap gap-3">
                <a
                  href={MAPS_OPEN_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 min-w-[160px] items-center justify-center gap-2 rounded-full bg-chocolate-brown px-5 py-3 text-sm font-semibold text-vanilla-cream hover:bg-[#49291e] transition-colors"
                >
                  Open Maps
                  <ExternalLink className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-vanilla-cream px-5 py-3 text-sm font-semibold text-chocolate-brown border border-chocolate-brown/15 hover:bg-ice-cream-peach/60 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#2f855a]" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy Address
                    </>
                  )}
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
