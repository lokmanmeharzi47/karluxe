'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, ArrowRight } from 'lucide-react';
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
  // "Réserver" mène à la flotte : inutile quand on y est déjà, ou en pleine réservation.
  const showBookCta = !pathname.startsWith('/fleet') && !pathname.startsWith('/booking');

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
            ? 'bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/[0.07]'
            : 'bg-[#0a0a0a] border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-[72px] gap-2">
            {/* Logo */}
            <Link href="/" className="flex items-center shrink-0 group py-1">
              <Image
                src="/images/logoheader.webp"
                alt="KarLuxe Logo"
                width={400}
                height={281}
                priority
                className="w-12 sm:w-14 h-auto object-contain"
              />
            </Link>

            {/* Desktop Nav Links (lg and up so 768px tablet never collides with mobile actions) */}
            <nav className="hidden lg:flex items-center gap-8">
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
                    className={`text-[15px] font-medium transition-colors py-2 ${
                      isActive ? 'text-[#D4AF37]' : 'text-white/65 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Right Action Controls */}
            <div className="hidden lg:flex items-center gap-3.5">
              <CurrencySwitcher />
              {showBookCta && (
                <LuxuryButton href="/fleet" variant="gold" size="sm">
                  Réserver
                </LuxuryButton>
              )}
            </div>

            {/* Mobile & Tablet Action Controls */}
            <div className="flex lg:hidden items-center gap-1.5 sm:gap-2.5">
              <CurrencySwitcher />

              {showBookCta && (
                <Link
                  href="/fleet"
                  className="inline-flex items-center justify-center min-h-[40px] px-4 rounded-full bg-[#D4AF37] text-[#0a0a0a] text-sm font-semibold active:scale-[0.97] transition-transform"
                >
                  Réserver
                </Link>
              )}

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
                aria-expanded={mobileMenuOpen}
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white hover:border-white/30 cursor-pointer shrink-0 active:scale-[0.97] transition-[transform,border-color]"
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
              className="border-t border-white/[0.07] px-5 py-4 bg-[#0a0a0a] max-h-[calc(100dvh-4rem)] overflow-y-auto"
            >
              <div className="flex flex-col divide-y divide-white/[0.07]">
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
                      className={`min-h-[54px] flex items-center text-[17px] font-medium transition-colors ${
                        isActive ? 'text-[#D4AF37]' : 'text-white hover:text-white/70'
                      }`}
                    >
                      {link.name}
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
                  icon={<ArrowRight className="w-4 h-4" />}
                >
                  Voir les voitures
                </LuxuryButton>

                <a
                  href="tel:+213778612190"
                  className="min-h-[48px] w-full rounded-full border border-white/15 flex items-center justify-center gap-2 text-[15px] font-medium text-white hover:border-white/30 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#D4AF37]" />
                  <span>0778 61 21 90</span>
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
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      )}
    </>
  );
};
