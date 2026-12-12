import { CheckCircle2, Mic, Square, Upload } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import type { LanguageCode } from '../i18n/domainTranslations';
import type {
  LibrarySectionId,
  OriginType,
  Recording,
  SpeciesKey,
  VocalizationType,
} from '../types';
import {
  ALGERIAN_BIRD_FAMILIES,
  ALGERIAN_SONGBIRDS,
} from '../utils/algerianSongbirds';
import { decodeAudioFileToSpectrogram, type SpectrogramData } from '../utils/bioacoustics';
import {
  ALGERIAN_WILAYA_CODES,
  COUNTRIES_LIST,
  LICENSE_OPTIONS,
} from '../utils/constants';
import { SpectrogramCanvas } from './SpectrogramCanvas';

interface SubmitRecordingPanelProps {
  initialSpeciesKey?: SpeciesKey;
  onSubmitted: (recording: Recording) => void;
}

const LICENSE_LABELS: Record<string, Record<LanguageCode, string>> = {
  'CC BY 4.0 (تنزيل حر)': {
    ar: 'حفظ وتنزيل حر (CC BY 4.0)',
    fr: 'Téléchargement libre (CC BY 4.0)',
    en: 'Open download & attribution (CC BY 4.0)',
    es: 'Descarga libre con atribución (CC BY 4.0)',
  },
  'CC BY-NC-SA 4.0': {
    ar: 'استخدام بحثي غير تجاري (CC BY-NC-SA 4.0)',
    fr: 'Usage recherche non commercial (CC BY-NC-SA 4.0)',
    en: 'Non-commercial research (CC BY-NC-SA 4.0)',
    es: 'Investigación no comercial (CC BY-NC-SA 4.0)',
  },
  'استماع علمي فقط (تنزيل مقيد)': {
    ar: 'استماع علمي فقط — التنزيل مقيد',
    fr: 'Écoute scientifique uniquement — téléchargement restreint',
    en: 'Scientific streaming only — download restricted',
    es: 'Solo escucha científica — descarga restringida',
  },
};

const SUBMIT_COPY: Record<
  LanguageCode,
  {
    decodeErr: string;
    micErr: string;
    requiredErr: string;
    saveErr: string;
    genericErr: string;
    defaultSource: string;
    phTitle: string;
    phRecordist: string;
    phSource: string;
    phRing: string;
    phNotes: string;
    audioPromptTitle: string;
    audioPromptSub: string;
    browseBtn: string;
    peakLabel: string;
    bandLabel: string;
    codeAssignedLabel: string;
  }
> = {
  ar: {
    decodeErr:
      'تعذر فك ترميز الملف الصوتي لعرض المخطط الطيفي، يمكنك المحاولة بصيغة WAV أو MP3.',
    micErr: 'تعذر الوصول إلى الميكروفون. يرجى منح الإذن أو رفع ملف صوتي جاهز.',
    requiredErr:
      'يرجى إدخال عنوان التسجيل، اسم صاحب التسجيل، والولاية أو المنطقة.',
    saveErr: 'تعذر حفظ المساهمة.',
    genericErr: 'حدث خطأ غير متوقع.',
    defaultSource: 'مساهمة عضو في الأرشيف',
    phTitle: 'مثال: تغريد حسون خلوي في الصباح الباكر — أعالي الشريعة',
    phRecordist: 'الاسم الكامل للمسجّل',
    phSource: 'مثال: مرصد أو نادي محلي أو تسجيل شخصي',
    phRing: 'مثال: DZ-16-2025-0412',
    phNotes: 'اذكر حالة الطقس، نوع الميكروفون، أو تفاصيل المقاطع والطلعات...',
    audioPromptTitle: 'اختر ملفاً صوتياً (WAV, MP3, OGG, M4A)',
    audioPromptSub: 'يُستخرج المخطط الطيفي والتردد الذروي تلقائياً قبل الإرسال',
    browseBtn: 'تصفح الجهاز',
    peakLabel: 'الذروة الترددية:',
    bandLabel: 'النطاق:',
    codeAssignedLabel: 'الرمز المبدئي الموحد:',
  },
  fr: {
    decodeErr:
      'Impossible de décoder le fichier audio pour le spectrogramme ; essayez WAV ou MP3.',
    micErr:
      'Accès au microphone refusé. Veuillez autoriser l’accès ou téléverser un fichier.',
    requiredErr:
      'Veuillez renseigner le titre de l’enregistrement, le preneur de son et la région.',
    saveErr: 'Impossible d’enregistrer cette contribution.',
    genericErr: 'Une erreur inattendue est survenue.',
    defaultSource: 'Contribution membre à l’archive',
    phTitle: 'Ex. : Chant matinal de Chardonneret sauvage — Hauts de Chréa',
    phRecordist: 'Nom complet du preneur de son',
    phSource: 'Ex. : club ornithologique local ou prise de son personnelle',
    phRing: 'Ex. : DZ-16-2025-0412',
    phNotes: 'Précisez la météo, le matériel utilisé ou la structure du chant...',
    audioPromptTitle: 'Choisissez un fichier audio (WAV, MP3, OGG, M4A)',
    audioPromptSub:
      'Le spectrogramme et la fréquence pic sont calculés avant envoi',
    browseBtn: 'Parcourir l’appareil',
    peakLabel: 'Fréquence pic :',
    bandLabel: 'Bande :',
    codeAssignedLabel: 'Code provisoire attribué :',
  },
  en: {
    decodeErr:
      'Could not decode audio file for spectrogram display; try WAV or MP3 format.',
    micErr:
      'Unable to access microphone. Please grant permission or upload a file.',
    requiredErr:
      'Please enter recording title, recordist name, and wilaya or region.',
    saveErr: 'Unable to save submission.',
    genericErr: 'An unexpected error occurred.',
    defaultSource: 'Member Archive Contribution',
    phTitle: 'e.g., Wild morning Goldfinch song — Upper Chrea',
    phRecordist: 'Recordist full name',
    phSource: 'e.g., local observatory, club, or personal field recording',
    phRing: 'e.g., DZ-16-2025-0412',
    phNotes: 'Mention weather, microphone setup, or vocal sequence details...',
    audioPromptTitle: 'Select an audio file (WAV, MP3, OGG, M4A)',
    audioPromptSub:
      'Spectrogram & peak frequency are computed automatically before upload',
    browseBtn: 'Browse Device',
    peakLabel: 'Peak frequency:',
    bandLabel: 'Bandwidth:',
    codeAssignedLabel: 'Assigned catalog code:',
  },
  es: {
    decodeErr:
      'No se pudo decodificar el audio para el espectrograma; prueba con WAV o MP3.',
    micErr:
      'No se pudo acceder al micrófono. Concede permiso o sube un archivo.',
    requiredErr:
      'Introduce título de grabación, nombre del grabador y wilaya o región.',
    saveErr: 'No se pudo guardar la contribución.',
    genericErr: 'Se produjo un error inesperado.',
    defaultSource: 'Contribución de miembro al archivo',
    phTitle: 'Ej.: Canto matinal de Jilguero silvestre — Altos de Chrea',
    phRecordist: 'Nombre completo del grabador',
    phSource: 'Ej.: club local, observatorio o grabación de campo propia',
    phRing: 'Ej.: DZ-16-2025-0412',
    phNotes: 'Indica clima, micrófono utilizado o detalles de los pasajes...',
    audioPromptTitle: 'Elige un archivo de audio (WAV, MP3, OGG, M4A)',
    audioPromptSub:
      'El espectrograma y la frecuencia pico se extraen automáticamente',
    browseBtn: 'Explorar dispositivo',
    peakLabel: 'Frecuencia pico:',
    bandLabel: 'Banda:',
    codeAssignedLabel: 'Código de catálogo asignado:',
  },
};

const VOCALIZATION_OPTIONS: VocalizationType[] = [
  'تغريد كامل',
  'نداء تواصل',
  'نداء إنذار',
  'تغريد تلقين',
  'لهجة نادرة',
];

const ORIGIN_OPTIONS: OriginType[] = ['طبيعي / بري', 'في الأسر / مربى'];

const SECTION_KEYS: Array<Exclude<LibrarySectionId, 'all'>> = [
  'goldfinch',
  'companion',
  'wild',
  'captive',
  'calls',
  'rare',
];

export const SubmitRecordingPanel: React.FC<SubmitRecordingPanelProps> = ({
  initialSpeciesKey,
  onSubmitted,
}) => {
  const { profile } = useAuth();
  const {
    lang,
    t,
    getFamilyLabel,
    getPasserineDisplayName,
    getWilayaLabel,
    getCountryLabel,
    translateEnum,
  } = useLanguage();
  const copy = SUBMIT_COPY[lang];

  const [speciesKey, setSpeciesKey] = useState<SpeciesKey>(
    initialSpeciesKey || 'goldfinch'
  );
  const [section, setSection] = useState<Exclude<LibrarySectionId, 'all'>>(
    initialSpeciesKey && initialSpeciesKey !== 'goldfinch' ? 'companion' : 'goldfinch'
  );

  useEffect(() => {
    if (initialSpeciesKey) {
      setSpeciesKey(initialSpeciesKey);
      setSection(initialSpeciesKey === 'goldfinch' ? 'goldfinch' : 'companion');
    }
  }, [initialSpeciesKey]);

  const [vocalizationType, setVocalizationType] =
    useState<VocalizationType>('تغريد كامل');
  const [originType, setOriginType] = useState<OriginType>('طبيعي / بري');
  const [country, setCountry] = useState('الجزائر');
  const [wilayaOrCountry, setWilayaOrCountry] = useState('تيزي وزو');
  const [titleAr, setTitleAr] = useState('');
  const [recordistName, setRecordistName] = useState(
    profile?.displayName || 'ابو ادم'
  );
  const [source, setSource] = useState(profile?.association || '');
  const [license, setLicense] = useState(LICENSE_OPTIONS[0].value);
  const [ringNumber, setRingNumber] = useState(profile?.breederRingCode || '');
  const [altitudeM, setAltitudeM] = useState('450');
  const [acousticNotes, setAcousticNotes] = useState('');

  useEffect(() => {
    if (profile) {
      setRecordistName(profile.displayName);
      if (profile.wilaya) setWilayaOrCountry(profile.wilaya);
      if (profile.association) setSource(profile.association);
      if (profile.breederRingCode) setRingNumber(profile.breederRingCode);
    }
  }, [profile]);

  const [audioBase64, setAudioBase64] = useState<string | null>(null);
  const [audioMimeType, setAudioMimeType] = useState<string>('audio/wav');
  const [fileName, setFileName] = useState<string>('');
  const [spectrogram, setSpectrogram] = useState<SpectrogramData | null>(null);
  const [isRecordingMic, setIsRecordingMic] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successRecording, setSuccessRecording] = useState<Recording | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const processSelectedFile = async (file: File) => {
    setErrorMsg(null);
    setFileName(file.name);
    setAudioMimeType(file.type || 'audio/wav');
    try {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setAudioBase64(reader.result);
        }
      };
      reader.readAsDataURL(file);

      const decoded = await decodeAudioFileToSpectrogram(file);
      setSpectrogram(decoded.spectrogram);
    } catch {
      setErrorMsg(copy.decodeErr);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processSelectedFile(file);
    }
  };

  const handleToggleMic = async () => {
    setErrorMsg(null);
    if (isRecordingMic && mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecordingMic(false);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      recorder.onstop = async () => {
        stream.getTracks().forEach((tr) => tr.stop());
        const blob = new Blob(chunksRef.current, {
          type: recorder.mimeType || 'audio/webm',
        });
        const file = new File([blob], `mic_capture_${Date.now()}.webm`, {
          type: blob.type,
        });
        await processSelectedFile(file);
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecordingMic(true);
    } catch {
      setErrorMsg(copy.micErr);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessRecording(null);

    if (!titleAr.trim() || !recordistName.trim() || !wilayaOrCountry.trim()) {
      setErrorMsg(copy.requiredErr);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/recordings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          speciesKey,
          section,
          vocalizationType,
          originType,
          country,
          wilayaOrCountry,
          titleAr,
          recordistName,
          source: source.trim() || copy.defaultSource,
          license,
          ringNumber,
          altitudeM: Number(altitudeM) || 350,
          acousticNotes,
          durationSec: spectrogram?.stats.durationSec ?? 24,
          peakFreqKhz: spectrogram?.stats.peakFreqKhz ?? 5.6,
          freqRangeKhz: spectrogram?.stats.bandwidthKhz ?? '2.2 - 8.2',
          audioBase64,
          audioMimeType,
        }),
      });

      const data = (await response.json()) as {
        recording?: Recording;
        error?: string;
      };
      if (!response.ok || !data.recording) {
        throw new Error(data.error || copy.saveErr);
      }

      setSuccessRecording(data.recording);
      onSubmitted(data.recording);
      setTitleAr('');
      setAcousticNotes('');
      setRingNumber('');
      setAudioBase64(null);
      setFileName('');
      setSpectrogram(null);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : copy.genericErr);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-5xl">
      <div className="mb-6 border-b border-[#E5E0D8] pb-4">
        <h2 className="font-serif text-3xl font-bold text-[#1A1D1A]">{t.submit.h2}</h2>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#4E544E]">
          {t.submit.lead}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-8 rounded-lg border border-[#E4DFD5] bg-white p-6 lg:grid-cols-12"
      >
        <div className="space-y-5 lg:col-span-7">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#3C413C]">
              {t.submit.titleLabel}
            </label>
            <input
              type="text"
              required
              value={titleAr}
              onChange={(e) => setTitleAr(e.target.value)}
              placeholder={copy.phTitle}
              className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#3C413C]">
                {t.submit.speciesLabel}
              </label>
              <select
                value={speciesKey}
                onChange={(e) => setSpeciesKey(e.target.value as SpeciesKey)}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2.5 text-sm text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
              >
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
                          {lang === 'ar' && sp.localDzName
                            ? `${sp.ar} — ${sp.localDzName}`
                            : getPasserineDisplayName(sp)}{' '}
                          ({sp.latin})
                        </option>
                      ))}
                    </optgroup>
                  );
                })}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#3C413C]">
                {t.submit.sectionLabel}
              </label>
              <select
                value={section}
                onChange={(e) =>
                  setSection(e.target.value as Exclude<LibrarySectionId, 'all'>)
                }
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2.5 text-sm text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
              >
                {SECTION_KEYS.map((sec) => (
                  <option key={sec} value={sec}>
                    {t.library.sections[sec].label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#3C413C]">
                {t.submit.vocalizationLabel}
              </label>
              <select
                value={vocalizationType}
                onChange={(e) =>
                  setVocalizationType(e.target.value as VocalizationType)
                }
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2.5 text-sm text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
              >
                {VOCALIZATION_OPTIONS.map((v) => (
                  <option key={v} value={v}>
                    {translateEnum(v)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#3C413C]">
                {t.submit.originLabel}
              </label>
              <select
                value={originType}
                onChange={(e) => setOriginType(e.target.value as OriginType)}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2.5 text-sm text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
              >
                {ORIGIN_OPTIONS.map((o) => (
                  <option key={o} value={o}>
                    {translateEnum(o)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#3C413C]">
                {t.submit.countryLabel}
              </label>
              <select
                value={country}
                onChange={(e) => {
                  const val = e.target.value;
                  setCountry(val);
                  if (val === 'الجزائر') setWilayaOrCountry('تيزي وزو');
                  else setWilayaOrCountry(val);
                }}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2.5 text-sm text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
              >
                {COUNTRIES_LIST.map((c) => (
                  <option key={c} value={c}>
                    {getCountryLabel(c)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#3C413C]">
                {t.submit.wilayaLabel}
              </label>
              {country === 'الجزائر' ? (
                <select
                  value={wilayaOrCountry}
                  onChange={(e) => setWilayaOrCountry(e.target.value)}
                  className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2.5 text-sm text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
                >
                  {ALGERIAN_WILAYA_CODES.map((w) => (
                    <option key={w.code} value={w.name}>
                      {w.code} — {getWilayaLabel(w.name)}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  value={wilayaOrCountry}
                  onChange={(e) => setWilayaOrCountry(e.target.value)}
                  className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2.5 text-sm text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
                />
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#3C413C]">
                {t.submit.altitudeLabel}
              </label>
              <input
                type="number"
                value={altitudeM}
                onChange={(e) => setAltitudeM(e.target.value)}
                dir="ltr"
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2.5 font-mono text-sm text-[#1A1D1A] tabular-nums focus:border-[#1B4332] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#3C413C]">
                {t.submit.recordistLabel}
              </label>
              <input
                type="text"
                required
                value={recordistName}
                onChange={(e) => setRecordistName(e.target.value)}
                placeholder={copy.phRecordist}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#3C413C]">
                {t.submit.sourceLabel}
              </label>
              <input
                type="text"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                placeholder={copy.phSource}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#3C413C]">
                {t.submit.licenseLabel}
              </label>
              <select
                value={license}
                onChange={(e) => setLicense(e.target.value)}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2.5 text-sm text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
              >
                {LICENSE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {LICENSE_LABELS[opt.value]?.[lang] || opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#3C413C]">
                {t.submit.ringLabel}
              </label>
              <input
                type="text"
                value={ringNumber}
                onChange={(e) => setRingNumber(e.target.value)}
                placeholder={copy.phRing}
                dir="ltr"
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3.5 py-2.5 font-mono text-sm text-[#1A1D1A] tabular-nums focus:border-[#1B4332] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#3C413C]">
              {t.submit.notesLabel}
            </label>
            <textarea
              rows={3}
              value={acousticNotes}
              onChange={(e) => setAcousticNotes(e.target.value)}
              placeholder={copy.phNotes}
              className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
            />
          </div>
        </div>

        {/* Audio File & Live Spectrogram Preview Column */}
        <div className="flex flex-col justify-between space-y-5 border-t border-[#E5E0D8] pt-5 lg:col-span-5 lg:border-t-0 lg:border-s lg:ps-6 lg:pt-0">
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-[#1A1D1A]">
              {t.submit.audioSectionTitle}
            </h3>

            <div className="rounded-md border border-dashed border-[#C7C0B3] bg-[#FAF9F6] p-5 text-center">
              <Upload className="mx-auto mb-2 h-6 w-6 text-[#1B4332]" />
              <p className="text-sm font-medium text-[#1A1D1A]">
                {copy.audioPromptTitle}
              </p>
              <p className="mt-1 text-xs text-[#6D736D]">{copy.audioPromptSub}</p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                <label className="cursor-pointer rounded-md bg-[#1B4332] px-4 py-2 text-xs font-medium text-white hover:bg-[#143326]">
                  <span>{copy.browseBtn}</span>
                  <input
                    type="file"
                    accept="audio/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>

                <button
                  type="button"
                  onClick={handleToggleMic}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-3.5 py-2 text-xs font-medium ${
                    isRecordingMic
                      ? 'border-[#9A3412] bg-[#9A3412] text-white'
                      : 'border-[#D8D2C7] bg-white text-[#1A1D1A] hover:border-[#1B4332]'
                  }`}
                >
                  {isRecordingMic ? (
                    <>
                      <Square className="h-3.5 w-3.5" />
                      <span>{t.submit.recordMicStop}</span>
                    </>
                  ) : (
                    <>
                      <Mic className="h-3.5 w-3.5" />
                      <span>{t.submit.recordMicStart}</span>
                    </>
                  )}
                </button>
              </div>

              {fileName && (
                <p className="mt-3 font-mono text-xs text-[#1B4332]" dir="ltr">
                  {fileName}
                </p>
              )}
            </div>

            {spectrogram && (
              <div className="space-y-2">
                <SpectrogramCanvas
                  spectrogram={spectrogram}
                  progress={0}
                  durationSec={spectrogram.stats.durationSec}
                  height={130}
                />
                <div className="flex items-center justify-between text-xs text-[#5C635C]">
                  <span>
                    {copy.peakLabel}{' '}
                    <span dir="ltr" className="font-mono font-medium text-[#1A1D1A] tabular-nums">
                      {spectrogram.stats.peakFreqKhz} kHz
                    </span>
                  </span>
                  <span>
                    {copy.bandLabel}{' '}
                    <span dir="ltr" className="font-mono font-medium text-[#1A1D1A] tabular-nums">
                      {spectrogram.stats.bandwidthKhz} kHz
                    </span>
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3 border-t border-[#E5E0D8] pt-4">
            {errorMsg && (
              <p className="rounded-md border border-[#9A3412]/30 bg-[#9A3412]/5 px-3 py-2 text-xs text-[#9A3412]">
                {errorMsg}
              </p>
            )}

            {successRecording && (
              <div className="flex items-start gap-2 rounded-md border border-[#1B4332]/30 bg-[#1B4332]/5 p-3 text-xs text-[#1B4332]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  <p className="font-semibold">{t.submit.successTitle}</p>
                  <p className="mt-1">
                    {copy.codeAssignedLabel}{' '}
                    <span dir="ltr" className="font-mono font-semibold tabular-nums">
                      {successRecording.catalogCode}
                    </span>
                  </p>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-md bg-[#1B4332] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#143326] disabled:opacity-50"
            >
              {isSubmitting ? t.submit.submittingBtn : t.submit.submitBtn}
            </button>
          </div>
        </div>
      </form>
    </section>
  );
};
