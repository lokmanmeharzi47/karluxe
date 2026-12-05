'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, Shield, Phone } from 'lucide-react';
import { LuxuryButton } from '../ui/LuxuryButton';
import { CurrencySwitcher } from './CurrencySwitcher';

const navLinks = [
  { name: 'Accueil', href: '/' },
  { name: 'Voitures', href: '/fleet' },
  { name: 'Catégories', href: '/#categories' },
  { name: 'Contact', href: '/contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const showSolidBar = scrolled || !isHome || mobileMenuOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          showSolidBar
            ? 'bg-[#050505]/92 backdrop-blur-xl border-b border-[rgba(212,175,55,0.22)] shadow-[0_8px_28px_rgba(0,0,0,0.75)]'
            : 'bg-gradient-to-b from-black/75 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-2">
            {/* Logo */}
            <Link href="/" className="flex items-center shrink-0 group py-1">
              <Image
                src="/images/logoheader.webp"
                alt="KarLuxe Logo"
                width={400}
                height={281}
                priority
                className="w-13 sm:w-16 h-auto object-contain group-hover:scale-105 transition-transform drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]"
              />
            </Link>

            {/* Desktop Nav Links (lg and up so 768px tablet never collides with mobile actions) */}
            <nav className="hidden lg:flex items-center gap-7 glass-panel px-7 py-2.5 rounded-full border border-[rgba(212,175,55,0.2)]">
              {navLinks.map((link) => {
                const isActive =
                  link.href === '/'
                    ? pathname === '/'
                    : link.href.startsWith('/#')
                    ? false
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`text-xs font-semibold tracking-widest uppercase transition-colors relative py-1 ${
                      isActive ? 'text-[#D4AF37]' : 'text-white/80 hover:text-[#D4AF37]'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D4AF37] rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Right Action Controls */}
            <div className="hidden lg:flex items-center gap-3.5">
              <CurrencySwitcher />
              <LuxuryButton
                href="/fleet"
                variant="gold"
                size="sm"
                icon={<Shield className="w-4 h-4" />}
              >
                Réserver
              </LuxuryButton>
            </div>

            {/* Mobile & Tablet Action Controls */}
            <div className="flex lg:hidden items-center gap-1.5 sm:gap-2.5">
              <CurrencySwitcher />

              <Link
                href="/fleet"
                className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 sm:px-4 py-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E8C65A] to-[#D4AF37] text-black text-[11px] sm:text-xs font-bold uppercase tracking-wider shadow-[0_0_15px_rgba(212,175,55,0.25)] active:scale-95 transition-transform"
              >
                <Shield className="w-3.5 h-3.5 shrink-0 hidden min-[380px]:inline" />
                <span>Réserver</span>
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
                aria-expanded={mobileMenuOpen}
                className="w-11 h-11 rounded-xl glass-panel border border-[rgba(212,175,55,0.25)] flex items-center justify-center text-white hover:text-[#D4AF37] cursor-pointer shrink-0 active:scale-95 transition-all"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          className={`lg:hidden grid transition-all duration-300 ease-out motion-reduce:transition-none ${
            mobileMenuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
          }`}
        >
          <div className="overflow-hidden">
            <nav
              aria-label="Navigation mobile"
              className="border-t border-b border-[rgba(212,175,55,0.25)] px-5 py-5 bg-[#070707]/98 backdrop-blur-2xl max-h-[calc(100dvh-4rem)] overflow-y-auto"
            >
              <div className="flex flex-col divide-y divide-white/10">
                {navLinks.map((link) => {
                  const isActive =
                    link.href === '/'
                      ? pathname === '/'
                      : link.href.startsWith('/#')
                      ? false
                      : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`min-h-[52px] flex items-center justify-between text-sm font-semibold tracking-wider uppercase transition-colors ${
                        isActive ? 'text-[#D4AF37]' : 'text-white/90 hover:text-[#D4AF37]'
                      }`}
                    >
                      <span>{link.name}</span>
                      {isActive && <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />}
                    </Link>
                  );
                })}
              </div>

              <div className="pt-5 space-y-3">
                <LuxuryButton
                  href="/fleet"
                  onClick={() => setMobileMenuOpen(false)}
                  variant="gold"
                  size="md"
                  className="w-full"
                  icon={<Shield className="w-4 h-4" />}
                >
                  Voir les 75 Véhicules
                </LuxuryButton>

                <a
                  href="tel:+213778612190"
                  className="min-h-[46px] w-full rounded-full border border-white/15 bg-white/5 flex items-center justify-center gap-2 text-xs font-semibold text-white/90 hover:border-[#D4AF37]/50 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Conciergerie 24/7 : 0778 61 21 90</span>
                </a>
              </div>
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-xs lg:hidden"
        />
      )}
    </>
  );
};
