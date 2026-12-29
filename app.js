/**
 * YAMANO Real Estate — Solo Broker Platform (Morocco)
 * Multilingual (AR / FR / EN) + Hidden Password-Protected Broker Panel
 */

const BROKER_CONFIG = {
  name: 'YAMANO Real Estate',
  brandName: 'YAMANO Real Estate',
  brandShortName: 'YAMANO',
  phoneDisplay: '+212 645-344473',
  whatsappNumber: '212645344473', // International format without '+'
  adminPassword: 'yamano2026',    // Change this password before publishing
};

const STORAGE_KEYS = {
  listings: 'yamano_listings_v2',
  favorites: 'yamano_favs_v2',
  lang: 'yamano_lang_v1',
  adminSession: 'yamano_admin_unlocked',
  analyticsConsent: 'yamano_analytics_consent_v1',
};

// Set your real public URL and Google Analytics 4 measurement ID before going live.
// Analytics loads only after the visitor accepts in the consent banner.
const SITE_CONFIG = {
  publicUrl: '', // e.g. https://www.yamano.ma
  analyticsId: '', // e.g. G-XXXXXXXXXX
};

// Supabase (optional): fill url + anonKey to store listings in the cloud.
// Leave both empty to keep the original browser-only localStorage mode.
// After enabling, create the admin user in Supabase Dashboard > Authentication > Users,
// then put its email below (or leave empty to type it in the login modal).
const SUPABASE_CONFIG = {
  url: '',        // e.g. https://xxxxx.supabase.co
  anonKey: '',    // Project Settings > API > anon public key
  adminEmail: '', // e.g. admin@yamano.ma
};
let supabaseClient = null;

const TRANSLATIONS = {
  ar: {
    pageTitle: 'YAMANO Real Estate | يامانو للعقارات',
    brandSub: 'يامانو للعقارات • الدار البيضاء والمغرب',
    currency: 'درهم',
    perMonth: '/ شهرياً',
    navListings: 'العقارات',
    navCategories: 'التصنيفات',
    navAbout: 'من أنا',
    navOwner: 'اعرض عقارك',
    navFav: 'المفضلة',
    navWhatsapp: 'واتساب مباشر',
    mobListings: '🏘️ تصفح العقارات',
    mobCategories: '📂 التصنيفات',
    mobAbout: '👤 من أنا',
    mobOwner: '➕ اعرض عقارك معي',
    heroBadge: '★ خدمة شخصية مباشرة • بدون وسطاء إضافيين',
    heroTitle: 'عقارك المناسب بوضوح تام، وبأفضل سعر في السوق',
    heroDesc: 'أهلاً بك في منصتي الخاصة. هنا أجمع لك نخبة العقارات التي عاينتها بنفسي وتأكدت من أوراقها وأسعارها لتشتري أو تكتري وأنت مطمئن.',
    lblDeal: 'نوع العملية',
    optDealAll: 'الكل (بيع وكراء)',
    optDealSale: 'للبيع',
    optDealRent: 'للكراء (الإيجار)',
    lblType: 'نوع العقار',
    optTypeAll: 'جميع الأنواع',
    typeApt: 'شقة',
    typeVilla: 'فيلا',
    typeLand: 'أرض',
    typeComm: 'محل / مكتب تجاري',
    lblArea: 'الحي / المنطقة',
    optAreaAll: 'جميع الأحياء',
    lblMaxPrice: 'أقصى ميزانية (بالدرهم)',
    phMaxPrice: 'مثال: 1500000',
    btnSearch: '🔍 ابحث الآن',
    trust1: '✔ معاينة ميدانية لكل عقار',
    trust2: '✔ مواكبة كاملة حتى التوثيق والتحفيظ',
    trust3: '✔ استشارات مجانية عبر الواتساب',
    catTitle: 'تصفح حسب نوع العقار',
    catSub: 'اختر الفئة التي تبحث عنها لتصفية القائمة فوراً',
    catAll: 'جميع العقارات',
    catApt: 'شقق سكنية',
    catVilla: 'فلل ومنازل',
    catLand: 'أراضي استثمارية',
    catComm: 'مكاتب ومحلات',
    listTitle: 'أحدث العروض العقارية',
    pillAll: 'الكل',
    pillSale: 'للبيع',
    pillRent: 'للكراء',
    pillSold: 'صفقات منجزة',
    sortNewest: 'الترتيب: الأحدث أولاً',
    sortPriceAsc: 'الثمن: من الأقل للأعلى',
    sortPriceDesc: 'الثمن: من الأعلى للأقل',
    sortAreaDesc: 'المساحة: الأكبر أولاً',
    aboutTitle: 'YAMANO Real Estate — يامانو للعقارات',
    aboutRole: 'وسيط ومستشار عقاري شخصي بالمغرب منذ 2018',
    aboutBio: 'أعمل بشكل مستقل لأضمن لكل عميل تجربة شراء أو كراء واضحة بدون تعقيدات أو وسطاء متعددين. أقوم بفحص العقار وتصويره بنفسي والتفاوض المباشر مع المالك لتحصل على أفضل قيمة ممكنة.',
    statDeals: 'صفقة ناجحة',
    statYearsVal: '8 سنوات',
    statYears: 'خبرة ميدانية',
    statSat: 'رضا العملاء',
    testTitle: 'ماذا يقول العملاء؟',
    testSub: 'تقييمات حقيقية لعملاء تم خدمتهم خلال العام الماضي',
    test1: '"تعامل احترافي وشفافية كبيرة في عرض كل تفاصيل العقار، ساعدنا في اقتناء شقة في المعاريف بثمن مناسب جداً."',
    test1Author: '— م. يوسف بنعلي',
    test2: '"سرعة في الاستجابة وتنظيم المواعيد. عرضت فيلتي في بوسكورة عن طريقه وتم البيع في وقت وجيز."',
    test2Author: '— الحاج محمد التازي',
    test3: '"المعلومات والصور في الموقع مطابقة تماماً للواقع، والتواصل عبر الواتساب مريح وسريع."',
    test3Author: '— سلمى الإدريسي',
    ownerBadge: 'لملاك العقارات',
    ownerTitle: 'هل لديك عقار تريد بيعه أو كراءه؟',
    ownerDesc: 'أرسل لي تفاصيل عقارك، وسأتولى تصويره باحترافية، نشره على منصتي، وفرز المشترين الجادين لك مجاناً حتى إتمام الصفقة.',
    ownerBullet1: '✔ تقييم ثمن العقار مجاناً حسب سوق الحي',
    ownerBullet2: '✔ تصوير فيديو وصور عالية الجودة',
    ownerBullet3: '✔ حفظ خصوصيتك وعدم نشر رقمك للعامة',
    ownerFormTitle: 'أرسل بيانات عقارك',
    lblName: 'الاسم',
    phName: 'اسمك الكريم',
    lblPhone: 'رقم الهاتف / الواتساب',
    lblWanted: 'المطلوب',
    optWantSale: 'بيع',
    optWantRent: 'كراء',
    lblOwnerNotes: 'الحي والثمن المطلوب وأي تفاصيل',
    phOwnerNotes: 'مثال: حي المعاريف، مساحة 120م²، المطلوب 1.3 مليون درهم',
    btnOwnerSubmit: 'إرسال التفاصيل عبر واتساب',
    footerDesc: 'منصة عقارية شخصية بالمغرب تهدف لتقديم عروض موثوقة وخدمة وساطة سريعة وشفافة.',
    footerLinks: 'روابط سريعة',
    footerContact: 'تواصل مباشر',
    footerPhoneLabel: 'الهاتف:',
    footerHours: 'ساعات العمل: الاثنين - السبت (9 ص - 8 م)',
    footerCopy: 'جميع الحقوق محفوظة — YAMANO Real Estate | يامانو للعقارات',
    floatingWa: '💬 تواصل واتساب',
    authTitle: 'دخول لوحة السمسار',
    authSub: 'أدخل بيانات الدخول للوصول إلى إدارة الإعلانات',
    authEmailLbl: 'البريد الإلكتروني',
    authPassLbl: 'كلمة المرور',
    authSubmit: 'دخول',
    authWrongPass: 'بيانات الدخول غير صحيحة',
    authMissingEmail: 'أدخل البريد الإلكتروني للمسؤول',
    adminTitle: 'لوحة تحكم السمسار',
    adminLock: '🔒 قفل اللوحة',
    adminSub: 'أضف عقاراً جديداً أو حدّث حالة العقارات (تُحفظ التغييرات تلقائياً).',
    adminAddTitle: '+ إضافة إعلان عقاري جديد',
    adminLblTitle: 'عنوان الإعلان',
    adminPhTitle: 'مثال: شقة حديثة 3 غرف مع سطح خاص',
    adminLblPrice: 'الثمن (بالدرهم)',
    adminLblArea: 'الحي',
    adminLblSize: 'المساحة (م²)',
    adminLblRooms: 'عدد الغرف',
    adminLblImg: 'صورة العقار',
    imgOptApt: 'صورة شقة فاخرة',
    imgOptVilla: 'صورة فيلا عائلية',
    imgOptPool: 'صورة فيلا بمسبح',
    imgOptComm: 'صورة مبنى تجاري',
    adminLblDesc: 'وصف ومميزات مختصرة',
    adminPhDesc: 'قريب من الخدمات، تشطيب ممتاز، مرآب خاص...',
    adminBtnPublish: 'نشر العقار الآن',
    adminBtnReset: 'استعادة البيانات الافتراضية',
    adminManageTitle: 'إدارة الإعلانات الحالية',
    thCode: 'الرمز',
    thProp: 'العقار',
    thPrice: 'الثمن',
    thStatus: 'الحالة',
    thAction: 'إجراء',
    badgeSale: 'للبيع',
    badgeRent: 'للكراء',
    badgeSoldSale: 'تم البيع',
    badgeSoldRent: 'تم الكراء',
    unitAvailable: 'متاح',
    unitClosed: 'مغلق',
    cardCode: 'كود',
    unitSqm: 'م²',
    unitRooms: 'غرف',
    unitBaths: 'حمام',
    btnDetails: 'التفاصيل',
    btnWaShort: 'واتساب',
    emptyTitle: 'لا توجد عقارات مطابقة حالياً',
    emptyDesc: 'جرب توسيع نطاق البحث أو تواصل معي مباشرة لتوفير العقار المناسب لك.',
    btnShowAll: 'عرض جميع العقارات',
    summaryFav: (n) => `عرض ${n} عقار في المفضلة`,
    summaryAll: (n) => `يوجد ${n} عقار مطابق لخيارات البحث`,
    countLabel: (n) => `${n} عقار`,
    countAvailLabel: (n) => `${n} عقار متاح`,
    detailDescTitle: 'وصف العقار',
    detailSpecsTitle: 'المواصفات والمميزات',
    detailSize: 'المساحة:',
    detailRooms: 'الغرف:',
    detailBaths: 'الحمامات:',
    detailGpsNote: '* لحماية خصوصية المالك، يتم تزويدك بالموقع الدقيق (GPS) فور تواصلك لتنسيق المعاينة.',
    detailContactTitle: 'تواصل مع الوسيط مباشرة',
    detailWaBtn: '💬 استفسار عبر واتساب',
    detailCallBtn: '📞 اتصال:',
    calcTitle: 'حاسبة التمويل التقريبية',
    calcDown: 'الدفعة الأولى (%)',
    calcYears: 'مدة التمويل (سنوات)',
    calcMonthly: 'القسط الشهري التقديري:',
    adminStatusAvail: 'متاح',
    adminStatusClosed: 'مغلق / مباع',
    adminToggleReopen: 'إعادة للعرض',
    adminToggleSold: 'تحديد كمباع',
    adminDelete: 'حذف',
    toastFavAdded: 'تم حفظ العقار في المفضلة',
    toastFavRemoved: 'تمت إزالة العقار من المفضلة',
    toastPublished: (id) => `تم نشر الإعلان #${id} بنجاح`,
    toastUpdated: 'تم تحديث حالة العقار',
    toastDeleted: 'تم حذف الإعلان',
    toastReset: 'تمت استعادة البيانات الافتراضية',
    toastWaOwner: 'جاري فتح واتساب لإرسال بيانات عقارك...',
    toastAdminUnlocked: 'تم فتح لوحة السمسار',
    toastAdminLocked: 'تم قفل لوحة السمسار',
    toastSaveError: 'تعذّر حفظ التغيير. تحقق من الاتصال ومن صلاحيات حسابك.',
    defaultNewDesc: 'عقار مميز متاح للمعاينة، تواصل معنا لمزيد من التفاصيل.',
    waGreeting: 'مرحباً YAMANO Real Estate، أود الاستفسار عن العقارات المتاحة لديكم.',
    waCardMsg: (item, title, area) => `مرحباً YAMANO Real Estate، أود الاستفسار عن العقار رقم #${item.id}: ${title} (${area})`,
    waDetailMsg: (item, title, area) => `مرحباً YAMANO Real Estate، أرغب في حجز معاينة أو معرفة تفاصيل أكثر عن العقار #${item.id}: ${title} في ${area}`,
    waOwnerMsg: (name, phone, type, deal, notes) => `مرحباً YAMANO Real Estate، لدي عقار أرغب في عرضه:\nالاسم: ${name}\nالهاتف: ${phone}\nالنوع: ${type} (${deal})\nالتفاصيل: ${notes || 'غير محددة'}`,
    detailLocation: 'الموقع:',
    detailFloor: 'الطابق:',
    detailFurnished: 'التأثيث:',
    furnishedYes: 'مفروش',
    furnishedNo: 'غير مفروش',
    furnishedPartly: 'مفروش جزئياً',
    detailPhotos: 'الصور:',
    adminLblBaths: 'عدد الحمامات',
    adminLblCity: 'المدينة',
    adminLblAddress: 'الشارع / العنوان التقريبي',
    adminPhAddress: 'مثال: شارع الأمير عبد القادر',
    adminLblFloor: 'الطابق (اختياري)',
    adminPhFloor: 'مثال: 3 / 5',
    adminLblFurnished: 'التأثيث',
    optFurnUnfurnished: 'غير مفروش',
    optFurnFurnished: 'مفروش',
    optFurnPartly: 'مفروش جزئياً',
    adminLblGallery: 'صور إضافية للمعرض (اختياري)',
    adminLblFeatures: 'المميزات (افصل بينها بفاصلة)',
    adminPhFeatures: 'مسبح خاص، مرآب، قريب من الترامواي',
    privacyLink: 'الخصوصية وملفات تعريف الارتباط',
    cookieSettings: 'إعدادات التتبّع',
    privacyTitle: 'الخصوصية وملفات تعريف الارتباط',
    privacyDone: 'حسناً',
    privacyBody: 'تُخزَّن إعلانات العقارات في قاعدة بيانات آمنة عبر Supabase. ويحفظ هذا الموقع تفضيلات اللغة والمفضلة وإعدادات التتبّع داخل متصفحك فقط. عند الضغط على أزرار واتساب تنتقل إلى موقع خارجي قد يضع ملفات تعريف ارتباط خاصة به. لا يتم تحميل أي تحليلات خارجية إلا بعد موافقتك.',
    consentText: 'نستخدم تخزين المتصفح لحفظ تفضيلاتك، وتحليلات مجهولة المصدر فقط بعد موافقتك. لا نشارك بياناتك مع أطراف إعلانية.',
    consentAccept: 'قبول التحليلات',
    consentReject: 'ضروري فقط',
    seoDescription: 'YAMANO Real Estate — شقق وفلل وأراضي ومحلات تجارية للبيع والكراء بالمغرب، معاينة ميدانية وتواصل مباشر عبر واتساب.',
  },

  fr: {
    pageTitle: 'YAMANO Real Estate | Immobilier au Maroc',
    brandSub: 'Casablanca & Maroc • Conseil Immobilier',
    currency: 'MAD',
    perMonth: '/ mois',
    navListings: 'Biens',
    navCategories: 'Catégories',
    navAbout: 'À propos',
    navOwner: 'Vendre / Louer',
    navFav: 'Favoris',
    navWhatsapp: 'WhatsApp Direct',
    mobListings: '🏘️ Voir les biens',
    mobCategories: '📂 Catégories',
    mobAbout: '👤 À propos',
    mobOwner: '➕ Proposer votre bien',
    heroBadge: '★ Service personnalisé direct • Sans intermédiaires',
    heroTitle: 'Votre bien idéal en toute transparence, au meilleur prix du marché',
    heroDesc: 'Bienvenue sur ma plateforme dédiée. Je sélectionne et visite personnellement chaque bien pour garantir des dossiers vérifiés et des prix justes.',
    lblDeal: 'Transaction',
    optDealAll: 'Tout (Vente & Location)',
    optDealSale: 'À vendre',
    optDealRent: 'À louer',
    lblType: 'Type de bien',
    optTypeAll: 'Tous les types',
    typeApt: 'Appartement',
    typeVilla: 'Villa',
    typeLand: 'Terrain',
    typeComm: 'Local / Bureau',
    lblArea: 'Quartier / Zone',
    optAreaAll: 'Tous les quartiers',
    lblMaxPrice: 'Budget max (MAD)',
    phMaxPrice: 'Ex : 1500000',
    btnSearch: '🔍 Rechercher',
    trust1: '✔ Visite et vérification sur place',
    trust2: '✔ Accompagnement jusqu’à l’acte notarié',
    trust3: '✔ Conseil gratuit sur WhatsApp',
    catTitle: 'Parcourir par catégorie',
    catSub: 'Choisissez le type de bien pour filtrer la liste immédiatement',
    catAll: 'Tous les biens',
    catApt: 'Appartements',
    catVilla: 'Villas & Maisons',
    catLand: 'Terrains',
    catComm: 'Commerces & Bureaux',
    listTitle: 'Dernières annonces immobilières',
    pillAll: 'Tout',
    pillSale: 'Vente',
    pillRent: 'Location',
    pillSold: 'Affaires conclues',
    sortNewest: 'Trier : Plus récents',
    sortPriceAsc: 'Prix : Croissant',
    sortPriceDesc: 'Prix : Décroissant',
    sortAreaDesc: 'Surface : Plus grande',
    aboutTitle: 'YAMANO Real Estate',
    aboutRole: 'Conseiller & courtier immobilier au Maroc depuis 2018',
    aboutBio: 'J’exerce de manière indépendante pour offrir à chaque client une expérience claire et sereine. J’inspecte, photographie et négocie directement avec les propriétaires pour obtenir les meilleures conditions.',
    statDeals: 'Transactions',
    statYearsVal: '8 ans',
    statYears: 'D’expérience',
    statSat: 'Satisfaction',
    testTitle: 'Avis de nos clients',
    testSub: 'Retours vérifiés de clients accompagnés récemment',
    test1: '"Service professionnel et grande transparence sur chaque détail. Nous avons trouvé un superbe appartement à Maârif au juste prix."',
    test1Author: '— Youssef Benali',
    test2: '"Très réactif et bien organisé. Ma villa à Bouskoura a été vendue rapidement et en toute confiance."',
    test2Author: '— Haj Mohamed Tazi',
    test3: '"Les photos et informations correspondent exactement à la réalité. Contact rapide et efficace sur WhatsApp."',
    test3Author: '— Salma Idrissi',
    ownerBadge: 'Propriétaires',
    ownerTitle: 'Vous avez un bien à vendre ou à louer ?',
    ownerDesc: 'Envoyez-moi les détails de votre bien : je réalise les photos, la mise en ligne et la sélection d’acquéreurs sérieux sans frais initiaux.',
    ownerBullet1: '✔ Estimation gratuite selon le marché du quartier',
    ownerBullet2: '✔ Photos et vidéos de haute qualité',
    ownerBullet3: '✔ Confidentialité totale de votre numéro',
    ownerFormTitle: 'Envoyer votre bien',
    lblName: 'Nom complet',
    phName: 'Votre nom',
    lblPhone: 'Téléphone / WhatsApp',
    lblWanted: 'Objectif',
    optWantSale: 'Vente',
    optWantRent: 'Location',
    lblOwnerNotes: 'Quartier, prix souhaité et détails',
    phOwnerNotes: 'Ex : Maârif, 120 m², prix demandé 1,3M MAD',
    btnOwnerSubmit: 'Envoyer via WhatsApp',
    footerDesc: 'Plateforme immobilière indépendante au Maroc offrant des annonces vérifiées et un accompagnement transparent.',
    footerLinks: 'Liens rapides',
    footerContact: 'Contact direct',
    footerPhoneLabel: 'Tél :',
    footerHours: 'Horaires : Lun - Sam (9h - 20h)',
    footerCopy: 'Tous droits réservés — YAMANO Real Estate',
    floatingWa: '💬 WhatsApp',
    authTitle: 'Accès Administrateur',
    authSub: 'Entrez vos identifiants pour gérer les annonces',
    authEmailLbl: 'E-mail',
    authPassLbl: 'Mot de passe',
    authSubmit: 'Connexion',
    authWrongPass: 'Identifiants incorrects',
    authMissingEmail: 'Entrez l’e-mail de l’administrateur',
    adminTitle: 'Tableau de bord du courtier',
    adminLock: '🔒 Verrouiller',
    adminSub: 'Ajoutez un bien ou mettez à jour son statut (enregistré automatiquement).',
    adminAddTitle: '+ Ajouter une annonce',
    adminLblTitle: 'Titre de l’annonce',
    adminPhTitle: 'Ex : Appartement moderne 3 chambres avec terrasse',
    adminLblPrice: 'Prix (MAD)',
    adminLblArea: 'Quartier',
    adminLblSize: 'Surface (m²)',
    adminLblRooms: 'Pièces / Chambres',
    adminLblImg: 'Photo du bien',
    imgOptApt: 'Appartement moderne',
    imgOptVilla: 'Villa familiale',
    imgOptPool: 'Villa avec piscine',
    imgOptComm: 'Immeuble commercial',
    adminLblDesc: 'Description et atouts',
    adminPhDesc: 'Proche commodités, belles finitions, parking...',
    adminBtnPublish: 'Publier l’annonce',
    adminBtnReset: 'Réinitialiser la démo',
    adminManageTitle: 'Annonces actuelles',
    thCode: 'Réf.',
    thProp: 'Bien',
    thPrice: 'Prix',
    thStatus: 'Statut',
    thAction: 'Action',
    badgeSale: 'À vendre',
    badgeRent: 'À louer',
    badgeSoldSale: 'Vendu',
    badgeSoldRent: 'Loué',
    cardCode: 'Réf',
    unitSqm: 'm²',
    unitRooms: 'ch.',
    unitBaths: 'sdb',
    btnDetails: 'Détails',
    btnWaShort: 'WhatsApp',
    emptyTitle: 'Aucun bien ne correspond à votre recherche',
    emptyDesc: 'Essayez d’élargir vos critères ou contactez-moi directement sur WhatsApp.',
    btnShowAll: 'Voir tous les biens',
    summaryFav: (n) => `${n} bien(s) dans vos favoris`,
    summaryAll: (n) => `${n} bien(s) correspondent à votre recherche`,
    countLabel: (n) => `${n} bien(s)`,
    countAvailLabel: (n) => `${n} disponible(s)`,
    detailDescTitle: 'Description du bien',
    detailSpecsTitle: 'Caractéristiques & atouts',
    detailSize: 'Surface :',
    detailRooms: 'Chambres :',
    detailBaths: 'Salles de bain :',
    detailGpsNote: '* Par souci de confidentialité, la localisation GPS exacte est partagée lors de la prise de rendez-vous.',
    detailContactTitle: 'Contacter le courtier',
    detailWaBtn: '💬 Demander via WhatsApp',
    detailCallBtn: '📞 Appeler :',
    calcTitle: 'Simulateur de crédit estimatif',
    calcDown: 'Apport initial (%)',
    calcYears: 'Durée (années)',
    calcMonthly: 'Mensualité estimée :',
    adminStatusAvail: 'Disponible',
    adminStatusClosed: 'Clôturé / Vendu',
    adminToggleReopen: 'Remettre en ligne',
    adminToggleSold: 'Marquer vendu',
    adminDelete: 'Supprimer',
    toastFavAdded: 'Ajouté aux favoris',
    toastFavRemoved: 'Retiré des favoris',
    toastPublished: (id) => `Annonce #${id} publiée avec succès`,
    toastUpdated: 'Statut mis à jour',
    toastDeleted: 'Annonce supprimée',
    toastReset: 'Données de démo restaurées',
    toastWaOwner: 'Ouverture de WhatsApp...',
    toastAdminUnlocked: 'Tableau de bord déverrouillé',
    toastAdminLocked: 'Tableau de bord verrouillé',
    toastSaveError: 'Échec de l’enregistrement. Vérifiez la connexion et vos droits.',
    defaultNewDesc: 'Bien d’exception disponible pour visite, contactez-nous pour plus d’informations.',
    waGreeting: 'Bonjour YAMANO Real Estate, je souhaite me renseigner sur vos biens disponibles.',
    waCardMsg: (item, title, area) => `Bonjour YAMANO Real Estate, je suis intéressé par le bien #${item.id} : ${title} (${area}).`,
    waDetailMsg: (item, title, area) => `Bonjour YAMANO Real Estate, je souhaite organiser une visite pour le bien #${item.id} : ${title} à ${area}.`,
    waOwnerMsg: (name, phone, type, deal, notes) => `Bonjour YAMANO Real Estate, je souhaite proposer un bien :\nNom : ${name}\nTél : ${phone}\nType : ${type} (${deal})\nDétails : ${notes || 'Non précisés'}`,
    detailLocation: 'Emplacement :',
    detailFloor: 'Étage :',
    detailFurnished: 'Meublé :',
    furnishedYes: 'Meublé',
    furnishedNo: 'Non meublé',
    furnishedPartly: 'Partiellement meublé',
    detailPhotos: 'Photos :',
    adminLblBaths: 'Salles de bain',
    adminLblCity: 'Ville',
    adminLblAddress: 'Adresse / rue approximative',
    adminPhAddress: 'Ex : Bd Abdelmoumen',
    adminLblFloor: 'Étage (optionnel)',
    adminPhFloor: 'Ex : 3 / 5',
    adminLblFurnished: 'Meublé',
    optFurnUnfurnished: 'Non meublé',
    optFurnFurnished: 'Meublé',
    optFurnPartly: 'Partiellement meublé',
    adminLblGallery: 'Photos supplémentaires (optionnel)',
    adminLblFeatures: 'Atouts (séparés par virgule)',
    adminPhFeatures: 'Piscine, parking, proche tramway',
    privacyLink: 'Confidentialité & cookies',
    cookieSettings: 'Préférences de suivi',
    privacyTitle: 'Confidentialité & cookies',
    privacyDone: 'OK',
    privacyBody: 'Les annonces immobilières sont stockées dans une base de données sécurisée via Supabase. Ce site conserve la langue, les favoris et vos préférences de suivi uniquement dans votre navigateur. Les boutons WhatsApp ouvrent un service externe pouvant déposer ses propres cookies. Les outils d’analyse ne sont chargés qu’avec votre accord.',
    consentText: 'Nous utilisons le stockage navigateur pour vos préférences, et des mesures d’audience anonymes uniquement avec votre accord.',
    consentAccept: 'Accepter',
    consentReject: 'Nécessaire seulement',
    seoDescription: 'YAMANO Real Estate — appartements, villas, terrains et locaux à vendre ou à louer au Maroc, avec visite sur place et contact WhatsApp direct.',
  },

  en: {
    pageTitle: 'YAMANO Real Estate | Morocco Property Broker',
    brandSub: 'Casablanca & Morocco • Real Estate Advisory',
    currency: 'MAD',
    perMonth: '/ month',
    navListings: 'Properties',
    navCategories: 'Categories',
    navAbout: 'About',
    navOwner: 'List Property',
    navFav: 'Favorites',
    navWhatsapp: 'WhatsApp',
    mobListings: '🏘️ Browse Properties',
    mobCategories: '📂 Categories',
    mobAbout: '👤 About',
    mobOwner: '➕ List Your Property',
    heroBadge: '★ Direct Personal Service • Zero Extra Middlemen',
    heroTitle: 'Your ideal property in Morocco, with full clarity and fair market pricing',
    heroDesc: 'Welcome to my personal brokerage platform. Every property listed here is personally inspected and verified so you can buy or rent with complete confidence.',
    lblDeal: 'Transaction',
    optDealAll: 'All (Buy & Rent)',
    optDealSale: 'For Sale',
    optDealRent: 'For Rent',
    lblType: 'Property Type',
    optTypeAll: 'All Types',
    typeApt: 'Apartment',
    typeVilla: 'Villa',
    typeLand: 'Land',
    typeComm: 'Commercial / Office',
    lblArea: 'Neighborhood',
    optAreaAll: 'All Areas',
    lblMaxPrice: 'Max Budget (MAD)',
    phMaxPrice: 'e.g. 1500000',
    btnSearch: '🔍 Search',
    trust1: '✔ On-site inspection of every listing',
    trust2: '✔ Full support through notary & land registry',
    trust3: '✔ Free WhatsApp consultation',
    catTitle: 'Browse by Property Type',
    catSub: 'Select a category to filter listings immediately',
    catAll: 'All Properties',
    catApt: 'Apartments',
    catVilla: 'Villas & Homes',
    catLand: 'Investment Land',
    catComm: 'Offices & Retail',
    listTitle: 'Latest Property Listings',
    pillAll: 'All',
    pillSale: 'For Sale',
    pillRent: 'For Rent',
    pillSold: 'Closed Deals',
    sortNewest: 'Sort: Newest First',
    sortPriceAsc: 'Price: Low to High',
    sortPriceDesc: 'Price: High to Low',
    sortAreaDesc: 'Size: Largest First',
    aboutTitle: 'YAMANO Real Estate',
    aboutRole: 'Independent Real Estate Broker in Morocco since 2018',
    aboutBio: 'I work directly with buyers, tenants, and owners to deliver a transparent experience without multiple intermediaries. I inspect, photograph, and negotiate each deal personally.',
    statDeals: 'Closed Deals',
    statYearsVal: '8 Years',
    statYears: 'Field Experience',
    statSat: 'Client Satisfaction',
    testTitle: 'Client Testimonials',
    testSub: 'Verified feedback from clients served over the past year',
    test1: '"Professional and transparent in every detail. Helped us buy a great apartment in Maârif at a fair price."',
    test1Author: '— Youssef Benali',
    test2: '"Fast response and smooth viewings. Listed my villa in Bouskoura and closed the sale quickly."',
    test2Author: '— Haj Mohamed Tazi',
    test3: '"Photos and details matched reality 100%, and WhatsApp communication was fast and clear."',
    test3Author: '— Salma Idrissi',
    ownerBadge: 'For Property Owners',
    ownerTitle: 'Have a property to sell or rent?',
    ownerDesc: 'Send me your property details and I will handle photography, listing, and qualifying serious buyers or tenants until closing.',
    ownerBullet1: '✔ Free market valuation for your neighborhood',
    ownerBullet2: '✔ High-quality photos and video showcase',
    ownerBullet3: '✔ Full privacy — your phone number stays private',
    ownerFormTitle: 'Submit Your Property',
    lblName: 'Full Name',
    phName: 'Your name',
    lblPhone: 'Phone / WhatsApp',
    lblWanted: 'Goal',
    optWantSale: 'Sell',
    optWantRent: 'Rent',
    lblOwnerNotes: 'Neighborhood, asking price & details',
    phOwnerNotes: 'e.g. Maârif, 120 sqm, asking 1.3M MAD',
    btnOwnerSubmit: 'Send Details via WhatsApp',
    footerDesc: 'Personal real estate platform in Morocco focused on verified listings and transparent brokerage service.',
    footerLinks: 'Quick Links',
    footerContact: 'Direct Contact',
    footerPhoneLabel: 'Phone:',
    footerHours: 'Hours: Mon - Sat (9 AM - 8 PM)',
    footerCopy: 'All rights reserved — YAMANO Real Estate',
    floatingWa: '💬 WhatsApp',
    authTitle: 'Broker Panel Login',
    authSub: 'Enter your credentials to manage property listings',
    authEmailLbl: 'Email',
    authPassLbl: 'Password',
    authSubmit: 'Sign In',
    authWrongPass: 'Incorrect credentials',
    authMissingEmail: 'Enter the administrator email',
    adminTitle: 'Broker Dashboard',
    adminLock: '🔒 Lock Panel',
    adminSub: 'Add new listings or update status (changes are saved automatically).',
    adminAddTitle: '+ Add New Property Listing',
    adminLblTitle: 'Listing Title',
    adminPhTitle: 'e.g. Modern 3-bedroom apartment with terrace',
    adminLblPrice: 'Price (MAD)',
    adminLblArea: 'Neighborhood',
    adminLblSize: 'Area (sqm)',
    adminLblRooms: 'Bedrooms',
    adminLblImg: 'Property Photo',
    imgOptApt: 'Luxury Apartment',
    imgOptVilla: 'Family Villa',
    imgOptPool: 'Villa with Pool',
    imgOptComm: 'Commercial Building',
    adminLblDesc: 'Short description & highlights',
    adminPhDesc: 'Near amenities, modern finishes, private parking...',
    adminBtnPublish: 'Publish Listing',
    adminBtnReset: 'Restore Demo Data',
    adminManageTitle: 'Manage Current Listings',
    thCode: 'ID',
    thProp: 'Property',
    thPrice: 'Price',
    thStatus: 'Status',
    thAction: 'Action',
    badgeSale: 'For Sale',
    badgeRent: 'For Rent',
    badgeSoldSale: 'Sold',
    badgeSoldRent: 'Rented',
    cardCode: 'ID',
    unitSqm: 'm²',
    unitRooms: 'beds',
    unitBaths: 'baths',
    btnDetails: 'Details',
    btnWaShort: 'WhatsApp',
    emptyTitle: 'No matching properties found',
    emptyDesc: 'Try broadening your filters or contact me directly on WhatsApp.',
    btnShowAll: 'Show All Properties',
    summaryFav: (n) => `Showing ${n} favorite property(s)`,
    summaryAll: (n) => `${n} property(s) match your search`,
    countLabel: (n) => `${n} listing(s)`,
    countAvailLabel: (n) => `${n} available`,
    detailDescTitle: 'Property Description',
    detailSpecsTitle: 'Specs & Features',
    detailSize: 'Area:',
    detailRooms: 'Bedrooms:',
    detailBaths: 'Bathrooms:',
    detailGpsNote: '* For owner privacy, the exact GPS pin is shared once you schedule a viewing.',
    detailContactTitle: 'Contact Broker Directly',
    detailWaBtn: '💬 Inquire via WhatsApp',
    detailCallBtn: '📞 Call:',
    calcTitle: 'Estimated Mortgage Calculator',
    calcDown: 'Down Payment (%)',
    calcYears: 'Loan Term (Years)',
    calcMonthly: 'Est. Monthly Payment:',
    adminStatusAvail: 'Available',
    adminStatusClosed: 'Closed / Sold',
    adminToggleReopen: 'Relist',
    adminToggleSold: 'Mark Sold',
    adminDelete: 'Delete',
    toastFavAdded: 'Saved to favorites',
    toastFavRemoved: 'Removed from favorites',
    toastPublished: (id) => `Listing #${id} published`,
    toastUpdated: 'Listing status updated',
    toastDeleted: 'Listing deleted',
    toastReset: 'Demo data restored',
    toastWaOwner: 'Opening WhatsApp...',
    toastAdminUnlocked: 'Broker panel unlocked',
    toastAdminLocked: 'Broker panel locked',
    toastSaveError: 'Could not save changes. Check your connection and permissions.',
    defaultNewDesc: 'Featured property available for viewing. Contact us for details.',
    waGreeting: 'Hello YAMANO Real Estate, I would like to inquire about your available properties.',
    waCardMsg: (item, title, area) => `Hello YAMANO Real Estate, I am interested in property #${item.id}: ${title} (${area}).`,
    waDetailMsg: (item, title, area) => `Hello YAMANO Real Estate, I would like to schedule a viewing for property #${item.id}: ${title} in ${area}.`,
    waOwnerMsg: (name, phone, type, deal, notes) => `Hello YAMANO Real Estate, I want to list my property:\nName: ${name}\nPhone: ${phone}\nType: ${type} (${deal})\nDetails: ${notes || 'Not specified'}`,
    detailLocation: 'Location:',
    detailFloor: 'Floor:',
    detailFurnished: 'Furnishing:',
    furnishedYes: 'Furnished',
    furnishedNo: 'Unfurnished',
    furnishedPartly: 'Partly furnished',
    detailPhotos: 'Photos:',
    adminLblBaths: 'Bathrooms',
    adminLblCity: 'City',
    adminLblAddress: 'Street / approximate address',
    adminPhAddress: 'e.g. Bd Abdelmoumen',
    adminLblFloor: 'Floor (optional)',
    adminPhFloor: 'e.g. 3 / 5',
    adminLblFurnished: 'Furnishing',
    optFurnUnfurnished: 'Unfurnished',
    optFurnFurnished: 'Furnished',
    optFurnPartly: 'Partly furnished',
    adminLblGallery: 'Additional gallery images (optional)',
    adminLblFeatures: 'Features (comma separated)',
    adminPhFeatures: 'Private pool, parking, near tramway',
    privacyLink: 'Privacy & cookies',
    cookieSettings: 'Tracking settings',
    privacyTitle: 'Privacy & cookies',
    privacyDone: 'OK',
    privacyBody: 'Property listings are stored in a secure database via Supabase. This site stores language, favorites, and tracking preferences only in your browser. WhatsApp buttons open an external service that may set its own cookies. Analytics is loaded only after you agree.',
    consentText: 'We use browser storage for your preferences and anonymous analytics only after you agree.',
    consentAccept: 'Accept analytics',
    consentReject: 'Essential only',
    seoDescription: 'YAMANO Real Estate — apartments, villas, land, and commercial properties for sale and rent in Morocco, personally inspected with direct WhatsApp contact.',
  },
};

const TYPE_LABELS = {
  'شقة': { ar: 'شقة', fr: 'Appartement', en: 'Apartment' },
  'فيلا': { ar: 'فيلا', fr: 'Villa', en: 'Villa' },
  'أرض': { ar: 'أرض', fr: 'Terrain', en: 'Land' },
  'تجاري': { ar: 'تجاري', fr: 'Commercial', en: 'Commercial' },
};

const AREA_LABELS = {
  'المعاريف': { ar: 'المعاريف', fr: 'Maârif', en: 'Maârif' },
  'أنفا': { ar: 'أنفا', fr: 'Anfa', en: 'Anfa' },
  'عين الذئاب': { ar: 'عين الذئاب', fr: 'Aïn Diab', en: 'Aïn Diab' },
  'بوسكورة': { ar: 'بوسكورة', fr: 'Bouskoura', en: 'Bouskoura' },
  'وسط المدينة': { ar: 'وسط المدينة', fr: 'Centre-ville', en: 'City Center' },
};

const CITY_LABELS = {
  'الدار البيضاء': { ar: 'الدار البيضاء', fr: 'Casablanca', en: 'Casablanca' },
};

const DEFAULT_LISTINGS = [
  {
    id: 101,
    title: 'فيلا مودرن بمسبح خاص وتصميم عصري',
    deal: 'sale',
    status: 'available',
    type: 'فيلا',
    area: 'أنفا',
    city: 'الدار البيضاء',
    address: 'شارع الأمير عبد القادر',
    floor: '',
    furnished: 'unfurnished',
    price: 3450000,
    size: 420,
    rooms: 5,
    baths: 6,
    image: 'images/hero-villa.jpg',
    images: ['images/hero-villa.jpg', 'images/family-villa.jpg', 'images/apartment-living.jpg'],
    features: ['مسبح خاص', 'رسم عقاري محفظ', 'مرآب لسيارتين', 'تكييف مركزي', 'حديقة'],
    description: 'فيلا فاخرة حديثة البناء في أرقى شوارع حي أنفا بالدار البيضاء، واجهة مشمسة وتشطيبات عالية الجودة جاهزة للسكن الفوري.',
    i18n: {
      fr: {
        title: 'Villa moderne avec piscine privée et architecture contemporaine',
        description: 'Villa de luxe récente dans le quartier prestigieux d’Anfa à Casablanca, façade ensoleillée et finitions haut de gamme, prête à habiter.',
        address: 'Boulevard Abdelkrim El Khattabi',
        features: ['Piscine privée', 'Titre foncier', 'Garage 2 voitures', 'Climatisation centralisée', 'Jardin'],
      },
      en: {
        title: 'Modern Villa with Private Pool & Contemporary Design',
        description: 'Recently built luxury villa in prestigious Anfa, Casablanca, featuring sunlit interiors and premium finishes ready for immediate move-in.',
        address: 'Abdelkrim El Khattabi Boulevard',
        features: ['Private Pool', 'Titled Property', '2-Car Garage', 'Central AC', 'Garden'],
      },
    },
    createdAt: 1734300000000,
  },
  {
    id: 102,
    title: 'شقة عائلية فسيحة بإطلالة مشمسة',
    deal: 'sale',
    status: 'available',
    type: 'شقة',
    area: 'المعاريف',
    city: 'الدار البيضاء',
    address: 'شارع محمد الخامس',
    floor: '3 / 5',
    furnished: 'unfurnished',
    price: 1350000,
    size: 135,
    rooms: 3,
    baths: 2,
    image: 'images/apartment-living.jpg',
    images: ['images/apartment-living.jpg', 'images/commercial-building.jpg', 'images/family-villa.jpg'],
    features: ['دخول مؤمن', 'مطبخ مجهز', 'مرآب بالقبو', 'قريبة من الترامواي', 'مصعد'],
    description: 'شقة مميزة في الطابق الثالث بإقامة هادئة ومراقبة بالكاميرات في قلب المعاريف، صالون واسع وإضاءة طبيعية ممتازة.',
    i18n: {
      fr: {
        title: 'Appartement familial spacieux et très lumineux',
        description: 'Bel appartement au 3e étage dans une résidence calme et sécurisée au cœur de Maârif, grand salon et excellente luminosité.',
        address: 'Boulevard Mohammed V',
        features: ['Accès sécurisé', 'Cuisine équipée', 'Place de parking', 'Proche tramway', 'Ascenseur'],
      },
      en: {
        title: 'Spacious Sunlit Family Apartment',
        description: 'Bright 3rd-floor apartment in a quiet, secured residence in the heart of Maârif with a generous living room and modern layout.',
        address: 'Mohammed V Boulevard',
        features: ['Secured Entry', 'Equipped Kitchen', 'Underground Parking', 'Near Tramway', 'Elevator'],
      },
    },
    createdAt: 1734200000000,
  },
  {
    id: 103,
    title: 'فيلا عائلية بحديقة أمامية ومدخل مستقل',
    deal: 'rent',
    status: 'available',
    type: 'فيلا',
    area: 'عين الذئاب',
    city: 'الدار البيضاء',
    address: 'قرب كورنيش عين الذئاب',
    floor: '',
    furnished: 'partly',
    price: 18500,
    size: 350,
    rooms: 4,
    baths: 4,
    image: 'images/family-villa.jpg',
    images: ['images/family-villa.jpg', 'images/hero-villa.jpg', 'images/apartment-living.jpg'],
    features: ['حديقة خاصة', 'صالون مغربي وعصري', 'مطبخ مجهز', 'قريبة من الكورنيش'],
    description: 'فيلا هادئة للكراء طويل الأمد في عين الذئاب، قريبة من المدارس والبحر، بتقسيم عملي ومريح للعائلة.',
    i18n: {
      fr: {
        title: 'Villa familiale avec jardin et entrée indépendante',
        description: 'Villa calme à louer longue durée à Aïn Diab, proche des écoles et de la corniche, agencement pratique et confortable.',
        address: 'Near Aïn Diab corniche',
        features: ['Jardin privé', 'Salon marocain & moderne', 'Cuisine équipée', 'Proche corniche'],
      },
      en: {
        title: 'Family Villa with Front Garden & Private Entrance',
        description: 'Quiet long-term rental villa in Aïn Diab near schools and the oceanfront, offering a practical and comfortable family layout.',
        address: 'Near Aïn Diab corniche',
        features: ['Private Garden', 'Moroccan & Modern Salon', 'Equipped Kitchen', 'Near Corniche'],
      },
    },
    createdAt: 1734100000000,
  },
  {
    id: 104,
    title: 'محل تجاري ومكاتب على شارع رئيسي',
    deal: 'rent',
    status: 'available',
    type: 'تجاري',
    area: 'وسط المدينة',
    city: 'الدار البيضاء',
    address: 'بولفار عبد الحميد بن باديس',
    floor: 'الطابق الأرضي + مكتب',
    furnished: 'unfurnished',
    price: 22000,
    size: 210,
    rooms: 2,
    baths: 2,
    image: 'images/commercial-building.jpg',
    images: ['images/commercial-building.jpg', 'images/apartment-living.jpg'],
    features: ['واجهة زجاجية', 'رواج تجاري عالي', 'قريب من الترامواي', 'مواقف قريبة'],
    description: 'مساحة تجارية مميزة مناسبة لشركة، عيادة، أو صالة عرض على طريق رئيسي وسط الدار البيضاء.',
    i18n: {
      fr: {
        title: 'Local commercial & bureaux sur boulevard principal',
        description: 'Espace commercial idéal pour société, clinique ou showroom sur un axe principal très fréquenté du centre-ville.',
        address: 'Boulevard Abdelhamid Ben Badis',
        features: ['Vitrine sur rue', 'Fort passage', 'Proche tramway', 'Stationnement facile'],
      },
      en: {
        title: 'Prime Retail Showroom & Offices on Main Boulevard',
        description: 'Versatile commercial space ideal for a corporate office, clinic, or brand showroom along a busy city-center boulevard.',
        address: 'Abdelhamid Ben Badis Boulevard',
        features: ['Glass Storefront', 'High Foot Traffic', 'Near Tramway', 'Nearby Parking'],
      },
    },
    createdAt: 1734000000000,
  },
  {
    id: 105,
    title: 'شقة استوديو مفروشة بالكامل للكراء',
    deal: 'rent',
    status: 'available',
    type: 'شقة',
    area: 'المعاريف',
    city: 'الدار البيضاء',
    address: 'حي المعاريف — قرب محطة الترام',
    floor: '2 / 4',
    furnished: 'furnished',
    price: 5800,
    size: 68,
    rooms: 1,
    baths: 1,
    image: 'images/apartment-living.jpg',
    images: ['images/apartment-living.jpg', 'images/hero-villa.jpg'],
    features: ['أثاث حديث', 'واي فاي ألياف بصرية', 'مكيف', 'إقامة محروسة'],
    description: 'استوديو أنيق مفروش بالكامل وجاهز للسكن فوراً في المعاريف، مثالي للمهنيين والباحثين عن الهدوء والقرب من المرافق.',
    i18n: {
      fr: {
        title: 'Studio chic entièrement meublé à louer',
        description: 'Studio élégant entièrement meublé et prêt à emménager à Maârif, idéal pour cadres recherchant calme et proximité.',
        address: 'Maârif — near tram station',
        features: ['Mobilier moderne', 'Fibre optique', 'Climatisation', 'Résidence gardée'],
      },
      en: {
        title: 'Fully Furnished Modern Studio for Rent',
        description: 'Stylish move-in-ready furnished studio in Maârif, ideal for professionals seeking comfort and walkability.',
        address: 'Maârif — near tram station',
        features: ['Modern Furniture', 'Fiber Internet', 'Air Conditioning', 'Guarded Residence'],
      },
    },
    createdAt: 1733900000000,
  },
  {
    id: 106,
    title: 'بقعة أرضية محفظة على واجهتين',
    deal: 'sale',
    status: 'sold',
    type: 'أرض',
    area: 'بوسكورة',
    city: 'الدار البيضاء',
    address: 'بوسكورة — حي سكني هادئ',
    floor: '',
    furnished: 'unfurnished',
    price: 1850000,
    size: 400,
    rooms: 0,
    baths: 0,
    image: 'images/family-villa.jpg',
    images: ['images/family-villa.jpg', 'images/commercial-building.jpg'],
    features: ['واجهتان (شوكة)', 'تيتر فونسي جاهز', 'مجهزة بالماء والكهرباء'],
    description: 'تم إتمام بيع هذه البقعة الأرضية المميزة في بوسكورة. تواصل معنا لتوفير فرص مماثلة في نفس المنطقة.',
    i18n: {
      fr: {
        title: 'Terrain titré d’angle à deux façades',
        description: 'Vente finalisée pour ce terrain constructible à Bouskoura. Contactez-nous pour des opportunités similaires dans le secteur.',
        address: 'Bouskoura — quartier résidentiel calme',
        features: ['Terrain d’angle', 'Titre foncier prêt', 'Viabilisé eau & électricité'],
      },
      en: {
        title: 'Corner Titled Land Plot with Two Frontages',
        description: 'Sale successfully closed for this prime residential plot in Bouskoura. Contact us for similar opportunities nearby.',
        address: 'Bouskoura — quiet residential area',
        features: ['Corner Plot', 'Titled Deed Ready', 'Utilities Connected'],
      },
    },
    createdAt: 1733800000000,
  },
];

// Application State
let currentLang = loadLang();
let listings = loadListings();
let favorites = loadFavorites();
let filters = {
  deal: 'all',
  type: 'all',
  area: 'all',
  maxPrice: null,
  favoritesOnly: false,
  sort: 'newest',
};
let activeDetailId = null;

// Secret logo multi-tap state
let logoTapCount = 0;
let logoTapTimer = null;

// DOM References
const listingsGrid = document.getElementById('listings-grid');
const resultsSummary = document.getElementById('results-summary');
const favCountEl = document.getElementById('fav-count');
const favFilterBtn = document.getElementById('fav-filter-btn');
const detailModal = document.getElementById('detail-modal');
const detailContent = document.getElementById('detail-content');
const adminAuthModal = document.getElementById('admin-auth-modal');
const adminAuthForm = document.getElementById('admin-auth-form');
const adminPasswordInput = document.getElementById('admin-password-input');
const authErrorMsg = document.getElementById('auth-error-msg');
const adminModal = document.getElementById('admin-modal');
const adminTableBody = document.getElementById('admin-table-body');
const toastEl = document.getElementById('toast');

function loadLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    if (saved && TRANSLATIONS[saved]) return saved;
  } catch {
    // ignore
  }
  return 'ar';
}

function t(key, ...args) {
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.ar;
  const val = dict[key] ?? TRANSLATIONS.ar[key] ?? key;
  return typeof val === 'function' ? val(...args) : val;
}

function normalizeListing(item) {
  const image = item.image || 'images/hero-villa.jpg';
  return {
    ...item,
    city: item.city || 'الدار البيضاء',
    address: item.address || '',
    floor: item.floor || '',
    furnished: item.furnished || 'unfurnished',
    image,
    images: Array.isArray(item.images) && item.images.length > 0 ? item.images : [image],
    features: Array.isArray(item.features) ? item.features : [],
    baths: Number(item.baths) || 0,
    createdAt: Number(item.createdAt) || Date.now(),
  };
}

function loadListings() {
  if (getSupabase()) {
    // Cloud mode: show defaults instantly, then syncListingsFromSupabase() replaces them.
    return structuredClone(DEFAULT_LISTINGS).map(normalizeListing);
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.listings);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed.map(normalizeListing);
    }
  } catch (e) {
    console.warn('Could not load saved listings:', e);
  }
  return structuredClone(DEFAULT_LISTINGS).map(normalizeListing);
}

function saveListings() {
  if (getSupabase()) return; // never write listings to localStorage in cloud mode
  localStorage.setItem(STORAGE_KEYS.listings, JSON.stringify(listings));
}

// ============================================================
// Supabase integration (optional cloud mode)
// ============================================================
function getSupabase() {
  if (!SUPABASE_CONFIG.url || !SUPABASE_CONFIG.anonKey) return null;
  if (!window.supabase || typeof window.supabase.createClient !== 'function') return null;
  if (!supabaseClient) {
    supabaseClient = window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);
  }
  return supabaseClient;
}

function rowToListing(row) {
  return normalizeListing({
    id: row.id,
    title: row.title,
    deal: row.deal,
    status: row.status,
    type: row.type,
    area: row.area,
    city: row.city,
    address: row.address,
    floor: row.floor,
    furnished: row.furnished,
    price: Number(row.price),
    size: Number(row.size),
    rooms: Number(row.rooms),
    baths: Number(row.baths),
    image: row.image,
    images: Array.isArray(row.images) ? row.images : [],
    features: Array.isArray(row.features) ? row.features : [],
    description: row.description || '',
    i18n: row.i18n && typeof row.i18n === 'object' ? row.i18n : {},
    createdAt: row.created_at ? new Date(row.created_at).getTime() : Date.now(),
  });
}

function listingToRow(item) {
  return {
    title: item.title,
    deal: item.deal,
    status: item.status,
    type: item.type,
    area: item.area,
    city: item.city,
    address: item.address,
    floor: item.floor,
    furnished: item.furnished,
    price: item.price,
    size: item.size,
    rooms: item.rooms,
    baths: item.baths,
    image: item.image,
    images: item.images,
    features: item.features,
    description: item.description,
    i18n: item.i18n || {},
    created_at: new Date(item.createdAt || Date.now()).toISOString(),
  };
}

async function syncListingsFromSupabase() {
  const client = getSupabase();
  if (!client) return false;
  try {
    const { data, error } = await client
      .from('listings')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    listings = (data || []).map(rowToListing);
    renderListings();
    if (adminModal.classList.contains('open')) renderAdminTable();
    return true;
  } catch (err) {
    console.warn('Supabase fetch failed — keeping local/default data:', err);
    return false;
  }
}

async function isAdminUnlocked() {
  const client = getSupabase();
  if (client) {
    try {
      const { data, error } = await client.auth.getSession();
      if (error) return false;
      return Boolean(data?.session);
    } catch {
      return false;
    }
  }
  return sessionStorage.getItem(STORAGE_KEYS.adminSession) === '1';
}

function loadFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.favorites);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveFavorites() {
  localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = String(text ?? '');
  return div.innerHTML;
}

function getLocalizedType(typeKey) {
  return TYPE_LABELS[typeKey]?.[currentLang] || typeKey;
}

function getLocalizedArea(areaKey) {
  return AREA_LABELS[areaKey]?.[currentLang] || areaKey;
}

function getLocalizedCity(cityKey) {
  return CITY_LABELS[cityKey]?.[currentLang] || cityKey;
}

function getLocalizedListing(item) {
  const localized = item.i18n?.[currentLang];
  return {
    title: localized?.title || item.title,
    description: localized?.description || item.description,
    features: localized?.features || item.features || [],
    type: getLocalizedType(item.type),
    area: getLocalizedArea(item.area),
    city: getLocalizedCity(item.city || 'الدار البيضاء'),
    address: localized?.address || item.address || '',
    floor: item.floor || '',
    images: item.images?.length ? item.images : [item.image],
  };
}

function getFurnishedLabel(value) {
  if (value === 'furnished') return t('furnishedYes');
  if (value === 'partly') return t('furnishedPartly');
  return t('furnishedNo');
}

function getFullLocation(loc) {
  return [loc.city, loc.area, loc.address].filter(Boolean).join(' — ');
}

function formatPrice(price, deal) {
  const formatted = Number(price).toLocaleString('en-US');
  return deal === 'rent'
    ? `${formatted} ${t('currency')} ${t('perMonth')}`
    : `${formatted} ${t('currency')}`;
}

function buildWhatsAppUrl(message) {
  return `https://wa.me/${BROKER_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function phoneTelHref() {
  return `tel:${BROKER_CONFIG.phoneDisplay.replace(/[^\d+]/g, '')}`;
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  setTimeout(() => toastEl.classList.remove('show'), 2600);
}

function siteOrigin() {
  return SITE_CONFIG.publicUrl
    ? SITE_CONFIG.publicUrl.replace(/\/$/, '')
    : `${window.location.origin}${window.location.pathname.replace(/index\.html$/, '')}`.replace(/\/$/, '');
}

function updateSeo() {
  const site = siteOrigin();
  const pageUrl = `${site}/`;
  const description = t('seoDescription');
  const title = t('pageTitle');
  const locale = currentLang === 'ar' ? 'ar_MA' : currentLang === 'fr' ? 'fr_MA' : 'en_GB';
  const heroImage = `${site}/${DEFAULT_LISTINGS[0].image.replace(/^\.?\//, '')}`;

  const setMeta = (id, attr, value) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (attr === 'content') el.content = value;
    else el.setAttribute(attr, value);
  };

  setMeta('canonical-url', 'href', pageUrl);
  setMeta('og-title', 'content', title);
  setMeta('og-description', 'content', description);
  setMeta('og-image', 'content', heroImage);
  setMeta('og-url', 'content', pageUrl);
  setMeta('og-locale', 'content', locale);
  setMeta('tw-title', 'content', title);
  setMeta('tw-description', 'content', description);
  setMeta('tw-image', 'content', heroImage);
  document.querySelector('meta[name="description"]').content = description;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: BROKER_CONFIG.name,
    description,
    url: pageUrl,
    image: heroImage,
    telephone: BROKER_CONFIG.phoneDisplay,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Casablanca',
      addressCountry: 'MA',
    },
    areaServed: { '@type': 'Country', name: 'Morocco' },
  };
  const schemaEl = document.getElementById('schema-org');
  if (schemaEl) schemaEl.textContent = JSON.stringify(schema);
}

function loadAnalyticsScript() {
  if (!SITE_CONFIG.analyticsId || window.yamanoAnalyticsLoaded) return;
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(SITE_CONFIG.analyticsId)}`;
  document.head.appendChild(script);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', SITE_CONFIG.analyticsId, { anonymize_ip: true });
  window.yamanoAnalyticsLoaded = true;
}

function getAnalyticsConsent() {
  try {
    return localStorage.getItem(STORAGE_KEYS.analyticsConsent);
  } catch {
    return null;
  }
}

function setAnalyticsConsent(value) {
  try {
    localStorage.setItem(STORAGE_KEYS.analyticsConsent, value);
  } catch {
    // ignore
  }
  if (value === 'accepted') loadAnalyticsScript();
}

function trackEvent(eventName, params = {}) {
  if (getAnalyticsConsent() !== 'accepted' || typeof window.gtag !== 'function') return;
  window.gtag('event', eventName, params);
}

function applyLanguage(lang) {
  if (!TRANSLATIONS[lang]) return;
  currentLang = lang;
  localStorage.setItem(STORAGE_KEYS.lang, lang);

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t('pageTitle');
  updateSeo();

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    el.textContent = t(key);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    el.placeholder = t(key);
  });

  const consentText = document.getElementById('consent-text');
  if (consentText) consentText.textContent = t('consentText');
  const privacyContent = document.getElementById('privacy-content');
  if (privacyContent) privacyContent.innerHTML = `<p>${escapeHtml(t('privacyBody'))}</p>`;

  document.querySelectorAll('option[data-area]').forEach((opt) => {
    opt.textContent = getLocalizedArea(opt.dataset.area);
  });

  initBrokerUI();

  if (detailModal.classList.contains('open') && activeDetailId !== null) {
    openPropertyDetail(activeDetailId);
  }
  if (adminModal.classList.contains('open')) {
    renderAdminTable();
  }
}

function updateCategoryCounts() {
  const active = listings.filter((item) => item.status !== 'sold');
  document.getElementById('count-all').textContent = t('countAvailLabel', active.length);
  document.getElementById('count-apt').textContent = t('countLabel', active.filter((i) => i.type === 'شقة').length);
  document.getElementById('count-villa').textContent = t('countLabel', active.filter((i) => i.type === 'فيلا').length);
  document.getElementById('count-land').textContent = t('countLabel', active.filter((i) => i.type === 'أرض').length);
  document.getElementById('count-comm').textContent = t('countLabel', active.filter((i) => i.type === 'تجاري').length);
}

function getFilteredListings() {
  let result = listings.filter((item) => {
    if (filters.favoritesOnly && !favorites.includes(item.id)) return false;

    if (filters.deal === 'sold') {
      if (item.status !== 'sold') return false;
    } else if (filters.deal !== 'all') {
      if (item.deal !== filters.deal || item.status === 'sold') return false;
    }

    if (filters.type !== 'all' && item.type !== filters.type) return false;
    if (filters.area !== 'all' && item.area !== filters.area) return false;
    if (filters.maxPrice && item.price > filters.maxPrice) return false;

    return true;
  });

  switch (filters.sort) {
    case 'price-asc':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'area-desc':
      result.sort((a, b) => b.size - a.size);
      break;
    default:
      result.sort((a, b) => b.createdAt - a.createdAt);
  }

  return result;
}

function getBadgeInfo(item) {
  if (item.status === 'sold') {
    return {
      text: item.deal === 'rent' ? t('badgeSoldRent') : t('badgeSoldSale'),
      cls: 'status-sold',
    };
  }
  return item.deal === 'rent'
    ? { text: t('badgeRent'), cls: 'status-rent' }
    : { text: t('badgeSale'), cls: 'status-sale' };
}

function renderListings() {
  favCountEl.textContent = favorites.length;
  updateCategoryCounts();

  const items = getFilteredListings();
  resultsSummary.textContent = filters.favoritesOnly
    ? t('summaryFav', items.length)
    : t('summaryAll', items.length);

  if (items.length === 0) {
    listingsGrid.innerHTML = `
      <div class="empty-state">
        <p style="font-size: 1.1rem; font-weight: 700; margin-bottom: 0.5rem;">${escapeHtml(t('emptyTitle'))}</p>
        <p style="margin-bottom: 1rem;">${escapeHtml(t('emptyDesc'))}</p>
        <button class="btn btn-primary btn-sm" id="clear-filters-btn" type="button">${escapeHtml(t('btnShowAll'))}</button>
      </div>
    `;
    document.getElementById('clear-filters-btn').addEventListener('click', resetFilters);
    return;
  }

  listingsGrid.innerHTML = items
    .map((item) => {
      const badge = getBadgeInfo(item);
      const isFav = favorites.includes(item.id);
      const loc = getLocalizedListing(item);
      const waMsg = t('waCardMsg', item, loc.title, getFullLocation(loc));

      return `
        <article class="property-card">
          <div class="card-media">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(loc.title)}" loading="lazy" />
            <span class="status-badge ${badge.cls}">${escapeHtml(badge.text)}</span>
            <button class="fav-btn ${isFav ? 'active' : ''}" data-fav-id="${item.id}" type="button" title="${escapeHtml(t('navFav'))}">
              ${isFav ? '♥' : '♡'}
            </button>
            <span class="card-code">${escapeHtml(t('cardCode'))} #${item.id}</span>
          </div>
          <div class="card-body">
            <div class="card-price">${formatPrice(item.price, item.deal)}</div>
            <h3 class="card-title">${escapeHtml(loc.title)}</h3>
            <div class="card-location">📍 ${escapeHtml(getFullLocation(loc))} • ${escapeHtml(loc.type)}</div>
            <div class="card-specs">
              <span>📐 ${item.size} ${escapeHtml(t('unitSqm'))}</span>
              ${item.rooms > 0 ? `<span>🛏️ ${item.rooms} ${escapeHtml(t('unitRooms'))}</span>` : ''}
              ${item.baths > 0 ? `<span>🚿 ${item.baths} ${escapeHtml(t('unitBaths'))}</span>` : ''}
              <span>🖼️ ${loc.images.length}</span>
            </div>
            <div class="card-actions">
              <button class="btn btn-primary btn-sm" data-detail-id="${item.id}" type="button">${escapeHtml(t('btnDetails'))}</button>
              <a class="btn btn-whatsapp btn-sm" data-wa-track-id="${item.id}" href="${buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener">${escapeHtml(t('btnWaShort'))}</a>
            </div>
            <div class="card-wa-number" dir="ltr">💬 ${escapeHtml(BROKER_CONFIG.phoneDisplay)}</div>
          </div>
        </article>
      `;
    })
    .join('');
}

function resetFilters() {
  filters = {
    deal: 'all',
    type: 'all',
    area: 'all',
    maxPrice: null,
    favoritesOnly: false,
    sort: 'newest',
  };
  document.getElementById('filter-deal').value = 'all';
  document.getElementById('filter-type').value = 'all';
  document.getElementById('filter-area').value = 'all';
  document.getElementById('filter-max-price').value = '';
  document.getElementById('sort-select').value = 'newest';
  favFilterBtn.classList.remove('btn-primary');
  syncActiveControls();
  renderListings();
}

function syncActiveControls() {
  document.querySelectorAll('#categories-grid .category-card').forEach((card) => {
    card.classList.toggle('active', card.dataset.type === filters.type);
  });
  document.querySelectorAll('#deal-pills .pill').forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.deal === filters.deal);
  });
}

function openPropertyDetail(id) {
  const item = listings.find((entry) => entry.id === id);
  if (!item) return;

  activeDetailId = id;
  const badge = getBadgeInfo(item);
  const loc = getLocalizedListing(item);
  const waMsg = t('waDetailMsg', item, loc.title, getFullLocation(loc));

  detailContent.innerHTML = `
    <img class="detail-main-img" id="detail-main-img" src="${escapeHtml(loc.images[0])}" alt="${escapeHtml(loc.title)}" />
    ${loc.images.length > 1 ? `
      <div class="detail-thumbs">
        ${loc.images.map((src, index) => `
          <button class="detail-thumb ${index === 0 ? 'active' : ''}" data-detail-image="${escapeHtml(src)}" type="button" aria-label="${escapeHtml(t('detailPhotos'))} ${index + 1}">
            <img src="${escapeHtml(src)}" alt="" style="width:100%; height:100%; object-fit:cover;" />
          </button>
        `).join('')}
      </div>
    ` : ''}
    <div style="display:flex; flex-wrap:wrap; align-items:center; gap:0.6rem; margin-bottom:0.5rem;">
      <span class="status-badge ${badge.cls}" style="position:static;">${escapeHtml(badge.text)}</span>
      <span style="font-size:0.85rem; color:var(--text-muted);">${escapeHtml(t('cardCode'))} #${item.id}</span>
      <span style="font-size:0.85rem; color:var(--text-muted);">• 📍 ${escapeHtml(getFullLocation(loc))}</span>
    </div>
    <h2 id="detail-title" style="color:var(--primary); font-size:1.45rem;">${escapeHtml(loc.title)}</h2>
    <div style="font-size:1.35rem; font-weight:800; color:var(--accent); margin:0.35rem 0 0.75rem;">
      ${formatPrice(item.price, item.deal)}
    </div>

    <div class="detail-grid">
      <div>
        <h4 style="margin-bottom:0.4rem;">${escapeHtml(t('detailDescTitle'))}</h4>
        <p style="color:var(--text-muted); font-size:0.94rem; line-height:1.8;">${escapeHtml(loc.description)}</p>

        <div class="detail-info-row">
          <span class="feature-tag">📍 ${escapeHtml(t('detailLocation'))} ${escapeHtml(getFullLocation(loc))}</span>
          ${loc.floor ? `<span class="feature-tag">🏢 ${escapeHtml(t('detailFloor'))} ${escapeHtml(loc.floor)}</span>` : ''}
          <span class="feature-tag">🛋️ ${escapeHtml(t('detailFurnished'))} ${escapeHtml(getFurnishedLabel(item.furnished))}</span>
        </div>

        <h4 style="margin-top:1rem; margin-bottom:0.4rem;">${escapeHtml(t('detailSpecsTitle'))}</h4>
        <div class="feature-tags">
          <span class="feature-tag">📐 ${escapeHtml(t('detailSize'))} ${item.size} ${escapeHtml(t('unitSqm'))}</span>
          ${item.rooms > 0 ? `<span class="feature-tag">🛏️ ${escapeHtml(t('detailRooms'))} ${item.rooms}</span>` : ''}
          ${item.baths > 0 ? `<span class="feature-tag">🚿 ${escapeHtml(t('detailBaths'))} ${item.baths}</span>` : ''}
          ${loc.features.map((f) => `<span class="feature-tag">✔ ${escapeHtml(f)}</span>`).join('')}
        </div>
        <p style="font-size:0.82rem; color:var(--text-muted); margin-top:0.5rem;">
          ${escapeHtml(t('detailGpsNote'))}
        </p>
      </div>

      <div>
        <div class="broker-side-box">
          <strong style="display:block; color:var(--primary); margin-bottom:0.25rem;">${escapeHtml(t('detailContactTitle'))}</strong>
          <p style="font-size:0.86rem; color:var(--text-muted); margin-bottom:0.85rem;">${BROKER_CONFIG.name} — ${escapeHtml(t('brandSub'))}</p>
          <div style="display:grid; gap:0.55rem;">
            <a class="btn btn-whatsapp" data-wa-track-id="${item.id}" href="${buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener">${escapeHtml(t('detailWaBtn'))}</a>
            <a class="btn btn-outline" href="${phoneTelHref()}">${escapeHtml(t('detailCallBtn'))} ${escapeHtml(BROKER_CONFIG.phoneDisplay)}</a>
          </div>
          <div class="detail-wa-number" dir="ltr">
            <span>${escapeHtml(t('navWhatsapp'))}:</span>
            <a href="${buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener">${escapeHtml(BROKER_CONFIG.phoneDisplay)}</a>
          </div>
        </div>

        ${item.deal === 'sale' && item.status !== 'sold' ? `
          <div class="calc-box">
            <strong style="display:block; color:var(--primary); font-size:0.92rem; margin-bottom:0.6rem;">${escapeHtml(t('calcTitle'))}</strong>
            <div class="field" style="margin-bottom:0.55rem;">
              <label for="calc-down">${escapeHtml(t('calcDown'))}</label>
              <input type="number" id="calc-down" value="20" min="10" max="80" />
            </div>
            <div class="field" style="margin-bottom:0.65rem;">
              <label for="calc-years">${escapeHtml(t('calcYears'))}</label>
              <input type="number" id="calc-years" value="20" min="5" max="30" />
            </div>
            <div style="font-size:0.88rem; color:var(--text-muted);">
              ${escapeHtml(t('calcMonthly'))} <strong id="calc-monthly" style="color:var(--primary);"></strong>
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;

  if (item.deal === 'sale' && item.status !== 'sold') {
    const downInput = document.getElementById('calc-down');
    const yearsInput = document.getElementById('calc-years');
    const monthlyOutput = document.getElementById('calc-monthly');

    const updateMortgage = () => {
      const downPct = Math.min(80, Math.max(10, Number(downInput.value) || 20));
      const years = Math.min(30, Math.max(5, Number(yearsInput.value) || 20));
      const loan = item.price * (1 - downPct / 100);
      const monthlyRate = 0.045 / 12;
      const months = years * 12;
      const payment = (loan * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));
      monthlyOutput.textContent = `${Math.round(payment).toLocaleString('en-US')} ${t('currency')}`;
    };

    downInput.addEventListener('input', updateMortgage);
    yearsInput.addEventListener('input', updateMortgage);
    updateMortgage();
  }

  const thumbs = detailContent.querySelectorAll('[data-detail-image]');
  thumbs.forEach((button) => {
    button.addEventListener('click', () => {
      const mainImg = document.getElementById('detail-main-img');
      if (!mainImg) return;
      mainImg.src = button.dataset.detailImage;
      thumbs.forEach((b) => b.classList.toggle('active', b === button));
    });
  });

  trackEvent('view_item', {
    value: item.price,
    items: [{ item_id: String(item.id), item_name: loc.title, item_type: loc.type }],
  });

  detailModal.classList.add('open');
}

function renderAdminTable() {
  adminTableBody.innerHTML = listings
    .map((item) => {
      const isSold = item.status === 'sold';
      const loc = getLocalizedListing(item);
      return `
        <tr>
          <td>#${item.id}</td>
          <td>${escapeHtml(loc.title)}</td>
          <td>${Number(item.price).toLocaleString('en-US')}</td>
          <td>${escapeHtml(isSold ? t('adminStatusClosed') : t('adminStatusAvail'))}</td>
          <td style="display:flex; gap:0.4rem; flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" data-toggle-status="${item.id}" type="button">
              ${escapeHtml(isSold ? t('adminToggleReopen') : t('adminToggleSold'))}
            </button>
            <button class="btn btn-outline btn-sm" style="color:var(--danger);" data-delete-id="${item.id}" type="button">${escapeHtml(t('adminDelete'))}</button>
          </td>
        </tr>
      `;
    })
    .join('');
}

// Secret Admin Panel Trigger (5 taps on the brand logo)
async function openSecretAdmin() {
  if (await isAdminUnlocked()) {
    renderAdminTable();
    adminModal.classList.add('open');
  } else {
    authErrorMsg.textContent = '';
    adminPasswordInput.value = '';
    showAdminAuthModal();
  }
}

function showAdminAuthModal() {
  const client = getSupabase();
  const emailField = document.getElementById('admin-email-field');
  if (emailField) emailField.style.display = client ? '' : 'none';
  adminAuthModal.classList.add('open');
  setTimeout(() => {
    const emailInput = document.getElementById('admin-email-input');
    if (client && emailInput && !emailInput.value.trim()) emailInput.focus();
    else adminPasswordInput.focus();
  }, 50);
}

const brandTrigger = document.getElementById('brand-logo-trigger');
brandTrigger.addEventListener('click', () => {
  logoTapCount += 1;
  clearTimeout(logoTapTimer);

  if (logoTapCount >= 5) {
    logoTapCount = 0;
    openSecretAdmin();
    return;
  }

  logoTapTimer = setTimeout(() => {
    logoTapCount = 0;
  }, 2500);
});

brandTrigger.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    brandTrigger.click();
  }
});

adminAuthForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const client = getSupabase();

  if (client) {
    const emailInput = document.getElementById('admin-email-input');
    const email = (emailInput?.value || SUPABASE_CONFIG.adminEmail || '').trim();
    if (!email) {
      authErrorMsg.textContent = t('authMissingEmail');
      emailInput?.focus();
      return;
    }
    authErrorMsg.textContent = '';
    const submitBtn = adminAuthForm.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;
    try {
      const { error } = await client.auth.signInWithPassword({
        email,
        password: adminPasswordInput.value,
      });
      if (error) {
        authErrorMsg.textContent = t('authWrongPass');
        adminPasswordInput.select();
        return;
      }
      adminAuthModal.classList.remove('open');
      renderAdminTable();
      adminModal.classList.add('open');
      showToast(t('toastAdminUnlocked'));
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
    return;
  }

  if (adminPasswordInput.value === BROKER_CONFIG.adminPassword) {
    sessionStorage.setItem(STORAGE_KEYS.adminSession, '1');
    adminAuthModal.classList.remove('open');
    renderAdminTable();
    adminModal.classList.add('open');
    showToast(t('toastAdminUnlocked'));
  } else {
    authErrorMsg.textContent = t('authWrongPass');
    adminPasswordInput.select();
  }
});

document.getElementById('close-auth-modal').addEventListener('click', () => adminAuthModal.classList.remove('open'));
adminAuthModal.addEventListener('click', (e) => {
  if (e.target === adminAuthModal) adminAuthModal.classList.remove('open');
});

document.getElementById('lock-admin-btn').addEventListener('click', async () => {
  const client = getSupabase();
  if (client) {
    try {
      await client.auth.signOut();
    } catch (err) {
      console.warn('Supabase sign-out failed:', err);
    }
  }
  sessionStorage.removeItem(STORAGE_KEYS.adminSession);
  adminModal.classList.remove('open');
  showToast(t('toastAdminLocked'));
});

// Language switcher listeners
document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    applyLanguage(btn.dataset.lang);
  });
});

// Search & Filter Event Listeners
document.getElementById('hero-search-form').addEventListener('submit', (e) => {
  e.preventDefault();
  filters.deal = document.getElementById('filter-deal').value;
  filters.type = document.getElementById('filter-type').value;
  filters.area = document.getElementById('filter-area').value;
  const maxVal = Number(document.getElementById('filter-max-price').value);
  filters.maxPrice = maxVal > 0 ? maxVal : null;
  filters.favoritesOnly = false;
  favFilterBtn.classList.remove('btn-primary');

  syncActiveControls();
  renderListings();
  trackEvent('search', {
    deal: filters.deal,
    property_type: filters.type,
    area: filters.area,
    max_price: filters.maxPrice || 0,
    results: getFilteredListings().length,
  });
  document.getElementById('listings-section').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('categories-grid').addEventListener('click', (e) => {
  const card = e.target.closest('.category-card');
  if (!card) return;
  filters.type = card.dataset.type;
  document.getElementById('filter-type').value = filters.type;
  syncActiveControls();
  renderListings();
  document.getElementById('listings-section').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('deal-pills').addEventListener('click', (e) => {
  const pill = e.target.closest('.pill');
  if (!pill) return;
  filters.deal = pill.dataset.deal;
  if (filters.deal !== 'sold') {
    document.getElementById('filter-deal').value = filters.deal;
  }
  syncActiveControls();
  renderListings();
});

document.getElementById('sort-select').addEventListener('change', (e) => {
  filters.sort = e.target.value;
  renderListings();
});

favFilterBtn.addEventListener('click', () => {
  filters.favoritesOnly = !filters.favoritesOnly;
  favFilterBtn.classList.toggle('btn-primary', filters.favoritesOnly);
  renderListings();
  document.getElementById('listings-section').scrollIntoView({ behavior: 'smooth' });
});

listingsGrid.addEventListener('click', (e) => {
  const favBtn = e.target.closest('[data-fav-id]');
  if (favBtn) {
    const id = Number(favBtn.dataset.favId);
    if (favorites.includes(id)) {
      favorites = favorites.filter((f) => f !== id);
      showToast(t('toastFavRemoved'));
    } else {
      favorites.push(id);
      showToast(t('toastFavAdded'));
    }
    saveFavorites();
    renderListings();
    return;
  }

  const detailBtn = e.target.closest('[data-detail-id]');
  if (detailBtn) {
    openPropertyDetail(Number(detailBtn.dataset.detailId));
    return;
  }

  const waLink = e.target.closest('[data-wa-track-id]');
  if (waLink) {
    trackEvent('contact_whatsapp', { property_id: waLink.dataset.waTrackId });
  }
});

// Modals Open/Close
document.getElementById('close-detail-modal').addEventListener('click', () => {
  detailModal.classList.remove('open');
  activeDetailId = null;
});
detailModal.addEventListener('click', (e) => {
  if (e.target === detailModal) {
    detailModal.classList.remove('open');
    activeDetailId = null;
  }
});

document.getElementById('close-admin-modal').addEventListener('click', () => adminModal.classList.remove('open'));
adminModal.addEventListener('click', (e) => {
  if (e.target === adminModal) adminModal.classList.remove('open');
});

// Admin Add Listing
document.getElementById('add-listing-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const nextId = listings.reduce((max, item) => Math.max(max, item.id), 100) + 1;

  const mainImage = document.getElementById('new-image').value;
  const galleryImages = Array.from(document.querySelectorAll('.new-gallery-check:checked'))
    .map((el) => el.value)
    .filter((src) => src !== mainImage);
  const newListing = normalizeListing({
    id: nextId,
    title: document.getElementById('new-title').value.trim(),
    price: Number(document.getElementById('new-price').value),
    deal: document.getElementById('new-deal').value,
    status: 'available',
    type: document.getElementById('new-type').value,
    area: document.getElementById('new-area-name').value,
    city: document.getElementById('new-city').value.trim() || 'الدار البيضاء',
    address: document.getElementById('new-address').value.trim(),
    floor: document.getElementById('new-floor').value.trim(),
    furnished: document.getElementById('new-furnished').value,
    size: Number(document.getElementById('new-size').value),
    rooms: Number(document.getElementById('new-rooms').value) || 0,
    baths: Number(document.getElementById('new-baths').value) || 0,
    image: mainImage,
    images: [mainImage, ...galleryImages],
    features: document.getElementById('new-features').value
      .split(/[,،]/)
      .map((f) => f.trim())
      .filter(Boolean),
    description: document.getElementById('new-desc').value.trim() || t('defaultNewDesc'),
    createdAt: Date.now(),
  });

  const client = getSupabase();
  let saved = newListing;

  if (client) {
    const submitBtn = e.target.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;
    const { data, error } = await client
      .from('listings')
      .insert(listingToRow(newListing))
      .select()
      .single();
    if (submitBtn) submitBtn.disabled = false;
    if (error) {
      console.error('Supabase insert failed:', error);
      showToast(t('toastSaveError'));
      return;
    }
    saved = rowToListing(data);
  }

  listings.unshift(saved);
  if (!client) saveListings();
  renderAdminTable();
  renderListings();
  e.target.reset();
  showToast(t('toastPublished', saved.id));
  trackEvent('admin_publish_property', { value: saved.id });
});

adminTableBody.addEventListener('click', async (e) => {
  const toggleBtn = e.target.closest('[data-toggle-status]');
  if (toggleBtn) {
    const id = Number(toggleBtn.dataset.toggleStatus);
    const target = listings.find((i) => i.id === id);
    if (!target) return;
    const nextStatus = target.status === 'sold' ? 'available' : 'sold';
    const client = getSupabase();
    if (client) {
      const { error } = await client.from('listings').update({ status: nextStatus }).eq('id', id);
      if (error) {
        console.error('Supabase update failed:', error);
        showToast(t('toastSaveError'));
        return;
      }
    }
    target.status = nextStatus;
    if (!client) saveListings();
    renderAdminTable();
    renderListings();
    showToast(t('toastUpdated'));
    return;
  }

  const deleteBtn = e.target.closest('[data-delete-id]');
  if (deleteBtn) {
    const id = Number(deleteBtn.dataset.deleteId);
    const client = getSupabase();
    if (client) {
      const { error } = await client.from('listings').delete().eq('id', id);
      if (error) {
        console.error('Supabase delete failed:', error);
        showToast(t('toastSaveError'));
        return;
      }
    }
    listings = listings.filter((i) => i.id !== id);
    if (!client) saveListings();
    renderAdminTable();
    renderListings();
    showToast(t('toastDeleted'));
  }
});

document.getElementById('reset-demo-btn').addEventListener('click', async () => {
  const defaults = structuredClone(DEFAULT_LISTINGS).map(normalizeListing);
  const client = getSupabase();

  if (client) {
    const { error: deleteError } = await client.from('listings').delete().neq('id', 0);
    if (deleteError) {
      console.error('Supabase reset (delete) failed:', deleteError);
      showToast(t('toastSaveError'));
      return;
    }
    const { error: insertError } = await client
      .from('listings')
      .insert(defaults.map((item) => ({ id: item.id, ...listingToRow(item) })));
    if (insertError) {
      console.error('Supabase reset (insert) failed:', insertError);
      showToast(t('toastSaveError'));
      return;
    }
    await syncListingsFromSupabase();
  } else {
    listings = defaults;
    saveListings();
    renderAdminTable();
    renderListings();
  }
  showToast(t('toastReset'));
});

// Owner Lead Form
document.getElementById('owner-lead-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('owner-name').value.trim();
  const phone = document.getElementById('owner-phone').value.trim();
  const typeEl = document.getElementById('owner-type');
  const dealEl = document.getElementById('owner-deal');
  const typeText = typeEl.options[typeEl.selectedIndex]?.text || typeEl.value;
  const dealText = dealEl.options[dealEl.selectedIndex]?.text || dealEl.value;
  const notes = document.getElementById('owner-notes').value.trim();

  const message = t('waOwnerMsg', name, phone, typeText, dealText, notes);
  window.open(buildWhatsAppUrl(message), '_blank', 'noopener');
  showToast(t('toastWaOwner'));
  e.target.reset();
});

// Mobile navigation drawer
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileNavDrawer = document.getElementById('mobile-nav-drawer');

if (mobileMenuBtn && mobileNavDrawer) {
  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mobileNavDrawer.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  mobileNavDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNavDrawer.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// Init static broker labels & links
function initBrokerUI() {
  document.getElementById('broker-brand-name').textContent = BROKER_CONFIG.brandName;
  document.getElementById('broker-brand-short').textContent = BROKER_CONFIG.brandShortName;
  document.getElementById('broker-brand-sub').textContent = t('brandSub');
  const footerPhoneLink = document.getElementById('footer-phone-link');
  footerPhoneLink.textContent = BROKER_CONFIG.phoneDisplay;
  footerPhoneLink.href = phoneTelHref();
  document.getElementById('footer-wa-number').textContent = BROKER_CONFIG.phoneDisplay;
  document.getElementById('year-now').textContent = new Date().getFullYear();

  const defaultWa = buildWhatsAppUrl(t('waGreeting'));
  document.getElementById('header-whatsapp').href = defaultWa;
  document.getElementById('floating-whatsapp').href = defaultWa;
  document.getElementById('footer-whatsapp').href = defaultWa;

  renderListings();
}

// Privacy consent & analytics
function initConsent() {
  const banner = document.getElementById('consent-banner');
  const saved = getAnalyticsConsent();

  if (saved === 'accepted') {
    loadAnalyticsScript();
  } else if (!saved && banner) {
    banner.classList.add('open');
  }

  document.getElementById('consent-accept')?.addEventListener('click', () => {
    setAnalyticsConsent('accepted');
    banner?.classList.remove('open');
    showToast(t('consentAccept'));
    trackEvent('consent_update', { granted: true });
  });

  document.getElementById('consent-reject')?.addEventListener('click', () => {
    setAnalyticsConsent('rejected');
    banner?.classList.remove('open');
    showToast(t('consentReject'));
  });

  const privacyModal = document.getElementById('privacy-modal');
  document.getElementById('privacy-open')?.addEventListener('click', () => privacyModal?.classList.add('open'));
  document.getElementById('cookie-settings')?.addEventListener('click', () => {
    privacyModal?.classList.remove('open');
    banner?.classList.add('open');
  });
  document.getElementById('privacy-close')?.addEventListener('click', () => privacyModal?.classList.remove('open'));
  document.getElementById('privacy-done')?.addEventListener('click', () => privacyModal?.classList.remove('open'));
  privacyModal?.addEventListener('click', (e) => {
    if (e.target === privacyModal) privacyModal.classList.remove('open');
  });
}

async function initSupabase() {
  const client = getSupabase();
  if (!client) return;
  const emailField = document.getElementById('admin-email-field');
  if (emailField) emailField.style.display = '';
  const emailInput = document.getElementById('admin-email-input');
  if (emailInput && SUPABASE_CONFIG.adminEmail && !emailInput.value) {
    emailInput.value = SUPABASE_CONFIG.adminEmail;
  }
  await syncListingsFromSupabase();
}

applyLanguage(currentLang);
initConsent();
initSupabase();
