import type { LibrarySectionId, SpeciesKey } from '../types';

export const HERO_IMAGE_URL =
  '/src/assets/images/hero_goldfinch_atlas_1796580209063.jpg';

import {
  ALGERIAN_SONGBIRDS,
  ALGERIAN_SONGBIRDS_BY_KEY,
  type AlgerianSongbird,
} from './algerianSongbirds';

export type SpeciesInfo = AlgerianSongbird;

export const SPECIES_CATALOG: Record<SpeciesKey, AlgerianSongbird> =
  ALGERIAN_SONGBIRDS_BY_KEY;

export const CORE_FEATURED_SPECIES: AlgerianSongbird[] = [
  'goldfinch',
  'greenfinch',
  'linnet',
  'serin',
  'wild_canary',
]
  .map((key) => ALGERIAN_SONGBIRDS_BY_KEY[key])
  .filter((sp): sp is AlgerianSongbird => Boolean(sp));

export interface LibrarySectionDef {
  id: LibrarySectionId;
  label: string;
  description: string;
}

export const LIBRARY_SECTIONS: LibrarySectionDef[] = [
  {
    id: 'all',
    label: 'جميع التسجيلات',
    description: 'الأرشيف العلمي الكامل للطيور المغردة المصنفة',
  },
  {
    id: 'goldfinch',
    label: 'الحسون',
    description: 'جميع أنماط تغريد الحسون الأوراسي والمغاربي',
  },
  {
    id: 'companion',
    label: 'الطيور المرافقة',
    description: 'الخضري، التفاحي، النعار، الكناري البري',
  },
  {
    id: 'wild',
    label: 'التغريد الطبيعي',
    description: 'تسجيلات ميدانية مباشرة من الطبيعة والموائل البرية',
  },
  {
    id: 'captive',
    label: 'التغريد في الأسر',
    description: 'تسجيلات الطيور المرباة والموثقة بالتلقين والتربية',
  },
  {
    id: 'calls',
    label: 'النداءات',
    description: 'أصوات التنبيه والتواصل والنداء السربي',
  },
  {
    id: 'rare',
    label: 'التسجيلات النادرة',
    description: 'لهجات محلية ومقاطع نادرة غير شائعة',
  },
];

export interface AlgerianWilayaDef {
  code: string;
  name: string;
}

export const ALGERIAN_WILAYA_CODES: AlgerianWilayaDef[] = [
  { code: '01', name: 'أدرار' },
  { code: '02', name: 'الشلف' },
  { code: '03', name: 'الأغواط' },
  { code: '04', name: 'أم البواقي' },
  { code: '05', name: 'باتنة' },
  { code: '06', name: 'بجاية' },
  { code: '07', name: 'بسكرة' },
  { code: '08', name: 'بشار' },
  { code: '09', name: 'البليدة' },
  { code: '10', name: 'البويرة' },
  { code: '11', name: 'تمنراست' },
  { code: '12', name: 'تبسة' },
  { code: '13', name: 'تلمسان' },
  { code: '14', name: 'تيارت' },
  { code: '15', name: 'تيزي وزو' },
  { code: '16', name: 'الجزائر العاصمة' },
  { code: '17', name: 'الجلفة' },
  { code: '18', name: 'جيجل' },
  { code: '19', name: 'سطيف' },
  { code: '20', name: 'سعيدة' },
  { code: '21', name: 'سكيكدة' },
  { code: '22', name: 'سيدي بلعباس' },
  { code: '23', name: 'عنابة' },
  { code: '24', name: 'قالمة' },
  { code: '25', name: 'قسنطينة' },
  { code: '26', name: 'المدية' },
  { code: '27', name: 'مستغانم' },
  { code: '28', name: 'المسيلة' },
  { code: '29', name: 'معسكر' },
  { code: '30', name: 'ورقلة' },
  { code: '31', name: 'وهران' },
  { code: '32', name: 'البيض' },
  { code: '33', name: 'إليزي' },
  { code: '34', name: 'برج بوعريريج' },
  { code: '35', name: 'بومرداس' },
  { code: '36', name: 'الطارف' },
  { code: '37', name: 'تندوف' },
  { code: '38', name: 'تيسمسيلت' },
  { code: '39', name: 'الوادي' },
  { code: '40', name: 'خنشلة' },
  { code: '41', name: 'سوق أهراس' },
  { code: '42', name: 'تيبازة' },
  { code: '43', name: 'ميلة' },
  { code: '44', name: 'عين الدفلى' },
  { code: '45', name: 'النعامة' },
  { code: '46', name: 'عين تموشنت' },
  { code: '47', name: 'غرداية' },
  { code: '48', name: 'غليزان' },
  { code: '49', name: 'تيميمون' },
  { code: '50', name: 'برج باجي مختار' },
  { code: '51', name: 'أولاد جلال' },
  { code: '52', name: 'بني عباس' },
  { code: '53', name: 'عين صالح' },
  { code: '54', name: 'عين قزام' },
  { code: '55', name: 'تقرت' },
  { code: '56', name: 'جانت' },
  { code: '57', name: 'المغير' },
  { code: '58', name: 'المنيعة' },
  { code: '59', name: 'أفلو' },
  { code: '60', name: 'بريكة' },
  { code: '61', name: 'القنطرة' },
  { code: '62', name: 'بئر العاتر' },
  { code: '63', name: 'العريشة' },
  { code: '64', name: 'قصر الشلالة' },
  { code: '65', name: 'عين وسارة' },
  { code: '66', name: 'مسعد' },
  { code: '67', name: 'قصر البخاري' },
  { code: '68', name: 'بوسعادة' },
  { code: '69', name: 'الأبيض سيدي الشيخ' },
];

export const ALGERIAN_WILAYAS = ALGERIAN_WILAYA_CODES.map((w) => w.name);

export const COUNTRIES_LIST = ['الجزائر', 'المغرب', 'تونس', 'إسبانيا', 'فرنسا'];

export const LICENSE_OPTIONS = [
  {
    value: 'CC BY-NC-SA 4.0',
    label: 'CC BY-NC-SA 4.0 (متاح للتنزيل غير التجاري مع النسبة للمصدر)',
  },
  {
    value: 'CC BY 4.0',
    label: 'CC BY 4.0 (متاح للتنزيل العلمي المفتوح مع حفظ اسم المسجّل)',
  },
  {
    value: 'محفوظ الحقوق — استماع فقط',
    label: 'محفوظ الحقوق — استماع مباشر فقط (التنزيل مقيد)',
  },
];

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
