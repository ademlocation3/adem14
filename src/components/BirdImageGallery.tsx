import {
  Camera,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Film,
  ImageOff,
  Images,
  Maximize2,
  Play,
  Video,
} from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import type { SpeciesMediaItem } from '../types';

export type BirdGalleryAttribution =
  | {
      kind: 'wikimedia';
      author: string;
      license: string | null;
      licenseUrl: string | null;
      pageUrl: string | null;
    }
  | {
      kind: 'archive-local';
      note: string;
    }
  | {
      kind: 'facebook-non-passerine';
      creditName: string;
      creditUrl: string;
      postUrl: string;
      originalPhotoUrl: string;
      reuseNotice: string;
    }
  | {
      kind: 'user-contribution';
      author: string;
      license: string;
      licenseUrl?: string;
      titleAr?: string;
      wilayaOrLocation?: string;
      externalUrl?: string;
      originalImageUrl?: string;
      commonsPageUrl?: string;
      width?: number;
      height?: number;
      sourceType?: 'user' | 'commons-bulk' | 'youtube-import';
      youtubeChannelUrl?: string;
      createdAt: string;
    };

export interface BirdGalleryImage {
  id: string;
  mediaType?: 'image' | 'video';
  src: string;
  embedUrl?: string;
  thumbnailUrl?: string;
  alt: string;
  label: string;
  referrerPolicy?: React.HTMLAttributeReferrerPolicy;
  attribution: BirdGalleryAttribution;
}

export type BirdGalleryMedia = BirdGalleryImage;

export function speciesMediaToGalleryImage(
  item: SpeciesMediaItem,
  speciesLabel: string,
  labels?: {
    commonsImported?: string;
    contributedVideo?: string;
    contributedPhoto?: string;
  }
): BirdGalleryImage {
  const isVideo = item.mediaType === 'video';
  const isExternal =
    item.url.startsWith('https://') || item.url.startsWith('http://');
  const isBulkCommons = item.sourceType === 'commons-bulk';
  const isYoutubeImport = item.sourceType === 'youtube-import';
  return {
    id: item.id,
    mediaType: item.mediaType,
    src: item.url,
    embedUrl: item.embedUrl,
    thumbnailUrl: item.thumbnailUrl,
    alt: item.titleAr
      ? `${speciesLabel} — ${item.titleAr}`
      : `${speciesLabel} — ${item.author}`,
    label: isBulkCommons
      ? labels?.commonsImported || 'Wikimedia Commons'
      : isYoutubeImport
        ? item.durationText
          ? `YouTube · ${item.durationText}`
          : 'YouTube'
        : isVideo
          ? labels?.contributedVideo || 'فيديو مساهمة'
          : labels?.contributedPhoto || 'صورة مساهمة',
    referrerPolicy: isExternal ? 'no-referrer' : undefined,
    attribution: {
      kind: 'user-contribution',
      author: item.author,
      license: item.license,
      licenseUrl: item.licenseUrl,
      titleAr: item.titleAr || undefined,
      wilayaOrLocation: item.wilayaOrLocation || undefined,
      externalUrl: isExternal ? item.url : undefined,
      originalImageUrl: item.originalImageUrl,
      commonsPageUrl: item.commonsPageUrl,
      width: item.width,
      height: item.height,
      sourceType: item.sourceType,
      youtubeChannelUrl: item.youtubeChannelUrl,
      createdAt: item.createdAt,
    },
  };
}

interface BirdImageGalleryProps {
  speciesTitle: string;
  images: BirdGalleryImage[];
  emptyStatusText?: string;
  compact?: boolean;
  initialIndex?: number;
  onImageClick?: (activeIndex: number) => void;
  onAddPhoto?: () => void;
  onAddVideo?: () => void;
}

export const BirdImageGallery: React.FC<BirdImageGalleryProps> = ({
  speciesTitle,
  images,
  emptyStatusText,
  compact = false,
  initialIndex = 0,
  onImageClick,
  onAddPhoto,
  onAddVideo,
}) => {
  const { lang, isRtl, t, getWilayaLabel } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const prevIdsRef = useRef<Set<string> | null>(null);

  useEffect(() => {
    setActiveIndex(initialIndex);
  }, [initialIndex]);

  // When a new photo or video is added to this species while mounted, focus that item immediately
  useEffect(() => {
    const currentIds = new Set(images.map((i) => i.id));
    if (prevIdsRef.current !== null && images.length > prevIdsRef.current.size) {
      const addedIdx = images.findIndex((i) => !prevIdsRef.current!.has(i.id));
      if (addedIdx >= 0) {
        setActiveIndex(addedIdx);
      }
    }
    prevIdsRef.current = currentIds;
  }, [images]);

  const totalItems = images.length;
  const safeIndex =
    totalItems > 0 ? Math.min(activeIndex, totalItems - 1) : 0;
  const activeItem = totalItems > 0 ? images[safeIndex] : null;
  const activeKind = activeItem?.mediaType === 'video' ? 'video' : 'image';
  const isCurrentFailed = activeItem ? Boolean(failedSrcs[activeItem.src]) : false;

  const photoCount = images.filter((i) => i.mediaType !== 'video').length;
  const videoCount = images.filter((i) => i.mediaType === 'video').length;

  const markFailed = (src: string) => {
    setFailedSrcs((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  const retryImage = (src: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setFailedSrcs((prev) => {
      const next = { ...prev };
      delete next[src];
      return next;
    });
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (totalItems <= 1) return;
    setActiveIndex((prev) => (prev - 1 + totalItems) % totalItems);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (totalItems <= 1) return;
    setActiveIndex((prev) => (prev + 1) % totalItems);
  };

  const formatPhotoCount = (count: number) => {
    if (count === 0) return t.gallery.zeroPhotos;
    if (count === 1) return t.gallery.photoSingular;
    if (count === 2 && lang === 'ar') return t.gallery.photoDual;
    return `${count} ${t.gallery.photoPlural}`;
  };

  const countLabel =
    videoCount > 0 && photoCount > 0
      ? `${formatPhotoCount(photoCount)} · ${videoCount} ${t.gallery.videoUnit}`
      : videoCount > 0
        ? `${videoCount} ${t.gallery.videoUnit}`
        : formatPhotoCount(photoCount);

  return (
    <div className="border-b border-[#E4DFD5] bg-[#FAF9F6]">
      {/* Main Media Viewport (Image or Video) */}
      <div className={`relative ${compact ? 'bg-[#F2EFE8]' : 'bg-[#141614]'}`}>
        {activeItem && !isCurrentFailed ? (
          activeKind === 'video' ? (
            compact ? (
              <button
                type="button"
                onClick={() => onImageClick?.(safeIndex)}
                aria-label={`${t.gallery.detailsBtn}: ${speciesTitle}`}
                className="group relative flex aspect-[4/3] w-full cursor-pointer items-center justify-center overflow-hidden bg-[#1A1D1A] text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332]"
              >
                {activeItem.thumbnailUrl ? (
                  <img
                    src={activeItem.thumbnailUrl}
                    alt={activeItem.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover opacity-80 transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#1A1D1A]" />
                )}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-black/35 p-2 text-center transition-colors group-hover:bg-black/50">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#9A3412] text-white shadow-md transition-transform group-hover:scale-110">
                    <Play className="h-5 w-5 fill-current ms-0.5" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-semibold text-white/90">
                    {t.gallery.detailsBtn}
                  </span>
                </div>
              </button>
            ) : activeItem.embedUrl ? (
              <iframe
                src={activeItem.embedUrl}
                title={activeItem.alt}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="aspect-[16/10] max-h-[58vh] w-full border-0 bg-black"
              />
            ) : (
              <video
                key={activeItem.src}
                src={activeItem.src}
                controls
                playsInline
                preload="metadata"
                aria-label={activeItem.alt}
                onError={() => markFailed(activeItem.src)}
                className="aspect-[16/10] max-h-[58vh] w-full bg-black object-contain"
              />
            )
          ) : onImageClick ? (
            <button
              type="button"
              onClick={() => onImageClick(safeIndex)}
              aria-label={`${t.gallery.detailsBtn}: ${speciesTitle}`}
              className="group relative block w-full cursor-pointer overflow-hidden text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332]"
            >
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                loading="lazy"
                decoding="async"
                referrerPolicy={activeItem.referrerPolicy}
                onError={() => markFailed(activeItem.src)}
                className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="pointer-events-none absolute bottom-2 end-2 inline-flex items-center gap-1 rounded bg-[#1A1D1A]/75 px-2 py-0.5 text-[10px] font-medium text-white opacity-85 transition-opacity group-hover:bg-[#1B4332] group-hover:opacity-100">
                <Maximize2 className="h-3 w-3" aria-hidden="true" />
                <span>{t.gallery.detailsBtn}</span>
              </span>
            </button>
          ) : (
            <img
              src={activeItem.src}
              alt={activeItem.alt}
              loading="lazy"
              decoding="async"
              referrerPolicy={activeItem.referrerPolicy}
              onError={() => markFailed(activeItem.src)}
              className={
                compact
                  ? 'aspect-[4/3] w-full object-cover'
                  : 'max-h-[58vh] w-full object-contain'
              }
            />
          )
        ) : onImageClick ? (
          <button
            type="button"
            onClick={() => onImageClick(safeIndex)}
            aria-label={`${t.gallery.detailsBtn}: ${speciesTitle}`}
            className="flex aspect-[4/3] w-full cursor-pointer flex-col items-center justify-center gap-1.5 bg-[#F2EFE8] p-4 text-center transition-colors hover:bg-[#EAE5DA]"
          >
            <ImageOff className="h-5 w-5 text-[#787E78]" aria-hidden="true" />
            <p className="text-[11px] font-semibold text-[#3C413C]">
              {activeItem && isCurrentFailed
                ? activeKind === 'video'
                  ? t.gallery.videoLoadErr
                  : t.gallery.imageLoadErr
                : t.gallery.noImageShort}
            </p>
            {activeItem && isCurrentFailed && (
              <button
                type="button"
                onClick={(e) => retryImage(activeItem.src, e)}
                className="mt-1 rounded bg-[#1B4332] px-2.5 py-1 text-[10px] font-semibold text-white hover:bg-[#143326]"
              >
                إعادة المحاولة
              </button>
            )}
            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#1B4332]">
              <Maximize2 className="h-3 w-3" aria-hidden="true" />
              <span>{t.gallery.clickForDetails}</span>
            </span>
          </button>
        ) : (
          <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 bg-[#F2EFE8] p-4 text-center">
            <ImageOff className="h-6 w-6 text-[#787E78]" aria-hidden="true" />
            <p className="text-xs font-semibold text-[#3C413C]">
              {activeItem && isCurrentFailed
                ? activeKind === 'video'
                  ? t.gallery.noVideoPlayback
                  : t.gallery.noImageDirect
                : t.gallery.noLicensedPhoto}
            </p>
            <p className="max-w-xs text-[11px] leading-relaxed text-[#5C635C]">
              {activeItem && isCurrentFailed
                ? activeItem.label
                : emptyStatusText || t.gallery.noPhotoAvail}
            </p>
            {activeItem && isCurrentFailed && (
              <button
                type="button"
                onClick={(e) => retryImage(activeItem.src, e)}
                className="mt-1 rounded bg-[#1B4332] px-2.5 py-1 text-[10px] font-semibold text-white hover:bg-[#143326]"
              >
                إعادة المحاولة
              </button>
            )}
          </div>
        )}

        {/* Top Media Count & Index Overlay */}
        <div className="pointer-events-none absolute top-2 right-2 left-2 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded bg-[#1A1D1A]/75 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-xs">
            {videoCount > 0 && photoCount === 0 ? (
              <Film className="h-3 w-3" aria-hidden="true" />
            ) : (
              <Images className="h-3 w-3" aria-hidden="true" />
            )}
            <span className="tabular-nums">{countLabel}</span>
          </span>

          {totalItems > 0 && activeItem && (
            <span
              dir="ltr"
              className="rounded bg-[#1A1D1A]/75 px-2 py-0.5 font-mono text-[10px] font-semibold text-white tabular-nums backdrop-blur-xs"
            >
              {safeIndex + 1} / {totalItems}
            </span>
          )}
        </div>

        {/* If video is playing on compact card, provide an explicit button to inspect species details */}
        {compact && activeKind === 'video' && onImageClick && (
          <button
            type="button"
            onClick={() => onImageClick(safeIndex)}
            className="absolute bottom-2 end-2 inline-flex items-center gap-1 rounded bg-[#1A1D1A]/80 px-2 py-0.5 text-[10px] font-medium text-white hover:bg-[#1B4332]"
          >
            <Maximize2 className="h-3 w-3" aria-hidden="true" />
            <span>{t.gallery.detailsBtn}</span>
          </button>
        )}

        {/* Prev / Next Gallery Arrows when multiple media items are available */}
        {totalItems > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`${t.gallery.prevMediaAria} — ${speciesTitle}`}
              className="absolute top-1/2 start-1.5 -translate-y-1/2 rounded-full border border-white/40 bg-[#1A1D1A]/70 p-1 text-white transition-colors hover:bg-[#1B4332]"
            >
              {isRtl ? (
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={`${t.gallery.nextMediaAria} — ${speciesTitle}`}
              className="absolute top-1/2 end-1.5 -translate-y-1/2 rounded-full border border-white/40 bg-[#1A1D1A]/70 p-1 text-white transition-colors hover:bg-[#1B4332]"
            >
              {isRtl ? (
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </>
        )}
      </div>

      {/* Browsable Thumbnails Strip */}
      {totalItems > 0 && (!compact || totalItems > 1) && (
        <div
          className={`border-t border-[#E4DFD5] bg-white ${
            compact ? 'px-2 py-1.5' : 'px-3 py-2'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            {(() => {
              const MAX_VISIBLE_THUMBS = 10;
              let startIdx = 0;
              let endIdx = totalItems;
              if (totalItems > MAX_VISIBLE_THUMBS) {
                const half = Math.floor(MAX_VISIBLE_THUMBS / 2);
                startIdx = Math.max(0, Math.min(safeIndex - half, totalItems - MAX_VISIBLE_THUMBS));
                endIdx = Math.min(totalItems, startIdx + MAX_VISIBLE_THUMBS);
              }
              const visibleThumbs = images.slice(startIdx, endIdx);
              return (
                <div
                  className="flex flex-wrap items-center gap-1"
                  role="group"
                  aria-label={`معرض صور وفيديو ${speciesTitle}`}
                >
                  {visibleThumbs.map((item, offset) => {
                    const idx = startIdx + offset;
                    const isSelected = idx === safeIndex;
                    const isVideo = item.mediaType === 'video';
                    const isThumbFailed = Boolean(failedSrcs[item.src]);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`عرض ${isVideo ? 'الفيديو' : 'الصورة'} ${idx + 1} من ${totalItems}: ${item.label}`}
                        aria-pressed={isSelected}
                        title={item.label}
                        className={`relative overflow-hidden rounded border transition-all ${
                          compact ? 'h-7 w-10' : 'h-11 w-16'
                        } ${
                          isSelected
                            ? 'border-[#1B4332] ring-2 ring-[#1B4332]/25'
                            : 'border-[#D8D2C7] opacity-75 hover:border-[#8D8678] hover:opacity-100'
                        }`}
                      >
                        {isVideo ? (
                          <span className="flex h-full w-full flex-col items-center justify-center bg-[#1A1D1A] text-white">
                            <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                          </span>
                        ) : !isThumbFailed ? (
                          <img
                            src={item.src}
                            alt={`${speciesTitle} — صورة مصغرة ${idx + 1}: ${item.label}`}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy={item.referrerPolicy}
                            onError={() => markFailed(item.src)}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <span className="flex h-full w-full items-center justify-center bg-[#F2EFE8] text-[#787E78]">
                            <ImageOff className="h-3 w-3" aria-hidden="true" />
                          </span>
                        )}
                        {!compact && (
                          <span
                            dir="ltr"
                            className="absolute bottom-0.5 left-0.5 rounded bg-[#1A1D1A]/75 px-1 font-mono text-[9px] leading-tight text-white tabular-nums"
                          >
                            {idx + 1}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              );
            })()}

            {!compact && (
              <div className="flex max-w-full flex-wrap items-center gap-2">
                {totalItems > 1 && totalItems <= 16 && (
                  <div className="flex max-w-full flex-wrap items-center gap-1" aria-label="مؤشرات المعرض">
                    {images.map((item, idx) => (
                      <button
                        key={`dot-${item.id}`}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`الانتقال إلى العنصر ${idx + 1}`}
                        className={`h-2 rounded-full transition-all ${
                          idx === safeIndex
                            ? 'w-4 bg-[#1B4332]'
                            : 'w-2 bg-[#D8D2C7] hover:bg-[#9CA39C]'
                        }`}
                      />
                    ))}
                  </div>
                )}
                <span className="text-[10px] font-medium text-[#5C635C]">
                  {activeItem?.label}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Full Attribution & Quick Add Bars ONLY in Lightbox / Detailed View */}
      {!compact && (
        <>
          {(onAddPhoto || onAddVideo) && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E4DFD5] bg-[#F6F3EC] px-3 py-1.5">
              <span className="text-[10px] font-medium text-[#5C635C]">
                {t.gallery.enrichLabel}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {onAddPhoto && (
                  <button
                    type="button"
                    onClick={onAddPhoto}
                    className="inline-flex items-center gap-1 rounded border border-[#D8D2C7] bg-white px-2 py-1 text-[10px] font-semibold text-[#1B4332] transition-colors hover:border-[#1B4332] hover:bg-[#1B4332] hover:text-white"
                  >
                    <Camera className="h-3 w-3" aria-hidden="true" />
                    <span>{t.gallery.addPhoto}</span>
                  </button>
                )}
                {onAddVideo && (
                  <button
                    type="button"
                    onClick={onAddVideo}
                    className="inline-flex items-center gap-1 rounded border border-[#D8D2C7] bg-white px-2 py-1 text-[10px] font-semibold text-[#9A3412] transition-colors hover:border-[#9A3412] hover:bg-[#9A3412] hover:text-white"
                  >
                    <Video className="h-3 w-3" aria-hidden="true" />
                    <span>{t.gallery.addVideo}</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Media Attribution Bar (matched to currently displayed photo/video) */}
          <div className="border-t border-[#E4DFD5] bg-[#FAF9F6] px-3.5 py-2 text-[11px] leading-relaxed text-[#4E544E]">
        {!activeItem ? (
          <p className="text-[#5C635C]">
            <span className="text-[#6D736D]">{t.gallery.photoStatusLabel} </span>
            <span>{emptyStatusText || t.gallery.noPhotoAvail}</span>
          </p>
        ) : activeItem.attribution.kind === 'wikimedia' ? (
          <div className="space-y-0.5">
            <p className="truncate">
              <span className="text-[#6D736D]">{t.gallery.authorLabel} </span>
              <span className="font-medium text-[#1A1D1A]">
                {activeItem.attribution.author}
              </span>
            </p>
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5">
              <span>
                <span className="text-[#6D736D]">{t.gallery.licenseLabel} </span>
                {activeItem.attribution.licenseUrl ? (
                  <a
                    href={activeItem.attribution.licenseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#1B4332] underline-offset-2 hover:underline"
                  >
                    {activeItem.attribution.license}
                  </a>
                ) : (
                  <span className="font-medium text-[#1A1D1A]">
                    {activeItem.attribution.license}
                  </span>
                )}
              </span>
              {activeItem.attribution.pageUrl && (
                <a
                  href={activeItem.attribution.pageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#1B4332] hover:underline"
                >
                  <span>{t.gallery.commonsPage}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        ) : activeItem.attribution.kind === 'archive-local' ? (
          <p className="text-[#5C635C]">
            <span className="text-[#6D736D]">{t.gallery.attributionLabel} </span>
            <span>{activeItem.attribution.note}</span>
          </p>
        ) : activeItem.attribution.kind === 'user-contribution' ? (
          <div className="space-y-1">
            {activeItem.attribution.titleAr && (
              <p className="truncate font-medium text-[#1A1D1A]" title={activeItem.attribution.titleAr}>
                {activeItem.attribution.titleAr}
              </p>
            )}
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5">
              <span className="truncate">
                <span className="text-[#6D736D]">
                  {activeItem.attribution.sourceType === 'commons-bulk'
                    ? `${t.gallery.photographerLabel} `
                    : `${t.gallery.contributorLabel} `}
                </span>
                <span className="font-medium text-[#1A1D1A]">
                  {activeItem.attribution.author}
                </span>
                {activeItem.attribution.wilayaOrLocation
                  ? ` · ${getWilayaLabel(activeItem.attribution.wilayaOrLocation)}`
                  : ''}
              </span>
              <span>
                <span className="text-[#6D736D]">{t.gallery.licenseLabel} </span>
                {activeItem.attribution.licenseUrl ? (
                  <a
                    href={activeItem.attribution.licenseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#1B4332] underline-offset-2 hover:underline"
                  >
                    {activeItem.attribution.license}
                  </a>
                ) : (
                  <span className="text-[#5C635C]">
                    {activeItem.attribution.license}
                  </span>
                )}
              </span>
            </div>
            {(activeItem.attribution.width && activeItem.attribution.height) ||
            activeItem.attribution.commonsPageUrl ||
            activeItem.attribution.youtubeChannelUrl ||
            activeItem.attribution.originalImageUrl ||
            activeItem.attribution.externalUrl ? (
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 text-[10px]">
                {activeItem.attribution.width && activeItem.attribution.height ? (
                  <span dir="ltr" className="font-mono text-[#5C635C] tabular-nums">
                    {activeItem.attribution.width} × {activeItem.attribution.height} px
                  </span>
                ) : (
                  <span />
                )}
                <div className="flex flex-wrap items-center gap-3">
                  {activeItem.attribution.youtubeChannelUrl && (
                    <a
                      href={activeItem.attribution.youtubeChannelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#9A3412] hover:underline"
                    >
                      <span>{activeItem.attribution.author} (YouTube)</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  {activeItem.attribution.commonsPageUrl && (
                    <a
                      href={activeItem.attribution.commonsPageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#1B4332] hover:underline"
                    >
                      <span>{t.gallery.commonsPage}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  {(activeItem.attribution.originalImageUrl ||
                    activeItem.attribution.externalUrl) && (
                    <a
                      href={
                        activeItem.attribution.originalImageUrl ||
                        activeItem.attribution.externalUrl
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#5C635C] hover:text-[#1B4332] hover:underline"
                    >
                      <span>
                        {activeItem.mediaType === 'video'
                          ? 'YouTube'
                          : t.gallery.originalImage}
                      </span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            ) : null}
          </div>
        ) : (
          <div className="space-y-1">
            <p>
              <span className="text-[#6D736D]">{t.gallery.photoOwnerLabel} </span>
              <a
                href={activeItem.attribution.creditUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#1B4332] hover:underline"
              >
                {activeItem.attribution.creditName}
              </a>
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <a
                href={activeItem.attribution.postUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#1B4332] hover:underline"
              >
                <span>{t.gallery.fbPost}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={activeItem.attribution.originalPhotoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#5C635C] hover:text-[#1B4332] hover:underline"
              >
                <span>{t.gallery.fbOriginalUrl}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <p className="text-[10px] text-[#78350F]">
              {activeItem.attribution.reuseNotice}
            </p>
          </div>
        )}
          </div>
        </>
      )}
    </div>
  );
};
