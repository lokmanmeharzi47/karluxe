-- Migration: Add 7 automotive brands, 51 missing vehicles (from Karroussa comparative inventory), and their source features
-- Images are stored in public/fleet/<slug>.webp and uploaded to Supabase Storage bucket 'vehicle-images' under fleet/<slug>.webp

-- 1. BRANDS
INSERT INTO public.brands (id, name, slug, country, description, logo_url)
VALUES
  ('0e310ec3-4a99-465f-8294-ececb844ece5', 'Livan', 'livan', 'Chine', 'SUV urbains modernes, compacts et accessibles.', NULL),
  ('0b9ba488-9dd9-401e-83e9-e42e822b2c40', 'Geely', 'geely', 'Chine', 'Technologie automobile moderne, confort et design dynamique.', NULL),
  ('d5ed3c9f-cc7c-4f22-a165-5e32a6215546', 'Jetta', 'jetta', 'Allemagne / Chine', 'Ingénierie fiable et SUV familiaux polyvalents.', NULL),
  ('37feab88-1f5c-449f-834d-e52cfa424d5a', 'Opel', 'opel', 'Allemagne', 'Précision allemande, design affirmé et confort routier.', NULL),
  ('19dd3470-e0a3-42a1-a6dc-a4cf1f7d5519', 'Jetour', 'jetour', 'Chine', 'SUV spacieux au style baroudeur et équipements modernes.', NULL),
  ('f615afb3-8ada-4656-a0b6-bb77a0d5e449', 'Dodge', 'dodge', 'États-Unis', 'Muscle cars américaines iconiques, puissance et caractère.', NULL),
  ('cc0e538d-fe56-46ce-a991-bd09bfb2dad8', 'Range Rover', 'range-rover', 'Royaume-Uni', 'Le summum du SUV de luxe britannique sur route et tout-terrain.', NULL)
ON CONFLICT (slug) DO NOTHING;

-- 2. CARS (51 vehicles)
INSERT INTO public.cars (
  id, title, slug, brand_id, category_id, year, daily_rate, weekly_rate,
  security_deposit, transmission, fuel_type, seats, acceleration, top_speed,
  horsepower, engine, location, description, is_featured, is_available,
  featured_image, agent_name
)
VALUES
  ('e76c0c64-7b4c-47a8-8dd9-a65bb2e4e133', 'Hyundai i20', 'hyundai-i20', (SELECT id FROM public.brands WHERE slug = 'hyundai' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 31.25, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'Essence', 'Alger, Oran, Constantine, Béjaïa, Tlemcen, Annaba, Sétif', 'Citadine moderne en boîte automatique : la Hyundai i20 est la voiture automatique la moins chère de la flotte, idéale pour circuler sans fatigue dans les embouteillages.

La i20 est la citadine automatique de la flotte, et l’automatique la moins chère. Dans les embouteillages d’Alger, sur la rocade ou aux heures de pointe, la boîte automatique évite de jouer de l’embrayage pendant des heures. C’est aussi la voiture à choisir si vous conduisez habituellement en automatique, comme beaucoup de membres de la diaspora. Avec ses 4,04 m, elle reste facile à garer, tout en offrant plus d’espace qu’une Kia Picanto à l’arrière comme dans le coffre.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/hyundai-i20.webp', NULL),
  ('3605a3c1-8dbd-4529-8809-a3ba3d86f0ea', 'Seat Ibiza', 'seat-ibiza', (SELECT id FROM public.brands WHERE slug = 'seat' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 35.42, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'Essence', 'Alger, Oran', 'Citadine polyvalente au grand coffre, la Seat Ibiza convient aussi bien à la ville qu’aux trajets entre wilayas.

L’Ibiza est une citadine polyvalente : assez compacte pour Alger ou Oran, assez stable et spacieuse pour un trajet Alger–Béjaïa ou Oran–Tlemcen. Son coffre est l’un des plus grands de sa catégorie, ce qui en fait un bon choix pour une petite famille ou pour quatre adultes avec des bagages raisonnables.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/seat-ibiza.webp', NULL),
  ('be17afcc-f4ed-4423-83dc-98867700a89a', 'Citroën C3', 'citroen-c3', (SELECT id FROM public.brands WHERE slug = 'citroen' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 35.42, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'N/A', 'Oran', 'Citadine confortable et facile à conduire, la Citroën C3 en boîte automatique convient à la ville comme aux trajets entre wilayas.

La C3 est une citadine confortable, pensée pour la ville : suspension souple sur les routes dégradées, conduite facile dans la circulation d’Oran et sièges accueillants. Elle convient à un couple, à une petite famille ou à un déplacement professionnel en centre-ville. Sur autoroute, elle reste stable pour un trajet Oran–Alger ou Oran–Tlemcen, avec quatre adultes et des bagages raisonnables.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/citroen-c3.webp', NULL),
  ('8722cd4b-d3df-41f8-9dc7-c53ecd652e55', 'Seat Arona', 'seat-arona', (SELECT id FROM public.brands WHERE slug = 'seat' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 35.42, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'N/A', 'Oran', 'Petit SUV urbain à la position de conduite haute et au coffre généreux, la Seat Arona convient à la ville comme aux trajets en famille.

L’Arona est un petit SUV urbain : position de conduite haute, bonne visibilité et gabarit compact pour se garer à Oran. Elle convient aux couples, aux petites familles et à ceux qui veulent un peu plus de garde au sol sur les routes secondaires. Sur l’autoroute Est-Ouest, elle est stable et son coffre reçoit les bagages de quatre personnes pour un week-end.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/seat-arona.webp', NULL),
  ('3a8b6da5-b70e-4a9f-86c3-a1593713273b', 'Volkswagen Polo', 'volkswagen-polo', (SELECT id FROM public.brands WHERE slug = 'volkswagen' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 39.58, NULL, 0, 'Manual', 'Gasoline', 5, 'N/A', 'N/A', 0, 'Essence', 'Alger, Oran, Sétif', 'Citadine sérieuse et stable, la Volkswagen Polo convient aux familles et aux déplacements professionnels, en ville comme sur autoroute.

La Polo est la citadine de référence pour qui veut une voiture sérieuse et bien assemblée : stable sur autoroute, confortable et facile à conduire en ville. Elle convient aux familles, aux professionnels et aux trajets entre wilayas, par exemple Alger–Sétif ou Oran–Tlemcen. Elle est proposée à Alger, Oran et Sétif, en boîte automatique ou manuelle.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/volkswagen-polo.webp', NULL),
  ('c89dfba3-9de4-433e-8f7e-1870f5dffcf9', 'Livan X3 Pro', 'livan-x3-pro', (SELECT id FROM public.brands WHERE slug = 'livan' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 39.58, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'Essence', 'Alger, Oran', 'Petit SUV compact d’origine chinoise à la position de conduite haute, le Livan X3 Pro convient à la ville et aux sorties en famille.

Le Livan X3 Pro est un petit SUV d’origine chinoise, au gabarit compact et à la position de conduite haute. Il convient aux couples, aux petites familles et à ceux qui veulent le confort d’un SUV pour la ville à Alger ou Oran. Il s’adapte aussi aux sorties de week-end sur routes variées, avec cinq places.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/livan-x3-pro.webp', NULL),
  ('f9337803-0415-4eb4-8bf4-d12ca01b376c', 'Suzuki Swift', 'suzuki-swift', (SELECT id FROM public.brands WHERE slug = 'suzuki' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 39.58, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'Essence', 'Oran', 'Citadine légère et agréable à conduire, la Suzuki Swift est une valeur sûre pour circuler à Oran ou partir en week-end à deux.

La Swift est une citadine légère et vive, agréable à conduire en ville comme sur route. Compacte, elle se gare facilement à Oran, et sa consommation modérée plaît à ceux qui font beaucoup de kilomètres. Elle convient à un couple ou à deux adultes avec des enfants pour des trajets raisonnables. Le coffre reste modeste : voyagez léger.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/suzuki-swift.webp', NULL),
  ('4295a05b-7af5-4b74-9f05-15524c8aeed2', 'Kia Picanto', 'kia-picanto', (SELECT id FROM public.brands WHERE slug = 'kia' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 41.67, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'Essence', 'Alger', 'Petite citadine légère et facile à garer, la Kia Picanto est idéale pour circuler en ville à Alger à un coût contenu.

La Picanto est une petite citadine sans prétention, légère et maniable : elle se faufile dans la circulation d’Alger, se gare facilement et consomme peu. Elle convient à une ou deux personnes, ou à un usage urbain. Pour un trajet avec des bagages ou à quatre adultes, une citadine plus grande (Ibiza, Clio) sera plus confortable.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/kia-picanto.webp', NULL),
  ('e864ea1a-0733-40b4-8684-f400f92c7d14', 'Chevrolet Spark', 'chevrolet-spark', (SELECT id FROM public.brands WHERE slug = 'chevrolet' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 41.67, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'Essence', 'Alger', 'Petite citadine maniable et économique, la Chevrolet Spark est faite pour la ville et les courts déplacements à Alger.

La Spark est une toute petite citadine pensée pour la ville : très maniable, facile à garer dans le centre d’Alger et peu gourmande. Elle convient à une personne seule, à un couple ou à un usage urbain quotidien. Pour les longs trajets ou avec beaucoup de bagages, une Ibiza ou une Clio sera plus à l’aise.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/chevrolet-spark.webp', NULL),
  ('f10c32eb-4bc7-4397-a3d2-be8009dbb904', 'Peugeot 208', 'peugeot-208', (SELECT id FROM public.brands WHERE slug = 'peugeot' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 41.67, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'N/A', 'Alger, Oran', 'Citadine au style moderne et au poste de conduite soigné, la Peugeot 208 convient à la ville comme aux trajets entre Alger et Oran.

La 208 est une citadine au design affirmé et au poste de conduite soigné. Elle est agréable en ville et assez stable pour un trajet Alger–Oran. Elle convient aux couples, aux jeunes actifs et aux petites familles. Elle est proposée à Alger et à Oran, en boîte automatique ou manuelle.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/peugeot-208.webp', NULL),
  ('72299aa5-6aa6-4ffa-bf94-e51ee7cb1ce4', 'Seat Leon', 'seat-leon', (SELECT id FROM public.brands WHERE slug = 'seat' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 41.67, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'N/A', 'Alger', 'Compacte dynamique au coffre généreux, la Seat Leon convient aux trajets professionnels et aux longs trajets sur autoroute.

La Leon est une compacte dynamique : bonne tenue de route, confort correct et habitacle moderne. Elle convient aux déplacements professionnels, aux familles de quatre et aux trajets sur autoroute, par exemple Alger–Constantine. Selon disponibilité, une finition sportive FR existe. Elle est proposée à Alger, en boîte automatique.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/seat-leon.webp', NULL),
  ('039c1fd4-153d-470e-bfab-a1481a32c7d3', 'Renault Megane', 'renault-megane', (SELECT id FROM public.brands WHERE slug = 'renault' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 50, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'Essence', 'Alger', 'Berline compacte stable et confortable, la Renault Megane convient aux trajets professionnels et aux longs trajets en famille.

La Megane est une berline compacte familiale, confortable et stable. Elle convient aux déplacements professionnels, aux familles et aux longs trajets sur l’autoroute Est-Ouest, avec un habitacle bien insonorisé. Elle est proposée à Alger en boîte automatique.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/renault-megane.webp', NULL),
  ('a2351e75-cbc4-4923-b006-9fb87db72bce', 'Kia KX1', 'kia-kx1', (SELECT id FROM public.brands WHERE slug = 'kia' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 50, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'Essence', 'Oran', 'Petit SUV urbain à la position haute et aux dimensions compactes, le Kia KX1 convient à la ville et aux sorties à Oran.

Le KX1 est un petit SUV urbain à la position de conduite haute, bien adapté à la circulation d’Oran. Il convient aux couples, aux petites familles et aux jeunes conducteurs qui veulent un véhicule surélevé et facile à manœuvrer. Il reste d’un gabarit compact : à quatre adultes, voyagez avec des bagages souples.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/kia-kx1.webp', NULL),
  ('90e88d55-982c-48fb-b8ac-c348ea79398f', 'Geely Coolray', 'geely-coolray', (SELECT id FROM public.brands WHERE slug = 'geely' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 52.08, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'Essence', 'Oran', 'SUV compact d’origine chinoise, moderne et bien équipé, le Geely Coolray convient aux familles et aux trajets entre wilayas depuis Oran.

Le Coolray est un SUV compact d’origine chinoise, au style moderne et à l’équipement généreux. Il convient aux couples et aux familles à Oran qui cherchent un véhicule surélevé et bien équipé. Selon disponibilité, deux niveaux d’équipement existent, dont une version complète. Il se prête bien aux trajets entre wilayas et à la ville.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/geely-coolray.webp', NULL),
  ('b1700f66-7142-424b-98d1-5e48a4c64c23', 'Peugeot Partner Tepee', 'peugeot-partner-tepee', (SELECT id FROM public.brands WHERE slug = 'peugeot' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 54.17, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'N/A', 'Sétif', 'Monospace très spacieux et modulable, le Peugeot Partner Tepee convient aux familles nombreuses et aux transports de bagages à Sétif.

Le Partner Tepee est un petit monospace dérivé de l’utilitaire, aménagé pour les passagers, très spacieux et modulable. Il convient aux familles nombreuses, aux petits groupes et à ceux qui transportent beaucoup de bagages ou de matériel. Il est proposé à Sétif. Ce n’est pas une voiture de prestige : c’est un outil pratique et résistant.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/peugeot-partner-tepee.webp', NULL),
  ('697fb742-72fb-4a3f-9057-84df8bc1c118', 'Volkswagen Bora', 'volkswagen-bora', (SELECT id FROM public.brands WHERE slug = 'volkswagen' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 58.33, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'Essence', 'Alger', 'Berline sobre au coffre spacieux et au confort adapté aux longs trajets, la Volkswagen Bora convient aux déplacements professionnels.

La Bora est une berline à malle séparée, au style sobre et au coffre spacieux. Elle convient aux déplacements professionnels, aux familles et aux trajets sur route et autoroute, avec un bon niveau de confort pour quatre adultes. Elle est proposée à Alger en boîte automatique. Selon disponibilité, la voiture remise peut être un modèle similaire de la même catégorie.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/volkswagen-bora.webp', NULL),
  ('f6b630c7-9d0c-4b3a-9af0-7563e4b3a056', 'Fiat Doblo', 'fiat-doblo', (SELECT id FROM public.brands WHERE slug = 'fiat' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 62.5, NULL, 0, 'Manual', 'Gasoline', 5, 'N/A', 'N/A', 0, 'N/A', 'Sétif', 'Véhicule spacieux pensé pour les familles nombreuses et les chargements volumineux, le Fiat Doblo se loue à Sétif en boîte manuelle.

Le Doblo est un véhicule spacieux dérivé de l’utilitaire, aménagé pour les passagers et les bagages. Il convient aux familles nombreuses, aux petits groupes et aux professionnels qui transportent du matériel. Il est proposé à Sétif, en boîte manuelle. Sa hauteur sous plafond et sa porte latérale coulissante facilitent le chargement.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/fiat-doblo.webp', NULL),
  ('1bd9d305-199f-4a8c-94f9-c5357accb03b', 'Fiat Tipo', 'fiat-tipo', (SELECT id FROM public.brands WHERE slug = 'fiat' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 62.5, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'N/A', 'Alger', 'Berline familiale simple et spacieuse, la Fiat Tipo convient aux familles et aux trajets sur autoroute à un tarif raisonnable.

La Tipo est une berline familiale simple et spacieuse, avec un bon rapport espace-confort. Elle convient aux familles, aux voyageurs avec bagages et aux trajets sur autoroute comme Alger–Constantine. Elle est proposée à Alger, en boîte automatique. Sa conduite est facile et tolérante, adaptée aux conducteurs peu habitués aux grosses voitures.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/fiat-tipo.webp', NULL),
  ('039617d9-71f3-4cca-bb47-02f29f8f626d', 'Kia Sportage', 'kia-sportage', (SELECT id FROM public.brands WHERE slug = 'kia' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 62.5, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'N/A', 'Sétif', 'SUV familial spacieux et bien équipé, le Kia Sportage convient aux voyages en famille et aux longs trajets entre wilayas depuis Sétif.

Le Sportage est un SUV familial spacieux et bien équipé, adapté aux longs trajets en famille. Il convient aux groupes de quatre à cinq personnes avec bagages, aux voyages entre wilayas et aux routes variées. Il est proposé à Sétif. Son habitacle moderne et sa garde au sol rassurent sur les routes moins bien entretenues.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/kia-sportage.webp', NULL),
  ('5c28c9c6-5f05-483e-a9cc-565c6fbb38ef', 'Skoda Kamiq', 'skoda-kamiq', (SELECT id FROM public.brands WHERE slug = 'skoda' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 62.5, NULL, 0, 'Manual', 'Gasoline', 5, 'N/A', 'N/A', 0, 'N/A', 'Alger', 'SUV compact au coffre généreux et à la conduite simple, le Skoda Kamiq convient aux familles et aux trajets professionnels à Alger.

Le Kamiq est un SUV compact au coffre généreux et à l’habitacle bien conçu. Il convient aux familles, aux couples et aux déplacements professionnels à Alger, avec une conduite simple et rassurante sur autoroute. Selon disponibilité, des millésimes récents existent. Il est proposé en boîte automatique ou manuelle.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/skoda-kamiq.webp', NULL),
  ('6370b5f6-b55b-48df-9f0d-cb667d137a4e', 'Volkswagen Taigo', 'volkswagen-taigo', (SELECT id FROM public.brands WHERE slug = 'volkswagen' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 62.5, NULL, 0, 'Manual', 'Gasoline', 5, 'N/A', 'N/A', 0, 'N/A', 'Sétif', 'SUV coupé compact au style dynamique et au grand coffre, le Volkswagen Taigo convient aux couples et aux petites familles à Sétif.

Le Taigo est un SUV coupé compact, au style plus dynamique qu’un SUV classique, avec un grand coffre pour sa taille. Il convient aux couples, aux petites familles et à ceux qui veulent un look affirmé sans taille excessive. Il est proposé à Sétif, en boîte manuelle. Il reste stable et confortable sur route pour des trajets entre wilayas.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/volkswagen-taigo.webp', NULL),
  ('bed12fc9-33e0-494f-b3f9-8a47ae4851a7', 'Jetta VS5', 'jetta-vs5', (SELECT id FROM public.brands WHERE slug = 'jetta' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 64.58, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'Essence', 'Oran', 'SUV compact moderne et bien équipé, le Jetta VS5 convient aux familles et aux trajets entre wilayas depuis Oran.

Le Jetta VS5 est un SUV compact d’origine chinoise, bien équipé et à la position de conduite haute. Il convient aux familles et aux couples à Oran qui souhaitent un SUV moderne. Selon disponibilité, une version complète est proposée. Il se prête aux trajets entre wilayas comme à la ville.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/jetta-vs5.webp', NULL),
  ('51329868-0752-407a-89f0-d9fe20ff7a4f', 'Opel Grandland', 'opel-grandland', (SELECT id FROM public.brands WHERE slug = 'opel' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 75, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'N/A', 'Alger', 'SUV familial spacieux et confortable, l’Opel Grandland convient aux familles et aux longs trajets sur autoroute au départ d’Alger.

Le Grandland est un SUV familial spacieux, bien équipé et confortable en voyage. Il convient aux familles de cinq, aux trajets sur autoroute comme Alger–Constantine et aux déplacements professionnels à Alger. Il est proposé en boîte automatique. Son habitacle moderne et son coffre généreux conviennent aux longs trajets avec bagages.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/opel-grandland.webp', NULL),
  ('6a23b34e-ab43-44f7-94fc-f2c6c57cd8af', 'Peugeot 3008', 'peugeot-3008', (SELECT id FROM public.brands WHERE slug = 'peugeot' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 75, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'N/A', 'Alger', 'SUV familial moderne et spacieux, le Peugeot 3008 convient aux familles et aux longs trajets entre wilayas au départ d’Alger.

Le 3008 est un SUV familial au design marqué et à l’habitacle moderne. Il convient aux familles, aux voyages entre wilayas et aux professionnels à Alger qui veulent du confort et de l’espace. Selon disponibilité, des versions françaises sont proposées. Son confort de roulage est adapté à l’autoroute Est-Ouest.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/peugeot-3008.webp', NULL),
  ('5b667287-5ec0-4a02-a20c-da00420baaf0', 'Opel Mokka', 'opel-mokka', (SELECT id FROM public.brands WHERE slug = 'opel' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 79.17, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'N/A', 'Alger', 'Petit SUV au style audacieux et à la conduite agréable, l’Opel Mokka convient aux couples et aux jeunes actifs à Alger.

Le Mokka est un petit SUV au style audacieux, compact et agréable en ville. Il convient aux couples, aux jeunes actifs et aux petites familles à Alger. Selon disponibilité, des millésimes récents existent. Il est proposé en boîte automatique.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/opel-mokka.webp', NULL),
  ('6f6c80ec-9d8a-4527-b301-6a94128d2604', 'Audi A1', 'audi-a1', (SELECT id FROM public.brands WHERE slug = 'audi' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 83.33, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'N/A', 'Alger', 'Citadine premium compacte à la finition soignée, l’Audi A1 convient aux couples et aux jeunes actifs qui circulent à Alger.

L’A1 est une citadine premium compacte, à la finition soignée et au style affirmé. Elle convient aux couples, aux jeunes actifs et à ceux qui veulent une citadine haut de gamme à Alger. Elle reste facile à garer et agréable à conduire. Elle est proposée en boîte automatique.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/audi-a1.webp', NULL),
  ('9a1a7522-53f4-4173-949c-d41856f62d84', 'Volkswagen Passat', 'volkswagen-passat', (SELECT id FROM public.brands WHERE slug = 'volkswagen' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 104.17, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'N/A', 'Alger', 'Grande berline confortable et sobre, la Volkswagen Passat convient aux déplacements d’affaires et aux longs trajets d’autoroute.

La Passat est une grande berline à l’allure sobre et au confort remarquable. Elle convient aux déplacements d’affaires, aux familles et aux longs trajets d’autoroute comme Alger–Oran. Elle est proposée à Alger. Elle peut aussi servir pour un transfert : voir la location avec chauffeur , ou pour un événement la location pour mariage .', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/volkswagen-passat.webp', NULL),
  ('cb14d21d-f5f4-425d-81fd-7a35be2ca8ea', 'Volkswagen T-Cross', 'volkswagen-t-cross', (SELECT id FROM public.brands WHERE slug = 'volkswagen' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 104.17, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'N/A', 'Alger', 'Petit SUV automatique, le Volkswagen T-Cross se faufile en ville et reste à l’aise sur autoroute, avec une position de conduite haute et un coffre modulable.

Le T-Cross est un SUV urbain compact, plus haut qu’une citadine et plus facile à garer qu’un grand SUV. Il convient aux séjours à Alger, aux couples et aux petites familles qui veulent une position de conduite surélevée sans gabarit encombrant. Sur la rocade d’Alger comme sur l’autoroute Est-Ouest, sa boîte automatique rend la conduite reposante dans les embouteillages.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/volkswagen-t-cross.webp', NULL),
  ('238903ed-6737-4da4-b2f1-1e8d25c6ac82', 'Volkswagen T-Roc', 'volkswagen-t-roc', (SELECT id FROM public.brands WHERE slug = 'volkswagen' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 104.17, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'N/A', 'Alger', 'Le Volkswagen T-Roc est un SUV compact automatique à l’allure dynamique, adapté à la ville comme aux trajets sur autoroute, en couple ou en petite famille.

Le T-Roc est un SUV compact à la silhouette sportive. Il se place entre la citadine et le grand SUV : assez court pour la ville, assez stable pour l’autoroute Est-Ouest. Il convient aux couples, aux petites familles et aux déplacements professionnels à Alger. Les finitions disponibles, dont la R-Line selon disponibilité, varient d’une voiture à l’autre.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/volkswagen-t-roc.webp', NULL),
  ('a443555a-4427-4150-b1d4-d96792353437', 'Volkswagen Taos', 'volkswagen-taos', (SELECT id FROM public.brands WHERE slug = 'volkswagen' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 104.17, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'Essence', 'Alger', 'Le Volkswagen Taos est un SUV compact essence et automatique, plus grand que le T-Roc, qui offre un bon espace aux jambes pour une famille de cinq personnes.

Le Taos est un SUV compact de gabarit plus généreux que le T-Roc ou le T-Cross, surtout pour les passagers arrière. Il convient aux familles de quatre ou cinq personnes et aux déplacements à Alger comme sur autoroute. Sa boîte automatique et sa position de conduite haute facilitent les trajets quotidiens et les sorties du week-end vers la côte.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/volkswagen-taos.webp', NULL),
  ('6ca2a95e-332c-4363-82f5-7a5bd60e78aa', 'Skoda Octavia', 'skoda-octavia', (SELECT id FROM public.brands WHERE slug = 'skoda' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 116.67, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'N/A', 'Alger', 'L’Octavia est une berline automatique au coffre immense et à l’espace arrière généreux, idéale pour les familles et les longs trajets entre villes.

L’Octavia est une berline à hayon de 4,70 m environ, réputée pour son espace intérieur et son coffre. Elle convient aux familles qui voyagent avec beaucoup de bagages, aux déplacements professionnels et aux longs trajets sur l’autoroute Est-Ouest. Plus compacte que la Superb, elle reste facile à manœuvrer à Alger.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/skoda-octavia.webp', NULL),
  ('5b349811-566d-41f0-a9ee-a8e31dbe8fe1', 'Audi A3', 'audi-a3', (SELECT id FROM public.brands WHERE slug = 'audi' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 125, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'N/A', 'Alger', 'L’Audi A3 est une compacte premium automatique, à l’intérieur soigné et à la conduite agréable, pour la ville, les affaires ou un week-end en couple.

L’A3 est la compacte premium d’Audi. Elle séduit par la qualité de son habitacle et sa conduite précise, pour les déplacements professionnels, les séjours à deux ou les week-ends hors d’Alger. Format compact, elle se gare facilement ; les places arrière conviennent surtout aux enfants ou aux trajets courts.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/audi-a3.webp', NULL),
  ('fdc90efe-2bd7-4947-9f3e-5cd101bd8508', 'Audi Q2', 'audi-q2', (SELECT id FROM public.brands WHERE slug = 'audi' LIMIT 1), '98db7220-5bbb-4a2f-963d-5aee9aa1eb31', 0, 125, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'N/A', 'Alger', 'L’Audi Q2 est un petit SUV premium automatique, au format urbain et à l’allure marquée, adapté à la ville et aux trajets à deux ou trois personnes.

Le Q2 est le plus petit SUV d’Audi. Son gabarit compact le rend facile à garer à Alger, tandis que la finition de l’habitacle reste dans l’esprit premium de la marque. Il convient aux couples, aux déplacements professionnels et aux courts séjours. À l’arrière, l’espace est limité pour les adultes sur longue distance.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/audi-q2.webp', NULL),
  ('b915940b-dfdc-4e94-b032-056ad97fd96b', 'Jetour T2', 'jetour-t2', (SELECT id FROM public.brands WHERE slug = 'jetour' LIMIT 1), 'e35f973c-08e4-44ab-b44c-ac7d863b62fa', 0, 145.83, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'Essence', 'Alger', 'Le Jetour T2 est un SUV automatique à essence, à la carrosserie carrée et au grand espace intérieur, pour les familles et les trajets sur route ou piste.

Le T2 est un SUV de la marque chinoise Jetour, à la silhouette carrée inspirée des 4×4. Il convient aux familles de cinq personnes, aux trajets sur autoroute et aux sorties hors des grandes villes. Sa position de conduite haute et son habitacle spacieux le placent dans la catégorie des SUV familiaux. Les versions disponibles peuvent varier d’une voiture à l’autre.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/jetour-t2.webp', NULL),
  ('32b7c5ff-ddb8-4cc7-b8d2-a3ea994b063e', 'BMW Série 2', 'bmw-serie-2', (SELECT id FROM public.brands WHERE slug = 'bmw' LIMIT 1), 'e35f973c-08e4-44ab-b44c-ac7d863b62fa', 0, 166.67, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'Diesel', 'Alger', 'La BMW Série 2 en diesel automatique est une compacte premium à l’habitacle soigné, pour les déplacements d’affaires et les trajets confortables à deux ou en famille.

La Série 2 proposée est une 220d, un diesel économe pour les longs trajets. Elle convient aux déplacements professionnels, aux séjours à deux et aux petites familles. Compacte et agile, elle reste facile à conduire en ville à Alger et à l’aise sur l’autoroute Est-Ouest.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/bmw-serie-2.webp', NULL),
  ('dd8db979-8436-4429-b301-2dfe093830c3', 'Porsche Macan', 'porsche-macan', (SELECT id FROM public.brands WHERE slug = 'porsche' LIMIT 1), 'e35f973c-08e4-44ab-b44c-ac7d863b62fa', 0, 166.67, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'Essence', 'Alger', 'Le Porsche Macan est un SUV sportif essence et automatique, apprécié pour sa tenue de route et son confort, pour les affaires ou un week-end en couple.

Le Macan est un SUV sportif de 4,70 m environ, connu pour sa tenue de route et sa conduite précise. Il convient aux déplacements professionnels, aux séjours à deux et aux sorties sur les routes de corniche. Les versions disponibles (Macan, Macan T ou GTS) varient selon la disponibilité. Pour un mariage,', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/porsche-macan.webp', NULL),
  ('15a5dbe3-9aac-4a0e-9569-86a273fb0c18', 'BMW Série 3', 'bmw-serie-3', (SELECT id FROM public.brands WHERE slug = 'bmw' LIMIT 1), 'e35f973c-08e4-44ab-b44c-ac7d863b62fa', 0, 208.33, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'Diesel', 'Alger', 'La BMW Série 3 diesel automatique est une berline sportive et confortable, adaptée aux déplacements d’affaires et aux longs trajets sur autoroute.

La Série 3 est une berline de 4,70 m, réputée pour son agrément de conduite. Sa version 320d diesel convient aux trajets professionnels et aux longs voyages grâce à une consommation raisonnable. Elle accueille quatre adultes confortablement ; une cinquième personne sera plus serrée à l’arrière.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/bmw-serie-3.webp', NULL),
  ('70c70a2a-65f9-42e7-b207-36e83943fc3b', 'BMW X1', 'bmw-x1', (SELECT id FROM public.brands WHERE slug = 'bmw' LIMIT 1), 'e35f973c-08e4-44ab-b44c-ac7d863b62fa', 0, 208.33, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'N/A', 'Alger', 'Le BMW X1 est un SUV premium compact automatique, bien équipé et facile à vivre, pour les affaires, la ville ou les trajets en famille.

Le X1 est le SUV compact de BMW. Il convient aux familles de quatre personnes, aux déplacements professionnels et aux séjours à Alger ou sur la côte. Sa position haute, sa boîte automatique et sa finition soignée en font un choix polyvalent.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/bmw-x1.webp', NULL),
  ('be9ffbe9-529e-479b-928a-f9ba64e25fe5', 'Mercedes Classe E', 'mercedes-classe-e', (SELECT id FROM public.brands WHERE slug = 'mercedes-benz' LIMIT 1), 'e35f973c-08e4-44ab-b44c-ac7d863b62fa', 0, 208.33, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'N/A', 'Alger', 'La Mercedes Classe E est une grande berline automatique, confortable et spacieuse, pour les déplacements d’affaires et les longs trajets à plusieurs.

La Classe E est une berline de plus de 4,90 m, très confortable sur autoroute. Elle convient aux déplacements d’affaires, aux familles et aux trajets de longue distance entre Alger, Oran ou Constantine. Son espace à l’arrière et son coffre en font aussi un bon choix pour accueillir des invités lors d’un événement.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/mercedes-classe-e.webp', NULL),
  ('ceda4ea4-f2dc-41ea-9dec-f29362f159df', 'BMW X3', 'bmw-x3', (SELECT id FROM public.brands WHERE slug = 'bmw' LIMIT 1), 'e35f973c-08e4-44ab-b44c-ac7d863b62fa', 0, 250, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'N/A', 'Alger', 'Le BMW X3 est un SUV premium automatique, spacieux et équilibré, adapté aux familles, aux affaires et aux trajets sur routes variées.

Le X3 est un SUV de 4,70 m environ, à mi-chemin entre le X1 et le X5. Il convient aux familles de cinq personnes, aux déplacements professionnels et aux longs trajets. La version xDrive (transmission intégrale) apporte de l’adhérence sur routes de montagne ou mouillées, selon disponibilité.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/bmw-x3.webp', NULL),
  ('415d15a8-115c-4188-b0b8-43d910d51447', 'Dodge Charger', 'dodge-charger', (SELECT id FROM public.brands WHERE slug = 'dodge' LIMIT 1), 'e35f973c-08e4-44ab-b44c-ac7d863b62fa', 0, 250, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'Essence', 'Alger', 'La Dodge Charger est une grande berline américaine à essence, puissante et imposante, pour une présence marquée en ville comme sur autoroute.

La Charger est une grande berline américaine de plus de 5 m, à moteur essence. Elle attire l’attention et convient à ceux qui veulent une voiture de caractère, pour un week-end ou un événement. Cinq personnes y prennent place avec un bon espace. Sa consommation est plus élevée que celle d’une berline diesel.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/dodge-charger.webp', NULL),
  ('22dfd777-3555-4cc5-b061-028ded959a22', 'Volkswagen Golf 8 R', 'volkswagen-golf-8-r', (SELECT id FROM public.brands WHERE slug = 'volkswagen' LIMIT 1), 'e35f973c-08e4-44ab-b44c-ac7d863b62fa', 0, 250, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 320, 'Essence · 320 ch · 4Motion', 'Alger', 'La Volkswagen Golf 8 R est une compacte sportive à essence, 320 ch et transmission intégrale, pour ceux qui veulent des performances au quotidien.

La Golf 8 R est la Golf la plus performante de la gamme : un quatre cylindres turbo de 320 ch associé à une transmission intégrale 4Motion. Elle convient aux conducteurs qui recherchent du dynamisme tout en gardant une voiture de taille compacte. Elle reste utilisable au quotidien et peut accueillir quatre ou cinq personnes.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/volkswagen-golf-8-r.webp', NULL),
  ('f5593095-866a-4d9c-b31f-87537e5377e6', 'BMW X4', 'bmw-x4', (SELECT id FROM public.brands WHERE slug = 'bmw' LIMIT 1), 'e35f973c-08e4-44ab-b44c-ac7d863b62fa', 0, 270.83, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'N/A', 'Alger', 'Le BMW X4 est un SUV coupé premium automatique, à la ligne dynamique et au confort de conduite élevé, pour les affaires ou un week-end à deux.

Le X4 est un SUV à toit fuyant, plus sportif que le X3. Il convient aux déplacements d’affaires, aux séjours à deux et aux trajets de grande route. La ligne de toit réduit un peu la hauteur disponible à l’arrière, ce qui convient mieux à des passagers de taille moyenne.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/bmw-x4.webp', NULL),
  ('086796f2-1552-491e-a003-52a15fa5ce89', 'Audi RS3', 'audi-rs3', (SELECT id FROM public.brands WHERE slug = 'audi' LIMIT 1), 'e35f973c-08e4-44ab-b44c-ac7d863b62fa', 0, 291.67, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 400, 'Essence · 400 ch · quattro', 'Alger', 'L’Audi RS3 est une compacte sportive à essence, 400 ch et transmission quattro, pour une conduite dynamique en toute saison.

La RS3 associe un cinq cylindres turbo de 400 ch à une transmission intégrale quattro. Elle convient aux conducteurs qui recherchent des performances dans un gabarit compact, pour un week-end ou une occasion particulière. Elle reste pratique au quotidien : cinq places et un coffre de compacte.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/audi-rs3.webp', NULL),
  ('bba6520d-3ff8-4dd8-b6db-6f8c3a896566', 'Dodge Challenger', 'dodge-challenger', (SELECT id FROM public.brands WHERE slug = 'dodge' LIMIT 1), 'e35f973c-08e4-44ab-b44c-ac7d863b62fa', 0, 291.67, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'Essence', 'Alger', 'La Dodge Challenger est un coupé américain à essence, puissant et reconnaissable, pour une location de caractère à Alger ou sur autoroute.

La Challenger est un grand coupé américain à moteur essence. Elle convient à ceux qui veulent une voiture de caractère pour un week-end, une séance photo ou un événement. Sa consommation est élevée. Elle accueille jusqu’à cinq personnes, mais les passagers arrière y sont plus à l’aise sur de courts trajets.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/dodge-challenger.webp', NULL),
  ('5291c917-898c-4b58-a91f-05606eaae76f', 'Mercedes GLC', 'mercedes-glc', (SELECT id FROM public.brands WHERE slug = 'mercedes-benz' LIMIT 1), 'e35f973c-08e4-44ab-b44c-ac7d863b62fa', 0, 291.67, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'Diesel', 'Alger', 'Le Mercedes GLC en diesel automatique est un SUV premium confortable et spacieux, adapté aux familles, aux affaires et aux longs trajets.

Le GLC est un SUV de 4,75 m environ, très confortable. Sa version GLC 300 d associe diesel et transmission intégrale, utile sur routes de montagne ou mouillées. Il convient aux familles de cinq personnes, aux déplacements d’affaires et aux grands trajets entre les villes.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/mercedes-glc.webp', NULL),
  ('6925716d-4189-410e-a738-2cddffb86cf3', 'Range Rover Sport', 'range-rover-sport', (SELECT id FROM public.brands WHERE slug = 'range-rover' LIMIT 1), 'e35f973c-08e4-44ab-b44c-ac7d863b62fa', 0, 291.67, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'N/A', 'Alger', 'Le Range Rover Sport est un grand SUV de luxe automatique, confortable sur route comme sur piste, pour les affaires et les événements.

Le Range Rover Sport est un SUV de luxe de 4,95 m, à l’aise sur autoroute comme sur pistes. Il convient aux déplacements d’affaires, aux événements et à ceux qui recherchent un véhicule imposant. Le modèle exact (P300, SVR…) dépend de la disponibilité.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/range-rover-sport.webp', NULL),
  ('da269793-6a92-4fd8-aa5a-33266cd2af05', 'BMW Série 5', 'bmw-serie-5', (SELECT id FROM public.brands WHERE slug = 'bmw' LIMIT 1), 'e35f973c-08e4-44ab-b44c-ac7d863b62fa', 0, 312.5, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'N/A', 'Alger', 'La BMW Série 5 est une grande berline premium automatique, confortable et dynamique, pour les affaires et les longs trajets.

La Série 5 est une berline de direction de près de 5 m. Elle convient aux déplacements d’affaires, aux transferts de clients et aux longs trajets sur autoroute, avec un confort élevé. Les versions 520d proposées sont des diesels économes en voyage.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/bmw-serie-5.webp', NULL),
  ('cf69ae7d-af52-4fed-8b5e-28017ff38f8b', 'Audi RS Q3', 'audi-rs-q3', (SELECT id FROM public.brands WHERE slug = 'audi' LIMIT 1), 'e35f973c-08e4-44ab-b44c-ac7d863b62fa', 0, 333.33, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 400, 'Essence · 400 ch · quattro', 'Alger', 'L’Audi RS Q3 est un SUV compact sportif à essence, 400 ch et transmission quattro, pour une conduite dynamique et un usage quotidien.

Le RS Q3 reprend le cinq cylindres turbo de 400 ch de la RS3 dans un SUV compact, avec transmission intégrale quattro. Il convient à ceux qui veulent des performances dans un gabarit pratique. Il accueille cinq personnes et leurs bagages.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/audi-rs-q3.webp', NULL),
  ('f81484f1-ddf3-4162-a926-13bcf4a7c3da', 'BMW X5', 'bmw-x5', (SELECT id FROM public.brands WHERE slug = 'bmw' LIMIT 1), 'e35f973c-08e4-44ab-b44c-ac7d863b62fa', 0, 333.33, NULL, 0, 'Automatic', 'Gasoline', 5, 'N/A', 'N/A', 0, 'N/A', 'Alger', 'Le BMW X5 est un grand SUV premium automatique, spacieux et puissant, pour les familles, les affaires et les longs trajets.

Le X5 est un grand SUV de près de 5 m, à la fois confortable et dynamique. Il convient aux familles de cinq personnes avec beaucoup de bagages, aux déplacements d’affaires et aux longs trajets. La transmission intégrale xDrive rassure sur routes mouillées ou de montagne.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/bmw-x5.webp', NULL),
  ('12ed1673-ad81-4405-b0e0-89c2b3d95023', 'Mercedes GLS', 'mercedes-gls', (SELECT id FROM public.brands WHERE slug = 'mercedes-benz' LIMIT 1), 'e35f973c-08e4-44ab-b44c-ac7d863b62fa', 0, 416.67, NULL, 0, 'Automatic', 'Gasoline', 7, 'N/A', 'N/A', 0, 'N/A', 'Alger', 'Le Mercedes GLS Brabus est un très grand SUV de luxe automatique à sept places, pour les groupes, les affaires et les événements.

Le GLS est le plus grand SUV de Mercedes, avec sept places. Il convient aux familles nombreuses, aux groupes et aux événements où il faut transporter plusieurs passagers dans un grand confort. La version Brabus ajoute une préparation sportive et un style plus affirmé.', false, true, 'https://sspqegfafhdzcxaggbei.supabase.co/storage/v1/object/public/vehicle-images/fleet/mercedes-gls.webp', NULL)
ON CONFLICT (slug) DO UPDATE SET
  daily_rate = EXCLUDED.daily_rate,
  transmission = EXCLUDED.transmission,
  seats = EXCLUDED.seats,
  horsepower = EXCLUDED.horsepower,
  engine = EXCLUDED.engine,
  location = EXCLUDED.location,
  description = EXCLUDED.description,
  featured_image = EXCLUDED.featured_image,
  updated_at = NOW();

-- 3. VEHICLE FEATURES
INSERT INTO public.vehicle_features (id, car_id, feature_name, category)
VALUES
  ('86fb83e2-e4c2-44d2-9c4f-b71dcb14b304', (SELECT id FROM public.cars WHERE slug = 'hyundai-i20' LIMIT 1), 'Motorisation Essence', 'Performance'),
  ('75c989a2-065e-4b87-82ac-e6940984124f', (SELECT id FROM public.cars WHERE slug = 'hyundai-i20' LIMIT 1), 'Climatisation', 'Comfort'),
  ('fad52b4e-f829-4568-9935-2f1551824881', (SELECT id FROM public.cars WHERE slug = 'hyundai-i20' LIMIT 1), 'Assurance de base', 'Service'),
  ('716ef7fe-3654-4837-b9fd-06e134a8f6e4', (SELECT id FROM public.cars WHERE slug = 'hyundai-i20' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('c1b606f9-5f90-4b5a-b3dc-99f344e61f4f', (SELECT id FROM public.cars WHERE slug = 'hyundai-i20' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('44cdec16-99a1-4854-9d9c-22489a04dccd', (SELECT id FROM public.cars WHERE slug = 'hyundai-i20' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('f1e5ba9a-fcd4-4455-ba42-ab0633fbc53e', (SELECT id FROM public.cars WHERE slug = 'hyundai-i20' LIMIT 1), 'Coffre : 352 litres, soit deux grandes valises', 'Comfort'),
  ('4e32f128-67ce-4d15-a9a1-4772ba6407f8', (SELECT id FROM public.cars WHERE slug = 'seat-ibiza' LIMIT 1), 'Motorisation Essence', 'Performance'),
  ('0dbaf9e9-9bd7-4571-bc8d-bf14c8c6c24c', (SELECT id FROM public.cars WHERE slug = 'seat-ibiza' LIMIT 1), 'Climatisation', 'Comfort'),
  ('d06f1e15-e6a9-4095-9f0e-719bdd1d9658', (SELECT id FROM public.cars WHERE slug = 'seat-ibiza' LIMIT 1), 'Assurance de base', 'Service'),
  ('71bcfc43-d1c0-4aac-a936-fca13c54142c', (SELECT id FROM public.cars WHERE slug = 'seat-ibiza' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('c8e2b157-7626-428f-bc59-0956b32e9a56', (SELECT id FROM public.cars WHERE slug = 'seat-ibiza' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('6637c78f-79bb-463d-bf8e-fba2cb2b35c9', (SELECT id FROM public.cars WHERE slug = 'seat-ibiza' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('e2f887fc-ba1e-443d-b733-6203c763c10a', (SELECT id FROM public.cars WHERE slug = 'seat-ibiza' LIMIT 1), 'Coffre : 355 litres, soit deux grandes valises et des sacs', 'Comfort'),
  ('5537e525-38b4-4e3e-8738-28c95596e89e', (SELECT id FROM public.cars WHERE slug = 'citroen-c3' LIMIT 1), 'Climatisation', 'Comfort'),
  ('fc4ea9fd-8161-4e9b-af5c-3ee2fd4a21db', (SELECT id FROM public.cars WHERE slug = 'citroen-c3' LIMIT 1), 'Assurance de base', 'Service'),
  ('bcb84398-43e8-4da0-a158-07d9d728a566', (SELECT id FROM public.cars WHERE slug = 'citroen-c3' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('69169739-e181-4fd0-9b06-5d52c4b8cec1', (SELECT id FROM public.cars WHERE slug = 'citroen-c3' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('0ec61ab4-7905-45b7-b3d8-ea757570f9d4', (SELECT id FROM public.cars WHERE slug = 'citroen-c3' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('0993404a-931e-4f0e-ba4e-0f75b29edf04', (SELECT id FROM public.cars WHERE slug = 'citroen-c3' LIMIT 1), 'Coffre : 310 litres, soit de quoi loger deux valises moyennes et des sacs', 'Comfort'),
  ('86cd9926-c2f5-481a-8a3f-7372dec9e976', (SELECT id FROM public.cars WHERE slug = 'seat-arona' LIMIT 1), 'Climatisation', 'Comfort'),
  ('77b46745-1ed4-4ee5-9716-a37e08d1b245', (SELECT id FROM public.cars WHERE slug = 'seat-arona' LIMIT 1), 'Assurance de base', 'Service'),
  ('cafcbd12-c76f-4fe9-a3b8-5b1b955f195c', (SELECT id FROM public.cars WHERE slug = 'seat-arona' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('75200cf7-e2c0-4149-bef5-0a445b2a512e', (SELECT id FROM public.cars WHERE slug = 'seat-arona' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('f342bc69-ccb8-4beb-998f-0f4c9595cab8', (SELECT id FROM public.cars WHERE slug = 'seat-arona' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('252548c7-7eca-4536-bce9-5b46d3c4efc8', (SELECT id FROM public.cars WHERE slug = 'seat-arona' LIMIT 1), 'Coffre : 400 litres, un volume très correct pour un SUV compact', 'Comfort'),
  ('6fdc0e04-d2ff-4995-8657-59d4428c5b78', (SELECT id FROM public.cars WHERE slug = 'volkswagen-polo' LIMIT 1), 'Motorisation Essence', 'Performance'),
  ('267e0276-4c97-4e08-b069-335ec6a173a9', (SELECT id FROM public.cars WHERE slug = 'volkswagen-polo' LIMIT 1), 'Climatisation', 'Comfort'),
  ('3b4044fd-6fdd-4058-a9e8-c7edd70f7e28', (SELECT id FROM public.cars WHERE slug = 'volkswagen-polo' LIMIT 1), 'Assurance de base', 'Service'),
  ('9c26c468-9848-43e6-bc44-b04569ddd17d', (SELECT id FROM public.cars WHERE slug = 'volkswagen-polo' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('eac726b6-6e81-4071-807e-10e199a35538', (SELECT id FROM public.cars WHERE slug = 'volkswagen-polo' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('f576841b-0182-42e4-aebf-94b64ce15774', (SELECT id FROM public.cars WHERE slug = 'volkswagen-polo' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('904d3c91-9fa0-4913-83fb-22a0458b1183', (SELECT id FROM public.cars WHERE slug = 'volkswagen-polo' LIMIT 1), 'Coffre : 351 litres, soit deux valises moyennes et des sacs', 'Comfort'),
  ('bb549167-1f82-4142-a6dc-c7cfe5dc10ec', (SELECT id FROM public.cars WHERE slug = 'livan-x3-pro' LIMIT 1), 'Motorisation Essence', 'Performance'),
  ('1f63cb04-6b23-4fb0-8b4e-500f292ae71b', (SELECT id FROM public.cars WHERE slug = 'livan-x3-pro' LIMIT 1), 'Climatisation', 'Comfort'),
  ('35cbfa09-9f5d-4fc9-8c44-3cc2c6634238', (SELECT id FROM public.cars WHERE slug = 'livan-x3-pro' LIMIT 1), 'Assurance de base', 'Service'),
  ('96e802a5-7c44-47e9-a71d-f2ea46c51be5', (SELECT id FROM public.cars WHERE slug = 'livan-x3-pro' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('9b9e9032-3d29-44c9-b6cf-96be420edb6d', (SELECT id FROM public.cars WHERE slug = 'livan-x3-pro' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('28d693b6-bc92-4582-8142-3968ee8a6b90', (SELECT id FROM public.cars WHERE slug = 'livan-x3-pro' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('259ab055-d077-45f0-ba61-662ee1b68fd2', (SELECT id FROM public.cars WHERE slug = 'livan-x3-pro' LIMIT 1), 'Coffre : de quoi loger les bagages de quatre personnes pour un week-end ; le volume exact varie selon la version remise', 'Comfort'),
  ('9c57d8af-aa77-4d4a-a16b-dcf84896d9ee', (SELECT id FROM public.cars WHERE slug = 'suzuki-swift' LIMIT 1), 'Motorisation Essence', 'Performance'),
  ('b58cd1d3-c774-4080-8d58-1c704061c44c', (SELECT id FROM public.cars WHERE slug = 'suzuki-swift' LIMIT 1), 'Climatisation', 'Comfort'),
  ('b3b2aa9b-e34f-4108-a072-66bc5750c96f', (SELECT id FROM public.cars WHERE slug = 'suzuki-swift' LIMIT 1), 'Assurance de base', 'Service'),
  ('5711b066-5bfb-4d47-b85a-6e73a90ad417', (SELECT id FROM public.cars WHERE slug = 'suzuki-swift' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('078b109f-a1b0-4409-89fc-898a4dabb3af', (SELECT id FROM public.cars WHERE slug = 'suzuki-swift' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('19abfafe-c4b3-4932-8f7f-789c76deb84c', (SELECT id FROM public.cars WHERE slug = 'suzuki-swift' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('40a0da72-57c4-4638-9edd-065b50b4c45e', (SELECT id FROM public.cars WHERE slug = 'suzuki-swift' LIMIT 1), 'Coffre : environ 265 litres', 'Comfort'),
  ('eabc6bd0-3530-44d2-9dfc-c9561212d1b7', (SELECT id FROM public.cars WHERE slug = 'kia-picanto' LIMIT 1), 'Motorisation Essence', 'Performance'),
  ('dcb9fb6f-d857-47bf-b3cd-fc6949289c84', (SELECT id FROM public.cars WHERE slug = 'kia-picanto' LIMIT 1), 'Climatisation', 'Comfort'),
  ('2b15b5b7-f9bf-4937-a493-95fe235e6f90', (SELECT id FROM public.cars WHERE slug = 'kia-picanto' LIMIT 1), 'Assurance de base', 'Service'),
  ('547bba75-5d74-4908-9034-aba5a99714bd', (SELECT id FROM public.cars WHERE slug = 'kia-picanto' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('38f239c1-ae44-4c92-af2b-b0cad22fd4a4', (SELECT id FROM public.cars WHERE slug = 'kia-picanto' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('a5229f79-3bef-4bc0-a8ea-338a718f6ef3', (SELECT id FROM public.cars WHERE slug = 'kia-picanto' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('3c177a31-9bc0-433b-a5f5-88c8175d7997', (SELECT id FROM public.cars WHERE slug = 'kia-picanto' LIMIT 1), 'Coffre : environ 255 litres, et plus de 1 000 litres banquette rabattue', 'Comfort'),
  ('7ca7f8e6-8fcf-42ae-92f0-5aee96049a26', (SELECT id FROM public.cars WHERE slug = 'chevrolet-spark' LIMIT 1), 'Motorisation Essence', 'Performance'),
  ('b381a05c-e47f-41ed-b4ff-0fc4842e88cc', (SELECT id FROM public.cars WHERE slug = 'chevrolet-spark' LIMIT 1), 'Climatisation', 'Comfort'),
  ('0c2cad92-8fff-4e65-bf74-f82c106cd628', (SELECT id FROM public.cars WHERE slug = 'chevrolet-spark' LIMIT 1), 'Assurance de base', 'Service'),
  ('70adc859-6e90-4202-aa09-48e980727d03', (SELECT id FROM public.cars WHERE slug = 'chevrolet-spark' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('893dd51b-b0c4-4148-a9ad-4b25146baa43', (SELECT id FROM public.cars WHERE slug = 'chevrolet-spark' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('a9e16260-719c-4d2a-8c2b-838daae29933', (SELECT id FROM public.cars WHERE slug = 'chevrolet-spark' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('c98b9a68-a336-4876-971f-08abb03d28d9', (SELECT id FROM public.cars WHERE slug = 'chevrolet-spark' LIMIT 1), 'Coffre : environ 170 litres, de quoi loger quelques sacs et un petit bagage', 'Comfort'),
  ('b8e1f030-c2db-43fb-b5c6-6ca1e8548375', (SELECT id FROM public.cars WHERE slug = 'peugeot-208' LIMIT 1), 'Climatisation', 'Comfort'),
  ('dfc17568-742d-46ed-8e64-3fc36bd16f78', (SELECT id FROM public.cars WHERE slug = 'peugeot-208' LIMIT 1), 'Assurance de base', 'Service'),
  ('b896b658-6135-4cb4-af24-463aa7793555', (SELECT id FROM public.cars WHERE slug = 'peugeot-208' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('a418015f-b639-4e95-b17c-ffed2ce2c9fa', (SELECT id FROM public.cars WHERE slug = 'peugeot-208' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('9ec002bd-dc28-43b0-b081-52e991759b95', (SELECT id FROM public.cars WHERE slug = 'peugeot-208' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('15e60981-e5db-46c7-b4a3-3aea82c84195', (SELECT id FROM public.cars WHERE slug = 'peugeot-208' LIMIT 1), 'Coffre : 311 litres, un volume correct pour des bagages de week-end', 'Comfort'),
  ('7e755793-58e5-4da2-8843-7f57c66d3275', (SELECT id FROM public.cars WHERE slug = 'seat-leon' LIMIT 1), 'Climatisation', 'Comfort'),
  ('7c232f47-870e-43d8-9781-2ccb3e5faf7b', (SELECT id FROM public.cars WHERE slug = 'seat-leon' LIMIT 1), 'Assurance de base', 'Service'),
  ('a611559a-f9ae-4f48-91da-66a43259b5ff', (SELECT id FROM public.cars WHERE slug = 'seat-leon' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('25182653-8bf0-4edb-9903-cf6ff4f23abf', (SELECT id FROM public.cars WHERE slug = 'seat-leon' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('74f3e8f6-3ffb-4836-b7c3-387dec9d7ac2', (SELECT id FROM public.cars WHERE slug = 'seat-leon' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('4436ad68-9348-442e-9143-56d9763a3637', (SELECT id FROM public.cars WHERE slug = 'seat-leon' LIMIT 1), 'Coffre : 380 litres, un volume généreux pour une compacte', 'Comfort'),
  ('61f2263e-6145-4881-bb4f-995894daa162', (SELECT id FROM public.cars WHERE slug = 'renault-megane' LIMIT 1), 'Motorisation Essence', 'Performance'),
  ('31d9408f-b739-47e6-8b40-757bfd8f26ff', (SELECT id FROM public.cars WHERE slug = 'renault-megane' LIMIT 1), 'Climatisation', 'Comfort'),
  ('5391fd96-ff48-4fef-b882-ede02d4fbaa5', (SELECT id FROM public.cars WHERE slug = 'renault-megane' LIMIT 1), 'Assurance de base', 'Service'),
  ('806f3d71-3ed5-46d3-8c3c-ce94c48f96fe', (SELECT id FROM public.cars WHERE slug = 'renault-megane' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('7c0906c3-5d0b-48ce-9d13-8e02b4be4e49', (SELECT id FROM public.cars WHERE slug = 'renault-megane' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('a0e43d3f-8a18-4c87-91be-3be216c23ccc', (SELECT id FROM public.cars WHERE slug = 'renault-megane' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('17c11a82-6944-4dbd-a9a8-2484155328b2', (SELECT id FROM public.cars WHERE slug = 'renault-megane' LIMIT 1), 'Coffre : environ 384 litres', 'Comfort'),
  ('252077a0-3d86-4338-babd-c85b5d4db5e9', (SELECT id FROM public.cars WHERE slug = 'kia-kx1' LIMIT 1), 'Motorisation Essence', 'Performance'),
  ('1ede8a73-c462-4b3d-b06a-31b11c56b96d', (SELECT id FROM public.cars WHERE slug = 'kia-kx1' LIMIT 1), 'Climatisation', 'Comfort'),
  ('9d9faf13-0809-49e8-a63f-1189edfef3b5', (SELECT id FROM public.cars WHERE slug = 'kia-kx1' LIMIT 1), 'Assurance de base', 'Service'),
  ('55435ebd-f2bc-41ca-9a6c-7d513e20089a', (SELECT id FROM public.cars WHERE slug = 'kia-kx1' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('181eee20-532f-4835-a50e-bb90a2ef463b', (SELECT id FROM public.cars WHERE slug = 'kia-kx1' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('9c1a9718-8f53-40bb-bd49-963533dab6ad', (SELECT id FROM public.cars WHERE slug = 'kia-kx1' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('a95aedcf-4e2e-473e-a060-4a172f275569', (SELECT id FROM public.cars WHERE slug = 'kia-kx1' LIMIT 1), 'Coffre : de quoi loger les bagages de quatre personnes pour un week-end ; le volume exact varie selon la version remise', 'Comfort'),
  ('d8c6d030-cf9e-457a-9453-d28e588ad183', (SELECT id FROM public.cars WHERE slug = 'geely-coolray' LIMIT 1), 'Motorisation Essence', 'Performance'),
  ('faf17b12-7e81-4538-8d6a-b5d845bbba97', (SELECT id FROM public.cars WHERE slug = 'geely-coolray' LIMIT 1), 'Climatisation', 'Comfort'),
  ('be87ec83-98d4-4fcd-a485-93bf534f14d4', (SELECT id FROM public.cars WHERE slug = 'geely-coolray' LIMIT 1), 'Assurance de base', 'Service'),
  ('e5480bef-4afc-4629-9296-26ffe5e22822', (SELECT id FROM public.cars WHERE slug = 'geely-coolray' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('9d55f37d-bc2a-47f0-a996-9df8e09ca726', (SELECT id FROM public.cars WHERE slug = 'geely-coolray' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('2f4ae058-479e-4f3b-bdbf-13ea941da2c9', (SELECT id FROM public.cars WHERE slug = 'geely-coolray' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('53e24912-d75a-4c32-806b-fdf94f5fe774', (SELECT id FROM public.cars WHERE slug = 'geely-coolray' LIMIT 1), 'Coffre : de quoi loger les bagages de quatre personnes pour un week-end ; le volume exact varie selon la version remise', 'Comfort'),
  ('b2ed29dc-d842-44d2-961f-f0b2db454700', (SELECT id FROM public.cars WHERE slug = 'peugeot-partner-tepee' LIMIT 1), 'Climatisation', 'Comfort'),
  ('4a9f554f-e142-46d9-a139-4f6b004969fd', (SELECT id FROM public.cars WHERE slug = 'peugeot-partner-tepee' LIMIT 1), 'Assurance de base', 'Service'),
  ('5ec66547-d1c6-4b81-b6dd-e183d3598c31', (SELECT id FROM public.cars WHERE slug = 'peugeot-partner-tepee' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('dec95abe-daf5-4c8e-b853-6b48b82b09be', (SELECT id FROM public.cars WHERE slug = 'peugeot-partner-tepee' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('8045cb11-ced6-4956-9c3a-b6cfb2e516a3', (SELECT id FROM public.cars WHERE slug = 'peugeot-partner-tepee' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('2539ef51-4102-4fd0-923e-59dd1a29cb6b', (SELECT id FROM public.cars WHERE slug = 'peugeot-partner-tepee' LIMIT 1), 'Coffre : 505 litres jusqu’à la tablette arrière, et nettement plus banquette rabattue', 'Comfort'),
  ('7bca499c-cc0a-4ce7-9e39-dd6212a36678', (SELECT id FROM public.cars WHERE slug = 'volkswagen-bora' LIMIT 1), 'Motorisation Essence', 'Performance'),
  ('1491e397-1867-4094-9031-8a44e32d95c1', (SELECT id FROM public.cars WHERE slug = 'volkswagen-bora' LIMIT 1), 'Climatisation', 'Comfort'),
  ('60377545-b35c-4442-a7ab-66105ab11824', (SELECT id FROM public.cars WHERE slug = 'volkswagen-bora' LIMIT 1), 'Assurance de base', 'Service'),
  ('33fd7e53-fd74-49f3-a85b-2e106cc398a5', (SELECT id FROM public.cars WHERE slug = 'volkswagen-bora' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('98af7453-16d3-4788-a1fd-8d9e49b99b8e', (SELECT id FROM public.cars WHERE slug = 'volkswagen-bora' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('e66ea253-6e66-489c-979a-37a76a30c7a9', (SELECT id FROM public.cars WHERE slug = 'volkswagen-bora' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('2483e026-695b-400a-9414-5cfdca809195', (SELECT id FROM public.cars WHERE slug = 'volkswagen-bora' LIMIT 1), 'Coffre : de quoi loger les bagages de quatre personnes pour un week-end ; le volume exact varie selon la version remise', 'Comfort'),
  ('6d1717a1-b062-443b-a650-16c2e99a68d1', (SELECT id FROM public.cars WHERE slug = 'fiat-doblo' LIMIT 1), 'Climatisation', 'Comfort'),
  ('efd8d167-f969-4e3d-8849-d4e5dc4f523f', (SELECT id FROM public.cars WHERE slug = 'fiat-doblo' LIMIT 1), 'Assurance de base', 'Service'),
  ('a12289a0-e732-4274-9a3b-1a756f4b9c70', (SELECT id FROM public.cars WHERE slug = 'fiat-doblo' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('1dda2558-9483-4f2a-848a-1bccf00e61f9', (SELECT id FROM public.cars WHERE slug = 'fiat-doblo' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('b1d78fda-cb93-4313-8fc7-0b3fdd62210e', (SELECT id FROM public.cars WHERE slug = 'fiat-doblo' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('ef51a147-945e-4f6b-bc56-a215ef7e76b4', (SELECT id FROM public.cars WHERE slug = 'fiat-doblo' LIMIT 1), 'Coffre : plus de 700 litres, un volume de chargement très généreux', 'Comfort'),
  ('765a1953-7d9c-4961-bb95-925b0fee2749', (SELECT id FROM public.cars WHERE slug = 'fiat-tipo' LIMIT 1), 'Climatisation', 'Comfort'),
  ('7f2ba90f-e843-4eef-a68a-05694a1f42f5', (SELECT id FROM public.cars WHERE slug = 'fiat-tipo' LIMIT 1), 'Assurance de base', 'Service'),
  ('9944e4a6-7ba5-4345-9684-b3f0e6fdd9ba', (SELECT id FROM public.cars WHERE slug = 'fiat-tipo' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('1e5712fe-be28-4f66-9096-bfbe22f6a495', (SELECT id FROM public.cars WHERE slug = 'fiat-tipo' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('4c427b87-ee75-49ae-9ec8-0ca946ca7aef', (SELECT id FROM public.cars WHERE slug = 'fiat-tipo' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('22c01010-2ac2-49fc-a11f-5256c316e750', (SELECT id FROM public.cars WHERE slug = 'fiat-tipo' LIMIT 1), 'Coffre : environ 440 litres', 'Comfort'),
  ('21b63200-e6a4-4511-8f2f-f24abd5f37d6', (SELECT id FROM public.cars WHERE slug = 'kia-sportage' LIMIT 1), 'Climatisation', 'Comfort'),
  ('334c95d9-404a-417c-8d7a-726907ee9219', (SELECT id FROM public.cars WHERE slug = 'kia-sportage' LIMIT 1), 'Assurance de base', 'Service'),
  ('bd169ea5-4c82-4f3b-a6a2-9d6679455780', (SELECT id FROM public.cars WHERE slug = 'kia-sportage' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('338a0a9d-2e75-4c36-b28c-8b270c3febd6', (SELECT id FROM public.cars WHERE slug = 'kia-sportage' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('9a12e009-b734-4f90-b956-6cb77f2f6e9c', (SELECT id FROM public.cars WHERE slug = 'kia-sportage' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('ef5118c9-9ca4-4433-9dc7-8a160664e123', (SELECT id FROM public.cars WHERE slug = 'kia-sportage' LIMIT 1), 'Coffre : 543 litres environ, et plus de 1 800 litres banquette rabattue', 'Comfort'),
  ('28a19eb2-1899-4160-a47c-f7e35ed3e64e', (SELECT id FROM public.cars WHERE slug = 'skoda-kamiq' LIMIT 1), 'Climatisation', 'Comfort'),
  ('95f92730-9ff3-4704-9091-816fb8a90eed', (SELECT id FROM public.cars WHERE slug = 'skoda-kamiq' LIMIT 1), 'Assurance de base', 'Service'),
  ('0607baa5-d30f-491c-8141-46b0ada88a62', (SELECT id FROM public.cars WHERE slug = 'skoda-kamiq' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('d451c2fb-4f90-4899-8f0c-7fc9af86e751', (SELECT id FROM public.cars WHERE slug = 'skoda-kamiq' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('06c36bcf-b211-4fde-9038-4cf0deff25b3', (SELECT id FROM public.cars WHERE slug = 'skoda-kamiq' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('3e2c2dfb-e92d-47e6-9395-ccd40266bc1b', (SELECT id FROM public.cars WHERE slug = 'skoda-kamiq' LIMIT 1), 'Coffre : 400 litres, un des plus grands coffres des SUV compacts', 'Comfort'),
  ('f47a5e7c-8921-4c50-936d-9ba74377ee51', (SELECT id FROM public.cars WHERE slug = 'volkswagen-taigo' LIMIT 1), 'Climatisation', 'Comfort'),
  ('0d406271-685c-43c5-9678-840c1c61ccd5', (SELECT id FROM public.cars WHERE slug = 'volkswagen-taigo' LIMIT 1), 'Assurance de base', 'Service'),
  ('13573649-db88-4579-9cc6-ac101b30c248', (SELECT id FROM public.cars WHERE slug = 'volkswagen-taigo' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('aa3d186b-5956-409c-9427-315cfc14de96', (SELECT id FROM public.cars WHERE slug = 'volkswagen-taigo' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('fd6ec8ae-6b21-48a9-be66-f717ee2002e6', (SELECT id FROM public.cars WHERE slug = 'volkswagen-taigo' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('30975ad4-0cc6-4230-86ee-b78a6011fd2b', (SELECT id FROM public.cars WHERE slug = 'volkswagen-taigo' LIMIT 1), 'Coffre : 438 litres, un volume très généreux pour un SUV compact', 'Comfort'),
  ('54c3e4bb-dbb0-4675-a8e4-f3a5e9c4540c', (SELECT id FROM public.cars WHERE slug = 'jetta-vs5' LIMIT 1), 'Motorisation Essence', 'Performance'),
  ('2561be69-44ec-42d1-9d6f-cce868dd6153', (SELECT id FROM public.cars WHERE slug = 'jetta-vs5' LIMIT 1), 'Climatisation', 'Comfort'),
  ('350dc245-7608-4a69-8dff-ba309c2fd2c2', (SELECT id FROM public.cars WHERE slug = 'jetta-vs5' LIMIT 1), 'Assurance de base', 'Service'),
  ('94e19b01-4956-4e52-b0be-4bd1394c787b', (SELECT id FROM public.cars WHERE slug = 'jetta-vs5' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('ecf0530a-6144-4144-b2c0-4d4a0726de63', (SELECT id FROM public.cars WHERE slug = 'jetta-vs5' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('b0a6c8bf-6e3f-49d3-882e-1d290a4eeb94', (SELECT id FROM public.cars WHERE slug = 'jetta-vs5' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('0a62ea55-95f6-48bd-9c31-1073adfe9541', (SELECT id FROM public.cars WHERE slug = 'jetta-vs5' LIMIT 1), 'Coffre : de quoi loger les bagages de quatre personnes pour un week-end ; le volume exact varie selon la version remise', 'Comfort'),
  ('67619d60-48ba-4766-a04f-dd893c218678', (SELECT id FROM public.cars WHERE slug = 'opel-grandland' LIMIT 1), 'Climatisation', 'Comfort'),
  ('f1c72669-2591-441c-83a9-7daba020be99', (SELECT id FROM public.cars WHERE slug = 'opel-grandland' LIMIT 1), 'Assurance de base', 'Service'),
  ('a0bfac2f-9740-4e67-9d9d-b88c071a6780', (SELECT id FROM public.cars WHERE slug = 'opel-grandland' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('6501fd59-2a48-4d3e-be46-62902e970c8f', (SELECT id FROM public.cars WHERE slug = 'opel-grandland' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('bcbaf52c-33fe-42a0-aece-dee7b5a8792d', (SELECT id FROM public.cars WHERE slug = 'opel-grandland' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('ada161b8-d46e-42f7-8d1c-486393a07768', (SELECT id FROM public.cars WHERE slug = 'opel-grandland' LIMIT 1), 'Coffre : 514 litres environ, et plus de 1 600 litres banquette rabattue', 'Comfort'),
  ('bf815e76-1163-4aff-b498-5ead8fd177e4', (SELECT id FROM public.cars WHERE slug = 'peugeot-3008' LIMIT 1), 'Climatisation', 'Comfort'),
  ('307aa1bf-fbe9-4404-a03f-ef291e0177cf', (SELECT id FROM public.cars WHERE slug = 'peugeot-3008' LIMIT 1), 'Assurance de base', 'Service'),
  ('4aa4806c-c216-44dc-a34f-7e751ecf8ea5', (SELECT id FROM public.cars WHERE slug = 'peugeot-3008' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('3de62f27-0b9f-4dc5-964d-88885777d8c7', (SELECT id FROM public.cars WHERE slug = 'peugeot-3008' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('199262de-60ab-4d6c-bcc8-40c5bee6d0d6', (SELECT id FROM public.cars WHERE slug = 'peugeot-3008' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('60388fbe-a9f8-4cbd-8145-79170387884f', (SELECT id FROM public.cars WHERE slug = 'peugeot-3008' LIMIT 1), 'Coffre : 520 litres environ, et plus de 1 500 litres banquette rabattue', 'Comfort'),
  ('62d38f02-640a-44d2-909b-80f2e94cc91e', (SELECT id FROM public.cars WHERE slug = 'opel-mokka' LIMIT 1), 'Climatisation', 'Comfort'),
  ('99c6062f-4468-453f-9a57-11c945af561e', (SELECT id FROM public.cars WHERE slug = 'opel-mokka' LIMIT 1), 'Assurance de base', 'Service'),
  ('4228e935-d88e-4d76-a976-63a682cce30a', (SELECT id FROM public.cars WHERE slug = 'opel-mokka' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('3a8f29cb-8c61-4f92-80c6-ec402885cac7', (SELECT id FROM public.cars WHERE slug = 'opel-mokka' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('95d386c4-a048-421a-b988-82a1e2b22703', (SELECT id FROM public.cars WHERE slug = 'opel-mokka' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('e5fb08b3-9c65-4068-a6c0-e99e14ed1778', (SELECT id FROM public.cars WHERE slug = 'opel-mokka' LIMIT 1), 'Coffre : environ 350 litres', 'Comfort'),
  ('08a1d780-c736-4ba2-97b3-489855356fee', (SELECT id FROM public.cars WHERE slug = 'audi-a1' LIMIT 1), 'Climatisation', 'Comfort'),
  ('c459f355-4d4e-48b8-a2f3-217af1f48662', (SELECT id FROM public.cars WHERE slug = 'audi-a1' LIMIT 1), 'Assurance de base', 'Service'),
  ('5542028a-4895-4588-b756-80ad0c8dfab0', (SELECT id FROM public.cars WHERE slug = 'audi-a1' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('2e50e918-321b-406c-8729-8f01ca7891f1', (SELECT id FROM public.cars WHERE slug = 'audi-a1' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('3a23e06a-1d16-4c3e-9cec-5caf4b299112', (SELECT id FROM public.cars WHERE slug = 'audi-a1' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('8a5429ff-47c8-4440-bdaa-a5de4aa08457', (SELECT id FROM public.cars WHERE slug = 'audi-a1' LIMIT 1), 'Coffre : environ 335 litres', 'Comfort'),
  ('de1177fb-215c-484d-8eb4-01bcdee579da', (SELECT id FROM public.cars WHERE slug = 'volkswagen-passat' LIMIT 1), 'Climatisation', 'Comfort'),
  ('9404fedc-b1e0-4d56-9e7c-b2689191d0a5', (SELECT id FROM public.cars WHERE slug = 'volkswagen-passat' LIMIT 1), 'Assurance de base', 'Service'),
  ('a4cb7e18-efbe-409a-83cb-6abef690022d', (SELECT id FROM public.cars WHERE slug = 'volkswagen-passat' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('68b15650-7494-4090-bfe4-675b55391efe', (SELECT id FROM public.cars WHERE slug = 'volkswagen-passat' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('833e507a-7ef2-4a12-b2ab-539d597e4bc4', (SELECT id FROM public.cars WHERE slug = 'volkswagen-passat' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('a9c66036-e03f-4033-ab54-1c71df63ca47', (SELECT id FROM public.cars WHERE slug = 'volkswagen-passat' LIMIT 1), 'Coffre : environ 586 litres', 'Comfort'),
  ('fc2ea92b-c1df-4022-9fdc-a9c656291bea', (SELECT id FROM public.cars WHERE slug = 'volkswagen-t-cross' LIMIT 1), 'Climatisation', 'Comfort'),
  ('6fdf49c4-d667-4b5e-8313-0fa37a2c04fc', (SELECT id FROM public.cars WHERE slug = 'volkswagen-t-cross' LIMIT 1), 'Assurance de base', 'Service'),
  ('3710a7a1-2aed-4a84-9503-dbbba553709a', (SELECT id FROM public.cars WHERE slug = 'volkswagen-t-cross' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('697c15b3-29f5-4bfa-af2d-07978b9f25e7', (SELECT id FROM public.cars WHERE slug = 'volkswagen-t-cross' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('72f5601a-76cb-4676-a6e7-59293b7e6a39', (SELECT id FROM public.cars WHERE slug = 'volkswagen-t-cross' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('1bc7d1d5-b9c3-4de5-883f-df8e2db102bc', (SELECT id FROM public.cars WHERE slug = 'volkswagen-t-cross' LIMIT 1), 'Coffre : environ 385 litres, avec une banquette arrière coulissante qui permet d’arbitrer entre place pour les bagages et place pour les passagers', 'Comfort'),
  ('4d4451d0-3f8d-464e-96e8-839d92bf3142', (SELECT id FROM public.cars WHERE slug = 'volkswagen-t-roc' LIMIT 1), 'Climatisation', 'Comfort'),
  ('a3054f76-b024-4c40-960d-4b823202cf7a', (SELECT id FROM public.cars WHERE slug = 'volkswagen-t-roc' LIMIT 1), 'Assurance de base', 'Service'),
  ('493d1571-e31f-4f3e-be04-d00ed3575c89', (SELECT id FROM public.cars WHERE slug = 'volkswagen-t-roc' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('035435f9-eac9-4488-895d-22da40983736', (SELECT id FROM public.cars WHERE slug = 'volkswagen-t-roc' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('dd60f8c5-34b0-4b35-9f69-9eee9d15dd2f', (SELECT id FROM public.cars WHERE slug = 'volkswagen-t-roc' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('b0c48272-e568-4af8-a936-9f9e0aba2b52', (SELECT id FROM public.cars WHERE slug = 'volkswagen-t-roc' LIMIT 1), 'Coffre : environ 445 litres, soit un volume confortable pour quatre valises moyennes', 'Comfort'),
  ('e1c8a98b-8ee3-420b-83ea-1eba257125a1', (SELECT id FROM public.cars WHERE slug = 'volkswagen-taos' LIMIT 1), 'Motorisation Essence', 'Performance'),
  ('a9bead01-5b50-44ea-b889-25587c8a128f', (SELECT id FROM public.cars WHERE slug = 'volkswagen-taos' LIMIT 1), 'Climatisation', 'Comfort'),
  ('8faacb30-a44b-4607-8b40-74f92adb3a3f', (SELECT id FROM public.cars WHERE slug = 'volkswagen-taos' LIMIT 1), 'Assurance de base', 'Service'),
  ('aff41ccb-1bbf-4091-bcd6-13df738a2651', (SELECT id FROM public.cars WHERE slug = 'volkswagen-taos' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('54f36924-7205-473f-88c8-14c8fb90c363', (SELECT id FROM public.cars WHERE slug = 'volkswagen-taos' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('0dd5cffa-f9af-431e-b644-1032df604815', (SELECT id FROM public.cars WHERE slug = 'volkswagen-taos' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('cd34c462-f36a-48f4-8f20-bb80887587ce', (SELECT id FROM public.cars WHERE slug = 'volkswagen-taos' LIMIT 1), 'Coffre : volume généreux pour la catégorie, adapté aux valises d’une famille ; il varie selon la version et le marché, d’où l’absence de chiffre précis ici', 'Comfort'),
  ('1b9bd866-66b9-47d4-8913-5bed9ee8bbe7', (SELECT id FROM public.cars WHERE slug = 'skoda-octavia' LIMIT 1), 'Climatisation', 'Comfort'),
  ('af1ed5db-2693-4e3d-b4d2-cbbfb5e11ba2', (SELECT id FROM public.cars WHERE slug = 'skoda-octavia' LIMIT 1), 'Assurance de base', 'Service'),
  ('7c22374c-1ef0-4b66-abbd-c38f235a0d8a', (SELECT id FROM public.cars WHERE slug = 'skoda-octavia' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('8e4a4e23-779f-42da-b927-473f8529b9d1', (SELECT id FROM public.cars WHERE slug = 'skoda-octavia' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('eae3d43f-57e9-46d1-8764-5aee823eb9ac', (SELECT id FROM public.cars WHERE slug = 'skoda-octavia' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('13fba0e4-4c66-446b-808e-7530174d71a9', (SELECT id FROM public.cars WHERE slug = 'skoda-octavia' LIMIT 1), 'Coffre : environ 600 litres, soit près de quatre grandes valises', 'Comfort'),
  ('3879d1d5-e8a5-4b4a-859d-7e9b0abc3cdb', (SELECT id FROM public.cars WHERE slug = 'audi-a3' LIMIT 1), 'Climatisation', 'Comfort'),
  ('1bd8bdf3-c085-406a-990c-6d65d0cd68d8', (SELECT id FROM public.cars WHERE slug = 'audi-a3' LIMIT 1), 'Assurance de base', 'Service'),
  ('9216a803-5e6d-450e-98b1-5c454b1a0f5a', (SELECT id FROM public.cars WHERE slug = 'audi-a3' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('9f8ced33-a1c2-43e3-bb4a-ee072eb2eec2', (SELECT id FROM public.cars WHERE slug = 'audi-a3' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('dcce6ad1-efef-4686-972c-99db695924cf', (SELECT id FROM public.cars WHERE slug = 'audi-a3' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('1b8c2d0a-b0fe-46e6-8219-f13ef8f9550a', (SELECT id FROM public.cars WHERE slug = 'audi-a3' LIMIT 1), 'Coffre : environ 380 litres en version Sportback (5 portes)', 'Comfort'),
  ('c2397e42-6168-4e8e-8909-db705355720c', (SELECT id FROM public.cars WHERE slug = 'audi-q2' LIMIT 1), 'Climatisation', 'Comfort'),
  ('5f352f8d-0b64-43ae-91b8-8e746f088919', (SELECT id FROM public.cars WHERE slug = 'audi-q2' LIMIT 1), 'Assurance de base', 'Service'),
  ('7338ae87-964b-41a8-9cbd-0e35aeaffbcc', (SELECT id FROM public.cars WHERE slug = 'audi-q2' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('d316b765-847e-4991-b34e-bad87f415819', (SELECT id FROM public.cars WHERE slug = 'audi-q2' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('7e026a6e-9e39-4141-a3e7-50f554ae460a', (SELECT id FROM public.cars WHERE slug = 'audi-q2' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('3c71f2a2-6c96-4ae9-9adc-29060fb406db', (SELECT id FROM public.cars WHERE slug = 'audi-q2' LIMIT 1), 'Coffre : environ 405 litres, soit un volume correct pour deux à trois valises', 'Comfort'),
  ('15a8965a-e4c3-44f1-a919-0cbfea083787', (SELECT id FROM public.cars WHERE slug = 'jetour-t2' LIMIT 1), 'Motorisation Essence', 'Performance'),
  ('0ec88491-f906-458d-9247-5d25ba179323', (SELECT id FROM public.cars WHERE slug = 'jetour-t2' LIMIT 1), 'Climatisation', 'Comfort'),
  ('7b230ff5-667c-4f60-beb2-d746c4af632c', (SELECT id FROM public.cars WHERE slug = 'jetour-t2' LIMIT 1), 'Assurance de base', 'Service'),
  ('0ed82c0f-b0ec-4142-bb24-87dbb4910965', (SELECT id FROM public.cars WHERE slug = 'jetour-t2' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('896978dd-f96e-42a8-af42-b5c486ace2d0', (SELECT id FROM public.cars WHERE slug = 'jetour-t2' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('2ed265de-8a92-4aa5-9a82-3f3d8fee2924', (SELECT id FROM public.cars WHERE slug = 'jetour-t2' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('a1f8d2e1-79a6-42c6-a071-3dc3f618f1c9', (SELECT id FROM public.cars WHERE slug = 'jetour-t2' LIMIT 1), 'Coffre : volume important, qui varie selon la version et la configuration des sièges ; la forme carrée du coffre facilite le chargement', 'Comfort'),
  ('7f8d9df9-f401-4422-a7a3-8255cbdb767f', (SELECT id FROM public.cars WHERE slug = 'bmw-serie-2' LIMIT 1), 'Motorisation Diesel', 'Performance'),
  ('b832abd2-3c92-4100-b980-943535534185', (SELECT id FROM public.cars WHERE slug = 'bmw-serie-2' LIMIT 1), 'Climatisation', 'Comfort'),
  ('f9498848-ec8d-4e71-819c-7d48c83d0e53', (SELECT id FROM public.cars WHERE slug = 'bmw-serie-2' LIMIT 1), 'Assurance de base', 'Service'),
  ('98f8b455-5891-44ae-9f78-d51c219b141b', (SELECT id FROM public.cars WHERE slug = 'bmw-serie-2' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('2442e4e6-67fc-4bb8-a8be-de320d38f29f', (SELECT id FROM public.cars WHERE slug = 'bmw-serie-2' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('fa7adad0-1560-4b1e-aaae-6427ec72aace', (SELECT id FROM public.cars WHERE slug = 'bmw-serie-2' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('b9b17d24-1ed1-4a66-af1e-1bf06a8cf292', (SELECT id FROM public.cars WHERE slug = 'bmw-serie-2' LIMIT 1), 'Coffre : le volume varie selon la carrosserie de la Série 2 ; demandez-nous la version disponible si vos bagages sont nombreux', 'Comfort'),
  ('a4e96f6b-d046-4ba7-aa29-1c67c283b242', (SELECT id FROM public.cars WHERE slug = 'porsche-macan' LIMIT 1), 'Motorisation Essence', 'Performance'),
  ('a9973107-5d8f-426e-b22b-7cc5b45188eb', (SELECT id FROM public.cars WHERE slug = 'porsche-macan' LIMIT 1), 'Climatisation', 'Comfort'),
  ('f1c2c70c-c512-4b54-b86e-7570b3d60999', (SELECT id FROM public.cars WHERE slug = 'porsche-macan' LIMIT 1), 'Assurance de base', 'Service'),
  ('3863054f-bfda-4f26-9e36-fecef749f7ee', (SELECT id FROM public.cars WHERE slug = 'porsche-macan' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('fa761c0f-22a9-4b93-9b6b-208d570fafb4', (SELECT id FROM public.cars WHERE slug = 'porsche-macan' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('05aa7b45-4681-4ca6-bb89-a3a3697c08b9', (SELECT id FROM public.cars WHERE slug = 'porsche-macan' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('5f3ae5b2-8d27-4fde-9337-55cbbe64c9f2', (SELECT id FROM public.cars WHERE slug = 'porsche-macan' LIMIT 1), 'Coffre : environ 488 litres', 'Comfort'),
  ('75fa43c9-4f65-4b78-b399-60dff4063091', (SELECT id FROM public.cars WHERE slug = 'bmw-serie-3' LIMIT 1), 'Motorisation Diesel', 'Performance'),
  ('05d7a3fd-3246-4645-97b9-04f566542568', (SELECT id FROM public.cars WHERE slug = 'bmw-serie-3' LIMIT 1), 'Climatisation', 'Comfort'),
  ('0446ec00-3ce1-44e9-8d24-765b6d2a9b61', (SELECT id FROM public.cars WHERE slug = 'bmw-serie-3' LIMIT 1), 'Assurance de base', 'Service'),
  ('5b8d0fdc-91ab-4951-95da-ef2b0c23957d', (SELECT id FROM public.cars WHERE slug = 'bmw-serie-3' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('69021f29-e2e7-41b0-b7b4-2727f55834b8', (SELECT id FROM public.cars WHERE slug = 'bmw-serie-3' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('94203d58-48d5-4291-aa33-20fb93ea4931', (SELECT id FROM public.cars WHERE slug = 'bmw-serie-3' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('d41f38c7-696f-481c-bac5-78f5ff1f70c2', (SELECT id FROM public.cars WHERE slug = 'bmw-serie-3' LIMIT 1), 'Coffre : environ 480 litres', 'Comfort'),
  ('f247e5b2-6678-43f1-8233-7d5131f4f823', (SELECT id FROM public.cars WHERE slug = 'bmw-x1' LIMIT 1), 'Climatisation', 'Comfort'),
  ('6661081e-4419-4e4a-94ba-d2ba57da28fb', (SELECT id FROM public.cars WHERE slug = 'bmw-x1' LIMIT 1), 'Assurance de base', 'Service'),
  ('ba604ed8-951a-4d10-aa8c-f6f1ef9f0203', (SELECT id FROM public.cars WHERE slug = 'bmw-x1' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('cf2bb106-9395-428d-83e4-8af52e199abd', (SELECT id FROM public.cars WHERE slug = 'bmw-x1' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('076183e9-6172-4732-8075-9d4b4686a833', (SELECT id FROM public.cars WHERE slug = 'bmw-x1' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('438b9ff9-90f8-473d-bff1-92f44571861b', (SELECT id FROM public.cars WHERE slug = 'bmw-x1' LIMIT 1), 'Coffre : environ 540 litres dans la génération récente', 'Comfort'),
  ('ff4354f2-a066-4435-bf14-b1b71323a7b8', (SELECT id FROM public.cars WHERE slug = 'mercedes-classe-e' LIMIT 1), 'Climatisation', 'Comfort'),
  ('56be27f4-6e32-43c8-b536-0a7cdd5dfcff', (SELECT id FROM public.cars WHERE slug = 'mercedes-classe-e' LIMIT 1), 'Assurance de base', 'Service'),
  ('139acf36-4079-4772-93b5-041b3defccd5', (SELECT id FROM public.cars WHERE slug = 'mercedes-classe-e' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('3393213f-270e-4ad7-a6b4-656171be8d3e', (SELECT id FROM public.cars WHERE slug = 'mercedes-classe-e' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('16306fb8-b741-4956-89d9-6484c4eb74f2', (SELECT id FROM public.cars WHERE slug = 'mercedes-classe-e' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('e17d0703-1fb7-40e7-b650-061cae8ced83', (SELECT id FROM public.cars WHERE slug = 'mercedes-classe-e' LIMIT 1), 'Coffre : environ 540 litres', 'Comfort'),
  ('3dcca571-13a6-4495-a711-4da568a450ef', (SELECT id FROM public.cars WHERE slug = 'bmw-x3' LIMIT 1), 'Climatisation', 'Comfort'),
  ('d25c1ab9-b297-4f0d-8fcb-0ec46fb5cc42', (SELECT id FROM public.cars WHERE slug = 'bmw-x3' LIMIT 1), 'Assurance de base', 'Service'),
  ('c346ebdb-a79b-4f23-9901-21a5d0639613', (SELECT id FROM public.cars WHERE slug = 'bmw-x3' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('1a42e568-2bce-424d-a1a1-8634e8881849', (SELECT id FROM public.cars WHERE slug = 'bmw-x3' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('15eb182d-4a49-4803-aeec-dda1fbe20d44', (SELECT id FROM public.cars WHERE slug = 'bmw-x3' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('b5cbad2e-d18c-4534-b765-fc7d38cc84a4', (SELECT id FROM public.cars WHERE slug = 'bmw-x3' LIMIT 1), 'Coffre : environ 550 litres', 'Comfort'),
  ('07475717-0e67-486a-8cb8-84004d6246bf', (SELECT id FROM public.cars WHERE slug = 'dodge-charger' LIMIT 1), 'Motorisation Essence', 'Performance'),
  ('28327935-d0e2-49c6-a3a2-746f66ec8a7d', (SELECT id FROM public.cars WHERE slug = 'dodge-charger' LIMIT 1), 'Climatisation', 'Comfort'),
  ('856ca10f-443b-4e62-b308-817440ba031d', (SELECT id FROM public.cars WHERE slug = 'dodge-charger' LIMIT 1), 'Assurance de base', 'Service'),
  ('1fc631a3-7186-4672-9652-eafd2aa613b7', (SELECT id FROM public.cars WHERE slug = 'dodge-charger' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('e250320c-57f2-48a0-a73b-f7ec5ef47d8a', (SELECT id FROM public.cars WHERE slug = 'dodge-charger' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('b8424c0b-14da-4c3c-ba3e-fbb1d5fa342d', (SELECT id FROM public.cars WHERE slug = 'dodge-charger' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('1ac6ad51-f8c0-4a18-ae89-8a2b70691238', (SELECT id FROM public.cars WHERE slug = 'dodge-charger' LIMIT 1), 'Coffre : environ 468 litres', 'Comfort'),
  ('71c9830e-927f-420d-b2ae-a9fbc47e412e', (SELECT id FROM public.cars WHERE slug = 'volkswagen-golf-8-r' LIMIT 1), 'Motorisation Essence', 'Performance'),
  ('e0a17b6b-4804-44fa-a6fb-e156bd1d3633', (SELECT id FROM public.cars WHERE slug = 'volkswagen-golf-8-r' LIMIT 1), 'Climatisation', 'Comfort'),
  ('f0a51459-4885-4d4b-8f8c-f0dabd3d79c9', (SELECT id FROM public.cars WHERE slug = 'volkswagen-golf-8-r' LIMIT 1), 'Assurance de base', 'Service'),
  ('e870fa40-5f96-40e4-9afb-4f076bcb5417', (SELECT id FROM public.cars WHERE slug = 'volkswagen-golf-8-r' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('ce2024ce-1591-4243-8222-5dc05363db4d', (SELECT id FROM public.cars WHERE slug = 'volkswagen-golf-8-r' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('56b97195-c0fa-452d-8168-9777e1435717', (SELECT id FROM public.cars WHERE slug = 'volkswagen-golf-8-r' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('7da13e22-fdef-45d1-864d-9d7054dccd5c', (SELECT id FROM public.cars WHERE slug = 'volkswagen-golf-8-r' LIMIT 1), 'Coffre : environ 380 litres', 'Comfort'),
  ('786aab30-38b6-41d3-9d93-857ae017f3c4', (SELECT id FROM public.cars WHERE slug = 'bmw-x4' LIMIT 1), 'Climatisation', 'Comfort'),
  ('da8623df-58b8-47fe-8400-43d06e99f31b', (SELECT id FROM public.cars WHERE slug = 'bmw-x4' LIMIT 1), 'Assurance de base', 'Service'),
  ('b526db0c-2fa8-4eab-bc32-4a640cd7ff1d', (SELECT id FROM public.cars WHERE slug = 'bmw-x4' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('179b6385-144d-447b-8526-a9ff51f7ab65', (SELECT id FROM public.cars WHERE slug = 'bmw-x4' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('115a04c2-0b5a-45d9-b8df-3c2da7c8d137', (SELECT id FROM public.cars WHERE slug = 'bmw-x4' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('8d4ff051-13ef-468d-beb4-216823cd5c9a', (SELECT id FROM public.cars WHERE slug = 'bmw-x4' LIMIT 1), 'Coffre : environ 525 litres', 'Comfort'),
  ('0c8d35fa-d92f-4949-ba2f-c475aaa7049d', (SELECT id FROM public.cars WHERE slug = 'audi-rs3' LIMIT 1), 'Motorisation Essence', 'Performance'),
  ('0ec3eb6d-9562-40fd-8300-285a4199f120', (SELECT id FROM public.cars WHERE slug = 'audi-rs3' LIMIT 1), 'Climatisation', 'Comfort'),
  ('632ace73-fa04-43f7-b9b4-439fd9bd4163', (SELECT id FROM public.cars WHERE slug = 'audi-rs3' LIMIT 1), 'Assurance de base', 'Service'),
  ('636175f3-90c7-4234-a006-68d53ae66dbc', (SELECT id FROM public.cars WHERE slug = 'audi-rs3' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('5a38674e-ac77-4492-bc49-f8a0af461d72', (SELECT id FROM public.cars WHERE slug = 'audi-rs3' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('cc9afbbc-9bcf-419d-a54e-771c53267abf', (SELECT id FROM public.cars WHERE slug = 'audi-rs3' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('e2ed4c1e-ca73-45c6-9b1c-e167af79da64', (SELECT id FROM public.cars WHERE slug = 'audi-rs3' LIMIT 1), 'Coffre : environ 380 litres en Sportback', 'Comfort'),
  ('9a8ed5b4-050e-4e6b-a5c9-6e5ad5983991', (SELECT id FROM public.cars WHERE slug = 'dodge-challenger' LIMIT 1), 'Motorisation Essence', 'Performance'),
  ('d2cd22c4-3efc-43da-9354-1e909f0f8b47', (SELECT id FROM public.cars WHERE slug = 'dodge-challenger' LIMIT 1), 'Climatisation', 'Comfort'),
  ('924da672-485f-4842-a5c7-afbba85aaac0', (SELECT id FROM public.cars WHERE slug = 'dodge-challenger' LIMIT 1), 'Assurance de base', 'Service'),
  ('4e29ab6c-4159-4fee-ad7b-6653c98a5d74', (SELECT id FROM public.cars WHERE slug = 'dodge-challenger' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('edca2cbe-22e1-4427-9915-88f463b56e52', (SELECT id FROM public.cars WHERE slug = 'dodge-challenger' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('344ae5ea-dc34-4e80-9776-507f1d842e4b', (SELECT id FROM public.cars WHERE slug = 'dodge-challenger' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('0656cc51-6d0a-4896-abde-6a416de2ea34', (SELECT id FROM public.cars WHERE slug = 'dodge-challenger' LIMIT 1), 'Coffre : environ 459 litres', 'Comfort'),
  ('6c469d94-be23-4e4f-8092-ebf042b4d76c', (SELECT id FROM public.cars WHERE slug = 'mercedes-glc' LIMIT 1), 'Motorisation Diesel', 'Performance'),
  ('1cf41731-3604-4d70-9cf2-baa7f120d562', (SELECT id FROM public.cars WHERE slug = 'mercedes-glc' LIMIT 1), 'Climatisation', 'Comfort'),
  ('b918b719-5f33-49ce-9a24-7e4957abf7c5', (SELECT id FROM public.cars WHERE slug = 'mercedes-glc' LIMIT 1), 'Assurance de base', 'Service'),
  ('5cdbfa8b-3ce5-410d-baba-38e07194c545', (SELECT id FROM public.cars WHERE slug = 'mercedes-glc' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('c2340a4b-690a-4b7a-a56f-1cdc5cdcfa38', (SELECT id FROM public.cars WHERE slug = 'mercedes-glc' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('21ae1c8f-2ad9-40a2-b5ce-633b76d7ac7e', (SELECT id FROM public.cars WHERE slug = 'mercedes-glc' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('fa4e218d-1e0d-4742-a3fc-4648752bf38d', (SELECT id FROM public.cars WHERE slug = 'mercedes-glc' LIMIT 1), 'Coffre : environ 600 litres', 'Comfort'),
  ('d4987e6a-3941-4526-8b3b-5520aec6840e', (SELECT id FROM public.cars WHERE slug = 'range-rover-sport' LIMIT 1), 'Climatisation', 'Comfort'),
  ('e54def92-b54d-4b3b-8b15-7fafd86359eb', (SELECT id FROM public.cars WHERE slug = 'range-rover-sport' LIMIT 1), 'Assurance de base', 'Service'),
  ('c3f0d8c6-68c6-46e9-afdd-3d8f40caf36a', (SELECT id FROM public.cars WHERE slug = 'range-rover-sport' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('96d49964-c8e9-4e46-a550-615dab81db66', (SELECT id FROM public.cars WHERE slug = 'range-rover-sport' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('4169bf0d-a585-469d-97b0-80c8caec3cf7', (SELECT id FROM public.cars WHERE slug = 'range-rover-sport' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('f62efdb2-483f-499c-9f2b-04f6fe04d8f8', (SELECT id FROM public.cars WHERE slug = 'range-rover-sport' LIMIT 1), 'Coffre : environ 647 litres', 'Comfort'),
  ('0de9c30c-d5a8-445b-a19a-c4ea9e75f935', (SELECT id FROM public.cars WHERE slug = 'bmw-serie-5' LIMIT 1), 'Climatisation', 'Comfort'),
  ('ae5fea0f-c6f1-48c9-97d1-45ea8a2efb88', (SELECT id FROM public.cars WHERE slug = 'bmw-serie-5' LIMIT 1), 'Assurance de base', 'Service'),
  ('af39aaf9-e309-4a3c-8845-3da115562296', (SELECT id FROM public.cars WHERE slug = 'bmw-serie-5' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('17e9d37a-d710-454e-b212-3b872025f899', (SELECT id FROM public.cars WHERE slug = 'bmw-serie-5' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('6862a1e8-ae75-466f-8744-9da2e4404078', (SELECT id FROM public.cars WHERE slug = 'bmw-serie-5' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('f112050c-e5e3-4ee7-80e6-52f480343d7a', (SELECT id FROM public.cars WHERE slug = 'bmw-serie-5' LIMIT 1), 'Coffre : environ 520 litres', 'Comfort'),
  ('15e87276-09cd-4a01-a106-8961739ebc37', (SELECT id FROM public.cars WHERE slug = 'audi-rs-q3' LIMIT 1), 'Motorisation Essence', 'Performance'),
  ('fd744716-c5fd-4afe-bfae-6c1d2b572425', (SELECT id FROM public.cars WHERE slug = 'audi-rs-q3' LIMIT 1), 'Climatisation', 'Comfort'),
  ('a28c88a5-dcc8-4fea-b83c-bb973e79b8e7', (SELECT id FROM public.cars WHERE slug = 'audi-rs-q3' LIMIT 1), 'Assurance de base', 'Service'),
  ('bb42c1db-41cd-44d6-81ee-7d49cfdc83ef', (SELECT id FROM public.cars WHERE slug = 'audi-rs-q3' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('b55240a6-cfbf-4e84-9a24-bd7d0b95285e', (SELECT id FROM public.cars WHERE slug = 'audi-rs-q3' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('6f935936-9625-4b1d-9595-1d36323bd63a', (SELECT id FROM public.cars WHERE slug = 'audi-rs-q3' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('5e4dff4c-a75a-4018-af5a-e3771fbde876', (SELECT id FROM public.cars WHERE slug = 'audi-rs-q3' LIMIT 1), 'Coffre : environ 530 litres en SUV, moins en version Sportback', 'Comfort'),
  ('b64754e5-1fdc-4466-aa06-9fd7fc8d60aa', (SELECT id FROM public.cars WHERE slug = 'bmw-x5' LIMIT 1), 'Climatisation', 'Comfort'),
  ('94298066-9071-47b3-9897-3c6345adf375', (SELECT id FROM public.cars WHERE slug = 'bmw-x5' LIMIT 1), 'Assurance de base', 'Service'),
  ('c7b6fddf-cc3a-471b-a80d-86c71093b982', (SELECT id FROM public.cars WHERE slug = 'bmw-x5' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('df905e7c-d5f3-4f6d-b414-5c84808b6833', (SELECT id FROM public.cars WHERE slug = 'bmw-x5' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('517398dc-b105-44b1-a62f-87664fef6807', (SELECT id FROM public.cars WHERE slug = 'bmw-x5' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('2380c0fa-789a-4c83-a4bb-431fa6d06e4e', (SELECT id FROM public.cars WHERE slug = 'bmw-x5' LIMIT 1), 'Coffre : environ 650 litres', 'Comfort'),
  ('a58170c5-81b2-4948-b35f-b52a5af3262d', (SELECT id FROM public.cars WHERE slug = 'mercedes-gls' LIMIT 1), 'Climatisation', 'Comfort'),
  ('6ff50932-d6fd-4d6d-a8a2-c692b6d9d242', (SELECT id FROM public.cars WHERE slug = 'mercedes-gls' LIMIT 1), 'Assurance de base', 'Service'),
  ('f2484d2e-1ff7-404c-a20b-c5f5d63a239e', (SELECT id FROM public.cars WHERE slug = 'mercedes-gls' LIMIT 1), 'Kilométrage illimité dès 3 jours', 'Service'),
  ('1f695964-719d-492a-9155-a40743ad5fec', (SELECT id FROM public.cars WHERE slug = 'mercedes-gls' LIMIT 1), 'Remise à l’aéroport ou en agence', 'Service'),
  ('f007f16f-cdde-4754-a648-a1ebcf882c52', (SELECT id FROM public.cars WHERE slug = 'mercedes-gls' LIMIT 1), 'Support 7j/7 pendant la location', 'Service'),
  ('06e886a1-1a40-4bd5-a074-2706a7f6972d', (SELECT id FROM public.cars WHERE slug = 'mercedes-gls' LIMIT 1), 'Coffre : environ 890 litres en configuration cinq places, environ 355 litres avec les sept places utilisées', 'Comfort')
ON CONFLICT (id) DO NOTHING;
