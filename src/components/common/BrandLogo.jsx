import { useState } from 'react';
import { BRAND } from '../../data/siteData';

/**
 * Renders the original Janta Ice Cream logo from public/images/brand/janta-logo.png.
 * Never recreates or alters the official logo mark.
 * If the official logo image file has not been placed yet, falls back to a clean
 * typographic wordmark so there is no broken image state during development.
 */
export function BrandLogo({ variant = 'dark', size = 'md', showTagline = true }) {
  const [imageMissing, setImageMissing] = useState(!BRAND.hasLogoFile);

  const imgHeight = size === 'lg' ? 'h-24' : 'h-20';
  const titleSize = size === 'lg' ? 'text-2xl' : 'text-xl';
  const isLight = variant === 'light';

  if (!imageMissing) {
    return (
      <div className="flex items-center gap-3 select-none">
        <img
          src={BRAND.logoPath}
          alt={BRAND.name}
          onError={() => setImageMissing(true)}
          className={`${imgHeight} w-auto object-contain rounded-xl`}
        />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2.5 select-none">
     
        <img src="/images/logo.png" alt="logo" className='w-[100px]'/>
      {/* </div> */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-display ${titleSize} font-semibold tracking-tight ${
            isLight ? 'text-vanilla-cream' : 'text-chocolate-brown'
          }`}
        >
          {BRAND.name}
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] ${
              isLight ? 'text-strawberry-pink' : 'text-chocolate-brown/65'
            }`}
          >
            Est. {BRAND.established}
          </span>
        )}
      </div>
    </div>
  );
}
