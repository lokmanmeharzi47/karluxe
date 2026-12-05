'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { CarWithDetails } from '@/types';
import { LuxuryButton } from '@/components/ui/LuxuryButton';
import { Calendar, ArrowRight, Check } from 'lucide-react';
import { useCurrencyStore, eurToExactDzd, STORED_DZD_PER_EUR } from '@/store/useCurrencyStore';
import { SHOW_SECURITY_DEPOSIT } from '@/lib/siteFlags';

interface StickyBookingCardProps {
  car: CarWithDetails;
}

const formatDateToYMD = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getDaysBetween = (startStr: string, endStr: string): number => {
  if (!startStr || !endStr) return 1;
  const [y1, m1, d1] = startStr.split('-').map(Number);
  const [y2, m2, d2] = endStr.split('-').map(Number);
  const start = new Date(y1, m1 - 1, d1).getTime();
  const end = new Date(y2, m2 - 1, d2).getTime();
  const diff = Math.round((end - start) / (1000 * 3600 * 24));
  return Math.max(1, diff);
};

const formatFrenchDate = (dateStr: string): string => {
  if (!dateStr) return '';
  try {
    const [y, m, d] = dateStr.split('-').map(Number);
    if (!y || !m || !d) return dateStr;
    const date = new Date(y, m - 1, d);
    return new Intl.DateTimeFormat('fr-FR', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    }).format(date);
  } catch {
    return dateStr;
  }
};

const DATE_FORMAT_REGEX = /^\d{4}-\d{2}-\d{2}$/;

const sanitizeDateInput = (val: string, fallback: string): string => {
  if (typeof val === 'string' && DATE_FORMAT_REGEX.test(val.trim())) {
    return encodeURIComponent(val.trim());
  }
  return encodeURIComponent(fallback);
};

export const StickyBookingCard: React.FC<StickyBookingCardProps> = ({ car }) => {
  const today = new Date();
  const initialPickup = formatDateToYMD(today);
  const initialDropoff = formatDateToYMD(new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000));

  const [pickupDate, setPickupDate] = useState<string>(initialPickup);
  const [dropoffDate, setDropoffDate] = useState<string>(initialDropoff);
  const [isCardVisible, setIsCardVisible] = useState<boolean>(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const { formatPrice } = useCurrencyStore();

  useEffect(() => {
    const node = cardRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsCardVisible(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handlePickupChange = (newPickup: string) => {
    const sanitized = (newPickup || '').trim();
    if (!DATE_FORMAT_REGEX.test(sanitized)) return;
    setPickupDate(sanitized);
    if (dropoffDate <= sanitized) {
      const [y, m, d] = sanitized.split('-').map(Number);
      const nextDay = new Date(y, m - 1, d + 1);
      setDropoffDate(formatDateToYMD(nextDay));
    }
  };

  const handleDropoffChange = (newDropoff: string) => {
    const sanitized = (newDropoff || '').trim();
    if (!DATE_FORMAT_REGEX.test(sanitized)) return;
    if (sanitized <= pickupDate) {
      return;
    }
    setDropoffDate(sanitized);
  };

  const applyPresetDays = (numDays: number) => {
    const [y, m, d] = pickupDate.split('-').map(Number);
    const newEnd = new Date(y, m - 1, d + numDays);
    setDropoffDate(formatDateToYMD(newEnd));
  };

  const days = getDaysBetween(pickupDate, dropoffDate);
  // Total calculé en DA exacts puis ramené à l'unité stockée, pour éviter « 599 998 DA ».
  const totalAmount = (eurToExactDzd(car.daily_rate) * days) / STORED_DZD_PER_EUR;

  const safeCarId = encodeURIComponent(String(car.id || ''));
  const safePickup = sanitizeDateInput(pickupDate, initialPickup);
  const safeDropoff = sanitizeDateInput(dropoffDate, initialDropoff);
  const bookingHref = `/booking?carId=${safeCarId}&pickup=${safePickup}&dropoff=${safeDropoff}`;

  return (
    <>
      <div
        id="booking-card"
        ref={cardRef}
        className="rounded-2xl border border-white/[0.08] bg-[#111111] p-5 sm:p-6 space-y-6 lg:sticky lg:top-24 scroll-mt-20"
      >
        {/* Price Header */}
        <div className="flex items-end justify-between gap-2">
          <p className="flex items-baseline gap-1.5 flex-wrap">
            <span className="text-[28px] font-semibold tracking-[-0.02em] text-white" suppressHydrationWarning>
              {formatPrice(car.daily_rate)}
            </span>
            <span className="text-sm text-white/50">/ jour</span>
          </p>
          <span className="text-sm text-white/50 shrink-0">
            {days} {days === 1 ? 'jour' : 'jours'}
          </span>
        </div>

        {/* Date Pickers Section */}
        <div className="space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="sticky-pickup-date"
                className="text-sm font-medium text-white/70 flex items-center gap-1.5"
              >
                <Calendar className="w-4 h-4 text-[#D4AF37]" /> Début
              </label>
              <span className="text-sm text-white/50 capitalize">
                {formatFrenchDate(pickupDate)}
              </span>
            </div>
            <input
              id="sticky-pickup-date"
              type="date"
              min={initialPickup}
              value={pickupDate}
              onChange={(e) => handlePickupChange(e.target.value)}
              className="w-full min-h-[48px] bg-[#0a0a0a] border border-[#D4AF37]/50 hover:border-[#D4AF37]/80 focus:border-[#D4AF37] rounded-xl py-3 px-4 text-base sm:text-sm font-medium text-white focus:outline-none transition-colors cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="sticky-dropoff-date"
                className="text-sm font-medium text-white/70 flex items-center gap-1.5"
              >
                <Calendar className="w-4 h-4 text-[#D4AF37]" /> Fin
              </label>
              <span className="text-sm text-white/50 capitalize">
                {formatFrenchDate(dropoffDate)}
              </span>
            </div>
            <input
              id="sticky-dropoff-date"
              type="date"
              min={pickupDate || initialPickup}
              value={dropoffDate}
              onChange={(e) => handleDropoffChange(e.target.value)}
              className="w-full min-h-[48px] bg-[#0a0a0a] border border-[#D4AF37]/50 hover:border-[#D4AF37]/80 focus:border-[#D4AF37] rounded-xl py-3 px-4 text-base sm:text-sm font-medium text-white focus:outline-none transition-colors cursor-pointer"
            />
          </div>

          {/* Quick Duration Buttons */}
          <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#0a0a0a] border border-white/10">
            {[3, 7, 14].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => applyPresetDays(preset)}
                className={`min-h-[40px] rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  days === preset ? 'bg-[#D4AF37] text-[#0a0a0a]' : 'text-white/60 hover:text-white'
                }`}
              >
                {preset} jours
              </button>
            ))}
          </div>
        </div>

        {/* Itemized Price Summary */}
        <div className="space-y-2.5 pt-5 border-t border-white/[0.07] text-[15px] text-white/60" suppressHydrationWarning>
          <div className="flex justify-between gap-2">
            <span>
              Location ({days} {days === 1 ? 'jour' : 'jours'})
            </span>
            <span className="text-white">{formatPrice(totalAmount)}</span>
          </div>
          {SHOW_SECURITY_DEPOSIT && (<div className="flex justify-between items-center gap-2">
            <span className="flex items-center gap-1">
              Caution
              <span className="text-sm text-white/40">(restituée)</span>
            </span>
            <span className="text-white">
              {car.security_deposit > 0
                ? formatPrice(car.security_deposit)
                : 'Confirmée avant départ'}
            </span>
          </div>
          )}
          <div className="flex justify-between pt-3 border-t border-white/[0.07] text-white">
            <span className="font-medium">Total estimé</span>
            <span className="text-lg font-semibold">{formatPrice(totalAmount)}</span>
          </div>
        </div>

        {/* Features Bullet list */}
        <ul className="space-y-2 text-sm text-white/60">
          <li className="flex items-center gap-2">
            <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" /> Kilométrage illimité dès 3 jours
          </li>
          <li className="flex items-center gap-2">
            <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" /> Remise à l&apos;aéroport, à l&apos;hôtel ou en agence
          </li>
          <li className="flex items-center gap-2">
            <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" /> Assistance 7 jours sur 7
          </li>
        </ul>

        {/* CTA Button */}
        <LuxuryButton
          href={bookingHref}
          variant="gold"
          size="lg"
          className="w-full"
          icon={<ArrowRight className="w-4 h-4" />}
        >
          Réserver cette voiture
        </LuxuryButton>
      </div>

      {/* Mobile Sticky Bottom Bar (inspired by Karroussa's .kr-book-bar, auto-hides when inline card is visible) */}
      <div
        className={`lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-white/[0.08] bg-[#0a0a0a]/95 backdrop-blur-md px-5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] transition-transform duration-300 ${
          isCardVisible ? 'translate-y-[120%] pointer-events-none' : 'translate-y-0'
        }`}
      >
        <div className="max-w-xl mx-auto flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-semibold text-white whitespace-nowrap" suppressHydrationWarning>
                {formatPrice(car.daily_rate)}
              </span>
              <span className="text-sm text-white/50">/ jour</span>
            </div>
            <span className="text-[13px] text-white/50 block truncate">Rien à payer en ligne</span>
          </div>

          <Link
            href={bookingHref}
            className="shrink-0 inline-flex items-center justify-center gap-1.5 min-h-[48px] px-6 rounded-full bg-[#D4AF37] text-[#0a0a0a] text-[15px] font-semibold active:scale-[0.97] transition-transform"
          >
            <span>Réserver</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
        </div>
      </div>
    </>
  );
};
