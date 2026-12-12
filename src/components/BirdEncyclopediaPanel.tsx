import {
  ArrowLeft,
  BookOpen,
  Camera,
  ExternalLink,
  Music,
  ShieldAlert,
  Video,
} from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import {
  BIOMETRICS_TRANSLATIONS,
  BREEDING_TRANSLATIONS,
  DIET_TRANSLATIONS,
  ENCYC_UI_COPY,
  HABITAT_TRANSLATIONS,
  PLUMAGE_ZONE_TRANSLATIONS,
  REFERENCE_SCOPE_TRANSLATIONS,
  SEX_AGE_TRANSLATIONS,
  SUBSPECIES_TRANSLATIONS,
  TAXONOMY_ROW_TRANSLATIONS,
  VOCAL_STRUCTURE_TRANSLATIONS,
} from '../i18n/encyclopediaTranslations';
import type {
  AlgerianRegistryEntry,
  LexiconEntry,
  Recording,
  SpeciesKey,
  SpeciesMediaItem,
  SpeciesMediaType,
} from '../types';
import { ALGERIAN_SONGBIRDS_BY_KEY } from '../utils/algerianSongbirds';
import type { PreparedAudio } from '../utils/bioacoustics';
import { HERO_IMAGE_URL } from '../utils/constants';
import {
  GOLDFINCH_ALGERIAN_HABITATS,
  GOLDFINCH_BIOMETRICS,
  GOLDFINCH_BREEDING_STAGES,
  GOLDFINCH_DIET_ITEMS,
  GOLDFINCH_HEADER_META,
  GOLDFINCH_PLUMAGE_ZONES,
  GOLDFINCH_REFERENCES,
  GOLDFINCH_SEX_AGE_PROFILES,
  GOLDFINCH_SUBSPECIES_LIST,
  GOLDFINCH_TAXONOMY_ROWS,
  GOLDFINCH_VOCAL_STRUCTURE,
} from '../utils/goldfinchEncyclopediaData';
import { AddSpeciesMediaModal } from './AddSpeciesMediaModal';
import { AlgeriaDistributionMap } from './AlgeriaDistributionMap';
import {
  BirdImageGallery,
  speciesMediaToGalleryImage,
  type BirdGalleryImage,
} from './BirdImageGallery';
import { PaginationBar } from './PaginationBar';
import { RecordingCard } from './RecordingCard';
import { YouTubeEmbedPlayer } from './YouTubeEmbedPlayer';

interface BirdEncyclopediaPanelProps {
  recordings: Recording[];
  lexicon: LexiconEntry[];
  registry: AlgerianRegistryEntry[];
  speciesMedia: SpeciesMediaItem[];
  activeRecordingId: string | null;
  onPlayStart: (id: string) => void;
  onInspectRecording: (recording: Recording, prepared: PreparedAudio | null) => void;
  onInspectCode: (catalogCode: string) => void;
  onSpeciesMediaAdded: (media: SpeciesMediaItem) => void;
  onRefreshSpeciesMedia: () => Promise<void> | void;
  onOpenBirdsDirectory: () => void;
  onOpenLexicon: () => void;
  onOpenRegistry: () => void;
  onSubmitForSpecies: (speciesKey: SpeciesKey) => void;
}

export const BirdEncyclopediaPanel: React.FC<BirdEncyclopediaPanelProps> = ({
  recordings,
  lexicon,
  registry,
  speciesMedia,
  activeRecordingId,
  onPlayStart,
  onInspectRecording,
  onInspectCode,
  onSpeciesMediaAdded,
  onRefreshSpeciesMedia,
  onOpenBirdsDirectory,
  onOpenLexicon,
  onOpenRegistry,
  onSubmitForSpecies,
}) => {
  const { lang, isRtl, t, getWilayaLabel, translateEnum } = useLanguage();
  const ui = ENCYC_UI_COPY[lang];

  const [selectedProfileId, setSelectedProfileId] = useState<
    'adult-male' | 'adult-female' | 'juvenile'
  >('adult-male');
  const [subspeciesFilter, setSubspeciesFilter] = useState<
    'all' | 'carduelis' | 'caniceps'
  >('all');
  const [mediaModalState, setMediaModalState] = useState<{
    isOpen: boolean;
    mediaType: SpeciesMediaType;
  }>({ isOpen: false, mediaType: 'image' });
  const [recordingsPage, setRecordingsPage] = useState(1);
  const [registryPage, setRegistryPage] = useState(1);
  const ENCYC_RECS_PAGE_SIZE = 6;
  const ENCYC_REG_PAGE_SIZE = 6;

  const goldfinchCatalogEntry = ALGERIAN_SONGBIRDS_BY_KEY['goldfinch'];

  const goldfinchRecordings = useMemo(
    () => recordings.filter((r) => r.speciesKey === 'goldfinch'),
    [recordings]
  );

  const goldfinchRegistryEntries = useMemo(
    () => registry.filter((r) => r.speciesKey === 'goldfinch'),
    [registry]
  );

  const totalRecordingsPages = Math.max(
    1,
    Math.ceil(goldfinchRecordings.length / ENCYC_RECS_PAGE_SIZE)
  );
  const safeRecordingsPage = Math.min(recordingsPage, totalRecordingsPages);
  const paginatedGoldfinchRecordings = useMemo(() => {
    const start = (safeRecordingsPage - 1) * ENCYC_RECS_PAGE_SIZE;
    return goldfinchRecordings.slice(start, start + ENCYC_RECS_PAGE_SIZE);
  }, [goldfinchRecordings, safeRecordingsPage]);

  const totalRegistryPages = Math.max(
    1,
    Math.ceil(goldfinchRegistryEntries.length / ENCYC_REG_PAGE_SIZE)
  );
  const safeRegistryPage = Math.min(registryPage, totalRegistryPages);
  const paginatedGoldfinchRegistry = useMemo(() => {
    const start = (safeRegistryPage - 1) * ENCYC_REG_PAGE_SIZE;
    return goldfinchRegistryEntries.slice(start, start + ENCYC_REG_PAGE_SIZE);
  }, [goldfinchRegistryEntries, safeRegistryPage]);

  const goldfinchGalleryImages = useMemo<BirdGalleryImage[]>(() => {
    const items: BirdGalleryImage[] = [];
    const seenSrcs = new Set<string>();
    const seenPageUrls = new Set<string>();
    const speciesLabel = `${ui.primaryName} (${GOLDFINCH_HEADER_META.scientificName})`;

    items.push({
      id: 'encyc-goldfinch-hero',
      mediaType: 'image',
      src: HERO_IMAGE_URL,
      alt: ui.heroImgAlt,
      label: ui.heroImgLabel,
      attribution: {
        kind: 'archive-local',
        note: ui.localAtlasNote,
      },
    });
    seenSrcs.add(HERO_IMAGE_URL);

    if (goldfinchCatalogEntry?.photoStatus === 'تم التنزيل' && goldfinchCatalogEntry.photoUrl) {
      const src = goldfinchCatalogEntry.photoUrl.trim();
      seenSrcs.add(src);
      seenSrcs.add(src.split('?')[0]);
      if (goldfinchCatalogEntry.photoPageUrl) {
        seenPageUrls.add(goldfinchCatalogEntry.photoPageUrl.trim());
      }
      items.push({
        id: 'encyc-goldfinch-commons-base',
        mediaType: 'image',
        src,
        alt: ui.commonsImgAlt,
        label: 'Wikimedia Commons',
        referrerPolicy: 'no-referrer',
        attribution: {
          kind: 'wikimedia',
          author: goldfinchCatalogEntry.photoAuthor || 'Pierre Dalous',
          license: goldfinchCatalogEntry.photoLicense,
          licenseUrl: goldfinchCatalogEntry.photoLicenseUrl,
          pageUrl: goldfinchCatalogEntry.photoPageUrl,
        },
      });
    }

    if (goldfinchCatalogEntry?.imageUrl && !seenSrcs.has(goldfinchCatalogEntry.imageUrl)) {
      seenSrcs.add(goldfinchCatalogEntry.imageUrl);
      items.push({
        id: 'encyc-goldfinch-local-card',
        mediaType: 'image',
        src: goldfinchCatalogEntry.imageUrl,
        alt: ui.localImgAlt,
        label: ui.heroImgLabel,
        attribution: {
          kind: 'archive-local',
          note: ui.localImgNote,
        },
      });
    }

    const userGoldfinchMedia = speciesMedia.filter(
      (m) =>
        m.speciesId === 'DZ-PS-174' ||
        m.speciesId === 'goldfinch' ||
        (m.titleAr && m.titleAr.includes('الحسون الأوروبي'))
    );

    for (const item of userGoldfinchMedia) {
      if (!item.url) continue;
      const baseOriginal = item.originalImageUrl?.trim().split('?')[0];
      if (
        seenSrcs.has(item.url) ||
        (baseOriginal && seenSrcs.has(baseOriginal)) ||
        (item.commonsPageUrl && seenPageUrls.has(item.commonsPageUrl.trim()))
      ) {
        continue;
      }
      seenSrcs.add(item.url);
      if (baseOriginal) seenSrcs.add(baseOriginal);
      if (item.commonsPageUrl) seenPageUrls.add(item.commonsPageUrl.trim());
      items.push(
        speciesMediaToGalleryImage(item, speciesLabel, {
          commonsImported: 'Wikimedia Commons',
          contributedVideo: t.gallery.addVideo,
          contributedPhoto: t.gallery.addPhoto,
        })
      );
    }

    return items;
  }, [goldfinchCatalogEntry, speciesMedia, t.gallery.addPhoto, t.gallery.addVideo, ui]);

  const activeSexAgeProfile = useMemo(
    () =>
      GOLDFINCH_SEX_AGE_PROFILES.find((p) => p.id === selectedProfileId) ??
      GOLDFINCH_SEX_AGE_PROFILES[0],
    [selectedProfileId]
  );

  const filteredSubspecies = useMemo(() => {
    if (subspeciesFilter === 'all') return GOLDFINCH_SUBSPECIES_LIST;
    return GOLDFINCH_SUBSPECIES_LIST.filter((s) => s.group === subspeciesFilter);
  }, [subspeciesFilter]);

  const localizedHabitats =
    lang === 'ar'
      ? GOLDFINCH_ALGERIAN_HABITATS.map((h) => ({
          region: h.regionAr,
          wilayas: h.wilayasSample,
          notes: h.notesAr,
        }))
      : HABITAT_TRANSLATIONS[lang];

  const localizedDiet =
    lang === 'ar'
      ? GOLDFINCH_DIET_ITEMS.map((d) => ({
          season: d.seasonAr,
          category: d.categoryAr,
          plants: d.scientificPlants,
          description: d.descriptionAr,
        }))
      : DIET_TRANSLATIONS[lang];

  const activeSexAgeDisplay = useMemo(() => {
    if (lang === 'ar') {
      return {
        title: activeSexAgeProfile.titleAr,
        subtitle: activeSexAgeProfile.subtitleAr,
        faceMask: activeSexAgeProfile.faceMaskAr,
        crownAndNape: activeSexAgeProfile.crownAndNapeAr,
        shoulderCoverts: activeSexAgeProfile.shoulderCovertsAr,
        billAndGape: activeSexAgeProfile.billAndGapeAr,
        bodyAndChest: activeSexAgeProfile.bodyAndChestAr,
        wingAndTail: activeSexAgeProfile.wingAndTailAr,
        note: activeSexAgeProfile.fieldReliabilityNoteAr,
      };
    }
    return SEX_AGE_TRANSLATIONS[activeSexAgeProfile.id][lang];
  }, [activeSexAgeProfile, lang]);

  return (
    <div className="space-y-12">
      {/* Encyclopedia Editorial Masthead & Operational Index */}
      <section className="border-b border-[#E5E0D8] pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EAE5DC] pb-4 text-xs text-[#5C635C]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-[#9A3412]">{t.encyclopedia.sectionTag}</span>
            <span aria-hidden="true">·</span>
            <span>{t.encyclopedia.dossierNo}</span>
            <span aria-hidden="true">·</span>
            <span dir="ltr" className="font-mono text-[#1A1D1A]">
              {GOLDFINCH_HEADER_META.accessionCode}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenBirdsDirectory}
              className="inline-flex items-center gap-1.5 font-medium text-[#1B4332] hover:underline whitespace-nowrap shrink-0"
            >
              <span>{t.encyclopedia.browseOthers}</span>
              <ArrowLeft className={`h-3.5 w-3.5 ${isRtl ? '' : 'rotate-180'}`} />
            </button>
          </div>
        </div>

        {/* Hero Split: Monograph Lead + Live Goldfinch Specimen Gallery */}
        <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <p className="text-xs font-medium text-[#5C635C]">
              {ui.orderFamilyLine}{' '}
              <span dir="ltr" className="italic">
                (Fringillidae)
              </span>
            </p>
            <h1 className="mt-2 font-serif text-3xl font-bold leading-tight text-[#1A1D1A] sm:text-5xl [text-wrap:balance]">
              {ui.primaryName}
            </h1>
            <p dir="ltr" className="mt-2 text-start text-lg italic text-[#4E544E]">
              {GOLDFINCH_HEADER_META.scientificName}{' '}
              <span className="not-italic text-sm text-[#6D736D]">
                {GOLDFINCH_HEADER_META.authorYear}
              </span>
            </p>
            <p className="mt-2 text-sm text-[#4E544E]">{ui.altNamesLine}</p>

            <p className="mt-5 max-w-prose text-base leading-relaxed text-[#2D312D]">
              {ui.heroSummary}
            </p>

            {/* Archival Quick Accession Summary */}
            <dl className="mt-6 divide-y divide-[#EAE5DC] border-y border-[#EAE5DC] text-sm">
              <div className="grid grid-cols-3 gap-3 py-2.5">
                <dt className="text-xs font-medium text-[#6D736D]">
                  {t.encyclopedia.subspeciesLabel}
                </dt>
                <dd className="col-span-2 text-start font-mono text-xs text-[#1A1D1A]">
                  <span dir="ltr">{GOLDFINCH_HEADER_META.algeriaSubspecies}</span>
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-3 py-2.5">
                <dt className="text-xs font-medium text-[#6D736D]">
                  {t.encyclopedia.iucnLabel}
                </dt>
                <dd className="col-span-2 text-xs font-medium text-[#1B4332]">
                  {lang === 'ar'
                    ? GOLDFINCH_HEADER_META.iucnGlobalStatus
                    : 'LC — Least Concern'}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-3 py-2.5">
                <dt className="text-xs font-medium text-[#6D736D]">
                  {t.encyclopedia.mediaSummaryLabel}
                </dt>
                <dd className="col-span-2 font-mono text-xs text-[#1A1D1A] tabular-nums">
                  {goldfinchRecordings.length} {t.encyclopedia.approvedRecs} ·{' '}
                  {goldfinchRegistryEntries.length} {t.encyclopedia.registryEntries} ·{' '}
                  {goldfinchGalleryImages.length} {t.encyclopedia.visualMedia}
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setMediaModalState({ isOpen: true, mediaType: 'image' })}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#1B4332] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#143326]"
              >
                <Camera className="h-3.5 w-3.5" />
                <span>{t.encyclopedia.addGoldfinchPhoto}</span>
              </button>
              <button
                type="button"
                onClick={() => setMediaModalState({ isOpen: true, mediaType: 'video' })}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#D8D2C7] bg-white px-4 py-2 text-xs font-semibold text-[#1A1D1A] whitespace-nowrap shrink-0 transition-colors hover:border-[#1B4332]"
              >
                <Video className="h-3.5 w-3.5 text-[#9A3412]" />
                <span>{t.encyclopedia.addVideo}</span>
              </button>
              <button
                type="button"
                onClick={() => onSubmitForSpecies('goldfinch')}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#D8D2C7] bg-white px-4 py-2 text-xs font-medium text-[#1A1D1A] whitespace-nowrap shrink-0 transition-colors hover:border-[#1B4332]"
              >
                <Music className="h-3.5 w-3.5 text-[#1B4332]" />
                <span>{t.encyclopedia.uploadAudio}</span>
              </button>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="rounded-lg border border-[#E4DFD5] bg-white p-3">
              <BirdImageGallery
                speciesTitle={ui.primaryName}
                images={goldfinchGalleryImages}
                onAddPhoto={() => setMediaModalState({ isOpen: true, mediaType: 'image' })}
                onAddVideo={() => setMediaModalState({ isOpen: true, mediaType: 'video' })}
              />
            </div>
          </div>
        </div>

        {/* Chapter Jump Strip */}
        <nav
          aria-label={ui.chaptersNavAria}
          className="mt-8 flex flex-wrap items-center gap-1.5 rounded-lg border border-[#E4DFD5] bg-[#F2EFE8] p-1.5"
        >
          {t.encyclopedia.chapters.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-md px-3 py-1.5 text-xs font-medium text-[#3C413C] whitespace-nowrap shrink-0 transition-colors hover:bg-white hover:text-[#1B4332]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </section>

      {/* Chapter 01: Taxonomy & Nomenclature */}
      <section id="encyc-taxonomy" className="scroll-mt-24 space-y-5">
        <div className="border-b border-[#E5E0D8] pb-3">
          <p className="text-xs font-medium text-[#9A3412]">{t.encyclopedia.ch1Tag}</p>
          <h2 className="mt-1 font-serif text-2xl font-bold text-[#1A1D1A]">
            {t.encyclopedia.ch1Title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5 space-y-4 text-sm leading-relaxed text-[#2D312D]">
            <p className="max-w-prose">{ui.ch1LeadP1}</p>
            <p className="max-w-prose">{ui.ch1LeadP2}</p>
          </div>

          <div className="min-w-0 lg:col-span-7 overflow-x-auto rounded-lg border border-[#E4DFD5] bg-white">
            <table className="w-full text-start text-sm">
              <thead className="border-b border-[#EAE5DC] bg-[#F5F2EB] text-xs text-[#5C635C]">
                <tr>
                  <th className="px-4 py-2.5 text-start font-semibold">{ui.tableRank}</th>
                  <th className="px-4 py-2.5 text-start font-semibold">{ui.tableCommonName}</th>
                  <th className="px-4 py-2.5 text-end font-semibold">{ui.tableScientificName}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE4]">
                {GOLDFINCH_TAXONOMY_ROWS.map((row) => {
                  const tr = lang === 'ar' ? null : TAXONOMY_ROW_TRANSLATIONS[row.rankLatin]?.[lang];
                  return (
                    <tr key={row.rankLatin} className="align-top">
                      <td className="px-4 py-2.5 text-xs font-medium text-[#5C635C]">
                        {tr ? tr.rank : row.rankAr}
                        <span dir="ltr" className="ms-1.5 font-mono text-[11px] text-[#848A84]">
                          ({row.rankLatin})
                        </span>
                      </td>
                      <td className="px-4 py-2.5 font-medium text-[#1A1D1A]">
                        {tr ? tr.value : row.valueAr}
                        {(tr ? tr.note : row.note) && (
                          <p className="mt-0.5 text-xs font-normal text-[#5C635C]">
                            {tr ? tr.note : row.note}
                          </p>
                        )}
                      </td>
                      <td dir="ltr" className="px-4 py-2.5 text-end font-mono text-xs text-[#1B4332]">
                        {row.valueLatin}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Chapter 02: Morphology & Biometrics */}
      <section id="encyc-morphology" className="scroll-mt-24 space-y-6">
        <div className="border-b border-[#E5E0D8] pb-3">
          <p className="text-xs font-medium text-[#9A3412]">{t.encyclopedia.ch2Tag}</p>
          <h2 className="mt-1 font-serif text-2xl font-bold text-[#1A1D1A]">
            {t.encyclopedia.ch2Title}
          </h2>
        </div>

        {/* Biometrics Table */}
        <div className="overflow-x-auto rounded-lg border border-[#E4DFD5] bg-white">
          <table className="w-full min-w-[640px] text-start text-sm">
            <thead className="border-b border-[#EAE5DC] bg-[#F5F2EB] text-xs text-[#5C635C]">
              <tr>
                <th className="px-4 py-3 text-start font-semibold">{ui.bioColMetric}</th>
                <th className="px-4 py-3 text-start font-semibold">{ui.bioColGlobal}</th>
                <th className="px-4 py-3 text-start font-semibold">{ui.bioColParva}</th>
                <th className="px-4 py-3 text-start font-semibold">{ui.bioColUnit}</th>
                <th className="px-4 py-3 text-start font-semibold">{ui.bioColNote}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE4]">
              {GOLDFINCH_BIOMETRICS.map((m) => {
                const tr = lang === 'ar' ? null : BIOMETRICS_TRANSLATIONS[m.id]?.[lang];
                return (
                  <tr key={m.id}>
                    <td className="px-4 py-3 font-semibold text-[#1A1D1A]">
                      {tr ? tr.label : m.labelAr}
                    </td>
                    <td className="px-4 py-3 text-start font-mono text-xs text-[#1A1D1A] tabular-nums">
                      <span dir="ltr">{tr?.globalRange ?? m.globalRange}</span>
                    </td>
                    <td className="px-4 py-3 text-start font-mono text-xs font-semibold text-[#1B4332] tabular-nums">
                      <span dir="ltr">{tr?.parvaRange ?? m.parvaRange}</span>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#5C635C]">
                      {tr ? tr.unit : m.unit}
                    </td>
                    <td className="px-4 py-3 text-xs leading-relaxed text-[#4E544E]">
                      {tr ? tr.detail : m.detailAr}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* 6 Diagnostic Plumage Zones */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GOLDFINCH_PLUMAGE_ZONES.map((zone) => {
            const tr = lang === 'ar' ? null : PLUMAGE_ZONE_TRANSLATIONS[zone.id]?.[lang];
            return (
              <article
                key={zone.id}
                className="flex flex-col justify-between rounded-lg border border-[#E4DFD5] bg-white p-5"
              >
                <div>
                  <p dir="ltr" className="text-start font-mono text-[11px] text-[#6D736D]">
                    {zone.zoneEn}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-[#1A1D1A]">
                    {tr ? tr.zone : zone.zoneAr}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#3C413C]">
                    {tr ? tr.description : zone.descriptionAr}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#EFECE4] pt-3 text-xs leading-relaxed text-[#5C635C]">
                  {tr ? tr.note : zone.diagnosticNoteAr}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Chapter 03: Interactive Sex & Age Comparison */}
      <section id="encyc-sex-age" className="scroll-mt-24 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E0D8] pb-3">
          <div>
            <p className="text-xs font-medium text-[#9A3412]">{t.encyclopedia.ch3Tag}</p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-[#1A1D1A]">
              {t.encyclopedia.ch3Title}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={ui.sexTabAria}
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#E4DFD5] bg-[#F2EFE8] p-1"
          >
            {GOLDFINCH_SEX_AGE_PROFILES.map((profile) => {
              const active = profile.id === selectedProfileId;
              const label =
                lang === 'ar' ? profile.titleAr : SEX_AGE_TRANSLATIONS[profile.id][lang].title;
              return (
                <button
                  key={profile.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedProfileId(profile.id)}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-white font-semibold text-[#1B4332] shadow-xs'
                      : 'text-[#4E544E] hover:text-[#1A1D1A]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-lg border border-[#E4DFD5] bg-white p-6">
          <div className="border-b border-[#EAE5DC] pb-4">
            <h3 className="font-serif text-xl font-bold text-[#1A1D1A]">
              {activeSexAgeDisplay.title}
            </h3>
            <p className="mt-0.5 text-xs text-[#6D736D]">
              {activeSexAgeDisplay.subtitle}
            </p>
          </div>

          <dl className="mt-4 grid grid-cols-1 gap-x-8 gap-y-5 md:grid-cols-2">
            <div className="border-b border-[#F2EFE8] pb-4">
              <dt className="text-xs font-semibold text-[#9A3412]">{ui.faceMaskLabel}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-[#2D312D]">
                {activeSexAgeDisplay.faceMask}
              </dd>
            </div>
            <div className="border-b border-[#F2EFE8] pb-4">
              <dt className="text-xs font-semibold text-[#9A3412]">{ui.crownNapeLabel}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-[#2D312D]">
                {activeSexAgeDisplay.crownAndNape}
              </dd>
            </div>
            <div className="border-b border-[#F2EFE8] pb-4">
              <dt className="text-xs font-semibold text-[#9A3412]">{ui.shouldersLabel}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-[#2D312D]">
                {activeSexAgeDisplay.shoulderCoverts}
              </dd>
            </div>
            <div className="border-b border-[#F2EFE8] pb-4">
              <dt className="text-xs font-semibold text-[#9A3412]">{ui.billGapeLabel}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-[#2D312D]">
                {activeSexAgeDisplay.billAndGape}
              </dd>
            </div>
            <div className="border-b border-[#F2EFE8] pb-4 md:border-b-0 md:pb-0">
              <dt className="text-xs font-semibold text-[#9A3412]">{ui.bodyChestLabel}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-[#2D312D]">
                {activeSexAgeDisplay.bodyAndChest}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-[#9A3412]">{ui.wingTailLabel}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-[#2D312D]">
                {activeSexAgeDisplay.wingAndTail}
              </dd>
            </div>
          </dl>

          <p className="mt-5 rounded-md border border-[#EAE5DC] bg-[#FAF9F6] px-4 py-3 text-xs leading-relaxed text-[#4E544E]">
            <strong className="text-[#1A1D1A]">{ui.fieldReliabilityLabel} </strong>
            {activeSexAgeDisplay.note}
          </p>
        </div>
      </section>

      {/* Chapter 04: Subspecies & Evolutionary Groups */}
      <section id="encyc-subspecies" className="scroll-mt-24 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E0D8] pb-3">
          <div>
            <p className="text-xs font-medium text-[#9A3412]">{t.encyclopedia.ch4Tag}</p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-[#1A1D1A]">
              {t.encyclopedia.ch4Title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-lg border border-[#E4DFD5] bg-[#F2EFE8] p-1">
            {[
              {
                id: 'all' as const,
                label: `${t.encyclopedia.subFilterAll} (${GOLDFINCH_SUBSPECIES_LIST.length})`,
              },
              { id: 'carduelis' as const, label: t.encyclopedia.subFilterCarduelis },
              { id: 'caniceps' as const, label: t.encyclopedia.subFilterCaniceps },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSubspeciesFilter(opt.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  subspeciesFilter === opt.id
                    ? 'bg-white font-semibold text-[#1B4332] shadow-xs'
                    : 'text-[#4E544E] hover:text-[#1A1D1A]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredSubspecies.map((sub) => {
            const tr = lang === 'ar' ? null : SUBSPECIES_TRANSLATIONS[sub.code]?.[lang];
            return (
              <article
                key={sub.code}
                className={`rounded-lg border p-5 ${
                  sub.isAlgerianNative
                    ? 'border-[#1B4332]/40 bg-[#F4F8F5]'
                    : 'border-[#E4DFD5] bg-white'
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-bold text-[#1A1D1A]">
                    {tr ? tr.name : sub.arabicName}
                  </h3>
                  <span dir="ltr" className="font-mono text-xs font-semibold text-[#1B4332]">
                    {sub.code}
                  </span>
                </div>
                <p dir="ltr" className="mt-0.5 text-start text-xs italic text-[#5C635C]">
                  {sub.latinName} — {sub.authority}
                </p>
                <p className="mt-2 text-xs text-[#6D736D]">
                  {tr ? tr.groupLabel : sub.groupLabelAr}
                  {sub.isAlgerianNative ? ui.algerianNativeTag : ''}
                </p>

                <dl className="mt-3 space-y-2 border-t border-[#E6E1D8] pt-3 text-xs leading-relaxed">
                  <div>
                    <dt className="inline font-semibold text-[#1A1D1A]">{ui.subDistLabel} </dt>
                    <dd className="inline text-[#3C413C]">
                      {tr ? tr.distribution : sub.distributionAr}
                    </dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[#1A1D1A]">{ui.subMorphLabel} </dt>
                    <dd className="inline text-[#3C413C]">
                      {tr ? tr.morphology : sub.morphologyAr}
                    </dd>
                  </div>
                </dl>
              </article>
            );
          })}
        </div>
      </section>

      {/* Chapter 05: Interactive Geographic Density Map across Algeria */}
      <section id="encyc-map" className="scroll-mt-24">
        <AlgeriaDistributionMap
          registry={registry}
          recordings={recordings}
          onInspectCode={onInspectCode}
          onOpenRegistry={onOpenRegistry}
        />
      </section>

      {/* Chapter 06: Ecology, Algerian Habitats & Diet */}
      <section id="encyc-ecology" className="scroll-mt-24 space-y-6">
        <div className="border-b border-[#E5E0D8] pb-3">
          <p className="text-xs font-medium text-[#9A3412]">{t.encyclopedia.ch6Tag}</p>
          <h2 className="mt-1 font-serif text-2xl font-bold text-[#1A1D1A]">
            {t.encyclopedia.ch6Title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Algerian Habitats */}
          <div className="min-w-0 lg:col-span-5 rounded-lg border border-[#E4DFD5] bg-white p-5">
            <h3 className="text-base font-bold text-[#1A1D1A]">{ui.habTitle}</h3>
            <p className="mt-2 text-xs leading-relaxed text-[#4E544E]">
              {ui.habSubtitle}
            </p>
            <div className="mt-4 divide-y divide-[#EFECE4]">
              {localizedHabitats.map((hab) => (
                <div key={hab.region} className="py-3 first:pt-0 last:pb-0">
                  <h4 className="text-sm font-semibold text-[#1B4332]">{hab.region}</h4>
                  <p className="mt-0.5 text-xs text-[#6D736D]">
                    {ui.habWilayasPrefix} {hab.wilayas}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#3C413C]">{hab.notes}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Diet & Foraging */}
          <div className="min-w-0 lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {localizedDiet.map((item) => (
              <article
                key={item.category}
                className="flex flex-col justify-between rounded-lg border border-[#E4DFD5] bg-white p-5"
              >
                <div>
                  <p className="text-xs font-medium text-[#9A3412]">{item.season}</p>
                  <h3 className="mt-1 text-sm font-bold text-[#1A1D1A]">{item.category}</h3>
                  <p dir="ltr" className="mt-1 text-start font-mono text-[11px] italic text-[#5C635C]">
                    {item.plants}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#3C413C]">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Chapter 07: Breeding & Life Cycle */}
      <section id="encyc-breeding" className="scroll-mt-24 space-y-5">
        <div className="border-b border-[#E5E0D8] pb-3">
          <p className="text-xs font-medium text-[#9A3412]">{t.encyclopedia.ch7Tag}</p>
          <h2 className="mt-1 font-serif text-2xl font-bold text-[#1A1D1A]">
            {t.encyclopedia.ch7Title}
          </h2>
        </div>

        <div className="divide-y divide-[#E5E0D8] rounded-lg border border-[#E4DFD5] bg-white">
          {GOLDFINCH_BREEDING_STAGES.map((st) => {
            const tr = lang === 'ar' ? null : BREEDING_TRANSLATIONS[st.stepNumber]?.[lang];
            return (
              <div
                key={st.stepNumber}
                className="grid grid-cols-1 gap-3 p-5 md:grid-cols-12 md:items-baseline"
              >
                <div className="flex items-baseline gap-3 md:col-span-4">
                  <span className="font-mono text-sm font-bold text-[#9A3412] tabular-nums">
                    {st.stepNumber}.
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-[#1A1D1A]">
                      {tr ? tr.phase : st.phaseAr}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#6D736D]">
                      {tr ? tr.timing : st.timingAr} ·{' '}
                      <span className="font-mono tabular-nums">
                        {tr ? tr.count : st.durationOrCount}
                      </span>
                    </p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-[#3C413C] md:col-span-8">
                  {tr ? tr.details : st.detailsAr}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Chapter 08: Bioacoustics, Live Recordings & Lexicon */}
      <section id="encyc-bioacoustics" className="scroll-mt-24 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E0D8] pb-3">
          <div>
            <p className="text-xs font-medium text-[#9A3412]">{t.encyclopedia.ch8Tag}</p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-[#1A1D1A]">
              {t.encyclopedia.ch8Title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenLexicon}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4332] hover:underline whitespace-nowrap shrink-0"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>
              {t.encyclopedia.openLexiconLink} ({lexicon.length})
            </span>
          </button>
        </div>

        {/* Vocal Architecture Breakdown */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GOLDFINCH_VOCAL_STRUCTURE.map((part, idx) => {
            const tr = lang === 'ar' ? null : VOCAL_STRUCTURE_TRANSLATIONS[lang][idx];
            return (
              <article
                key={part.partAr}
                className="rounded-lg border border-[#E4DFD5] bg-white p-4"
              >
                <p dir="ltr" className="text-start font-mono text-[11px] text-[#1B4332] tabular-nums">
                  {part.freqRange}
                </p>
                <h3 className="mt-1 text-sm font-bold text-[#1A1D1A]">
                  {tr ? tr.part : part.partAr}
                </h3>
                <p dir="ltr" className="mt-0.5 text-start font-mono text-[11px] italic text-[#6D736D]">
                  {part.latinPattern}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#3C413C]">
                  {tr ? tr.role : part.roleAr}
                </p>
              </article>
            );
          })}
        </div>

        {/* Live Goldfinch Recordings */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-[#1A1D1A]">
              {t.encyclopedia.ch8LiveTitle} ({goldfinchRecordings.length})
            </h3>
            <span className="text-xs text-[#6D736D]">{t.encyclopedia.ch8LiveHint}</span>
          </div>

          {goldfinchRecordings.length === 0 ? (
            <div className="rounded-lg border border-[#E4DFD5] bg-white p-8 text-center text-sm text-[#5C635C]">
              {t.encyclopedia.ch8EmptyRecs}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {paginatedGoldfinchRecordings.map((rec) => (
                  <RecordingCard
                    key={rec.id}
                    recording={rec}
                    activeRecordingId={activeRecordingId}
                    onPlayStart={onPlayStart}
                    onInspect={onInspectRecording}
                  />
                ))}
              </div>
              <PaginationBar
                currentPage={safeRecordingsPage}
                totalPages={totalRecordingsPages}
                totalItems={goldfinchRecordings.length}
                pageSize={ENCYC_RECS_PAGE_SIZE}
                onPageChange={setRecordingsPage}
              />
            </>
          )}
        </div>
      </section>

      {/* Chapter 09: Conservation, Algerian Registry & References */}
      <section id="encyc-conservation" className="scroll-mt-24 space-y-6">
        <div className="border-b border-[#E5E0D8] pb-3">
          <p className="text-xs font-medium text-[#9A3412]">{t.encyclopedia.ch9Tag}</p>
          <h2 className="mt-1 font-serif text-2xl font-bold text-[#1A1D1A]">
            {t.encyclopedia.ch9Title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Conservation & Algerian Legal Note */}
          <div className="min-w-0 lg:col-span-6 space-y-4 rounded-lg border border-[#E4DFD5] bg-white p-5">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#9A3412]" />
              <div>
                <h3 className="text-base font-bold text-[#1A1D1A]">
                  {t.encyclopedia.legalHeading}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3C413C]">
                  {ui.legalBodyP1}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3C413C]">
                  {ui.legalAlgeriaNote} {ui.legalBodyP2}
                </p>
              </div>
            </div>

            <div className="border-t border-[#EFECE4] pt-4">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs font-bold text-[#1A1D1A]">
                  {t.encyclopedia.registryHeading} ({goldfinchRegistryEntries.length})
                </h4>
                <button
                  type="button"
                  onClick={onOpenRegistry}
                  className="text-xs font-semibold text-[#1B4332] hover:underline"
                >
                  {t.encyclopedia.openFullRegistry}
                </button>
              </div>
              <div className="mt-3 divide-y divide-[#F2EFE8]">
                {paginatedGoldfinchRegistry.map((reg) => {
                  const vidId =
                    reg.youtubeVideoId ||
                    (reg.youtubeUrl
                      ? reg.youtubeUrl.match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{11})/)?.[1]
                      : undefined);
                  return (
                    <div key={reg.id} className="py-3 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-[#1A1D1A]">
                          {reg.birdNameOrLineage}
                        </span>
                        <span dir="ltr" className="font-mono text-[11px] text-[#1B4332]">
                          {reg.registryId}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[#5C635C]">
                        {getWilayaLabel(reg.wilaya)} — {reg.locality} ·{' '}
                        {translateEnum(reg.originCategory)}
                      </p>
                      {vidId && (
                        <div className="mt-2 overflow-hidden rounded-md border border-[#E4DFD5] bg-[#141614]">
                          <YouTubeEmbedPlayer
                            embedUrl={`https://www.youtube-nocookie.com/embed/${vidId}?rel=0&modestbranding=1`}
                            title={reg.birdNameOrLineage}
                            videoId={vidId}
                            className="aspect-video w-full border-0 bg-black"
                          />
                          <div className="flex flex-wrap items-center justify-between gap-2 bg-[#1A1D1A] px-2.5 py-1.5 text-[10px] text-[#D8D2C7]">
                            <span>
                              {reg.youtubeChannelUrl ? (
                                <a
                                  href={reg.youtubeChannelUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-medium text-white underline-offset-2 hover:underline"
                                >
                                  {reg.youtubeChannelName || reg.recordistName}
                                </a>
                              ) : (
                                reg.recordistName
                              )}
                            </span>
                            {reg.youtubeUrl && (
                              <a
                                href={reg.youtubeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-medium text-[#FCA5A5] hover:underline"
                              >
                                <span>YouTube</span>
                                <ExternalLink className="h-2.5 w-2.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              <PaginationBar
                currentPage={safeRegistryPage}
                totalPages={totalRegistryPages}
                totalItems={goldfinchRegistryEntries.length}
                pageSize={ENCYC_REG_PAGE_SIZE}
                onPageChange={setRegistryPage}
              />
            </div>
          </div>

          {/* Scientific References */}
          <div className="min-w-0 lg:col-span-6 rounded-lg border border-[#E4DFD5] bg-white p-5">
            <h3 className="text-base font-bold text-[#1A1D1A]">
              {t.encyclopedia.refsHeading}
            </h3>
            <div className="mt-4 divide-y divide-[#EFECE4]">
              {GOLDFINCH_REFERENCES.map((ref) => {
                const scopeText =
                  lang === 'ar'
                    ? ref.scopeAr
                    : REFERENCE_SCOPE_TRANSLATIONS[ref.title]?.[lang] || ref.scopeAr;
                return (
                  <div key={ref.title} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p dir="ltr" className="text-start text-sm font-semibold text-[#1A1D1A]">
                          {ref.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#6D736D]">{ref.publisher}</p>
                      </div>
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded border border-[#D8D2C7] px-2.5 py-1 text-[11px] font-medium text-[#1B4332] whitespace-nowrap shrink-0 hover:border-[#1B4332]"
                      >
                        <span>{t.encyclopedia.visitBtn}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#4E544E]">
                      {scopeText}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <AddSpeciesMediaModal
        isOpen={mediaModalState.isOpen}
        initialSpeciesId="DZ-PS-174"
        initialMediaType={mediaModalState.mediaType}
        onClose={() => setMediaModalState((prev) => ({ ...prev, isOpen: false }))}
        onAdded={onSpeciesMediaAdded}
        onBulkMediaUpdated={onRefreshSpeciesMedia}
      />
    </div>
  );
};
