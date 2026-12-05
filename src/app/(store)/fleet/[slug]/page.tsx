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
import { GoldBadge } from '@/components/ui/GoldBadge';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 60;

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
  const title = brandName ? `Location ${car.title} — ${brandName}` : `Location ${car.title}`;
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
    <div className="bg-[#050505] min-h-screen text-white pt-20 sm:pt-28 lg:pt-32 pb-28 lg:pb-24 selection:bg-[#D4AF37] selection:text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav
          aria-label="Fil d'Ariane"
          className="flex flex-wrap items-center gap-1.5 text-xs text-[#B6B6B6] mb-4 sm:mb-6"
        >
          <Link href="/" className="py-1 hover:text-[#D4AF37] transition-colors">
            Accueil
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-white/30 shrink-0" />
          <Link href="/fleet" className="py-1 hover:text-[#D4AF37] transition-colors">
            Voitures
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-white/30 shrink-0" />
          <span className="text-white font-semibold truncate max-w-[200px] sm:max-w-none">
            {car.title}
          </span>
        </nav>

        {/* Vehicle Header Info */}
        <div className="mb-6 sm:mb-8 space-y-2.5 sm:space-y-3">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <GoldBadge>{car.brands?.name || 'KarLuxe'}</GoldBadge>
            <GoldBadge className="bg-white/5 border-white/10 text-white/80">
              {displayCategory}
            </GoldBadge>
          </div>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold font-heading uppercase text-white tracking-tight leading-tight">
            {car.title}
          </h1>
          <p className="text-sm sm:text-base text-[#B6B6B6] max-w-3xl leading-relaxed whitespace-pre-line">
            {car.description}
          </p>
        </div>

        {/* Main Grid: Gallery/Specs vs Sticky Booking Card */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
          <div className="lg:col-span-2 space-y-6 sm:space-y-8 min-w-0">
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
