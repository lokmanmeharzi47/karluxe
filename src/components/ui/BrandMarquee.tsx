import React from 'react';
import { getBrandLogoUrl, normalizeLogoUrl } from './CarLogos';

interface BrandMarqueeProps {
  brands: { id: string; name: string; logo_url?: string | null }[];
}

export const BrandMarquee: React.FC<BrandMarqueeProps> = ({ brands }) => {
  const displayBrands = [...brands, ...brands];

  return (
    <div className="relative w-full overflow-hidden py-6 sm:py-10">
      {/* Responsive fade edges so logos stay clearly visible on narrow 360px screens */}
      <div className="absolute left-0 top-0 bottom-0 w-10 sm:w-24 lg:w-40 z-10 bg-gradient-to-r from-[#060606] to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-10 sm:w-24 lg:w-40 z-10 bg-gradient-to-l from-[#060606] to-transparent pointer-events-none" />

      <div className="flex animate-brand-marquee whitespace-nowrap items-center gap-10 sm:gap-20 lg:gap-24">
        {displayBrands.map((brand, index) => {
          const rawLogoUrl = brand.logo_url || getBrandLogoUrl(brand.name) || null;
          const logoUrl = normalizeLogoUrl(rawLogoUrl);

          return (
            <div
              key={`${brand.id}-${index}`}
              className="flex items-center justify-center shrink-0 cursor-pointer group transition-transform duration-300 hover:scale-110 min-w-[110px] sm:min-w-[165px]"
              title={brand.name}
            >
              {logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={logoUrl}
                  alt={brand.name}
                  width={160}
                  height={80}
                  loading="lazy"
                  className="brand-logo"
                />
              ) : (
                <span className="brand-wordmark font-bold uppercase whitespace-nowrap text-sm sm:text-lg">
                  {brand.name}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
