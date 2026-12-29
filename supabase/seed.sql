-- ============================================================
-- YAMANO Real Estate — Default Listings Seed (6 عقارات افتراضية)
-- شغّله بعد schema.sql في: Supabase Dashboard > SQL Editor > Run
-- ============================================================

insert into public.listings
  (id, title, deal, status, type, area, city, address, floor, furnished, price, size, rooms, baths, image, images, features, description, i18n, created_at)
values
(
  101,
  'فيلا مودرن بمسبح خاص وتصميم عصري',
  'sale', 'available', 'فيلا', 'أنفا', 'الدار البيضاء',
  'شارع الأمير عبد القادر', '', 'unfurnished',
  3450000, 420, 5, 6,
  'images/hero-villa.jpg',
  '["images/hero-villa.jpg","images/family-villa.jpg","images/apartment-living.jpg"]'::jsonb,
  '["مسبح خاص","رسم عقاري محفظ","مرآب لسيارتين","تكييف مركزي","حديقة"]'::jsonb,
  'فيلا فاخرة حديثة البناء في أرقى شوارع حي أنفا بالدار البيضاء، واجهة مشمسة وتشطيبات عالية الجودة جاهزة للسكن الفوري.',
  $json${
    "fr": {
      "title": "Villa moderne avec piscine privée et architecture contemporaine",
      "description": "Villa de luxe récente dans le quartier prestigieux d’Anfa à Casablanca, façade ensoleillée et finitions haut de gamme, prête à habiter.",
      "address": "Boulevard Abdelkrim El Khattabi",
      "features": ["Piscine privée", "Titre foncier", "Garage 2 voitures", "Climatisation centralisée", "Jardin"]
    },
    "en": {
      "title": "Modern Villa with Private Pool & Contemporary Design",
      "description": "Recently built luxury villa in prestigious Anfa, Casablanca, featuring sunlit interiors and premium finishes ready for immediate move-in.",
      "address": "Abdelkrim El Khattabi Boulevard",
      "features": ["Private Pool", "Titled Property", "2-Car Garage", "Central AC", "Garden"]
    }
  }$json$::jsonb,
  to_timestamp(1734300000)
),
(
  102,
  'شقة عائلية فسيحة بإطلالة مشمسة',
  'sale', 'available', 'شقة', 'المعاريف', 'الدار البيضاء',
  'شارع محمد الخامس', '3 / 5', 'unfurnished',
  1350000, 135, 3, 2,
  'images/apartment-living.jpg',
  '["images/apartment-living.jpg","images/commercial-building.jpg","images/family-villa.jpg"]'::jsonb,
  '["دخول مؤمن","مطبخ مجهز","مرآب بالقبو","قريبة من الترامواي","مصعد"]'::jsonb,
  'شقة مميزة في الطابق الثالث بإقامة هادئة ومراقبة بالكاميرات في قلب المعاريف، صالون واسع وإضاءة طبيعية ممتازة.',
  $json${
    "fr": {
      "title": "Appartement familial spacieux et très lumineux",
      "description": "Bel appartement au 3e étage dans une résidence calme et sécurisée au cœur de Maârif, grand salon et excellente luminosité.",
      "address": "Boulevard Mohammed V",
      "features": ["Accès sécurisé", "Cuisine équipée", "Place de parking", "Proche tramway", "Ascenseur"]
    },
    "en": {
      "title": "Spacious Sunlit Family Apartment",
      "description": "Bright 3rd-floor apartment in a quiet, secured residence in the heart of Maârif with a generous living room and modern layout.",
      "address": "Mohammed V Boulevard",
      "features": ["Secured Entry", "Equipped Kitchen", "Underground Parking", "Near Tramway", "Elevator"]
    }
  }$json$::jsonb,
  to_timestamp(1734200000)
),
(
  103,
  'فيلا عائلية بحديقة أمامية ومدخل مستقل',
  'rent', 'available', 'فيلا', 'عين الذئاب', 'الدار البيضاء',
  'قرب كورنيش عين الذئاب', '', 'partly',
  18500, 350, 4, 4,
  'images/family-villa.jpg',
  '["images/family-villa.jpg","images/hero-villa.jpg","images/apartment-living.jpg"]'::jsonb,
  '["حديقة خاصة","صالون مغربي وعصري","مطبخ مجهز","قريبة من الكورنيش"]'::jsonb,
  'فيلا هادئة للكراء طويل الأمد في عين الذئاب، قريبة من المدارس والبحر، بتقسيم عملي ومريح للعائلة.',
  $json${
    "fr": {
      "title": "Villa familiale avec jardin et entrée indépendante",
      "description": "Villa calme à louer longue durée à Aïn Diab, proche des écoles et de la corniche, agencement pratique et confortable.",
      "address": "Near Aïn Diab corniche",
      "features": ["Jardin privé", "Salon marocain & moderne", "Cuisine équipée", "Proche corniche"]
    },
    "en": {
      "title": "Family Villa with Front Garden & Private Entrance",
      "description": "Quiet long-term rental villa in Aïn Diab near schools and the oceanfront, offering a practical and comfortable family layout.",
      "address": "Near Aïn Diab corniche",
      "features": ["Private Garden", "Moroccan & Modern Salon", "Equipped Kitchen", "Near Corniche"]
    }
  }$json$::jsonb,
  to_timestamp(1734100000)
),
(
  104,
  'محل تجاري ومكاتب على شارع رئيسي',
  'rent', 'available', 'تجاري', 'وسط المدينة', 'الدار البيضاء',
  'بولفار عبد الحميد بن باديس', 'الطابق الأرضي + مكتب', 'unfurnished',
  22000, 210, 2, 2,
  'images/commercial-building.jpg',
  '["images/commercial-building.jpg","images/apartment-living.jpg"]'::jsonb,
  '["واجهة زجاجية","رواج تجاري عالي","قريب من الترامواي","مواقف قريبة"]'::jsonb,
  'مساحة تجارية مميزة مناسبة لشركة، عيادة، أو صالة عرض على طريق رئيسي وسط الدار البيضاء.',
  $json${
    "fr": {
      "title": "Local commercial & bureaux sur boulevard principal",
      "description": "Espace commercial idéal pour société, clinique ou showroom sur un axe principal très fréquenté du centre-ville.",
      "address": "Boulevard Abdelhamid Ben Badis",
      "features": ["Vitrine sur rue", "Fort passage", "Proche tramway", "Stationnement facile"]
    },
    "en": {
      "title": "Prime Retail Showroom & Offices on Main Boulevard",
      "description": "Versatile commercial space ideal for a corporate office, clinic, or brand showroom along a busy city-center boulevard.",
      "address": "Abdelhamid Ben Badis Boulevard",
      "features": ["Glass Storefront", "High Foot Traffic", "Near Tramway", "Nearby Parking"]
    }
  }$json$::jsonb,
  to_timestamp(1734000000)
),
(
  105,
  'شقة استوديو مفروشة بالكامل للكراء',
  'rent', 'available', 'شقة', 'المعاريف', 'الدار البيضاء',
  'حي المعاريف — قرب محطة الترام', '2 / 4', 'furnished',
  5800, 68, 1, 1,
  'images/apartment-living.jpg',
  '["images/apartment-living.jpg","images/hero-villa.jpg"]'::jsonb,
  '["أثاث حديث","واي فاي ألياف بصرية","مكيف","إقامة محروسة"]'::jsonb,
  'استوديو أنيق مفروش بالكامل وجاهز للسكن فوراً في المعاريف، مثالي للمهنيين والباحثين عن الهدوء والقرب من المرافق.',
  $json${
    "fr": {
      "title": "Studio chic entièrement meublé à louer",
      "description": "Studio élégant entièrement meublé et prêt à emménager à Maârif, idéal pour cadres recherchant calme et proximité.",
      "address": "Maârif — near tram station",
      "features": ["Mobilier moderne", "Fibre optique", "Climatisation", "Résidence gardée"]
    },
    "en": {
      "title": "Fully Furnished Modern Studio for Rent",
      "description": "Stylish move-in-ready furnished studio in Maârif, ideal for professionals seeking comfort and walkability.",
      "address": "Maârif — near tram station",
      "features": ["Modern Furniture", "Fiber Internet", "Air Conditioning", "Guarded Residence"]
    }
  }$json$::jsonb,
  to_timestamp(1733900000)
),
(
  106,
  'بقعة أرضية محفظة على واجهتين',
  'sale', 'sold', 'أرض', 'بوسكورة', 'الدار البيضاء',
  'بوسكورة — حي سكني هادئ', '', 'unfurnished',
  1850000, 400, 0, 0,
  'images/family-villa.jpg',
  '["images/family-villa.jpg","images/commercial-building.jpg"]'::jsonb,
  '["واجهتان (شوكة)","تيتر فونسي جاهز","مجهزة بالماء والكهرباء"]'::jsonb,
  'تم إتمام بيع هذه البقعة الأرضية المميزة في بوسكورة. تواصل معنا لتوفير فرص مماثلة في نفس المنطقة.',
  $json${
    "fr": {
      "title": "Terrain titré d’angle à deux façades",
      "description": "Vente finalisée pour ce terrain constructible à Bouskoura. Contactez-nous pour des opportunités similaires dans le secteur.",
      "address": "Bouskoura — quartier résidentiel calme",
      "features": ["Terrain d’angle", "Titre foncier prêt", "Viabilisé eau & électricité"]
    },
    "en": {
      "title": "Corner Titled Land Plot with Two Frontages",
      "description": "Sale successfully closed for this prime residential plot in Bouskoura. Contact us for similar opportunities nearby.",
      "address": "Bouskoura — quiet residential area",
      "features": ["Corner Plot", "Titled Deed Ready", "Utilities Connected"]
    }
  }$json$::jsonb,
  to_timestamp(1733800000)
)
on conflict (id) do nothing;

-- إعادة ضبط عدّاد الـ id ليبدأ العقار الجديد من 107
select setval(
  pg_get_serial_sequence('public.listings', 'id'),
  coalesce((select max(id) from public.listings), 100),
  true
);
