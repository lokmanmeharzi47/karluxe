'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Users, Settings2, Fuel } from 'lucide-react';
import { CarWithDetails } from '@/types';
import { CarImage } from '@/components/ui/CarImage';
import { Reveal } from '@/components/ui/Reveal';
import { useCurrencyStore } from '@/store/useCurrencyStore';

interface FleetCardProps {
  car: CarWithDetails;
}

function formatTransmissionFr(transmission?: string | null): string {
  if (!transmission) return 'Automatique';
  const norm = transmission.toLowerCase();
  if (norm === 'manual') return 'Manuelle';
  if (norm === 'dual-clutch') return 'Auto · Double embrayage';
  return 'Automatique';
}

function extractFuelChip(engine?: string | null): string | null {
  if (!engine || engine === 'N/A') return null;
  if (/diesel/i.test(engine)) return 'Diesel';
  if (/essence/i.test(engine)) return 'Essence';
  if (/hybride|hybrid/i.test(engine)) return 'Hybride';
  if (/électrique|electric/i.test(engine)) return 'Électrique';
  return null;
}

export const FleetCard: React.FC<FleetCardProps> = ({ car }) => {
  const { formatPrice } = useCurrencyStore();
  const fuelChip = extractFuelChip(car.engine);
  const seatsCount = car.seats && car.seats > 0 ? car.seats : 5;
  const brandLabel = car.brands?.name?.trim() || 'KarLuxe';

  return (
    <Reveal className="h-full">
      <article className="glass-panel rounded-2xl sm:rounded-3xl overflow-hidden glass-panel-hover flex flex-col h-full group border border-[rgba(212,175,55,0.2)] bg-[#111111]/90">
        {/* Clean 3:2 Vehicle Image Container — zero superimposed badges */}
        <Link
          href={`/fleet/${car.slug}`}
          aria-label={`Voir la fiche ${car.title}`}
          className="relative aspect-[3/2] w-full overflow-hidden bg-[#070707] block"
        >
          <CarImage
            src={car.featured_image}
            alt={car.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#111111] to-transparent pointer-events-none" />
        </Link>

        {/* Vehicle Content Body */}
        <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between gap-4">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] uppercase tracking-[0.14em] font-bold text-[#D4AF37]">
                {brandLabel}
              </span>
            </div>

            <Link href={`/fleet/${car.slug}`} className="block">
              <h3 className="text-lg sm:text-xl font-bold font-heading uppercase text-white group-hover:text-[#D4AF37] transition-colors leading-snug">
                {car.title}
              </h3>
            </Link>

            {/* Scannable Specs Row */}
            <ul className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs text-white/80 pt-0.5">
              <li className="inline-flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span>{seatsCount} places</span>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Settings2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span>{formatTransmissionFr(car.transmission)}</span>
              </li>
              {fuelChip && (
                <li className="inline-flex items-center gap-1.5">
                  <Fuel className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                  <span>{fuelChip}</span>
                </li>
              )}
            </ul>

            {car.description && (
              <p className="text-xs sm:text-[13px] text-[#B6B6B6] line-clamp-2 leading-relaxed pt-0.5">
                {car.description}
              </p>
            )}
          </div>

          {/* Card Footer: Price + Primary CTA */}
          <div className="pt-3.5 border-t border-white/10 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="text-[10px] uppercase text-[#B6B6B6] tracking-wider block font-semibold">
                Tarif / jour
              </span>
              <div className="flex items-baseline gap-1 flex-wrap">
                <span className="text-lg sm:text-xl font-extrabold font-heading text-white whitespace-nowrap">
                  {formatPrice(car.daily_rate)}
                </span>
                <span className="text-[11px] text-[#B6B6B6]">/ jour</span>
              </div>
            </div>

            <Link
              href={`/fleet/${car.slug}`}
              className="shrink-0 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 sm:px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E8C65A] to-[#D4AF37] text-black text-xs font-bold uppercase tracking-wider shadow-[0_0_18px_rgba(212,175,55,0.25)] hover:shadow-[0_0_28px_rgba(212,175,55,0.5)] active:scale-[0.98] transition-all"
            >
              <span>Réserver</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  );
};
