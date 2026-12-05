'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useSearchParams } from 'next/navigation';
import { useFilterStore, MAX_DAILY_RATE } from '@/store/useFilterStore';
import { useCurrencyStore } from '@/store/useCurrencyStore';
import { Brand, Category } from '@/types';
import { Search, RotateCcw, SlidersHorizontal, X } from 'lucide-react';

interface FleetFiltersProps {
  brands: Brand[];
  categories: Category[];
}

const fieldLabel = 'text-sm font-medium text-white/70 block';
const selectClass =
  'w-full min-h-[46px] bg-[#0a0a0a] border border-white/10 rounded-xl py-2.5 px-3.5 text-base lg:text-sm text-white focus:outline-none focus:border-[#D4AF37]';

/**
 * Recherche + filtres secondaires (marque, budget, boîte).
 * Mobile : une ligne « recherche | Filtres » ; les filtres s'ouvrent dans un panneau du bas.
 * Desktop : colonne latérale toujours ouverte.
 * La gamme et le tri sont dans la barre au-dessus de la grille (FleetGrid).
 */
export const FleetFilters: React.FC<FleetFiltersProps> = ({ brands, categories }) => {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const searchParams = useSearchParams();

  const {
    searchQuery,
    brandId,
    maxPrice,
    transmission,
    setSearchQuery,
    setBrandId,
    setCategoryId,
    setPriceRange,
    setTransmission,
  } = useFilterStore();

  // ?category=<id> et ?brand=<id> depuis les liens (ex. catégories de la page d'accueil)
  useEffect(() => {
    const catParam = searchParams.get('category');
    const brandParam = searchParams.get('brand');
    if (catParam && categories.some((c) => c.id === catParam)) setCategoryId(catParam);
    if (brandParam && brands.some((b) => b.id === brandParam)) setBrandId(brandParam);
  }, [searchParams, categories, brands, setCategoryId, setBrandId]);

  // Panneau mobile : bloque le défilement derrière, Échap pour fermer.
  useEffect(() => {
    if (!sheetOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSheetOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [sheetOpen]);

  const secondaryCount = useMemo(
    () => (brandId ? 1 : 0) + (transmission ? 1 : 0) + (maxPrice < MAX_DAILY_RATE ? 1 : 0),
    [brandId, transmission, maxPrice]
  );

  const clearSecondary = () => {
    setBrandId(null);
    setTransmission(null);
    setPriceRange(0, MAX_DAILY_RATE);
  };

  const searchInput = (id: string) => (
    <div className="relative flex-1 min-w-0">
      <label htmlFor={id} className="sr-only">
        Rechercher un véhicule, une marque ou une ville
      </label>
      <input
        id={id}
        type="search"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Modèle, marque, ville…"
        className="w-full min-h-[46px] bg-[#0d0d0d] border border-white/10 rounded-xl py-2.5 pl-10 pr-9 text-base lg:text-sm text-white placeholder-[#B6B6B6]/55 focus:outline-none focus:border-[#D4AF37] transition-colors"
      />
      <Search className="w-4 h-4 text-[#D4AF37] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
      {searchQuery && (
        <button
          type="button"
          onClick={() => setSearchQuery('')}
          aria-label="Effacer la recherche"
          className="w-8 h-8 rounded-full flex items-center justify-center text-[#B6B6B6] hover:text-white absolute right-1 top-1/2 -translate-y-1/2 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile / tablette : recherche + bouton Filtres sur une ligne */}
      <div className="flex items-center gap-2 lg:hidden">
        {searchInput('fleet-search-mobile')}
        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={sheetOpen}
          className={`relative shrink-0 min-h-[46px] px-3.5 rounded-xl border flex items-center gap-2 text-sm font-semibold cursor-pointer transition-colors active:scale-[0.97] ${
            secondaryCount > 0
              ? 'border-[#D4AF37]/60 text-[#D4AF37] bg-[#D4AF37]/[0.06]'
              : 'border-white/10 text-white bg-[#0d0d0d]'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span>Filtres</span>
          {secondaryCount > 0 && (
            <span className="min-w-5 h-5 px-1 rounded-full bg-[#D4AF37] text-black text-[11px] font-bold flex items-center justify-center">
              {secondaryCount}
            </span>
          )}
        </button>
      </div>

      {/* Desktop : colonne latérale */}
      <aside className="hidden lg:block rounded-2xl border border-white/10 bg-[#0d0d0d] p-5 space-y-5">
        {searchInput('fleet-search-side')}
        <FilterFields
          brands={brands}
          brandId={brandId}
          setBrandId={setBrandId}
          maxPrice={maxPrice}
          setPriceRange={setPriceRange}
          transmission={transmission}
          setTransmission={setTransmission}
          idPrefix="side"
        />
        {secondaryCount > 0 && (
          <button
            type="button"
            onClick={clearSecondary}
            className="min-h-[36px] text-xs text-[#B6B6B6] hover:text-[#D4AF37] flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Réinitialiser les filtres
          </button>
        )}
      </aside>

      {/* Mobile : panneau du bas, rendu dans <body> pour passer au-dessus de la barre et du bouton WhatsApp */}
      {mounted &&
        createPortal(
          <div
            className={`lg:hidden fixed inset-0 z-[100] transition-opacity duration-200 ${
              sheetOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            aria-hidden={!sheetOpen}
          >
            <button
              type="button"
              tabIndex={-1}
              aria-label="Fermer les filtres"
              onClick={() => setSheetOpen(false)}
              className="absolute inset-0 bg-black/70 cursor-default"
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Filtres"
              className={`absolute inset-x-0 bottom-0 max-h-[85dvh] overflow-y-auto overscroll-contain rounded-t-3xl border-t border-white/10 bg-[#0d0d0d] px-5 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                sheetOpen ? 'translate-y-0' : 'translate-y-full'
              }`}
            >
              <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/15" />
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-semibold text-white">Filtres</h2>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  aria-label="Fermer"
                  className="w-10 h-10 -mr-2 rounded-full flex items-center justify-center text-[#B6B6B6] hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <FilterFields
                brands={brands}
                brandId={brandId}
                setBrandId={setBrandId}
                maxPrice={maxPrice}
                setPriceRange={setPriceRange}
                transmission={transmission}
                setTransmission={setTransmission}
                idPrefix="sheet"
              />

              <div className="mt-7 flex items-center gap-3">
                <button
                  type="button"
                  onClick={clearSecondary}
                  disabled={secondaryCount === 0}
                  className="min-h-[48px] px-4 rounded-xl text-sm font-semibold text-[#B6B6B6] disabled:opacity-40 hover:text-white cursor-pointer"
                >
                  Effacer
                </button>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  className="flex-1 min-h-[50px] rounded-full bg-[#D4AF37] text-[#0a0a0a] text-[15px] font-semibold active:scale-[0.98] transition-transform cursor-pointer"
                >
                  Voir les véhicules
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

function FilterFields(props: {
  brands: Brand[];
  brandId: string | null;
  setBrandId: (id: string | null) => void;
  maxPrice: number;
  setPriceRange: (min: number, max: number) => void;
  transmission: string | null;
  setTransmission: (t: string | null) => void;
  idPrefix: string;
}) {
  const { brands, brandId, setBrandId, maxPrice, setPriceRange, transmission, setTransmission, idPrefix } = props;
  const { formatPrice } = useCurrencyStore();

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label htmlFor={`${idPrefix}-brand`} className={fieldLabel}>
          Marque
        </label>
        <select
          id={`${idPrefix}-brand`}
          value={brandId || ''}
          onChange={(e) => setBrandId(e.target.value || null)}
          className={selectClass}
        >
          <option value="">Toutes les marques</option>
          {brands.map((brand) => (
            <option key={brand.id} value={brand.id}>
              {brand.name}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2.5">
        <div className="flex justify-between items-baseline gap-2">
          <label htmlFor={`${idPrefix}-budget`} className={fieldLabel}>
            Budget max / jour
          </label>
          <span className="text-sm font-bold text-[#D4AF37] tabular-nums">
            {maxPrice >= MAX_DAILY_RATE ? 'Tous tarifs' : formatPrice(maxPrice)}
          </span>
        </div>
        <input
          id={`${idPrefix}-budget`}
          type="range"
          min="35"
          max={MAX_DAILY_RATE}
          step="15"
          value={Math.min(maxPrice, MAX_DAILY_RATE)}
          onChange={(e) => setPriceRange(0, Number(e.target.value))}
          className="w-full h-2 accent-[#D4AF37] cursor-pointer touch-pan-y"
        />
      </div>

      <div className="space-y-2">
        <span className={fieldLabel}>Boîte de vitesses</span>
        <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#0a0a0a] border border-white/10">
          {[
            { value: null, label: 'Toutes' },
            { value: 'Automatic', label: 'Auto' },
            { value: 'Manual', label: 'Manuelle' },
          ].map((item) => {
            const active = transmission === item.value;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => setTransmission(item.value)}
                aria-pressed={active}
                className={`min-h-[40px] rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  active ? 'bg-[#D4AF37] text-black' : 'text-[#B6B6B6] hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
