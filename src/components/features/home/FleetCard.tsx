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
 * Carte véhicule compacte : photo (16:9 sur mobile pour voir environ deux véhicules
 * par écran, 4:3 à partir de sm), puis un bloc encadré avec nom, caractéristiques,
 * prix, et bouton « Réserver » sous le prix. La photo et le nom mènent à la fiche,
 * le bouton directement à la réservation.
 */
export const FleetCard: React.FC<FleetCardProps> = ({ car }) => {
  const seatsCount = car.seats && car.seats > 0 ? car.seats : 5;
  const brandLabel = car.brands?.name?.trim() || 'KarLuxe';
  const href = `/fleet/${car.slug}`;
  // La marque n'est répétée que si le nom ne la contient pas déjà (ex. « Tiguan »).
  const showBrand = !car.title.toLowerCase().includes(brandLabel.toLowerCase().split(/[\s-]/)[0]);
  const specs = [showBrand && brandLabel, `${seatsCount} places`, formatTransmissionFr(car.transmission)]
    .filter(Boolean)
    .join(', ');

  return (
    <Reveal className="h-full">
      <article className="group flex h-full flex-col">
        <Link
          href={href}
          className="relative block aspect-[16/9] sm:aspect-[4/3] rounded-t-2xl overflow-hidden bg-[#141414]"
          aria-label={`Voir la fiche ${car.title}`}
          tabIndex={-1}
        >
          <CarImage
            src={car.featured_image}
            alt={car.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />
        </Link>
        <div className="grid flex-1 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1.5 rounded-b-2xl border border-t-0 border-white/[0.09] bg-[#111111] px-3.5 py-3">
          <h3 className="text-[16px] sm:text-[17px] font-medium text-white leading-snug line-clamp-1">
            <Link href={href} className="hover:text-[#D4AF37] transition-colors">
              {car.title}
            </Link>
          </h3>
          <p className="text-[15px] text-white whitespace-nowrap text-right">
            <span className="font-semibold">
              <Price stored={car.daily_rate} />
            </span>
            <span className="text-white/45 text-sm"> / j</span>
          </p>
          <p className="text-sm text-white/50 line-clamp-1">{specs}</p>
          <Link
            href={`/booking?carId=${encodeURIComponent(car.id)}`}
            className="justify-self-end inline-flex min-h-[36px] items-center rounded-full bg-[#D4AF37] px-4 text-sm font-semibold text-[#0a0a0a] transition-[background-color,transform] hover:bg-[#e2bf4a] active:scale-[0.97]"
            aria-label={`Réserver ${car.title}`}
          >
            Réserver
          </Link>
        </div>
      </article>
    </Reveal>
  );
};
