import React from 'react';

interface GoldBadgeProps {
  children: React.ReactNode;
  icon?: React.ReactNode;
  tone?: 'gold' | 'muted';
  className?: string;
}

/** Sur-titre en texte coloré (sans pastille). */
export const GoldBadge: React.FC<GoldBadgeProps> = ({ children, icon, tone = 'gold', className = '' }) => {
  const color = tone === 'gold' ? 'text-[#D4AF37]' : 'text-white/60';
  return (
    <div className={`inline-flex items-center gap-2 ${color} text-xs font-semibold tracking-[0.2em] uppercase ${className}`}>
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </div>
  );
};
