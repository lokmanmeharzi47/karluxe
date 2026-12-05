import React, { cache } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ChevronRight } from 'lucide-react';
import { createStaticClient } from '@/lib/supabase/server';
import { CarWithDetails } from '@/types';
import { VehicleGallery } from '@/components/features/fleet/VehicleGallery';
import { VehicleSpecs } from '@/components/features/fleet/VehicleSpecs';
import { StickyBookingCard } from '@/components/features/fleet/StickyBookingCard';
import { VehicleReviews } from '@/components/features/fleet/VehicleReviews';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 60;

/**
 * Toutes les fiches sont générées au build (puis rafraîchies toutes les 60 s) :
 * le clic depuis la flotte affiche une page déjà prête au lieu d'attendre Supabase.
 * Une voiture ajoutée après le build est générée à la première visite.
 */
export async function generateStaticParams() {
  const supabase = createStaticClient();
  const { data } = await supabase.from('cars').select('slug').neq('is_available', false);
  return (data ?? []).filter((c) => c.slug).map((c) => ({ slug: c.slug as string }));
}

const getCar = cache(async (slug: string) => {
  const supabase = createStaticClient();
  const { data } = await supabase
    .from('cars')
    .select('*, brands(*), categories(*), vehicle_images(*), vehicle_features(*), reviews(*)')
    .eq('slug', slug)
    .single();
  return data;
});

const categoryLabelsFr: Record<string, string> = {
  'LUXURY CARS': 'Prestige & Luxe',
  'ECONOMY CARS': 'Confort & Quotidien',
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const car = await getCar(slug);

  if (!car) return {};

  const brandName = (car.brands as any)?.name;
  const title = brandName ? `Location ${car.title} · ${brandName}` : `Location ${car.title}`;
  const description =
    car.description ||
    `Louez ${car.title} en Algérie avec KarLuxe. Remise à l'aéroport ou livraison à Alger, Oran et partout en Algérie.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: car.featured_image
        ? [{ url: car.featured_image, width: 1200, height: 630, alt: car.title }]
        : undefined,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: car.featured_image ? [car.featured_image] : undefined,
    },
  };
}

export default async function VehicleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const carData = await getCar(slug);

  if (!carData) {
    notFound();
  }

  const car = carData as CarWithDetails;
  const rawCategoryName = car.categories?.name || 'Prestige';
  const displayCategory = categoryLabelsFr[rawCategoryName] || rawCategoryName;

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white pt-20 sm:pt-28 pb-16 lg:pb-24 selection:bg-[#D4AF37] selection:text-black">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Breadcrumbs */}
        <nav
          aria-label="Fil d'Ariane"
          className="flex flex-wrap items-center gap-1.5 text-sm text-white/45 mb-4 sm:mb-6"
        >
          <Link href="/" className="py-1 hover:text-white transition-colors">
            Accueil
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-white/30 shrink-0" />
          <Link href="/fleet" className="py-1 hover:text-white transition-colors">
            Voitures
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-white/30 shrink-0" />
          <span className="text-white/80 truncate max-w-[200px] sm:max-w-none">
            {car.title}
          </span>
        </nav>

        {/* Vehicle Header Info */}
        <div className="mb-5 sm:mb-8">
          <p className="text-sm text-white/50">
            {car.brands?.name || 'KarLuxe'}, {displayCategory}
          </p>
          <h1 className="mt-1 text-[30px] sm:text-5xl font-semibold tracking-[-0.035em] text-white leading-[1.05]">
            {car.title}
          </h1>
        </div>

        {/* Main Grid: Gallery/Specs vs Sticky Booking Card */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-2 space-y-10 min-w-0">
            <VehicleGallery
              images={
                car.vehicle_images?.map((img) => ({
                  ...img,
                  is_primary: img.is_primary ?? undefined,
                })) || []
              }
              featuredImage={car.featured_image}
              title={car.title}
            />
            {car.description && (
              <section>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-white mb-3">Présentation</h2>
                <p className="text-[15px] sm:text-base text-white/65 max-w-[65ch] leading-relaxed whitespace-pre-line">
                  {car.description.replace(/\s*[—–]\s*/g, ', ')}
                </p>
              </section>
            )}
            <VehicleSpecs car={car} />
            <VehicleReviews reviews={car.reviews || []} />
          </div>

          <div className="lg:col-span-1">
            <StickyBookingCard car={car} />
          </div>
        </div>
      </div>
    </div>
  );
}
