import React from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  badge?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  subtitle,
  badge,
  align = 'left',
  className = '',
}) => {
  const alignStyles = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  return (
    // Refonte : plus de sur-titre au-dessus de chaque section (`badge` gardé pour compatibilité, non affiché).
    <div data-badge={badge || undefined} className={`flex flex-col mb-7 sm:mb-10 ${alignStyles[align]} ${className}`}>
      <Reveal>
        <h2 className="text-[28px] sm:text-4xl font-semibold tracking-[-0.03em] text-white leading-tight">
          {title}
        </h2>
      </Reveal>

      {subtitle && (
        <Reveal delay={80}>
          <p className="mt-3 text-base text-white/60 max-w-[60ch] leading-relaxed">
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
};
