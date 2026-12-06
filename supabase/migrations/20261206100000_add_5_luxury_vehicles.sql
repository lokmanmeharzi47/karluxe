-- Migration: Add 5 verified offers/variants from Luxury Location DZ, replace RS Q3 (80 000 DA) photo with black RS Q3,
-- and attach alternative photo to existing Citroen C4 (without changing existing prices).

-- 1. CARS (5 new offers)
INSERT INTO public.cars (
  id, title, slug, brand_id, category_id, year, daily_rate, weekly_rate,
  security_deposit, transmission, fuel_type, seats, acceleration, top_speed,
  horsepower, engine, location, description, is_featured, is_available,
  featured_image, agent_name
)
VALUES
  (
    'b4c7a9d2-1f3e-4b8a-9c6d-2e5f8a1b3c4d',
    'Audi A3 Kit RS3',
    'audi-a3-kit-rs3',
    (SELECT id FROM public.brands WHERE slug = 'audi' LIMIT 1),
    '98db7220-5bbb-4a2f-963d-5aee9aa1eb31',
    0,
    125,
    NULL,
    0,
    'Automatic',
    'Gasoline',
    5,
    'N/A',
    'N/A',
    0,
    'N/A',
    'Alger',
    E'Audi A3 équipée d''un kit esthétique RS3, en boîte automatique.\n\nIl s''agit d''une Audi A3 avec habillage extérieur sportif RS3 (et non d''une véritable Audi RS3). Elle associe la polyvalence et le format compact de l''A3 à une présentation plus affirmée, pour la ville, les séjours professionnels ou les trajets en couple.',
    false,
    true,
    'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/audi-a3-kit-rs3.webp',
    NULL
  ),
  (
    'd8e2f5a1-3c4b-4d9e-8f7a-6b1c2d3e4f5a',
    'Audi RS Q3 Grise',
    'audi-rs-q3-grise',
    (SELECT id FROM public.brands WHERE slug = 'audi' LIMIT 1),
    'e35f973c-08e4-44ab-b44c-ac7d863b62fa',
    0,
    416.67,
    NULL,
    0,
    'Automatic',
    'Gasoline',
    5,
    'N/A',
    'N/A',
    0,
    'N/A',
    'Alger',
    E'Audi RS Q3 en coloris gris, boîte automatique.\n\nSUV compact sportif de la gamme Prestige, proposé en offre distincte au tarif de 100 000 DA par jour. Confortable pour cinq passagers, avec remise à l''aéroport ou en ville.',
    false,
    true,
    'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/audi-rs-q3-grise.webp',
    NULL
  ),
  (
    'e9f3a6b2-4d5c-4e0f-9a8b-7c2d3e4f5a6b',
    'Renault Clio 5 Alpine',
    'renault-clio-5-alpine',
    (SELECT id FROM public.brands WHERE slug = 'renault' LIMIT 1),
    '98db7220-5bbb-4a2f-963d-5aee9aa1eb31',
    0,
    62.5,
    NULL,
    0,
    'Automatic',
    'Gasoline',
    5,
    'N/A',
    'N/A',
    0,
    'N/A',
    'Alger',
    E'Renault Clio 5 en finition Alpine, boîte automatique.\n\nCitadine polyvalente à la présentation sportive et soignée, maniable en ville et agréable sur les trajets entre wilayas.',
    false,
    true,
    'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/renault-clio-5-alpine.webp',
    NULL
  ),
  (
    'f0a4b7c3-5e6d-4f1a-8b9c-8d3e4f5a6b7c',
    'Porsche Macan GTS',
    'porsche-macan-gts',
    (SELECT id FROM public.brands WHERE slug = 'porsche' LIMIT 1),
    'e35f973c-08e4-44ab-b44c-ac7d863b62fa',
    0,
    250,
    NULL,
    0,
    'Automatic',
    'Gasoline',
    5,
    'N/A',
    'N/A',
    0,
    'N/A',
    'Alger',
    E'Porsche Macan en version GTS, boîte automatique.\n\nSUV sportif de prestige alliant dynamisme, confort et polyvalence pour les déplacements professionnels, les événements et les trajets sur route.',
    false,
    true,
    'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/porsche-macan-gts.webp',
    NULL
  ),
  (
    'a1b5c8d4-6f7e-4a2b-9c0d-9e4f5a6b7c8d',
    'Range Rover Sport SVR',
    'range-rover-sport-svr',
    (SELECT id FROM public.brands WHERE slug = 'range-rover' LIMIT 1),
    'e35f973c-08e4-44ab-b44c-ac7d863b62fa',
    0,
    291.67,
    NULL,
    0,
    'Automatic',
    'Gasoline',
    5,
    'N/A',
    'N/A',
    0,
    'N/A',
    'Alger',
    E'Range Rover Sport en version SVR, boîte automatique.\n\nGrand SUV de prestige au tempérament sportif, proposé en offre distincte du Range Rover Sport standard pour vos événements, déplacements d''affaires et trajets sur route.',
    false,
    true,
    'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/range-rover-sport-svr.webp',
    NULL
  )
ON CONFLICT (slug) DO NOTHING;

-- 2. VEHICLE FEATURES
INSERT INTO public.vehicle_features (id, car_id, feature_name, category)
VALUES
  ('10000001-0001-4000-8000-000000000001', (SELECT id FROM public.cars WHERE slug = 'audi-a3-kit-rs3' LIMIT 1), 'Climatisation', 'Comfort'),
  ('10000001-0001-4000-8000-000000000002', (SELECT id FROM public.cars WHERE slug = 'audi-a3-kit-rs3' LIMIT 1), 'Assurance de base', 'Service'),
  ('10000001-0001-4000-8000-000000000003', (SELECT id FROM public.cars WHERE slug = 'audi-a3-kit-rs3' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('10000001-0001-4000-8000-000000000004', (SELECT id FROM public.cars WHERE slug = 'audi-a3-kit-rs3' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('10000001-0001-4000-8000-000000000005', (SELECT id FROM public.cars WHERE slug = 'audi-a3-kit-rs3' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('10000002-0002-4000-8000-000000000001', (SELECT id FROM public.cars WHERE slug = 'audi-rs-q3-grise' LIMIT 1), 'Climatisation', 'Comfort'),
  ('10000002-0002-4000-8000-000000000002', (SELECT id FROM public.cars WHERE slug = 'audi-rs-q3-grise' LIMIT 1), 'Assurance de base', 'Service'),
  ('10000002-0002-4000-8000-000000000003', (SELECT id FROM public.cars WHERE slug = 'audi-rs-q3-grise' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('10000002-0002-4000-8000-000000000004', (SELECT id FROM public.cars WHERE slug = 'audi-rs-q3-grise' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('10000002-0002-4000-8000-000000000005', (SELECT id FROM public.cars WHERE slug = 'audi-rs-q3-grise' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('10000003-0003-4000-8000-000000000001', (SELECT id FROM public.cars WHERE slug = 'renault-clio-5-alpine' LIMIT 1), 'Climatisation', 'Comfort'),
  ('10000003-0003-4000-8000-000000000002', (SELECT id FROM public.cars WHERE slug = 'renault-clio-5-alpine' LIMIT 1), 'Assurance de base', 'Service'),
  ('10000003-0003-4000-8000-000000000003', (SELECT id FROM public.cars WHERE slug = 'renault-clio-5-alpine' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('10000003-0003-4000-8000-000000000004', (SELECT id FROM public.cars WHERE slug = 'renault-clio-5-alpine' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('10000003-0003-4000-8000-000000000005', (SELECT id FROM public.cars WHERE slug = 'renault-clio-5-alpine' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('10000004-0004-4000-8000-000000000001', (SELECT id FROM public.cars WHERE slug = 'porsche-macan-gts' LIMIT 1), 'Climatisation', 'Comfort'),
  ('10000004-0004-4000-8000-000000000002', (SELECT id FROM public.cars WHERE slug = 'porsche-macan-gts' LIMIT 1), 'Assurance de base', 'Service'),
  ('10000004-0004-4000-8000-000000000003', (SELECT id FROM public.cars WHERE slug = 'porsche-macan-gts' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('10000004-0004-4000-8000-000000000004', (SELECT id FROM public.cars WHERE slug = 'porsche-macan-gts' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('10000004-0004-4000-8000-000000000005', (SELECT id FROM public.cars WHERE slug = 'porsche-macan-gts' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('10000005-0005-4000-8000-000000000001', (SELECT id FROM public.cars WHERE slug = 'range-rover-sport-svr' LIMIT 1), 'Climatisation', 'Comfort'),
  ('10000005-0005-4000-8000-000000000002', (SELECT id FROM public.cars WHERE slug = 'range-rover-sport-svr' LIMIT 1), 'Assurance de base', 'Service'),
  ('10000005-0005-4000-8000-000000000003', (SELECT id FROM public.cars WHERE slug = 'range-rover-sport-svr' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('10000005-0005-4000-8000-000000000004', (SELECT id FROM public.cars WHERE slug = 'range-rover-sport-svr' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('10000005-0005-4000-8000-000000000005', (SELECT id FROM public.cars WHERE slug = 'range-rover-sport-svr' LIMIT 1), 'Support 7j/7 pendant la location', 'Service')
ON CONFLICT (id) DO NOTHING;

-- 3. REPLACE EXISTING RS Q3 (80 000 DA) PHOTO WITH BLACK RS Q3
UPDATE public.cars
SET
  featured_image = 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/audi-rs-q3.webp?v=2',
  updated_at = NOW()
WHERE slug = 'audi-rs-q3';

-- 4. KEEP CITROEN C4 (10 000 DA) PHOTO AS ALTERNATIVE GALLERY IMAGE ON EXISTING CITROEN C4 (12 000 DA)
INSERT INTO public.vehicle_images (id, car_id, url, display_order, is_primary)
VALUES (
  'c2d6e9f5-7a8b-4c3d-8e1f-0a5b6c7d8e9f',
  (SELECT id FROM public.cars WHERE slug = 'citroen-c4-7885' LIMIT 1),
  'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/citroen-c4-alt.webp',
  1,
  false
)
ON CONFLICT (id) DO NOTHING;
