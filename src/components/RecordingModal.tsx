import { Download, ExternalLink, Lock, Pause, Play, X } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import type { Recording } from '../types';
import { prepareRecordingAudio, type PreparedAudio } from '../utils/bioacoustics';
import { formatDuration, SPECIES_CATALOG } from '../utils/constants';
import { BirdSpecimenVisual } from './BirdSpecimenVisual';
import { SpectrogramCanvas } from './SpectrogramCanvas';

interface RecordingModalProps {
  recording: Recording | null;
  initialPrepared: PreparedAudio | null;
  onClose: () => void;
}

export const RecordingModal: React.FC<RecordingModalProps> = ({
  recording,
  initialPrepared,
  onClose,
}) => {
  const {
    lang,
    t,
    getFeaturedSpeciesName,
    getFamilyLabel,
    getWilayaLabel,
    getCountryLabel,
    translateEnum,
  } = useLanguage();
  const [prepared, setPrepared] = useState<PreparedAudio | null>(initialPrepared);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setPrepared(initialPrepared);
    setIsPlaying(false);
    setCurrentTime(0);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (recording && !recording.youtubeEmbedUrl && !initialPrepared) {
      prepareRecordingAudio(recording).then(setPrepared);
    }
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [recording, initialPrepared]);

  useEffect(() => {
    if (!recording) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [recording, onClose]);

  if (!recording) return null;

  const durationSec = recording.durationSec;
  const speciesInfo = SPECIES_CATALOG[recording.speciesKey];
  const speciesDisplay = speciesInfo
    ? getFeaturedSpeciesName(speciesInfo.key, recording.speciesAr)
    : lang === 'ar'
      ? recording.speciesAr
      : recording.speciesLatin;
  const sectionLabel =
    t.library.sections[recording.section]?.label || recording.section;

  const togglePlay = async () => {
    if (!prepared) return;
    if (!audioRef.current) {
      const el = new Audio(prepared.wavUrl);
      el.addEventListener('timeupdate', () => setCurrentTime(el.currentTime));
      el.addEventListener('ended', () => {
        setIsPlaying(false);
        setCurrentTime(0);
      });
      audioRef.current = el;
    }
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      await audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleSeek = (ratio: number) => {
    if (!prepared) return;
    if (!audioRef.current) {
      const el = new Audio(prepared.wavUrl);
      el.addEventListener('timeupdate', () => setCurrentTime(el.currentTime));
      el.addEventListener('ended', () => {
        setIsPlaying(false);
        setCurrentTime(0);
      });
      audioRef.current = el;
    }
    const target = Number.isFinite(audioRef.current.duration) && audioRef.current.duration > 0
      ? audioRef.current.duration
      : durationSec;
    audioRef.current.currentTime = ratio * target;
    setCurrentTime(audioRef.current.currentTime);
  };

  const handleDownload = () => {
    if (!recording.downloadAllowed || !prepared) return;
    const link = document.createElement('a');
    link.href = prepared.wavUrl;
    link.download = `${recording.catalogCode}_${recording.speciesLatin.replace(/\s+/g, '_')}.wav`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t.recording.modalAria}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-lg border border-[#DCD6CA] bg-[#FAF9F6] p-6">
        <div className="mb-4 flex items-start justify-between gap-4 border-b border-[#E5E0D8] pb-4">
          <div>
            <div className="mb-1 flex flex-wrap items-center gap-2 text-xs text-[#5C635C]">
              <span dir="ltr" className="font-mono font-semibold text-[#1B4332] tabular-nums">
                {recording.catalogCode}
              </span>
              <span aria-hidden="true">·</span>
              <span>{sectionLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{speciesDisplay}</span>
              <span aria-hidden="true">·</span>
              <span dir="ltr" className="italic">
                {recording.speciesLatin}
              </span>
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#1A1D1A]">
              {recording.titleAr}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.recording.closeAria}
            className="rounded-md border border-[#DCD6CA] bg-white p-2 text-[#4E544E] hover:text-[#1A1D1A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Embedded YouTube Player OR High-Resolution Spectrogram Analyzer */}
        {recording.youtubeEmbedUrl ? (
          <div className="mb-5">
            <div className="overflow-hidden rounded-lg border border-[#DCD6CA] bg-black">
              <iframe
                src={`${recording.youtubeEmbedUrl}${recording.youtubeEmbedUrl.includes('?') ? '&' : '?'}rel=0&modestbranding=1`}
                title={recording.titleAr}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="aspect-video w-full border-0 bg-black"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#E5E0D8] bg-white px-4 py-2.5 text-xs">
              <div className="flex flex-wrap items-center gap-3">
                {recording.youtubeUrl && (
                  <a
                    href={recording.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#9A3412] hover:underline"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>YouTube</span>
                  </a>
                )}
                {recording.youtubeChannelUrl && (
                  <a
                    href={recording.youtubeChannelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[#1B4332] hover:underline"
                  >
                    <span>{recording.recordistName}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
              <span dir="ltr" className="font-mono text-[#5C635C] tabular-nums">
                {formatDuration(durationSec)} · {recording.catalogCode}
              </span>
            </div>
          </div>
        ) : (
          <div className="mb-5">
            <div className="mb-2 flex items-center justify-between text-xs text-[#5C635C]">
              <span>{t.recording.spectrogramHeading} (0–10 kHz)</span>
            </div>
            <SpectrogramCanvas
              spectrogram={prepared?.spectrogram ?? null}
              progress={durationSec > 0 ? Math.min(1, currentTime / durationSec) : 0}
              durationSec={durationSec}
              height={220}
              onSeek={handleSeek}
            />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#E5E0D8] bg-white px-4 py-2.5">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={togglePlay}
                  disabled={!prepared}
                  className="inline-flex items-center gap-2 rounded-md bg-[#1B4332] px-4 py-2 text-xs font-medium text-white hover:bg-[#143326]"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  <span>{isPlaying ? t.recording.pauseAria : t.recording.playAria}</span>
                </button>
                <span dir="ltr" className="font-mono text-xs text-[#1A1D1A] tabular-nums">
                  {formatDuration(currentTime)} / {formatDuration(durationSec)}
                </span>
              </div>

              {recording.downloadAllowed ? (
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#1B4332] px-4 py-2 text-xs font-medium text-[#1B4332] hover:bg-[#1B4332]/5"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{t.recording.downloadWavBtn}</span>
                </button>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs text-[#787E78]">
                  <Lock className="h-3.5 w-3.5" />
                  <span>{t.recording.restrictedBtn}</span>
                </span>
              )}
            </div>
          </div>
        )}

        {/* Scientific Accession Metadata Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="md:col-span-2">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-[#E5E0D8] pt-3 text-sm">
              <div>
                <dt className="text-xs text-[#6D736D]">{t.recording.durationLabel}</dt>
                <dd dir="ltr" className="mt-0.5 font-mono font-medium text-[#1A1D1A] tabular-nums">
                  {formatDuration(durationSec)} · {recording.catalogCode}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6D736D]">{t.recording.vocalizationLabel}</dt>
                <dd className="mt-0.5 text-[#1A1D1A]">
                  {translateEnum(recording.vocalizationType)} · {t.recording.gradePrefix} {recording.qualityGrade}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6D736D]">{t.recording.regionLabel}</dt>
                <dd className="mt-0.5 text-[#1A1D1A]">
                  {getWilayaLabel(recording.wilayaOrCountry)}, {getCountryLabel(recording.country)} ({recording.altitudeM}m)
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6D736D]">{t.recording.coordinatesLabel}</dt>
                <dd dir="ltr" className="mt-0.5 font-mono text-xs text-[#1A1D1A] tabular-nums">
                  {recording.coordinates}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6D736D]">{t.recording.peakFreqLabel}</dt>
                <dd dir="ltr" className="mt-0.5 font-mono text-[#1A1D1A] tabular-nums">
                  {recording.peakFreqKhz.toFixed(1)} kHz ({recording.freqRangeKhz} kHz)
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6D736D]">{t.recording.originLabel}</dt>
                <dd className="mt-0.5 text-[#1A1D1A]">
                  {translateEnum(recording.originType)}
                  {recording.ringNumber ? ` · ${recording.ringNumber}` : ''}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6D736D]">{t.recording.recordistLabel}</dt>
                <dd className="mt-0.5 font-medium text-[#1A1D1A]">{recording.recordistName}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#6D736D]">
                  {t.recording.sourceLabel} / {t.recording.licenseLabel}
                </dt>
                <dd className="mt-0.5 text-[#1A1D1A]">
                  {recording.source} · {recording.license}
                </dd>
              </div>
            </dl>

            <div className="mt-4 border-t border-[#E5E0D8] pt-3">
              <h4 className="mb-1 text-xs font-semibold text-[#5C635C]">
                {t.recording.notesLabel}
              </h4>
              <p className="text-sm leading-relaxed text-[#2C302C]">{recording.acousticNotes}</p>
            </div>
          </div>

          {speciesInfo && (
            <div className="border-t border-[#E5E0D8] pt-3 md:border-t-0 md:border-s md:ps-5 md:pt-0">
              <BirdSpecimenVisual
                bird={speciesInfo}
                className="mb-3 aspect-[4/3] w-full rounded-md border border-[#E5E0D8]"
              />
              <p className="text-sm font-semibold text-[#1A1D1A]">
                {getFeaturedSpeciesName(speciesInfo.key, speciesInfo.ar)}
              </p>
              <p dir="ltr" className="text-xs italic text-[#5C635C]">
                {speciesInfo.latin}
              </p>
              <p className="mt-1 text-xs text-[#5C635C]">
                {t.lightbox.familyLabel}: {getFamilyLabel(speciesInfo.familyAr, speciesInfo.familyLatin)}
              </p>
              {lang === 'ar' && (speciesInfo.habitatAr || speciesInfo.shortDescriptionArabic) && (
                <p className="mt-2 text-xs leading-relaxed text-[#4E544E]">
                  {speciesInfo.habitatAr
                    ? speciesInfo.habitatAr
                    : speciesInfo.shortDescriptionArabic}
                </p>
              )}
              {speciesInfo.typicalFreqKhz && (
                <p className="mt-1 text-xs text-[#4E544E]">
                  {t.recording.freqRangeLabel}:{' '}
                  <span dir="ltr" className="font-mono tabular-nums">
                    {speciesInfo.typicalFreqKhz}
                  </span>
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
