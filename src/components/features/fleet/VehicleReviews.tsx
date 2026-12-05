'use client';

import React from 'react';
import { Review } from '@/types';
import { Star } from 'lucide-react';

interface VehicleReviewsProps {
  reviews: Review[];
}

/** Avis clients du véhicule. Masqué tant qu'il n'y a aucun avis (pas de note inventée). */
export const VehicleReviews: React.FC<VehicleReviewsProps> = ({ reviews }) => {
  if (reviews.length === 0) return null;
  const average = reviews.reduce((sum, r) => sum + (r.rating || 0), 0) / reviews.length;

  return (
    <section className="space-y-5">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-white">Avis clients</h2>
        <p className="inline-flex items-center gap-1.5 text-sm text-white/60">
          <Star className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
          <span className="font-semibold text-white">{average.toFixed(1).replace('.', ',')}</span>
          <span>({reviews.length} avis)</span>
        </p>
      </div>
      <ul className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
        {reviews.map((rev) => (
          <li key={rev.id} className="py-4 space-y-1.5">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[15px] font-medium text-white">{rev.author_name}</span>
              <span className="flex items-center gap-0.5" aria-label={`${rev.rating} sur 5`}>
                {[...Array(rev.rating)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </span>
            </div>
            <p className="text-[15px] text-white/60 leading-relaxed line-clamp-3">« {rev.comment} »</p>
          </li>
        ))}
      </ul>
    </section>
  );
};
