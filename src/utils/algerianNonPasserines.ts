// Data strictly sourced from /public/assets/aistudio/non-passerines_e3b84ba7.json
// Kept completely independent from the 191-species Passeriformes catalog.

export interface NonPasserineTaxonLabel {
  ar: string;
  scientific: string;
}

export interface NonPasserineBird {
  record_id: string;
  series_no: number;
  order: NonPasserineTaxonLabel;
  family: NonPasserineTaxonLabel;
  genus: string;
  species: string;
  scientific_name: string;
  name_ar: string;
  name_fr: string;
  name_en: string;
  algeria_status: string;
  global_iucn: string;
  description_ar: string;
  habitat_diet_breeding_ar: string;
  algeria_source_note_ar: string;
  evidence_level: string;
  post_url: string;
  photo_url: string;
  photo_file: string;
  information_sources: string[];
}

export interface NonPasserineDatasetMeta {
  title_ar: string;
  scope_note_ar: string;
  source_account: {
    name: string;
    url: string;
    photo_credit: string;
    reuse_note_ar: string;
  };
  sort_order: string;
  counts: {
    species: number;
    orders: number;
    families: number;
  };
}

export const NON_PASSERINES_META: NonPasserineDatasetMeta = {
  title_ar: 'طيور أخرى موثقة من صفحة صدى المغنين',
  scope_note_ar:
    'هذا ملحق مستقل خارج رتبة العصفوريات (Passeriformes)، مرتب حسب الرتبة ثم الفصيلة ثم النوع. لا تخلط هذه السجلات بقائمة الطيور المغردة الأساسية.',
  source_account: {
    name: "Khaled ayyach : l’Algérie à vol d'oiseau",
    url: 'https://www.facebook.com/oiseauxdalgerie?locale=fr_FR',
    photo_credit: "Khaled ayyach : l’Algérie à vol d'oiseau",
    reuse_note_ar:
      'التقطت الصور من المنشورات العامة عبر خيار التنزيل في فيسبوك، بناءً على إذن المستخدم لإدراجها في نسخة التطبيق غير المنشورة. لم يظهر ترخيص إعادة نشر عام في المنشورات؛ أُبقي الإسناد ورابط الصورة الأصلية مع كل سجل.',
  },
  sort_order: 'order > family > scientific_name',
  counts: {
    species: 7,
    orders: 5,
    families: 6,
  },
};

export const ALGERIAN_NON_PASSERINES: NonPasserineBird[] = [
  {
    record_id: 'DZ-OTH-001',
    series_no: 253,
    order: { ar: 'الببغائيات', scientific: 'Psittaciformes' },
    family: { ar: 'ببغاوات العالم القديم', scientific: 'Psittaculidae' },
    genus: 'Psittacula',
    species: 'krameri',
    scientific_name: 'Psittacula krameri',
    name_ar: 'الدُّرّة المطوّقة',
    name_fr: 'Perruche à collier',
    name_en: 'Rose-ringed Parakeet',
    algeria_status:
      'نوع دخيل مُدخل؛ يذكر منشور الصفحة تأقلمه وتكاثره وانتشاره في شمال الجزائر.',
    global_iucn: 'LC — غير مهدد عالمياً',
    description_ar:
      'ببغاء أخضر متوسط الحجم ذو ذيل طويل مدبب ومنقار أحمر. يكتسب الذكر البالغ طوقاً داكناً ووردياً حول الرقبة، بينما يكون الطوق غائباً أو أقل وضوحاً لدى الأنثى واليافع.',
    habitat_diet_breeding_ar:
      'يستعمل الغابات المفتوحة والحدائق والمزارع والبيئات الحضرية. يتناول البذور والثمار والبراعم، ويعشش غالباً في تجاويف الأشجار أو مواضع التجويف المناسبة.',
    algeria_source_note_ar:
      'يربط منشور السلسلة النوعين Psittacula krameri وPoicephalus senegalus بالدخول إلى الجزائر والتأقلم والازدياد والانتشار؛ ويذكر وجوداً شمالياً ومنطقة جنوبية يلتقي فيها النوعان، من دون رسم حدود دقيقة لكل نوع.',
    evidence_level: 'معلومة منشور الصفحة؛ حالة الإدخال بحاجة إلى رصد ميداني مستقل',
    post_url:
      'https://www.facebook.com/oiseauxdalgerie/posts/pfbid02FipAUCZvfMYSWAU2huwBJ8T52J3jxjm9GBzGu8KBoUsgorduBvBjFMjruRAHL2tSl',
    photo_url:
      'https://www.facebook.com/photo/?fbid=1781888213936403&set=pb.100063457244857.-2207520000',
    photo_file: 'images/psittacula-krameri.jpg',
    information_sources: [
      'https://science.mnhn.fr/taxon/species/psittacula/krameri?lang=en_US',
      'https://www.nparks.gov.sg/florafaunaweb/fauna/6/1/613',
    ],
  },
  {
    record_id: 'DZ-OTH-002',
    series_no: 252,
    order: { ar: 'الببغائيات', scientific: 'Psittaciformes' },
    family: { ar: 'الببغاوات الحقيقية', scientific: 'Psittacidae' },
    genus: 'Poicephalus',
    species: 'senegalus',
    scientific_name: 'Poicephalus senegalus',
    name_ar: 'الببغاء السنغالي (اليويو)',
    name_fr: 'Perroquet youyou',
    name_en: 'Senegal Parrot',
    algeria_status:
      'نوع دخيل مُدخل بحسب منشور الصفحة؛ تُذكر زيادة أعداده وتكاثر أجيال منه بعد تأقلمه.',
    global_iucn: 'LC — غير مهدد عالمياً',
    description_ar:
      'ببغاء أفريقي صغير إلى متوسط الحجم، يتميز برأس رمادي وأجزاء خضراء وبطن أصفر إلى برتقالي؛ يظهر عادة منفرداً أو في أزواج ومجموعات صغيرة.',
    habitat_diet_breeding_ar:
      'موطنه الطبيعي أحزمة السافانا والأحراج المفتوحة وغابات الأراضي المنخفضة والمزارع ذات الأشجار. يتغذى أساساً على الثمار والبذور والحبوب، ويعشش في تجاويف الأشجار.',
    algeria_source_note_ar:
      'ينسب منشور السلسلة النوع إلى الطيور الدخيلة المتأقلمة في الجزائر، ويذكر توسعاً وتكاثراً؛ لا يقدم المنشور وحده قياساً عددياً أو خريطة انتشار.',
    evidence_level: 'معلومة منشور الصفحة؛ حالة الإدخال بحاجة إلى رصد ميداني مستقل',
    post_url:
      'https://www.facebook.com/oiseauxdalgerie/posts/pfbid02FipAUCZvfMYSWAU2huwBJ8T52J3jxjm9GBzGu8KBoUsgorduBvBjFMjruRAHL2tSl',
    photo_url:
      'https://www.facebook.com/photo/?fbid=1781888360603055&set=pb.100063457244857.-2207520000',
    photo_file: 'images/poicephalus-senegalus.jpg',
    information_sources: [
      'https://datazone.birdlife.org/species/factsheet/senegal-parrot-poicephalus-senegalus',
      'https://parrots.org/encyclopedia/senegal-parrot/',
    ],
  },
  {
    record_id: 'DZ-OTH-003',
    series_no: 251,
    order: { ar: 'الدجاجيات', scientific: 'Galliformes' },
    family: { ar: 'التدرّجيات', scientific: 'Phasianidae' },
    genus: 'Alectoris',
    species: 'barbara',
    scientific_name: 'Alectoris barbara',
    name_ar: 'الحجل البربري (الحجل المغاربي)',
    name_fr: 'Perdrix gambra',
    name_en: 'Barbary Partridge',
    algeria_status: 'مقيم ومعشّش في الجزائر بحسب وصف منشور الصفحة.',
    global_iucn: 'LC — غير مهدد عالمياً',
    description_ar:
      'حجل أرضي متوسط الحجم، له وجه وحلق رماديان مع طوق أسود وبقعة حمراء حول العين، وجوانب مخططة بخطوط سوداء وبيضاء وكستنائية؛ المنقار والساقان محمران.',
    habitat_diet_breeding_ar:
      'يستعمل السفوح الصخرية الجافة والأحراج والغطاء الشجيري والأراضي الزراعية قليلة الكثافة. يتغذى على البذور والأوراق والثمار مع حشرات، ويبني عشه على الأرض؛ موسم التكاثر في الربيع.',
    algeria_source_note_ar: 'المنشور يصرح بأنه طائر مقيم ومعشش في الجزائر.',
    evidence_level: 'معلومة منشور الصفحة',
    post_url:
      'https://www.facebook.com/oiseauxdalgerie/posts/pfbid02jfP8UMSWtvHezkqnFr3t7kJEExNdymydErc11o9QuPfshxugSFyeQjG9DvXUA7JRl',
    photo_url:
      'https://www.facebook.com/photo/?fbid=1780595830732308&set=pb.100063457244857.-2207520000',
    photo_file: 'images/alectoris-barbara.jpg',
    information_sources: [
      'https://datazone.birdlife.org/species/factsheet/barbary-partridge-alectoris-barbara',
      'https://birds-europe.linnaeus.naturalis.nl/linnaeus_ng/app/views/species/taxon.php?id=130533',
    ],
  },
  {
    record_id: 'DZ-OTH-004',
    series_no: 250,
    order: { ar: 'البجعيات', scientific: 'Pelecaniformes' },
    family: { ar: 'البجعيات', scientific: 'Pelecanidae' },
    genus: 'Pelecanus',
    species: 'rufescens',
    scientific_name: 'Pelecanus rufescens',
    name_ar: 'البجع الوردي',
    name_fr: 'Pélican à dos rosé',
    name_en: 'Pink-backed Pelican',
    algeria_status:
      'زائر عرضي بحسب منشور الصفحة؛ يذكر المنشور توثيقه في ميلة خلال سنتين متتاليتين أو أكثر.',
    global_iucn: 'LC — غير مهدد عالمياً',
    description_ar:
      'بجع أفريقي أصغر من البجع الأبيض الكبير، ذو ريش رمادي أبيض مع مسحة وردية على الظهر، ومنقار طويل ينتهي بكيس جلدي واسع يساعده على صيد الأسماك.',
    habitat_diet_breeding_ar:
      'يرتبط بالبحيرات الضحلة والمستنقعات والأنهار والبحيرات الساحلية؛ يتغذى أساساً على الأسماك وقد يلتقط فرائس مائية أخرى.',
    algeria_source_note_ar:
      'السجل المحلي في المنشور هو رصد عرضي في ولاية ميلة؛ لا يحول ذلك إلى حالة إقامة أو تعشيش.',
    evidence_level:
      'معلومة منشور الصفحة؛ تفاصيل التوثيق الميداني منسوبة إلى صاحب الصورة/الملاحظة',
    post_url:
      'https://www.facebook.com/oiseauxdalgerie/posts/pfbid0332dMWo116CQW2KNZaRyydZRjuviCqNYmm5SZoMxtQC8ujdBr34aAnetAYXWtdVzxl',
    photo_url:
      'https://www.facebook.com/photo/?fbid=1779368327521725&set=pb.100063457244857.-2207520000',
    photo_file: 'images/pelecanus-rufescens.jpg',
    information_sources: [
      'https://www.unep-aewa.org/species/pelecanus-rufescens',
      'https://www.birdlife.org.za/red-data-book/red-list/pink-backed-pelican/',
    ],
  },
  {
    record_id: 'DZ-OTH-005',
    series_no: 249,
    order: { ar: 'الحباريات', scientific: 'Otidiformes' },
    family: { ar: 'الحباريات', scientific: 'Otididae' },
    genus: 'Chlamydotis',
    species: 'undulata',
    scientific_name: 'Chlamydotis undulata',
    name_ar: 'الحبارى الإفريقية',
    name_fr: 'Outarde houbara',
    name_en: 'African Houbara',
    algeria_status:
      'نوع أصلي مقيم في الجزائر وفق سجل BirdLife؛ منشور الصفحة يوثق تصويره في منطقة شبه صحراوية ولا يحدد حالة التعشيش للموقع.',
    global_iucn: 'VU — معرّض للخطر؛ تقييم BirdLife/IUCN لعام 2023',
    description_ar:
      'حبارى كبيرة ذات تمويه رملي وبني يساعدها على الاندماج في الأرض الجافة. يعرض الذكر ريش الرقبة في استعراض تزاوجي مميز.',
    habitat_diet_breeding_ar:
      'تعيش في الصحارى وشبه الصحارى الرملية والحصوية قليلة الشجيرات. غذاؤها انتهازي ويشمل النباتات الخضراء واللافقاريات والفقاريات الصغيرة؛ وتضع البيض على الأرض.',
    algeria_source_note_ar:
      'المنشور يذكر رحلة تصوير في مناطق شبه صحراوية؛ حالة الوجود الأصلي المقيم والتصنيف العالمي مأخوذان من BirdLife، لا من الصورة وحدها.',
    evidence_level: 'الصورة من منشور الصفحة؛ التوزيع والحالة من BirdLife',
    post_url:
      'https://www.facebook.com/oiseauxdalgerie/posts/pfbid0KpnR53311VFWNyqDDwd9aJxivLJmBYVCMyP3oaAhuhGb6w9TtM4QTy7xpFQSht8rl',
    photo_url:
      'https://www.facebook.com/photo/?fbid=1778091780982713&set=pb.100063457244857.-2207520000',
    photo_file: 'images/chlamydotis-undulata.jpg',
    information_sources: [
      'https://datazone.birdlife.org/species/factsheet/african-houbara-chlamydotis-undulata',
    ],
  },
  {
    record_id: 'DZ-OTH-006',
    series_no: 248,
    order: { ar: 'الحباريات', scientific: 'Otidiformes' },
    family: { ar: 'الحباريات', scientific: 'Otididae' },
    genus: 'Tetrax',
    species: 'tetrax',
    scientific_name: 'Tetrax tetrax',
    name_ar: 'الحبارى الصغيرة (الحبرور)',
    name_fr: 'Outarde canepetière',
    name_en: 'Little Bustard',
    algeria_status:
      'يذكر منشور الصفحة أن آخر توثيق سابق كان سنة 1990، ثم أعيد توثيق النوع في الجزائر سنة 2023 على يد إبراهيم الشيخ.',
    global_iucn: 'NT — قريب من التهديد؛ الاتجاه العالمي متناقص',
    description_ar:
      'حبارى أصغر حجماً من الحبارى الإفريقية، تعيش غالباً على الأرض في السهوب والمراعي المفتوحة والأراضي الزراعية قليلة الكثافة؛ يبرز الذكر في موسم التكاثر برقبة سوداء وبيضاء.',
    habitat_diet_breeding_ar:
      'تفضل المراعي الجافة والحقول الواسعة والبور الذي يوفر غطاءً. يتكون الغذاء من أجزاء نباتية وبذور ولافقاريات، ويكون العش على الأرض.',
    algeria_source_note_ar:
      'بحسب نص المنشور: اختفت من التوثيق الجزائري أكثر من ثلاثين سنة بعد سجل 1990، ثم وثقت من جديد سنة 2023. هذا تاريخ توثيق مذكور في الصفحة، وليس حكماً بانقراض مؤكد.',
    evidence_level: 'معلومة منشور الصفحة، مع حالة الحفظ العالمية من BirdLife',
    post_url:
      'https://www.facebook.com/oiseauxdalgerie/posts/pfbid02QMyij1Qb7H8xm19owekNh327f97gCc758cATErVxAVtauvYwmVb4fxFd3uUm3hD8l',
    photo_url:
      'https://www.facebook.com/photo/?fbid=1776840891107802&set=pb.100063457244857.-2207520000',
    photo_file: 'images/tetrax-tetrax.jpg',
    information_sources: [
      'https://datazone.birdlife.org/species/factsheet/little-bustard-tetrax-tetrax',
      'https://www.bto.org/learn/about-birds/birdfacts/little-bustard',
    ],
  },
  {
    record_id: 'DZ-OTH-007',
    series_no: 247,
    order: { ar: 'الإوزيات', scientific: 'Anseriformes' },
    family: { ar: 'البطّيات', scientific: 'Anatidae' },
    genus: 'Anser',
    species: 'anser',
    scientific_name: 'Anser anser',
    name_ar: 'الإوز الرمادي (الأوزة الرمادية)',
    name_fr: 'Oie cendrée',
    name_en: 'Greylag Goose',
    algeria_status:
      'المنشور يسجل النوع من دون تحديد حالة الإقامة. يذكر تعليق على المنشور مشاهدته شتاءً في بحيرات عنابة والطارف، ضمن أسراب من 10–40 طائراً من أوائل ديسمبر إلى منتصف يناير؛ هذه ملاحظة تعليق فردي تحتاج إلى توثيق مستقل.',
    global_iucn: 'LC — غير مهدد عالمياً',
    description_ar:
      'إوزة كبيرة رمادية بنية ذات رأس وعنق فاتحين ومنقار برتقالي وأرجل وردية؛ تطير عادة ضمن أسراب متناسقة.',
    habitat_diet_breeding_ar:
      'تستخدم البحيرات والمستنقعات والأراضي الرطبة والمروج المفتوحة. تتغذى غالباً على الأعشاب والنباتات المائية والحبوب، وتضع أعشاشها قرب المياه أو بين النباتات الكثيفة.',
    algeria_source_note_ar:
      'المنشور يحدد الاسم؛ تفاصيل الموسم والعدد والموقع مأخوذة من تعليق متابع، ولذلك لا تعرض كبيانات رصد مؤكدة.',
    evidence_level: 'اسم النوع من المنشور؛ المعلومة الموسمية من تعليق فردي',
    post_url:
      'https://www.facebook.com/oiseauxdalgerie/posts/pfbid09gMpX4XJxGFKBAk33B2vBmyL4wBjAY5R5qKnLnHhNbCLcnFgrpQeHXXHVPz4bheBl',
    photo_url:
      'https://www.facebook.com/photo/?fbid=1775626164562608&set=pb.100063457244857.-2207520000',
    photo_file: 'images/anser-anser.jpg',
    information_sources: [
      'https://www.unep-aewa.org/species/anser-anser',
      'https://datazone.birdlife.org/species/factsheet/greylag-goose-anser-anser',
    ],
  },
];

export interface NonPasserineFamilyGroup {
  family: NonPasserineTaxonLabel;
  birds: NonPasserineBird[];
}

export interface NonPasserineOrderGroup {
  order: NonPasserineTaxonLabel;
  families: NonPasserineFamilyGroup[];
}

/**
 * Hierarchical grouping: Order (record order) -> Family (record order) -> Species (sorted by scientific_name inside family).
 */
export function groupNonPasserinesHierarchically(
  items: NonPasserineBird[]
): NonPasserineOrderGroup[] {
  const orderMap = new Map<
    string,
    {
      order: NonPasserineTaxonLabel;
      familyMap: Map<string, NonPasserineFamilyGroup>;
    }
  >();

  for (const item of items) {
    const orderKey = item.order.scientific;
    let orderGroup = orderMap.get(orderKey);
    if (!orderGroup) {
      orderGroup = {
        order: item.order,
        familyMap: new Map<string, NonPasserineFamilyGroup>(),
      };
      orderMap.set(orderKey, orderGroup);
    }

    const familyKey = item.family.scientific;
    let familyGroup = orderGroup.familyMap.get(familyKey);
    if (!familyGroup) {
      familyGroup = {
        family: item.family,
        birds: [],
      };
      orderGroup.familyMap.set(familyKey, familyGroup);
    }

    familyGroup.birds.push(item);
  }

  return Array.from(orderMap.values()).map((og) => ({
    order: og.order,
    families: Array.from(og.familyMap.values()).map((fg) => ({
      family: fg.family,
      birds: [...fg.birds].sort((a, b) =>
        a.scientific_name.localeCompare(b.scientific_name, 'en')
      ),
    })),
  }));
}

export const GROUPED_NON_PASSERINES: NonPasserineOrderGroup[] =
  groupNonPasserinesHierarchically(ALGERIAN_NON_PASSERINES);
