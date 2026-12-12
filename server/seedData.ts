import fs from 'fs';
import path from 'path';
import type { AlgerianRegistryEntry, Recording } from '../src/types';

const SEED_FILE = path.resolve(process.cwd(), 'server', 'archiveSeed.json');
let loadedRecordings: Recording[] = [];
let loadedRegistry: AlgerianRegistryEntry[] = [];

try {
  if (fs.existsSync(SEED_FILE)) {
    const raw = fs.readFileSync(SEED_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.recordings) && parsed.recordings.length > 0) {
      loadedRecordings = parsed.recordings;
    }
    if (Array.isArray(parsed.registry) && parsed.registry.length > 0) {
      loadedRegistry = parsed.registry;
    }
  }
} catch {
  // keep default fallbacks
}

export const SEED_RECORDINGS: Recording[] = loadedRecordings;

const FALLBACK_REGISTRY: AlgerianRegistryEntry[] = [
  {
    id: 'reg-001',
    registryId: 'REG-DZ-2026-014',
    birdNameOrLineage: 'سلالة جرجرة الجبلية — ذكر موثق (خط أ)',
    speciesKey: 'goldfinch',
    speciesAr: 'الحسون الأوراسي (المقنين)',
    speciesLatin: 'Carduelis carduelis parva',
    originCategory: 'مولود في الأسر (محجل)',
    ringNumber: 'DZ-16-2024-0392',
    wilaya: 'الجزائر العاصمة',
    locality: 'بوزريعة — المرتفعات الغربية',
    breederName: 'ابو ادم',
    recordistName: 'ابو ادم',
    association: 'النادي العاصمي لتوثيق سلالات المقنين',
    linkedCatalogCodes: [],
    observations: [
      {
        id: 'obs-101',
        date: '2025-11-12',
        author: 'ابو ادم',
        note: 'إتمام مرحلة تبديل الريش الأولى بنجاح واستقرار التغريد عند طبقة 5.4 كيلوهرتز.',
      },
      {
        id: 'obs-102',
        date: '2026-05-03',
        author: 'ابو ادم',
        note: 'فحص مطابقة الطيف الترددي: خلو تام من مقاطع النعار أو الكناري الدخيلة.',
      },
    ],
    createdAt: '2026-05-04T11:30:00Z',
  },
  {
    id: 'reg-002',
    registryId: 'REG-DZ-2026-019',
    birdNameOrLineage: 'مجموعة جرجرة البرية — قطاع إيعكورن',
    speciesKey: 'goldfinch',
    speciesAr: 'الحسون الأوراسي (المقنين)',
    speciesLatin: 'Carduelis carduelis parva',
    originCategory: 'بري من الطبيعة',
    ringNumber: 'غير محجل — رصد ميداني',
    wilaya: 'تيزي وزو',
    locality: 'إيعكورن — 940م',
    breederName: 'غير منطبق (رصد بري)',
    recordistName: 'ابو ادم',
    association: 'مرصد جرجرة للأصوات البرية',
    linkedCatalogCodes: [],
    observations: [
      {
        id: 'obs-201',
        date: '2026-04-12',
        author: 'ابو ادم',
        note: 'رصد 4 ذكور متجاورة تتشارك نفس نهاية الترتيل الجبلية في منطقة أشجار الفلين.',
      },
    ],
    createdAt: '2026-04-14T09:00:00Z',
  },
  {
    id: 'reg-003',
    registryId: 'REG-DZ-2026-022',
    birdNameOrLineage: 'خط عنابة المحلي — الجيل الثالث في الأسر',
    speciesKey: 'goldfinch',
    speciesAr: 'الحسون الأوراسي (المقنين)',
    speciesLatin: 'Carduelis carduelis parva',
    originCategory: 'سلالة محلية موثقة',
    ringNumber: 'DZ-23-2025-0114',
    wilaya: 'عنابة',
    locality: 'سرايدي — سفح جبل إيدوغ',
    breederName: 'ابو ادم',
    recordistName: 'ابو ادم',
    association: 'جمعية مربي الطيور المغردة — عنابة',
    linkedCatalogCodes: [],
    observations: [
      {
        id: 'obs-301',
        date: '2026-04-28',
        author: 'ابو ادم',
        note: 'تثبيت حلقة التحجيل النظامية 2.5 مم وتوثيق النسب الأبوي لعامي 2023 و2024.',
      },
    ],
    createdAt: '2026-04-30T14:00:00Z',
  },
  {
    id: 'reg-004',
    registryId: 'REG-DZ-2026-027',
    birdNameOrLineage: 'رصد حفير الميداني — اللهجة الغربية',
    speciesKey: 'goldfinch',
    speciesAr: 'الحسون الأوراسي (المقنين)',
    speciesLatin: 'Carduelis carduelis parva',
    originCategory: 'بري من الطبيعة',
    ringNumber: 'غير محجل — رصد ميداني',
    wilaya: 'تلمسان',
    locality: 'حفير — مرتفعات تلمسان',
    breederName: 'غير منطبق (رصد بري)',
    recordistName: 'ابو ادم',
    association: 'مخبر الصوتيات الحيوية — الغرب الجزائري',
    linkedCatalogCodes: [],
    observations: [
      {
        id: 'obs-401',
        date: '2026-02-19',
        author: 'ابو ادم',
        note: 'توثيق النقرة الثلاثية المتصلة عند درجة حرارة صباحية 9 مئوية قرب منابع المياه.',
      },
    ],
    createdAt: '2026-02-22T15:00:00Z',
  },
  {
    id: 'reg-005',
    registryId: 'REG-DZ-2026-031',
    birdNameOrLineage: 'تزاوج طبيعي للخضري المرافق — الشريعة',
    speciesKey: 'greenfinch',
    speciesAr: 'الخضري الأوروبي',
    speciesLatin: 'Chloris chloris',
    originCategory: 'بري من الطبيعة',
    ringNumber: 'غير محجل — رصد ميداني',
    wilaya: 'البليدة',
    locality: 'الشريعة — 620م',
    breederName: 'غير منطبق (رصد بري)',
    recordistName: 'ابو ادم',
    association: 'أرشيف الحظيرة الوطنية للشريعة',
    linkedCatalogCodes: [],
    observations: [
      {
        id: 'obs-501',
        date: '2026-04-02',
        author: 'ابو ادم',
        note: 'تشارك الموقع مع ثلاثة أزواج من الحسون الأوراسي ضمن نفس البستان الجبلي.',
      },
    ],
    createdAt: '2026-04-04T09:30:00Z',
  },
];

export const SEED_REGISTRY: AlgerianRegistryEntry[] =
  loadedRegistry.length > 0 ? loadedRegistry : FALLBACK_REGISTRY;
