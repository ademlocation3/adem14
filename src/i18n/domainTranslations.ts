export type LanguageCode = 'ar' | 'fr' | 'en' | 'es';

export const SUPPORTED_LANGUAGES: Array<{
  code: LanguageCode;
  nativeLabel: string;
  shortLabel: string;
  dir: 'rtl' | 'ltr';
}> = [
  { code: 'ar', nativeLabel: 'العربية', shortLabel: 'AR', dir: 'rtl' },
  { code: 'fr', nativeLabel: 'Français', shortLabel: 'FR', dir: 'ltr' },
  { code: 'en', nativeLabel: 'English', shortLabel: 'EN', dir: 'ltr' },
  { code: 'es', nativeLabel: 'Español', shortLabel: 'ES', dir: 'ltr' },
];

type MultiLang = Record<LanguageCode, string>;

export const ORDER_NAMES_BY_SCIENTIFIC: Record<string, MultiLang> = {
  Passeriformes: {
    ar: 'العصفوريات',
    fr: 'Passériformes',
    en: 'Passeriformes (Perching birds)',
    es: 'Paseriformes',
  },
  Psittaciformes: {
    ar: 'الببغائيات',
    fr: 'Psittaciformes',
    en: 'Psittaciformes (Parrots)',
    es: 'Psitaciformes',
  },
  Galliformes: {
    ar: 'الدجاجيات',
    fr: 'Galliformes',
    en: 'Galliformes',
    es: 'Galliformes',
  },
  Pelecaniformes: {
    ar: 'البجعيات',
    fr: 'Pélécaniformes',
    en: 'Pelecaniformes',
    es: 'Pelecaniformes',
  },
  Otidiformes: {
    ar: 'الحباريات',
    fr: 'Otidiformes',
    en: 'Otidiformes (Bustards)',
    es: 'Otidiformes',
  },
  Anseriformes: {
    ar: 'الإوزيات',
    fr: 'Ansériformes',
    en: 'Anseriformes (Waterfowl)',
    es: 'Anseriformes',
  },
};

export const FAMILY_NAMES_BY_LATIN: Record<string, MultiLang> = {
  Malaconotidae: { ar: 'الصُّرّارات الشجرية', fr: 'Malaconotidés', en: 'Bushshrikes', es: 'Malaconótidos' },
  Oriolidae: { ar: 'الصفاريات', fr: 'Oriolidés', en: 'Old World Orioles', es: 'Oriólitos' },
  Laniidae: { ar: 'الصرديات', fr: 'Laniidés (Pies-grièches)', en: 'Shrikes', es: 'Alcaudones' },
  Corvidae: { ar: 'الغرابيات', fr: 'Corvidés', en: 'Crows, Jays & Magpies', es: 'Córvidos' },
  Paridae: { ar: 'القراقف', fr: 'Paridés (Mésanges)', en: 'Tits & Chickadees', es: 'Páridos (Herrerillos y carboneros)' },
  Remizidae: { ar: 'النسّاجات المعلّقة', fr: 'Rémizidés', en: 'Penduline Tits', es: 'Remízidos' },
  Panuridae: { ar: 'قرقف القصب الملتحي', fr: 'Panuridés', en: 'Bearded Reedling', es: 'Panúridos' },
  Alaudidae: { ar: 'القبرات', fr: 'Alaudidés (Alouettes)', en: 'Larks', es: 'Aláudidos (Alondras)' },
  Pycnonotidae: { ar: 'البلابل', fr: 'Pycnonotidés (Bulbuls)', en: 'Bulbuls', es: 'Picnonótidos (Bulbuls)' },
  Hirundinidae: { ar: 'السنونو والخطاطيف', fr: 'Hirundinidés (Hirondelles)', en: 'Swallows & Martins', es: 'Hirundínidos (Golondrinas)' },
  Cettiidae: { ar: 'هازجات الشجيرات', fr: 'Cettiidés', en: 'Cettiid Bush Warblers', es: 'Cetíidos' },
  Scotocercidae: { ar: 'هازجات الشجيرات الجافة', fr: 'Scotocercidés', en: 'Scrub Warblers', es: 'Escotocércidos' },
  Phylloscopidae: { ar: 'الهازجات الورقية', fr: 'Phylloscopidés (Pouillots)', en: 'Leaf Warblers', es: 'Filoscópidos (Mosquiteros)' },
  Acrocephalidae: { ar: 'هازجات القصب', fr: 'Acrocéphalidés (Rousserolles)', en: 'Reed Warblers', es: 'Acrocefálidos (Carriceros)' },
  Locustellidae: { ar: 'هازجات الأعشاب', fr: 'Locustellidés', en: 'Grassbirds & Allies', es: 'Locustélidos' },
  Cisticolidae: { ar: 'هازجات العشب', fr: 'Cisticolidés', en: 'Cisticolas', es: 'Cisticólidos' },
  Sylviidae: { ar: 'الهوازج', fr: 'Sylviidés (Fauvettes)', en: 'Sylviid Warblers', es: 'Sílvidos (Currucas)' },
  Leiothrichidae: { ar: 'الثراثرات', fr: 'Léiotrichidés', en: 'Laughingthrushes & Babblers', es: 'Leiotríquidos' },
  Regulidae: { ar: 'الملكيّات', fr: 'Régulidés (Roitelets)', en: 'Kinglets', es: 'Regúlidos (Reyezuelos)' },
  Troglodytidae: { ar: 'النمنمات', fr: 'Troglodytidés', en: 'Wrens', es: 'Troglodítidos (Chochines)' },
  Sittidae: { ar: 'خازنات البندق', fr: 'Sittidés (Sittelles)', en: 'Nuthatches', es: 'Sítidos (Trepadores)' },
  Tichodromidae: { ar: 'متسلّقات الجدران', fr: 'Tichodromidés', en: 'Wallcreeper', es: 'Ticodrómidos' },
  Certhiidae: { ar: 'متسلّقات الأشجار', fr: 'Certhiidés (Grimpereaux)', en: 'Treecreepers', es: 'Cértidos (Agateadores)' },
  Sturnidae: { ar: 'الزرازير', fr: 'Sturnidés (Étourneaux)', en: 'Starlings', es: 'Estúrnidos (Estorninos)' },
  Turdidae: { ar: 'السُّمَن', fr: 'Turdidés (Grives & Merles)', en: 'Thrushes', es: 'Túrdidos (Zorzales y mirlos)' },
  Muscicapidae: { ar: 'صائدات الذباب', fr: 'Muscicapidés (Gobemouches & Traquets)', en: 'Old World Flycatchers & Chats', es: 'Muscicápidos (Papamoscas y collalbas)' },
  Cinclidae: { ar: 'غطّاسات الماء', fr: 'Cinclidés (Cincles)', en: 'Dippers', es: 'Cínclidos (Mirlos acuáticos)' },
  Nectariniidae: { ar: 'آكلات الرحيق', fr: 'Nectariniidés (Souimangas)', en: 'Sunbirds', es: 'Nectarínidos' },
  Passeridae: { ar: 'العصافير', fr: 'Passéridés (Moineaux)', en: 'Old World Sparrows', es: 'Paséridos (Gorriones)' },
  Ploceidae: { ar: 'النسّاجات', fr: 'Plocéidés (Tisserins)', en: 'Weavers', es: 'Ploceidos (Tejedores)' },
  Estrildidae: { ar: 'عصافير الحباك', fr: 'Estrildidés', en: 'Waxbills & Estrildid Finches', es: 'Estríldidos' },
  Viduidae: { ar: 'الطيور الأرامل', fr: 'Viduidés', en: 'Indigobirds & Whydahs', es: 'Vidúidos' },
  Prunellidae: { ar: 'العندليات', fr: 'Prunellidés (Accenteurs)', en: 'Accentors', es: 'Prunélidos (Acentores)' },
  Motacillidae: { ar: 'الذعرات والجشنات', fr: 'Motacillidés (Bergeronnettes & Pipits)', en: 'Wagtails & Pipits', es: 'Motacílidos (Lavanderas y bisbitas)' },
  Fringillidae: { ar: 'الشرشوريات', fr: 'Fringillidés (Chardonnerets & Pinsons)', en: 'Finches', es: 'Fringílidos (Jilgueros y pinzones)' },
  Calcariidae: { ar: 'طويلات المخالب', fr: 'Calcariidés', en: 'Longspurs & Snow Buntings', es: 'Calcáridos' },
  Emberizidae: { ar: 'الدُّرَسات', fr: 'Embérizidés (Bruants)', en: 'Buntings', es: 'Emberícidos (Escribanos)' },
  // Non-passerine families
  Psittaculidae: { ar: 'ببغاوات العالم القديم', fr: 'Psittaculidés', en: 'Old World Parrots', es: 'Psitacúlidos' },
  Psittacidae: { ar: 'الببغاوات الحقيقية', fr: 'Psittacidés', en: 'True Parrots', es: 'Psitácidos' },
  Phasianidae: { ar: 'التدرجيات والحجليات', fr: 'Phasianidés', en: 'Pheasants & Partridges', es: 'Fasiánidos (Perdices)' },
  Pelecanidae: { ar: 'البجعيات', fr: 'Pélécanidés', en: 'Pelicans', es: 'Pelecánidos (Pelícanos)' },
  Otididae: { ar: 'الحباريات', fr: 'Otididés (Outardes)', en: 'Bustards', es: 'Otídidos (Avutardas)' },
  Anatidae: { ar: 'البطيات والإوزيات', fr: 'Anatidés (Oies & Canards)', en: 'Ducks, Geese & Swans', es: 'Anátidas (Ánsares y patos)' },
};

export const OCCURRENCE_TRANSLATIONS: Record<string, MultiLang> = {
  'مسجّل في قائمة الجزائر': {
    ar: 'مسجّل في قائمة الجزائر',
    fr: 'Inscrit sur la liste algérienne',
    en: 'Recorded on the Algerian checklist',
    es: 'Registrado en la lista de Argelia',
  },
  'نادر أو عارض': {
    ar: 'نادر أو عارض',
    fr: 'Rare ou occasionnel',
    en: 'Rare or vagrant',
    es: 'Raro o accidental',
  },
  'متوطّن في الجزائر': {
    ar: 'متوطّن في الجزائر',
    fr: 'Endémique d’Algérie',
    en: 'Endemic to Algeria',
    es: 'Endémico de Argelia',
  },
  'نوع مُدخل': {
    ar: 'نوع مُدخل',
    fr: 'Espèce introduite',
    en: 'Introduced species',
    es: 'Especie introducida',
  },
  'أصل غير محسوم': {
    ar: 'أصل غير محسوم',
    fr: 'Origine incertaine',
    en: 'Uncertain origin',
    es: 'Origen incierto',
  },
  'مرجع للمقارنة والأسر': {
    ar: 'مرجع للمقارنة والأسر',
    fr: 'Référence comparative / captivité',
    en: 'Comparative / captive reference',
    es: 'Referencia comparativa / cautividad',
  },
};

export const FEATURED_SPECIES_NAMES: Record<
  string,
  { ar: string; shortAr: string; fr: string; en: string; es: string }
> = {
  goldfinch: {
    ar: 'الحسون الأوروبي — المقنين',
    shortAr: 'الحسون',
    fr: 'Chardonneret élégant',
    en: 'European Goldfinch',
    es: 'Jilguero europeo',
  },
  greenfinch: {
    ar: 'الحسون الأخضر — الخضري / بوخضرة',
    shortAr: 'الخضري',
    fr: 'Verdier d’Europe',
    en: 'European Greenfinch',
    es: 'Verderón común',
  },
  linnet: {
    ar: 'التفاحي الشائع — التفاحي / الحُمّري',
    shortAr: 'التفاحي',
    fr: 'Linotte mélodieuse',
    en: 'Common Linnet',
    es: 'Pardillo común',
  },
  serin: {
    ar: 'النعار الأوروبي — البسبوس / الزرزور الأصفر',
    shortAr: 'النعار',
    fr: 'Serin cini',
    en: 'European Serin',
    es: 'Verdecillo',
  },
  wild_canary: {
    ar: 'الكناري البري (الأطلسي)',
    shortAr: 'الكناري البري',
    fr: 'Serin des Canaries',
    en: 'Island Canary',
    es: 'Canario silvestre',
  },
};

export const NON_PASSERINE_ES_NAMES: Record<string, string> = {
  'DZ-OTH-001': 'Cotorra de Kramer',
  'DZ-OTH-002': 'Loro del Senegal',
  'DZ-OTH-003': 'Perdiz moruna',
  'DZ-OTH-004': 'Pelícano rosado',
  'DZ-OTH-005': 'Avutarda hubara africana',
  'DZ-OTH-006': 'Sisón común',
  'DZ-OTH-007': 'Ánsar común',
};

export const COUNTRY_TRANSLATIONS: Record<string, MultiLang> = {
  'الجزائر': { ar: 'الجزائر', fr: 'Algérie', en: 'Algeria', es: 'Argelia' },
  'المغرب': { ar: 'المغرب', fr: 'Maroc', en: 'Morocco', es: 'Marruecos' },
  'تونس': { ar: 'تونس', fr: 'Tunisie', en: 'Tunisia', es: 'Túnez' },
  'إسبانيا': { ar: 'إسبانيا', fr: 'Espagne', en: 'Spain', es: 'España' },
  'فرنسا': { ar: 'فرنسا', fr: 'France', en: 'France', es: 'Francia' },
};

export const WILAYA_LATIN_NAMES: Record<string, string> = {
  'أدرار': 'Adrar',
  'الشلف': 'Chlef',
  'الأغواط': 'Laghouat',
  'أم البواقي': 'Oum El Bouaghi',
  'باتنة': 'Batna',
  'بجاية': 'Béjaïa',
  'بسكرة': 'Biskra',
  'بشار': 'Béchar',
  'البليدة': 'Blida',
  'البويرة': 'Bouira',
  'تمنراست': 'Tamanrasset',
  'تبسة': 'Tébessa',
  'تلمسان': 'Tlemcen',
  'تيارت': 'Tiaret',
  'تيزي وزو': 'Tizi Ouzou',
  'الجزائر العاصمة': 'Alger',
  'الجلفة': 'Djelfa',
  'جيجل': 'Jijel',
  'سطيف': 'Sétif',
  'سعيدة': 'Saïda',
  'سكيكدة': 'Skikda',
  'سيدي بلعباس': 'Sidi Bel Abbès',
  'عنابة': 'Annaba',
  'قالمة': 'Guelma',
  'قسنطينة': 'Constantine',
  'المدية': 'Médéa',
  'مستغانم': 'Mostaganem',
  'المسيلة': 'M’Sila',
  'معسكر': 'Mascara',
  'ورقلة': 'Ouargla',
  'وهران': 'Oran',
  'البيض': 'El Bayadh',
  'إليزي': 'Illizi',
  'برج بوعريريج': 'Bordj Bou Arréridj',
  'بومرداس': 'Boumerdès',
  'الطارف': 'El Tarf',
  'تندوف': 'Tindouf',
  'تيسمسيلت': 'Tissemsilt',
  'الوادي': 'El Oued',
  'خنشلة': 'Khenchela',
  'سوق أهراس': 'Souk Ahras',
  'تيبازة': 'Tipaza',
  'ميلة': 'Mila',
  'عين الدفلى': 'Aïn Defla',
  'النعامة': 'Naâma',
  'عين تموشنت': 'Aïn Témouchent',
  'غرداية': 'Ghardaïa',
  'غليزان': 'Relizane',
  'تيميمون': 'Timimoun',
  'برج باجي مختار': 'Bordj Badji Mokhtar',
  'أولاد جلال': 'Ouled Djellal',
  'بني عباس': 'Béni Abbès',
  'عين صالح': 'In Salah',
  'عين قزام': 'In Guezzam',
  'تقرت': 'Touggourt',
  'جانت': 'Djanet',
  'المغير': 'El M’Ghair',
  'المنيعة': 'El Meniaa',
  'أفلو': 'Aflou',
  'بريكة': 'Barika',
  'القنطرة': 'El Kantara',
  'بئر العاتر': 'Bir El Ater',
  'العريشة': 'El Aricha',
  'قصر الشلالة': 'Ksar Chellala',
  'عين وسارة': 'Aïn Oussara',
  'مسعد': 'Messaad',
  'قصر البخاري': 'Ksar El Boukhari',
  'بوسعادة': 'Bou Saâda',
  'الأبيض سيدي الشيخ': 'El Abiodh Sidi Cheikh',
};

export const DOMAIN_ENUM_TRANSLATIONS: Record<string, MultiLang> = {
  // OriginType
  'طبيعي / بري': { ar: 'طبيعي / بري', fr: 'Sauvage / Naturel', en: 'Wild / Natural', es: 'Silvestre / Natural' },
  'في الأسر / مربى': { ar: 'في الأسر / مربى', fr: 'En captivité / Élevage', en: 'Captive / Bred', es: 'En cautividad / Criado' },
  // VocalizationType
  'تغريد كامل': { ar: 'تغريد كامل', fr: 'Chant complet', en: 'Full song', es: 'Canto completo' },
  'نداء تواصل': { ar: 'نداء تواصل', fr: 'Cri de contact', en: 'Contact call', es: 'Reclamo de contacto' },
  'نداء إنذار': { ar: 'نداء إنذار', fr: 'Cri d’alarme', en: 'Alarm call', es: 'Llamada de alarma' },
  'تغريد تلقين': { ar: 'تغريد تلقين', fr: 'Chant d’écolage', en: 'Tutor song', es: 'Canto de educación' },
  'لهجة نادرة': { ar: 'لهجة نادرة', fr: 'Dialecte rare', en: 'Rare dialect', es: 'Dialecto raro' },
  // Registry originCategory
  'بري من الطبيعة': { ar: 'بري من الطبيعة', fr: 'Sauvage (Milieu naturel)', en: 'Wild (Natural habitat)', es: 'Silvestre (Medio natural)' },
  'مولود في الأسر (محجل)': { ar: 'مولود في الأسر (محجل)', fr: 'Né en captivité (Bagué)', en: 'Captive-bred (Ringed)', es: 'Nacido en cautividad (Anillado)' },
  'سلالة محلية موثقة': { ar: 'سلالة محلية موثقة', fr: 'Lignée locale documentée', en: 'Documented local lineage', es: 'Linaje local documentado' },
  // MemberSpecialty
  'باحث في الصوتيات': { ar: 'باحث في الصوتيات', fr: 'Chercheur en bioacoustique', en: 'Bioacoustics researcher', es: 'Investigador en bioacústica' },
  'مسجّل ميداني': { ar: 'مسجّل ميداني', fr: 'Preneur de son de terrain', en: 'Field recordist', es: 'Grabador de campo' },
  'مربي حسون': { ar: 'مربي حسون', fr: 'Éleveur de chardonnerets', en: 'Goldfinch breeder', es: 'Criador de jilgueros' },
  'هاوٍ ومستمع': { ar: 'هاوٍ ومستمع', fr: 'Passionné & auditeur', en: 'Enthusiast & listener', es: 'Aficionado y oyente' },
  // ThroatRegister
  'الحلق الحاد (العلوي)': { ar: 'الحلق الحاد (العلوي)', fr: 'Registre aigu (supérieur)', en: 'High sharp register', es: 'Registro agudo (superior)' },
  'الحلق الصافي (المتوسط)': { ar: 'الحلق الصافي (المتوسط)', fr: 'Registre clair (médian)', en: 'Clear mid register', es: 'Registro claro (medio)' },
  'الحلق الرخيم (الغليظ)': { ar: 'الحلق الرخيم (الغليظ)', fr: 'Registre grave (moelleux)', en: 'Mellow low register', es: 'Registro grave (meloso)' },
  'الحلق المعدني المبحوح': { ar: 'الحلق المعدني المبحوح', fr: 'Registre métallique rauque', en: 'Metallic raspy register', es: 'Registro metálico rasgado' },
  // DeliveryTechnique
  'نقر متقطع': { ar: 'نقر متقطع', fr: 'Piqué discontinu', en: 'Staccato pecking', es: 'Picoteo entrecortado' },
  'رش متصل سريع': { ar: 'رش متصل سريع', fr: 'Mitraillage rapide continu', en: 'Rapid continuous trill', es: 'Trino rápido continuo' },
  'سحب وتطويل': { ar: 'سحب وتطويل', fr: 'Étiré et prolongé', en: 'Drawn-out sustain', es: 'Arrastre y prolongación' },
  'ترديد متموج': { ar: 'ترديد متموج', fr: 'Répétition ondulée', en: 'Undulating warble', es: 'Gorjeo ondulado' },
  'قذف ارتدادي': { ar: 'قذف ارتدادي', fr: 'Rebond percutant', en: 'Ricochet snap', es: 'Rebote percusivo' },
  // SongPosition
  'الاستهلال والمقدمة': { ar: 'الاستهلال والمقدمة', fr: 'Ouverture & prélude', en: 'Opening & prelude', es: 'Apertura y preludio' },
  'الطلعة التصاعدية': { ar: 'الطلعة التصاعدية', fr: 'Montée ascendante', en: 'Ascending rise', es: 'Subida ascendente' },
  'قلب التغريد': { ar: 'قلب التغريد', fr: 'Cœur du chant', en: 'Core song body', es: 'Cuerpo del canto' },
  'الرش والتصعيد': { ar: 'الرش والتصعيد', fr: 'Cascades & crescendo', en: 'Cascade & climax', es: 'Cascada y clímax' },
  'القفلة والختام': { ar: 'القفلة والختام', fr: 'Clôture & finale', en: 'Closing cadence', es: 'Remate y cierre' },
  'نداء مستقل': { ar: 'نداء مستقل', fr: 'Cri isolé', en: 'Standalone call', es: 'Reclamo independiente' },
  // RhythmFamily
  'الوزن الخفيف السريع': { ar: 'الوزن الخفيف السريع', fr: 'Rythme léger rapide', en: 'Fast light meter', es: 'Ritmo ligero rápido' },
  'الوزن المتوسط المتوازن': { ar: 'الوزن المتوسط المتوازن', fr: 'Rythme médian équilibré', en: 'Balanced mid meter', es: 'Ritmo medio equilibrado' },
  'الوزن الثقيل الممدود': { ar: 'الوزن الثقيل الممدود', fr: 'Rythme lourd allongé', en: 'Heavy elongated meter', es: 'Ritmo pesado alargado' },
  'الوزن المتسارع المعلق': { ar: 'الوزن المتسارع المعلق', fr: 'Rythme accéléré suspendu', en: 'Accelerating suspended meter', es: 'Ritmo acelerado suspendido' },
  // NoteStructure
  'فردية': { ar: 'فردية', fr: 'Simple', en: 'Single', es: 'Simple' },
  'مزدوجة': { ar: 'مزدوجة', fr: 'Double', en: 'Double', es: 'Doble' },
  'ثلاثية مركبة': { ar: 'ثلاثية مركبة', fr: 'Triple composée', en: 'Compound triple', es: 'Triple compuesta' },
  'سلسلة متكررة': { ar: 'سلسلة متكررة', fr: 'Série répétée', en: 'Repeated series', es: 'Serie repetida' },
};

export function translateDomainValue(val: string, lang: LanguageCode): string {
  if (lang === 'ar') return val;
  return (
    DOMAIN_ENUM_TRANSLATIONS[val]?.[lang] ||
    OCCURRENCE_TRANSLATIONS[val]?.[lang] ||
    COUNTRY_TRANSLATIONS[val]?.[lang] ||
    (WILAYA_LATIN_NAMES[val] ? WILAYA_LATIN_NAMES[val] : val)
  );
}
