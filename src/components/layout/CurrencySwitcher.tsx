'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useCurrencyStore, Currency } from '@/store/useCurrencyStore';
import { Globe, ChevronDown, Check } from 'lucide-react';

export const CurrencySwitcher: React.FC = () => {
  const { currency, setCurrency } = useCurrencyStore();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currencies: { code: Currency; label: string; symbol: string }[] = [
    { code: 'DZD', label: 'DZD (DA)', symbol: 'DA' },
    { code: 'EUR', label: 'EUR (€)', symbol: '€' },
    { code: 'USD', label: 'USD ($)', symbol: '$' },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const activeObj = currencies.find((c) => c.code === currency) || currencies[0];

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Choisir la devise"
        aria-expanded={open}
        className="flex items-center gap-1.5 min-h-[40px] px-3 rounded-full border border-white/15 text-sm font-semibold text-white hover:border-white/30 transition-colors cursor-pointer"
      >
        <Globe className="w-4 h-4 text-white/60 shrink-0" />
        <span>{activeObj.symbol}</span>
        <ChevronDown className="w-3.5 h-3.5 text-white/50 shrink-0" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-40 rounded-2xl border border-white/10 bg-[#141414] p-1.5 z-50">

          {currencies.map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => {
                setCurrency(item.code);
                setOpen(false);
              }}
              className={`w-full text-left min-h-[42px] px-3 rounded-xl text-sm font-medium flex items-center justify-between transition-colors cursor-pointer ${
                currency === item.code ? 'text-[#D4AF37] bg-white/[0.04]' : 'text-white/80 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              <span>{item.label}</span>
              {currency === item.code && <Check className="w-4 h-4" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
