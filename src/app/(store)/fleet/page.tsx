import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { createStaticClient } from '@/lib/supabase/server';
import { CarWithDetails, Brand, Category } from '@/types';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FleetFilters } from '@/components/features/fleet/FleetFilters';
import { FleetGrid } from '@/components/features/fleet/FleetGrid';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Notre Flotte de Voitures en Algérie',
  description:
    'Découvrez plus de 70 véhicules récents en location en Algérie : citadines automatiques, berlines, SUV familiaux et supercars de prestige. Livraison aéroport et ville à Alger, Oran, Constantine et Sétif.',
};

export default async function FleetPage() {
  const supabase = createStaticClient();

  const [{ data: cars }, { data: brands }, { data: categories }] = await Promise.all([
    supabase
      .from('cars')
      .select(
        'id, slug, title, description, daily_rate, featured_image, brand_id, category_id, transmission, seats, engine, location, year, is_featured, brands(name)'
      )
      .neq('is_available', false)
      .order('is_featured', { ascending: false })
      .order('daily_rate', { ascending: false }),
    supabase.from('brands').select('id, name').order('name'),
    supabase.from('categories').select('id, name').order('name'),
  ]);

  const carList = (cars as unknown as CarWithDetails[]) || [];
  const brandList = (brands as unknown as Brand[]) || [];
  const categoryList = (categories as unknown as Category[]) || [];

  return (
    <div className="bg-[#050505] min-h-screen text-white pt-22 sm:pt-28 lg:pt-32 pb-16 sm:pb-24 selection:bg-[#D4AF37] selection:text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Catalogue Complet"
          title="Notre Flotte de Véhicules"
          subtitle="Comparez nos citadines, berlines, SUV et voitures de prestige avec remise à l'aéroport ou en ville à Alger, Oran, Constantine, Sétif et partout en Algérie."
        />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 sm:gap-7 lg:gap-8 items-start">
          <div className="lg:col-span-1 lg:sticky lg:top-24 z-20">
            <Suspense
              fallback={
                <div className="glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-[rgba(212,175,55,0.2)] bg-[#111111]/90 h-28 animate-pulse" />
              }
            >
              <FleetFilters brands={brandList} categories={categoryList} />
            </Suspense>
          </div>

          <div className="lg:col-span-3 min-w-0">
            <FleetGrid cars={carList} categories={categoryList} />
          </div>
        </div>
      </div>
    </div>
  );
}
