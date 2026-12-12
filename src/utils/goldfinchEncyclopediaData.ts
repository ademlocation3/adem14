export interface GoldfinchTaxonomyRow {
  rankAr: string;
  rankLatin: string;
  valueAr: string;
  valueLatin: string;
  note?: string;
}

export interface GoldfinchBiometricMetric {
  id: string;
  labelAr: string;
  globalRange: string;
  parvaRange: string;
  unit: string;
  detailAr: string;
}

export interface GoldfinchPlumageZone {
  id: string;
  zoneAr: string;
  zoneEn: string;
  descriptionAr: string;
  diagnosticNoteAr: string;
}

export interface GoldfinchAgeSexProfile {
  id: 'adult-male' | 'adult-female' | 'juvenile';
  titleAr: string;
  subtitleAr: string;
  faceMaskAr: string;
  crownAndNapeAr: string;
  shoulderCovertsAr: string;
  billAndGapeAr: string;
  bodyAndChestAr: string;
  wingAndTailAr: string;
  fieldReliabilityNoteAr: string;
}

export interface GoldfinchSubspecies {
  code: string;
  latinName: string;
  authority: string;
  group: 'carduelis' | 'caniceps';
  groupLabelAr: string;
  isAlgerianNative?: boolean;
  arabicName: string;
  distributionAr: string;
  morphologyAr: string;
}

export interface GoldfinchDietItem {
  categoryAr: string;
  scientificPlants: string;
  seasonAr: string;
  descriptionAr: string;
}

export interface GoldfinchBreedingStage {
  stepNumber: string;
  phaseAr: string;
  timingAr: string;
  durationOrCount: string;
  detailsAr: string;
}

export interface GoldfinchEncyclopediaReference {
  title: string;
  publisher: string;
  url: string;
  scopeAr: string;
}

export const GOLDFINCH_HEADER_META = {
  arabicName: 'الحسون الأوروبي',
  algerianPopularNames: 'المقنين · السطيلة (تسمية محلية لبعض أنماط اللون)',
  englishName: 'European Goldfinch',
  frenchName: 'Chardonneret élégant',
  scientificName: 'Carduelis carduelis',
  authorYear: '(Linnaeus, 1758)',
  protonym: 'Fringilla carduelis Linnaeus, 1758',
  algeriaSubspecies: 'Carduelis carduelis parva',
  iucnGlobalStatus: 'LC — غير مهدد عالمياً (Least Concern)',
  algeriaLegalNote:
    'محمي بموجب التنظيم الجزائري للحياة البرية؛ يُمنع صيده من الطبيعة أو الاتجار بالأفراد البرية.',
  accessionCode: 'ENCYC-DZ-PS-174',
};

export const GOLDFINCH_TAXONOMY_ROWS: GoldfinchTaxonomyRow[] = [
  {
    rankAr: 'المملكة',
    rankLatin: 'Regnum',
    valueAr: 'الحيوانات',
    valueLatin: 'Animalia',
  },
  {
    rankAr: 'الشعبة',
    rankLatin: 'Phylum',
    valueAr: 'الحبليات',
    valueLatin: 'Chordata',
  },
  {
    rankAr: 'الطائفة',
    rankLatin: 'Classis',
    valueAr: 'الطيور',
    valueLatin: 'Aves',
  },
  {
    rankAr: 'الرتبة',
    rankLatin: 'Ordo',
    valueAr: 'العصفوريات',
    valueLatin: 'Passeriformes',
  },
  {
    rankAr: 'الفصيلة',
    rankLatin: 'Familia',
    valueAr: 'الشرشوريات',
    valueLatin: 'Fringillidae',
  },
  {
    rankAr: 'تحت الفصيلة',
    rankLatin: 'Subfamilia',
    valueAr: 'الحسونيات الحقيقية',
    valueLatin: 'Carduelinae',
  },
  {
    rankAr: 'الجنس',
    rankLatin: 'Genus',
    valueAr: 'الحسون',
    valueLatin: 'Carduelis Brisson, 1760',
    note: 'اشتُق اسم الجنس من الكلمة اللاتينية Carduus التي تعني «نبات الشوك».',
  },
  {
    rankAr: 'النوع',
    rankLatin: 'Species',
    valueAr: 'الحسون الأوروبي',
    valueLatin: 'Carduelis carduelis (Linnaeus, 1758)',
  },
  {
    rankAr: 'السلالة في الجزائر',
    rankLatin: 'Subspecies',
    valueAr: 'السلالة المغاربية / الأيبيرية',
    valueLatin: 'Carduelis carduelis parva Tschusi, 1901',
    note: 'السلالة المتكاثرة والمقيمة في شمال الجزائر والمغرب وتونس وشبه الجزيرة الأيبيرية.',
  },
];

export const GOLDFINCH_BIOMETRICS: GoldfinchBiometricMetric[] = [
  {
    id: 'length',
    labelAr: 'الطول الإجمالي للجسم',
    globalRange: '12.0 – 13.5',
    parvaRange: '11.5 – 12.5',
    unit: 'سم',
    detailAr: 'من طرف المنقار إلى نهاية الذيل؛ السلالة المغاربية أصغر قليلاً وأكثر اكتنازاً.',
  },
  {
    id: 'wingspan',
    labelAr: 'باع الجناحين',
    globalRange: '21.0 – 25.5',
    parvaRange: '20.0 – 23.0',
    unit: 'سم',
    detailAr: 'يظهر الشريط الأصفر الذهبي العريض بوضوح تام أثناء الطيران المتموج.',
  },
  {
    id: 'weight',
    labelAr: 'الكتلة الحيوية (الوزن)',
    globalRange: '14.0 – 19.0',
    parvaRange: '12.0 – 16.0',
    unit: 'غ',
    detailAr: 'قد يصل الوزن في السلالة السيبيرية الضخمة (frigoris) إلى نحو 22 غ شتاءً.',
  },
  {
    id: 'wing-chord',
    labelAr: 'طول الجناح المطوي',
    globalRange: '72 – 83',
    parvaRange: '70 – 77',
    unit: 'مم',
    detailAr: 'قياس معياري في محطات التحجيل العلمي؛ الذكور أكبر بمعدل 1.5–2 مم من الإناث.',
  },
  {
    id: 'bill',
    labelAr: 'طول المنقار المخروطي',
    globalRange: '11.5 – 14.5',
    parvaRange: '11.0 – 13.2',
    unit: 'مم',
    detailAr: 'منقار دقيق مستدقّ يعمل كملقط طبيعي لاستخراج البذور من قلب أزهار الشوك.',
  },
  {
    id: 'longevity',
    labelAr: 'متوسط العمر الموثق',
    globalRange: '2 – 4 (أقصى رصد بري: +8)',
    parvaRange: '2 – 4 (برياً)',
    unit: 'سنوات',
    detailAr: 'معدل البقاء السنوي للبالغين في الطبيعة نحو 45–55%، وبلغت سجلات التحجيل 8–10 سنوات.',
  },
];

export const GOLDFINCH_PLUMAGE_ZONES: GoldfinchPlumageZone[] = [
  {
    id: 'face-mask',
    zoneAr: 'القناع الوجهي القرمزي',
    zoneEn: 'Crimson Facial Mask',
    descriptionAr:
      'رقعة حمراء قرمزية زاهية تحيط بقاعدة المنقار والجبين والخدين، وتنفصل بوضوح حاد عن الوجنتين البيضاوين.',
    diagnosticNoteAr:
      'علامة التمييز الأهم بين الجنسين في البالغين؛ إذ يمتد الأحمر خلف العين لدى معظم الذكور.',
  },
  {
    id: 'crown-nape',
    zoneAr: 'القلنسوة والطوق الأسود',
    zoneEn: 'Black Crown & Half-Collar',
    descriptionAr:
      'تاج أسود لامع يمتد من أعلى الجبهة إلى مؤخرة العنق وينحدر كطوق نصفي يحيط بالوجنتين البيضاوين.',
    diagnosticNoteAr:
      'هذا النمط الأسود والأبيض يميز مجموعة الحسون الأوروبي (carduelis) عن حسون آسيا ذي الرأس الرمادي.',
  },
  {
    id: 'wing-bar',
    zoneAr: 'الشريط الذهبي الجناحي',
    zoneEn: 'Golden-Yellow Wing Bar',
    descriptionAr:
      'شريط أصفر ليموني/ذهبي ساطع يعبر قوادم وخوافي الجناح السوداء، تتوجه بقع بيضاء طرفية على ريش الطيران.',
    diagnosticNoteAr:
      'يظهر منذ ريش اليافع، ويعد إشارة بصرية لتنسيق السرب وتقييم اللياقة الجسدية أثناء المغازلة.',
  },
  {
    id: 'bill-anatomy',
    zoneAr: 'المنقار المخروطي المتخصص',
    zoneEn: 'Tweezers Conical Bill',
    descriptionAr:
      'منقار طويل نسبياً مقارنة بمعظم الشرشوريات، لونه أبيض عاجي أو قرني وردي باهت مع طرف داكن يشتد قتامة شتاءً.',
    diagnosticNoteAr:
      'منقار الذكر يكون أطول وأدق بنسب طفيفة، ما يسمح له بالوصول إلى بذور أعمق داخل رؤوس الشوك.',
  },
  {
    id: 'mantle-underparts',
    zoneAr: 'الظهر الكستنائي والصدر',
    zoneEn: 'Warm Brown Mantle & Flanks',
    descriptionAr:
      'الظهر والكتفان بلون بني كستنائي دافئ (أغمق وأكثر تشبعاً في سلالة الجزائر parva)، مع بطن أبيض ورقعتين بنيتين على جانبي الصدر.',
    diagnosticNoteAr:
      'بياض العجز (أسفل الظهر) يظهر جلياً عند إقلاع الطائر وهبوطه بين الأعشاب.',
  },
  {
    id: 'tail',
    zoneAr: 'الذيل الأسود المشقوق',
    zoneEn: 'Forked Tail with White Spots',
    descriptionAr:
      'ذيل أسود قصير نسبياً مشقوق الطرف، يحمل بقعاً بيضاء بيضاوية واضحة على الأجزاء الداخلية لأطراف الريش الخارجي.',
    diagnosticNoteAr:
      'تُسمى تلك البقع البيضاء «المرايا» وتساعد في تمييز الطائر عند الطيران السريع.',
  },
];

export const GOLDFINCH_SEX_AGE_PROFILES: GoldfinchAgeSexProfile[] = [
  {
    id: 'adult-male',
    titleAr: 'الذكر البالغ',
    subtitleAr: 'Adult Male (بعد الطرح الأول)',
    faceMaskAr:
      'يمتد القناع الأحمر القرمزي إلى ما بعد الحافة الخلفية للعين بوضوح، ويكون لونه أكثر تشبعاً ولمعاناً وتماسكاً.',
    crownAndNapeAr:
      'تاج أسود فاحم عريض ونقي الحواف، مع طوق عنقي أسود متصل وواضح خلف الوجنتين البيضاوين.',
    shoulderCovertsAr:
      'غطائيات الجناح الصغرى (ثنية الكتف) سوداء حالكة ومتجانسة اللون دون مسحة بنية ظاهرة.',
    billAndGapeAr:
      'المنقار أطول قليلاً في المتوسط، وخط التقاء الفكين أكثر استقامة مع قاعدة داكنة محددة.',
    bodyAndChestAr:
      'جانبا الصدر بنّيان دافئان محددان بوضوح يحيطان ببياض الصدر والبطن؛ الوقفة غالباً أكثر انتصاباً أثناء التغريد.',
    wingAndTailAr:
      'الشريط الأصفر عريض ومشبع مع مرايا بيضاء ناصعة على أطراف الخوافي وريشات الذيل الخارجية.',
    fieldReliabilityNoteAr:
      'الأوثق ميدانياً هو الجمع بين امتداد القناع خلف العين + سواد غطائيات الكتف؛ إذ قد تتداخل سمة واحدة منفردة في نحو 10% من أفراد السلالة المغاربية.',
  },
  {
    id: 'adult-female',
    titleAr: 'الأنثى البالغة',
    subtitleAr: 'Adult Female (بعد الطرح الأول)',
    faceMaskAr:
      'يتوقف القناع الأحمر عادة عند منتصف العين أو حافتها الخلفية مباشرة ولا يتجاوزها، ويكون الشارب الأحمر عند قاعدة المنقار أضيق.',
    crownAndNapeAr:
      'التاج أسود لكنه قد يبدو أضيق قليلاً أو يميل عند الحواف الخلفية إلى درجة باهتة طفيفة مقارنة بالذكر.',
    shoulderCovertsAr:
      'غطائيات الجناح الصغرى (ثنية الكتف) بنية داكنة أو رمادية مسودة بحواف بنية، وليست سوداء حالكة.',
    billAndGapeAr:
      'المنقار أقصر بملليمتر واحد تقريباً وأكثر تقوساً طفيفاً في الحافة العليا.',
    bodyAndChestAr:
      'درجة البني على الصدر والظهر أهدأ قليلاً في كثير من الأفراد، وتتشكل بقعة الحضانة البطنية الخالية من الريش لدى الأنثى خلال موسم التفريخ فقط.',
    wingAndTailAr:
      'الشريط الذهبي ساطع أيضاً ولكن المرايا البيضاء على أطراف الريش قد تكون أصغر مساحة في بعض الإناث اليافعات في سنتهن الأولى.',
    fieldReliabilityNoteAr:
      'في الميدان يصعب أحياناً الجزم عن بُعد في سلالة parva؛ لذا يعتمد المختصون على الفحص المركب للكتف والقناع والسلوك الصوتي.',
  },
  {
    id: 'juvenile',
    titleAr: 'اليافع (الفَرْخ المستقل)',
    subtitleAr: 'Juvenile (يُعرف محلياً بـ الغرّ / الباز)',
    faceMaskAr:
      'يغيب القناع الأحمر القرمزي تماماً؛ ويكون الوجه رمادياً مصفراً باهتاً حتى موعد طرح الريش الأول في أواخر الصيف.',
    crownAndNapeAr:
      'لا توجد قلنسوة سوداء ولا وجنتان بيضاوان محددتان؛ الرأس رمادي بني منقط ومخطط.',
    shoulderCovertsAr:
      'غطائيات بنية رمادية باهتة الحواف، وتكتسب لون البالغين أثناء أول انسلاخ جزئي للريش.',
    billAndGapeAr:
      'منقار داكن رمادي أو قرني داكن عند مغادرة العش، ثم يفتح لونه تدريجياً نحو الأبيض العاجي.',
    bodyAndChestAr:
      'الظهر والصدر مخططان طولياً ببقع بنية داكنة على خلفية مصفرة رمادية للتمويه وسط الأعشاب الجافة.',
    wingAndTailAr:
      'يحمل الشريط الأصفر الذهبي الساطع على الجناح الأسود منذ خروجه من العش، وهو أسهل وسيلة للتعرف عليه فوراً.',
    fieldReliabilityNoteAr:
      'تستمر مرحلة الريش اليافع من مايو إلى سبتمبر تقريباً، وخلالها يتلقى اليافع النداءات والتغريد من الذكور البالغة في السرب.',
  },
];

export const GOLDFINCH_SUBSPECIES_LIST: GoldfinchSubspecies[] = [
  {
    code: 'C. c. parva',
    latinName: 'Carduelis carduelis parva',
    authority: 'Tschusi, 1901',
    group: 'carduelis',
    groupLabelAr: 'مجموعة الحسون ذي الرأس الأسود (carduelis)',
    isAlgerianNative: true,
    arabicName: 'السلالة المغاربية والأيبيرية (الحسون الجزائري / المقنين)',
    distributionAr:
      'شمال المغرب والجزائر وتونس (الساحل، التل، الأطلس، الهضاب والواحات الشمالية)، شبه الجزيرة الأيبيرية، جزر البليار، ماديرا والكناري.',
    morphologyAr:
      'أصغر سلالات المجموعة حجماً، ذات لون بني كستنائي غني وداكن على الظهر وجانبي الصدر، وقناع قرمزي عميق التباين.',
  },
  {
    code: 'C. c. carduelis',
    latinName: 'Carduelis carduelis carduelis',
    authority: 'Linnaeus, 1758',
    group: 'carduelis',
    groupLabelAr: 'مجموعة الحسون ذي الرأس الأسود (carduelis)',
    arabicName: 'السلالة الأوروبية النمطية',
    distributionAr:
      'من فرنسا وإسكندنافيا عبر وسط وشرق أوروبا إلى الأورال وشمال إيطاليا؛ قد يصل بعض المهاجرين شتاءً إلى حوض المتوسط.',
    morphologyAr:
      'متوسطة إلى كبيرة الحجم مقارنة بسلالة parva، ذات ظهر بني أفتح وبياض أوسع على القفا والصدر.',
  },
  {
    code: 'C. c. britannica',
    latinName: 'Carduelis carduelis britannica',
    authority: 'Hartert, 1903',
    group: 'carduelis',
    groupLabelAr: 'مجموعة الحسون ذي الرأس الأسود (carduelis)',
    arabicName: 'سلالة الجزر البريطانية',
    distributionAr: 'بريطانيا العظمى وإيرلندا وشمال غرب ساحل القارة الأوروبية.',
    morphologyAr:
      'أغمق قليلاً من السلالة النمطية وأدكن على الظهر مع مسحة رمادية بنية على الصدر.',
  },
  {
    code: 'C. c. tschusii',
    latinName: 'Carduelis carduelis tschusii',
    authority: 'Arrigoni degli Oddi, 1902',
    group: 'carduelis',
    groupLabelAr: 'مجموعة الحسون ذي الرأس الأسود (carduelis)',
    arabicName: 'سلالة الجزر التيرانية المتوسطية',
    distributionAr: 'كورسيكا، سردينيا، وصقلية.',
    morphologyAr:
      'صغيرة الحجم قريبة في مقاسها ولونها الداكن من parva مع منقار أدق قليلاً.',
  },
  {
    code: 'C. c. balcanica',
    latinName: 'Carduelis carduelis balcanica',
    authority: 'Sachtleben, 1919',
    group: 'carduelis',
    groupLabelAr: 'مجموعة الحسون ذي الرأس الأسود (carduelis)',
    arabicName: 'سلالة البلقان',
    distributionAr: 'شبه جزيرة البلقان واليونان وكريت وشمال غرب تركيا.',
    morphologyAr: 'تميل إلى البني الرمادي الباهت على الظهر مع قلنسوة سوداء واضحة.',
  },
  {
    code: 'C. c. niediecki',
    latinName: 'Carduelis carduelis niediecki',
    authority: 'Reichenow, 1907',
    group: 'carduelis',
    groupLabelAr: 'مجموعة الحسون ذي الرأس الأسود (carduelis)',
    arabicName: 'سلالة شرق المتوسط والشام',
    distributionAr:
      'آسيا الصغرى، قبرص، بلاد الشام، شمال العراق، ودلتا النيل في مصر.',
    morphologyAr:
      'أكثر شحوباً ورمادية على الظهر من السلالات الغربية، وتكيّف منقارها مع البيئات شبه الجافة.',
  },
  {
    code: 'C. c. brevirostris',
    latinName: 'Carduelis carduelis brevirostris',
    authority: 'Zarudny, 1890',
    group: 'carduelis',
    groupLabelAr: 'مجموعة الحسون ذي الرأس الأسود (carduelis)',
    arabicName: 'سلالة القرم والقوقاز',
    distributionAr: 'شبه جزيرة القرم، شمال القوقاز، أذربيجان، وشمال غرب إيران.',
    morphologyAr: 'ذات منقار أقصر نسبياً ومظهر باهت في الأجزاء السفلية.',
  },
  {
    code: 'C. c. colchica',
    latinName: 'Carduelis carduelis colchica',
    authority: 'Koudashev, 1915',
    group: 'carduelis',
    groupLabelAr: 'مجموعة الحسون ذي الرأس الأسود (carduelis)',
    arabicName: 'سلالة كولخيس (شرق البحر الأسود)',
    distributionAr: 'السواحل الشرقية للبحر الأسود وجورجيا وشمال شرق تركيا.',
    morphologyAr: 'وسطية بين balcanica و brevirostris في اللون وحجم المنقار.',
  },
  {
    code: 'C. c. volgensis',
    latinName: 'Carduelis carduelis volgensis',
    authority: 'Buturlin, 1906',
    group: 'carduelis',
    groupLabelAr: 'مجموعة الحسون ذي الرأس الأسود (carduelis)',
    arabicName: 'سلالة الفولغا',
    distributionAr: 'جنوب أوكرانيا وحوض الفولغا وصولاً إلى غرب كازاخستان.',
    morphologyAr: 'كبيرة الحجم نسبياً وباهتة اللون، انتقالاً نحو السلالة السيبيرية.',
  },
  {
    code: 'C. c. frigoris',
    latinName: 'Carduelis carduelis frigoris',
    authority: 'Wolters, 1953',
    group: 'carduelis',
    groupLabelAr: 'مجموعة الحسون ذي الرأس الأسود (carduelis)',
    arabicName: 'السلالة السيبيرية الكبرى (المعروفة تاريخياً بـ major)',
    distributionAr: 'جنوب غرب سيبيريا وشمال شرق كازاخستان وتهاجر شتاءً نحو أوروبا الشرقية.',
    morphologyAr:
      'أكبر سلالات الحسون قاطبة؛ بياض ناصع واسع على الصدر والعجز ومنقار طويل.',
  },
  {
    code: 'C. c. caniceps',
    latinName: 'Carduelis carduelis caniceps',
    authority: 'Vigors, 1831',
    group: 'caniceps',
    groupLabelAr: 'مجموعة الحسون الآسيوي ذي الرأس الرمادي (caniceps)',
    arabicName: 'الحسون رمادي الرأس (الهملايا)',
    distributionAr: 'غرب الهملايا من شمال باكستان وكشمير إلى نيبال.',
    morphologyAr:
      'يفتقر للقلنسوة السوداء تماماً؛ رأس وظهر رماديان متجانسان مع حلقة حمراء تحيط بالمنقار وأجنحة غنية بالأصفر.',
  },
  {
    code: 'C. c. paropanisi & subulata',
    latinName: 'Carduelis carduelis paropanisi / subulata',
    authority: 'Kollibay, 1910 / Gloger, 1833',
    group: 'caniceps',
    groupLabelAr: 'مجموعة الحسون الآسيوي ذي الرأس الرمادي (caniceps)',
    arabicName: 'سلالتا آسيا الوسطى والألتاي',
    distributionAr:
      'من شرق إيران وأفغانستان عبر آسيا الوسطى وجبال تيان شان إلى جنوب وسط سيبيريا ومنغوليا.',
    morphologyAr:
      'أحجام كبيرة ضمن مجموعة الرأس الرمادي مع مساحات بيضاء واسعة على الجناحين والذيل.',
  },
];

export const GOLDFINCH_DIET_ITEMS: GoldfinchDietItem[] = [
  {
    categoryAr: 'بذور الفصيلة المركبة (النباتات الشوكية)',
    scientificPlants: 'Carduus, Cirsium, Onopordum, Dipsacus, Arctium',
    seasonAr: 'طوال العام (ذروتها الصيف والخريف)',
    descriptionAr:
      'الغذاء الأساسي والأشهر؛ يقف الحسون بمهارة بهلوانية على سيقان الشوك والأرقطيون والقرصعنة لاستخراج البذور من قلب النورات الزهرية بمنقاره المدبب.',
  },
  {
    categoryAr: 'بذور الهندباء والأعشاب الحقلية',
    scientificPlants: 'Taraxacum, Senecio, Sonchus, Centaurea',
    seasonAr: 'الربيع وبداية الصيف',
    descriptionAr:
      'يمسك برأس الهندباء البري المليء بالزغب بمخالبه ويفصل البذور بسرعة قبل تطايرها مع الرياح.',
  },
  {
    categoryAr: 'بذور الأشجار والثمار الجافة',
    scientificPlants: 'Alnus, Betula, Pinus, Cupressus, Ficus',
    seasonAr: 'الخريف والشتاء',
    descriptionAr:
      'في مواسم ندرة الأعشاب الشتوية، ينتقل الحسون إلى مخاريط الحور/النغت والبتولا وأشجار السرو والصنوبر وبذور التين اليابسة.',
  },
  {
    categoryAr: 'الحشرات واللافقاريات الصغيرة',
    scientificPlants: 'Aphididae (المنّ)، يرقات حرشفيات الأجنحة، الخنافس الدقيقة',
    seasonAr: 'موسم التفريخ (أبريل – يوليو)',
    descriptionAr:
      'رغم كون البالغين آكلين للبذور أساساً، تعتمد الأبوان على البروتين الحيواني من حشرات المنّ واليرقات لتغذية الفراخ في أيامها الأولى.',
  },
];

export const GOLDFINCH_BREEDING_STAGES: GoldfinchBreedingStage[] = [
  {
    stepNumber: '01',
    phaseAr: 'تشكل الأزواج والغناء الإقليمي',
    timingAr: 'نهاية مارس – أبريل',
    durationOrCount: 'تجمعات مفككة',
    detailsAr:
      'تتفرق الأسراب الشتوية إلى أزواج مترابطة، ويصعد الذكر إلى رؤوس أشجار الزيتون واللوز والصنوبر مطلقاً تغريدات إعلان السيطرة والمغازلة مع تأرجح الجناحين (الرقصة المتمايلة).',
  },
  {
    stepNumber: '02',
    phaseAr: 'بناء العش الكأسي المحكم',
    timingAr: 'أبريل – مايو',
    durationOrCount: '4 – 8 أيام بناء',
    detailsAr:
      'تبني الأنثى بمرافقة الذكر عشاً صغيراً عميقاً يشبه الكأس عند نهاية غصن ورقي على ارتفاع 2 إلى 10 أمتار، باستخدام الجذور الدقيقة والطحالب والأشنات المربوطة بخيوط العنكبوت والمبطنة بزغب الشوك والصوف.',
  },
  {
    stepNumber: '03',
    phaseAr: 'وضع البيض والحضانة',
    timingAr: 'أبريل – يوليو',
    durationOrCount: '4 – 6 بيضات · 11–14 يوماً',
    detailsAr:
      'تضع الأنثى بيضة واحدة يومياً بلون أبيض مائل للزرقة ومنقط ببقع بنية محمرة أو أرجوانية عند الطرف العريض، وتحتضنها وحدها بينما يغذيها الذكر على العش.',
  },
  {
    stepNumber: '04',
    phaseAr: 'رعاية الفراخ في العش',
    timingAr: 'مايو – أغسطس',
    durationOrCount: '13 – 18 يوماً داخل العش',
    detailsAr:
      'يتناوب الأبوان على إطعام الفراخ عبر ترجيع خليط من البذور الطرية والحشرات الدقيقة من الحوصلة كل 20–40 دقيقة، وتُنقل المخلفات بعيداً للحفاظ على نظافة العش.',
  },
  {
    stepNumber: '05',
    phaseAr: 'الطيران وتعدد الحضنات',
    timingAr: 'يونيو – سبتمبر',
    durationOrCount: '2 – 3 حضنات سنوياً',
    detailsAr:
      'بعد مغادرة العش، يواصل الأبوان إطعام اليافعين نحو أسبوع إلى أسبوعين إضافيين، وكثيراً ما تبدأ الأنثى عشاً ثانياً بينما يكمل الذكر رعاية فراخ الحضنة الأولى.',
  },
];

export const GOLDFINCH_ALGERIAN_HABITATS = [
  {
    regionAr: 'الشريط الساحلي والتل الجزائري',
    wilayasSample: 'جيجل، بجاية، عنابة، تيزي وزو، سكيكدة، وهران، تيبازة',
    notesAr:
      'بساتين الزيتون والحمضيات، أسيجة التين الشوكي، وحواف الأودية الغنية بنباتات الشوك والخردل البري.',
  },
  {
    regionAr: 'سفوح الأطلس التلي والغابات المفتوحة',
    wilayasSample: 'جرجرة، البليدة، المدية، تلمسان، الأوراس، خنشلة',
    notesAr:
      'فسحات البلوط الفليني والأرز والصنوبر الحلبي حتى ارتفاع 1,800–2,000 متر خلال الربيع والصيف.',
  },
  {
    regionAr: 'السهول والهضاب العليا والواحات الشمالية',
    wilayasSample: 'سطيف، باتنة، قسنطينة، تيارت، الجلفة، بسكرة',
    notesAr:
      'المزارع البورية والحدائق وبساتين النخيل والمشمش حيث تتوفر البذور الحقلية ومصادر المياه الدائمة.',
  },
];

export const GOLDFINCH_VOCAL_STRUCTURE = [
  {
    partAr: 'نداء الطيران والتواصل (التسويت)',
    latinPattern: 'tsiwitt / switt-witt',
    freqRange: '3.2 – 7.4 kHz',
    roleAr:
      'نداء معدني رشيق يتألف من مقطع ثنائي أو ثلاثي يطلقه الطائر أثناء الطيران المتموج لتجميع السرب والحفاظ على المسافة الصوتية.',
  },
  {
    partAr: 'الاستهلال والطلعة التصاعدية',
    latinPattern: 'Ataba & Talaa',
    freqRange: '2.6 – 6.8 kHz',
    roleAr:
      'مقاطع افتتاحية ممهدة يرفع فيها الذكر الطبقة تدريجياً قبل الدخول في قلب العبارة التغريدية.',
  },
  {
    partAr: 'قلب التغريد (البليبة والترتيل والرش)',
    latinPattern: 'Liquid warbles & cascades',
    freqRange: '2.2 – 8.8 kHz',
    roleAr:
      'سلاسل متلاحقة من النوطات المزدوجة والثلاثية المتصلة بإيقاع سريع مرن تتخلله ترجيعات سائلة ولمسات جرسية عالية.',
  },
  {
    partAr: 'التحذير والقفلة الختامية',
    latinPattern: 'Alarm buzz & Qafla',
    freqRange: '2.4 – 8.2 kHz',
    roleAr:
      'إما أزيز مبحوح قصير عند التنافس على العلف أو الاقتراب من العش، أو قفلة نغمية متقنة تختتم الجملة الموسيقية.',
  },
];

export const GOLDFINCH_REFERENCES: GoldfinchEncyclopediaReference[] = [
  {
    title: 'IOC World Bird List — Finches, Euphonias, Longspurs',
    publisher: 'International Ornithologists’ Union',
    url: 'https://www.worldbirdnames.org/bow/finches/',
    scopeAr: 'التصنيف العالمي المعتمد، السلالات الـ12، والأسماء العلمية.',
  },
  {
    title: 'IUCN Red List — Carduelis carduelis',
    publisher: 'BirdLife International / IUCN',
    url: 'https://www.iucnredlist.org/',
    scopeAr: 'التقييم العالمي للحفظ وانتشار النوع وتهديداته الإقليمية.',
  },
  {
    title: 'Wikipedia — European goldfinch (Carduelis carduelis)',
    publisher: 'Wikimedia Foundation',
    url: 'https://en.wikipedia.org/wiki/European_goldfinch',
    scopeAr: 'المرجع المرتبط في سجل التطبيق الأساسي للأنواع الأوروبية والمتوسطية.',
  },
  {
    title: 'Avibase Algeria Bird Checklist (IOC)',
    publisher: 'Avibase / Birds Canada',
    url: 'https://avibase.bsc-eoc.org/checklist.jsp?list=ioc&region=dz',
    scopeAr: 'توثيق تسجيل الحسون الأوروبي ضمن قائمة طيور الجزائر.',
  },
  {
    title: 'Xeno-canto — Carduelis carduelis Acoustic Archive',
    publisher: 'Xeno-canto Foundation',
    url: 'https://xeno-canto.org/explore?query=Carduelis%20carduelis',
    scopeAr: 'أرشيف التسجيلات البرية للنداءات واللهجات الجغرافية عبر النطاق الطبيعي.',
  },
];
