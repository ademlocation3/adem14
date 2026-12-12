import { ArrowUpLeft, ExternalLink, Plus, X } from 'lucide-react';
import React, { useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import type { SpeciesKey, SpeciesMediaType } from '../types';
import type { NonPasserineBird } from '../utils/algerianNonPasserines';
import type { AlgerianSongbird } from '../utils/algerianSongbirds';
import { BirdImageGallery, type BirdGalleryImage } from './BirdImageGallery';

export type SpeciesLightboxSubject =
  | {
      kind: 'passerine';
      bird: AlgerianSongbird;
      galleryImages: BirdGalleryImage[];
      recCount: number;
      initialIndex: number;
    }
  | {
      kind: 'non-passerine';
      bird: NonPasserineBird;
      galleryImages: BirdGalleryImage[];
      initialIndex: number;
    };

interface SpeciesDetailLightboxModalProps {
  subject: SpeciesLightboxSubject | null;
  onClose: () => void;
  onOpenAddMedia: (speciesId: string, mediaType: SpeciesMediaType) => void;
  onFilterBySpecies?: (speciesKey: SpeciesKey) => void;
  onSubmitForSpecies?: (speciesKey: SpeciesKey) => void;
}

export const SpeciesDetailLightboxModal: React.FC<SpeciesDetailLightboxModalProps> = ({
  subject,
  onClose,
  onOpenAddMedia,
  onFilterBySpecies,
  onSubmitForSpecies,
}) => {
  const {
    t,
    getPasserineDisplayName,
    getNonPasserineDisplayName,
  } = useLanguage();

  useEffect(() => {
    if (!subject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [subject, onClose]);

  if (!subject) return null;

  const isPasserine = subject.kind === 'passerine';
  const speciesId = isPasserine ? subject.bird.id : subject.bird.record_id;
  const titleDisplay = isPasserine
    ? getPasserineDisplayName(subject.bird)
    : getNonPasserineDisplayName(subject.bird);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 sm:p-5 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="species-detail-lightbox-title"
      onClick={onClose}
    >
      <div
        className="max-h-[94vh] w-full max-w-5xl overflow-y-auto rounded-lg border border-[#D8D2C7] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[#E5E0D8] bg-[#FAF9F6] px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                dir="ltr"
                className="rounded border border-[#D8D2C7] bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-[#1B4332] tabular-nums"
              >
                {speciesId}
              </span>
              <h3
                id="species-detail-lightbox-title"
                className="truncate font-serif text-xl font-bold text-[#1A1D1A]"
              >
                {titleDisplay}
              </h3>
              <span dir="ltr" className="text-xs italic text-[#5C635C]">
                {isPasserine
                  ? subject.bird.scientificName
                  : subject.bird.scientific_name}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.lightbox.closeAria}
            className="shrink-0 rounded-md border border-[#D8D2C7] bg-white p-1.5 text-[#4E544E] hover:border-[#1A1D1A] hover:text-[#1A1D1A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 2-Column Browser: Media Stage + Full Taxonomic & Biological Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Media Stage */}
          <div className="border-b border-[#E4DFD5] lg:col-span-7 lg:border-b-0 lg:border-e">
            <BirdImageGallery
              speciesTitle={titleDisplay}
              images={subject.galleryImages}
              compact={false}
              initialIndex={subject.initialIndex}
              emptyStatusText={t.birds.noPhotoAttached}
              onAddPhoto={() => onOpenAddMedia(speciesId, 'image')}
              onAddVideo={() => onOpenAddMedia(speciesId, 'video')}
            />
          </div>

          {/* Full Species Details */}
          <div className="p-4 sm:p-5 lg:col-span-5">
            {isPasserine ? (
              <PasserineDetailsBody
                bird={subject.bird}
                recCount={subject.recCount}
                onFilterBySpecies={onFilterBySpecies}
                onSubmitForSpecies={onSubmitForSpecies}
                onClose={onClose}
              />
            ) : (
              <NonPasserineDetailsBody bird={subject.bird} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const PasserineDetailsBody: React.FC<{
  bird: AlgerianSongbird;
  recCount: number;
  onFilterBySpecies?: (speciesKey: SpeciesKey) => void;
  onSubmitForSpecies?: (speciesKey: SpeciesKey) => void;
  onClose: () => void;
}> = ({ bird, recCount, onFilterBySpecies, onSubmitForSpecies, onClose }) => {
  const { lang, t, getOccurrenceLabel, getOrderLabel, getFamilyLabel } = useLanguage();
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span className="font-medium text-[#4E544E]">
          {getOccurrenceLabel(bird.occurrenceInAlgeria)}
          {bird.checklistStatus ? (
            <span dir="ltr" className="ms-1 font-mono text-[10px] text-[#6D736D]">
              ({bird.checklistStatus})
            </span>
          ) : null}
        </span>
        {lang === 'ar' && (
          <span className="text-[#9A3412]">{bird.commonNameArabicStatus}</span>
        )}
      </div>

      <div className="space-y-0.5">
        <p dir="ltr" className="text-xs font-medium text-[#3C413C]">
          EN: {bird.commonNameEnglish}
        </p>
        <p dir="ltr" className="text-xs italic text-[#5C635C]">
          {bird.scientificName}
        </p>
        {bird.localDzName && (
          <p className="pt-1 text-xs font-medium text-[#1B4332]">
            {t.lightbox.localDzLabel} {bird.localDzName}
          </p>
        )}
      </div>

      <dl className="grid grid-cols-2 gap-x-3 gap-y-2 rounded-md border border-[#EEEAE2] bg-[#FAF9F6] p-3 text-[11px]">
        <div>
          <dt className="text-[#6D736D]">{t.lightbox.orderLabel}</dt>
          <dd className="font-medium text-[#1A1D1A]">
            {getOrderLabel(bird.orderAr, bird.orderScientific)}{' '}
            <span dir="ltr" className="block font-mono text-[10px] text-[#5C635C]">
              {bird.orderScientific}
            </span>
          </dd>
        </div>
        <div>
          <dt className="text-[#6D736D]">{t.lightbox.familyLabel}</dt>
          <dd className="font-medium text-[#1A1D1A]">
            {getFamilyLabel(bird.familyAr, bird.familyLatin)}{' '}
            <span dir="ltr" className="block font-mono text-[10px] text-[#5C635C]">
              {bird.familyLatin}
            </span>
          </dd>
        </div>
        <div>
          <dt className="text-[#6D736D]">{t.lightbox.genusLabel}</dt>
          <dd dir="ltr" className="font-mono text-[#1A1D1A]">
            {bird.genus}
          </dd>
        </div>
        <div>
          <dt className="text-[#6D736D]">{t.lightbox.speciesLabel}</dt>
          <dd dir="ltr" className="font-mono text-[#1A1D1A]">
            {bird.species}
          </dd>
        </div>
      </dl>

      <div className="rounded border border-[#E5E0D8] bg-[#FAF9F6] px-3 py-2 text-[11px]">
        <span className="text-[#6D736D]">{t.lightbox.iucnLabel} </span>
        {bird.globalConservationCode && bird.globalConservationCode.trim() ? (
          <span className="font-semibold text-[#9A3412]">
            <span dir="ltr" className="font-mono">
              {bird.globalConservationCode}
            </span>
            {lang === 'ar' &&
            bird.globalConservationLabel &&
            !bird.globalConservationLabel.includes('لم يُذكر ضمن الأنواع المهددة')
              ? ` — ${bird.globalConservationLabel}`
              : ''}
          </span>
        ) : (
          <span className="text-[#4E544E]">{t.lightbox.iucnUnspecified}</span>
        )}
      </div>

      <div className="border-t border-[#EEEAE2] pt-2.5">
        {lang === 'ar' && (
          <p className="text-xs leading-relaxed text-[#3C413C]">
            {bird.shortDescriptionArabic}
          </p>
        )}
        <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px]">
          {bird.descriptionSource && (
            <a
              href={bird.descriptionSource}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#1B4332] hover:underline"
            >
              <span>{t.lightbox.descSource}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
          {bird.checklistSource && (
            <a
              href={bird.checklistSource}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#5C635C] hover:text-[#1B4332] hover:underline"
            >
              <span>{t.lightbox.checklistSource}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>

      {(onFilterBySpecies || onSubmitForSpecies) && (
        <div className="border-t border-[#EEEAE2] pt-3">
          <div className="mb-2 flex items-center justify-between text-[11px] text-[#5C635C]">
            <span>
              {bird.typicalFreqKhz ? (
                <span dir="ltr" className="font-mono tabular-nums">
                  {bird.typicalFreqKhz}
                </span>
              ) : (
                <span dir="ltr" className="font-mono">
                  {bird.id}
                </span>
              )}
            </span>
            <span className="font-mono tabular-nums">
              {recCount} {t.lightbox.recordingsCount}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            {onFilterBySpecies && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onFilterBySpecies(bird.key);
                }}
                className="inline-flex flex-1 items-center justify-center gap-1 rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-2.5 py-1.5 text-xs font-medium text-[#1A1D1A] hover:border-[#1B4332] hover:text-[#1B4332]"
              >
                <span>{t.lightbox.speciesRecordingsBtn}</span>
                <ArrowUpLeft className="h-3.5 w-3.5" />
              </button>
            )}
            {onSubmitForSpecies && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSubmitForSpecies(bird.key);
                }}
                className="inline-flex items-center gap-1 rounded-md bg-[#1B4332] px-2.5 py-1.5 text-xs font-medium text-white hover:bg-[#143326]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{t.lightbox.submitAudioBtn}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const NonPasserineDetailsBody: React.FC<{ bird: NonPasserineBird }> = ({
  bird,
}) => {
  const { lang, t, getOrderLabel, getFamilyLabel } = useLanguage();
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-[11px] text-[#6D736D]">
        <span className="font-mono tabular-nums">
          {t.lightbox.seriesLabel}{bird.series_no}
        </span>
      </div>

      <div className="space-y-0.5 text-xs">
        <p dir="ltr" className="font-medium text-[#3C413C]">
          EN: {bird.name_en}
        </p>
        <p dir="ltr" className="text-[#4E544E]">
          FR: {bird.name_fr}
        </p>
        <p dir="ltr" className="italic text-[#5C635C]">
          {bird.scientific_name}
        </p>
      </div>

      <dl className="grid grid-cols-2 gap-x-3 gap-y-2 rounded-md border border-[#EEEAE2] bg-[#FAF9F6] p-3 text-[11px]">
        <div>
          <dt className="text-[#6D736D]">{t.lightbox.orderLabel}</dt>
          <dd className="font-medium text-[#1A1D1A]">
            {getOrderLabel(bird.order.ar, bird.order.scientific)}{' '}
            <span dir="ltr" className="block font-mono text-[10px] text-[#5C635C]">
              {bird.order.scientific}
            </span>
          </dd>
        </div>
        <div>
          <dt className="text-[#6D736D]">{t.lightbox.familyLabel}</dt>
          <dd className="font-medium text-[#1A1D1A]">
            {getFamilyLabel(bird.family.ar, bird.family.scientific)}{' '}
            <span dir="ltr" className="block font-mono text-[10px] text-[#5C635C]">
              {bird.family.scientific}
            </span>
          </dd>
        </div>
        <div>
          <dt className="text-[#6D736D]">{t.lightbox.genusLabel}</dt>
          <dd dir="ltr" className="font-mono text-[#1A1D1A]">
            {bird.genus}
          </dd>
        </div>
        <div>
          <dt className="text-[#6D736D]">{t.lightbox.speciesLabel}</dt>
          <dd dir="ltr" className="font-mono text-[#1A1D1A]">
            {bird.species}
          </dd>
        </div>
      </dl>

      {lang === 'ar' && (
        <div className="space-y-2 border-t border-[#EEEAE2] pt-2.5 text-xs leading-relaxed text-[#3C413C]">
          <div>
            <p className="font-semibold text-[#1A1D1A]">{t.lightbox.descHeading}</p>
            <p className="mt-0.5">{bird.description_ar}</p>
          </div>
          {bird.habitat_diet_breeding_ar && (
            <div>
              <p className="font-semibold text-[#1A1D1A]">{t.lightbox.habitatHeading}</p>
              <p className="mt-0.5">{bird.habitat_diet_breeding_ar}</p>
            </div>
          )}
        </div>
      )}

      <div className="space-y-2 border-t border-[#EEEAE2] pt-2.5 text-[11px] leading-relaxed">
        <div className="rounded-md border border-[#D8D2C7] bg-[#FAF9F6] p-2.5">
          <p className="font-semibold text-[#1B4332]">{t.lightbox.algeriaStatusHeading}</p>
          <p className="mt-0.5 text-[#1A1D1A]">{bird.algeria_status}</p>
          {lang === 'ar' && (
            <p className="mt-1 text-[#5C635C]">{bird.algeria_source_note_ar}</p>
          )}
          <p className="mt-1 font-medium text-[#78350F]">
            {t.lightbox.evidenceLevelLabel} {bird.evidence_level}
          </p>
        </div>

        <div className="rounded-md border border-[#E5E0D8] bg-white p-2.5">
          <p className="font-semibold text-[#4E544E]">{t.lightbox.iucnHeading}</p>
          <p className="mt-0.5 font-medium text-[#1A1D1A]">{bird.global_iucn}</p>
        </div>
      </div>

      <div className="border-t border-[#EEEAE2] pt-2.5 text-[11px]">
        <p className="mb-1.5 font-semibold text-[#4E544E]">{t.lightbox.sourcesHeading}</p>
        <div className="flex flex-col gap-1">
          {bird.information_sources.map((srcUrl, idx) => (
            <a
              key={srcUrl}
              href={srcUrl}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="inline-flex items-center gap-1 truncate font-mono text-[10px] text-[#1B4332] hover:underline"
              title={srcUrl}
            >
              <ExternalLink className="h-3 w-3 shrink-0" />
              <span className="truncate">
                [{idx + 1}] {srcUrl}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
