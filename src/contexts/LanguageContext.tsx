import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  COUNTRY_TRANSLATIONS,
  FAMILY_NAMES_BY_LATIN,
  FEATURED_SPECIES_NAMES,
  NON_PASSERINE_ES_NAMES,
  OCCURRENCE_TRANSLATIONS,
  ORDER_NAMES_BY_SCIENTIFIC,
  SUPPORTED_LANGUAGES,
  translateDomainValue,
  WILAYA_LATIN_NAMES,
  type LanguageCode,
} from '../i18n/domainTranslations';
import { TRANSLATIONS, type AppTranslations } from '../i18n/translations';
import type { NonPasserineBird } from '../utils/algerianNonPasserines';
import type { AlgerianSongbird } from '../utils/algerianSongbirds';

const STORAGE_KEY = 'chard_dz_lang';

interface LanguageContextValue {
  lang: LanguageCode;
  dir: 'rtl' | 'ltr';
  isRtl: boolean;
  setLang: (code: LanguageCode) => void;
  t: AppTranslations;
  getOrderLabel: (orderAr: string, orderScientific: string) => string;
  getFamilyLabel: (familyAr: string, familyLatin: string) => string;
  getOccurrenceLabel: (occurrenceAr: string) => string;
  getFeaturedSpeciesName: (
    speciesKey: string,
    fallbackAr: string,
    short?: boolean
  ) => string;
  getPasserineDisplayName: (bird: AlgerianSongbird) => string;
  getNonPasserineDisplayName: (bird: NonPasserineBird) => string;
  getWilayaLabel: (wilayaAr: string) => string;
  getCountryLabel: (countryAr: string) => string;
  translateEnum: (val: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readInitialLang(): LanguageCode {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'ar' || saved === 'fr' || saved === 'en' || saved === 'es') {
      return saved;
    }
  } catch {
    // ignore storage access issues
  }
  return 'ar';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLangState] = useState<LanguageCode>(readInitialLang);

  const setLang = (next: LanguageCode) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
  };

  const langMeta =
    SUPPORTED_LANGUAGES.find((l) => l.code === lang) || SUPPORTED_LANGUAGES[0];
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = langMeta.dir;
    document.title = t.meta.title;

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', t.meta.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', t.meta.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', t.meta.description);
  }, [lang, langMeta.dir, t.meta.description, t.meta.title]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      dir: langMeta.dir,
      isRtl: langMeta.dir === 'rtl',
      setLang,
      t,
      getOrderLabel: (orderAr, orderScientific) => {
        if (lang === 'ar') return orderAr;
        return ORDER_NAMES_BY_SCIENTIFIC[orderScientific]?.[lang] || orderScientific || orderAr;
      },
      getFamilyLabel: (familyAr, familyLatin) => {
        if (lang === 'ar') return familyAr;
        return FAMILY_NAMES_BY_LATIN[familyLatin]?.[lang] || familyLatin || familyAr;
      },
      getOccurrenceLabel: (occurrenceAr) => {
        if (lang === 'ar') return occurrenceAr;
        return OCCURRENCE_TRANSLATIONS[occurrenceAr]?.[lang] || occurrenceAr;
      },
      getFeaturedSpeciesName: (speciesKey, fallbackAr, short = false) => {
        const entry = FEATURED_SPECIES_NAMES[speciesKey];
        if (!entry) return fallbackAr;
        if (lang === 'ar') return short ? entry.shortAr : entry.ar;
        return entry[lang] || fallbackAr;
      },
      getPasserineDisplayName: (bird) => {
        if (lang === 'ar') return bird.commonNameArabic;
        const featured = FEATURED_SPECIES_NAMES[bird.key];
        if (featured?.[lang]) return featured[lang];
        return bird.commonNameEnglish || bird.scientificName;
      },
      getNonPasserineDisplayName: (bird) => {
        if (lang === 'ar') return bird.name_ar;
        if (lang === 'fr') return bird.name_fr || bird.name_en;
        if (lang === 'es') return NON_PASSERINE_ES_NAMES[bird.record_id] || bird.name_en;
        return bird.name_en || bird.scientific_name;
      },
      getWilayaLabel: (wilayaAr) => {
        if (lang === 'ar') return wilayaAr;
        return WILAYA_LATIN_NAMES[wilayaAr] || wilayaAr;
      },
      getCountryLabel: (countryAr) => {
        if (lang === 'ar') return countryAr;
        return COUNTRY_TRANSLATIONS[countryAr]?.[lang] || countryAr;
      },
      translateEnum: (val) => translateDomainValue(val, lang),
    }),
    [lang, langMeta.dir, t]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
