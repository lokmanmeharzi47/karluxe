import React from 'react';
import { CarWithDetails } from '@/types';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FleetCard } from './FleetCard';
import { LuxuryButton } from '@/components/ui/LuxuryButton';
import { ArrowRight } from 'lucide-react';

interface FeaturedFleetProps {
  cars: CarWithDetails[];
}

export const FeaturedFleet: React.FC<FeaturedFleetProps> = ({ cars }) => {
  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-[#050505] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Flotte d'Exception"
          title="Supercars & Véhicules de Prestige"
          subtitle="Découvrez notre sélection vedette préparée pour vos déplacements d'affaires, séjours et événements en Algérie."
        />

        {/* Fleet Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7 lg:gap-8 mb-8 sm:mb-12">
          {cars.slice(0, 6).map((car) => (
            <FleetCard key={car.id} car={car} />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <LuxuryButton
            href="/fleet"
            variant="gold"
            size="lg"
            className="w-full sm:w-auto"
            icon={<ArrowRight className="w-5 h-5" />}
          >
            Explorer Toute la Flotte
          </LuxuryButton>
        </div>
      </div>
    </section>
  );
};
