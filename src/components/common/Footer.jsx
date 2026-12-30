import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe, Heart, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../../data/siteData';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-chocolate-brown text-vanilla-cream overflow-hidden">
      {/* Subtle decorative pastel glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-strawberry-pink/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-ice-cream-peach/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col gap-5">
            <Link to="/" className="group inline-flex w-fit">
              <BrandLogo variant="light" size="lg" />
            </Link>
            <p className="max-w-md text-[15px] leading-relaxed text-vanilla-cream/78">
              {BRAND.shortDescription}
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-vanilla-cream/20 bg-pure-white/8 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-ice-cream-peach">
                Since {BRAND.established}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-soft-mint/35 bg-soft-mint/15 px-3.5 py-1.5 text-xs font-semibold text-soft-mint">
                <span className="h-2 w-2 rounded-full bg-[#68d391]" aria-hidden="true" />
                100% Vegetarian
              </span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="font-display text-lg font-medium text-pure-white mb-5">
              Explore
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-1.5 text-[15px] text-vanilla-cream/75 hover:text-strawberry-pink transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Parlour Contact Column */}
          <div className="md:col-span-4">
            <h3 className="font-display text-lg font-medium text-pure-white mb-5 ">
              Visit &amp; Connect
            </h3>
            <ul className="space-y-3.5 text-[14.5px] text-vanilla-cream/80">
              <li className="flex items-start gap-3">
                <MapPin className="h-4.5 w-4.5 mt-0.5 shrink-0 text-strawberry-pink" />
                <span>{BRAND.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4.5 w-4.5 mt-0.5 shrink-0 text-ice-cream-peach" />
                <div className=" grid grid-cols-2 gap-x-8 gap-y-3">
                  {BRAND.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="hover:text-pure-white transition-colors tabular-nums"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4.5 w-4.5 mt-0.5 shrink-0 text-soft-mint" />
                <a
                  href={`mailto:${BRAND.email}`}
                  className="hover:text-pure-white transition-colors break-all"
                >
                  {BRAND.email}
                </a>
              </li>
              {/* <li className="flex items-start gap-3">
                <Globe className="h-4.5 w-4.5 mt-0.5 shrink-0 text-ice-cream-peach" />
                <a
                  href={BRAND.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-pure-white transition-colors"
                >
                  {BRAND.website}
                </a>
              </li> */}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-vanilla-cream/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-vanilla-cream/65">
          <p>
            &copy; {year} {BRAND.name}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5">
           <a href="https://github.com/BhavnaGurjar02" target="_blank" rel="noopener noreferrer" classNamw="hover:text-white transition-colors">
            Designed & Developed by
            <br />
            <span className="inline-flex items-center gap-1">
             <strong> https://github.com/BhavnaGurjar02</strong>
             <Heart className="h-3.5 w-3.5 text-strawberry-pink fill-strawberry-pink shrink-0" />
             </span>
             </a>
            {/* <span>since {BRAND.established} &middot; Bulk Orders Accepted</span> */}
          </p>
        </div>
      </div>

    </footer>
  );
}
