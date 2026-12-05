import React from 'react';
import Link from 'next/link';
import { Category } from '@/types';
import { CarImage } from '@/components/ui/CarImage';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { ArrowRight } from 'lucide-react';

interface CategoriesSectionProps {
  categories: Category[];
}

export const CategoriesSection: React.FC<CategoriesSectionProps> = ({ categories }) => {
  const categoryImages: Record<string, string> = {
    'Supercars & Sports': 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=800&q=80',
    'Luxury SUVs': 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=80',
    'Grand Tourers': 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80',
    'Electric Exotics': 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80',
    'Wedding & Processional': 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
  };

  const categoryLabelsFr: Record<string, string> = {
    'LUXURY CARS': 'Voitures de Prestige & Luxe',
    'ECONOMY CARS': 'Citadines, Berlines & SUV Confort',
  };

  const categoryDescFr: Record<string, string> = {
    'LUXURY CARS':
      'SUV statutaires, coupés sportifs et berlines exécutives pour vos déplacements VIP, mariages et événements.',
    'ECONOMY CARS':
      'Véhicules récents, économiques et confortables en boîte automatique ou manuelle pour la ville et l’autoroute.',
  };

  const defaultImage = 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80';

  return (
    <section id="categories" className="py-14 sm:py-20 lg:py-24 bg-[#050505] relative overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Catégories Véhicules"
          title="Une Gamme pour Chaque Besoin"
          subtitle="Des citadines automatiques pratiques aux SUV familiaux et supercars d'exception."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-8 max-w-4xl mx-auto">
          {categories.map((cat, index) => {
            const displayTitle = categoryLabelsFr[cat.name] || cat.name;
            const displayDesc =
              categoryDescFr[cat.name] ||
              cat.description ||
              'Sélection de véhicules récents révisés et prêts au départ.';

            return (
              <Reveal key={cat.id} delay={index * 100} className="w-full">
                <Link
                  href={`/fleet?category=${cat.id}`}
                  className="group block relative h-60 sm:h-72 lg:h-80 rounded-2xl sm:rounded-3xl overflow-hidden glass-panel border border-[rgba(212,175,55,0.2)]"
                >
                  <CarImage
                    src={cat.image_url || categoryImages[cat.name] || defaultImage}
                    alt={displayTitle}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out filter brightness-75"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/55 to-transparent" />

                  <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6 z-10 space-y-1.5 sm:space-y-2">
                    <span className="text-[10px] uppercase font-bold text-[#D4AF37] tracking-widest block">
                      Collection KarLuxe
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold font-heading uppercase text-white group-hover:text-[#D4AF37] transition-colors leading-tight">
                      {displayTitle}
                    </h3>
                    <p className="text-xs text-[#B6B6B6] line-clamp-2 leading-relaxed">
                      {displayDesc}
                    </p>

                    <div className="pt-1.5 flex items-center gap-2 text-xs font-bold text-[#D4AF37] group-hover:translate-x-1 transition-transform">
                      <span>Explorer la Catégorie</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
