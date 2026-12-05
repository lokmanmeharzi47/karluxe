'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Currency = 'EUR' | 'DZD' | 'USD';

/**
 * Converts a stored EUR rate (1 EUR = 240 DZD, stored as NUMERIC(10,2)) back to an exact DZD integer,
 * snapping 2-decimal storage rounding (e.g. 35.42 * 240 = 8500.8 -> 8500, 833.33 * 240 = 199999.2 -> 200000).
 */
export function eurToExactDzd(amountInEur: number, dzdRate = 240): number {
  const raw = amountInEur * dzdRate;
  const snapped50 = Math.round(raw / 50) * 50;
  if (Math.abs(raw - snapped50) <= 2) {
    return snapped50;
  }
  return Math.round(raw);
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

interface CurrencyStore {
  currency: Currency;
  rates: Record<Currency, number>;
  setCurrency: (currency: Currency) => void;
  formatPrice: (amountInEur: number) => string;
  formatDzdPrice: (amountInDzd: number) => string;
  convertPrice: (amountInEur: number, targetCurrency?: Currency) => number;
}

export const useCurrencyStore = create<CurrencyStore>()(
  persist(
    (set, get) => ({
      currency: 'DZD',
      // Conversion rates relative to 1 EUR
      rates: {
        EUR: 1,
        DZD: 240, // 1 EUR = 240 DZD (DA)
        USD: 1.08, // 1 EUR = 1.08 USD ($)
      },

      setCurrency: (currency) => set({ currency }),

      convertPrice: (amountInEur, targetCurrency) => {
        const curr = targetCurrency || get().currency;
        const rate = get().rates[curr] || 1;
        if (curr === 'DZD') {
          return eurToExactDzd(amountInEur, rate);
        }
        return Math.round(amountInEur * rate);
      },

      formatPrice: (amountInEur) => {
        const curr = get().currency;
        const rate = get().rates[curr] || 1;

        switch (curr) {
          case 'DZD': {
            const dzd = eurToExactDzd(amountInEur, rate);
            return formatDzdInMillions(dzd);
          }
          case 'USD': {
            const usd = Math.round(amountInEur * rate);
            return `$${usd.toLocaleString('en-US')}`;
          }
          case 'EUR':
          default: {
            const eur = Math.round(amountInEur * rate);
            return `€${eur.toLocaleString('de-DE')}`;
          }
        }
      },

      formatDzdPrice: (amountInDzd) => {
        const curr = get().currency;
        if (curr === 'DZD') {
          return formatDzdInMillions(amountInDzd);
        }
        const amountInEur = amountInDzd / (get().rates['DZD'] || 240);
        const rate = get().rates[curr] || 1;
        const converted = Math.round(amountInEur * rate);

        if (curr === 'USD') {
          return `$${converted.toLocaleString('en-US')}`;
        }
        return `€${converted.toLocaleString('de-DE')}`;
      },
    }),
    {
      name: 'karluxe-currency-storage',
    }
  )
);
