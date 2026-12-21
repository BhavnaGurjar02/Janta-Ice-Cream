import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Heart, MapPin, Phone } from 'lucide-react';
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
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-vanilla-cream/20 bg-pure-white/8 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-ice-cream-peach">
              <span>Serving Families Since {BRAND.established}</span>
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

          {/* Parlour Info Column */}
          <div className="md:col-span-4">
            <h3 className="font-display text-lg font-medium text-pure-white mb-5">
              Parlour Details
            </h3>
            <ul className="space-y-4 text-[15px] text-vanilla-cream/78">
              <li className="flex items-start gap-3">
                <MapPin className="h-4.5 w-4.5 mt-0.5 shrink-0 text-strawberry-pink" />
                <span>Official shop address will be added with store details.</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-4.5 w-4.5 mt-0.5 shrink-0 text-ice-cream-peach" />
                <span>Daily timings to be confirmed on the Contact page.</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4.5 w-4.5 mt-0.5 shrink-0 text-soft-mint" />
                <span>Contact number & enquiries coming soon.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-vanilla-cream/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-vanilla-cream/65">
          <p>
            &copy; {year} {BRAND.name}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5">
            <span>Crafted with</span>
            <Heart className="h-3.5 w-3.5 text-strawberry-pink fill-strawberry-pink" />
            <span>since {BRAND.established}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
