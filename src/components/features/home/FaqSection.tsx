'use client';

import React, { useState } from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { Faq } from '@/types';

interface FaqSectionProps {
  faqs: Faq[];
}

export const FaqSection: React.FC<FaqSectionProps> = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-14 sm:py-20 lg:py-24 bg-[#050505] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Foire Aux Questions"
          title="Questions Fréquentes"
          subtitle="Toutes les réponses relatives à nos modalités de réservation et services de location."
        />

        <div className="space-y-3 sm:space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.id || index}
                className="glass-panel rounded-2xl border border-[rgba(212,175,55,0.2)] bg-[#111111]/85 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[54px] p-4 sm:p-6 text-left flex items-center justify-between gap-3 cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold font-heading uppercase text-white flex items-start sm:items-center gap-2.5 sm:gap-3 leading-snug">
                    <HelpCircle className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5 sm:mt-0" />
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#D4AF37] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 sm:px-6 sm:pb-6 text-xs sm:text-sm text-[#B6B6B6] leading-relaxed border-t border-white/5 pt-3.5 sm:pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
