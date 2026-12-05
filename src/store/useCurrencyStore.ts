'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Currency = 'EUR' | 'DZD' | 'USD';

/**
 * Facteur de STOCKAGE des prix en base : les tarifs sont saisis en DA et enregistrés en
 * "EUR" = DA / 240 (NUMERIC(10,2)). Ne pas changer : ce n'est pas le taux de change.
 */
export const STORED_DZD_PER_EUR = 240;

/** Taux de change réels utilisés pour l'affichage en devise étrangère. */
export const DZD_PER_EUR = 280;
export const DZD_PER_USD = 255;

/**
 * Convertit un prix stocké (DA / 240) en DA exacts, en corrigeant l'arrondi à 2 décimales
 * (ex. 35.42 * 240 = 8500.8 -> 8500, 833.33 * 240 = 199999.2 -> 200000).
 */
export function eurToExactDzd(amountInEur: number, dzdRate = STORED_DZD_PER_EUR): number {
  const raw = amountInEur * dzdRate;
  const snapped50 = Math.round(raw / 50) * 50;
  if (Math.abs(raw - snapped50) <= 2) {
    return snapped50;
  }
  return Math.round(raw);
}

/** Montant en DA converti dans la devise demandée (arrondi à l'unité). */
export function dzdToCurrency(amountInDzd: number, currency: Currency): number {
  if (currency === 'EUR') return Math.round(amountInDzd / DZD_PER_EUR);
  if (currency === 'USD') return Math.round(amountInDzd / DZD_PER_USD);
  return Math.round(amountInDzd);
}

/**
 * Formats a DZD amount using standard Algerian pricing conventions:
 * - Below 10,000 DA (< 1 million centimes): displayed in DA, e.g. 7,500 DA => "7 500 DA"
 * - From 10,000 DA upwards (1 DA = 100 centimes => 10,000 DA = 1,000,000 centimes = 1 million):
 *   - 10,000 DA => "1 million"
 *   - 19,000 DA => "1,9 million"
 *   - 20,000 DA => "2 millions"
 */
export function formatDzdInMillions(amountInDzd: number): string {
  if (amountInDzd <= 0) return '0 DA';

  const millions = amountInDzd / 10000;

  if (millions < 1) {
    return `${Math.round(amountInDzd).toLocaleString('fr-DZ')} DA`;
  }

  const formatted = millions.toLocaleString('fr-FR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });

  const unit = millions >= 2 ? 'millions' : 'million';
  return `${formatted} ${unit}`;
}

/** Montant complet en DA, espaces insécables : 200000 -> « 200 000 DA ». */
export function formatDzdFull(amountInDzd: number): string {
  const n = dzdToCurrency(amountInDzd, 'DZD');
  return `${n.toLocaleString('fr-FR').replace(/\s/g, ' ')} DA`;
}

function formatIn(amountInDzd: number, currency: Currency): string {
  switch (currency) {
    case 'USD':
      return `$${dzdToCurrency(amountInDzd, 'USD').toLocaleString('en-US')}`;
    case 'EUR':
      return `€${dzdToCurrency(amountInDzd, 'EUR').toLocaleString('de-DE')}`;
    case 'DZD':
    default:
      // Site client : montant complet en DA (ex. « 200 000 DA »), pas en millions de centimes.
      return formatDzdFull(amountInDzd);
  }
}

interface CurrencyStore {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  /** Formate un prix stocké en base (DA / 240) dans la devise choisie. */
  formatPrice: (amountInEur: number) => string;
  /** Formate un montant en DA dans la devise choisie. */
  formatDzdPrice: (amountInDzd: number) => string;
  /** Convertit un prix stocké en base (DA / 240) dans la devise choisie. */
  convertPrice: (amountInEur: number, targetCurrency?: Currency) => number;
}

export const useCurrencyStore = create<CurrencyStore>()(
  persist(
    (set, get) => ({
      currency: 'DZD',

      setCurrency: (currency) => set({ currency }),

      convertPrice: (amountInEur, targetCurrency) =>
        dzdToCurrency(eurToExactDzd(amountInEur), targetCurrency || get().currency),

      formatPrice: (amountInEur) => formatIn(eurToExactDzd(amountInEur), get().currency),

      formatDzdPrice: (amountInDzd) => formatIn(amountInDzd, get().currency),
    }),
    {
      name: 'karluxe-currency-storage',
      // Seule la devise choisie est gardée dans le navigateur (avant : les taux aussi,
      // qui restaient figés chez les visiteurs après un changement).
      version: 2,
      partialize: (state) => ({ currency: state.currency }),
      migrate: (persisted) => ({ currency: (persisted as { currency?: Currency })?.currency ?? 'DZD' }) as CurrencyStore,
    }
  )
);
