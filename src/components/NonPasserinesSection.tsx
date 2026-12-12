import { ImageOff, Images, Info, Maximize2, Play, ShieldAlert } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import type { SpeciesMediaItem, SpeciesMediaType } from '../types';
import {
  ALGERIAN_NON_PASSERINES,
  GROUPED_NON_PASSERINES,
  NON_PASSERINES_META,
  type NonPasserineBird,
} from '../utils/algerianNonPasserines';
import {
  BirdImageGallery,
  speciesMediaToGalleryImage,
  type BirdGalleryImage,
} from './BirdImageGallery';
import {
  SpeciesDetailLightboxModal,
  type SpeciesLightboxSubject,
} from './SpeciesDetailLightboxModal';

function buildNonPasserineGalleryImages(
  bird: NonPasserineBird,
  userMedia: SpeciesMediaItem[]
): BirdGalleryImage[] {
  const images: BirdGalleryImage[] = [];
  const seenSrcs = new Set<string>();
  const speciesLabel = `${bird.name_ar} — ${bird.name_en} — ${bird.name_fr} (${bird.scientific_name})`;

  const candidateFiles = bird.photo_file ? [bird.photo_file] : [];
  for (const rawPath of candidateFiles) {
    const cleanPath = rawPath.trim().replace(/^\/+/, '');
    if (!cleanPath) continue;
    const src = `/${cleanPath}`;
    if (seenSrcs.has(src)) continue;
    seenSrcs.add(src);
    images.push({
      id: `${bird.record_id}-${images.length + 1}`,
      mediaType: 'image',
      src,
      alt: speciesLabel,
      label: 'أصل موثق (Facebook)',
      attribution: {
        kind: 'facebook-non-passerine',
        creditName: NON_PASSERINES_META.source_account.photo_credit,
        creditUrl: NON_PASSERINES_META.source_account.url,
        postUrl: bird.post_url,
        originalPhotoUrl: bird.photo_url,
        reuseNotice:
          'ترخيص إعادة النشر غير ظاهر في المصدر — مُدرج بإذن المستخدم للمعاينة غير المنشورة فقط.',
      },
    });
  }

  for (const item of userMedia) {
    if (!item.url || seenSrcs.has(item.url)) continue;
    seenSrcs.add(item.url);
    images.push(speciesMediaToGalleryImage(item, speciesLabel));
  }

  return images;
}

const NonPasserineCard: React.FC<{
  bird: NonPasserineBird;
  userMedia: SpeciesMediaItem[];
  onInspect: (bird: NonPasserineBird, initialIndex: number) => void;
}> = ({ bird, userMedia, onInspect }) => {
  const { t, getNonPasserineDisplayName, getOrderLabel } = useLanguage();
  const displayName = getNonPasserineDisplayName(bird);
  const orderLabel = getOrderLabel(bird.order.ar, bird.order.scientific);
  const [imgFailed, setImgFailed] = useState(false);

  const coverSrc = useMemo(() => {
    const firstImg = userMedia.find((m) => m.mediaType === 'image');
    if (firstImg?.url) return firstImg.url;
    if (bird.photo_file) {
      const cleanPath = bird.photo_file.trim().replace(/^\/+/, '');
      if (cleanPath) return `/${cleanPath}`;
    }
    return userMedia[0]?.url || null;
  }, [bird, userMedia]);

  const totalPhotos =
    (bird.photo_file ? 1 : 0) +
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
        <h5 className="truncate text-sm font-bold leading-snug text-[#1A1D1A]" title={displayName}>
          {displayName}
        </h5>
        <p className="mt-1 truncate text-[11px] text-[#4E544E]">
          {t.birds.orderPrefix} {orderLabel}
        </p>
        <p dir="ltr" className="mt-0.5 truncate text-xs italic text-[#5C635C]" title={bird.scientific_name}>
          {bird.scientific_name}
        </p>
      </div>
    </article>
  );
};

export const NonPasserinesSection: React.FC<{
  speciesMedia?: SpeciesMediaItem[];
  onOpenAddMedia?: (speciesId: string, mediaType: SpeciesMediaType) => void;
}> = ({ speciesMedia = [], onOpenAddMedia }) => {
  const { t, getOrderLabel, getFamilyLabel } = useLanguage();
  const [selectedOrder, setSelectedOrder] = useState<string>('الكل');
  const [inspectedBird, setInspectedBird] = useState<{
    bird: NonPasserineBird;
    initialIndex: number;
  } | null>(null);

  const mediaBySpeciesId = useMemo(() => {
    const map: Record<string, SpeciesMediaItem[]> = {};
    for (const item of speciesMedia) {
      if (!map[item.speciesId]) map[item.speciesId] = [];
      map[item.speciesId].push(item);
    }
    return map;
  }, [speciesMedia]);

  const inspectedSubject: SpeciesLightboxSubject | null = useMemo(() => {
    if (!inspectedBird) return null;
    const { bird, initialIndex } = inspectedBird;
    return {
      kind: 'non-passerine',
      bird,
      galleryImages: buildNonPasserineGalleryImages(
        bird,
        mediaBySpeciesId[bird.record_id] || []
      ),
      initialIndex,
    };
  }, [inspectedBird, mediaBySpeciesId]);

  const visibleOrders = useMemo(() => {
    if (selectedOrder === 'الكل') return GROUPED_NON_PASSERINES;
    return GROUPED_NON_PASSERINES.filter(
      (og) => og.order.scientific === selectedOrder
    );
  }, [selectedOrder]);

  return (
    <section
      id="non-passerines-section"
      aria-labelledby="non-passerines-heading"
      className="mt-14 border-t-2 border-[#D8D2C7] pt-10"
    >
      <div className="mb-5 border-b border-[#E5E0D8] pb-4">
        <p className="mb-1 text-xs font-medium text-[#9A3412]">
          {t.birds.nonPassEyebrow}
        </p>
        <h2
          id="non-passerines-heading"
          className="font-serif text-3xl font-bold text-[#1A1D1A]"
        >
          {t.birds.nonPassH2} ({NON_PASSERINES_META.counts.species} {t.birds.speciesWord} ·{' '}
          {NON_PASSERINES_META.counts.orders} {t.birds.ordersWord} · {NON_PASSERINES_META.counts.families}{' '}
          {t.birds.familiesWord})
        </h2>
        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#4E544E]">
          {t.birds.nonPassScope}
        </p>
      </div>

      {/* Explicit Scope, Photo Credit & Unlicensed Reuse Notice */}
      <div className="mb-6 grid grid-cols-1 gap-3 lg:grid-cols-2">
        <div
          role="note"
          className="flex items-start gap-2.5 rounded-lg border border-[#D97706]/40 bg-[#FFFBEB] p-3.5 text-xs leading-relaxed text-[#78350F]"
        >
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" />
          <div>
            <p className="font-semibold">{t.birds.nonPassReuseTitle}</p>
            <p className="mt-0.5 text-[#92400E]">
              {t.birds.nonPassReuseBody}{' '}
              <span className="font-semibold">
                {t.birds.nonPassReuseStrict}
              </span>
            </p>
          </div>
        </div>

        <div
          role="note"
          className="flex items-start gap-2.5 rounded-lg border border-[#D8D2C7] bg-white p-3.5 text-xs leading-relaxed text-[#3C413C]"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1B4332]" />
          <div>
            <p className="font-semibold text-[#1A1D1A]">
              {t.birds.nonPassSourceTitle}
            </p>
            <p className="mt-0.5">
              {t.birds.nonPassSourceAccount}{' '}
              <a
                href={NON_PASSERINES_META.source_account.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#1B4332] hover:underline"
              >
                {NON_PASSERINES_META.source_account.name}
              </a>
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-[#5C635C]">
              {t.birds.nonPassTotalLabel} {ALGERIAN_NON_PASSERINES.length} {t.birds.speciesWord} ·{' '}
              {GROUPED_NON_PASSERINES.length} {t.birds.ordersWord} ·{' '}
              {GROUPED_NON_PASSERINES.reduce((sum, o) => sum + o.families.length, 0)} {t.birds.familiesWord}
            </p>
          </div>
        </div>
      </div>

      {/* Responsive Order Filter inside Non-Passerines */}
      <div className="mb-6 flex flex-wrap items-center gap-2 rounded-lg border border-[#E4DFD5] bg-white p-3">
        <span className="text-xs font-semibold text-[#4E544E]">{t.birds.filterByOrder}</span>
        <button
          type="button"
          onClick={() => setSelectedOrder('الكل')}
          className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
            selectedOrder === 'الكل'
              ? 'bg-[#1B4332] text-white'
              : 'border border-[#D8D2C7] bg-[#FAF9F6] text-[#1A1D1A] hover:border-[#1B4332]'
          }`}
        >
          {t.birds.allOrders} ({NON_PASSERINES_META.counts.orders})
        </button>
        {GROUPED_NON_PASSERINES.map((og) => (
          <button
            key={og.order.scientific}
            type="button"
            onClick={() => setSelectedOrder(og.order.scientific)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              selectedOrder === og.order.scientific
                ? 'bg-[#1B4332] text-white'
                : 'border border-[#D8D2C7] bg-[#FAF9F6] text-[#1A1D1A] hover:border-[#1B4332]'
            }`}
          >
            {getOrderLabel(og.order.ar, og.order.scientific)} ({og.order.scientific})
          </button>
        ))}
      </div>

      {/* Hierarchical Display: Order -> Family -> Species */}
      <div className="space-y-10">
        {visibleOrders.map((orderGroup) => {
          const orderSpeciesCount = orderGroup.families.reduce(
            (sum, fg) => sum + fg.birds.length,
            0
          );
          return (
            <div
              key={orderGroup.order.scientific}
              className="rounded-lg border border-[#E4DFD5] bg-[#FAF9F6]/60 p-4 sm:p-5"
            >
              {/* Order Header */}
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D8D2C7] pb-3">
                <h3 className="font-serif text-2xl font-bold text-[#1B4332]">
                  {t.birds.orderHeadingPrefix} {getOrderLabel(orderGroup.order.ar, orderGroup.order.scientific)}{' '}
                  <span
                    dir="ltr"
                    className="font-sans text-sm font-normal italic text-[#5C635C]"
                  >
                    ({orderGroup.order.scientific})
                  </span>
                </h3>
                <span className="font-mono text-xs text-[#5C635C] tabular-nums">
                  {orderGroup.families.length} {t.birds.familiesWord} · {orderSpeciesCount} {t.birds.speciesWord}
                </span>
              </div>

              {/* Families inside Order */}
              <div className="space-y-8">
                {orderGroup.families.map((familyGroup) => (
                  <div key={familyGroup.family.scientific}>
                    <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E5E0D8] pb-2">
                      <h4 className="font-serif text-lg font-bold text-[#1A1D1A]">
                        {t.birds.familyHeadingPrefix} {getFamilyLabel(familyGroup.family.ar, familyGroup.family.scientific)}{' '}
                        <span
                          dir="ltr"
                          className="font-sans text-xs font-normal italic text-[#5C635C]"
                        >
                          ({familyGroup.family.scientific})
                        </span>
                      </h4>
                      <span className="font-mono text-xs text-[#5C635C] tabular-nums">
                        {familyGroup.birds.length} {t.birds.speciesWord}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                      {familyGroup.birds.map((bird) => (
                        <NonPasserineCard
                          key={bird.record_id}
                          bird={bird}
                          userMedia={mediaBySpeciesId[bird.record_id] || []}
                          onInspect={(selectedBird, idx) =>
                            setInspectedBird({
                              bird: selectedBird,
                              initialIndex: idx,
                            })
                          }
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <SpeciesDetailLightboxModal
        subject={inspectedSubject}
        onClose={() => setInspectedBird(null)}
        onOpenAddMedia={(speciesId, mediaType) =>
          onOpenAddMedia?.(speciesId, mediaType)
        }
      />
    </section>
  );
};
