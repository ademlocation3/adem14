import type {
  AlgerianRegistryEntry,
  LibrarySectionId,
  OriginType,
  Recording,
  SpeciesMediaItem,
  SynthPattern,
  VocalizationType,
  YouTubeImportItemSummary,
  YouTubeImportStatusSnapshot,
} from '../src/types';
import { ALGERIA_69_WILAYAS_GEO, WILAYA_GEO_BY_NAME } from '../src/utils/algeriaGeoData';

const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36';

const API_DELAY_MS = 320;
const OEMBED_DELAY_MS = 180;

export interface YouTubeImportRequest {
  channelUrlOrHandle?: string;
  customQuery?: string;
  maxVideos?: number;
  includeGeneralGoldfinchVideos?: boolean;
  addToArchiveAndRegistry?: boolean;
}

export interface YouTubeImporterDependencies {
  getStoreSnapshot: () => {
    speciesMedia: SpeciesMediaItem[];
    recordings: Recording[];
    registry: AlgerianRegistryEntry[];
  };
  commitImportedBatch: (batch: {
    speciesMedia: SpeciesMediaItem[];
    recordings: Recording[];
    registry: AlgerianRegistryEntry[];
  }) => void;
}

interface DiscoveredYouTubeCandidate {
  videoId: string;
  title: string;
  channelName: string;
  channelId: string;
  channelUrl: string;
  durationText: string;
  publishedAt?: string;
}

interface VerifiedYouTubeCandidate extends DiscoveredYouTubeCandidate {
  watchUrl: string;
  embedUrl: string;
  thumbnailUrl: string;
}

interface WilayaMatchResult {
  wilaya: string;
  wilayaCode: string;
  locality: string;
  matchedTerm: string;
}

interface RegionAliasRule {
  wilaya: string;
  locality?: string;
  terms: string[];
}

// Local Algerian regions, dialects, mountains & cities mapped to official Wilayas
const REGION_ALIAS_RULES: RegionAliasRule[] = [
  {
    wilaya: 'تيزي وزو',
    locality: 'جرجرة — القبائل الكبرى',
    terms: [
      'تيزي وزو',
      'تيزي',
      'جرجرة',
      'ايعكورن',
      'إيعكورن',
      'القبائل',
      'عزازقة',
      'تيقزيرت',
      'أزفون',
      'tizi ouzou',
      'tizi-ouzou',
      'djurdjura',
      'yakouren',
      'kabylie',
      'azazga',
      'tigzirt',
    ],
  },
  {
    wilaya: 'الجزائر العاصمة',
    locality: 'العاصمة والساحل العاصمي',
    terms: [
      'الجزائر العاصمة',
      'بوزريعة',
      'باب الواد',
      'رويبة',
      'الحراش',
      'القصبة',
      'برج الكيفان',
      'باباص',
      'القادوس',
      'باينام',
      'عين البنيان',
      'زرالدة',
      'الشراقة',
      'بن عكنون',
      'دالي ابراهيم',
      'برج البحري',
      'العاصمة',
      'alger',
      'algiers',
      'bouzareah',
      'bouzaréah',
      'bab el oued',
      'rouiba',
      'el harrach',
      'fort de l eau',
      "fort de l'eau",
      'bainem',
      'zeralda',
      'cheraga',
      'chéraga',
    ],
  },
  {
    wilaya: 'البليدة',
    locality: 'الأطلس البليدي — الشريعة',
    terms: [
      'البليدة',
      'بليدة',
      'الشريعة',
      'بوفاريك',
      'العفرون',
      'الشفة',
      'blida',
      'chrea',
      'chréa',
      'boufarik',
    ],
  },
  {
    wilaya: 'عنابة',
    locality: 'عنابة — سرايدي وجبل إيدوغ',
    terms: [
      'عنابة',
      'وادي العنب',
      'واد العنب',
      'سرايدي',
      'إيدوغ',
      'ايدوغ',
      'الحجار',
      'annaba',
      'oued el aneb',
      'seraidi',
      'seraïdi',
      'edough',
      'bone',
    ],
  },
  {
    wilaya: 'قسنطينة',
    locality: 'قسنطينة — التل الشرقي',
    terms: [
      'قسنطينة',
      'القسنطيني',
      'قسنطيني',
      'الخروب',
      'حامة بوزيان',
      'constantine',
      'constantinois',
    ],
  },
  {
    wilaya: 'سكيكدة',
    locality: 'سكيكدة — القل والغابات الساحلية',
    terms: [
      'سكيكدة',
      'القل',
      'عزابة',
      'تمالوس',
      'الحروش',
      'skikda',
      'collo',
      'azzaba',
    ],
  },
  {
    wilaya: 'الشلف',
    locality: 'الشلف — الظهرة والوادي',
    terms: [
      'الشلف',
      'شلف',
      'سكتور شلف',
      'تنس',
      'بوقادير',
      'وادي الفضة',
      'chlef',
      'tenes',
      'ténès',
    ],
  },
  {
    wilaya: 'تلمسان',
    locality: 'تلمسان — حفير ومغنية',
    terms: [
      'تلمسان',
      'حفير',
      'مغنية',
      'ندرومة',
      'سبدو',
      'الغزوات',
      'tlemcen',
      'hafir',
      'maghnia',
      'ghazaouet',
    ],
  },
  {
    wilaya: 'وهران',
    locality: 'وهران — المرجاجو والساحل الغربي',
    terms: [
      'وهران',
      'الوهراني',
      'المرجاجو',
      'أرزيو',
      'عين الترك',
      'oran',
      'oranais',
      'arzew',
      'murdjadjo',
    ],
  },
  {
    wilaya: 'جيجل',
    locality: 'جيجل — تازة والعوانة',
    terms: ['جيجل', 'تازة', 'العوانة', 'الميلية', 'الطاهير', 'jijel', 'el milia'],
  },
  {
    wilaya: 'بجاية',
    locality: 'بجاية — قوراية ووادي الصومام',
    terms: [
      'بجاية',
      'قوراية',
      'أقبو',
      'الصومام',
      'أدكار',
      'خراطة',
      'bejaia',
      'béjaïa',
      'bougie',
      'akbou',
      'gouraya',
    ],
  },
  {
    wilaya: 'سطيف',
    locality: 'سطيف — البابور والهضاب العليا',
    terms: ['سطيف', 'العلمة', 'البابور', 'عين ولمان', 'setif', 'sétif', 'babor', 'el eulma'],
  },
  {
    wilaya: 'باتنة',
    locality: 'باتنة — جبال الأوراس',
    terms: ['باتنة', 'الأوراس', 'اوراس', 'أريس', 'الشلعلع', 'batna', 'aures', 'aurès'],
  },
  {
    wilaya: 'قالمة',
    locality: 'قالمة — حوض سيبوس',
    terms: ['قالمة', 'كالمة', 'ڨالمة', 'ماونة', 'guelma', 'maouna'],
  },
  {
    wilaya: 'سوق أهراس',
    locality: 'سوق أهراس — غابات مجردة',
    terms: ['سوق أهراس', 'سوق اهراس', 'souk ahras', 'souk-ahras'],
  },
  {
    wilaya: 'الطارف',
    locality: 'الطارف — القالة والبحيرات',
    terms: ['الطارف', 'طارف', 'القالة', 'بوثلجة', 'el tarf', 'el kala', 'el-kala'],
  },
  {
    wilaya: 'تيبازة',
    locality: 'تيبازة — جبل شنوة',
    terms: ['تيبازة', 'شنوة', 'شرشال', 'القليعة', 'حجوط', 'tipaza', 'chenoua', 'cherchell'],
  },
  {
    wilaya: 'بومرداس',
    locality: 'بومرداس — دلس والثنية',
    terms: ['بومرداس', 'دلس', 'ثنية', 'الثنية', 'يسر', 'boumerdes', 'boumerdès', 'dellys'],
  },
  {
    wilaya: 'المدية',
    locality: 'المدية — مرتفعات التيطري',
    terms: ['المدية', 'مدية', 'التيطري', 'تيطري', 'البرواقية', 'medea', 'médéa'],
  },
  {
    wilaya: 'البويرة',
    locality: 'البويرة — تيكجدة',
    terms: ['البويرة', 'بويرة', 'تيكجدة', 'الأخضرية', 'bouira', 'tikjda', 'lakhdaria'],
  },
  {
    wilaya: 'مستغانم',
    locality: 'مستغانم — هضبة الظهرة',
    terms: ['مستغانم', 'mostaganem'],
  },
  {
    wilaya: 'بسكرة',
    locality: 'بسكرة — الزيبان',
    terms: ['بسكرة', 'الزيبان', 'طولقة', 'biskra'],
  },
  {
    wilaya: 'الجلفة',
    locality: 'الجلفة — سنلباء والسهوب',
    terms: ['الجلفة', 'جلفة', 'عين الإبل', 'djelfa'],
  },
  {
    wilaya: 'تيارت',
    locality: 'تيارت — سرسو',
    terms: ['تيارت', 'فرندة', 'tiaret'],
  },
  {
    wilaya: 'ميلة',
    locality: 'ميلة — فرجيوة وبني هارون',
    terms: ['ميلة', 'فرجيوة', 'شلغوم العيد', 'mila'],
  },
  {
    wilaya: 'معسكر',
    locality: 'معسكر — غريس وبني شقران',
    terms: ['معسكر', 'سيق', 'المحمدية', 'mascara'],
  },
  {
    wilaya: 'سيدي بلعباس',
    locality: 'سيدي بلعباس',
    terms: ['سيدي بلعباس', 'بلعباس', 'sidi bel abbes', 'sidi bel abbès'],
  },
  {
    wilaya: 'عين الدفلى',
    locality: 'عين الدفلى — زكار ومليانة',
    terms: ['عين الدفلى', 'مليانة', 'خميس مليانة', 'ain defla', 'aïn defla', 'miliana'],
  },
  {
    wilaya: 'عين تموشنت',
    locality: 'عين تموشنت — بني صاف',
    terms: ['عين تموشنت', 'تموشنت', 'بني صاف', 'ain temouchent', 'aïn témouchent'],
  },
  {
    wilaya: 'غليزان',
    locality: 'غليزان — سهل مينا',
    terms: ['غليزان', 'وادي رهيو', 'relizane'],
  },
  {
    wilaya: 'برج بوعريريج',
    locality: 'برج بوعريريج — البيبان',
    terms: ['برج بوعريريج', 'بوعريريج', 'bordj bou arreridj', 'bordj bou arréridj'],
  },
  {
    wilaya: 'المسيلة',
    locality: 'المسيلة — الحضنة',
    terms: ['المسيلة', 'مسيلة', 'بوسعادة', 'msila', "m'sila", 'boussaada'],
  },
  {
    wilaya: 'خنشلة',
    locality: 'خنشلة — شيلية',
    terms: ['خنشلة', 'شيلية', 'khenchela'],
  },
  {
    wilaya: 'تبسة',
    locality: 'تبسة',
    terms: ['تبسة', 'الونزة', 'الونزي', 'tebessa', 'tébessa', 'ouenza'],
  },
  {
    wilaya: 'أم البواقي',
    locality: 'أم البواقي',
    terms: ['أم البواقي', 'ام البواقي', 'عين البيضاء', 'عين مليلة', 'oum el bouaghi'],
  },
  {
    wilaya: 'تيسمسيلت',
    locality: 'تيسمسيلت — أرز الونشريس',
    terms: ['تيسمسيلت', 'الونشريس', 'tissemsilt', 'ouarsenis'],
  },
  {
    wilaya: 'سعيدة',
    locality: 'سعيدة',
    terms: ['سعيدة', 'saida', 'saïda'],
  },
  {
    wilaya: 'الأغواط',
    locality: 'الأغواط',
    terms: ['الأغواط', 'الاغواط', 'laghouat'],
  },
  {
    wilaya: 'غرداية',
    locality: 'غرداية — وادي ميزاب',
    terms: ['غرداية', 'ghardaia', 'ghardaïa'],
  },
  {
    wilaya: 'ورقلة',
    locality: 'ورقلة',
    terms: ['ورقلة', 'ouargla'],
  },
  {
    wilaya: 'الوادي',
    locality: 'الوادي — سوف',
    terms: ['واد سوف', 'وادي سوف', 'el oued'],
  },
  {
    wilaya: 'البيض',
    locality: 'البيض',
    terms: ['البيض', 'el bayadh'],
  },
  {
    wilaya: 'النعامة',
    locality: 'النعامة — العين الصفراء',
    terms: ['النعامة', 'naama', 'naâma'],
  },
  {
    wilaya: 'بشار',
    locality: 'بشار — الساورة',
    terms: ['بشار', 'bechar', 'béchar'],
  },
  {
    wilaya: 'أدرار',
    locality: 'أدرار',
    terms: ['أدرار', 'ادرار', 'adrar'],
  },
  {
    wilaya: 'تمنراست',
    locality: 'تمنراست — الهقار والطاسيلي',
    terms: ['تمنراست', 'الهڨار', 'الهقار', 'الطاسيلي', 'تاسيلي', 'tamanrasset', 'hoggar', 'tassili'],
  },
];

// Built-in default curated queries covering specialized Algerian goldfinch channels & wilayas
const DEFAULT_DISCOVERY_QUERIES: Array<{ label: string; query: string }> = [
  { label: 'جرجرة وتيزي وزو', query: 'تغريد مقنين جرجرة تيزي وزو' },
  { label: 'الشلف والوسط', query: 'تغريد مقنين الشلف الجزائر' },
  { label: 'العاصمة وبوزريعة والبليدة', query: 'تغريد مقنين بوزريعة الجزائر العاصمة البليدة' },
  { label: 'عنابة والقالة وسكيكدة', query: 'تغريد الحسون عنابة القل سكيكدة' },
  { label: 'قسنطينة والشرق الجزائري', query: 'تغريد الحسون قسنطينة سطيف قالمة سوق أهراس' },
  { label: 'تلمسان ووهران والغرب الجزائري', query: 'تغريد الحسون تلمسان وهران مستغانم' },
  { label: 'بجاية وجيجل وبومرداس', query: 'تغريد مقنين بجاية جيجل بومرداس' },
  { label: 'الحسون الخلوي الجزائري (عام)', query: 'chant chardonneret algerie تغريد الحسون الجزائري' },
];

// Verified YouTube Channel IDs discovered from Algerian Goldfinch channels
const VERIFIED_ALGERIAN_GOLDFINCH_CHANNELS: Array<{
  channelId: string;
  name: string;
  defaultRegionHint?: string;
}> = [
  {
    channelId: 'UCtT7nL-cf3kuppeOkXQmWeA',
    name: 'chemsou chardonneret',
    defaultRegionHint: 'الجزائر العاصمة',
  },
  {
    channelId: 'UC_yOmiCcMwugtensSncMx1A',
    name: 'Mouad Tidjani - معاذ تيجاني',
    defaultRegionHint: 'الشلف',
  },
  {
    channelId: 'UC5nxy8qKRTmTwyPQ3BX_p0Q',
    name: 'عشاق الحسون',
  },
  {
    channelId: 'UCLyEgIpoTpdCjpuVHHMWywQ',
    name: 'Hichem rouiba',
    defaultRegionHint: 'الجزائر العاصمة',
  },
  {
    channelId: 'UCsq0DE2CRlzKUnXGuXRILXw',
    name: 'المقنين الجزائري الأصيل',
  },
  {
    channelId: 'UClxR-1DWnjKukFoTfVns2dA',
    name: 'منصف سليمان تيش تيش',
  },
];

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function normalizeArabicForMatch(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '') // strip tashkeel
    .replace(/[أإآ]/g, 'ا')
    .replace(/ڨ|گ/g, 'ق')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي');
}

function detectGoldfinchRelevance(title: string): boolean {
  const norm = normalizeArabicForMatch(title);
  const keywords = [
    'حسون',
    'الحسون',
    'مقنين',
    'المقنين',
    'تغريد',
    'تسميع',
    'شردون',
    'شاردومنت',
    'carduelis',
    'chardonneret',
    'goldfinch',
    'jilguero',
    'خلوي',
    'سكتور',
  ];
  return keywords.some((kw) => norm.includes(normalizeArabicForMatch(kw)));
}

function detectAlgerianWilayaFromText(text: string): WilayaMatchResult | null {
  const normText = normalizeArabicForMatch(text);
  const lowerRaw = text.toLowerCase();

  // Check curated local/regional aliases first (more specific locality names)
  for (const rule of REGION_ALIAS_RULES) {
    for (const term of rule.terms) {
      const normTerm = normalizeArabicForMatch(term);
      const isLatin = /^[a-z0-9\s\-'.]+$/i.test(term);
      const matched = isLatin
        ? lowerRaw.includes(term.toLowerCase())
        : normText.includes(normTerm);

      if (matched) {
        const geo = WILAYA_GEO_BY_NAME[rule.wilaya];
        return {
          wilaya: rule.wilaya,
          wilayaCode: geo?.code || '16',
          locality: rule.locality || rule.wilaya,
          matchedTerm: term,
        };
      }
    }
  }

  // Fallback check across all 69 official wilayas
  for (const w of ALGERIA_69_WILAYAS_GEO) {
    if (w.name === 'الوادي') continue; // avoid false match on word "واد/وادي" alone
    const normName = normalizeArabicForMatch(w.name);
    if (normText.includes(normName)) {
      return {
        wilaya: w.name,
        wilayaCode: w.code,
        locality: w.name,
        matchedTerm: w.name,
      };
    }
  }

  return null;
}

function parseYouTubeDurationSeconds(durationText: string): number {
  const clean = (durationText || '').trim();
  if (!clean) return 180;
  const parts = clean
    .split(':')
    .map((p) => Number(p))
    .filter((n) => Number.isFinite(n));
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  if (parts.length === 2) {
    return parts[0] * 60 + parts[1];
  }
  if (parts.length === 1 && parts[0] > 0) {
    return parts[0];
  }
  return 180;
}

function formatWilayaCoords(wilayaName: string): { coords: string; altitudeM: number } {
  const geo = WILAYA_GEO_BY_NAME[wilayaName];
  if (!geo) {
    return { coords: '36.75° N, 3.04° E', altitudeM: 320 };
  }
  const latDir = geo.lat >= 0 ? 'N' : 'S';
  const lonDir = geo.lon >= 0 ? 'E' : 'W';
  const coords = `${Math.abs(geo.lat).toFixed(2)}° ${latDir}, ${Math.abs(geo.lon).toFixed(2)}° ${lonDir}`;
  const isMountain =
    /جرجرة|الأوراس|البليدي|تلمسان|بابور|ونشريس|تيطري|شيلية|إيدوغ/.test(geo.biomeAr);
  return {
    coords,
    altitudeM: isMountain ? 820 : 240,
  };
}

function inferAcousticClassification(title: string): {
  section: Exclude<LibrarySectionId, 'all'>;
  vocalizationType: VocalizationType;
  originType: OriginType;
  registryOrigin: AlgerianRegistryEntry['originCategory'];
  synthPattern: SynthPattern;
} {
  const norm = normalizeArabicForMatch(title);

  const isCaptive =
    /تلقين|تسميع|تعليم|فراخ|قفص|تربيه|معدل|écolage|eduquer|captiv|elevage/i.test(
      norm
    );
  const isRare =
    /نادر|مفقود|قديم|محتكر|الزمن الجميل|1985|royal|ملكى|ملكي|rare|ancien/i.test(
      norm
    );
  const isCall = /نداء|appel|call|tsiwitt/i.test(norm);

  if (isCall) {
    return {
      section: 'calls',
      vocalizationType: 'نداء تواصل',
      originType: isCaptive ? 'في الأسر / مربى' : 'طبيعي / بري',
      registryOrigin: isCaptive ? 'سلالة محلية موثقة' : 'بري من الطبيعة',
      synthPattern: 'goldfinch_contact_call',
    };
  }
  if (isRare && !isCaptive) {
    return {
      section: 'rare',
      vocalizationType: 'لهجة نادرة',
      originType: 'طبيعي / بري',
      registryOrigin: 'سلالة محلية موثقة',
      synthPattern: 'goldfinch_rare_dialect',
    };
  }
  if (isCaptive) {
    return {
      section: 'captive',
      vocalizationType: 'تغريد تلقين',
      originType: 'في الأسر / مربى',
      registryOrigin: 'سلالة محلية موثقة',
      synthPattern: 'goldfinch_captive_tutor',
    };
  }
  return {
    section: 'wild',
    vocalizationType: 'تغريد كامل',
    originType: 'طبيعي / بري',
    registryOrigin: 'بري من الطبيعة',
    synthPattern: 'goldfinch_wild_atlas',
  };
}

function extractYouTubeInitialData(html: string): Record<string, unknown> | null {
  const patterns = [
    /var ytInitialData = (\{[\s\S]*?\});<\/script>/,
    /window\["ytInitialData"\] = (\{[\s\S]*?\});/,
  ];
  for (const re of patterns) {
    const match = html.match(re);
    if (match?.[1]) {
      try {
        return JSON.parse(match[1]) as Record<string, unknown>;
      } catch {
        // continue
      }
    }
  }
  return null;
}

async function fetchYouTubeSearchCandidates(
  query: string,
  maxItems = 12
): Promise<DiscoveredYouTubeCandidate[]> {
  const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
  const res = await fetch(url, {
    headers: {
      'User-Agent': USER_AGENT,
      'Accept-Language': 'ar,fr;q=0.9,en;q=0.8',
    },
  });
  if (!res.ok) return [];
  const html = await res.text();
  const data = extractYouTubeInitialData(html) as {
    contents?: {
      twoColumnSearchResultsRenderer?: {
        primaryContents?: {
          sectionListRenderer?: {
            contents?: Array<{
              itemSectionRenderer?: {
                contents?: Array<{
                  videoRenderer?: {
                    videoId?: string;
                    title?: { runs?: Array<{ text?: string }> };
                    ownerText?: {
                      runs?: Array<{
                        text?: string;
                        navigationEndpoint?: {
                          browseEndpoint?: { browseId?: string; canonicalBaseUrl?: string };
                        };
                      }>;
                    };
                    lengthText?: { simpleText?: string };
                  };
                }>;
              };
            }>;
          };
        };
      };
    };
  } | null;

  const sections =
    data?.contents?.twoColumnSearchResultsRenderer?.primaryContents
      ?.sectionListRenderer?.contents || [];
  const out: DiscoveredYouTubeCandidate[] = [];

  for (const sec of sections) {
    const items = sec?.itemSectionRenderer?.contents || [];
    for (const item of items) {
      const v = item.videoRenderer;
      if (!v?.videoId) continue;
      const title = (v.title?.runs || []).map((r) => r.text || '').join('').trim();
      const channelName = (v.ownerText?.runs || [])
        .map((r) => r.text || '')
        .join('')
        .trim();
      const browse = v.ownerText?.runs?.[0]?.navigationEndpoint?.browseEndpoint;
      const channelId = browse?.browseId || '';
      const canonical = browse?.canonicalBaseUrl || '';
      const channelUrl = canonical
        ? `https://www.youtube.com${canonical}`
        : channelId
          ? `https://www.youtube.com/channel/${channelId}`
          : 'https://www.youtube.com';

      out.push({
        videoId: v.videoId,
        title,
        channelName: channelName || 'قناة يوتيوب للحسون',
        channelId,
        channelUrl,
        durationText: v.lengthText?.simpleText || '',
      });
      if (out.length >= maxItems) return out;
    }
  }
  return out;
}

async function resolveChannelIdFromInput(
  rawInput: string
): Promise<{ channelId: string; channelUrl: string } | null> {
  let clean = rawInput.trim();
  if (!clean) return null;

  if (/^UC[a-zA-Z0-9_-]{18,30}$/.test(clean)) {
    return {
      channelId: clean,
      channelUrl: `https://www.youtube.com/channel/${clean}`,
    };
  }

  if (clean.startsWith('@')) {
    clean = `https://www.youtube.com/${clean}`;
  } else if (!clean.startsWith('http://') && !clean.startsWith('https://')) {
    clean = `https://www.youtube.com/@${clean}`;
  }

  let parsed: URL;
  try {
    parsed = new URL(clean);
  } catch {
    return null;
  }
  const host = parsed.hostname.toLowerCase();
  if (
    host !== 'youtube.com' &&
    host !== 'www.youtube.com' &&
    host !== 'm.youtube.com'
  ) {
    return null;
  }

  const directChannelMatch = parsed.pathname.match(/\/channel\/(UC[a-zA-Z0-9_-]{18,30})/);
  if (directChannelMatch?.[1]) {
    return {
      channelId: directChannelMatch[1],
      channelUrl: `https://www.youtube.com/channel/${directChannelMatch[1]}`,
    };
  }

  const res = await fetch(parsed.toString(), {
    headers: {
      'User-Agent': USER_AGENT,
      'Accept-Language': 'ar,fr;q=0.9,en;q=0.8',
    },
  });
  if (!res.ok) return null;
  const html = await res.text();
  const extMatch =
    html.match(/"externalId":"(UC[a-zA-Z0-9_-]{18,30})"/) ||
    html.match(/<meta itemprop="channelId" content="(UC[a-zA-Z0-9_-]{18,30})"/);
  if (!extMatch?.[1]) return null;
  return {
    channelId: extMatch[1],
    channelUrl: parsed.toString(),
  };
}

function decodeXmlEntities(raw: string): string {
  return raw
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'");
}

async function fetchChannelRssCandidates(
  channelId: string,
  channelNameFallback?: string
): Promise<DiscoveredYouTubeCandidate[]> {
  const url = `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`;
  const res = await fetch(url, {
    headers: { 'User-Agent': USER_AGENT },
  });
  if (!res.ok) return [];
  const xml = await res.text();

  const feedAuthorMatch = xml.match(/<author>\s*<name>([^<]+)<\/name>/);
  const feedAuthor = decodeXmlEntities(feedAuthorMatch?.[1] || channelNameFallback || 'YouTube');
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) || [];
  const out: DiscoveredYouTubeCandidate[] = [];

  for (const entryXml of entries) {
    const vidMatch = entryXml.match(/<yt:videoId>([^<]+)<\/yt:videoId>/);
    const titleMatch = entryXml.match(/<title>([^<]+)<\/title>/);
    const pubMatch = entryXml.match(/<published>([^<]+)<\/published>/);
    if (!vidMatch?.[1] || !titleMatch?.[1]) continue;

    out.push({
      videoId: vidMatch[1].trim(),
      title: decodeXmlEntities(titleMatch[1].trim()),
      channelName: feedAuthor,
      channelId,
      channelUrl: `https://www.youtube.com/channel/${channelId}`,
      durationText: '',
      publishedAt: pubMatch?.[1]?.slice(0, 10),
    });
  }
  return out;
}

interface RichGridParseResult {
  items: DiscoveredYouTubeCandidate[];
  continuationToken: string | null;
}

function parseRichGridItems(
  gridItems: unknown[],
  fallbackChannelId: string,
  fallbackChannelName: string,
  fallbackChannelUrl: string
): RichGridParseResult {
  const items: DiscoveredYouTubeCandidate[] = [];
  let continuationToken: string | null = null;

  for (const raw of gridItems) {
    if (!raw || typeof raw !== 'object') continue;
    const obj = raw as Record<string, unknown>;

    const cont = obj.continuationItemRenderer as
      | { continuationEndpoint?: { continuationCommand?: { token?: string } } }
      | undefined;
    if (cont?.continuationEndpoint?.continuationCommand?.token) {
      continuationToken = cont.continuationEndpoint.continuationCommand.token;
    }

    const richContent = (obj.richItemRenderer as { content?: Record<string, unknown> } | undefined)
      ?.content;
    if (!richContent) continue;

    // 1. Modern lockupViewModel (Videos & Streams)
    const lockup = richContent.lockupViewModel as
      | {
          contentId?: string;
          metadata?: { lockupMetadataViewModel?: { title?: { content?: string } } };
          contentImage?: {
            thumbnailViewModel?: {
              overlays?: Array<{
                thumbnailBottomOverlayViewModel?: {
                  badges?: Array<{ thumbnailBadgeViewModel?: { text?: string } }>;
                };
              }>;
            };
          };
        }
      | undefined;
    if (lockup?.contentId) {
      items.push({
        videoId: lockup.contentId,
        title: (lockup.metadata?.lockupMetadataViewModel?.title?.content || '').trim(),
        channelName: fallbackChannelName,
        channelId: fallbackChannelId,
        channelUrl: fallbackChannelUrl,
        durationText:
          lockup.contentImage?.thumbnailViewModel?.overlays?.[0]
            ?.thumbnailBottomOverlayViewModel?.badges?.[0]?.thumbnailBadgeViewModel?.text || '',
      });
      continue;
    }

    // 2. Classic videoRenderer
    const vid = richContent.videoRenderer as
      | {
          videoId?: string;
          title?: { runs?: Array<{ text?: string }>; simpleText?: string };
          lengthText?: { simpleText?: string };
        }
      | undefined;
    if (vid?.videoId) {
      const title = (
        vid.title?.simpleText ||
        (vid.title?.runs || []).map((r) => r.text || '').join('')
      ).trim();
      items.push({
        videoId: vid.videoId,
        title,
        channelName: fallbackChannelName,
        channelId: fallbackChannelId,
        channelUrl: fallbackChannelUrl,
        durationText: vid.lengthText?.simpleText || '',
      });
      continue;
    }

    // 3. Shorts lockupViewModel
    const shortLockup = richContent.shortsLockupViewModel as
      | {
          onTap?: { innertubeCommand?: { reelWatchEndpoint?: { videoId?: string } } };
          overlayMetadata?: { primaryText?: { content?: string } };
        }
      | undefined;
    const shortId = shortLockup?.onTap?.innertubeCommand?.reelWatchEndpoint?.videoId;
    if (shortId) {
      items.push({
        videoId: shortId,
        title: (shortLockup?.overlayMetadata?.primaryText?.content || '').trim(),
        channelName: fallbackChannelName,
        channelId: fallbackChannelId,
        channelUrl: fallbackChannelUrl,
        durationText: '0:55',
      });
    }
  }

  return { items, continuationToken };
}

async function fetchAllChannelBrowseCandidates(
  channelId: string,
  channelUrl: string,
  maxPerTab = 250
): Promise<{ candidates: DiscoveredYouTubeCandidate[]; resolvedChannelName: string }> {
  const discoveredMap = new Map<string, DiscoveredYouTubeCandidate>();
  let resolvedChannelName = '';

  const baseUrl = channelUrl.replace(/\/(videos|shorts|streams|featured|about)?\/?$/i, '');
  const tabs: Array<'videos' | 'shorts' | 'streams'> = ['videos', 'shorts', 'streams'];

  for (const tab of tabs) {
    try {
      const tabUrl = `${baseUrl}/${tab}`;
      const res = await fetch(tabUrl, {
        headers: {
          'User-Agent': USER_AGENT,
          'Accept-Language': 'ar,fr;q=0.9,en;q=0.8',
        },
      });
      if (!res.ok) continue;
      const html = await res.text();
      const apiKey = html.match(/"INNERTUBE_API_KEY":"([^"]+)"/)?.[1];
      const clientVer =
        html.match(/"INNERTUBE_CLIENT_VERSION":"([^"]+)"/)?.[1] || '2.20261206.00.00';

      const initial = extractYouTubeInitialData(html) as {
        metadata?: { channelMetadataRenderer?: { title?: string } };
        contents?: {
          twoColumnBrowseResultsRenderer?: {
            tabs?: Array<{
              tabRenderer?: {
                selected?: boolean;
                content?: { richGridRenderer?: { contents?: unknown[] } };
              };
            }>;
          };
        };
      } | null;

      if (!resolvedChannelName) {
        resolvedChannelName =
          initial?.metadata?.channelMetadataRenderer?.title?.trim() || '';
      }

      const tabRenderers = initial?.contents?.twoColumnBrowseResultsRenderer?.tabs || [];
      const activeTab = tabRenderers.find((t) => t.tabRenderer?.selected);
      const gridContents = activeTab?.tabRenderer?.content?.richGridRenderer?.contents || [];
      if (gridContents.length === 0) continue;

      const fallbackName = resolvedChannelName || 'YouTube';
      let { items, continuationToken } = parseRichGridItems(
        gridContents,
        channelId,
        fallbackName,
        baseUrl
      );
      for (const item of items) {
        if (!discoveredMap.has(item.videoId)) {
          discoveredMap.set(item.videoId, item);
        }
      }

      let page = 1;
      let tabCollected = items.length;
      while (continuationToken && apiKey && page < 15 && tabCollected < maxPerTab) {
        await sleep(220);
        const contRes = await fetch(
          `https://www.youtube.com/youtubei/v1/browse?key=${encodeURIComponent(apiKey)}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'User-Agent': USER_AGENT,
            },
            body: JSON.stringify({
              context: {
                client: {
                  clientName: 'WEB',
                  clientVersion: clientVer,
                },
              },
              continuation: continuationToken,
            }),
          }
        );
        if (!contRes.ok) break;
        const contJson = (await contRes.json()) as {
          onResponseReceivedActions?: Array<{
            appendContinuationItemsAction?: { continuationItems?: unknown[] };
          }>;
        };
        const contItems =
          contJson?.onResponseReceivedActions?.[0]?.appendContinuationItemsAction
            ?.continuationItems || [];
        if (contItems.length === 0) break;

        const parsed = parseRichGridItems(contItems, channelId, fallbackName, baseUrl);
        for (const item of parsed.items) {
          if (!discoveredMap.has(item.videoId)) {
            discoveredMap.set(item.videoId, item);
          }
        }
        tabCollected += parsed.items.length;
        continuationToken = parsed.continuationToken;
        page += 1;
      }
      await sleep(200);
    } catch {
      // ignore missing/unavailable tab
    }
  }

  return {
    candidates: Array.from(discoveredMap.values()),
    resolvedChannelName,
  };
}

async function verifyVideoViaOembed(
  cand: DiscoveredYouTubeCandidate
): Promise<VerifiedYouTubeCandidate | null> {
  if (!/^[a-zA-Z0-9_-]{6,20}$/.test(cand.videoId)) return null;
  const watchUrl = `https://www.youtube.com/watch?v=${cand.videoId}`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${cand.videoId}`;
  const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(watchUrl)}&format=json`;

  try {
    const res = await fetch(oembedUrl, {
      headers: { 'User-Agent': USER_AGENT },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as {
      title?: string;
      author_name?: string;
      author_url?: string;
      thumbnail_url?: string;
    };

    const title = (json.title || cand.title || '').trim();
    const channelName = (json.author_name || cand.channelName || '').trim();
    const channelUrl = (json.author_url || cand.channelUrl || '').trim();
    if (!title || !channelName) return null;

    return {
      ...cand,
      title,
      channelName,
      channelUrl,
      watchUrl,
      embedUrl,
      thumbnailUrl:
        json.thumbnail_url || `https://i.ytimg.com/vi/${cand.videoId}/hqdefault.jpg`,
    };
  } catch {
    return null;
  }
}

export class YouTubeGoldfinchImporter {
  private deps: YouTubeImporterDependencies;
  private status: YouTubeImportStatusSnapshot;
  private activePromise: Promise<YouTubeImportStatusSnapshot> | null = null;

  constructor(deps: YouTubeImporterDependencies) {
    this.deps = deps;
    this.status = {
      jobId: null,
      status: 'idle',
      queryLabel: null,
      discoveredCount: 0,
      verifiedCount: 0,
      addedVideosCount: 0,
      addedRecordingsCount: 0,
      addedRegistryCount: 0,
      skippedDuplicatesCount: 0,
      wilayasMatched: [],
      recentItems: [],
      startedAt: null,
      finishedAt: null,
      lastError: null,
    };
  }

  public getStatus(): YouTubeImportStatusSnapshot {
    return {
      ...this.status,
      wilayasMatched: [...this.status.wilayasMatched],
      recentItems: [...this.status.recentItems],
    };
  }

  public async runImport(
    req: YouTubeImportRequest = {}
  ): Promise<YouTubeImportStatusSnapshot> {
    if (this.activePromise) {
      return this.activePromise;
    }

    const jobPromise = this.executeImport(req).finally(() => {
      this.activePromise = null;
    });
    this.activePromise = jobPromise;
    return jobPromise;
  }

  private async executeImport(
    req: YouTubeImportRequest
  ): Promise<YouTubeImportStatusSnapshot> {
    const isDedicatedChannelImport = Boolean(req.channelUrlOrHandle?.trim());
    const maxVideos = Math.min(
      Math.max(Number(req.maxVideos) || (isDedicatedChannelImport ? 250 : 18), 1),
      300
    );
    const addToArchiveAndRegistry = req.addToArchiveAndRegistry !== false;
    const includeGeneralGoldfinchVideos = req.includeGeneralGoldfinchVideos !== false;

    const now = new Date().toISOString();
    this.status = {
      jobId: `yt-${Date.now()}`,
      status: 'running',
      queryLabel:
        req.channelUrlOrHandle?.trim() ||
        req.customQuery?.trim() ||
        'قنوات وتغاريد الحسون الجزائري (الولايات والمناطق)',
      discoveredCount: 0,
      verifiedCount: 0,
      addedVideosCount: 0,
      addedRecordingsCount: 0,
      addedRegistryCount: 0,
      skippedDuplicatesCount: 0,
      wilayasMatched: [],
      recentItems: [],
      startedAt: now,
      finishedAt: null,
      lastError: null,
    };

    try {
      const store = this.deps.getStoreSnapshot();
      const existingMediaVideoIds = new Set<string>();
      const existingRecordingVideoIds = new Set<string>();
      const existingRegistryVideoIds = new Set<string>();

      for (const m of store.speciesMedia) {
        if (m.youtubeVideoId) existingMediaVideoIds.add(m.youtubeVideoId);
        const match = m.embedUrl?.match(/\/embed\/([a-zA-Z0-9_-]{6,20})/);
        if (match?.[1]) existingMediaVideoIds.add(match[1]);
      }
      for (const r of store.recordings) {
        if (r.youtubeVideoId) existingRecordingVideoIds.add(r.youtubeVideoId);
      }
      for (const reg of store.registry) {
        if (reg.youtubeVideoId) existingRegistryVideoIds.add(reg.youtubeVideoId);
      }

      const candidatesMap = new Map<string, DiscoveredYouTubeCandidate>();
      const channelDefaultWilayaHint = new Map<string, string>();

      // 1. Custom Channel Import if specified (fetches ALL videos/shorts/streams via pagination + RSS metadata)
      if (isDedicatedChannelImport) {
        const resolved = await resolveChannelIdFromInput(req.channelUrlOrHandle!);
        if (!resolved) {
          throw new Error(
            'تعذر العثور على معرف قناة يوتيوب من الرابط أو المعرّف المدخل.'
          );
        }
        const rssItems = await fetchChannelRssCandidates(resolved.channelId);
        const rssById = new Map(rssItems.map((item) => [item.videoId, item]));
        const browsed = await fetchAllChannelBrowseCandidates(
          resolved.channelId,
          resolved.channelUrl,
          maxVideos
        );

        for (const item of browsed.candidates) {
          const rssMatch = rssById.get(item.videoId);
          candidatesMap.set(item.videoId, {
            ...item,
            title: item.title || rssMatch?.title || '',
            channelName:
              rssMatch?.channelName || browsed.resolvedChannelName || item.channelName,
            publishedAt: rssMatch?.publishedAt || item.publishedAt,
          });
        }
        for (const rssItem of rssItems) {
          if (!candidatesMap.has(rssItem.videoId)) {
            candidatesMap.set(rssItem.videoId, rssItem);
          }
        }
      } else if (req.customQuery?.trim()) {
        // 2. Custom YouTube Search Query
        const items = await fetchYouTubeSearchCandidates(req.customQuery.trim(), 18);
        for (const item of items) {
          if (!candidatesMap.has(item.videoId)) {
            candidatesMap.set(item.videoId, item);
          }
        }
      } else {
        // 3. Default Algerian Goldfinch Wilaya & Channel Discovery
        for (const qObj of DEFAULT_DISCOVERY_QUERIES) {
          const items = await fetchYouTubeSearchCandidates(qObj.query, 8);
          for (const item of items) {
            if (!candidatesMap.has(item.videoId)) {
              candidatesMap.set(item.videoId, item);
            }
          }
          await sleep(API_DELAY_MS);
        }

        for (const ch of VERIFIED_ALGERIAN_GOLDFINCH_CHANNELS) {
          if (ch.defaultRegionHint) {
            channelDefaultWilayaHint.set(ch.channelId, ch.defaultRegionHint);
          }
          const rssItems = await fetchChannelRssCandidates(ch.channelId, ch.name);
          for (const item of rssItems.slice(0, 6)) {
            if (!candidatesMap.has(item.videoId)) {
              candidatesMap.set(item.videoId, item);
            }
          }
          await sleep(API_DELAY_MS);
        }
      }

      // When a dedicated channel is imported, keep ALL its videos; otherwise filter by Goldfinch keywords
      const relevant = isDedicatedChannelImport
        ? Array.from(candidatesMap.values())
        : Array.from(candidatesMap.values()).filter((c) =>
            detectGoldfinchRelevance(c.title)
          );

      const prioritized = isDedicatedChannelImport
        ? relevant
        : relevant.sort((a, b) => {
            const aMatch = detectAlgerianWilayaFromText(`${a.title} ${a.channelName}`)
              ? 1
              : 0;
            const bMatch = detectAlgerianWilayaFromText(`${b.title} ${b.channelName}`)
              ? 1
              : 0;
            return bMatch - aMatch;
          });

      this.status.discoveredCount = prioritized.length;

      const newMedia: SpeciesMediaItem[] = [];
      const newRecordings: Recording[] = [];
      const newRegistry: AlgerianRegistryEntry[] = [];
      const matchedWilayasSet = new Set<string>();

      let recSeq = store.recordings.length + 1;
      let regSeq = store.registry.length + 14;

      const pendingCandidates: Array<{
        cand: DiscoveredYouTubeCandidate;
        wilayaMatch: WilayaMatchResult | null;
        alreadyInMedia: boolean;
        alreadyInRecs: boolean;
        alreadyInReg: boolean;
      }> = [];

      for (const cand of prioritized) {
        if (pendingCandidates.length >= maxVideos) break;

        const titleWilayaMatch = detectAlgerianWilayaFromText(cand.title);
        const channelWilayaMatch = !titleWilayaMatch
          ? detectAlgerianWilayaFromText(cand.channelName) ||
            (cand.channelId && channelDefaultWilayaHint.get(cand.channelId)
              ? detectAlgerianWilayaFromText(
                  channelDefaultWilayaHint.get(cand.channelId)!
                )
              : null)
          : null;

        const wilayaMatch = titleWilayaMatch || channelWilayaMatch;

        // If general videos aren't requested, skip ones without explicit Algerian region/wilaya match
        if (!includeGeneralGoldfinchVideos && !wilayaMatch) {
          continue;
        }

        const alreadyInMedia = existingMediaVideoIds.has(cand.videoId);
        const alreadyInRecs = existingRecordingVideoIds.has(cand.videoId);
        const alreadyInReg = existingRegistryVideoIds.has(cand.videoId);

        if (
          alreadyInMedia &&
          (!addToArchiveAndRegistry || !wilayaMatch || (alreadyInRecs && alreadyInReg))
        ) {
          this.status.skippedDuplicatesCount += 1;
          continue;
        }

        pendingCandidates.push({
          cand,
          wilayaMatch,
          alreadyInMedia,
          alreadyInRecs,
          alreadyInReg,
        });
      }

      // Verify videos in batches of 3 via live oEmbed to respect YouTube rate limits smoothly
      const verifiedPairs: Array<{
        verified: VerifiedYouTubeCandidate;
        wilayaMatch: WilayaMatchResult | null;
        alreadyInMedia: boolean;
        alreadyInRecs: boolean;
        alreadyInReg: boolean;
      }> = [];

      const BATCH_SIZE = 3;
      for (let i = 0; i < pendingCandidates.length; i += BATCH_SIZE) {
        const chunk = pendingCandidates.slice(i, i + BATCH_SIZE);
        const results = await Promise.all(
          chunk.map(async (item) => {
            const verified = await verifyVideoViaOembed(item.cand);
            return verified ? { ...item, verified } : null;
          })
        );
        for (const r of results) {
          if (r) {
            verifiedPairs.push(r);
          }
        }
        if (i + BATCH_SIZE < pendingCandidates.length) {
          await sleep(140);
        }
      }

      for (const pair of verifiedPairs) {
        const { verified, alreadyInMedia, alreadyInRecs, alreadyInReg } = pair;
        const wilayaMatch =
          pair.wilayaMatch ||
          detectAlgerianWilayaFromText(`${verified.title} ${verified.channelName}`) ||
          (isDedicatedChannelImport && includeGeneralGoldfinchVideos
            ? {
                wilaya: 'الجزائر العاصمة',
                wilayaCode: '16',
                locality: `الأرشيف الجزائري — ${verified.channelName}`,
                matchedTerm: verified.channelName,
              }
            : null);

        this.status.verifiedCount += 1;

        const cleanTitle = verified.title.slice(0, 140).trim();
        const wilayaDisplay = wilayaMatch ? wilayaMatch.wilaya : undefined;
        const localityLabel = wilayaMatch ? wilayaMatch.locality : null;
        if (wilayaMatch) {
          matchedWilayasSet.add(wilayaMatch.wilaya);
        }

        let addedToSpeciesGallery = false;
        let addedToRecordings = false;
        let addedToRegistry = false;
        let createdCatalogCode: string | undefined;
        let createdRegistryId: string | undefined;

        // A. Add video to European Goldfinch (DZ-PS-174) media gallery
        if (!alreadyInMedia) {
          existingMediaVideoIds.add(verified.videoId);
          newMedia.push({
            id: `spm-yt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            speciesId: 'DZ-PS-174',
            speciesGroup: 'passerines',
            mediaType: 'video',
            url: verified.watchUrl,
            embedUrl: verified.embedUrl,
            titleAr: cleanTitle,
            author: verified.channelName,
            license: 'يوتيوب — عرض مضمّن رسمي مع نسبة للقناة',
            sourceType: 'youtube-import',
            youtubeVideoId: verified.videoId,
            youtubeChannelUrl: verified.channelUrl,
            durationText: verified.durationText || undefined,
            wilayaOrLocation: wilayaDisplay,
            createdAt: new Date().toISOString(),
          });
          addedToSpeciesGallery = true;
          this.status.addedVideosCount += 1;
        }

        // B & C. For videos carrying an Algerian region/wilaya name (or channel region),
        // catalog as a real recording + create an entry in the Algerian Registry!
        if (addToArchiveAndRegistry && wilayaMatch) {
          const acousticClass = inferAcousticClassification(cleanTitle);
          const geoMeta = formatWilayaCoords(wilayaMatch.wilaya);
          const durationSec = parseYouTubeDurationSeconds(verified.durationText);

          if (!alreadyInRecs) {
            existingRecordingVideoIds.add(verified.videoId);
            const catalogCode = `SM-DZ${wilayaMatch.wilayaCode}-CAR-${String(recSeq++).padStart(3, '0')}`;
            createdCatalogCode = catalogCode;

            newRecordings.push({
              id: `rec-yt-${verified.videoId}-${Date.now()}`,
              catalogCode,
              section: acousticClass.section,
              speciesKey: 'goldfinch',
              speciesAr: 'الحسون الأوروبي',
              speciesLatin: 'Carduelis carduelis',
              titleAr: cleanTitle,
              vocalizationType: acousticClass.vocalizationType,
              originType: acousticClass.originType,
              wilayaOrCountry: wilayaMatch.wilaya,
              country: 'الجزائر',
              coordinates: geoMeta.coords,
              altitudeM: geoMeta.altitudeM,
              recordedAt: verified.publishedAt || new Date().toISOString().slice(0, 10),
              durationSec,
              peakFreqKhz: 5.4,
              freqRangeKhz: '2.2 – 8.8',
              qualityGrade: 'A',
              recordistName: verified.channelName,
              source: `YouTube · ${verified.channelName}`,
              license: 'يوتيوب — بث مضمّن رسمي',
              downloadAllowed: false,
              acousticNotes: `تسجيل فيديو/صوت مستورد من قناة يوتيوب (${verified.channelName}) لمنطقة ${wilayaMatch.locality} (${wilayaMatch.wilaya}). الكلمة المطابقة: ${wilayaMatch.matchedTerm}.`,
              synthPattern: acousticClass.synthPattern,
              audioUrl: null,
              youtubeVideoId: verified.videoId,
              youtubeUrl: verified.watchUrl,
              youtubeEmbedUrl: verified.embedUrl,
              youtubeChannelId: verified.channelId || undefined,
              youtubeChannelUrl: verified.channelUrl,
              youtubeThumbnailUrl: verified.thumbnailUrl,
              status: 'approved',
              createdAt: new Date().toISOString(),
            });
            addedToRecordings = true;
            this.status.addedRecordingsCount += 1;
          } else {
            const existingRec = store.recordings.find(
              (r) => r.youtubeVideoId === verified.videoId
            );
            createdCatalogCode = existingRec?.catalogCode;
          }

          if (!alreadyInReg) {
            existingRegistryVideoIds.add(verified.videoId);
            const registryId = `REG-DZ-2026-${String(regSeq++).padStart(3, '0')}`;
            createdRegistryId = registryId;

            newRegistry.push({
              id: `reg-yt-${verified.videoId}-${Date.now()}`,
              registryId,
              birdNameOrLineage: cleanTitle,
              speciesKey: 'goldfinch',
              speciesAr: 'الحسون الأوروبي (المقنين)',
              speciesLatin: 'Carduelis carduelis parva',
              originCategory: acousticClass.registryOrigin,
              ringNumber: 'توثيق يوتيوب — رصد سمعي وبصري',
              wilaya: wilayaMatch.wilaya,
              locality: wilayaMatch.locality,
              localityRegionTag: wilayaMatch.matchedTerm,
              breederName: verified.channelName,
              recordistName: verified.channelName,
              association: `قناة يوتيوب — ${verified.channelName}`,
              linkedCatalogCodes: createdCatalogCode ? [createdCatalogCode] : [],
              youtubeVideoId: verified.videoId,
              youtubeUrl: verified.watchUrl,
              youtubeChannelName: verified.channelName,
              youtubeChannelUrl: verified.channelUrl,
              observations: [
                {
                  id: `obs-yt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                  date: verified.publishedAt || new Date().toISOString().slice(0, 10),
                  author: verified.channelName,
                  note: `تم إدراج تغريد المقنين (${wilayaMatch.locality}) من قناة «${verified.channelName}» عبر يوتيوب: ${verified.watchUrl}`,
                },
              ],
              createdAt: new Date().toISOString(),
            });
            addedToRegistry = true;
            this.status.addedRegistryCount += 1;
          }
        }

        const itemSummary: YouTubeImportItemSummary = {
          videoId: verified.videoId,
          title: cleanTitle,
          channelName: verified.channelName,
          channelUrl: verified.channelUrl,
          watchUrl: verified.watchUrl,
          embedUrl: verified.embedUrl,
          wilaya: wilayaDisplay || null,
          localityLabel,
          catalogCode: createdCatalogCode,
          registryId: createdRegistryId,
          addedToSpeciesGallery,
          addedToRecordings,
          addedToRegistry,
        };
        this.status.recentItems.push(itemSummary);
      }

      if (
        newMedia.length > 0 ||
        newRecordings.length > 0 ||
        newRegistry.length > 0
      ) {
        this.deps.commitImportedBatch({
          speciesMedia: newMedia,
          recordings: newRecordings,
          registry: newRegistry,
        });
      }

      this.status.wilayasMatched = Array.from(matchedWilayasSet);
      this.status.status = 'completed';
      this.status.finishedAt = new Date().toISOString();
      return this.getStatus();
    } catch (err) {
      this.status.status = 'error';
      this.status.lastError =
        err instanceof Error ? err.message : 'تعذر إتمام الاستيراد من يوتيوب.';
      this.status.finishedAt = new Date().toISOString();
      return this.getStatus();
    }
  }
}
