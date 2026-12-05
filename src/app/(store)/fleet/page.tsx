import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { createStaticClient } from '@/lib/supabase/server';
import { CarWithDetails, Brand, Category } from '@/types';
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
    <div className="bg-[#0a0a0a] min-h-screen text-white pt-22 sm:pt-28 pb-16 sm:pb-24 selection:bg-[#D4AF37] selection:text-black">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <h1 className="text-[30px] sm:text-5xl font-semibold tracking-[-0.035em] text-white leading-[1.05] mb-5 sm:mb-8">
          Notre flotte de véhicules
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-1 lg:sticky lg:top-24 z-20">
            <Suspense
              fallback={
                <div className="rounded-xl border border-white/10 bg-[#0d0d0d] h-[46px] lg:h-80 animate-pulse" />
              }
            >
              <FleetFilters brands={brandList} categories={categoryList} />
            </Suspense>
          </div>

          <div className="lg:col-span-3 min-w-0">
            <FleetGrid cars={carList} categories={categoryList} brands={brandList} />
          </div>
        </div>
      </div>
    </div>
  );
}
