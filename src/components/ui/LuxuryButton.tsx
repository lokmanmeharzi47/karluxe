import React from 'react';
import Link from 'next/link';

interface LuxuryButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  children: React.ReactNode;
  variant?: 'gold' | 'outline' | 'glass' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  className?: string;
  href?: string;
}

export const LuxuryButton: React.FC<LuxuryButtonProps> = ({
  children,
  variant = 'gold',
  size = 'md',
  icon,
  iconPosition = 'right',
  className = '',
  href,
  onClick,
  ...props
}) => {
  const baseStyles =
    'relative inline-flex items-center justify-center text-center whitespace-nowrap transition-[transform,background-color,border-color,color] duration-200 rounded-full cursor-pointer select-none active:scale-[0.98] motion-reduce:transform-none motion-reduce:transition-none';

  const sizeStyles = {
    sm: 'min-h-[42px] px-5 py-2 text-sm font-semibold gap-2',
    md: 'min-h-[48px] px-6 sm:px-7 py-3 text-[15px] font-semibold gap-2',
    lg: 'min-h-[52px] px-7 py-3.5 text-[15px] sm:text-base font-semibold gap-2',
  };

  const variantStyles = {
    gold: 'bg-[#D4AF37] text-[#0a0a0a] hover:bg-[#e2bf4a]',
    outline: 'border border-white/20 text-white hover:border-white/40',
    glass: 'border border-white/20 text-white hover:border-white/40',
    ghost: 'text-white/60 hover:text-white',
  };

  const combinedClasses = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClasses} onClick={onClick as any}>
        {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
        <span>{children}</span>
        {icon && iconPosition === 'right' && <span className="shrink-0">{icon}</span>}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} onClick={onClick} {...props}>
      {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="shrink-0">{icon}</span>}
    </button>
  );
};
