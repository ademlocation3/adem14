import type { LanguageCode } from './domainTranslations';

type LangMap<T = string> = Record<Exclude<LanguageCode, 'ar'>, T>;

export const ENCYC_UI_COPY: Record<
  LanguageCode,
  {
    orderFamilyLine: string;
    primaryName: string;
    altNamesLine: string;
    heroSummary: string;
    localAtlasNote: string;
    commonsImgAlt: string;
    localImgAlt: string;
    localImgNote: string;
    heroImgAlt: string;
    heroImgLabel: string;
    chaptersNavAria: string;
    ch1LeadP1: string;
    ch1LeadP2: string;
    tableRank: string;
    tableCommonName: string;
    tableScientificName: string;
    bioColMetric: string;
    bioColGlobal: string;
    bioColParva: string;
    bioColUnit: string;
    bioColNote: string;
    sexTabAria: string;
    faceMaskLabel: string;
    crownNapeLabel: string;
    shouldersLabel: string;
    billGapeLabel: string;
    bodyChestLabel: string;
    wingTailLabel: string;
    fieldReliabilityLabel: string;
    algerianNativeTag: string;
    subDistLabel: string;
    subMorphLabel: string;
    habTitle: string;
    habSubtitle: string;
    habWilayasPrefix: string;
    legalBodyP1: string;
    legalBodyP2: string;
    legalAlgeriaNote: string;
  }
> = {
  ar: {
    orderFamilyLine: 'العصفوريات · فصيلة الشرشوريات',
    primaryName: 'الحسون الأوروبي',
    altNamesLine: 'European Goldfinch · Chardonneret élégant · في الجزائر: المقنين',
    heroSummary:
      'طائر مغرّد صغير من فصيلة الشرشوريات يمتد نطاقه الطبيعي عبر المنطقة القطبية القديمة (البالياركتيك) من جزر المحيط الأطلسي وشمال إفريقيا حتى سيبيريا وآسيا الوسطى. يُعرَف بقناعه القرمزي اللافت وشريطه الجناحي الذهبي وتغريده السائل السريع الذي جعله محور الدراسات الصوتية والتراث الميداني في الجزائر وحوض المتوسط.',
    localAtlasNote:
      'لوحة الأرشيف المرجعية للحسون الأوراسي المغاربي Carduelis carduelis parva — الأطلس التلي، الجزائر',
    commonsImgAlt: 'الحسون الأوروبي — صورة Wikimedia Commons',
    localImgAlt: 'الحسون الأوروبي — صورة الأرشيف المحلي',
    localImgNote: 'صورة تعريفية محلية مرفقة في ملف بيانات أرشيف chard-dz',
    heroImgAlt: 'الحسون الأوروبي المغاربي (المقنين) في الأطلس التلي الجزائري',
    heroImgLabel: 'الأطلس الجزائري',
    chaptersNavAria: 'فصول موسوعة الحسون الأوروبي',
    ch1LeadP1:
      'وصف عالم الطبيعة السويدي كارولوس لينيوس هذا النوع لأول مرة علمياً سنة 1758 في الطبعة العاشرة من كتابه الشهير Systema Naturae تحت الاسم الأصلي Fringilla carduelis Linnaeus, 1758، قبل نقله إلى جنس Carduelis الذي أنشأه عالم الحيوان الفرنسي ماثوران جاك بريسون عام 1760.',
    ch1LeadP2:
      'ويرتبط الاسم اللاتيني Carduelis مباشرةً بنبات الشوك (Carduus) — تماماً كما يشتق الاسم الفرنسي Chardonneret من chardon — نظراً لاعتماده الغذائي الوثيق على بذور النباتات الشوكية البرية. أما في الجزائر والمغرب العربي فيُعرَف شعبياً وعلمياً باسم «المقنين».',
    tableRank: 'المرتبة',
    tableCommonName: 'المسمى العربي',
    tableScientificName: 'الاسم العلمي',
    bioColMetric: 'المؤشر القياسي',
    bioColGlobal: 'النطاق العام للنوع',
    bioColParva: 'سلالة الجزائر (C. c. parva)',
    bioColUnit: 'الوحدة',
    bioColNote: 'ملاحظة علمية',
    sexTabAria: 'اختيار المرحلة أو الجنس للمقارنة',
    faceMaskLabel: 'القناع الوجهي الأحمر',
    crownNapeLabel: 'القلنسوة والطوق العنقي',
    shouldersLabel: 'أكتاف الجناح (ثنية الكتف)',
    billGapeLabel: 'المنقار واستقامة الفكين',
    bodyChestLabel: 'الصدر والظهر',
    wingTailLabel: 'الجناحان والذيل',
    fieldReliabilityLabel: 'دقة الفحص الميداني:',
    algerianNativeTag: ' · السلالة الأصيلة المتكاثرة في الجزائر',
    subDistLabel: 'الانتشار الجغرافي:',
    subMorphLabel: 'السمات الشكلية:',
    habTitle: 'الانتشار والموائل الطبيعية في الجزائر',
    habSubtitle:
      'مقيم متكاثر في القسم الشمالي من الجزائر، يرتاد المناطق الزراعية المفتوحة والأحراش وبساتين الأشجار المثمرة من مستوى سطح البحر حتى 2,000 متر.',
    habWilayasPrefix: 'أبرز الولايات:',
    legalBodyP1:
      'يصنف الاتحاد الدولي لصون الطبيعة (IUCN) الحسون الأوروبي عالمياً ضمن فئة غير مهدد (Least Concern) بفضل اتساع رقعته الجغرافية الأوراسية وتعداداته الكبيرة في أوروبا. غير أن السلالة المغاربية المحلية (C. c. parva) تواجه في الجزائر وشمال إفريقيا ضغوطاً محلية شديدة ناجمة عن الصيد غير القانوني والاتجار بالأفراد البرية وتراجع المساحات الشوكية البرية.',
    legalBodyP2:
      'وتشجّع منصة chard-dz على التوثيق الصوتي والبصري في الطبيعة وعلى التربية المسؤولة للطيور المحجّلة المولودة في الأسر فقط دون أي مساس بالقطعان البرية.',
    legalAlgeriaNote:
      'محمي بموجب التنظيم الجزائري للحياة البرية؛ يُمنع صيده من الطبيعة أو الاتجار بالأفراد البرية.',
  },
  fr: {
    orderFamilyLine: 'Passériformes · Famille des Fringillidés',
    primaryName: 'Chardonneret élégant',
    altNamesLine: 'European Goldfinch · Jilguero europeo · En Algérie : El-Meqnine (المقنين)',
    heroSummary:
      'Petit passereau chanteur de la famille des Fringillidés répandu dans tout le Paléarctique, des îles atlantiques et d’Afrique du Nord jusqu’en Sibérie et en Asie centrale. Reconnaissable à son masque facial cramoisi, sa bande alaire jaune doré et son chant fluide et rapide, il occupe une place majeure dans la bioacoustique et le patrimoine naturaliste d’Algérie et du bassin méditerranéen.',
    localAtlasNote:
      'Planche de référence de l’archive — Chardonneret élégant maghrébin (Carduelis carduelis parva), Atlas tellien, Algérie',
    commonsImgAlt: 'Chardonneret élégant — image Wikimedia Commons',
    localImgAlt: 'Chardonneret élégant — image locale de l’archive',
    localImgNote: 'Photographie de référence locale intégrée aux données de l’archive chard-dz',
    heroImgAlt: 'Chardonneret élégant maghrébin dans l’Atlas tellien, Algérie',
    heroImgLabel: 'Atlas algérien',
    chaptersNavAria: 'Chapitres de l’encyclopédie du Chardonneret élégant',
    ch1LeadP1:
      'Carl von Linné décrivit scientifiquement cette espèce en 1758 dans la 10e édition de son Systema Naturae sous le protonyme Fringilla carduelis Linnaeus, 1758, avant son transfert dans le genre Carduelis établi par le zoologiste français Mathurin Jacques Brisson en 1760.',
    ch1LeadP2:
      'Le nom latin Carduelis renvoie directement au chardon (Carduus) — tout comme le nom français « Chardonneret » vient de chardon — en raison de son régime étroitement lié aux graines de plantes épineuses sauvages. En Algérie et au Maghreb, il est universellement connu sous le nom d’« El-Meqnine ».',
    tableRank: 'Rang',
    tableCommonName: 'Nom vernaculaire',
    tableScientificName: 'Nom scientifique',
    bioColMetric: 'Paramètre biométrique',
    bioColGlobal: 'Plage globale de l’espèce',
    bioColParva: 'Sous-espèce d’Algérie (C. c. parva)',
    bioColUnit: 'Unité',
    bioColNote: 'Observation scientifique',
    sexTabAria: 'Sélectionner le sexe ou l’âge pour comparer',
    faceMaskLabel: 'Masque facial cramoisi',
    crownNapeLabel: 'Calotte et demi-collier',
    shouldersLabel: 'Couvertures alaires (pliure d’épaule)',
    billGapeLabel: 'Bec et ligne commissurale',
    bodyChestLabel: 'Poitrine et manteau',
    wingTailLabel: 'Ailes et queue',
    fieldReliabilityLabel: 'Fiabilité sur le terrain :',
    algerianNativeTag: ' · Sous-espèce indigène nicheuse en Algérie',
    subDistLabel: 'Répartition géographique :',
    subMorphLabel: 'Caractères morphologiques :',
    habTitle: 'Répartition et habitats naturels en Algérie',
    habSubtitle:
      'Résident nicheur dans le nord de l’Algérie, fréquentant les zones agricoles ouvertes, les maquis et les vergers arboricoles du niveau de la mer jusqu’à 2 000 m d’altitude.',
    habWilayasPrefix: 'Principales wilayas :',
    legalBodyP1:
      'L’Union internationale pour la conservation de la nature (UICN) classe le Chardonneret élégant en Préoccupation mineure (LC) à l’échelle mondiale grâce à son immense aire paléarctique. Toutefois, la sous-espèce maghrébine locale (C. c. parva) subit en Algérie et en Afrique du Nord une forte pression due au braconnage, au commerce illégal d’individus sauvages et au recul des friches à chardons.',
    legalBodyP2:
      'La plateforme chard-dz encourage exclusivement la documentation acoustique et visuelle en milieu naturel ainsi que l’élevage responsable d’oiseaux bagués nés en captivité, sans aucun prélèvement sur les populations sauvages.',
    legalAlgeriaNote:
      'Protégé par la réglementation algérienne sur la faune sauvage ; la capture et le commerce d’individus prélevés dans la nature sont strictement interdits.',
  },
  en: {
    orderFamilyLine: 'Passeriformes · Family Fringillidae',
    primaryName: 'European Goldfinch',
    altNamesLine: 'Chardonneret élégant · Jilguero europeo · In Algeria: El-Meqnine (المقنين)',
    heroSummary:
      'A small passerine finch of the family Fringillidae naturally distributed across the Palearctic from the Atlantic islands and North Africa to Siberia and Central Asia. Renowned for its crimson facial mask, golden-yellow wing bar, and rapid liquid warble, it stands at the heart of bioacoustic studies and field heritage in Algeria and the Mediterranean basin.',
    localAtlasNote:
      'Reference archive plate — Maghrebi European Goldfinch (Carduelis carduelis parva), Tell Atlas, Algeria',
    commonsImgAlt: 'European Goldfinch — Wikimedia Commons photograph',
    localImgAlt: 'European Goldfinch — local archive photograph',
    localImgNote: 'Local reference photograph bundled with the chard-dz archive dataset',
    heroImgAlt: 'Maghrebi European Goldfinch in the Tell Atlas, Algeria',
    heroImgLabel: 'Algerian Atlas',
    chaptersNavAria: 'European Goldfinch Encyclopedia chapters',
    ch1LeadP1:
      'Swedish naturalist Carl Linnaeus first formally described the species in 1758 in the 10th edition of Systema Naturae under the protonym Fringilla carduelis Linnaeus, 1758, before it was moved to the genus Carduelis established by French zoologist Mathurin Jacques Brisson in 1760.',
    ch1LeadP2:
      'The Latin name Carduelis derives directly from thistle (Carduus)—just as the French name Chardonneret stems from chardon—reflecting its specialized diet on wild thistle seeds. Across Algeria and the Maghreb, it is widely known as “El-Meqnine”.',
    tableRank: 'Taxonomic Rank',
    tableCommonName: 'Common Name',
    tableScientificName: 'Scientific Name',
    bioColMetric: 'Biometric Metric',
    bioColGlobal: 'Global Species Range',
    bioColParva: 'Algerian Subspecies (C. c. parva)',
    bioColUnit: 'Unit',
    bioColNote: 'Scientific Note',
    sexTabAria: 'Select age or sex profile to compare',
    faceMaskLabel: 'Crimson Facial Mask',
    crownNapeLabel: 'Crown & Half-Collar',
    shouldersLabel: 'Lesser Wing Coverts (Shoulder)',
    billGapeLabel: 'Bill & Commissure Line',
    bodyChestLabel: 'Chest & Mantle',
    wingTailLabel: 'Wings & Tail',
    fieldReliabilityLabel: 'Field Identification Reliability:',
    algerianNativeTag: ' · Native breeding subspecies in Algeria',
    subDistLabel: 'Geographic Range:',
    subMorphLabel: 'Morphological Traits:',
    habTitle: 'Distribution & Natural Habitats in Algeria',
    habSubtitle:
      'Resident breeder across northern Algeria, inhabiting open farmlands, scrublands, and fruit orchards from sea level up to 2,000 m elevation.',
    habWilayasPrefix: 'Key Wilayas:',
    legalBodyP1:
      'Globally, the IUCN classifies the European Goldfinch as Least Concern (LC) due to its vast Palearctic range and abundant European populations. Nevertheless, the local Maghrebi subspecies (C. c. parva) faces severe regional pressure in Algeria and North Africa from illegal trapping, trade of wild-caught individuals, and loss of wild thistle habitats.',
    legalBodyP2:
      'The chard-dz platform promotes non-invasive bioacoustic and visual field documentation, alongside ethical aviculture limited strictly to closed-ringed captive-bred birds without harming wild populations.',
    legalAlgeriaNote:
      'Protected under Algerian wildlife regulations; trapping from the wild and trading wild-caught individuals are prohibited.',
  },
  es: {
    orderFamilyLine: 'Paseriformes · Familia Fringillidae',
    primaryName: 'Jilguero europeo',
    altNamesLine: 'European Goldfinch · Chardonneret élégant · En Argelia: El-Meqnine (المقنين)',
    heroSummary:
      'Pequeño pájaro cantor de la familia Fringillidae distribuido de forma natural por el Paleártico, desde las islas atlánticas y el norte de África hasta Siberia y Asia central. Célebre por su máscara facial carmesí, su franja alar amarillo dorada y su canto fluido y veloz, constituye el eje de los estudios bioacústicos y del patrimonio natural en Argelia y la cuenca mediterránea.',
    localAtlasNote:
      'Lámina de referencia del archivo — Jilguero magrebí (Carduelis carduelis parva), Atlas teliano, Argelia',
    commonsImgAlt: 'Jilguero europeo — fotografía de Wikimedia Commons',
    localImgAlt: 'Jilguero europeo — fotografía local del archivo',
    localImgNote: 'Fotografía local de referencia incluida en los datos del archivo chard-dz',
    heroImgAlt: 'Jilguero europeo magrebí en el Atlas teliano, Argelia',
    heroImgLabel: 'Atlas argelino',
    chaptersNavAria: 'Capítulos de la enciclopedia del Jilguero europeo',
    ch1LeadP1:
      'Carl von Linneo describió científicamente esta especie en 1758 en la 10.ª edición de Systema Naturae bajo el protónimo Fringilla carduelis Linnaeus, 1758, antes de su traslado al género Carduelis creado por el zoólogo francés Mathurin Jacques Brisson en 1760.',
    ch1LeadP2:
      'El nombre latino Carduelis procede directamente del cardo (Carduus) —igual que en francés Chardonneret deriva de chardon— por su estrecha dependencia alimentaria de las semillas de cardos silvestres. En Argelia y el Magreb recibe popularmente el nombre de «El-Meqnine».',
    tableRank: 'Rango taxonómico',
    tableCommonName: 'Nombre común',
    tableScientificName: 'Nombre científico',
    bioColMetric: 'Indicador biométrico',
    bioColGlobal: 'Rango global de la especie',
    bioColParva: 'Subespecie de Argelia (C. c. parva)',
    bioColUnit: 'Unidad',
    bioColNote: 'Nota científica',
    sexTabAria: 'Seleccionar sexo o edad para comparar',
    faceMaskLabel: 'Máscara facial carmesí',
    crownNapeLabel: 'Píleo y semicollar nucal',
    shouldersLabel: 'Coberteras menores (Hombro)',
    billGapeLabel: 'Pico y línea comisural',
    bodyChestLabel: 'Pecho y manto',
    wingTailLabel: 'Alas y cola',
    fieldReliabilityLabel: 'Fiabilidad de campo:',
    algerianNativeTag: ' · Subespecie autóctona reproductora en Argelia',
    subDistLabel: 'Distribución geográfica:',
    subMorphLabel: 'Rasgos morfológicos:',
    habTitle: 'Distribución y hábitats naturales en Argelia',
    habSubtitle:
      'Residente reproductor en el norte de Argelia; frecuenta cultivos abiertos, matorrales y huertos frutales desde el nivel del mar hasta los 2.000 m de altitud.',
    habWilayasPrefix: 'Principales wilayas:',
    legalBodyP1:
      'La UICN cataloga globalmente al Jilguero europeo como Preocupación Menor (LC) gracias a su amplia área paleártica. Sin embargo, la subespecie magrebí local (C. c. parva) sufre en Argelia y el norte de África una fuerte presión por la captura ilegal, el comercio de ejemplares silvestres y la pérdida de herbazales de cardo.',
    legalBodyP2:
      'La plataforma chard-dz impulsa exclusivamente la documentación sonora y visual en libertad y la cría responsable de aves anilladas nacidas en cautividad sin afectar a las poblaciones silvestres.',
    legalAlgeriaNote:
      'Protegido por la normativa argelina de fauna silvestre; se prohíbe su captura en el medio natural y la venta de aves silvestres.',
  },
};

export const TAXONOMY_ROW_TRANSLATIONS: Record<
  string,
  LangMap<{ rank: string; value: string; note?: string }>
> = {
  Regnum: {
    fr: { rank: 'Règne', value: 'Animaux' },
    en: { rank: 'Kingdom', value: 'Animals' },
    es: { rank: 'Reino', value: 'Animales' },
  },
  Phylum: {
    fr: { rank: 'Embranchement', value: 'Chordés' },
    en: { rank: 'Phylum', value: 'Chordates' },
    es: { rank: 'Filo', value: 'Cordados' },
  },
  Classis: {
    fr: { rank: 'Classe', value: 'Oiseaux' },
    en: { rank: 'Class', value: 'Birds' },
    es: { rank: 'Clase', value: 'Aves' },
  },
  Ordo: {
    fr: { rank: 'Ordre', value: 'Passériformes' },
    en: { rank: 'Order', value: 'Passeriformes' },
    es: { rank: 'Orden', value: 'Paseriformes' },
  },
  Familia: {
    fr: { rank: 'Famille', value: 'Fringillidés' },
    en: { rank: 'Family', value: 'Finches (Fringillidae)' },
    es: { rank: 'Familia', value: 'Fringílidos' },
  },
  Subfamilia: {
    fr: { rank: 'Sous-famille', value: 'Carduélinés' },
    en: { rank: 'Subfamily', value: 'Carduelinae' },
    es: { rank: 'Subfamilia', value: 'Carduelinos' },
  },
  Genus: {
    fr: {
      rank: 'Genre',
      value: 'Chardonnerets (Carduelis)',
      note: 'Nom issu du latin Carduus signifiant « chardon ».',
    },
    en: {
      rank: 'Genus',
      value: 'Goldfinches (Carduelis)',
      note: 'Genus name derived from the Latin word Carduus meaning “thistle”.',
    },
    es: {
      rank: 'Género',
      value: 'Jilgueros (Carduelis)',
      note: 'Nombre derivado del latín Carduus que significa «cardo».',
    },
  },
  Species: {
    fr: { rank: 'Espèce', value: 'Chardonneret élégant' },
    en: { rank: 'Species', value: 'European Goldfinch' },
    es: { rank: 'Especie', value: 'Jilguero europeo' },
  },
  Subspecies: {
    fr: {
      rank: 'Sous-espèce (Algérie)',
      value: 'Sous-espèce maghrébine / ibérique',
      note: 'Sous-espèce nicheuse sédentaire du nord de l’Algérie, du Maroc, de Tunisie et d’Ibérie.',
    },
    en: {
      rank: 'Subspecies (Algeria)',
      value: 'Maghrebi / Iberian Subspecies',
      note: 'Resident breeding subspecies across northern Algeria, Morocco, Tunisia, and Iberia.',
    },
    es: {
      rank: 'Subespecie (Argelia)',
      value: 'Subespecie magrebí / ibérica',
      note: 'Subespecie residente reproductora del norte de Argelia, Marruecos, Túnez e Iberia.',
    },
  },
};

export const BIOMETRICS_TRANSLATIONS: Record<
  string,
  LangMap<{ label: string; unit: string; globalRange?: string; parvaRange?: string; detail: string }>
> = {
  length: {
    fr: {
      label: 'Longueur totale du corps',
      unit: 'cm',
      detail: 'De la pointe du bec à l’extrémité de la queue ; C. c. parva est légèrement plus compacte.',
    },
    en: {
      label: 'Total Body Length',
      unit: 'cm',
      detail: 'From bill tip to tail tip; Maghrebi C. c. parva is slightly smaller and more compact.',
    },
    es: {
      label: 'Longitud corporal total',
      unit: 'cm',
      detail: 'De la punta del pico al extremo de la cola; C. c. parva es algo más pequeña y compacta.',
    },
  },
  wingspan: {
    fr: {
      label: 'Envergure alaire',
      unit: 'cm',
      detail: 'La large bande jaune doré ressort nettement durant le vol onduleux.',
    },
    en: {
      label: 'Wingspan',
      unit: 'cm',
      detail: 'The broad golden-yellow wing bar is conspicuous during undulating flight.',
    },
    es: {
      label: 'Envergadura alar',
      unit: 'cm',
      detail: 'La amplia banda amarillo dorada destaca con claridad durante el vuelo ondulante.',
    },
  },
  weight: {
    fr: {
      label: 'Masse corporelle (Poids)',
      unit: 'g',
      detail: 'La grande sous-espèce sibérienne (frigoris) atteint environ 22 g en hiver.',
    },
    en: {
      label: 'Body Mass (Weight)',
      unit: 'g',
      detail: 'The large Siberian subspecies (frigoris) can reach around 22 g in winter.',
    },
    es: {
      label: 'Masa corporal (Peso)',
      unit: 'g',
      detail: 'La gran subespecie siberiana (frigoris) alcanza unos 22 g en invierno.',
    },
  },
  'wing-chord': {
    fr: {
      label: 'Longueur d’aile pliée',
      unit: 'mm',
      detail: 'Mesure standard en baguage scientifique ; les mâles dépassent les femelles de 1,5 à 2 mm.',
    },
    en: {
      label: 'Wing Chord Length',
      unit: 'mm',
      detail: 'Standard ringing measurement; males average 1.5–2 mm longer than females.',
    },
    es: {
      label: 'Longitud del ala plegada',
      unit: 'mm',
      detail: 'Medida estándar de anillamiento científico; los machos superan en 1,5–2 mm a las hembras.',
    },
  },
  bill: {
    fr: {
      label: 'Longueur du bec conique',
      unit: 'mm',
      detail: 'Bec fin effilé agissant comme une pince naturelle pour extraire les graines de chardons.',
    },
    en: {
      label: 'Conical Bill Length',
      unit: 'mm',
      detail: 'Slender pointed bill acting like natural tweezers to extract seeds from thistle heads.',
    },
    es: {
      label: 'Longitud del pico cónico',
      unit: 'mm',
      detail: 'Pico fino y afilado que actúa como pinza natural para extraer semillas de cardos.',
    },
  },
  longevity: {
    fr: {
      label: 'Longévité documentée',
      unit: 'ans',
      globalRange: '2 – 4 (max sauvage : +8)',
      parvaRange: '2 – 4 (sauvage)',
      detail: 'Taux de survie annuel adulte d’environ 45–55 % dans la nature ; records de baguage de 8 à 10 ans.',
    },
    en: {
      label: 'Documented Lifespan',
      unit: 'years',
      globalRange: '2 – 4 (wild max: +8)',
      parvaRange: '2 – 4 (wild)',
      detail: 'Adult annual survival rate in the wild is ~45–55%, with ringing records reaching 8–10 years.',
    },
    es: {
      label: 'Longevidad documentada',
      unit: 'años',
      globalRange: '2 – 4 (máx. silvestre: +8)',
      parvaRange: '2 – 4 (silvestre)',
      detail: 'Supervivencia anual adulta de ~45–55 % en libertad; registros de anillamiento de 8–10 años.',
    },
  },
};

export const PLUMAGE_ZONE_TRANSLATIONS: Record<
  string,
  LangMap<{ zone: string; description: string; note: string }>
> = {
  'face-mask': {
    fr: {
      zone: 'Masque facial cramoisi',
      description:
        'Plage rouge écarlate vif entourant la base du bec, le front et les lores, nettement bordée par les joues blanches.',
      note: 'Critère principal de sexage chez l’adulte : le rouge s’étend au-delà du bord postérieur de l’œil chez la plupart des mâles.',
    },
    en: {
      zone: 'Crimson Facial Mask',
      description:
        'Vivid scarlet-red patch surrounding the bill base, forehead, and lores, sharply contrasting with pure white cheeks.',
      note: 'Primary sexing cue in adults: the red mask typically extends past the rear edge of the eye in males.',
    },
    es: {
      zone: 'Máscara facial carmesí',
      description:
        'Zona roja escarlata intensa alrededor de la base del pico, frente y bridas, nítidamente contrastada con mejillas blancas.',
      note: 'Rasgo diagnóstico clave en adultos: el rojo rebasa el borde posterior del ojo en la mayoría de machos.',
    },
  },
  'crown-nape': {
    fr: {
      zone: 'Calotte et demi-collier noirs',
      description:
        'Calotte noire brillante s’étendant du front à la nuque et descendant en demi-collier de chaque côté du cou.',
      note: 'Ce motif noir et blanc distingue le groupe carduelis des chardonnerets asiatiques à tête grise (caniceps).',
    },
    en: {
      zone: 'Black Crown & Half-Collar',
      description:
        'Glossy black cap extending from forecrown to nape and curving downward behind the white ear-coverts.',
      note: 'This black-and-white head pattern separates the carduelis group from grey-headed Asian caniceps.',
    },
    es: {
      zone: 'Píleo y semicollar negros',
      description:
        'Capirote negro brillante desde la frente hasta la nuca que desciende formando un semicollar tras las mejillas blancas.',
      note: 'Este patrón blanquinegro separa el grupo carduelis de los jilgueros asiáticos de cabeza gris (caniceps).',
    },
  },
  'wing-bar': {
    fr: {
      zone: 'Bande alaire jaune doré',
      description:
        'Large miroir jaune citron/or vif traversant les rémiges noires, souligné par de petites taches blanches apicales.',
      note: 'Déjà présent chez le juvénile, il sert de signal visuel de cohésion en vol et lors des parades nuptiales.',
    },
    en: {
      zone: 'Golden-Yellow Wing Bar',
      description:
        'Bright golden-yellow stripe spanning the black flight feathers, accented by neat white apical spots.',
      note: 'Present even in juveniles, acting as a flock cohesion beacon and a visual fitness signal in courtship.',
    },
    es: {
      zone: 'Franja alar amarillo dorada',
      description:
        'Amplia banda amarillo oro intenso sobre las rémiges negras, rematada por manchas blancas apicales.',
      note: 'Presente ya en juveniles; actúa como señal de cohesión de bando y vigor durante el cortejo.',
    },
  },
  'bill-anatomy': {
    fr: {
      zone: 'Bec conique spécialisé',
      description:
        'Bec relativement long et effilé comparé aux autres fringilles, blanc ivoire ou rosé corné à pointe sombre en hiver.',
      note: 'Le bec du mâle est légèrement plus long et plus fin, facilitant l’accès aux akènes profonds des chardons.',
    },
    en: {
      zone: 'Tweezers Conical Bill',
      description:
        'Relatively elongated pointed bill compared to most finches, ivory-white to pale pinkish with a dark tip in winter.',
      note: 'Male bills average slightly longer and finer, reaching deeper seeds inside dense thistle flowerheads.',
    },
    es: {
      zone: 'Pico cónico especializado',
      description:
        'Pico relativamente largo y apuntado frente a otros fringílidos, blanco marfil o rosáceo con punta oscura en invierno.',
      note: 'El pico del macho suele ser ligeramente más largo y fino para alcanzar semillas profundas en los cardos.',
    },
  },
  'mantle-underparts': {
    fr: {
      zone: 'Manteau brun châtain et poitrine',
      description:
        'Dos et scapulaires brun châtain chaud (plus sombre chez C. c. parva d’Algérie) avec ventre blanc et flancs bruns.',
      note: 'Le croupion blanc pur est nettement visible dès que l’oiseau s’envole ou se pose dans la végétation.',
    },
    en: {
      zone: 'Warm Brown Mantle & Flanks',
      description:
        'Warm chestnut-brown mantle and scapulars (richer and darker in Algerian parva) with white belly and brown breast patches.',
      note: 'The bright white rump stands out clearly on take-off and landing among dry herbs.',
    },
    es: {
      zone: 'Manto castaño cálido y pecho',
      description:
        'Dorso y escapulares castaño cálido (más oscuro en C. c. parva argelina) con vientre blanco y parches pectorales pardos.',
      note: 'El obispillo blanco puro resalta claramente al alzar el vuelo y posarse entre herbazales.',
    },
  },
  tail: {
    fr: {
      zone: 'Queue noire échancrée',
      description:
        'Queue noire assez courte et fourchue portant de nettes taches ovales blanches (« miroirs ») sur les rectrices externes.',
      note: 'Ces miroirs blancs facilitent la reconnaissance rapide de l’espèce en vol battu.',
    },
    en: {
      zone: 'Forked Tail with White Spots',
      description:
        'Relatively short black forked tail bearing crisp oval white spots on the inner webs of the outer rectrices.',
      note: 'These white tail “mirrors” aid quick field recognition during rapid flight.',
    },
    es: {
      zone: 'Cola negra ahorquillada',
      description:
        'Cola negra relativamente corta y escotada con nítidas manchas ovaladas blancas en las rectrices externas.',
      note: 'Estas «espejuelos» blancos facilitan la identificación durante el vuelo rápido.',
    },
  },
};

export const SEX_AGE_TRANSLATIONS: Record<
  'adult-male' | 'adult-female' | 'juvenile',
  LangMap<{
    title: string;
    subtitle: string;
    faceMask: string;
    crownAndNape: string;
    shoulderCoverts: string;
    billAndGape: string;
    bodyAndChest: string;
    wingAndTail: string;
    note: string;
  }>
> = {
  'adult-male': {
    fr: {
      title: 'Mâle adulte',
      subtitle: 'Adult Male (après la première mue)',
      faceMask: 'Le masque cramoisi dépasse nettement le bord postérieur de l’œil avec un rouge plus saturé et homogène.',
      crownAndNape: 'Calotte noir de jais large à bords nets, prolongée par un demi-collier continu derrière les joues blanches.',
      shoulderCoverts: 'Petites couvertures alaires (pliure de l’épaule) d’un noir pur uniforme sans liseré brun apparent.',
      billAndGape: 'Bec légèrement plus long en moyenne avec ligne commissurale droite et base nettement dessinée.',
      bodyAndChest: 'Flancs brun chaud bien délimités encadrant le blanc pur de la poitrine ; posture souvent plus dressée au chant.',
      wingAndTail: 'Large bande jaune doré intense et grands miroirs blancs nets sur les tertiaires et les rectrices externes.',
      note: 'Le critère le plus fiable associe l’extension du masque au-delà de l’œil et les couvertures d’épaule noir pur (~10 % de chevauchement isolé chez parva).',
    },
    en: {
      title: 'Adult Male',
      subtitle: 'Post-first moult adult male',
      faceMask: 'Crimson mask clearly extends past the rear edge of the eye, appearing deeper, glossier, and more cohesive.',
      crownAndNape: 'Broad jet-black crown with crisp borders, continuing as an unbroken black half-collar behind white cheeks.',
      shoulderCoverts: 'Lesser wing coverts (shoulder bend) are uniformly jet-black without noticeable brown edging.',
      billAndGape: 'Bill averages slightly longer with a straighter gape/commissure line and sharp dark base.',
      bodyAndChest: 'Warm brown chest flanks cleanly frame white underparts; typically adopts a more upright singing posture.',
      wingAndTail: 'Broad saturated golden wing bar with crisp bright white mirrors on flight feathers and outer tail.',
      note: 'Highest field accuracy combines mask extension behind the eye + pure black shoulder coverts (~10% overlap on single traits in C. c. parva).',
    },
    es: {
      title: 'Macho adulto',
      subtitle: 'Adulto tras la primera muda',
      faceMask: 'La máscara carmesí sobrepasa claramente el borde posterior del ojo con rojo más intenso, brillante y uniforme.',
      crownAndNape: 'Píleo negro azabache ancho de bordes nítidos que continúa en un semicollar negro continuo tras las mejillas.',
      shoulderCoverts: 'Coberteras menores del ala (hombro) negro intenso homogéneo sin tintes pardos visibles.',
      billAndGape: 'Pico ligeramente más largo en promedio y comisura más recta desde la base.',
      bodyAndChest: 'Flancos pectorales pardo cálidos bien delimitados sobre pecho blanco; postura más erguida al cantar.',
      wingAndTail: 'Franja alar dorada ancha y saturada con espejos blancos nítidos en rémiges y rectrices externas.',
      note: 'El criterio más seguro combina la extensión ocular de la máscara y el negro puro del hombro (~10 % de solapamiento aislado en parva).',
    },
  },
  'adult-female': {
    fr: {
      title: 'Femelle adulte',
      subtitle: 'Adult Female (après la première mue)',
      faceMask: 'Le rouge s’arrête généralement au milieu ou au bord arrière de l’œil sans le dépasser ; trait loral souvent plus fin.',
      crownAndNape: 'Calotte noire parfois légèrement plus étroite ou légèrement moins lustrée sur la nuque.',
      shoulderCoverts: 'Petites couvertures alaires brun foncé ou gris-noir à liserés bruns, jamais noir pur uniforme.',
      billAndGape: 'Bec environ 1 mm plus court et culmen très légèrement plus arqué.',
      bodyAndChest: 'Teinte brune des flancs parfois plus douce ; plaque incubatrice dénudée présente en période de reproduction.',
      wingAndTail: 'Bande jaune également vive, mais miroirs blancs apicaux parfois plus réduits chez les sujets de 1re année.',
      note: 'À distance chez C. c. parva, la confirmation repose sur l’examen combiné de l’épaule, du masque et du comportement vocal.',
    },
    en: {
      title: 'Adult Female',
      subtitle: 'Post-first moult adult female',
      faceMask: 'Red mask typically stops at mid-eye or the rear rim without extending behind; narrower red whisker at bill base.',
      crownAndNape: 'Black crown may look slightly narrower or marginally duller along the rear nape border.',
      shoulderCoverts: 'Lesser wing coverts (shoulder bend) are dark brown or brownish-grey rather than solid jet-black.',
      billAndGape: 'Bill roughly 1 mm shorter on average with a subtly more curved upper culmen.',
      bodyAndChest: 'Brown chest tones tend slightly softer; bare ventral brood patch develops strictly during nesting.',
      wingAndTail: 'Wing bar remains bright yellow, though white apical wing/tail spots may be smaller in first-year females.',
      note: 'Remote sexing in C. c. parva can be subtle; specialists combine shoulder covert colour, mask boundary, and vocal cues.',
    },
    es: {
      title: 'Hembra adulta',
      subtitle: 'Adulta tras la primera muda',
      faceMask: 'El rojo suele detenerse en el centro o borde posterior del ojo sin superarlo; bigote rojo basal más estrecho.',
      crownAndNape: 'Píleo negro algo más estrecho o ligeramente más apagado hacia la nuca comparado con el macho.',
      shoulderCoverts: 'Coberteras alares menores (hombro) pardo oscuras o grisáceas con bordes pardos, no negro azabache.',
      billAndGape: 'Pico alrededor de 1 mm más corto y ligeramente más curvado en el culmen.',
      bodyAndChest: 'Tonos pardos de pecho y dorso algo más suaves; desarrolla placa incubatriz en época de cría.',
      wingAndTail: 'Franja alar dorada viva pero con manchas blancas terminales a menudo menores en hembras jóvenes.',
      note: 'A distancia en C. c. parva el sexado requiere combinar el color del hombro, el límite de la máscara y el canto.',
    },
  },
  juvenile: {
    fr: {
      title: 'Juvénile (Jeune émancipé)',
      subtitle: 'Connu localement sous le nom de « El-Gharr / El-Baz »',
      faceMask: 'Absence totale de masque rouge ; face gris-chamois pâle jusqu’à la première mue post-juvénile de fin d’été.',
      crownAndNape: 'Ni calotte noire ni joues blanches délimitées ; tête gris-brun finement striée et tachetée.',
      shoulderCoverts: 'Couvertures brun grisâtre à bordures pâles, renouvelées lors de la première mue partielle.',
      billAndGape: 'Bec gris foncé corné à l’envol, s’éclaircissant progressivement vers le blanc ivoire.',
      bodyAndChest: 'Dos et poitrine striés longitudinalement de brun foncé sur fond chamois pour le camouflage dans les herbes.',
      wingAndTail: 'Arbore dès l’envol la bande alaire jaune doré vive sur aile sombre, critère d’identification immédiat.',
      note: 'La phase juvénile dure environ de mai à septembre ; les jeunes assimilent alors les cris et phrases chantées des mâles adultes.',
    },
    en: {
      title: 'Juvenile (Independent Fledgling)',
      subtitle: 'Known locally in Algeria as “El-Gharr / El-Baz”',
      faceMask: 'Red facial mask completely absent; face is pale buffy-grey until the first post-juvenile moult in late summer.',
      crownAndNape: 'No black cap or white cheeks; head is dull greyish-brown with fine streaking and mottling.',
      shoulderCoverts: 'Greyish-brown wing coverts with pale fringes, replaced during the first partial moult.',
      billAndGape: 'Dark horn-grey bill upon fledging, gradually lightening toward adult ivory-white.',
      bodyAndChest: 'Mantle and breast heavily streaked with dark brown over a buffy ground for camouflage in dry grass.',
      wingAndTail: 'Displays the unmistakable bright golden wing bar on dark wings right from fledging.',
      note: 'Juvenile plumage lasts roughly May–September, during which young birds tutor on adult male calls and songs in flocks.',
    },
    es: {
      title: 'Juvenil (Pollo emancipado)',
      subtitle: 'Conocido localmente en Argelia como «El-Gharr / El-Baz»',
      faceMask: 'Carece por completo de máscara roja; rostro grisáceo-anteado pálido hasta la primera muda estival.',
      crownAndNape: 'Sin capirote negro ni mejillas blancas definidas; cabeza pardo grisácea finamente rayada.',
      shoulderCoverts: 'Coberteras pardo grisáceas de bordes pálidos antes de la muda parcial.',
      billAndGape: 'Pico gris córneo oscuro al abandonar el nido que se aclara progresivamente hacia blanco marfil.',
      bodyAndChest: 'Dorso y pecho estriados longitudinalmente de pardo oscuro sobre fondo ocre para camuflaje.',
      wingAndTail: 'Muestra desde que abandona el nido la inconfundible franja alar dorada sobre el ala oscura.',
      note: 'El plumaje juvenil se extiende de mayo a septiembre, etapa en la que aprenden reclamos y cantos de los machos adultos.',
    },
  },
};

export const SUBSPECIES_TRANSLATIONS: Record<
  string,
  LangMap<{ groupLabel: string; name: string; distribution: string; morphology: string }>
> = {
  'C. c. parva': {
    fr: {
      groupLabel: 'Groupe à tête noire (carduelis)',
      name: 'Sous-espèce maghrébine et ibérique (Chardonneret d’Algérie)',
      distribution: 'Nord du Maroc, Algérie, Tunisie (littoral, Tell, Atlas, Hauts Plateaux et oasis du Nord), péninsule Ibérique, Baléares, Madère et Canaries.',
      morphology: 'La plus petite du groupe, dos et flancs brun châtain sombre et riche, masque cramoisi au contraste très marqué.',
    },
    en: {
      groupLabel: 'Black-headed carduelis group',
      name: 'Maghrebi & Iberian Subspecies (Algerian Goldfinch)',
      distribution: 'Northern Morocco, Algeria, Tunisia (coast, Tell, Atlas, High Plateaus & northern oases), Iberian Peninsula, Balearics, Madeira & Canary Islands.',
      morphology: 'Smallest subspecies in the group; deep rich chestnut-brown upperparts and flanks with intense crimson contrast.',
    },
    es: {
      groupLabel: 'Grupo de cabeza negra (carduelis)',
      name: 'Subespecie magrebí e ibérica (Jilguero argelino)',
      distribution: 'Norte de Marruecos, Argelia, Túnez (costa, Tell, Atlas, Altas Mesetas y oasis del norte), península ibérica, Baleares, Madeira y Canarias.',
      morphology: 'La menor del grupo; dorso y flancos pardo castaños muy intensos y oscuros con máscara carmesí muy contrastada.',
    },
  },
  'C. c. carduelis': {
    fr: {
      groupLabel: 'Groupe à tête noire (carduelis)',
      name: 'Sous-espèce nominale européenne',
      distribution: 'De la France et la Scandinavie à l’Oural et au nord de l’Italie ; certains hivernants atteignent la Méditerranée.',
      morphology: 'Taille moyenne à grande comparée à parva, dos brun plus clair et nuque/poitrine plus blanches.',
    },
    en: {
      groupLabel: 'Black-headed carduelis group',
      name: 'Nominate European Subspecies',
      distribution: 'From France and Scandinavia across central and eastern Europe to the Urals and northern Italy; some winter south.',
      morphology: 'Medium-large compared to parva, with paler warm brown back and broader white on nape and breast.',
    },
    es: {
      groupLabel: 'Grupo de cabeza negra (carduelis)',
      name: 'Subespecie nominal europea',
      distribution: 'Desde Francia y Escandinavia por Europa central y oriental hasta los Urales y el norte de Italia.',
      morphology: 'Mediana a grande respecto a parva, con dorso pardo más claro y blanco más amplio en nuca y pecho.',
    },
  },
  'C. c. britannica': {
    fr: {
      groupLabel: 'Groupe à tête noire (carduelis)',
      name: 'Sous-espèce des îles Britanniques',
      distribution: 'Grande-Bretagne, Irlande et littoral nord-ouest de l’Europe continentale.',
      morphology: 'Légèrement plus sombre dessus que la nominale, teinte gris-brun sur les flancs.',
    },
    en: {
      groupLabel: 'Black-headed carduelis group',
      name: 'British Isles Subspecies',
      distribution: 'Great Britain, Ireland, and adjacent northwestern continental coast.',
      morphology: 'Slightly darker brown mantle than nominate carduelis with grey-brown wash on the breast.',
    },
    es: {
      groupLabel: 'Grupo de cabeza negra (carduelis)',
      name: 'Subespecie de las islas Británicas',
      distribution: 'Gran Bretaña, Irlanda y costa noroccidental de Europa continental.',
      morphology: 'Algo más oscura en el manto que la nominal con lavado pardo grisáceo en el pecho.',
    },
  },
  'C. c. tschusii': {
    fr: {
      groupLabel: 'Groupe à tête noire (carduelis)',
      name: 'Sous-espèce tyrrhénienne (Corse, Sardaigne, Sicile)',
      distribution: 'Corse, Sardaigne et Sicile.',
      morphology: 'Petite taille proche de parva par sa coloration sombre et son bec légèrement plus fin.',
    },
    en: {
      groupLabel: 'Black-headed carduelis group',
      name: 'Tyrrhenian Islands Subspecies',
      distribution: 'Corsica, Sardinia, and Sicily.',
      morphology: 'Small body size close to parva in proportions and dark tones, with a marginally finer bill.',
    },
    es: {
      groupLabel: 'Grupo de cabeza negra (carduelis)',
      name: 'Subespecie tirrénica',
      distribution: 'Córcega, Cerdeña y Sicilia.',
      morphology: 'Pequeño tamaño similar a parva en tonos oscuros y pico algo más fino.',
    },
  },
  'C. c. balcanica': {
    fr: {
      groupLabel: 'Groupe à tête noire (carduelis)',
      name: 'Sous-espèce des Balkans',
      distribution: 'Péninsule balkanique, Grèce, Crète et nord-ouest de la Turquie.',
      morphology: 'Dessus brun-gris plus pâle avec calotte noire bien tranchée.',
    },
    en: {
      groupLabel: 'Black-headed carduelis group',
      name: 'Balkan Subspecies',
      distribution: 'Balkan Peninsula, Greece, Crete, and northwestern Turkey.',
      morphology: 'Paler greyish-brown mantle contrasting cleanly with the black cap.',
    },
    es: {
      groupLabel: 'Grupo de cabeza negra (carduelis)',
      name: 'Subespecie balcánica',
      distribution: 'Península balcánica, Grecia, Creta y noroeste de Turquía.',
      morphology: 'Manto pardo grisáceo más pálido con capirote negro nítido.',
    },
  },
  'C. c. niediecki': {
    fr: {
      groupLabel: 'Groupe à tête noire (carduelis)',
      name: 'Sous-espèce du Levant et d’Égypte',
      distribution: 'Asie Mineure, Chypre, Levant, nord de l’Irak et delta du Nil.',
      morphology: 'Plus pâle et grise dessus que les formes occidentales, bec adapté aux milieux semi-arides.',
    },
    en: {
      groupLabel: 'Black-headed carduelis group',
      name: 'Eastern Mediterranean & Levantine Subspecies',
      distribution: 'Asia Minor, Cyprus, the Levant, northern Iraq, and the Nile Delta.',
      morphology: 'Paler grey-toned mantle adapted to semi-arid Eastern Mediterranean habitats.',
    },
    es: {
      groupLabel: 'Grupo de cabeza negra (carduelis)',
      name: 'Subespecie del Mediterráneo oriental',
      distribution: 'Asia Menor, Chipre, Levante, norte de Irak y delta del Nilo.',
      morphology: 'Más pálida y grisácea en el dorso que las formas occidentales.',
    },
  },
  'C. c. brevirostris': {
    fr: {
      groupLabel: 'Groupe à tête noire (carduelis)',
      name: 'Sous-espèce de Crimée et du Caucase',
      distribution: 'Crimée, Caucase du Nord, Azerbaïdjan et nord-ouest de l’Iran.',
      morphology: 'Bec comparativement plus court et dessous plus clair.',
    },
    en: {
      groupLabel: 'Black-headed carduelis group',
      name: 'Crimean & Caucasian Subspecies',
      distribution: 'Crimea, North Caucasus, Azerbaijan, and northwestern Iran.',
      morphology: 'Relatively shorter bill with paler breast and underparts.',
    },
    es: {
      groupLabel: 'Grupo de cabeza negra (carduelis)',
      name: 'Subespecie de Crimea y el Cáucaso',
      distribution: 'Crimea, Cáucaso norte, Azerbaiyán y noroeste de Irán.',
      morphology: 'Pico comparativamente más corto y partes inferiores pálidas.',
    },
  },
  'C. c. colchica': {
    fr: {
      groupLabel: 'Groupe à tête noire (carduelis)',
      name: 'Sous-espèce de Colchide',
      distribution: 'Littoral oriental de la mer Noire, Géorgie et nord-est de la Turquie.',
      morphology: 'Intermédiaire entre balcanica et brevirostris par la teinte et le bec.',
    },
    en: {
      groupLabel: 'Black-headed carduelis group',
      name: 'Colchican Subspecies',
      distribution: 'Eastern Black Sea coast, Georgia, and northeastern Turkey.',
      morphology: 'Intermediate between balcanica and brevirostris in plumage tone and bill size.',
    },
    es: {
      groupLabel: 'Grupo de cabeza negra (carduelis)',
      name: 'Subespecie cólquica',
      distribution: 'Costa oriental del mar Negro, Georgia y noreste de Turquía.',
      morphology: 'Intermedia entre balcanica y brevirostris en coloración y tamaño del pico.',
    },
  },
  'C. c. volgensis': {
    fr: {
      groupLabel: 'Groupe à tête noire (carduelis)',
      name: 'Sous-espèce de la Volga',
      distribution: 'Sud de l’Ukraine et bassin de la Volga jusqu’à l’ouest du Kazakhstan.',
      morphology: 'Assez grande et claire, assurant la transition vers la forme sibérienne.',
    },
    en: {
      groupLabel: 'Black-headed carduelis group',
      name: 'Volga Subspecies',
      distribution: 'Southern Ukraine and the Volga basin east to western Kazakhstan.',
      morphology: 'Relatively large and pale, grading toward the large Siberian subspecies.',
    },
    es: {
      groupLabel: 'Grupo de cabeza negra (carduelis)',
      name: 'Subespecie del Volga',
      distribution: 'Sur de Ucrania y cuenca del Volga hasta el oeste de Kazajistán.',
      morphology: 'Relativamente grande y pálida, de transición hacia la forma siberiana.',
    },
  },
  'C. c. frigoris': {
    fr: {
      groupLabel: 'Groupe à tête noire (carduelis)',
      name: 'Grande sous-espèce sibérienne (ex major)',
      distribution: 'Sud-ouest de la Sibérie et nord-est du Kazakhstan ; hiverne en Europe orientale.',
      morphology: 'La plus grande de toutes les sous-espèces ; blanc étendu sur la poitrine et long bec.',
    },
    en: {
      groupLabel: 'Black-headed carduelis group',
      name: 'Greater Siberian Subspecies (formerly major)',
      distribution: 'Southwestern Siberia and northeastern Kazakhstan, wintering westward into eastern Europe.',
      morphology: 'Largest of all goldfinch subspecies, featuring broad white breast/rump and long bill.',
    },
    es: {
      groupLabel: 'Grupo de cabeza negra (carduelis)',
      name: 'Gran subespecie siberiana (hist. major)',
      distribution: 'Suroeste de Siberia y noreste de Kazajistán; inverna en Europa oriental.',
      morphology: 'La mayor subespecie conocida; amplio blanco en pecho y obispillo y pico largo.',
    },
  },
  'C. c. caniceps': {
    fr: {
      groupLabel: 'Groupe asiatique à tête grise (caniceps)',
      name: 'Chardonneret à tête grise (Himalaya)',
      distribution: 'Himalaya occidental, du nord du Pakistan et Cachemire jusqu’au Népal.',
      morphology: 'Dépourvu de calotte noire ; tête et dos gris unis avec anneau rouge autour du bec et ailes très jaunes.',
    },
    en: {
      groupLabel: 'Grey-headed Asian group (caniceps)',
      name: 'Himalayan Grey-headed Goldfinch',
      distribution: 'Western Himalayas from northern Pakistan and Kashmir to Nepal.',
      morphology: 'Lacks any black cap; uniform grey head and back with red facial ring and vivid yellow wing flash.',
    },
    es: {
      groupLabel: 'Grupo asiático de cabeza gris (caniceps)',
      name: 'Jilguero de cabeza gris (Himalaya)',
      distribution: 'Himalaya occidental desde el norte de Pakistán y Cachemira hasta Nepal.',
      morphology: 'Carece de capirote negro; cabeza y dorso gris uniforme con máscara roja y alas amarillo vivo.',
    },
  },
  'C. c. paropanisi & subulata': {
    fr: {
      groupLabel: 'Groupe asiatique à tête grise (caniceps)',
      name: 'Sous-espèces d’Asie centrale et de l’Altaï',
      distribution: 'Est de l’Iran et Afghanistan à travers l’Asie centrale, Tian Shan jusqu’en Mongolie.',
      morphology: 'Grands sujets à tête grise présentant de larges plages blanches aux ailes et à la queue.',
    },
    en: {
      groupLabel: 'Grey-headed Asian group (caniceps)',
      name: 'Central Asian & Altai Subspecies',
      distribution: 'Eastern Iran and Afghanistan across Central Asia and Tian Shan to south-central Siberia and Mongolia.',
      morphology: 'Large grey-headed forms showing extensive white panels in the wings and tail.',
    },
    es: {
      groupLabel: 'Grupo asiático de cabeza gris (caniceps)',
      name: 'Subespecies de Asia Central y el Altái',
      distribution: 'Este de Irán y Afganistán por Asia central y Tian Shan hasta Siberia sur-central y Mongolia.',
      morphology: 'Formas grandes de cabeza gris con amplias áreas blancas en alas y cola.',
    },
  },
};

export const HABITAT_TRANSLATIONS: LangMap<
  Array<{ region: string; wilayas: string; notes: string }>
> = {
  fr: [
    {
      region: 'Bande littorale et Tell algérien',
      wilayas: 'Jijel, Béjaïa, Annaba, Tizi Ouzou, Skikda, Oran, Tipaza',
      notes: 'Oliveraies, vergers d’agrumes, haies de figuiers de Barbarie et bordures d’oueds riches en chardons et moutarde sauvage.',
    },
    {
      region: 'Piémonts de l’Atlas tellien et forêts claires',
      wilayas: 'Djurdjura, Blida, Médéa, Tlemcen, Aurès, Khenchela',
      notes: 'Clairières de chênes-lièges, cèdres et pins d’Alep jusqu’à 1 800–2 000 m d’altitude au printemps et en été.',
    },
    {
      region: 'Plaines, Hauts Plateaux et oasis du Nord',
      wilayas: 'Sétif, Batna, Constantine, Tiaret, Djelfa, Biskra',
      notes: 'Cultures pluviales, jardins, palmeraies et vergers d’abricotiers disposant de graines adventices et de points d’eau permanents.',
    },
  ],
  en: [
    {
      region: 'Coastal Belt & Tell Region',
      wilayas: 'Jijel, Béjaïa, Annaba, Tizi Ouzou, Skikda, Oran, Tipaza',
      notes: 'Olive groves, citrus orchards, prickly-pear hedgerows, and wadi margins rich in thistles and wild mustard.',
    },
    {
      region: 'Tell Atlas Foothills & Open Woodlands',
      wilayas: 'Djurdjura, Blida, Médéa, Tlemcen, Aurès, Khenchela',
      notes: 'Cork-oak, Atlas cedar, and Aleppo pine clearings up to 1,800–2,000 m elevation during spring and summer.',
    },
    {
      region: 'Plains, High Plateaus & Northern Oases',
      wilayas: 'Sétif, Batna, Constantine, Tiaret, Djelfa, Biskra',
      notes: 'Rain-fed farmlands, gardens, palm oases, and apricot orchards providing field seeds and perennial water sources.',
    },
  ],
  es: [
    {
      region: 'Franja litoral y región del Tell',
      wilayas: 'Jijel, Béjaïa, Annaba, Tizi Ouzou, Skikda, Orán, Tipaza',
      notes: 'Olivares, huertos de cítricos, setos de chumbera y márgenes de ramblas ricas en cardos y mostaza silvestre.',
    },
    {
      region: 'Estribaciones del Atlas teliano y bosques claros',
      wilayas: 'Djurdjura, Blida, Médéa, Tlemcen, Aurès, Khenchela',
      notes: 'Claros de alcornocal, cedral y pinar de Alepo hasta 1.800–2.000 m en primavera y verano.',
    },
    {
      region: 'Llanuras, Altas Mesetas y oasis del norte',
      wilayas: 'Sétif, Batna, Constantina, Tiaret, Djelfa, Biskra',
      notes: 'Cultivos de secano, huertos, palmerales y albaricoqueros con semillas herbáceas y puntos de agua estables.',
    },
  ],
};

export const DIET_TRANSLATIONS: LangMap<
  Array<{ season: string; category: string; plants: string; description: string }>
> = {
  fr: [
    {
      season: 'Toute l’année (pic été–automne)',
      category: 'Graines d’Astéracées (Plantes épineuses)',
      plants: 'Carduus, Cirsium, Onopordum, Dipsacus, Arctium',
      description: 'Alimentation principale : perché agilement sur les tiges de chardons et de bardanes, il extrait les graines au cœur des capitules avec son bec en pince.',
    },
    {
      season: 'Printemps et début d’été',
      category: 'Pissenlits et herbacées champêtres',
      plants: 'Taraxacum, Senecio, Sonchus, Centaurea',
      description: 'Maintient les aigrettes de pissenlit sous ses pattes pour libérer rapidement les graines avant leur dispersion par le vent.',
    },
    {
      season: 'Automne et hiver',
      category: 'Cônes d’arbres et fruits secs',
      plants: 'Alnus, Betula, Pinus, Cupressus, Ficus',
      description: 'Lorsque les herbacées se raréfient en hiver, il exploite les chatons d’aulne et de bouleau, les cônes de cyprès/pin et les figues sèches.',
    },
    {
      season: 'Saison de reproduction (avril – juillet)',
      category: 'Pucerons et petits invertébrés',
      plants: 'Aphididae, petites chenilles de lépidoptères, micro-coléoptères',
      description: 'Bien que strictement granivores une fois adultes, les parents nourrissent les jeunes oisillons de protéines animales durant leurs premiers jours.',
    },
  ],
  en: [
    {
      season: 'Year-round (summer & autumn peak)',
      category: 'Asteraceae Seeds (Thistles & Teasels)',
      plants: 'Carduus, Cirsium, Onopordum, Dipsacus, Arctium',
      description: 'Staple diet: clings acrobatically to thistle and burdock stems, probing deep into seed heads with its fine tweezer-like bill.',
    },
    {
      season: 'Spring & early summer',
      category: 'Dandelions & Meadow Herbs',
      plants: 'Taraxacum, Senecio, Sonchus, Centaurea',
      description: 'Holds fluffy dandelion heads underfoot to shell seeds rapidly before wind dispersal.',
    },
    {
      season: 'Autumn & winter',
      category: 'Tree Cones & Dried Fruits',
      plants: 'Alnus, Betula, Pinus, Cupressus, Ficus',
      description: 'During winter weed scarcity, switches to alder and birch catkins, cypress and pine cones, and dried fig seeds.',
    },
    {
      season: 'Breeding season (April – July)',
      category: 'Aphids & Small Invertebrates',
      plants: 'Aphididae, small lepidopteran larvae, micro-beetles',
      description: 'Although adults are predominantly granivorous, parents feed high-protein aphids and soft larvae to newly hatched chicks.',
    },
  ],
  es: [
    {
      season: 'Todo el año (pico verano y otoño)',
      category: 'Semillas de Compuestas (Cardos)',
      plants: 'Carduus, Cirsium, Onopordum, Dipsacus, Arctium',
      description: 'Alimento principal: se posa acrobáticamente en tallos de cardos y bardanas para extraer semillas del interior con su pico fino.',
    },
    {
      season: 'Primavera e inicio del verano',
      category: 'Diente de león y hierbas pratenses',
      plants: 'Taraxacum, Senecio, Sonchus, Centaurea',
      description: 'Sujeta los capítulos de diente de león con las patas para descascarillar las semillas antes de que vuelen con el viento.',
    },
    {
      season: 'Otoño e invierno',
      category: 'Conos arbóreos y frutos secos',
      plants: 'Alnus, Betula, Pinus, Cupressus, Ficus',
      description: 'En invierno recurre a amentos de aliso y abedul, piñas de ciprés y pino, y semillas de higos secos.',
    },
    {
      season: 'Época de cría (abril – julio)',
      category: 'Pulgones y pequeños invertebrados',
      plants: 'Aphididae, pequeñas orugas, microcoleópteros',
      description: 'Aunque los adultos son esencialmente granívoros, ceban a los pollos recién eclosionados con proteína animal de pulgones y larvas.',
    },
  ],
};

export const BREEDING_TRANSLATIONS: Record<
  string,
  LangMap<{ phase: string; timing: string; count: string; details: string }>
> = {
  '01': {
    fr: {
      phase: 'Formation des couples et chant territorial',
      timing: 'Fin mars – avril',
      count: 'Groupes lâches',
      details: 'Les troupes hivernales se disloquent en couples ; le mâle chante au sommet des oliviers, amandiers ou pins en balançant les ailes et le corps (parade oscillante).',
    },
    en: {
      phase: 'Pair Formation & Territorial Song',
      timing: 'Late March – April',
      count: 'Loose colonies',
      details: 'Winter flocks split into bonded pairs; males sing from tops of olive, almond, or pine trees while pivoting with spread wings.',
    },
    es: {
      phase: 'Formación de parejas y canto territorial',
      timing: 'Finales de marzo – abril',
      count: 'Colonias laxas',
      details: 'Los bandos invernales se dividen en parejas; el macho canta en lo alto de olivos, almendros o pinos con característico balanceo corporal.',
    },
  },
  '02': {
    fr: {
      phase: 'Construction du nid en coupe soignée',
      timing: 'Avril – mai',
      count: '4 – 8 jours de construction',
      details: 'Accompagnée du mâle, la femelle tisse un petit nid profond en coupe à l’extrémité d’un rameau feuillu (2–10 m de haut) avec radicelles, mousses, lichens, toiles d’araignée et duvets de chardon.',
    },
    en: {
      phase: 'Compact Cup Nest Construction',
      timing: 'April – May',
      count: '4 – 8 days building',
      details: 'Escorted by the male, the female weaves a neat deep cup at the tip of a leafy outer branch (2–10 m high) out of fine roots, moss, lichens, spider silk, and thistle down.',
    },
    es: {
      phase: 'Construcción del nido en copa',
      timing: 'Abril – mayo',
      count: '4 – 8 días de obra',
      details: 'Acompañada por el macho, la hembra teje una copa honda y compacta en ramas exteriores (2–10 m) con raicillas, musgo, líquenes, tela de araña y vilano de cardo.',
    },
  },
  '03': {
    fr: {
      phase: 'Ponte et incubation',
      timing: 'Avril – juillet',
      count: '4 – 6 œufs · 11–14 jours',
      details: 'Un œuf par jour, blanc bleuté finement tacheté de brun-roux au gros pôle ; la femelle couve seule tandis que le mâle la ravitaille au nid.',
    },
    en: {
      phase: 'Egg Laying & Incubation',
      timing: 'April – July',
      count: '4 – 6 eggs · 11–14 days',
      details: 'Lays one bluish-white egg daily speckled with reddish-brown spots; the female incubates alone while the male feeds her on the nest.',
    },
    es: {
      phase: 'Puesta e incubación',
      timing: 'Abril – julio',
      count: '4 – 6 huevos · 11–14 días',
      details: 'Pone un huevo diario blanco azulado con motas pardo rojizas; la hembra incuba en solitario mientras el macho la alimenta en el nido.',
    },
  },
  '04': {
    fr: {
      phase: 'Élevage des oisillons au nid',
      timing: 'Mai – août',
      count: '13 – 18 jours au nid',
      details: 'Les deux parents nourrissent les poussins par régurgitation d’un mélange de graines tendres et de petits insectes toutes les 20 à 40 minutes, en maintenant le nid propre.',
    },
    en: {
      phase: 'Nestling Care',
      timing: 'May – August',
      count: '13 – 18 days in nest',
      details: 'Both parents feed chicks every 20–40 minutes with regurgitated softened seeds and tiny insects while keeping the nest strictly sanitized.',
    },
    es: {
      phase: 'Crianza de los pollos en el nido',
      timing: 'Mayo – agosto',
      count: '13 – 18 días en nido',
      details: 'Ambos progenitores ceban por regurgitación de semillas tiernas e insectos cada 20–40 minutos manteniendo limpio el nido.',
    },
  },
  '05': {
    fr: {
      phase: 'Envol et nichées multiples',
      timing: 'Juin – septembre',
      count: '2 – 3 couvées / an',
      details: 'Après l’envol, les parents nourrissent encore les jeunes 1 à 2 semaines ; la femelle entame souvent une deuxième ponte pendant que le mâle achève l’émancipation des premiers.',
    },
    en: {
      phase: 'Fledging & Multiple Broods',
      timing: 'June – September',
      count: '2 – 3 broods / year',
      details: 'Parents continue feeding fledglings for 1–2 weeks post-exit; the female frequently starts a second clutch while the male finishes tending the first brood.',
    },
    es: {
      phase: 'Vuelo y segundas puestas',
      timing: 'Junio – septiembre',
      count: '2 – 3 nidadas / año',
      details: 'Tras dejar el nido, los padres alimentan a los volantones 1–2 semanas más; la hembra suele iniciar otra puesta mientras el macho atiende a la primera.',
    },
  },
};

export const VOCAL_STRUCTURE_TRANSLATIONS: LangMap<
  Array<{ part: string; role: string }>
> = {
  fr: [
    {
      part: 'Cri de vol et de contact (Tsiwitt)',
      role: 'Cri cristallin bisyllabique ou trisyllabique émis durant le vol onduleux pour maintenir la cohésion acoustique du groupe.',
    },
    {
      part: 'Prélude et montée ascendante (Ataba & Talaa)',
      role: 'Phrases introductives où le mâle élève progressivement sa hauteur de note avant d’aborder le cœur de la strophe.',
    },
    {
      part: 'Cœur du chant (Bliba, trilles et cascades)',
      role: 'Enchaînements rapides de notes doubles et triples fluides, ponctués de gazouillis liquides et de clochettes aiguës.',
    },
    {
      part: 'Alarme et cadence finale (Qafla)',
      role: 'Soit un bourdonnement rauque d’avertissement ou de dispute alimentaire, soit une finale mélodique fermant la phrase.',
    },
  ],
  en: [
    {
      part: 'Flight & Contact Call (Tsiwitt)',
      role: 'Agile metallic disyllabic or trisyllabic call given in undulating flight to rally the flock and maintain vocal contact.',
    },
    {
      part: 'Opening & Ascending Rise (Ataba & Talaa)',
      role: 'Introductory motifs in which the male steps pitch upward before launching into the main song phrase.',
    },
    {
      part: 'Core Song (Liquid Warbles & Cascades)',
      role: 'Rapid flexible chains of paired and triple notes interwoven with liquid warbles and bright high bell-like chimes.',
    },
    {
      part: 'Alarm Buzz & Closing Cadence (Qafla)',
      role: 'Either a short raspy scolding buzz during foraging disputes/nest defense, or a polished melodic cadence ending the song.',
    },
  ],
  es: [
    {
      part: 'Reclamo de vuelo y contacto (Tsiwitt)',
      role: 'Reclamo metálico ágil bisílabo o trisílabo emitido en vuelo ondulante para cohesionar el bando.',
    },
    {
      part: 'Preludio y subida ascendente (Ataba y Talaa)',
      role: 'Motivos introductorios con los que el macho eleva el tono antes de entrar en el cuerpo del canto.',
    },
    {
      part: 'Cuerpo del canto (Gorjeos líquidos y cascadas)',
      role: 'Sucesiones flexibles y veloces de notas dobles y triples con gorjeos fluidos y tintineos agudos.',
    },
    {
      part: 'Alarma y remate final (Qafla)',
      role: 'Bien un zumbido áspero de aviso o disputa por alimento, bien una cadencia melódica que cierra la frase.',
    },
  ],
};

export const REFERENCE_SCOPE_TRANSLATIONS: Record<string, LangMap<string>> = {
  'IOC World Bird List — Finches, Euphonias, Longspurs': {
    fr: 'Taxonomie mondiale officielle, 12 sous-espèces reconnues et nomenclature scientifique.',
    en: 'Official world taxonomy, all 12 recognized subspecies, and scientific nomenclature.',
    es: 'Taxonomía mundial oficial, las 12 subespecies reconocidas y nomenclatura científica.',
  },
  'IUCN Red List — Carduelis carduelis': {
    fr: 'Évaluation mondiale de conservation, répartition et pressions régionales.',
    en: 'Global conservation assessment, distribution range, and regional threats.',
    es: 'Evaluación global de conservación, distribución y amenazas regionales.',
  },
  'Wikipedia — European goldfinch (Carduelis carduelis)': {
    fr: 'Article encyclopédique lié dans le répertoire principal de l’application.',
    en: 'Encyclopedic reference linked in the core species checklist of the application.',
    es: 'Referencia vinculada en el catálogo principal de especies de la aplicación.',
  },
  'Avibase Algeria Bird Checklist (IOC)': {
    fr: 'Confirmation du statut du Chardonneret élégant dans l’avifaune d’Algérie.',
    en: 'Verification of European Goldfinch status on the Algerian avifauna checklist.',
    es: 'Verificación del registro del Jilguero europeo en la lista ornitológica de Argelia.',
  },
  'Xeno-canto — Carduelis carduelis Acoustic Archive': {
    fr: 'Base collaborative d’enregistrements sauvages des cris et dialectes géographiques.',
    en: 'Open field-recording archive of wild calls, songs, and geographic dialects.',
    es: 'Archivo abierto de grabaciones silvestres de reclamos y dialectos geográficos.',
  },
};
