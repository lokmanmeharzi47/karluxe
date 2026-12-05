'use client';

import React, { useMemo } from 'react';
import { CarWithDetails, Category } from '@/types';
import { useFilterStore } from '@/store/useFilterStore';
import { FleetCard } from '../home/FleetCard';
import { Car, RotateCcw } from 'lucide-react';

interface FleetGridProps {
  cars: CarWithDetails[];
  categories?: Category[];
}

export const FleetGrid: React.FC<FleetGridProps> = ({ cars, categories = [] }) => {
  const {
    searchQuery,
    brandId,
    categoryId,
    maxPrice,
    transmission,
    sortBy,
    setCategoryId,
    setTransmission,
    setSortBy,
    resetFilters,
  } = useFilterStore();

  const luxuryCat = useMemo(
    () => categories.find((c) => /luxury/i.test(c.name)),
    [categories]
  );
  const economyCat = useMemo(
    () => categories.find((c) => /economy/i.test(c.name)),
    [categories]
  );

  const filteredCars = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return cars
      .filter((car) => {
        if (q) {
          const inTitle = car.title.toLowerCase().includes(q);
          const inBrand = (car.brands?.name || '').toLowerCase().includes(q);
          const inLoc = (car.location || '').toLowerCase().includes(q);
          if (!inTitle && !inBrand && !inLoc) return false;
        }
        if (brandId && car.brand_id !== brandId) {
          return false;
        }
        if (categoryId && car.category_id !== categoryId) {
          return false;
        }
        if (car.daily_rate > maxPrice) {
          return false;
        }
        if (transmission) {
          if (transmission === 'Automatic') {
            if (car.transmission !== 'Automatic' && car.transmission !== 'Dual-Clutch') {
              return false;
            }
          } else if (car.transmission !== transmission) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.daily_rate - b.daily_rate;
        if (sortBy === 'price-desc') return b.daily_rate - a.daily_rate;
        if (sortBy === 'newest') {
          const ya = a.year > 0 ? a.year : -1;
          const yb = b.year > 0 ? b.year : -1;
          if (yb !== ya) return yb - ya;
          return b.daily_rate - a.daily_rate;
        }
        return 0;
      });
  }, [cars, searchQuery, brandId, categoryId, maxPrice, transmission, sortBy]);

  const isAllActive = !categoryId && !transmission && !brandId && !searchQuery.trim() && maxPrice >= 1000;

  return (
    <div className="space-y-5">
      {/* One-Tap Quick Filter Pills (inspired by Karroussa mobile usability, styled in KarLuxe black & gold) */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={resetFilters}
          className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
            isAllActive
              ? 'bg-[#D4AF37] text-black border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.25)]'
              : 'bg-[#111111] text-white/85 border-white/15 hover:border-[#D4AF37]/50'
          }`}
        >
          Toutes ({cars.length})
        </button>

        {luxuryCat && (
          <button
            type="button"
            onClick={() => setCategoryId(categoryId === luxuryCat.id ? null : luxuryCat.id)}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
              categoryId === luxuryCat.id
                ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
                : 'bg-[#111111] text-white/85 border-white/15 hover:border-[#D4AF37]/50'
            }`}
          >
            Prestige &amp; Luxe
          </button>
        )}

        {economyCat && (
          <button
            type="button"
            onClick={() => setCategoryId(categoryId === economyCat.id ? null : economyCat.id)}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
              categoryId === economyCat.id
                ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
                : 'bg-[#111111] text-white/85 border-white/15 hover:border-[#D4AF37]/50'
            }`}
          >
            Citadines &amp; SUV
          </button>
        )}

        <button
          type="button"
          onClick={() => setTransmission(transmission === 'Automatic' ? null : 'Automatic')}
          className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
            transmission === 'Automatic'
              ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
              : 'bg-[#111111] text-white/85 border-white/15 hover:border-[#D4AF37]/50'
          }`}
        >
          Automatiques
        </button>

        <button
          type="button"
          onClick={() => setTransmission(transmission === 'Manual' ? null : 'Manual')}
          className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
            transmission === 'Manual'
              ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
              : 'bg-[#111111] text-white/85 border-white/15 hover:border-[#D4AF37]/50'
          }`}
        >
          Manuelles
        </button>
      </div>

      {/* Results Count + Quick Sort Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#B6B6B6]">
        <span className="uppercase tracking-wider font-semibold">
          {filteredCars.length}{' '}
          {filteredCars.length <= 1 ? 'véhicule disponible' : 'véhicules disponibles'}
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSortBy(sortBy === 'price-asc' ? 'popular' : 'price-asc')}
            className={`min-h-[34px] px-3 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
              sortBy === 'price-asc'
                ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#D4AF37]'
                : 'border-white/10 bg-white/5 text-[#B6B6B6] hover:text-white'
            }`}
          >
            Prix croissant
          </button>
          <button
            type="button"
            onClick={() => setSortBy(sortBy === 'price-desc' ? 'popular' : 'price-desc')}
            className={`min-h-[34px] px-3 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
              sortBy === 'price-desc'
                ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#D4AF37]'
                : 'border-white/10 bg-white/5 text-[#B6B6B6] hover:text-white'
            }`}
          >
            Prix décroissant
          </button>
        </div>
      </div>

      {filteredCars.length === 0 ? (
        <div className="glass-panel rounded-2xl sm:rounded-3xl p-8 sm:p-12 text-center border border-[rgba(212,175,55,0.2)] space-y-4">
          <div className="w-14 h-14 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mx-auto text-[#D4AF37]">
            <Car className="w-7 h-7" />
          </div>
          <h3 className="text-lg sm:text-xl font-bold font-heading text-white uppercase">
            Aucun véhicule ne correspond à vos filtres
          </h3>
          <p className="text-xs sm:text-sm text-[#B6B6B6] max-w-md mx-auto">
            Réinitialisez vos critères de recherche pour afficher l&apos;ensemble de nos véhicules disponibles.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-wider hover:bg-[#E8C65A] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Réinitialiser les filtres</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
          {filteredCars.map((car) => (
            <FleetCard key={car.id} car={car} />
          ))}
        </div>
      )}
    </div>
  );
};
