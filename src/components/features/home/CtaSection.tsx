import React from 'react';
import { LuxuryButton } from '@/components/ui/LuxuryButton';
import { ArrowRight, Sparkles, Shield } from 'lucide-react';

export const CtaSection: React.FC = () => {
  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-[#050505] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-2xl sm:rounded-3xl p-6 sm:p-12 lg:p-16 border border-[rgba(212,175,55,0.4)] bg-gradient-to-r from-[#111111] via-[#161616] to-[#111111] text-center space-y-5 sm:space-y-8 relative overflow-hidden shadow-[0_0_80px_rgba(212,175,55,0.18)]">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-[11px] sm:text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 shrink-0" /> Réservation Privée VIP
          </div>

          <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading uppercase text-white tracking-tight leading-tight max-w-4xl mx-auto">
            Prêt à Prendre la Route en Toute <span className="gold-gradient-text">Sérénité</span> ?
          </h2>

          <p className="text-xs sm:text-base text-[#B6B6B6] max-w-2xl mx-auto leading-relaxed">
            Choisissez votre voiture parmi nos 75 modèles et confirmez votre réservation en quelques instants avec remise aéroport ou livraison concierge 24/7.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-2 max-w-md sm:max-w-none mx-auto">
            <LuxuryButton
              href="/booking"
              variant="gold"
              size="lg"
              className="w-full sm:w-auto"
              icon={<ArrowRight className="w-5 h-5" />}
            >
              Réserver Maintenant
            </LuxuryButton>
            <LuxuryButton
              href="/fleet"
              variant="glass"
              size="lg"
              className="w-full sm:w-auto"
              icon={<Shield className="w-5 h-5" />}
            >
              Consulter le Catalogue
            </LuxuryButton>
          </div>
        </div>
      </div>
    </section>
  );
};
