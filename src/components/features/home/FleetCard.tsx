'use client';

import React from 'react';
import Link from 'next/link';
import { CarWithDetails } from '@/types';
import { CarImage } from '@/components/ui/CarImage';
import { Reveal } from '@/components/ui/Reveal';
import { Price } from '@/components/ui/Price';

interface FleetCardProps {
  car: CarWithDetails;
}

function formatTransmissionFr(transmission?: string | null): string {
  if (!transmission) return 'Automatique';
  const norm = transmission.toLowerCase();
  if (norm === 'manual') return 'Manuelle';
  return 'Automatique';
}

/**
 * Carte véhicule compacte (refonte) : photo, puis nom + prix et une ligne de
 * caractéristiques. Toute la carte mène à la fiche. Image en 16:9 sur mobile pour
 * voir environ deux véhicules par écran, 4:3 à partir de sm.
 */
export const FleetCard: React.FC<FleetCardProps> = ({ car }) => {
  const seatsCount = car.seats && car.seats > 0 ? car.seats : 5;
  const brandLabel = car.brands?.name?.trim() || 'KarLuxe';

  return (
    <Reveal className="h-full">
      <Link href={`/fleet/${car.slug}`} className="group block h-full" aria-label={`Voir la fiche ${car.title}`}>
        <div className="relative aspect-[16/9] sm:aspect-[4/3] rounded-2xl overflow-hidden bg-[#141414]">
          <CarImage
            src={car.featured_image}
            alt={car.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />
        </div>
        <div className="pt-3 px-0.5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-[16px] sm:text-[17px] font-medium text-white leading-snug line-clamp-1">{car.title}</h3>
            <p className="shrink-0 text-[15px] text-white whitespace-nowrap">
              <span className="font-semibold">
                <Price stored={car.daily_rate} />
              </span>
              <span className="text-white/45 text-sm"> / j</span>
            </p>
          </div>
          <p className="mt-0.5 text-sm text-white/50 line-clamp-1">
            {brandLabel}, {seatsCount} places, {formatTransmissionFr(car.transmission)}
          </p>
        </div>
      </Link>
    </Reveal>
  );
};
