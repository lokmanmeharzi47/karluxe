import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  const socialLinks = [
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/karluxelocation',
      label: 'Suivez-nous sur Facebook',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/karluxe_location',
      label: 'Suivez-nous sur Instagram',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: 'TikTok',
      href: 'https://www.tiktok.com/@karluxelocation',
      label: 'Suivez-nous sur TikTok',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.97v7.9c0 1.34-.33 2.67-1 3.82-.94 1.63-2.45 2.87-4.25 3.39-1.07.31-2.2.37-3.3.17-2.12-.39-3.95-1.68-4.96-3.55-.98-1.81-1.09-4-.31-5.91.73-1.78 2.22-3.18 4.07-3.79.79-.26 1.62-.36 2.45-.33v4.06c-.66-.08-1.34.02-1.95.31-.77.37-1.34 1.05-1.57 1.88-.32 1.17-.03 2.47.77 3.37.75.84 1.87 1.25 2.99 1.1 1.19-.15 2.22-.98 2.6-2.11.16-.48.24-.98.24-1.49V.02z" />
        </svg>
      ),
    },
    {
      name: 'Email',
      href: 'mailto:contact@karluxlocation.com',
      label: 'Écrivez-nous par Email',
      icon: <Mail className="w-4 h-4" />,
    },
  ];

  return (
    <footer className="bg-[#0a0a0a] text-white pt-14 sm:pt-20 pb-10 border-t border-white/[0.07]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 sm:pb-16 border-b border-white/[0.07]">
          {/* Brand Info & Socials */}
          <div className="sm:col-span-2 space-y-5">
            <Link href="/" className="inline-flex items-center group">
              <Image
                src="/images/logo.webp"
                alt="KarLuxe Logo"
                width={600}
                height={475}
                loading="lazy"
                className="w-24 sm:w-28 h-auto object-contain"
              />
            </Link>

            <p className="text-[15px] text-white/55 leading-relaxed max-w-sm">
              La référence en Algérie pour la location de voitures récentes, SUV et berlines de prestige avec remise aéroport ou livraison VIP.
            </p>

            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="w-11 h-11 rounded-full border border-white/12 flex items-center justify-center text-white/60 hover:text-white hover:border-white/30 transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3.5">
            <h4 className="text-sm font-medium text-white">
              Navigation
            </h4>
            <ul className="space-y-0.5 text-[15px] text-white/55">
              <li>
                <Link href="/fleet" className="inline-block py-1.5 hover:text-white transition-colors">
                  Toute la flotte
                </Link>
              </li>
              <li>
                <Link href="/#services" className="inline-block py-1.5 hover:text-white transition-colors">
                  Services et chauffeur
                </Link>
              </li>
              <li>
                <Link href="/booking" className="inline-block py-1.5 hover:text-white transition-colors">
                  Réservation
                </Link>
              </li>
              <li>
                <Link href="/contact" className="inline-block py-1.5 hover:text-white transition-colors">
                  Nous contacter
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Direct */}
          <div className="space-y-3.5">
            <h4 className="text-sm font-medium text-white">
              Contact
            </h4>
            <ul className="space-y-4 text-[15px] text-white/55">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                <div>
                  <span className="block text-white font-medium">Téléphone et WhatsApp</span>
                  <a
                    href="https://wa.me/213778612190"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-0.5 hover:text-white transition-colors"
                  >
                    +213 (0) 778 61 21 90
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <span className="block text-white font-medium">Email</span>
                  <a
                    href="mailto:contact@karluxlocation.com"
                    className="inline-block py-0.5 hover:text-white transition-colors break-all"
                  >
                    contact@karluxlocation.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-white font-medium">Alger et grandes villes</span>
                  <span>Livraison aéroport et hôtels</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/40 text-center sm:text-left">
          <p>© 2026 KarLuxe Mobility. Tous droits réservés.</p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-5 gap-y-2">
            <Link href="/contact" className="hover:text-white transition-colors">
              Confidentialité
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Conditions générales
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Assurance et assistance
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
