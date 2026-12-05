import React from 'react';
import { Reveal } from './Reveal';
import { GoldBadge } from './GoldBadge';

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
  align = 'center',
  className = '',
}) => {
  const alignStyles = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  return (
    <div className={`flex flex-col mb-8 sm:mb-12 md:mb-16 ${alignStyles[align]} ${className}`}>
      {badge && (
        <Reveal className="mb-3 sm:mb-4">
          <GoldBadge>{badge}</GoldBadge>
        </Reveal>
      )}

      <Reveal delay={100}>
        <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight font-heading gold-gradient-text leading-[1.12]">
          {title}
        </h2>
      </Reveal>

      {subtitle && (
        <Reveal delay={200}>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-[#B6B6B6] max-w-2xl font-normal leading-relaxed">
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
};
