#!/usr/bin/env node
/**
 * Idempotent synchronization script for the 5 additional Luxury Location DZ offers,
 * the black RS Q3 replacement image, and the alternative Citroen C4 gallery image.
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
  console.error(
    'SUPABASE_SERVICE_ROLE_KEY manquant (ex: node --env-file=.env.local scripts/sync-luxury-fleet.mjs)'
  );
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const manifest = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'src/data/luxuryFleetAdditionsManifest.json'), 'utf8')
);

async function uploadFleetWebp(fileName) {
  const localFile = path.join(rootDir, 'public/fleet', fileName);
  if (!fs.existsSync(localFile)) {
    throw new Error(`Missing local WebP image: ${localFile}`);
  }
  const buffer = fs.readFileSync(localFile);
  const storagePath = `fleet/${fileName}`;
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
}

async function main() {
  console.log(`Starting Luxury additions sync against ${SUPABASE_URL}...`);

  // 1. Collect and upload all 7 WebP images
  const filesToUpload = Array.from(
    new Set([
      ...manifest.cars.map((c) => `${c.slug}.webp`),
      ...manifest.imageReplacements.map((r) => r.file),
      ...manifest.alternativeImages.map((a) => a.file),
    ])
  );

  await Promise.all(filesToUpload.map((file) => uploadFleetWebp(file)));
  console.log(`Uploaded ${filesToUpload.length} WebP images to Supabase Storage.`);

  // 2. Verify brands exist by id (fallback lookup by name/slug if needed)
  const { data: brands, error: brandErr } = await supabase.from('brands').select('id, slug');
  if (brandErr) throw brandErr;
  const brandIds = new Set((brands || []).map((b) => b.id));
  for (const car of manifest.cars) {
    if (!brandIds.has(car.brand_id)) {
      throw new Error(`Brand ID ${car.brand_id} not found for ${car.slug}`);
    }
  }

  // 3. Upsert the 5 new vehicles by slug
  const { data: upsertedCars, error: carsErr } = await supabase
    .from('cars')
    .upsert(manifest.cars, { onConflict: 'slug' })
    .select('id, slug');
  if (carsErr) throw new Error(`Cars upsert failed: ${carsErr.message}`);
  console.log(`Upserted ${upsertedCars.length} vehicles in public.cars.`);

  // Map actual DB car IDs by slug for features
  const carIdByManifestId = new Map();
  const slugToActualId = new Map((upsertedCars || []).map((c) => [c.slug, c.id]));
  for (const car of manifest.cars) {
    const actualId = slugToActualId.get(car.slug);
    if (actualId) carIdByManifestId.set(car.id, actualId);
  }

  // 4. Upsert features
  const featuresPayload = manifest.features.map((f) => ({
    ...f,
    car_id: carIdByManifestId.get(f.car_id) || f.car_id,
  }));

  const { error: featErr } = await supabase
    .from('vehicle_features')
    .upsert(featuresPayload, { onConflict: 'id' });
  if (featErr) throw new Error(`Features upsert failed: ${featErr.message}`);
  console.log(`Upserted ${featuresPayload.length} vehicle_features rows.`);

  // 5. Replace featured_image on existing RS Q3 (80 000 DA) without altering daily_rate or other fields
  for (const rep of manifest.imageReplacements) {
    const { error: repErr } = await supabase
      .from('cars')
      .update({
        featured_image: rep.featured_image,
        updated_at: new Date().toISOString(),
      })
      .eq('slug', rep.slug);
    if (repErr) throw new Error(`Image replacement failed for ${rep.slug}: ${repErr.message}`);
    console.log(`Updated featured_image for ${rep.slug}.`);
  }

  // 6. Attach alternative image to existing Citroen C4 (without creating duplicate or altering price)
  for (const alt of manifest.alternativeImages) {
    const { data: targetCar, error: findErr } = await supabase
      .from('cars')
      .select('id')
      .eq('slug', alt.car_slug)
      .single();
    if (findErr || !targetCar) {
      throw new Error(`Target car ${alt.car_slug} not found for alternative image`);
    }
    const { error: altErr } = await supabase
      .from('vehicle_images')
      .upsert(
        {
          id: alt.id,
          car_id: targetCar.id,
          url: alt.url,
          display_order: alt.display_order,
          is_primary: alt.is_primary,
        },
        { onConflict: 'id' }
      );
    if (altErr) throw new Error(`Alternative image upsert failed for ${alt.car_slug}: ${altErr.message}`);
    console.log(`Attached alternative image for ${alt.car_slug} in vehicle_images.`);
  }

  // 7. Final count check
  const { count } = await supabase.from('cars').select('*', { count: 'exact', head: true });
  console.log(`Done! Total vehicles now in public.cars: ${count}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
