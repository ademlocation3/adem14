import {
  AlertTriangle,
  Camera,
  ImageOff,
  Images,
  Maximize2,
  Play,
  Search,
  Video,
} from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import type {
  Recording,
  SpeciesKey,
  SpeciesMediaItem,
  SpeciesMediaType,
} from '../types';
import { NON_PASSERINES_META } from '../utils/algerianNonPasserines';
import {
  ALGERIAN_BIRD_FAMILIES,
  ALGERIAN_SONGBIRDS,
  type AlgerianSongbird,
} from '../utils/algerianSongbirds';
import { AddSpeciesMediaModal } from './AddSpeciesMediaModal';
import {
  speciesMediaToGalleryImage,
  type BirdGalleryImage,
} from './BirdImageGallery';
import { NonPasserinesSection } from './NonPasserinesSection';
import { PaginationBar } from './PaginationBar';
import {
  SpeciesDetailLightboxModal,
  type SpeciesLightboxSubject,
} from './SpeciesDetailLightboxModal';

interface BirdsDirectoryPanelProps {
  recordings: Recording[];
  speciesMedia: SpeciesMediaItem[];
  onSpeciesMediaAdded: (media: SpeciesMediaItem) => void;
  onRefreshSpeciesMedia: () => Promise<void> | void;
  onFilterBySpecies: (speciesKey: SpeciesKey) => void;
  onSubmitForSpecies: (speciesKey: SpeciesKey) => void;
}

const OCCURRENCE_OPTIONS = Array.from(
  new Set(ALGERIAN_SONGBIRDS.map((b) => b.occurrenceInAlgeria))
);

function buildPasserineGalleryImages(
  bird: AlgerianSongbird,
  userMedia: SpeciesMediaItem[]
): BirdGalleryImage[] {
  const images: BirdGalleryImage[] = [];
  const seenSrcs = new Set<string>();
  const seenPageUrls = new Set<string>();
  const speciesLabel = `${bird.commonNameArabic} — ${bird.commonNameEnglish} (${bird.scientificName})`;

  if (bird.photoStatus === 'تم التنزيل' && bird.photoUrl) {
    const src = bird.photoUrl.trim();
    if (src && !seenSrcs.has(src)) {
      seenSrcs.add(src);
      seenSrcs.add(src.split('?')[0]);
      if (bird.photoPageUrl) seenPageUrls.add(bird.photoPageUrl.trim());
      images.push({
        id: `${bird.id}-commons`,
        mediaType: 'image',
        src,
        alt: `${speciesLabel} — صورة Wikimedia Commons`,
        label: 'Wikimedia Commons',
        referrerPolicy: 'no-referrer',
        attribution: {
          kind: 'wikimedia',
          author: bird.photoAuthor || 'غير محدد في السجل',
          license: bird.photoLicense,
          licenseUrl: bird.photoLicenseUrl,
          pageUrl: bird.photoPageUrl,
        },
      });
    }
  }

  if (bird.imageUrl) {
    const src = bird.imageUrl.trim();
    if (src && !seenSrcs.has(src)) {
      seenSrcs.add(src);
      images.push({
        id: `${bird.id}-archive`,
        mediaType: 'image',
        src,
        alt: `${speciesLabel} — صورة الأرشيف المحلي`,
        label: 'الأرشيف المحلي',
        attribution: {
          kind: 'archive-local',
          note: 'صورة تعريفية محلية مرفقة في ملف بيانات الأرشيف (chard-dz)',
        },
      });
    }
  }

  for (const item of userMedia) {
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
    images.push(speciesMediaToGalleryImage(item, speciesLabel));
  }

  return images;
}

const CatalogBirdCard: React.FC<{
  bird: AlgerianSongbird;
  userMedia: SpeciesMediaItem[];
  onInspect: (bird: AlgerianSongbird, initialIndex: number) => void;
}> = ({ bird, userMedia, onInspect }) => {
  const { t, getPasserineDisplayName, getOrderLabel } = useLanguage();
  const displayName = getPasserineDisplayName(bird);
  const orderLabel = getOrderLabel(bird.orderAr, bird.orderScientific);
  const [imgFailed, setImgFailed] = useState(false);

  const coverSrc = useMemo(() => {
    const firstImg = userMedia.find((m) => m.mediaType === 'image');
    if (firstImg?.url) return firstImg.url;
    if (bird.photoUrl) return bird.photoUrl;
    if (bird.imageUrl) return bird.imageUrl;
    return userMedia[0]?.url || null;
  }, [bird, userMedia]);

  const totalPhotos =
    (bird.photoUrl ? 1 : 0) +
    (bird.imageUrl && bird.imageUrl !== bird.photoUrl ? 1 : 0) +
    userMedia.filter((m) => m.mediaType === 'image').length;
  const totalVideos = userMedia.filter((m) => m.mediaType === 'video').length;

  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-[#E4DFD5] bg-white transition-colors hover:border-[#1B4332]/50">
      <button
        type="button"
        onClick={() => onInspect(bird, 0)}
        aria-label={`${t.gallery.detailsBtn}: ${displayName}`}
        className="group relative block aspect-[4/3] w-full overflow-hidden bg-[#F2EFE8] text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332]"
      >
        {coverSrc && !imgFailed ? (
          <img
            src={coverSrc}
            alt={displayName}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 p-3 text-center">
            <ImageOff className="h-5 w-5 text-[#787E78]" aria-hidden="true" />
            <span className="text-[11px] font-semibold text-[#5C635C]">
              {t.gallery.noPhotoAvail}
            </span>
          </div>
        )}

        <div className="pointer-events-none absolute bottom-2 start-2 flex items-center gap-1">
          {totalPhotos > 1 && (
            <span className="inline-flex items-center gap-1 rounded bg-[#1A1D1A]/75 px-1.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-xs">
              <Images className="h-3 w-3" aria-hidden="true" />
              <span>{totalPhotos}</span>
            </span>
          )}
          {totalVideos > 0 && (
            <span className="inline-flex items-center gap-0.5 rounded bg-[#9A3412]/85 px-1.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-xs">
              <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
              <span>{totalVideos}</span>
            </span>
          )}
        </div>

        <span className="pointer-events-none absolute bottom-2 end-2 inline-flex items-center gap-1 rounded bg-[#1A1D1A]/75 px-2 py-0.5 text-[10px] font-medium text-white opacity-0 transition-opacity group-hover:bg-[#1B4332] group-hover:opacity-100">
          <Maximize2 className="h-3 w-3" aria-hidden="true" />
          <span>{t.gallery.detailsBtn}</span>
        </span>
      </button>

      <div className="p-3">
        <h4 className="truncate text-sm font-bold leading-snug text-[#1A1D1A]" title={displayName}>
          {displayName}
        </h4>
        <p className="mt-1 truncate text-[11px] text-[#4E544E]">
          {t.birds.orderPrefix} {orderLabel}
        </p>
        <p dir="ltr" className="mt-0.5 truncate text-xs italic text-[#5C635C]" title={bird.scientificName}>
          {bird.scientificName}
        </p>
      </div>
    </article>
  );
};

export const BirdsDirectoryPanel: React.FC<BirdsDirectoryPanelProps> = ({
  recordings,
  speciesMedia,
  onSpeciesMediaAdded,
  onRefreshSpeciesMedia,
  onFilterBySpecies,
  onSubmitForSpecies,
}) => {
  const { lang, t, getFamilyLabel, getOrderLabel, getOccurrenceLabel } = useLanguage();
  const [directoryView, setDirectoryView] = useState<
    'all' | 'passerines' | 'non-passerines'
  >('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [familyFilter, setFamilyFilter] = useState<string>('الكل');
  const [occurrenceFilter, setOccurrenceFilter] = useState<string>('الكل');
  const [mediaModalState, setMediaModalState] = useState<{
    isOpen: boolean;
    speciesId?: string;
    mediaType: SpeciesMediaType;
  }>({
    isOpen: false,
    mediaType: 'image',
  });
  const [inspectedPasserine, setInspectedPasserine] = useState<{
    bird: AlgerianSongbird;
    initialIndex: number;
  } | null>(null);

  const openAddMediaModal = (
    speciesId?: string,
    mediaType: SpeciesMediaType = 'image'
  ) => {
    setMediaModalState({
      isOpen: true,
      speciesId,
      mediaType,
    });
  };

  const mediaBySpeciesId = useMemo(() => {
    const map: Record<string, SpeciesMediaItem[]> = {};
    for (const item of speciesMedia) {
      if (!map[item.speciesId]) map[item.speciesId] = [];
      map[item.speciesId].push(item);
    }
    return map;
  }, [speciesMedia]);

  const countsBySpecies = useMemo(() => {
    const map: Record<string, number> = {};
    for (const r of recordings) {
      if (r.status === 'approved') {
        map[r.speciesKey] = (map[r.speciesKey] || 0) + 1;
      }
    }
    return map;
  }, [recordings]);

  const inspectedSubject: SpeciesLightboxSubject | null = useMemo(() => {
    if (!inspectedPasserine) return null;
    const { bird, initialIndex } = inspectedPasserine;
    return {
      kind: 'passerine',
      bird,
      galleryImages: buildPasserineGalleryImages(
        bird,
        mediaBySpeciesId[bird.id] || []
      ),
      recCount: countsBySpecies[bird.key] || 0,
      initialIndex,
    };
  }, [inspectedPasserine, mediaBySpeciesId, countsBySpecies]);

  const familyCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const bird of ALGERIAN_SONGBIRDS) {
      counts[bird.familyKey] = (counts[bird.familyKey] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredBirds = useMemo(() => {
    return ALGERIAN_SONGBIRDS.filter((bird) => {
      if (familyFilter !== 'الكل' && bird.familyKey !== familyFilter) return false;
      if (
        occurrenceFilter !== 'الكل' &&
        bird.occurrenceInAlgeria !== occurrenceFilter
      ) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const hay = [
          bird.id,
          bird.commonNameArabic,
          bird.commonNameEnglish,
          bird.scientificName,
          bird.genus,
          bird.species,
          bird.familyAr,
          bird.familyLatin,
          bird.orderAr,
          bird.orderScientific,
          bird.localDzName || '',
          bird.shortDescriptionArabic,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [familyFilter, occurrenceFilter, searchQuery]);

  const BIRDS_PAGE_SIZE = 24;
  const [birdsPage, setBirdsPage] = useState(1);

  useEffect(() => {
    setBirdsPage(1);
  }, [familyFilter, occurrenceFilter, searchQuery, directoryView]);

  const totalBirdsPages = Math.max(
    1,
    Math.ceil(filteredBirds.length / BIRDS_PAGE_SIZE)
  );
  const safeBirdsPage = Math.min(birdsPage, totalBirdsPages);

  const paginatedBirds = useMemo(() => {
    const start = (safeBirdsPage - 1) * BIRDS_PAGE_SIZE;
    return filteredBirds.slice(start, start + BIRDS_PAGE_SIZE);
  }, [filteredBirds, safeBirdsPage]);

  const groupedByFamily = useMemo(() => {
    return ALGERIAN_BIRD_FAMILIES.map((fam) => ({
      family: fam,
      birds: paginatedBirds.filter((b) => b.familyKey === fam.key),
    })).filter((g) => g.birds.length > 0);
  }, [paginatedBirds]);

  const showPasserines =
    directoryView === 'all' || directoryView === 'passerines';
  const showNonPasserines =
    directoryView === 'all' || directoryView === 'non-passerines';

  return (
    <section className="mx-auto max-w-[1280px]">
      {/* Responsive Section Navigator for Mobile & Desktop */}
      <nav
        aria-label={t.birds.navAria}
        className="mb-6 flex flex-col gap-2 rounded-lg border border-[#D8D2C7] bg-[#F2EFE8] p-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setDirectoryView('all')}
            className={`rounded-md px-3 py-2 text-xs font-medium transition-colors ${
              directoryView === 'all'
                ? 'bg-white font-semibold text-[#1B4332] shadow-xs'
                : 'text-[#4E544E] hover:text-[#1A1D1A]'
            }`}
          >
            {t.birds.viewBoth}
          </button>
          <button
            type="button"
            onClick={() => setDirectoryView('passerines')}
            className={`rounded-md px-3 py-2 text-xs font-medium transition-colors ${
              directoryView === 'passerines'
                ? 'bg-white font-semibold text-[#1B4332] shadow-xs'
                : 'text-[#4E544E] hover:text-[#1A1D1A]'
            }`}
          >
            {t.birds.viewPasserines} ({ALGERIAN_SONGBIRDS.length} · {ALGERIAN_BIRD_FAMILIES.length})
          </button>
          <button
            type="button"
            onClick={() => setDirectoryView('non-passerines')}
            className={`rounded-md px-3 py-2 text-xs font-medium transition-colors ${
              directoryView === 'non-passerines'
                ? 'bg-white font-semibold text-[#1B4332] shadow-xs'
                : 'text-[#4E544E] hover:text-[#1A1D1A]'
            }`}
          >
            {t.birds.viewNonPasserines} ({NON_PASSERINES_META.counts.species})
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => openAddMediaModal(undefined, 'image')}
            className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#1B4332] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#143326]"
          >
            <Camera className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.birds.addPhotoBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => openAddMediaModal(undefined, 'video')}
            className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#9A3412] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#7C2D12]"
          >
            <Video className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.birds.addVideoBtn}</span>
          </button>
          {directoryView === 'all' && (
            <a
              href="#non-passerines-section"
              className="inline-flex items-center justify-center rounded-md border border-[#1B4332]/30 bg-white px-3 py-1.5 text-xs font-semibold text-[#1B4332] transition-colors hover:border-[#1B4332]"
            >
              {t.birds.jumpNonPasserines} ({NON_PASSERINES_META.counts.species})
            </a>
          )}
        </div>
      </nav>

      {showPasserines && (
        <div>
          <div className="mb-5 border-b border-[#E5E0D8] pb-4">
            <p className="mb-1 text-xs font-medium text-[#9A3412]">
              {t.birds.passerinesEyebrow}
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#1A1D1A]">
              {t.birds.passerinesH2} ({ALGERIAN_SONGBIRDS.length} {t.birds.speciesWord} ·{' '}
              {ALGERIAN_BIRD_FAMILIES.length} {t.birds.familiesWord})
            </h2>
            <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#4E544E]">
              {t.birds.passerinesLead}
            </p>
          </div>

      {/* Machine-Translation & Data Fidelity Notice (shown only when Arabic machine notices apply or localized note) */}
      {lang === 'ar' && (
        <div
          role="note"
          className="mb-6 flex items-start gap-3 rounded-lg border border-[#D97706]/40 bg-[#FFFBEB] px-4 py-3 text-xs leading-relaxed text-[#78350F]"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" />
          <div>
            <p className="font-semibold">{t.birds.machineNoticeTitle}</p>
            <p className="mt-0.5 text-[#92400E]">{t.birds.machineNoticeDesc}</p>
          </div>
        </div>
      )}

      {/* Filters Toolbar */}
      <div className="mb-4 grid grid-cols-1 gap-3 rounded-lg border border-[#E4DFD5] bg-white p-4 md:grid-cols-12">
        <div className="relative md:col-span-5">
          <Search className="pointer-events-none absolute top-3 start-3 h-4 w-4 text-[#787E78]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.birds.searchPlaceholder}
            className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] py-2 ps-9 pe-3 text-sm text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
          />
        </div>

        <div className="md:col-span-4">
          <select
            value={familyFilter}
            onChange={(e) => setFamilyFilter(e.target.value)}
            aria-label={t.birds.allFamilies}
            className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm text-[#1A1D1A]"
          >
            <option value="الكل">
              {t.birds.allFamilies} ({ALGERIAN_BIRD_FAMILIES.length} · {ALGERIAN_SONGBIRDS.length})
            </option>
            {ALGERIAN_BIRD_FAMILIES.map((fam) => (
              <option key={fam.key} value={fam.key}>
                {getFamilyLabel(fam.ar, fam.latin)} ({fam.latin}) — {familyCounts[fam.key] || 0}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3">
          <select
            value={occurrenceFilter}
            onChange={(e) => setOccurrenceFilter(e.target.value)}
            aria-label={t.birds.allOccurrences}
            className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm text-[#1A1D1A]"
          >
            <option value="الكل">{t.birds.allOccurrences}</option>
            {OCCURRENCE_OPTIONS.map((occ) => (
              <option key={occ} value={occ}>
                {getOccurrenceLabel(occ)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Live Result Summary */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C635C]">
        <span className="font-mono tabular-nums">
          {t.birds.resultsSummary} {filteredBirds.length} / {ALGERIAN_SONGBIRDS.length}{' '}
          {t.birds.speciesWord} · {groupedByFamily.length} / {ALGERIAN_BIRD_FAMILIES.length}{' '}
          {t.birds.familiesWord}
        </span>
        {(searchQuery || familyFilter !== 'الكل' || occurrenceFilter !== 'الكل') && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setFamilyFilter('الكل');
              setOccurrenceFilter('الكل');
            }}
            className="font-medium text-[#1B4332] hover:underline"
          >
            {t.birds.resetFilters}
          </button>
        )}
      </div>

      {/* Grouped Family Sections (exact record order of 37 families) */}
      <div id="birds-directory-grid-top" />
      {groupedByFamily.length === 0 ? (
        <div className="rounded-lg border border-[#E4DFD5] bg-white p-10 text-center">
          <p className="text-sm font-medium text-[#1A1D1A]">
            {t.birds.noResults}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setFamilyFilter('الكل');
              setOccurrenceFilter('الكل');
            }}
            className="mt-3 rounded-md border border-[#D8D2C7] px-4 py-2 text-xs font-medium text-[#1B4332]"
          >
            {t.birds.showAll}
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {groupedByFamily.map(({ family, birds }) => (
            <div key={family.key} id={`family-${family.key}`}>
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E5E0D8] pb-2">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#1A1D1A]">
                    {getFamilyLabel(family.ar, family.latin)}{' '}
                    <span
                      dir="ltr"
                      className="font-sans text-sm font-normal italic text-[#5C635C]"
                    >
                      ({family.latin})
                    </span>
                  </h3>
                  <p className="text-xs text-[#5C635C]">
                    {t.birds.orderPrefix} {getOrderLabel(family.orderAr, family.orderScientific)} ({family.orderScientific})
                  </p>
                </div>
                <span className="font-mono text-xs text-[#5C635C] tabular-nums">
                  {birds.length} {t.birds.speciesWord}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {birds.map((bird) => (
                  <CatalogBirdCard
                    key={bird.id}
                    bird={bird}
                    userMedia={mediaBySpeciesId[bird.id] || []}
                    onInspect={(selectedBird, idx) =>
                      setInspectedPasserine({
                        bird: selectedBird,
                        initialIndex: idx,
                      })
                    }
                  />
                ))}
              </div>
            </div>
          ))}

          {/* Pagination Controls */}
          <PaginationBar
            currentPage={safeBirdsPage}
            totalPages={totalBirdsPages}
            totalItems={filteredBirds.length}
            pageSize={BIRDS_PAGE_SIZE}
            onPageChange={(p) => {
              setBirdsPage(p);
              const el = document.getElementById('birds-directory-grid-top');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        </div>
      )}
        </div>
      )}

      {showNonPasserines && (
        <NonPasserinesSection
          speciesMedia={speciesMedia}
          onOpenAddMedia={openAddMediaModal}
        />
      )}

      <SpeciesDetailLightboxModal
        subject={inspectedSubject}
        onClose={() => setInspectedPasserine(null)}
        onOpenAddMedia={openAddMediaModal}
        onFilterBySpecies={onFilterBySpecies}
        onSubmitForSpecies={onSubmitForSpecies}
      />

      <AddSpeciesMediaModal
        isOpen={mediaModalState.isOpen}
        initialSpeciesId={mediaModalState.speciesId}
        initialMediaType={mediaModalState.mediaType}
        onClose={() => setMediaModalState((prev) => ({ ...prev, isOpen: false }))}
        onAdded={onSpeciesMediaAdded}
        onBulkMediaUpdated={onRefreshSpeciesMedia}
      />
    </section>
  );
};
