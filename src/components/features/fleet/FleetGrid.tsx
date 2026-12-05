'use client';

import React, { useMemo } from 'react';
import { Brand, CarWithDetails, Category, FilterState } from '@/types';
import { useFilterStore, MAX_DAILY_RATE } from '@/store/useFilterStore';
import { useCurrencyStore } from '@/store/useCurrencyStore';
import { FleetCard } from '../home/FleetCard';
import { ArrowUpDown, Car, ChevronDown, RotateCcw, X } from 'lucide-react';

const SORT_LABELS: Record<FilterState['sortBy'], string> = {
  popular: 'Sélection',
  'price-asc': 'Prix croissant',
  'price-desc': 'Prix décroissant',
  newest: 'Plus récents',
};

interface FleetGridProps {
  cars: CarWithDetails[];
  categories?: Category[];
  brands?: Brand[];
}

export const FleetGrid: React.FC<FleetGridProps> = ({ cars, categories = [], brands = [] }) => {
  const {
    searchQuery,
    brandId,
    categoryId,
    maxPrice,
    transmission,
    sortBy,
    setSearchQuery,
    setBrandId,
    setCategoryId,
    setPriceRange,
    setTransmission,
    setSortBy,
    resetFilters,
  } = useFilterStore();
  const { formatPrice } = useCurrencyStore();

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
        if (maxPrice < MAX_DAILY_RATE && car.daily_rate > maxPrice) {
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

  const segments = [
    { id: null as string | null, label: 'Tout', short: 'Tout', count: cars.length },
    ...(luxuryCat ? [{ id: luxuryCat.id, label: 'Prestige', short: 'Prestige', count: cars.filter((c) => c.category_id === luxuryCat.id).length }] : []),
    ...(economyCat ? [{ id: economyCat.id, label: 'Citadines & SUV', short: 'Citadines', count: cars.filter((c) => c.category_id === economyCat.id).length }] : []),
  ];

  // Filtres actifs hors gamme, affichés en étiquettes supprimables.
  const activeChips: { key: string; label: string; clear: () => void }[] = [];
  if (searchQuery.trim()) activeChips.push({ key: 'q', label: `« ${searchQuery.trim()} »`, clear: () => setSearchQuery('') });
  if (brandId) {
    const name = brands.find((b) => b.id === brandId)?.name;
    if (name) activeChips.push({ key: 'brand', label: name, clear: () => setBrandId(null) });
  }
  if (transmission) {
    activeChips.push({ key: 'tr', label: transmission === 'Manual' ? 'Manuelle' : 'Automatique', clear: () => setTransmission(null) });
  }
  if (maxPrice < MAX_DAILY_RATE) {
    activeChips.push({ key: 'price', label: `≤ ${formatPrice(maxPrice)} / j`, clear: () => setPriceRange(0, MAX_DAILY_RATE) });
  }

  return (
    <div className="space-y-4">
      {/* Gamme : sélecteur segmenté */}
      <div role="radiogroup" aria-label="Gamme de véhicules" className="flex p-1 rounded-xl bg-[#0d0d0d] border border-white/10">
        {segments.map((seg) => {
          const active = categoryId === seg.id;
          return (
            <button
              key={seg.label}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setCategoryId(seg.id)}
              className={`flex-auto min-w-0 min-h-[42px] px-2.5 rounded-lg text-[13px] sm:text-sm font-semibold transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                active ? 'bg-[#D4AF37] text-black' : 'text-[#B6B6B6] hover:text-white'
              }`}
            >
              <span className="truncate min-[400px]:hidden">{seg.short}</span>
              <span className="truncate hidden min-[400px]:inline">{seg.label}</span>
              <span className={`text-[11px] tabular-nums ${active ? 'text-black/60' : 'text-white/35'}`}>{seg.count}</span>
            </button>
          );
        })}
      </div>

      {/* Résultats + tri */}
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm text-[#B6B6B6]">
          <span className="font-semibold text-white tabular-nums">{filteredCars.length}</span>{' '}
          {filteredCars.length <= 1 ? 'véhicule' : 'véhicules'}
        </span>
        {/* Libellé compact visible ; le vrai <select> natif est posé dessus, invisible. */}
        <div className="relative flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-white">
          <ArrowUpDown className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>{SORT_LABELS[sortBy]}</span>
          <ChevronDown className="w-3.5 h-3.5 text-[#B6B6B6]" />
          <select
            aria-label="Trier par"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as FilterState['sortBy'])}
            className="absolute inset-0 w-full opacity-0 cursor-pointer text-base"
          >
            {(Object.keys(SORT_LABELS) as FilterState['sortBy'][]).map((key) => (
              <option key={key} value={key}>
                {SORT_LABELS[key]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {activeChips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 -mt-1">
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={chip.clear}
              aria-label={`Retirer le filtre ${chip.label}`}
              className="inline-flex items-center gap-1.5 min-h-[32px] pl-3 pr-2 rounded-lg bg-white/[0.06] text-xs font-medium text-white/85 hover:bg-white/10 cursor-pointer transition-colors"
            >
              {chip.label}
              <X className="w-3.5 h-3.5 text-white/50" />
            </button>
          ))}
          <button
            type="button"
            onClick={resetFilters}
            className="min-h-[32px] px-2 text-xs font-medium text-[#D4AF37] hover:underline cursor-pointer"
          >
            Tout effacer
          </button>
        </div>
      )}

      {filteredCars.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] px-6 py-12 sm:py-16 text-center space-y-4">
          <Car className="w-8 h-8 mx-auto text-[#D4AF37]" strokeWidth={1.5} />
          <h3 className="text-lg sm:text-xl font-semibold text-white">Aucun véhicule ne correspond à vos filtres</h3>
          <p className="text-[15px] text-white/55 max-w-md mx-auto">
            Retirez un filtre ou réinitialisez la recherche pour revoir toute la flotte.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-[#D4AF37] text-[#0a0a0a] text-[15px] font-semibold hover:bg-[#e2bf4a] active:scale-[0.98] transition-[transform,background-color] cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Réinitialiser les filtres</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-5 gap-y-7 sm:gap-y-9">
          {filteredCars.map((car) => (
            <FleetCard key={car.id} car={car} />
          ))}
        </div>
      )}
    </div>
  );
};
