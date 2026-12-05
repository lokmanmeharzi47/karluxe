import React from 'react';
import Image from 'next/image';
import { Shield, Sparkles, ChevronDown, ArrowRight, Plane, Gauge, Clock, Wallet } from 'lucide-react';
import { LuxuryButton } from '@/components/ui/LuxuryButton';
import { GoldBadge } from '@/components/ui/GoldBadge';

const trustBadges = [
  { icon: Plane, label: 'Livraison Aéroport & Hôtels' },
  { icon: Gauge, label: 'Kilométrage illimité dès 3j' },
  { icon: Clock, label: 'Conciergerie 24h/24 · 7j/7' },
  { icon: Wallet, label: 'Paiement à la livraison' },
];

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-[560px] sm:min-h-[86vh] lg:min-h-screen flex flex-col justify-center pt-22 sm:pt-28 pb-12 sm:pb-16 overflow-hidden bg-[#050505]">
      {/* Background Image Backdrop */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-bg.webp"
          alt="Flotte de prestige KarLuxe"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={70}
          className="object-cover object-center scale-105 filter brightness-75 contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/75 to-[#050505]/45" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.15)_0%,transparent_70%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
        {/* Luxury Badge */}
        <div className="inline-block mb-4 sm:mb-6 animate-fade-up">
          <GoldBadge icon={<Sparkles className="w-3.5 h-3.5 shrink-0" />}>
            Location Prestige &amp; Confort en Algérie
          </GoldBadge>
        </div>

        {/* Main Headline */}
        <h1
          className="text-[32px] sm:text-6xl md:text-7xl lg:text-8xl font-extrabold uppercase tracking-tight font-heading leading-[1.08] mb-4 sm:mb-6 animate-fade-up"
          style={{ animationDelay: '150ms' }}
        >
          Pilotez L&apos;<span className="gold-gradient-text">Extraordinaire</span>
        </h1>

        {/* Subtitle */}
        <p
          className="text-sm sm:text-lg md:text-xl text-[#B6B6B6] max-w-2xl mx-auto mb-7 sm:mb-10 font-normal leading-relaxed animate-fade-up"
          style={{ animationDelay: '250ms' }}
        >
          Plus de 70 véhicules récents — de la citadine automatique au SUV et à la supercar de prestige. Remise à l&apos;aéroport ou en ville à Alger, Oran, Constantine, Sétif et partout en Algérie.
        </p>

        {/* CTA Buttons — full-width touch buttons on phone, inline on sm+ */}
        <div
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto mb-8 sm:mb-12 animate-fade-up"
          style={{ animationDelay: '350ms' }}
        >
          <LuxuryButton
            href="/fleet"
            variant="gold"
            size="lg"
            className="w-full sm:w-auto"
            icon={<ArrowRight className="w-5 h-5" />}
          >
            Voir les 75 Voitures
          </LuxuryButton>
          <LuxuryButton
            href="/booking"
            variant="glass"
            size="lg"
            className="w-full sm:w-auto"
            icon={<Shield className="w-5 h-5" />}
          >
            Réservation Directe
          </LuxuryButton>
        </div>

        {/* 2x2 Mobile / 4-Col Desktop Reassurance Strip */}
        <ul
          className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 max-w-4xl mx-auto text-left animate-fade-up"
          style={{ animationDelay: '450ms' }}
        >
          {trustBadges.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="glass-panel rounded-2xl p-3 sm:px-4 sm:py-3.5 border border-[rgba(212,175,55,0.2)] bg-[#0b0b0b]/85 flex items-center gap-2.5 sm:gap-3"
            >
              <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
                <Icon className="w-4 h-4" />
              </span>
              <span className="text-xs sm:text-[13px] font-semibold text-white/90 leading-tight">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Scroll Down Indicator on larger viewports */}
      <div className="hidden sm:block absolute bottom-5 left-1/2 -translate-x-1/2 z-10 text-[#D4AF37]">
        <div className="animate-float-y">
          <ChevronDown className="w-6 h-6" />
        </div>
      </div>
    </section>
  );
};
