'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { CarWithDetails } from '@/types';
import { LuxuryButton } from '@/components/ui/LuxuryButton';
import { Calendar, ArrowRight, Check, Clock } from 'lucide-react';
import { useCurrencyStore } from '@/store/useCurrencyStore';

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
  const totalAmount = car.daily_rate * days;

  const safeCarId = encodeURIComponent(String(car.id || ''));
  const safePickup = sanitizeDateInput(pickupDate, initialPickup);
  const safeDropoff = sanitizeDateInput(dropoffDate, initialDropoff);
  const bookingHref = `/booking?carId=${safeCarId}&pickup=${safePickup}&dropoff=${safeDropoff}`;

  return (
    <>
      <div
        id="booking-card"
        ref={cardRef}
        className="glass-panel rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-[rgba(212,175,55,0.3)] bg-[#111111]/95 space-y-5 sm:space-y-6 shadow-[0_0_50px_rgba(0,0,0,0.8)] lg:sticky lg:top-24 scroll-mt-20"
      >
        {/* Price Header */}
        <div className="pb-4 border-b border-white/10 flex items-end justify-between gap-2">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-[#B6B6B6] font-semibold block">
              Tarif Journalier
            </span>
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
                {formatPrice(car.daily_rate)}
              </span>
              <span className="text-xs text-[#B6B6B6]">/ jour</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-xs font-bold text-[#D4AF37] shrink-0">
            <Clock className="w-3.5 h-3.5" />
            <span>
              {days} {days === 1 ? 'Jour' : 'Jours'}
            </span>
          </div>
        </div>

        {/* Date Pickers Section */}
        <div className="space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="sticky-pickup-date"
                className="uppercase tracking-wider text-[#B6B6B6] font-semibold flex items-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" /> Date de Début
              </label>
              <span className="text-[11px] text-[#D4AF37] font-medium capitalize">
                {formatFrenchDate(pickupDate)}
              </span>
            </div>
            <input
              id="sticky-pickup-date"
              type="date"
              min={initialPickup}
              value={pickupDate}
              onChange={(e) => handlePickupChange(e.target.value)}
              className="w-full min-h-[48px] bg-[#050505] border border-[rgba(212,175,55,0.25)] hover:border-[rgba(212,175,55,0.45)] focus:border-[#D4AF37] rounded-xl py-3 px-4 text-base sm:text-xs font-bold text-white focus:outline-none transition-all cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="sticky-dropoff-date"
                className="uppercase tracking-wider text-[#B6B6B6] font-semibold flex items-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" /> Date de Fin
              </label>
              <span className="text-[11px] text-[#D4AF37] font-medium capitalize">
                {formatFrenchDate(dropoffDate)}
              </span>
            </div>
            <input
              id="sticky-dropoff-date"
              type="date"
              min={pickupDate || initialPickup}
              value={dropoffDate}
              onChange={(e) => handleDropoffChange(e.target.value)}
              className="w-full min-h-[48px] bg-[#050505] border border-[rgba(212,175,55,0.25)] hover:border-[rgba(212,175,55,0.45)] focus:border-[#D4AF37] rounded-xl py-3 px-4 text-base sm:text-xs font-bold text-white focus:outline-none transition-all cursor-pointer"
            />
          </div>

          {/* Quick Duration Buttons */}
          <div className="grid grid-cols-3 gap-2 pt-0.5">
            {[3, 7, 14].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => applyPresetDays(preset)}
                className={`min-h-[40px] py-2 px-2 rounded-xl text-xs font-semibold transition-all border cursor-pointer ${
                  days === preset
                    ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#D4AF37]'
                    : 'bg-white/5 border-white/10 text-[#B6B6B6] hover:text-white hover:border-white/20'
                }`}
              >
                {preset} Jours
              </button>
            ))}
          </div>
        </div>

        {/* Itemized Price Summary */}
        <div className="space-y-2.5 pt-4 border-t border-white/10 text-xs text-[#B6B6B6]">
          <div className="flex justify-between gap-2">
            <span>
              Location ({days} {days === 1 ? 'jour' : 'jours'})
            </span>
            <span className="text-white font-semibold">{formatPrice(totalAmount)}</span>
          </div>
          <div className="flex justify-between items-center gap-2">
            <span className="flex items-center gap-1">
              Caution
              <span className="text-[10px] text-[#B6B6B6]/70">(restituable)</span>
            </span>
            <span className="text-white font-semibold">
              {car.security_deposit > 0
                ? formatPrice(car.security_deposit)
                : 'Confirmée avant départ'}
            </span>
          </div>
          <div className="flex justify-between pt-2.5 border-t border-white/10 text-sm font-bold text-[#D4AF37]">
            <span>Total Estimé</span>
            <span className="text-base font-extrabold">{formatPrice(totalAmount)}</span>
          </div>
        </div>

        {/* Features Bullet list */}
        <ul className="space-y-2 text-xs text-[#B6B6B6]">
          <li className="flex items-center gap-2">
            <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" /> Kilométrage illimité dès 3 jours
          </li>
          <li className="flex items-center gap-2">
            <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" /> Remise Aéroport, Hôtel ou Agence
          </li>
          <li className="flex items-center gap-2">
            <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" /> Assistance &amp; Support 7j/7
          </li>
        </ul>

        {/* CTA Button */}
        <LuxuryButton
          href={bookingHref}
          variant="gold"
          size="lg"
          className="w-full uppercase font-bold tracking-wider"
          icon={<ArrowRight className="w-5 h-5" />}
        >
          Réserver ce Véhicule
        </LuxuryButton>
      </div>

      {/* Mobile Sticky Bottom Bar (inspired by Karroussa's .kr-book-bar, auto-hides when inline card is visible) */}
      <div
        className={`lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-[rgba(212,175,55,0.3)] bg-[#080808]/95 backdrop-blur-xl px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-10px_30px_rgba(0,0,0,0.85)] transition-transform duration-300 ${
          isCardVisible ? 'translate-y-[120%] pointer-events-none' : 'translate-y-0'
        }`}
      >
        <div className="max-w-xl mx-auto flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-extrabold font-heading text-white whitespace-nowrap">
                {formatPrice(car.daily_rate)}
              </span>
              <span className="text-xs text-[#B6B6B6]">/ jour</span>
            </div>
            <span className="text-[11px] text-[#D4AF37] block truncate">
              Sans paiement en ligne · Réponse rapide
            </span>
          </div>

          <Link
            href={bookingHref}
            className="shrink-0 inline-flex items-center justify-center gap-1.5 min-h-[46px] px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E8C65A] to-[#D4AF37] text-black text-xs font-extrabold uppercase tracking-wider shadow-[0_0_20px_rgba(212,175,55,0.35)] active:scale-95 transition-transform"
          >
            <span>Réserver</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
        </div>
      </div>
    </>
  );
};
