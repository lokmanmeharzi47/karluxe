'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useFilterStore } from '@/store/useFilterStore';
import { useCurrencyStore } from '@/store/useCurrencyStore';
import { Brand, Category, FilterState } from '@/types';
import { Search, RotateCcw, SlidersHorizontal, ChevronDown, Check, X } from 'lucide-react';

interface FleetFiltersProps {
  brands: Brand[];
  categories: Category[];
}

const MAX_FLEET_EUR = 1000;

const categoryLabelsFr: Record<string, string> = {
  'LUXURY CARS': 'Prestige & Luxe',
  'ECONOMY CARS': 'Citadines, Berlines & SUV',
};

export const FleetFilters: React.FC<FleetFiltersProps> = ({ brands, categories }) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const searchParams = useSearchParams();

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

  // Sync ?category=<id> and ?brand=<id> from links (e.g. Home Page CategoriesSection)
  useEffect(() => {
    const catParam = searchParams.get('category');
    const brandParam = searchParams.get('brand');
    if (catParam && categories.some((c) => c.id === catParam)) {
      setCategoryId(catParam);
    }
    if (brandParam && brands.some((b) => b.id === brandParam)) {
      setBrandId(brandParam);
    }
  }, [searchParams, categories, brands, setCategoryId, setBrandId]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (searchQuery.trim()) count++;
    if (brandId) count++;
    if (categoryId) count++;
    if (transmission) count++;
    if (maxPrice < MAX_FLEET_EUR) count++;
    if (sortBy !== 'popular') count++;
    return count;
  }, [searchQuery, brandId, categoryId, transmission, maxPrice, sortBy]);

  return (
    <aside className="glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-5 border border-[rgba(212,175,55,0.2)] bg-[#111111]/92 space-y-3.5 lg:space-y-5">
      {/* Always-visible Search Input on both Mobile and Desktop */}
      <div className="relative">
        <label htmlFor="fleet-search-input" className="sr-only">
          Rechercher un véhicule, une marque ou une ville
        </label>
        <input
          id="fleet-search-input"
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Rechercher modèle, marque, ville..."
          className="w-full min-h-[46px] bg-[#050505] border border-[rgba(212,175,55,0.25)] rounded-xl py-2.5 pl-10 pr-9 text-base sm:text-xs text-white placeholder-[#B6B6B6]/55 focus:outline-none focus:border-[#D4AF37] transition-colors"
        />
        <Search className="w-4 h-4 text-[#D4AF37] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label="Effacer la recherche"
            className="w-7 h-7 rounded-full flex items-center justify-center text-[#B6B6B6] hover:text-white absolute right-1.5 top-1/2 -translate-y-1/2 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Header / Mobile Toggle Bar */}
      <div className="flex items-center justify-between gap-2 pt-0.5 lg:pb-3 lg:border-b lg:border-white/10">
        <button
          type="button"
          onClick={() => setIsMobileOpen((prev) => !prev)}
          className="min-h-[40px] text-xs sm:text-sm font-bold font-heading uppercase text-white flex items-center gap-2 cursor-pointer lg:cursor-default"
          aria-expanded={isMobileOpen}
        >
          <SlidersHorizontal className="w-4 h-4 text-[#D4AF37] shrink-0" />
          <span>Filtres &amp; Tri</span>
          {activeFilterCount > 0 && (
            <span className="px-2 py-0.5 text-[10px] font-bold bg-[#D4AF37] text-black rounded-full">
              {activeFilterCount}
            </span>
          )}
          <ChevronDown
            className={`w-4 h-4 text-[#B6B6B6] lg:hidden transition-transform duration-300 ${
              isMobileOpen ? 'rotate-180 text-[#D4AF37]' : ''
            }`}
          />
        </button>

        <div className="flex items-center gap-2">
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={resetFilters}
              className="min-h-[36px] px-2 text-xs text-[#B6B6B6] hover:text-[#D4AF37] flex items-center gap-1 cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Effacer</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            className="min-h-[36px] text-xs text-[#D4AF37] font-semibold lg:hidden px-3 py-1.5 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/25 hover:bg-[#D4AF37]/20 cursor-pointer transition-colors"
          >
            {isMobileOpen ? 'Fermer' : 'Affiner'}
          </button>
        </div>
      </div>

      {/* Collapsible Filter Controls on Mobile, Always Open on Desktop */}
      <div
        className={`${
          isMobileOpen ? 'block border-t border-white/10 pt-4' : 'hidden'
        } lg:block lg:border-0 lg:pt-0 space-y-5`}
      >
        {/* Brand Selector */}
        <div className="space-y-1.5">
          <label
            htmlFor="fleet-brand-select"
            className="text-[11px] uppercase tracking-wider text-[#B6B6B6] font-semibold block"
          >
            Marque Automobile
          </label>
          <select
            id="fleet-brand-select"
            value={brandId || ''}
            onChange={(e) => setBrandId(e.target.value || null)}
            className="w-full min-h-[46px] bg-[#050505] border border-[rgba(212,175,55,0.2)] rounded-xl py-2.5 px-3.5 text-base sm:text-xs text-white focus:outline-none focus:border-[#D4AF37]"
          >
            <option value="">Toutes les Marques</option>
            {brands.map((brand) => (
              <option key={brand.id} value={brand.id}>
                {brand.name}
              </option>
            ))}
          </select>
        </div>

        {/* Category Selector */}
        <div className="space-y-1.5">
          <label
            htmlFor="fleet-category-select"
            className="text-[11px] uppercase tracking-wider text-[#B6B6B6] font-semibold block"
          >
            Gamme de Véhicule
          </label>
          <select
            id="fleet-category-select"
            value={categoryId || ''}
            onChange={(e) => setCategoryId(e.target.value || null)}
            className="w-full min-h-[46px] bg-[#050505] border border-[rgba(212,175,55,0.2)] rounded-xl py-2.5 px-3.5 text-base sm:text-xs text-white focus:outline-none focus:border-[#D4AF37]"
          >
            <option value="">Toutes les Gammes</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {categoryLabelsFr[category.name] || category.name}
              </option>
            ))}
          </select>
        </div>

        {/* Max Daily Rate Slider */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs gap-2">
            <span className="uppercase tracking-wider text-[#B6B6B6] font-semibold text-[11px]">
              Budget Max / Jour
            </span>
            <span className="font-bold text-[#D4AF37]">
              {maxPrice >= MAX_FLEET_EUR ? 'Tous tarifs' : formatPrice(maxPrice)}
            </span>
          </div>
          <input
            type="range"
            min="35"
            max={MAX_FLEET_EUR}
            step="15"
            value={Math.min(maxPrice, MAX_FLEET_EUR)}
            onChange={(e) => setPriceRange(0, Number(e.target.value))}
            aria-label="Budget journalier maximum"
            className="w-full h-2 accent-[#D4AF37] cursor-pointer touch-pan-y"
          />
        </div>

        {/* Transmission */}
        <div className="space-y-1.5">
          <span className="text-[11px] uppercase tracking-wider text-[#B6B6B6] font-semibold block">
            Boîte de Vitesses
          </span>
          <div className="grid grid-cols-2 gap-2">
            {[
              { value: 'Automatic', label: 'Automatique' },
              { value: 'Manual', label: 'Manuelle' },
            ].map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() =>
                  setTransmission(transmission === item.value ? null : item.value)
                }
                className={`min-h-[42px] py-2 px-3 rounded-xl border text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  transmission === item.value
                    ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
                    : 'bg-[#050505] text-[#B6B6B6] border-white/10 hover:border-[#D4AF37]/40'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Sort By */}
        <div className="space-y-1.5">
          <label
            htmlFor="fleet-sort-select"
            className="text-[11px] uppercase tracking-wider text-[#B6B6B6] font-semibold block"
          >
            Trier Par
          </label>
          <select
            id="fleet-sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as FilterState['sortBy'])}
            className="w-full min-h-[46px] bg-[#050505] border border-[rgba(212,175,55,0.2)] rounded-xl py-2.5 px-3.5 text-base sm:text-xs text-white focus:outline-none focus:border-[#D4AF37]"
          >
            <option value="popular">Sélection Prestige</option>
            <option value="price-asc">Prix : Croissant</option>
            <option value="price-desc">Prix : Décroissant</option>
            <option value="newest">Modèles Récents</option>
          </select>
        </div>

        {/* Mobile Apply Button */}
        <div className="pt-1 lg:hidden">
          <button
            type="button"
            onClick={() => setIsMobileOpen(false)}
            className="w-full min-h-[46px] py-3 rounded-xl bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-wider hover:bg-[#E8C65A] transition-colors cursor-pointer flex items-center justify-center gap-2"
          >
            <Check className="w-4 h-4" />
            <span>Voir les Véhicules</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
