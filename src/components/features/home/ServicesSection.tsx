import React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { Plane, UserCheck, ConciergeBell, ShieldCheck, Clock, Truck } from 'lucide-react';
import { Service } from '@/types';

interface ServicesSectionProps {
  services: Service[];
}

const IconMap: Record<string, React.ElementType> = {
  Plane,
  UserCheck,
  ConciergeBell,
  ShieldCheck,
  Clock,
  Truck,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ services }) => {
  return (
    <section id="services" className="py-14 sm:py-20 lg:py-24 bg-[#050505] relative overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Services d'Exception"
          title="Expérience Concierge Sur-Mesure"
          subtitle="Une gamme complète de prestations haut de gamme adaptées à vos déplacements en Algérie."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {services.map((s, index) => {
            const Icon = s.icon && IconMap[s.icon] ? IconMap[s.icon] : Plane;
            return (
              <GlassCard
                key={s.id || index}
                className="p-5 sm:p-8 border border-[rgba(212,175,55,0.2)] bg-[#111111]/85 hover:border-[#D4AF37]/50 transition-all duration-300 flex sm:block items-start gap-4"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#E8C65A] flex items-center justify-center sm:mb-6 text-black shadow-[0_0_20px_rgba(212,175,55,0.3)] shrink-0">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-bold font-heading uppercase text-white mb-1.5 sm:mb-3 leading-snug">
                    {s.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#B6B6B6] leading-relaxed">
                    {s.description}
                  </p>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
