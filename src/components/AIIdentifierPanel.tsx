import { AudioWaveform, ExternalLink, Pause, Play, Sparkles, Upload } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import type { LanguageCode } from '../i18n/domainTranslations';
import type { AIIdentificationResult, Recording, SynthPattern } from '../types';
import {
  computeSpectrogramFromSamples,
  decodeAudioFileToSpectrogram,
  encodeWavBlob,
  synthesizeBirdBuffer,
  type SpectrogramData,
} from '../utils/bioacoustics';
import { formatDuration } from '../utils/constants';
import { SpectrogramCanvas } from './SpectrogramCanvas';

interface AIIdentifierPanelProps {
  recordings: Recording[];
  onInspectCode: (catalogCode: string) => void;
}

const BLIND_SAMPLES: Array<{
  id: string;
  labels: Record<LanguageCode, string>;
  pattern: SynthPattern;
  durationSec: number;
}> = [
  {
    id: 'blind-a',
    labels: {
      ar: 'عينة ميدانية مجهولة (أ) — تردد مرتفع متعدد النغمات',
      fr: 'Échantillon inconnu (A) — haute fréquence multi-syllabique',
      en: 'Unknown field sample (A) — high-frequency multi-syllabic',
      es: 'Muestra de campo desconocida (A) — alta frecuencia multisilábica',
    },
    pattern: 'goldfinch_wild_atlas',
    durationSec: 12,
  },
  {
    id: 'blind-b',
    labels: {
      ar: 'عينة ميدانية مجهولة (ب) — تغريد مع رنين أنفي ممتد',
      fr: 'Échantillon inconnu (B) — chant avec trille nasal étiré',
      en: 'Unknown field sample (B) — song with nasal drawn-out wheeze',
      es: 'Muestra de campo desconocida (B) — canto con trino nasal largo',
    },
    pattern: 'greenfinch_olive_song',
    durationSec: 12,
  },
  {
    id: 'blind-c',
    labels: {
      ar: 'عينة ميدانية مجهولة (ج) — زقزقة سريعة عالية التردد',
      fr: 'Échantillon inconnu (C) — gazouillis rapide aigu',
      en: 'Unknown field sample (C) — rapid high-pitched twitter',
      es: 'Muestra de campo desconocida (C) — gorjeo rápido agudo',
    },
    pattern: 'serin_pine_trill',
    durationSec: 10,
  },
];

const ID_COPY: Record<
  LanguageCode,
  {
    decodeErr: string;
    selectAudioErr: string;
    analyzeErr: string;
    connectErr: string;
    unspecified: string;
    specPreview: string;
    playBtn: string;
    pauseBtn: string;
    peakFreq: string;
    centroid: string;
    bandwidth: string;
    syllableRate: string;
    analyzingTitle: string;
    analyzingSub: string;
    topPredictionTag: string;
    noCandidates: string;
    goldfinchMatched: string;
    companionMatched: string;
    subspeciesLabel: string;
    songPhaseLabel: string;
    originHintLabel: string;
  }
> = {
  ar: {
    decodeErr: 'تعذر قراءة الملف الصوتي. يرجى اختيار ملف بصيغة WAV أو MP3 أو OGG.',
    selectAudioErr: 'يرجى رفع تسجيل مجهول أو اختيار عينة اختبار أولاً.',
    analyzeErr: 'تعذر إجراء التحليل الذكي.',
    connectErr: 'فشل الاتصال بخدمة التحليل.',
    unspecified: 'غير محدد',
    specPreview: 'معاينة الطيف المستخرج',
    playBtn: 'استماع',
    pauseBtn: 'إيقاف',
    peakFreq: 'التردد الذروي',
    centroid: 'المركز الطيفي',
    bandwidth: 'النطاق الترددي',
    syllableRate: 'معدل المقاطع',
    analyzingTitle: 'جاري فحص الموجات الترددية ومقارنة البصمة الصوتية...',
    analyzingSub: 'يتم تحليل التردد الذروي ومعدل المقاطع ونظام التغريد المغاربي للحسون',
    topPredictionTag: 'النوع المقترح بناءً على البصمة الصوتية',
    noCandidates: 'لم تتوفر قائمة مرشحين إضافية لهذا التحليل.',
    goldfinchMatched: 'تطابق مؤكد مع الحسون',
    companionMatched: 'نوع مرافق أو شبيه',
    subspeciesLabel: 'السلالة المرجحة',
    songPhaseLabel: 'طور التغريد / النداء',
    originHintLabel: 'مؤشر الأصل والبيئة',
  },
  fr: {
    decodeErr: 'Impossible de lire le fichier audio. Utilisez WAV, MP3 ou OGG.',
    selectAudioErr: 'Veuillez téléverser un son ou choisir un échantillon de test d’abord.',
    analyzeErr: 'Impossible d’exécuter l’identification acoustique.',
    connectErr: 'Échec de connexion au service d’analyse.',
    unspecified: 'Non précisé',
    specPreview: 'Aperçu du spectrogramme extrait',
    playBtn: 'Écouter',
    pauseBtn: 'Pause',
    peakFreq: 'Fréquence pic',
    centroid: 'Centroïde spectral',
    bandwidth: 'Largeur de bande',
    syllableRate: 'Débit syllabique',
    analyzingTitle: 'Analyse spectrale et comparaison de l’empreinte vocale en cours...',
    analyzingSub: 'Évaluation de la fréquence pic, du débit et des motifs maghrébins',
    topPredictionTag: 'Espèce proposée selon l’empreinte acoustique',
    noCandidates: 'Aucune liste de candidats secondaires disponible.',
    goldfinchMatched: 'Correspondance Chardonneret confirmée',
    companionMatched: 'Espèce compagne ou proche',
    subspeciesLabel: 'Sous-espèce probable',
    songPhaseLabel: 'Phase de chant / cri',
    originHintLabel: 'Indice d’origine et habitat',
  },
  en: {
    decodeErr: 'Could not decode audio file. Please select WAV, MP3, or OGG.',
    selectAudioErr: 'Please upload an unknown recording or pick a test sample first.',
    analyzeErr: 'AI acoustic identification failed.',
    connectErr: 'Failed to contact identification service.',
    unspecified: 'Unspecified',
    specPreview: 'Extracted Spectrogram Preview',
    playBtn: 'Listen',
    pauseBtn: 'Pause',
    peakFreq: 'Peak Frequency',
    centroid: 'Spectral Centroid',
    bandwidth: 'Bandwidth',
    syllableRate: 'Syllable Rate',
    analyzingTitle: 'Scanning spectral contours and comparing vocal print...',
    analyzingSub: 'Evaluating peak frequency, syllable cadence, and Maghrebi song markers',
    topPredictionTag: 'Predicted Species by Acoustic Signature',
    noCandidates: 'No additional candidate species returned for this run.',
    goldfinchMatched: 'Confirmed Goldfinch Match',
    companionMatched: 'Companion or Allied Species',
    subspeciesLabel: 'Likely Subspecies',
    songPhaseLabel: 'Song / Call Phase',
    originHintLabel: 'Origin & Context Cue',
  },
  es: {
    decodeErr: 'No se pudo leer el archivo de audio. Usa WAV, MP3 u OGG.',
    selectAudioErr: 'Sube una grabación o elige primero una muestra de prueba.',
    analyzeErr: 'No se pudo completar la identificación acústica.',
    connectErr: 'Error al conectar con el servicio de análisis.',
    unspecified: 'No especificado',
    specPreview: 'Vista previa del espectrograma extraído',
    playBtn: 'Escuchar',
    pauseBtn: 'Pausar',
    peakFreq: 'Frecuencia pico',
    centroid: 'Centroide espectral',
    bandwidth: 'Ancho de banda',
    syllableRate: 'Tasa silábica',
    analyzingTitle: 'Analizando espectro y comparando huella acústica...',
    analyzingSub: 'Evaluación de pico frecuencial, ritmo silábico y rasgos magrebíes',
    topPredictionTag: 'Especie sugerida por firma acústica',
    noCandidates: 'No hubo lista adicional de candidatos para este análisis.',
    goldfinchMatched: 'Coincidencia confirmada con Jilguero',
    companionMatched: 'Especie acompañante o afín',
    subspeciesLabel: 'Subespecie probable',
    songPhaseLabel: 'Fase de canto / reclamo',
    originHintLabel: 'Indicio de origen y medio',
  },
};

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') resolve(reader.result);
      else reject(new Error('Failed to encode audio'));
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

export const AIIdentifierPanel: React.FC<AIIdentifierPanelProps> = ({
  recordings,
  onInspectCode,
}) => {
  const { lang, t, getWilayaLabel } = useLanguage();
  const copy = ID_COPY[lang];

  const [fileName, setFileName] = useState<string>('');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioBase64, setAudioBase64] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('audio/wav');
  const [spectrogram, setSpectrogram] = useState<SpectrogramData | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<AIIdentificationResult | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) audioRef.current.pause();
    };
  }, []);

  const loadAudioElement = (url: string) => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    const el = new Audio(url);
    el.addEventListener('timeupdate', () => setCurrentTime(el.currentTime));
    el.addEventListener('ended', () => {
      setIsPlaying(false);
      setCurrentTime(0);
    });
    audioRef.current = el;
    setIsPlaying(false);
    setCurrentTime(0);
  };

  const handleUploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);
    setResult(null);
    setFileName(file.name);
    setMimeType(file.type || 'audio/wav');

    try {
      const [b64, decoded] = await Promise.all([
        blobToBase64(file),
        decodeAudioFileToSpectrogram(file),
      ]);
      setAudioBase64(b64);
      setAudioUrl(decoded.audioUrl);
      setSpectrogram(decoded.spectrogram);
      loadAudioElement(decoded.audioUrl);
    } catch {
      setErrorMsg(copy.decodeErr);
    }
  };

  const handleLoadBlindSample = async (sample: (typeof BLIND_SAMPLES)[number]) => {
    setErrorMsg(null);
    setResult(null);
    setFileName(`${sample.id}.wav`);
    setMimeType('audio/wav');

    const sampleRate = 22050;
    const pcm = synthesizeBirdBuffer(
      sample.pattern,
      sample.durationSec,
      sample.id,
      sampleRate
    );
    const wavBlob = encodeWavBlob(pcm, sampleRate);
    const url = URL.createObjectURL(wavBlob);
    const spec = computeSpectrogramFromSamples(pcm, sampleRate, 150);
    const b64 = await blobToBase64(wavBlob);

    setAudioBase64(b64);
    setAudioUrl(url);
    setSpectrogram(spec);
    loadAudioElement(url);
  };

  const togglePlay = async () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      await audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleIdentify = async () => {
    if (!spectrogram) {
      setErrorMsg(copy.selectAudioErr);
      return;
    }
    setErrorMsg(null);
    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/identify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audioBase64,
          mimeType,
          fileName,
          acousticStats: spectrogram.stats,
          lang,
        }),
      });
      const data = (await response.json()) as {
        result?: AIIdentificationResult;
        error?: string;
      };
      if (!response.ok || !data.result) {
        throw new Error(data.error || copy.analyzeErr);
      }
      const raw = data.result;
      const normalizedResult: AIIdentificationResult = {
        topSpeciesAr: raw.topSpeciesAr || copy.unspecified,
        topSpeciesLatin: raw.topSpeciesLatin || '',
        confidencePercent: Number.isFinite(Number(raw.confidencePercent))
          ? Number(raw.confidencePercent)
          : 0,
        candidates: Array.isArray(raw.candidates) ? raw.candidates : [],
        isGoldfinchMatch: Boolean(raw.isGoldfinchMatch),
        goldfinchAnalysis: {
          subspeciesLikelihood:
            raw.goldfinchAnalysis?.subspeciesLikelihood || copy.unspecified,
          songPhase: raw.goldfinchAnalysis?.songPhase || copy.unspecified,
          originHint: raw.goldfinchAnalysis?.originHint || copy.unspecified,
          dialectNotes: raw.goldfinchAnalysis?.dialectNotes || '',
          keyAcousticMarkers: Array.isArray(raw.goldfinchAnalysis?.keyAcousticMarkers)
            ? raw.goldfinchAnalysis.keyAcousticMarkers
            : [],
        },
        summaryAr: raw.summaryAr || '',
        recommendedCatalogCodes: Array.isArray(raw.recommendedCatalogCodes)
          ? raw.recommendedCatalogCodes
          : [],
      };
      setResult(normalizedResult);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : copy.connectErr);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const durationSec = spectrogram?.stats.durationSec ?? 12;

  return (
    <section className="mx-auto max-w-6xl">
      <div className="mb-6 border-b border-[#E5E0D8] pb-4">
        <h2 className="font-serif text-3xl font-bold text-[#1A1D1A]">{t.identify.h2}</h2>
        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#4E544E]">
          {t.identify.lead}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Input & Spectrogram Lab */}
        <div className="space-y-5 rounded-lg border border-[#E4DFD5] bg-white p-6 lg:col-span-5">
          <div>
            <h3 className="text-sm font-semibold text-[#1A1D1A]">
              {t.identify.step1Title}
            </h3>
            <p className="mt-1 text-xs text-[#5C635C]">{t.identify.step1Hint}</p>
          </div>

          <label className="flex cursor-pointer flex-col items-center justify-center rounded-md border border-dashed border-[#C7C0B3] bg-[#FAF9F6] px-4 py-7 text-center transition-colors hover:border-[#1B4332]">
            <Upload className="mb-2 h-6 w-6 text-[#1B4332]" />
            <span className="text-sm font-semibold text-[#1A1D1A]">
              {t.identify.uploadTitle}
            </span>
            <span className="mt-1 text-xs text-[#6D736D]">{t.identify.uploadHint}</span>
            <input
              type="file"
              accept="audio/*"
              onChange={handleUploadFile}
              className="hidden"
            />
          </label>

          <div>
            <p className="mb-2 text-xs font-semibold text-[#4E544E]">
              {t.identify.orTrySample}
            </p>
            <div className="space-y-1.5">
              {BLIND_SAMPLES.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => handleLoadBlindSample(sample)}
                  className="flex w-full items-center justify-between gap-2 rounded-md border border-[#E5E0D8] bg-[#FAF9F6] px-3 py-2 text-start text-xs text-[#1A1D1A] transition-colors hover:border-[#1B4332]"
                >
                  <span>{sample.labels[lang]}</span>
                  <span dir="ltr" className="font-mono text-[11px] text-[#5C635C] tabular-nums">
                    {formatDuration(sample.durationSec)}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {spectrogram && (
            <div className="space-y-3 border-t border-[#E5E0D8] pt-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#1A1D1A]">{copy.specPreview}</span>
                <span dir="ltr" className="font-mono text-[#5C635C]">
                  {fileName}
                </span>
              </div>

              <SpectrogramCanvas
                spectrogram={spectrogram}
                progress={durationSec > 0 ? Math.min(1, currentTime / durationSec) : 0}
                durationSec={durationSec}
                height={120}
                onSeek={(ratio) => {
                  if (audioRef.current) {
                    const dur = Number.isFinite(audioRef.current.duration)
                      ? audioRef.current.duration
                      : durationSec;
                    audioRef.current.currentTime = ratio * dur;
                    setCurrentTime(audioRef.current.currentTime);
                  }
                }}
              />

              {audioUrl && (
                <div className="flex items-center justify-between rounded-md border border-[#E8E4DC] bg-[#F7F5F0] px-3 py-2">
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#1B4332] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#143326]"
                  >
                    {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    <span>{isPlaying ? copy.pauseBtn : copy.playBtn}</span>
                  </button>
                  <span dir="ltr" className="font-mono text-xs text-[#4E544E] tabular-nums">
                    {formatDuration(currentTime)} / {formatDuration(durationSec)}
                  </span>
                </div>
              )}

              <dl className="grid grid-cols-2 gap-3 rounded-md border border-[#EEEAE2] bg-[#FAF9F6] p-3 text-xs">
                <div>
                  <dt className="text-[#6D736D]">{copy.peakFreq}</dt>
                  <dd dir="ltr" className="text-start font-mono font-semibold text-[#1A1D1A] tabular-nums">
                    {spectrogram.stats.peakFreqKhz} kHz
                  </dd>
                </div>
                <div>
                  <dt className="text-[#6D736D]">{copy.centroid}</dt>
                  <dd dir="ltr" className="text-start font-mono font-semibold text-[#1A1D1A] tabular-nums">
                    {spectrogram.stats.spectralCentroidKhz} kHz
                  </dd>
                </div>
                <div>
                  <dt className="text-[#6D736D]">{copy.bandwidth}</dt>
                  <dd dir="ltr" className="text-start font-mono font-semibold text-[#1A1D1A] tabular-nums">
                    {spectrogram.stats.bandwidthKhz} kHz
                  </dd>
                </div>
                <div>
                  <dt className="text-[#6D736D]">{copy.syllableRate}</dt>
                  <dd dir="ltr" className="text-start font-mono font-semibold text-[#1A1D1A] tabular-nums">
                    {spectrogram.stats.syllableRateHz} Hz
                  </dd>
                </div>
              </dl>
            </div>
          )}

          {errorMsg && (
            <p className="rounded-md border border-[#9A3412]/30 bg-[#9A3412]/5 p-3 text-xs text-[#9A3412]">
              {errorMsg}
            </p>
          )}

          <button
            type="button"
            disabled={!spectrogram || isAnalyzing}
            onClick={handleIdentify}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-[#1B4332] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#143326] disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4" />
            <span>{isAnalyzing ? t.identify.analyzingBtn : t.identify.analyzeBtn}</span>
          </button>
        </div>

        {/* Identification & Specialized Goldfinch Analysis */}
        <div className="rounded-lg border border-[#E4DFD5] bg-white p-6 lg:col-span-7">
          {!result && !isAnalyzing && (
            <div className="flex h-full min-h-[380px] flex-col items-center justify-center text-center">
              <AudioWaveform className="mb-3 h-10 w-10 text-[#9A9488]" />
              <h3 className="text-lg font-semibold text-[#1A1D1A]">
                {t.identify.emptyResultTitle}
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#5C635C]">
                {t.identify.emptyResultDesc}
              </p>
            </div>
          )}

          {isAnalyzing && (
            <div className="flex h-full min-h-[380px] flex-col items-center justify-center text-center">
              <div className="mb-3 h-8 w-8 animate-spin rounded-full border-2 border-[#1B4332] border-t-transparent" />
              <p className="text-sm font-semibold text-[#1A1D1A]">{copy.analyzingTitle}</p>
              <p className="mt-1 text-xs text-[#5C635C]">{copy.analyzingSub}</p>
            </div>
          )}

          {result && !isAnalyzing && (
            <div className="space-y-6">
              <div className="border-b border-[#E5E0D8] pb-4">
                <span className="text-xs font-medium text-[#5C635C]">
                  {copy.topPredictionTag}
                </span>
                <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-[#1A1D1A]">
                      {result.topSpeciesAr}
                    </h3>
                    <p dir="ltr" className="text-start text-sm italic text-[#5C635C]">
                      {result.topSpeciesLatin}
                    </p>
                  </div>
                  <div className="text-end">
                    <span className="text-xs text-[#6D736D]">
                      {t.identify.confidenceLabel}
                    </span>
                    <p dir="ltr" className="font-mono text-2xl font-bold text-[#1B4332] tabular-nums">
                      {Math.round(result.confidencePercent)}%
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#2C302C]">
                  {result.summaryAr}
                </p>
              </div>

              <div>
                <h4 className="mb-3 text-sm font-semibold text-[#1A1D1A]">
                  {t.identify.candidatesTitle}
                </h4>
                {(result.candidates ?? []).length === 0 ? (
                  <p className="text-xs text-[#5C635C]">{copy.noCandidates}</p>
                ) : (
                  <div className="space-y-3">
                    {(result.candidates ?? []).map((cand, i) => (
                      <div key={`${cand.speciesLatin}-${i}`} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <div>
                            <span className="font-semibold text-[#1A1D1A]">
                              {cand.speciesAr}
                            </span>
                            <span className="mx-1.5 text-[#A39E93]">·</span>
                            <span dir="ltr" className="italic text-[#6D736D]">
                              {cand.speciesLatin}
                            </span>
                          </div>
                          <span dir="ltr" className="font-mono font-semibold text-[#1A1D1A] tabular-nums">
                            {Math.round(cand.probabilityPercent || 0)}%
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded bg-[#EFECE5]">
                          <div
                            className="h-full rounded bg-[#1B4332]"
                            style={{
                              width: `${Math.min(100, Math.max(4, cand.probabilityPercent || 0))}%`,
                            }}
                          />
                        </div>
                        <p className="text-xs text-[#5C635C]">{cand.acousticReasoning}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-md border border-[#E2DDD2] bg-[#FAF9F6] p-4">
                <div className="mb-2 flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-[#1A1D1A]">
                    {t.identify.goldfinchInsightsTitle}
                  </h4>
                  <span className="text-xs font-medium text-[#1B4332]">
                    {result.isGoldfinchMatch
                      ? copy.goldfinchMatched
                      : copy.companionMatched}
                  </span>
                </div>

                <dl className="grid grid-cols-1 gap-3 border-t border-[#E5E0D8] pt-3 text-xs sm:grid-cols-3">
                  <div>
                    <dt className="text-[#6D736D]">{copy.subspeciesLabel}</dt>
                    <dd className="mt-0.5 font-medium text-[#1A1D1A]">
                      {result.goldfinchAnalysis?.subspeciesLikelihood || copy.unspecified}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#6D736D]">{copy.songPhaseLabel}</dt>
                    <dd className="mt-0.5 font-medium text-[#1A1D1A]">
                      {result.goldfinchAnalysis?.songPhase || copy.unspecified}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#6D736D]">{copy.originHintLabel}</dt>
                    <dd className="mt-0.5 font-medium text-[#1A1D1A]">
                      {result.goldfinchAnalysis?.originHint || copy.unspecified}
                    </dd>
                  </div>
                </dl>

                {result.goldfinchAnalysis?.dialectNotes && (
                  <p className="mt-3 text-xs leading-relaxed text-[#3C413C]">
                    {result.goldfinchAnalysis.dialectNotes}
                  </p>
                )}

                {(result.goldfinchAnalysis?.keyAcousticMarkers ?? []).length > 0 && (
                  <ul className="mt-2 list-inside list-disc space-y-1 text-xs text-[#4E544E]">
                    {(result.goldfinchAnalysis?.keyAcousticMarkers ?? []).map(
                      (marker, idx) => (
                        <li key={idx}>{marker}</li>
                      )
                    )}
                  </ul>
                )}
              </div>

              {(result.recommendedCatalogCodes ?? []).length > 0 && (
                <div>
                  <h4 className="mb-2 text-xs font-semibold text-[#5C635C]">
                    {t.identify.matchedRefsTitle}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {(result.recommendedCatalogCodes ?? []).map((code) => {
                      const match = recordings.find((r) => r.catalogCode === code);
                      return (
                        <button
                          key={code}
                          type="button"
                          onClick={() => onInspectCode(code)}
                          className="inline-flex items-center gap-1.5 rounded-md border border-[#D8D2C7] bg-white px-3 py-1.5 text-xs font-medium text-[#1B4332] hover:border-[#1B4332]"
                        >
                          <span dir="ltr" className="font-mono tabular-nums">
                            {code}
                          </span>
                          {match && (
                            <span className="text-[#5C635C]">
                              — {getWilayaLabel(match.wilayaOrCountry)}
                            </span>
                          )}
                          <ExternalLink className="h-3 w-3" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
