import { motion } from 'framer-motion';
import { AtSign, ExternalLink, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND } from '../../data/siteData';

const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${BRAND.name}, ${BRAND.address}`
)}`;

export function ContactInfoCards() {
  return (
    <section className="relative py-12 sm:py-16 bg-pure-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Address */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between rounded-[2rem] bg-ice-cream-peach/65 p-6 border border-chocolate-brown/8 shadow-[var(--shadow-soft)]"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pure-white text-chocolate-brown border border-chocolate-brown/8 shadow-xs">
                <MapPin className="h-5.5 w-5.5 text-[#c95f76]" />
              </div>
              <h2 className="mt-5 font-display text-xl font-semibold text-chocolate-brown">
                Visit Parlour
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-chocolate-brown/80">
                {BRAND.address}
              </p>
            </div>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-chocolate-brown hover:underline underline-offset-4"
            >
              Open in Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </motion.div>

          {/* Phones */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="flex flex-col justify-between rounded-[2rem] bg-strawberry-pink/45 p-6 border border-chocolate-brown/8 shadow-[var(--shadow-soft)]"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pure-white text-chocolate-brown border border-chocolate-brown/8 shadow-xs">
                <Phone className="h-5.5 w-5.5 text-chocolate-brown" />
              </div>
              <h2 className="mt-5 font-display text-xl font-semibold text-chocolate-brown">
                Call Us Directly
              </h2>
              <ul className="mt-2.5 space-y-1.5 text-sm font-semibold text-chocolate-brown tabular-nums">
                {BRAND.phones.map((phone) => (
                  <li key={phone}>
                    <a
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="hover:underline underline-offset-4"
                    >
                      {phone}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-4 text-xs font-medium text-chocolate-brown/70">
              Tap any number to call for inquiries or bulk orders.
            </p>
          </motion.div>

          {/* Email */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="flex flex-col justify-between rounded-[2rem] bg-soft-mint/65 p-6 border border-chocolate-brown/8 shadow-[var(--shadow-soft)]"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pure-white text-chocolate-brown border border-chocolate-brown/8 shadow-xs">
                <Mail className="h-5.5 w-5.5 text-[#2f855a]" />
              </div>
              <h2 className="mt-5 font-display text-xl font-semibold text-chocolate-brown">
                Email Enquiries
              </h2>
              <p className="mt-2 text-sm text-chocolate-brown/80 leading-relaxed">
                Send bulk order requests or general questions straight to our inbox.
              </p>
            </div>
            <a
              href={`mailto:${BRAND.email}`}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-chocolate-brown hover:underline underline-offset-4 break-all"
            >
              {BRAND.email}
            </a>
          </motion.div>

          {/* Online & Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="flex flex-col justify-between rounded-[2rem] bg-vanilla-cream p-6 border border-chocolate-brown/8 shadow-[var(--shadow-soft)]"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pure-white text-chocolate-brown border border-chocolate-brown/8 shadow-xs">
                <Globe className="h-5.5 w-5.5 text-chocolate-brown" />
              </div>
              <h2 className="mt-5 font-display text-xl font-semibold text-chocolate-brown">
                Online &amp; Social
              </h2>
              <div className="mt-3 space-y-2.5 text-sm font-semibold text-chocolate-brown">
                <a
                  href={BRAND.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 hover:underline underline-offset-4"
                >
                  <AtSign className="h-4 w-4 text-[#c95f76] shrink-0" />
                  <span className="truncate">{BRAND.facebookHandle}</span>
                </a>
                <a
                  href={BRAND.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 hover:underline underline-offset-4"
                >
                  <Globe className="h-4 w-4 text-[#2f855a] shrink-0" />
                  <span className="truncate">{BRAND.website}</span>
                </a>
              </div>
            </div>
            <p className="mt-4 text-xs font-medium text-chocolate-brown/65">
              Official handles from our parlour card.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
