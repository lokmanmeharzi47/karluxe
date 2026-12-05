// Page d'accueil (refonte « taste-skill » validée le 2026-12-05).
// Réglages : DESIGN_VARIANCE 6 · MOTION_INTENSITY 5 · VISUAL_DENSITY 4.
// Formes : boutons en pilule, images et blocs en 16px (rounded-2xl). Un seul accent : l'or (#D4AF37), en aplat.
import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Plane,
  Gauge,
  Headphones,
  Wallet,
  UserCheck,
  ConciergeBell,
  ShieldCheck,
  Clock,
  Truck,
  Plus,
} from 'lucide-react';
import { createStaticClient } from '@/lib/supabase/server';
import { CarImage } from '@/components/ui/CarImage';
import { Reveal } from '@/components/ui/Reveal';
import { Price } from '@/components/ui/Price';

export const revalidate = 60;

const WHATSAPP = 'https://wa.me/213778612190';

type Car = {
  id: string;
  slug: string;
  title: string;
  daily_rate: number;
  featured_image: string | null;
  transmission: string | null;
  seats: number | null;
  brands: { name: string } | null;
};
type Category = { id: string; name: string; image_url: string | null };
type Service = { id: string; title: string; description: string; icon: string | null };
type Faq = { id: string; question: string; answer: string };
type Brand = { id: string; name: string; logo_url: string | null };

const SERVICE_ICONS: Record<string, React.ElementType> = { Plane, UserCheck, ConciergeBell, ShieldCheck, Clock, Truck };

const CATEGORY_COPY: Record<string, { title: string; text: string }> = {
  'LUXURY CARS': { title: 'Prestige', text: 'SUV, coupés et berlines haut de gamme pour vos événements.' },
  'ECONOMY CARS': { title: 'Citadines & SUV', text: 'Récentes, économiques, en boîte automatique ou manuelle.' },
};

/** Le skill interdit le tiret long : on le remplace dans les textes venant de la base. */
const clean = (s: string | null | undefined) => (s ?? '').replace(/\s*[—–]\s*/g, ', ');

const transmissionFr = (t: string | null) =>
  t === 'Manual' ? 'Manuelle' : t === 'Dual-Clutch' ? 'Auto · double embrayage' : t ? 'Automatique' : null;

export default async function HomePage() {
  const supabase = createStaticClient();
  const [{ data: cars }, { data: allCars }, { data: categories }, { data: services }, { data: faqs }, { data: brands }] =
    await Promise.all([
      supabase
        .from('cars')
        .select('id, slug, title, daily_rate, featured_image, transmission, seats, brands(name)')
        .neq('is_available', false)
        .order('is_featured', { ascending: false })
        .order('daily_rate', { ascending: false })
        .limit(8),
      supabase.from('cars').select('category_id').neq('is_available', false),
      supabase.from('categories').select('id, name, image_url').order('name'),
      supabase.from('services').select('id, title, description, icon').order('created_at', { ascending: true }),
      supabase.from('faqs').select('id, question, answer').order('sort_order', { ascending: true }),
      supabase.from('brands').select('id, name, logo_url').not('logo_url', 'is', null).order('name'),
    ]);

  const featured = (cars as unknown as Car[]) ?? [];
  const total = allCars?.length ?? 0;
  // Photo du hero : une vraie voiture de la flotte (l'Urus si elle est là).
  const heroCar = featured.find((c) => /urus/i.test(c.title)) ?? featured[0];
  const countBy = (id: string) => (allCars ?? []).filter((c) => c.category_id === id).length;
  // Prestige d'abord : c'est la tuile large de la grille.
  const isLux = (c: Category) => (c.name === 'LUXURY CARS' ? 1 : 0);
  const cats = [...((categories as Category[]) ?? [])].sort((a, b) => isLux(b) - isLux(a));
  const serviceList = (services as Service[]) ?? [];
  const faqList = (faqs as Faq[]) ?? [];
  const logos = (brands as Brand[]) ?? [];

  return (
    <div className="bg-[#0a0a0a] text-[#ededed]">
      {/* ── Hero : texte + vraie photo d'une voiture de la flotte (empilé sur mobile, côte à côte sur desktop) ── */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-24 sm:pt-28 lg:pt-24 pb-12 lg:pb-20 lg:min-h-[100dvh] lg:flex lg:items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <p className="animate-fade-up text-[13px] font-medium text-[#D4AF37]">Location de voitures en Algérie</p>
            <h1
              className="animate-fade-up mt-3 text-[42px] sm:text-6xl lg:text-[68px] font-semibold tracking-[-0.035em] leading-[1.02] text-white"
              style={{ animationDelay: '80ms' }}
            >
              Pilotez l&apos;<span className="text-[#D4AF37]">extraordinaire</span>.
            </h1>
            <p
              className="animate-fade-up mt-4 sm:mt-5 text-base sm:text-lg leading-relaxed text-white/65 max-w-[40ch]"
              style={{ animationDelay: '160ms' }}
            >
              {total}{' '}véhicules récents, de la citadine automatique à la supercar. Livrés à l&apos;aéroport ou en
              ville, partout en Algérie.
            </p>
            <div className="animate-fade-up mt-7 flex gap-3" style={{ animationDelay: '240ms' }}>
              <Link
                href="/fleet"
                className="group flex-1 sm:flex-none inline-flex items-center justify-center gap-2 min-h-[52px] px-6 sm:px-7 rounded-full bg-[#D4AF37] text-[#0a0a0a] text-[15px] font-semibold whitespace-nowrap transition-[transform,background-color] duration-200 hover:bg-[#e2bf4a] active:scale-[0.98]"
              >
                Voir les voitures
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[52px] px-6 sm:px-7 rounded-full border border-white/20 text-[15px] font-medium text-white whitespace-nowrap transition-colors duration-200 hover:border-white/40 active:scale-[0.98]"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {heroCar?.featured_image && (
            <Link
              href={`/fleet/${heroCar.slug}`}
              className="animate-fade-up group lg:col-span-7 block"
              style={{ animationDelay: '200ms' }}
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#141414]">
                <CarImage
                  src={heroCar.featured_image}
                  alt={heroCar.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                />
              </div>
              <p className="mt-3 flex items-baseline justify-between gap-4 text-sm">
                <span className="text-white/80">{heroCar.title}</span>
                <span className="text-white/45">
                  <Price stored={heroCar.daily_rate} /> / jour
                </span>
              </p>
            </Link>
          )}
        </div>
      </section>

      {/* ── Garanties : simple bande, pas de cartes ── */}
      <section className="border-y border-white/[0.07]">
        <ul className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-7 py-9">
          {[
            { icon: Plane, title: 'Livraison aéroport', text: 'Ou à votre hôtel, à domicile' },
            { icon: Gauge, title: 'Kilométrage illimité', text: 'Dès 3 jours de location' },
            { icon: Headphones, title: 'Assistance 24h/24', text: '7 jours sur 7' },
            { icon: Wallet, title: 'Paiement à la livraison', text: 'Rien à payer en ligne' },
          ].map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex flex-col gap-2.5">
              <Icon className="w-5 h-5 text-[#D4AF37]" strokeWidth={1.75} />
              <div>
                <p className="text-[15px] font-medium text-white leading-snug">{title}</p>
                <p className="text-sm text-white/50 leading-snug mt-0.5">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Sélection : carrousel à balayer sur mobile, grille sur desktop ── */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="flex items-end justify-between gap-4 mb-7 sm:mb-10">
            <h2 className="text-[28px] sm:text-4xl font-semibold tracking-[-0.03em] leading-tight text-white">
              Les plus demandées
            </h2>
            <Link
              href="/fleet"
              className="shrink-0 inline-flex items-center gap-1 text-sm font-medium text-[#D4AF37] hover:text-[#e2bf4a] min-h-[44px]"
            >
              Toute la flotte
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>

        <div className="max-w-7xl mx-auto lg:px-8">
          <ul className="flex lg:grid lg:grid-cols-4 gap-3 sm:gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-px-5 px-5 lg:px-0 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {featured.filter((c) => c.id !== heroCar?.id).map((car) => (
              <li key={car.id} className="snap-start shrink-0 w-[78%] sm:w-[44%] lg:w-auto">
                <Link href={`/fleet/${car.slug}`} className="group block">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#141414]">
                    <CarImage
                      src={car.featured_image || ''}
                      alt={car.title}
                      fill
                      sizes="(max-width: 1024px) 78vw, 25vw"
                      className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="pt-4 px-0.5">
                    <p className="text-[13px] text-white/45">{car.brands?.name}</p>
                    <h3 className="mt-0.5 text-[17px] font-medium text-white leading-snug line-clamp-1">{car.title}</h3>
                    <p className="mt-1 text-sm text-white/50">
                      {[car.seats ? `${car.seats} places` : null, transmissionFr(car.transmission)]
                        .filter(Boolean)
                        .join(', ')}
                    </p>
                    <p className="mt-3 text-[15px] text-white">
                      <span className="font-semibold">
                        <Price stored={car.daily_rate} />
                      </span>
                      <span className="text-white/45"> / jour</span>
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Gammes : 2 tuiles photo asymétriques, légende sous l'image (les visuels contiennent déjà du texte) ── */}
      <section id="categories" className="pb-16 sm:pb-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <h2 className="text-[28px] sm:text-4xl font-semibold tracking-[-0.03em] leading-tight text-white mb-7 sm:mb-10">
              Choisissez votre gamme
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 sm:gap-6">
            {cats.map((cat, i) => {
              const copy = CATEGORY_COPY[cat.name] ?? { title: cat.name, text: '' };
              return (
                <Reveal key={cat.id} delay={i * 80} className={i === 0 ? 'lg:col-span-3' : 'lg:col-span-2'}>
                  <Link href={`/fleet?category=${cat.id}`} className="group block">
                    <div className="relative aspect-[16/10] lg:aspect-auto lg:h-[400px] rounded-2xl overflow-hidden bg-[#141414]">
                      {cat.image_url && (
                        <CarImage
                          src={cat.image_url}
                          alt={copy.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 60vw"
                          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                        />
                      )}
                    </div>
                    <div className="mt-4 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-white">{copy.title}</h3>
                        <p className="mt-1 text-[15px] text-white/55 max-w-[40ch]">{copy.text}</p>
                      </div>
                      <span className="shrink-0 inline-flex items-center gap-1.5 mt-1 text-sm font-medium text-[#D4AF37]">
                        {countBy(cat.id)} voitures
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Services : titre collant à gauche, liste sans cartes à droite ── */}
      {serviceList.length > 0 && (
        <section id="services" className="py-16 sm:py-24 bg-[#0f0f0f] scroll-mt-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <h2 className="text-[28px] sm:text-4xl font-semibold tracking-[-0.03em] leading-tight text-white">
                  Plus qu&apos;une location
                </h2>
                <p className="mt-4 text-base text-white/60 leading-relaxed max-w-[38ch]">
                  On vous livre la voiture, on reste joignable pendant toute la location, et on la récupère où vous voulez.
                </p>
              </div>
            </div>
            <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-9">
              {serviceList.map((s, i) => {
                const Icon = (s.icon && SERVICE_ICONS[s.icon]) || Plane;
                return (
                  <li key={s.id}>
                    <Reveal delay={(i % 2) * 80} className="flex gap-4">
                      <Icon className="w-5 h-5 mt-0.5 shrink-0 text-[#D4AF37]" strokeWidth={1.75} />
                      <div>
                        <h3 className="text-[16px] font-medium text-white">{clean(s.title)}</h3>
                        <p className="mt-1.5 text-[15px] text-white/55 leading-relaxed">{clean(s.description)}</p>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {/* ── Marques : un seul défilé de logos, logos uniquement ── */}
      {logos.length >= 6 && (
        <section aria-label="Marques disponibles" className="py-12 sm:py-16 border-b border-white/[0.07] overflow-hidden">
          <div className="relative [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
            <div className="flex w-max animate-brand-marquee">
              {[...logos, ...logos].map((b, i) => (
                <div key={`${b.id}-${i}`} className="relative h-9 w-28 mx-6 sm:mx-9 shrink-0" aria-hidden={i >= logos.length}>
                  <CarImage
                    src={b.logo_url || ''}
                    alt={i < logos.length ? b.name : ''}
                    fill
                    sizes="112px"
                    className="object-contain brightness-0 invert opacity-55"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── FAQ : colonne étroite, accordéon natif ── */}
      {faqList.length > 0 && (
        <section className="py-16 sm:py-24">
          <div className="max-w-3xl mx-auto px-5 sm:px-8">
            <Reveal>
              <h2 className="text-[28px] sm:text-4xl font-semibold tracking-[-0.03em] leading-tight text-white">
                Questions fréquentes
              </h2>
            </Reveal>
            <div className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {faqList.map((f) => (
                <details key={f.id} className="group">
                  <summary className="flex items-center justify-between gap-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    <span className="text-[16px] sm:text-[17px] font-medium text-white leading-snug">{clean(f.question)}</span>
                    <Plus className="w-5 h-5 shrink-0 text-[#D4AF37] transition-transform duration-200 group-open:rotate-45" />
                  </summary>
                  <p className="pb-6 -mt-1 text-[15px] text-white/60 leading-relaxed max-w-[65ch]">{clean(f.answer)}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Dernier appel : bande typographique, sans carte ni lueur ── */}
      <section className="pb-20 sm:pb-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="rounded-2xl bg-[#D4AF37] px-6 py-12 sm:px-12 sm:py-16 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div>
              <h2 className="text-[32px] sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.05] text-[#0a0a0a] max-w-[16ch]">
                Donnez-nous vos dates.
              </h2>
              <p className="mt-3 text-base sm:text-lg text-[#0a0a0a]/70 max-w-[40ch]">
                On vous confirme la voiture et le lieu de remise sur WhatsApp.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/fleet"
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-full bg-[#0a0a0a] text-white text-[15px] font-semibold transition-transform duration-200 active:scale-[0.98]"
              >
                Voir les voitures
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-full border border-[#0a0a0a]/25 text-[15px] font-medium text-[#0a0a0a] transition-colors duration-200 hover:border-[#0a0a0a]/50 active:scale-[0.98]"
              >
                WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
