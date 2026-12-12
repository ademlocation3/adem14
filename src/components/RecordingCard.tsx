import { Download, ExternalLink, Lock, Maximize2, Pause, Play } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import type { Recording } from '../types';
import { prepareRecordingAudio, type PreparedAudio } from '../utils/bioacoustics';
import { formatDuration, SPECIES_CATALOG } from '../utils/constants';
import { BirdSpecimenVisual } from './BirdSpecimenVisual';
import { SpectrogramCanvas } from './SpectrogramCanvas';
import { YouTubeEmbedPlayer } from './YouTubeEmbedPlayer';

interface RecordingCardProps {
  recording: Recording;
  activeRecordingId: string | null;
  onPlayStart: (id: string) => void;
  onInspect: (recording: Recording, prepared: PreparedAudio | null) => void;
}

export const RecordingCard: React.FC<RecordingCardProps> = ({
  recording,
  activeRecordingId,
  onPlayStart,
  onInspect,
}) => {
  const { lang, t, getFeaturedSpeciesName, getWilayaLabel, getCountryLabel, translateEnum } =
    useLanguage();
  const [prepared, setPrepared] = useState<PreparedAudio | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(recording.durationSec);
  const [licenseNotice, setLicenseNotice] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (recording.youtubeEmbedUrl) {
      setPrepared(null);
      return;
    }
    let mounted = true;
    prepareRecordingAudio(recording).then((res) => {
      if (mounted) {
        setPrepared(res);
      }
    });
    return () => {
      mounted = false;
    };
  }, [recording]);

  useEffect(() => {
    if (activeRecordingId !== recording.id && isPlaying && audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }, [activeRecordingId, recording.id, isPlaying]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const ensureAudioElement = (): HTMLAudioElement | null => {
    if (!prepared) return null;
    if (!audioRef.current) {
      const el = new Audio(prepared.wavUrl);
      el.addEventListener('loadedmetadata', () => {
        if (Number.isFinite(el.duration) && el.duration > 0) {
          setAudioDuration(el.duration);
        }
      });
      el.addEventListener('timeupdate', () => {
        setCurrentTime(el.currentTime);
      });
      el.addEventListener('ended', () => {
        setIsPlaying(false);
        setCurrentTime(0);
      });
      audioRef.current = el;
    }
    return audioRef.current;
  };

  const handleTogglePlay = async () => {
    const el = ensureAudioElement();
    if (!el) return;
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else {
      onPlayStart(recording.id);
      try {
        await el.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const handleSeek = (ratio: number) => {
    const el = ensureAudioElement();
    if (!el) return;
    const targetDur = Number.isFinite(el.duration) && el.duration > 0 ? el.duration : audioDuration;
    el.currentTime = ratio * targetDur;
    setCurrentTime(el.currentTime);
  };

  const handleDownload = () => {
    if (!recording.downloadAllowed) {
      setLicenseNotice(true);
      setTimeout(() => setLicenseNotice(false), 3500);
      return;
    }
    if (!prepared) return;
    const link = document.createElement('a');
    link.href = prepared.wavUrl;
    const safeSpecies = recording.speciesLatin.replace(/\s+/g, '_');
    link.download = `${recording.catalogCode}_${safeSpecies}.wav`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const speciesInfo = SPECIES_CATALOG[recording.speciesKey];
  const speciesDisplay = speciesInfo
    ? getFeaturedSpeciesName(speciesInfo.key, recording.speciesAr)
    : lang === 'ar'
      ? recording.speciesAr
      : recording.speciesLatin;
  const progressRatio = audioDuration > 0 ? Math.min(1, currentTime / audioDuration) : 0;

  return (
    <article className="flex flex-col justify-between rounded-lg border border-[#E4DFD5] bg-white p-5 transition-colors hover:border-[#C5BEB0]">
      <div>
        {/* Quiet single-line unboxed catalog kicker */}
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C635C]">
          <div className="flex flex-wrap items-center gap-2">
            <span dir="ltr" className="font-mono font-medium text-[#1B4332] tabular-nums">
              {recording.catalogCode}
            </span>
            <span aria-hidden="true">·</span>
            <span>{speciesDisplay}</span>
            <span aria-hidden="true">·</span>
            <span dir="ltr" className="italic text-[#6D736D]">
              {recording.speciesLatin}
            </span>
          </div>
          <span className="font-mono text-xs font-medium text-[#1A1D1A] tabular-nums">
            {t.recording.gradePrefix} {recording.qualityGrade}
          </span>
        </div>

        {/* Title & Thumbnail Row */}
        <div className="mb-4 flex items-start gap-3.5">
          {speciesInfo ? (
            <BirdSpecimenVisual
              bird={speciesInfo}
              compact
              className="h-14 w-16 shrink-0 rounded-md border border-[#E4DFD5]"
            />
          ) : (
            <div className="flex h-14 w-16 shrink-0 flex-col items-center justify-center rounded-md border border-[#E4DFD5] bg-[#F2EFE8] text-center">
              <span dir="ltr" className="font-mono text-xs font-bold text-[#1B4332]">
                DZ
              </span>
              <span className="text-[10px] text-[#5C635C]">chard-dz</span>
            </div>
          )}
          <div className="min-w-0 flex-1">
            <h3 className="text-base font-semibold leading-snug text-[#1A1D1A]">
              {recording.titleAr}
            </h3>
            <p className="mt-1 text-xs text-[#5C635C]">
              {getWilayaLabel(recording.wilayaOrCountry)}, {getCountryLabel(recording.country)}
              <span className="mx-1.5" aria-hidden="true">·</span>
              {translateEnum(recording.vocalizationType)}
              <span className="mx-1.5" aria-hidden="true">·</span>
              {translateEnum(recording.originType)}
              {recording.ringNumber && (
                <>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span dir="ltr" className="font-mono text-[#1B4332] tabular-nums">
                    {recording.ringNumber}
                  </span>
                </>
              )}
            </p>
          </div>
        </div>

        {recording.youtubeEmbedUrl ? (
          <div className="mb-3 overflow-hidden rounded-md border border-[#E4DFD5] bg-[#141614]">
            <YouTubeEmbedPlayer
              embedUrl={recording.youtubeEmbedUrl}
              title={recording.titleAr}
              videoId={recording.youtubeVideoId}
              className="aspect-video w-full border-0 bg-black"
            />
          </div>
        ) : (
          <>
            {/* Spectrogram Viewport */}
            <div className="mb-3">
              <SpectrogramCanvas
                spectrogram={prepared?.spectrogram ?? null}
                progress={progressRatio}
                durationSec={audioDuration}
                height={92}
                onSeek={handleSeek}
              />
            </div>

            {/* Embedded Audio Player Bar (00:45 tabular format) */}
            <div className="mb-4 flex items-center gap-3 rounded-md border border-[#E8E4DC] bg-[#F7F5F0] px-3 py-2">
              <button
                type="button"
                onClick={handleTogglePlay}
                disabled={!prepared}
                aria-label={isPlaying ? t.recording.pauseAria : t.recording.playAria}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#1B4332] text-white transition-colors hover:bg-[#143326] disabled:opacity-50"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>

              <div className="flex flex-1 flex-col gap-1">
                <input
                  type="range"
                  min={0}
                  max={1000}
                  value={Math.round(progressRatio * 1000)}
                  onChange={(e) => handleSeek(Number(e.target.value) / 1000)}
                  aria-label={t.recording.spectrogramHeading}
                  className="h-1.5 w-full cursor-pointer accent-[#1B4332]"
                />
                <div className="flex items-center justify-between text-[11px] text-[#5C635C]">
                  <span dir="ltr" className="font-mono tabular-nums">
                    {formatDuration(currentTime)} / {formatDuration(recording.durationSec)}
                  </span>
                  <span dir="ltr" className="font-mono tabular-nums">
                    {recording.peakFreqKhz.toFixed(1)} kHz ({recording.freqRangeKhz})
                  </span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Attribution, License & Actions Footer */}
      <div className="border-t border-[#EEEAE2] pt-3">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#4E544E]">
          <div>
            <span className="text-[#787E78]">{t.recording.recordistLabel}: </span>
            {recording.youtubeChannelUrl ? (
              <a
                href={recording.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#9A3412] underline-offset-2 hover:underline"
              >
                {recording.recordistName}
              </a>
            ) : (
              <span className="font-medium text-[#1A1D1A]">{recording.recordistName}</span>
            )}
            <span className="mx-1.5 text-[#A39E93]" aria-hidden="true">·</span>
            <span className="text-[#787E78]">{t.recording.sourceLabel}: </span>
            <span>{recording.source}</span>
          </div>
          <span className="font-mono text-[11px] text-[#5C635C]">{recording.recordedAt}</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-[#5C635C]">
            {t.recording.licenseLabel}: {recording.license}
          </span>

          <div className="flex items-center gap-2">
            {recording.youtubeUrl ? (
              <a
                href={recording.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#D5CFC2] bg-white px-3 py-1.5 text-xs font-medium text-[#9A3412] whitespace-nowrap shrink-0 transition-colors hover:border-[#9A3412] hover:bg-[#9A3412]/5"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>YouTube</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={handleDownload}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  recording.downloadAllowed
                    ? 'border-[#D5CFC2] bg-white text-[#1A1D1A] hover:border-[#1B4332] hover:text-[#1B4332]'
                    : 'border-[#E8E4DC] bg-[#F7F5F0] text-[#787E78]'
                }`}
              >
                {recording.downloadAllowed ? (
                  <>
                    <Download className="h-3.5 w-3.5" />
                    <span>{t.recording.downloadBtn}</span>
                  </>
                ) : (
                  <>
                    <Lock className="h-3.5 w-3.5" />
                    <span>{t.recording.restrictedBtn}</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => onInspect(recording, prepared)}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#F2EFE9] px-3 py-1.5 text-xs font-medium text-[#1A1D1A] whitespace-nowrap shrink-0 transition-colors hover:bg-[#E7E2D8]"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>{t.recording.inspectBtn}</span>
            </button>
          </div>
        </div>

        {licenseNotice && (
          <p className="mt-2 text-xs text-[#9A3412]">
            {t.recording.restrictedNotice} ({recording.recordistName})
          </p>
        )}
      </div>
    </article>
  );
};
