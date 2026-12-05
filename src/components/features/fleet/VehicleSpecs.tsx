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
  if (norm === 'dual-clutch') return 'Double Embrayage';
  return 'Automatique';
}

const INTERNAL_AGENCY_NAMES = new Set(['location luxury', 'bmz auto', 'bob location auto']);

export const VehicleSpecs: React.FC<VehicleSpecsProps> = ({ car }) => {
  const specs: { icon: React.ElementType; label: string; value: string }[] = [
    { icon: Users, label: 'Places', value: `${car.seats || 5} Places` },
    { icon: Settings2, label: 'Boîte', value: formatTransmissionFr(car.transmission) },
    { icon: Snowflake, label: 'Climatisation', value: 'Oui' },
  ];

  if (car.engine && car.engine !== 'N/A') {
    specs.push({ icon: Fuel, label: 'Motorisation', value: car.engine });
  } else if (car.year && car.year >= 1990) {
    specs.push({ icon: CalendarDays, label: 'Année Modèle', value: car.year.toString() });
  }

  const cleanLocation = car.location?.trim();
  const showCities =
    cleanLocation && !INTERNAL_AGENCY_NAMES.has(cleanLocation.toLowerCase());

  return (
    <div className="space-y-5 sm:space-y-8">
      {/* Essentials Grid (2x2 on phone like Karroussa, 4 cols on sm+) */}
      <div className="glass-panel rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-[rgba(212,175,55,0.2)] bg-[#111111]/90 space-y-5">
        <h2 className="text-lg sm:text-xl font-bold font-heading uppercase text-white">
          Caractéristiques Clés
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {specs.map((spec, index) => {
            const Icon = spec.icon;
            return (
              <div
                key={index}
                className="p-3.5 sm:p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1.5"
              >
                <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37]" />
                <span className="block text-[10px] uppercase tracking-wider text-[#B6B6B6] font-semibold">
                  {spec.label}
                </span>
                <span className="text-xs sm:text-sm font-bold text-white block leading-snug">
                  {spec.value}
                </span>
              </div>
            );
          })}
        </div>

        {showCities && (
          <div className="pt-3 border-t border-white/10 flex items-start gap-2.5 text-xs sm:text-sm text-[#B6B6B6]">
            <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
            <div>
              <span className="text-white font-semibold">Villes de prise en charge : </span>
              <span>{cleanLocation} (remise à l&apos;aéroport ou en ville)</span>
            </div>
          </div>
        )}
      </div>

      {/* Features & Included Services List */}
      {car.vehicle_features && car.vehicle_features.length > 0 && (
        <div className="glass-panel rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-[rgba(212,175,55,0.2)] bg-[#111111]/90">
          <h2 className="text-lg sm:text-xl font-bold font-heading uppercase text-white mb-4 sm:mb-6">
            Inclus &amp; Équipements
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {car.vehicle_features.map((feature) => (
              <div
                key={feature.id}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.04] border border-white/5"
              >
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-white/90 leading-snug">
                  {feature.feature_name}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
