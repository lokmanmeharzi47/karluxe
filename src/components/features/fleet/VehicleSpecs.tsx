'use client';

import React from 'react';
import { CarWithDetails } from '@/types';
import { Settings2, Users, CheckCircle2, CalendarDays, Fuel, Snowflake, MapPin } from 'lucide-react';

interface VehicleSpecsProps {
  car: CarWithDetails;
}

function formatTransmissionFr(transmission?: string | null): string {
  if (!transmission) return 'Automatique';
  const norm = transmission.toLowerCase();
  if (norm === 'manual') return 'Manuelle';
  if (norm === 'dual-clutch') return 'Double embrayage';
  return 'Automatique';
}

const INTERNAL_AGENCY_NAMES = new Set(['location luxury', 'bmz auto', 'bob location auto']);

export const VehicleSpecs: React.FC<VehicleSpecsProps> = ({ car }) => {
  const specs: { icon: React.ElementType; label: string; value: string }[] = [
    { icon: Users, label: 'Places', value: `${car.seats || 5} places` },
    { icon: Settings2, label: 'Boîte', value: formatTransmissionFr(car.transmission) },
    { icon: Snowflake, label: 'Climatisation', value: 'Oui' },
  ];

  if (car.engine && car.engine !== 'N/A') {
    specs.push({ icon: Fuel, label: 'Motorisation', value: car.engine });
  } else if (car.year && car.year >= 1990) {
    specs.push({ icon: CalendarDays, label: 'Année', value: car.year.toString() });
  }

  const cleanLocation = car.location?.trim();
  const showCities =
    cleanLocation && !INTERNAL_AGENCY_NAMES.has(cleanLocation.toLowerCase());

  return (
    <div className="space-y-10">
      <section>
        <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-white mb-5">Caractéristiques</h2>
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-6">
          {specs.map((spec) => {
            const Icon = spec.icon;
            return (
              <div key={spec.label} className="flex flex-col gap-2">
                <Icon className="w-5 h-5 text-[#D4AF37]" strokeWidth={1.75} />
                <div>
                  <dt className="text-sm text-white/50">{spec.label}</dt>
                  <dd className="text-[15px] font-medium text-white leading-snug">{spec.value}</dd>
                </div>
              </div>
            );
          })}
        </dl>

        {showCities && (
          <p className="mt-6 pt-5 border-t border-white/[0.07] flex items-start gap-2.5 text-[15px] text-white/60">
            <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
            <span>
              <span className="text-white font-medium">Prise en charge : </span>
              {cleanLocation}, à l&apos;aéroport ou en ville
            </span>
          </p>
        )}
      </section>

      {car.vehicle_features && car.vehicle_features.length > 0 && (
        <section>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-white mb-5">Inclus et équipements</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5">
            {car.vehicle_features.map((feature) => (
              <li key={feature.id} className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" strokeWidth={2} />
                <span className="text-[15px] text-white/80 leading-snug">{feature.feature_name}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};
