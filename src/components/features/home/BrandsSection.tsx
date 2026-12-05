import React from 'react';
import { BrandMarquee } from '@/components/ui/BrandMarquee';
import { Reveal } from '@/components/ui/Reveal';
import { Brand } from '@/types';

interface BrandsSectionProps {
  brands: Brand[];
}

export const BrandsSection: React.FC<BrandsSectionProps> = ({ brands }) => {
  return (
    <section className="relative py-14 sm:py-22 lg:py-28 bg-[#060606] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[800px] h-[300px] sm:h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.04)_0%,transparent_70%)]" />
      </div>

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(212,175,55,0.25)] to-transparent" />

      <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-14 text-center relative z-10">
        <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.3em] sm:tracking-[0.4em] font-semibold text-[#D4AF37]/80 block mb-3">
          Constructeurs Automobiles
        </span>
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white/90">
          Nos Marques Partenaires
        </h2>
        <div className="mt-4 mx-auto w-16 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
      </Reveal>

      <Reveal delay={200}>
        <BrandMarquee brands={brands} />
      </Reveal>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(212,175,55,0.25)] to-transparent" />
    </section>
  );
};
