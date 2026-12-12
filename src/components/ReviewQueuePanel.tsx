import { Check, Pause, Play, X } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import type { LanguageCode } from '../i18n/domainTranslations';
import type { QualityGrade, Recording } from '../types';
import { prepareRecordingAudio, type PreparedAudio } from '../utils/bioacoustics';
import { formatDuration } from '../utils/constants';
import { SpectrogramCanvas } from './SpectrogramCanvas';

interface ReviewQueuePanelProps {
  recordings: Recording[];
  onReviewed: (updated: Recording) => void;
}

const REVIEW_COPY: Record<
  LanguageCode,
  {
    playBtn: string;
    pauseBtn: string;
  }
> = {
  ar: { playBtn: 'استماع للمراجعة', pauseBtn: 'إيقاف المعاينة' },
  fr: { playBtn: 'Écouter pour modération', pauseBtn: 'Arrêter l’aperçu' },
  en: { playBtn: 'Listen to review', pauseBtn: 'Stop preview' },
  es: { playBtn: 'Escuchar para revisar', pauseBtn: 'Detener vista previa' },
};

export const ReviewQueuePanel: React.FC<ReviewQueuePanelProps> = ({
  recordings,
  onReviewed,
}) => {
  const { lang, t, getFeaturedSpeciesName, getWilayaLabel, getCountryLabel } =
    useLanguage();
  const copy = REVIEW_COPY[lang];

  const pendingList = recordings.filter((r) => r.status === 'pending');
  const [preparedMap, setPreparedMap] = useState<Record<string, PreparedAudio>>({});
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [gradeDrafts, setGradeDrafts] = useState<Record<string, QualityGrade>>({});
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    pendingList.forEach((rec) => {
      if (!preparedMap[rec.id]) {
        prepareRecordingAudio(rec).then((res) => {
          setPreparedMap((prev) => ({ ...prev, [rec.id]: res }));
        });
      }
    });
  }, [pendingList, preparedMap]);

  useEffect(() => {
    return () => {
      if (audioRef.current) audioRef.current.pause();
    };
  }, []);

  const togglePlay = async (rec: Recording) => {
    const prep = preparedMap[rec.id];
    if (!prep) return;
    if (playingId === rec.id && audioRef.current) {
      audioRef.current.pause();
      setPlayingId(null);
      return;
    }
    if (audioRef.current) {
      audioRef.current.pause();
    }
    const el = new Audio(prep.wavUrl);
    el.addEventListener('ended', () => setPlayingId(null));
    audioRef.current = el;
    await el.play();
    setPlayingId(rec.id);
  };

  const handleDecision = async (
    rec: Recording,
    decision: 'approved' | 'rejected'
  ) => {
    setBusyId(rec.id);
    try {
      const response = await fetch(`/api/recordings/${rec.id}/review`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: decision,
          qualityGrade: gradeDrafts[rec.id] || rec.qualityGrade,
          reviewNotes: noteDrafts[rec.id] || '',
        }),
      });
      const data = (await response.json()) as { recording?: Recording };
      if (response.ok && data.recording) {
        onReviewed(data.recording);
      }
    } finally {
      setBusyId(null);
    }
  };

  return (
    <section className="mx-auto max-w-5xl">
      <div className="mb-6 border-b border-[#E5E0D8] pb-4">
        <h2 className="font-serif text-3xl font-bold text-[#1A1D1A]">{t.review.h2}</h2>
        <p className="mt-1.5 text-sm text-[#4E544E]">{t.review.lead}</p>
      </div>

      {pendingList.length === 0 ? (
        <div className="rounded-lg border border-[#E4DFD5] bg-white p-10 text-center">
          <p className="text-base font-medium text-[#1A1D1A]">{t.review.emptyTitle}</p>
          <p className="mt-1 text-sm text-[#5C635C]">{t.review.emptyDesc}</p>
        </div>
      ) : (
        <div className="space-y-5">
          {pendingList.map((rec) => {
            const prep = preparedMap[rec.id];
            const isPlaying = playingId === rec.id;
            return (
              <div
                key={rec.id}
                className="rounded-lg border border-[#E4DFD5] bg-white p-5"
              >
                <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="mb-1 flex flex-wrap items-center gap-2 text-xs text-[#5C635C]">
                      <span dir="ltr" className="font-mono font-semibold text-[#1B4332] tabular-nums">
                        {rec.catalogCode}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{getFeaturedSpeciesName(rec.speciesKey, rec.speciesAr)}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {getWilayaLabel(rec.wilayaOrCountry)},{' '}
                        {getCountryLabel(rec.country)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span dir="ltr" className="font-mono tabular-nums">
                        {formatDuration(rec.durationSec)}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-[#1A1D1A]">{rec.titleAr}</h3>
                    <p className="mt-1 text-xs text-[#4E544E]">
                      {t.recording.recordistLabel}:{' '}
                      <strong className="font-semibold">{rec.recordistName}</strong>
                      <span className="mx-1.5">·</span>
                      {t.recording.sourceLabel}: {rec.source}
                      <span className="mx-1.5">·</span>
                      {t.recording.licenseLabel}: {rec.license}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => togglePlay(rec)}
                    disabled={!prep}
                    className="inline-flex items-center gap-2 rounded-md bg-[#1B4332] px-4 py-2 text-xs font-medium text-white hover:bg-[#143326] disabled:opacity-50"
                  >
                    {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    <span>{isPlaying ? copy.pauseBtn : copy.playBtn}</span>
                  </button>
                </div>

                <div className="mb-4">
                  <SpectrogramCanvas
                    spectrogram={prep?.spectrogram ?? null}
                    progress={0}
                    durationSec={rec.durationSec}
                    height={96}
                  />
                </div>

                <p className="mb-4 text-sm text-[#3C413C]">{rec.acousticNotes}</p>

                <div className="grid grid-cols-1 gap-3 border-t border-[#EEEAE2] pt-4 md:grid-cols-12 md:items-end">
                  <div className="md:col-span-3">
                    <label className="mb-1 block text-xs font-medium text-[#5C635C]">
                      {t.review.gradeLabel}
                    </label>
                    <select
                      value={gradeDrafts[rec.id] || rec.qualityGrade}
                      onChange={(e) =>
                        setGradeDrafts((prev) => ({
                          ...prev,
                          [rec.id]: e.target.value as QualityGrade,
                        }))
                      }
                      className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-xs text-[#1A1D1A]"
                    >
                      <option value="A">{t.library.qualityA}</option>
                      <option value="B">{t.library.qualityB}</option>
                      <option value="C">{t.library.qualityC}</option>
                    </select>
                  </div>

                  <div className="md:col-span-5">
                    <label className="mb-1 block text-xs font-medium text-[#5C635C]">
                      {t.recording.notesLabel}
                    </label>
                    <input
                      type="text"
                      value={noteDrafts[rec.id] || ''}
                      onChange={(e) =>
                        setNoteDrafts((prev) => ({ ...prev, [rec.id]: e.target.value }))
                      }
                      placeholder={t.review.notesPlaceholder}
                      className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-xs text-[#1A1D1A]"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2 md:col-span-4">
                    <button
                      type="button"
                      disabled={busyId === rec.id}
                      onClick={() => handleDecision(rec, 'rejected')}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#9A3412]/40 bg-white px-3.5 py-2 text-xs font-medium text-[#9A3412] hover:bg-[#9A3412]/5"
                    >
                      <X className="h-3.5 w-3.5" />
                      <span>{t.review.rejectBtn}</span>
                    </button>

                    <button
                      type="button"
                      disabled={busyId === rec.id}
                      onClick={() => handleDecision(rec, 'approved')}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#1B4332] px-4 py-2 text-xs font-medium text-white hover:bg-[#143326]"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>{t.review.approveBtn}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
