'use client';

import { useCurrencyStore } from '@/store/useCurrencyStore';

/** Prix stocké en base (DA / 240) affiché dans la devise choisie par le visiteur. */
export function Price({ stored }: { stored: number }) {
  // S'abonner à la devise fait re-rendre le prix quand elle change (ou quand le
  // localStorage est relu après l'hydratation).
  useCurrencyStore((s) => s.currency);
  const formatPrice = useCurrencyStore((s) => s.formatPrice);
  return <span suppressHydrationWarning>{formatPrice(stored)}</span>;
}
