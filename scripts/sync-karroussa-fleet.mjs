#!/usr/bin/env node
/**
 * Idempotent synchronization script for the 51 additional KarLuxe fleet vehicles.
 *
 * 1. Uploads optimized WebP images from `public/fleet/<slug>.webp` to Supabase Storage
 *    bucket `vehicle-images` under `fleet/<slug>.webp`.
 * 2. Upserts the 7 missing automotive brands into `public.brands` (by `slug`).
 * 3. Upserts the 51 missing vehicles into `public.cars` (by `slug`, avoiding duplicates).
 * 4. Upserts the source-verified `public.vehicle_features` entries.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://sspqegfafhdzcxaggbei.supabase.co';
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!SUPABASE_SERVICE_KEY) {
  console.error('SUPABASE_SERVICE_ROLE_KEY manquant (ex: node --env-file=.env.local scripts/sync-karroussa-fleet.mjs)');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const manifest = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'src/data/karroussaFleetManifest.json'), 'utf8')
);

async function main() {
  console.log(`Starting fleet sync against ${SUPABASE_URL}...`);

  // 1. Upload 51 WebP images to Supabase Storage bucket `vehicle-images`
  const fleetDir = path.join(rootDir, 'public/fleet');
  const concurrency = 6;
  let uploadedCount = 0;

  for (let i = 0; i < manifest.cars.length; i += concurrency) {
    const batch = manifest.cars.slice(i, i + concurrency);
    await Promise.all(
      batch.map(async (car) => {
        const localFile = path.join(fleetDir, `${car.slug}.webp`);
        if (!fs.existsSync(localFile)) {
          throw new Error(`Missing local WebP image: ${localFile}`);
        }
        const buffer = fs.readFileSync(localFile);
        const storagePath = `fleet/${car.slug}.webp`;
        const { error } = await supabase.storage
          .from('vehicle-images')
          .upload(storagePath, buffer, {
            contentType: 'image/webp',
            cacheControl: '31536000',
            upsert: true,
          });
        if (error) {
          throw new Error(`Storage upload failed for ${storagePath}: ${error.message}`);
        }
        uploadedCount++;
      })
    );
  }
  console.log(`Uploaded ${uploadedCount}/${manifest.cars.length} WebP images to Supabase Storage.`);

  // 2. Ensure brands exist (match by slug so existing IDs are respected)
  const { data: existingBrands, error: brandFetchErr } = await supabase
    .from('brands')
    .select('id, slug, name');
  if (brandFetchErr) throw brandFetchErr;

  const brandIdByOldId = new Map();
  const existingBySlug = new Map((existingBrands || []).map((b) => [b.slug.toLowerCase(), b.id]));

  for (const b of manifest.brands) {
    const foundId = existingBySlug.get(b.slug.toLowerCase());
    if (foundId) {
      brandIdByOldId.set(b.id, foundId);
    } else {
      const { data: inserted, error: insErr } = await supabase
        .from('brands')
        .insert(b)
        .select('id')
        .single();
      if (insErr) throw new Error(`Brand insert failed (${b.name}): ${insErr.message}`);
      brandIdByOldId.set(b.id, inserted.id);
    }
  }
  console.log(`Verified ${manifest.brands.length} additional brands.`);

  // 3. Upsert 51 vehicles by slug (guaranteeing zero duplicates)
  const carsPayload = manifest.cars.map((car) => ({
    ...car,
    brand_id: brandIdByOldId.get(car.brand_id) || car.brand_id,
  }));

  const { data: upsertedCars, error: carsErr } = await supabase
    .from('cars')
    .upsert(carsPayload, { onConflict: 'slug' })
    .select('id, slug');
  if (carsErr) throw new Error(`Cars upsert failed: ${carsErr.message}`);
  console.log(`Upserted ${upsertedCars.length} vehicles in public.cars.`);

  // Map actual DB car IDs by slug for features
  const carIdByTemplateId = new Map();
  const slugToActualId = new Map((upsertedCars || []).map((c) => [c.slug, c.id]));
  for (const car of manifest.cars) {
    const actualId = slugToActualId.get(car.slug);
    if (actualId) carIdByTemplateId.set(car.id, actualId);
  }

  // 4. Upsert features
  const featuresPayload = manifest.features.map((f) => ({
    ...f,
    car_id: carIdByTemplateId.get(f.car_id) || f.car_id,
  }));

  const { error: featErr } = await supabase
    .from('vehicle_features')
    .upsert(featuresPayload, { onConflict: 'id' });
  if (featErr) throw new Error(`Features upsert failed: ${featErr.message}`);
  console.log(`Upserted ${featuresPayload.length} vehicle_features rows.`);

  // 5. Final count check
  const { count } = await supabase.from('cars').select('*', { count: 'exact', head: true });
  console.log(`Done! Total vehicles now in public.cars: ${count}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
