import { Menu, Search, UserCheck, UserPlus, X } from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import { AnimatedGoldfinchCard } from './components/AnimatedGoldfinchCard';
import { AccountPanel } from './components/AccountPanel';
import { AIIdentifierPanel } from './components/AIIdentifierPanel';
import { AlgerianRegistryPanel } from './components/AlgerianRegistryPanel';
import { BirdEncyclopediaPanel } from './components/BirdEncyclopediaPanel';
import { BirdsDirectoryPanel } from './components/BirdsDirectoryPanel';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { LexiconPanel } from './components/LexiconPanel';
import { PaginationBar } from './components/PaginationBar';
import { RecordingCard } from './components/RecordingCard';
import { RecordingModal } from './components/RecordingModal';
import { ReviewQueuePanel } from './components/ReviewQueuePanel';
import { SubmitRecordingPanel } from './components/SubmitRecordingPanel';
import { useAuth } from './contexts/AuthContext';
import { useLanguage } from './contexts/LanguageContext';
import type {
  AlgerianRegistryEntry,
  LexiconEntry,
  LibrarySectionId,
  QualityGrade,
  Recording,
  SpeciesKey,
  SpeciesMediaItem,
} from './types';
import {
  ALGERIAN_BIRD_FAMILIES,
  ALGERIAN_SONGBIRDS,
} from './utils/algerianSongbirds';
import type { PreparedAudio } from './utils/bioacoustics';
import {
  ALGERIAN_WILAYA_CODES,
  CORE_FEATURED_SPECIES,
  COUNTRIES_LIST,
  HERO_IMAGE_URL,
  LIBRARY_SECTIONS,
} from './utils/constants';

type AppTab =
  | 'library'
  | 'birds'
  | 'encyclopedia'
  | 'lexicon'
  | 'identify'
  | 'registry'
  | 'submit'
  | 'review'
  | 'account';

export default function App() {
  const { user, profile, needsProfileSetup } = useAuth();
  const {
    dir,
    t,
    getFeaturedSpeciesName,
    getPasserineDisplayName,
    getFamilyLabel,
    getCountryLabel,
    getWilayaLabel,
  } = useLanguage();
  const [activeTab, setActiveTab] = useState<AppTab>('library');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [recordings, setRecordings] = useState<Recording[]>([]);
  const [registry, setRegistry] = useState<AlgerianRegistryEntry[]>([]);
  const [lexicon, setLexicon] = useState<LexiconEntry[]>([]);
  const [speciesMedia, setSpeciesMedia] = useState<SpeciesMediaItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Library Filters
  const [sectionFilter, setSectionFilter] = useState<LibrarySectionId>('all');
  const [speciesFilter, setSpeciesFilter] = useState<'all' | SpeciesKey>('all');
  const [regionFilter, setRegionFilter] = useState<string>('الكل');
  const [qualityFilter, setQualityFilter] = useState<'all' | QualityGrade>('all');
  const [downloadableOnly, setDownloadableOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [libraryPage, setLibraryPage] = useState(1);
  const LIBRARY_PAGE_SIZE = 6;

  // Playback & Inspection Modal State
  const [activeRecordingId, setActiveRecordingId] = useState<string | null>(null);
  const [inspectedRecording, setInspectedRecording] = useState<Recording | null>(null);
  const [inspectedPrepared, setInspectedPrepared] = useState<PreparedAudio | null>(null);
  const [preselectedSubmitSpecies, setPreselectedSubmitSpecies] =
    useState<SpeciesKey>('goldfinch');

  const fetchArchiveData = () => {
    setIsLoading(true);
    setLoadError(null);
    let active = true;
    fetch('/api/archive')
      .then((res) => {
        if (!res.ok) throw new Error('تعذر تحميل بيانات الأرشيف');
        return res.json();
      })
      .then(
        (data: {
          recordings: Recording[];
          registry: AlgerianRegistryEntry[];
          lexicon: LexiconEntry[];
          speciesMedia?: SpeciesMediaItem[];
        }) => {
          if (!active) return;
          setRecordings(data.recordings || []);
          setRegistry(data.registry || []);
          setLexicon(data.lexicon || []);
          setSpeciesMedia(data.speciesMedia || []);
          setIsLoading(false);
        }
      )
      .catch((err) => {
        if (!active) return;
        setLoadError(err instanceof Error ? err.message : 'خطأ في الاتصال بالخادم');
        setIsLoading(false);
      });
    return () => {
      active = false;
    };
  };

  useEffect(() => {
    return fetchArchiveData();
  }, []);

  const refreshSpeciesMedia = async () => {
    try {
      const res = await fetch('/api/archive');
      if (!res.ok) return;
      const data = (await res.json()) as {
        recordings?: Recording[];
        registry?: AlgerianRegistryEntry[];
        speciesMedia?: SpeciesMediaItem[];
      };
      if (Array.isArray(data.recordings)) {
        setRecordings(data.recordings);
      }
      if (Array.isArray(data.registry)) {
        setRegistry(data.registry);
      }
      if (Array.isArray(data.speciesMedia)) {
        setSpeciesMedia(data.speciesMedia);
      }
    } catch {
      // ignore transient poll error
    }
  };

  const approvedRecordings = useMemo(
    () => recordings.filter((r) => r.status === 'approved'),
    [recordings]
  );

  const pendingCount = useMemo(
    () => recordings.filter((r) => r.status === 'pending').length,
    [recordings]
  );

  const filteredRecordings = useMemo(() => {
    return approvedRecordings.filter((rec) => {
      if (sectionFilter !== 'all') {
        if (sectionFilter === 'goldfinch' && rec.speciesKey !== 'goldfinch') {
          return false;
        }
        if (sectionFilter === 'companion' && rec.speciesKey === 'goldfinch') {
          return false;
        }
        if (sectionFilter === 'wild' && rec.originType !== 'طبيعي / بري') {
          return false;
        }
        if (sectionFilter === 'captive' && rec.originType !== 'في الأسر / مربى') {
          return false;
        }
        if (
          sectionFilter === 'calls' &&
          rec.section !== 'calls' &&
          !rec.vocalizationType.includes('نداء')
        ) {
          return false;
        }
        if (
          sectionFilter === 'rare' &&
          rec.section !== 'rare' &&
          rec.vocalizationType !== 'لهجة نادرة'
        ) {
          return false;
        }
      }

      if (speciesFilter !== 'all' && rec.speciesKey !== speciesFilter) return false;
      if (
        regionFilter !== 'الكل' &&
        rec.wilayaOrCountry !== regionFilter &&
        rec.country !== regionFilter
      ) {
        return false;
      }
      if (qualityFilter !== 'all' && rec.qualityGrade !== qualityFilter) return false;
      if (downloadableOnly && !rec.downloadAllowed) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const hay =
          `${rec.catalogCode} ${rec.titleAr} ${rec.speciesAr} ${rec.speciesLatin} ${rec.wilayaOrCountry} ${rec.country} ${rec.recordistName} ${rec.source} ${rec.acousticNotes}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });
  }, [
    approvedRecordings,
    sectionFilter,
    speciesFilter,
    regionFilter,
    qualityFilter,
    downloadableOnly,
    searchQuery,
  ]);

  const totalLibraryPages = Math.max(
    1,
    Math.ceil(filteredRecordings.length / LIBRARY_PAGE_SIZE)
  );
  const safeLibraryPage = Math.min(libraryPage, totalLibraryPages);
  const paginatedRecordings = useMemo(() => {
    const start = (safeLibraryPage - 1) * LIBRARY_PAGE_SIZE;
    return filteredRecordings.slice(start, start + LIBRARY_PAGE_SIZE);
  }, [filteredRecordings, safeLibraryPage]);

  useEffect(() => {
    setLibraryPage(1);
  }, [
    sectionFilter,
    speciesFilter,
    regionFilter,
    qualityFilter,
    downloadableOnly,
    searchQuery,
  ]);

  const handleInspectCode = (catalogCode: string) => {
    const found = recordings.find((r) => r.catalogCode === catalogCode);
    if (found) {
      setInspectedPrepared(null);
      setInspectedRecording(found);
    }
  };

  const navigateTab = (tab: AppTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navTabs = [
    { key: 'library' as const, label: t.nav.library },
    { key: 'birds' as const, label: t.nav.birds },
    { key: 'encyclopedia' as const, label: t.nav.encyclopedia },
    { key: 'lexicon' as const, label: t.nav.lexicon },
    { key: 'identify' as const, label: t.nav.identify },
    { key: 'registry' as const, label: t.nav.registry },
  ];

  return (
    <div dir={dir} className="relative min-h-screen text-[#1A1D1A]">
      {/* Fixed Site-Wide Background Image */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <img
          src="/assets/aistudio/f7c0845c-b046-466c-853c-eb62c0321632_09451411.jfif"
          alt=""
          className="h-full w-full object-cover object-center select-none"
        />
        <div className="absolute inset-0 bg-[#FAF9F6]/28" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Strict 3-Zone Top Bar with Responsive Two-Row Wrap below 1280px */}
        <header className="sticky top-0 z-40 border-b border-[#E5E0D8]/90 bg-[#FAF9F6]/95 backdrop-blur-md">
          <div className="mx-auto max-w-[1280px] px-3 py-2 sm:px-6">
            {/* Row 1: Brand Wordmark, Search, and Action Controls */}
            <div className="flex items-center justify-between gap-2 sm:gap-4">
              {/* Zone 1: Single-element Brand Wordmark & Search */}
              <div className="flex items-center gap-3 shrink-0">
                <a
                  href="#library"
                  dir="ltr"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTab('library');
                  }}
                  className="font-mono text-xl font-bold tracking-tight text-[#1B4332] whitespace-nowrap shrink-0"
                >
                  chard-dz
                </a>

                {/* Global Quick Search in Top Bar */}
                <div className="relative hidden sm:block w-32 md:w-40 lg:w-48 xl:w-40 shrink min-w-[100px]">
                  <Search className="pointer-events-none absolute top-2 start-2.5 h-3.5 w-3.5 text-[#787E78]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      if (activeTab !== 'library') {
                        navigateTab('library');
                      }
                    }}
                    placeholder={t.library.searchPlaceholder || 'بحث سريـع...'}
                    className="w-full rounded-md border border-[#D8D2C7] bg-white py-1 ps-8 pe-3 text-xs text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
                  />
                </div>
              </div>

              {/* Zone 2: Navigation links on xl screens (>= 1280px) */}
              <nav className="hidden xl:flex items-center gap-4 text-xs font-medium text-[#4E544E] lg:text-[13px]">
                {navTabs.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => navigateTab(item.key)}
                    className={`whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors ${
                      activeTab === item.key
                        ? 'border-[#1B4332] font-semibold text-[#1A1D1A]'
                        : 'border-transparent hover:text-[#1A1D1A]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              {/* Zone 3: Language Switcher, Account Action & Primary CTA */}
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <LanguageSwitcher compact />
                <button
                  type="button"
                  onClick={() => navigateTab('account')}
                  className={`hidden sm:inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    activeTab === 'account'
                      ? 'border-[#1B4332] bg-[#1B4332]/5 text-[#1B4332]'
                      : 'border-[#D8D2C7] bg-white text-[#1A1D1A] hover:border-[#1B4332]'
                  }`}
                >
                  {user && profile ? (
                    <>
                      <UserCheck className="h-3.5 w-3.5 text-[#1B4332]" />
                      <span className="max-w-[85px] lg:max-w-[110px] truncate">{profile.displayName}</span>
                    </>
                  ) : user && needsProfileSetup ? (
                    <span>{t.nav.accountComplete}</span>
                  ) : (
                    <>
                      <UserPlus className="h-3.5 w-3.5" />
                      <span>{t.nav.account}</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPreselectedSubmitSpecies('goldfinch');
                    navigateTab('submit');
                  }}
                  className="hidden sm:inline-flex rounded-md bg-[#1B4332] px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#143326]"
                >
                  {t.nav.submit}
                </button>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((v) => !v)}
                  aria-label={t.nav.menuAria}
                  className="rounded-md border border-[#D8D2C7] p-1.5 text-[#1A1D1A] md:hidden shrink-0"
                >
                  {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Row 2: Secondary Navigation bar below ~1280px (md to xl) */}
            <nav className="hidden md:flex xl:hidden items-center justify-start gap-3 lg:gap-5 border-t border-[#E5E0D8]/80 mt-2 pt-2 text-xs lg:text-[13px] font-medium text-[#4E544E] overflow-x-auto no-scrollbar">
              {navTabs.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => navigateTab(item.key)}
                  className={`whitespace-nowrap shrink-0 border-b-2 py-0.5 transition-colors ${
                    activeTab === item.key
                      ? 'border-[#1B4332] font-semibold text-[#1A1D1A]'
                      : 'border-transparent hover:text-[#1A1D1A]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Mobile quick search below top row on narrow screens (< sm) */}
            <div className="sm:hidden pt-2">
              <div className="relative w-full">
                <Search className="pointer-events-none absolute top-2 start-2.5 h-3.5 w-3.5 text-[#787E78]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (activeTab !== 'library') {
                      navigateTab('library');
                    }
                  }}
                  placeholder={t.library.searchPlaceholder || 'بحث سريـع...'}
                  className="w-full rounded-md border border-[#D8D2C7] bg-white py-1 ps-8 pe-3 text-xs text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
                />
              </div>
            </div>
          </div>

        {mobileMenuOpen && (
          <div className="border-t border-[#E5E0D8] bg-[#FAF9F6] px-6 py-3 md:hidden">
            <div className="mb-3 flex items-center justify-between border-b border-[#E5E0D8] pb-2.5">
              <span className="text-xs font-semibold text-[#5C635C]">
                {t.nav.languageLabel}
              </span>
              <LanguageSwitcher />
            </div>
            <div className="flex flex-col gap-2 text-sm">
              <button
                type="button"
                onClick={() => navigateTab('library')}
                className="py-1.5 text-start font-medium text-[#1A1D1A]"
              >
                {t.nav.library}
              </button>
              <button
                type="button"
                onClick={() => navigateTab('birds')}
                className="py-1.5 text-start font-medium text-[#1A1D1A]"
              >
                {t.nav.birds}
              </button>
              <button
                type="button"
                onClick={() => navigateTab('encyclopedia')}
                className="py-1.5 text-start font-medium text-[#1A1D1A]"
              >
                {t.nav.encyclopedia}
              </button>
              <button
                type="button"
                onClick={() => navigateTab('lexicon')}
                className="py-1.5 text-start font-medium text-[#1A1D1A]"
              >
                {t.nav.lexicon}
              </button>
              <button
                type="button"
                onClick={() => navigateTab('identify')}
                className="py-1.5 text-start font-medium text-[#1A1D1A]"
              >
                {t.nav.identify}
              </button>
              <button
                type="button"
                onClick={() => navigateTab('registry')}
                className="py-1.5 text-start font-medium text-[#1A1D1A]"
              >
                {t.nav.registry}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPreselectedSubmitSpecies('goldfinch');
                  navigateTab('submit');
                }}
                className="py-1.5 text-start font-medium text-[#1A1D1A]"
              >
                {t.nav.submitShort}
              </button>
              <button
                type="button"
                onClick={() => navigateTab('review')}
                className="py-1.5 text-start font-medium text-[#1A1D1A]"
              >
                {t.nav.review} ({pendingCount})
              </button>
              <button
                type="button"
                onClick={() => navigateTab('account')}
                className="py-1.5 text-start font-semibold text-[#1B4332]"
              >
                {user && profile ? `${t.nav.myAccount} (${profile.displayName})` : t.nav.account}
              </button>
            </div>
          </div>
        )}

        {user && needsProfileSetup && activeTab !== 'account' && (
          <div className="border-t border-[#E5E0D8] bg-[#F2EFE8] px-6 py-2">
            <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-[#1A1D1A]">{t.nav.pendingBannerText}</span>
              <button
                type="button"
                onClick={() => navigateTab('account')}
                className="font-semibold text-[#1B4332] hover:underline"
              >
                {t.nav.pendingBannerAction}
              </button>
            </div>
          </div>
        )}
      </header>

      <div className="flex-1 px-3 py-5 sm:px-6 sm:py-7">
        <main className="mx-auto max-w-[1280px] rounded-2xl border border-[#E5E0D8]/90 bg-[#FAF9F6]/90 px-4 py-6 shadow-sm backdrop-blur-[4px] sm:px-6 sm:py-8">
        {activeTab === 'library' && (
          <>
            {/* Editorial & Scientific Hero Split */}
            <section className="mb-10 border-b border-[#E5E0D8] pb-8">
              <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
                <div className="flex flex-col justify-between lg:col-span-7">
                  <div>
                    <p className="mb-2 text-xs font-medium text-[#9A3412]">
                      {t.library.eyebrow}
                    </p>
                    <h1 className="font-serif text-3xl font-bold leading-tight text-[#1A1D1A] sm:text-5xl [text-wrap:balance]">
                      {t.library.h1}
                    </h1>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4E544E]">
                      {t.library.lead}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href="#archive-catalog"
                      className="rounded-md bg-[#1B4332] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#143326]"
                    >
                      {t.library.ctaBrowse}
                    </a>
                    <button
                      type="button"
                      onClick={() => navigateTab('lexicon')}
                      className="rounded-md border border-[#D5CFC2] bg-white px-5 py-2.5 text-sm font-semibold text-[#1A1D1A] whitespace-nowrap shrink-0 transition-colors hover:border-[#1B4332]"
                    >
                      {t.library.ctaLexicon}
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTab('identify')}
                      className="rounded-md border border-[#D5CFC2] bg-white px-5 py-2.5 text-sm font-semibold text-[#1A1D1A] whitespace-nowrap shrink-0 transition-colors hover:border-[#1B4332]"
                    >
                      {t.library.ctaIdentify}
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <AnimatedGoldfinchCard />
                </div>
              </div>

              {/* Full-width 4-Column Archival KPI Strip */}
              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#E5E0D8] pt-6 sm:grid-cols-4">
                <div>
                  <p className="text-xs text-[#6D736D]">{t.library.kpiApproved}</p>
                  <p className="mt-1 font-mono text-2xl font-bold text-[#1A1D1A] tabular-nums">
                    {isLoading ? '…' : approvedRecordings.length}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#6D736D]">{t.library.kpiSections}</p>
                  <p className="mt-1 font-mono text-2xl font-bold text-[#1A1D1A] tabular-nums">
                    6
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#6D736D]">{t.library.kpiRegistry}</p>
                  <p className="mt-1 font-mono text-2xl font-bold text-[#1A1D1A] tabular-nums">
                    {isLoading ? '…' : registry.length}
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => navigateTab('review')}
                    className="text-start transition-opacity hover:opacity-80"
                  >
                    <p className="text-xs text-[#6D736D]">{t.library.kpiPending}</p>
                    <p className="mt-1 font-mono text-2xl font-bold text-[#1B4332] tabular-nums">
                      {isLoading ? '…' : pendingCount}
                    </p>
                  </button>
                </div>
              </div>
            </section>

            {/* Species Visual Reference Strip */}
            <section className="mb-8">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-[#1A1D1A]">
                  {t.library.quickSpeciesTitle}
                </h2>
                <div className="flex items-center gap-4">
                  {speciesFilter !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setSpeciesFilter('all')}
                      className="text-xs font-medium text-[#1B4332] hover:underline"
                    >
                      {t.library.showAllSpecies}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => navigateTab('birds')}
                    className="text-xs font-medium text-[#9A3412] hover:underline"
                  >
                    {t.library.passerinesCountLabel} ({ALGERIAN_SONGBIRDS.length})
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {CORE_FEATURED_SPECIES.map((sp) => {
                  const active = speciesFilter === sp.key;
                  const count = approvedRecordings.filter(
                    (r) => r.speciesKey === sp.key
                  ).length;
                  const displayName = getFeaturedSpeciesName(sp.key, sp.shortAr, true);
                  return (
                    <button
                      key={sp.key}
                      type="button"
                      onClick={() =>
                        setSpeciesFilter((prev) => (prev === sp.key ? 'all' : sp.key))
                      }
                      className={`group overflow-hidden rounded-lg border text-start transition-colors ${
                        active
                          ? 'border-[#1B4332] bg-[#1B4332]/5'
                          : 'border-[#E4DFD5] bg-white hover:border-[#BDB6A8]'
                      }`}
                    >
                      <img
                        src={sp.imageUrl}
                        alt={displayName}
                        referrerPolicy="no-referrer"
                        className="aspect-[4/3] w-full object-cover"
                      />
                      <div className="p-3">
                        <p className="truncate text-sm font-semibold text-[#1A1D1A]">
                          {displayName}
                        </p>
                        <p dir="ltr" className="truncate text-[11px] italic text-[#5C635C]">
                          {sp.latin}
                        </p>
                        <p className="mt-1 font-mono text-[11px] text-[#6D736D] tabular-nums">
                          {count} {t.library.recordingUnit} · {sp.typicalFreqKhz}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Archive Catalog Section */}
            <section id="archive-catalog">
              {/* 6 Library Sections Segmented Filter Bar + Moderation Link */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[#E4DFD5] bg-[#F2EFE8] p-1.5">
                  {LIBRARY_SECTIONS.map((sec) => {
                    const isActive = sectionFilter === sec.id;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => setSectionFilter(sec.id)}
                        className={`rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                          isActive
                            ? 'bg-white font-semibold text-[#1B4332] shadow-xs'
                            : 'text-[#4E544E] hover:text-[#1A1D1A]'
                        }`}
                      >
                        {t.library.sections[sec.id].label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => navigateTab('review')}
                  className="rounded-md border border-[#D8D2C7] bg-white px-3.5 py-2 text-xs font-semibold text-[#1A1D1A] whitespace-nowrap shrink-0 transition-colors hover:border-[#1B4332]"
                >
                  {t.library.reviewPendingBtn} ({pendingCount})
                </button>
              </div>

              <p className="mb-4 text-xs text-[#5C635C]">
                {t.library.sections[sectionFilter].description}
              </p>

              {/* Multi-criteria Filter Bar */}
              <div className="mb-6 grid grid-cols-1 gap-3 rounded-lg border border-[#E4DFD5] bg-white p-4 md:grid-cols-12">
                <div className="relative md:col-span-3">
                  <Search className="pointer-events-none absolute top-3 start-3 h-4 w-4 text-[#787E78]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.library.searchPlaceholder}
                    className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] py-2 ps-9 pe-3 text-sm text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
                  />
                </div>

                <div className="md:col-span-3">
                  <select
                    value={speciesFilter}
                    onChange={(e) =>
                      setSpeciesFilter(e.target.value as 'all' | SpeciesKey)
                    }
                    aria-label={t.library.allSpeciesOpt}
                    className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm text-[#1A1D1A]"
                  >
                    <option value="all">
                      {t.library.allSpeciesOpt} ({ALGERIAN_SONGBIRDS.length})
                    </option>
                    {ALGERIAN_BIRD_FAMILIES.map((fam) => {
                      const famBirds = ALGERIAN_SONGBIRDS.filter(
                        (b) => b.familyKey === fam.key
                      );
                      if (famBirds.length === 0) return null;
                      return (
                        <optgroup
                          key={fam.key}
                          label={`${getFamilyLabel(fam.ar, fam.latin)} (${fam.latin})`}
                        >
                          {famBirds.map((sp) => (
                            <option key={sp.key} value={sp.key}>
                              {getPasserineDisplayName(sp)}
                            </option>
                          ))}
                        </optgroup>
                      );
                    })}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <select
                    value={regionFilter}
                    onChange={(e) => setRegionFilter(e.target.value)}
                    aria-label={t.library.allRegionsOpt}
                    className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm text-[#1A1D1A]"
                  >
                    <option value="الكل">{t.library.allRegionsOpt}</option>
                    <optgroup label={t.library.countriesGroup}>
                      {COUNTRIES_LIST.map((c) => (
                        <option key={c} value={c}>
                          {getCountryLabel(c)}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label={t.library.wilayasGroup}>
                      {ALGERIAN_WILAYA_CODES.map((w) => (
                        <option key={w.code} value={w.name}>
                          {w.code} — {getWilayaLabel(w.name)}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <select
                    value={qualityFilter}
                    onChange={(e) =>
                      setQualityFilter(e.target.value as 'all' | QualityGrade)
                    }
                    aria-label={t.library.allQualitiesOpt}
                    className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm text-[#1A1D1A]"
                  >
                    <option value="all">{t.library.allQualitiesOpt}</option>
                    <option value="A">{t.library.qualityA}</option>
                    <option value="B">{t.library.qualityB}</option>
                    <option value="C">{t.library.qualityC}</option>
                  </select>
                </div>

                <div className="flex items-center justify-between gap-2 md:col-span-2">
                  <label className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#3C413C]">
                    <input
                      type="checkbox"
                      checked={downloadableOnly}
                      onChange={(e) => setDownloadableOnly(e.target.checked)}
                      className="h-4 w-4 accent-[#1B4332]"
                    />
                    <span>{t.library.downloadOnly}</span>
                  </label>

                  <span className="font-mono text-xs text-[#5C635C] tabular-nums">
                    {isLoading ? '…' : `${filteredRecordings.length} ${t.library.resultsCount}`}
                  </span>
                </div>
              </div>

              {/* Recordings Grid */}
              {isLoading ? (
                <div className="rounded-lg border border-[#E4DFD5] bg-white p-12 text-center text-sm text-[#5C635C]">
                  {t.library.loading}
                </div>
              ) : loadError ? (
                <div className="rounded-lg border border-[#9A3412]/30 bg-white p-8 text-center text-sm text-[#9A3412]">
                  <p className="font-semibold">{loadError}</p>
                  <button
                    type="button"
                    onClick={fetchArchiveData}
                    className="mt-3 rounded-md bg-[#9A3412] px-4 py-2 text-xs font-semibold text-white hover:bg-[#7c2d12]"
                  >
                    إعادة المحاولة
                  </button>
                </div>
              ) : filteredRecordings.length === 0 ? (
                <div className="rounded-lg border border-[#E4DFD5] bg-white p-12 text-center">
                  {approvedRecordings.length === 0 ? (
                    <>
                      <p className="text-base font-medium text-[#1A1D1A]">
                        {t.library.emptyArchiveTitle}
                      </p>
                      <p className="mt-1.5 text-xs text-[#5C635C]">
                        {t.library.emptyArchiveDesc}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setPreselectedSubmitSpecies('goldfinch');
                          navigateTab('submit');
                        }}
                        className="mt-4 rounded-md bg-[#1B4332] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#143326]"
                      >
                        {t.library.emptyArchiveCta}
                      </button>
                    </>
                  ) : (
                    <>
                      <p className="text-base font-medium text-[#1A1D1A]">
                        {t.library.noMatchTitle}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSectionFilter('all');
                          setSpeciesFilter('all');
                          setRegionFilter('الكل');
                          setQualityFilter('all');
                          setDownloadableOnly(false);
                          setSearchQuery('');
                        }}
                        className="mt-3 rounded-md border border-[#D8D2C7] px-4 py-2 text-xs font-medium text-[#1B4332] hover:border-[#1B4332]"
                      >
                        {t.library.resetFilters}
                      </button>
                    </>
                  )}
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    {paginatedRecordings.map((rec) => (
                      <RecordingCard
                        key={rec.id}
                        recording={rec}
                        activeRecordingId={activeRecordingId}
                        onPlayStart={setActiveRecordingId}
                        onInspect={(r, prep) => {
                          setInspectedRecording(r);
                          setInspectedPrepared(prep);
                        }}
                      />
                    ))}
                  </div>
                  <PaginationBar
                    currentPage={safeLibraryPage}
                    totalPages={totalLibraryPages}
                    totalItems={filteredRecordings.length}
                    pageSize={LIBRARY_PAGE_SIZE}
                    onPageChange={(page) => {
                      setLibraryPage(page);
                      document
                        .getElementById('archive-catalog')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  />
                </>
              )}
            </section>
          </>
        )}

        {activeTab === 'birds' && (
          <BirdsDirectoryPanel
            recordings={approvedRecordings}
            speciesMedia={speciesMedia}
            onSpeciesMediaAdded={(item) =>
              setSpeciesMedia((prev) => [item, ...prev])
            }
            onRefreshSpeciesMedia={refreshSpeciesMedia}
            onFilterBySpecies={(spKey) => {
              setSectionFilter('all');
              setSpeciesFilter(spKey);
              setActiveTab('library');
              setMobileMenuOpen(false);
              setTimeout(() => {
                document
                  .getElementById('archive-catalog')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }, 80);
            }}
            onSubmitForSpecies={(spKey) => {
              setPreselectedSubmitSpecies(spKey);
              navigateTab('submit');
            }}
          />
        )}

        {activeTab === 'encyclopedia' && (
          <BirdEncyclopediaPanel
            recordings={approvedRecordings}
            lexicon={lexicon}
            registry={registry}
            speciesMedia={speciesMedia}
            activeRecordingId={activeRecordingId}
            onPlayStart={setActiveRecordingId}
            onInspectRecording={(r, prep) => {
              setInspectedRecording(r);
              setInspectedPrepared(prep);
            }}
            onInspectCode={handleInspectCode}
            onSpeciesMediaAdded={(item) =>
              setSpeciesMedia((prev) => [item, ...prev])
            }
            onRefreshSpeciesMedia={refreshSpeciesMedia}
            onOpenBirdsDirectory={() => navigateTab('birds')}
            onOpenLexicon={() => navigateTab('lexicon')}
            onOpenRegistry={() => navigateTab('registry')}
            onSubmitForSpecies={(spKey) => {
              setPreselectedSubmitSpecies(spKey);
              navigateTab('submit');
            }}
          />
        )}

        {activeTab === 'lexicon' && (
          <LexiconPanel
            lexicon={lexicon}
            onLexiconAdded={(entry) => setLexicon((prev) => [entry, ...prev])}
          />
        )}

        {activeTab === 'identify' && (
          <AIIdentifierPanel
            recordings={approvedRecordings}
            onInspectCode={handleInspectCode}
          />
        )}

        {activeTab === 'registry' && (
          <AlgerianRegistryPanel
            registry={registry}
            onEntryAdded={(entry) => setRegistry((prev) => [entry, ...prev])}
            onEntryUpdated={(updated) =>
              setRegistry((prev) =>
                prev.map((item) => (item.id === updated.id ? updated : item))
              )
            }
            onInspectCode={handleInspectCode}
            onArchiveSynced={refreshSpeciesMedia}
          />
        )}

        {activeTab === 'submit' && (
          <SubmitRecordingPanel
            initialSpeciesKey={preselectedSubmitSpecies}
            onSubmitted={(rec) => setRecordings((prev) => [rec, ...prev])}
          />
        )}

        {activeTab === 'review' && (
          <ReviewQueuePanel
            recordings={recordings}
            onReviewed={(updated) =>
              setRecordings((prev) =>
                prev.map((r) => (r.id === updated.id ? updated : r))
              )
            }
          />
        )}

        {activeTab === 'account' && (
          <AccountPanel
            recordings={recordings}
            registry={registry}
            lexicon={lexicon}
            onGoToSubmit={() => {
              setPreselectedSubmitSpecies('goldfinch');
              navigateTab('submit');
            }}
            onGoToRegistry={() => navigateTab('registry')}
            onInspectCode={handleInspectCode}
          />
        )}
        </main>
      </div>

      <footer className="mt-6 border-t border-[#E5E0D8]/90 bg-[#F5F2EB]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-6 py-6 text-xs text-[#5C635C]">
          <div>
            <span dir="ltr" className="font-mono font-semibold text-[#1A1D1A]">
              chard-dz
            </span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{t.nav.footerTagline}</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => navigateTab('library')}
              className="hover:text-[#1A1D1A]"
            >
              {t.nav.library}
            </button>
            <button
              type="button"
              onClick={() => navigateTab('birds')}
              className="hover:text-[#1A1D1A]"
            >
              {t.nav.birds}
            </button>
            <button
              type="button"
              onClick={() => navigateTab('encyclopedia')}
              className="hover:text-[#1A1D1A]"
            >
              {t.nav.encyclopedia}
            </button>
            <button
              type="button"
              onClick={() => navigateTab('lexicon')}
              className="hover:text-[#1A1D1A]"
            >
              {t.nav.lexicon}
            </button>
            <button
              type="button"
              onClick={() => navigateTab('registry')}
              className="hover:text-[#1A1D1A]"
            >
              {t.nav.registry}
            </button>
            <button
              type="button"
              onClick={() => navigateTab('identify')}
              className="hover:text-[#1A1D1A]"
            >
              {t.nav.identify}
            </button>
            <button
              type="button"
              onClick={() => navigateTab('review')}
              className="hover:text-[#1A1D1A]"
            >
              {t.nav.review} ({pendingCount})
            </button>
            <button
              type="button"
              onClick={() => navigateTab('account')}
              className="hover:text-[#1A1D1A]"
            >
              {user && profile ? `${t.nav.myAccount} (${profile.displayName})` : t.nav.account}
            </button>
          </div>
        </div>
      </footer>
      </div>

      <RecordingModal
        recording={inspectedRecording}
        initialPrepared={inspectedPrepared}
        onClose={() => {
          setInspectedRecording(null);
          setInspectedPrepared(null);
        }}
      />
    </div>
  );
}
