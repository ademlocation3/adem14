import {
  Download,
  Pause,
  Play,
  Plus,
  Repeat,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import type { LanguageCode } from '../i18n/domainTranslations';
import type {
  DeliveryTechnique,
  LexiconEntry,
  NoteStructure,
  NoteSynthPreset,
  RhythmFamily,
  SongPosition,
  ThroatRegister,
} from '../types';
import {
  prepareLexiconNoteAudio,
  prepareLexiconSequenceAudio,
  type PreparedAudio,
} from '../utils/bioacoustics';
import { formatDuration } from '../utils/constants';
import { SpectrogramCanvas } from './SpectrogramCanvas';

interface LexiconPanelProps {
  lexicon: LexiconEntry[];
  onLexiconAdded: (entry: LexiconEntry) => void;
}

const THROAT_REGISTERS: ThroatRegister[] = [
  'الحلق الحاد (العلوي)',
  'الحلق الصافي (المتوسط)',
  'الحلق الرخيم (الغليظ)',
  'الحلق المعدني المبحوح',
];

const DELIVERY_TECHNIQUES: DeliveryTechnique[] = [
  'نقر متقطع',
  'رش متصل سريع',
  'سحب وتطويل',
  'ترديد متموج',
  'قذف ارتدادي',
];

const SONG_POSITIONS: SongPosition[] = [
  'الاستهلال والمقدمة',
  'الطلعة التصاعدية',
  'قلب التغريد',
  'الرش والتصعيد',
  'القفلة والختام',
  'نداء مستقل',
];

const RHYTHM_FAMILIES: RhythmFamily[] = [
  'الوزن الخفيف السريع',
  'الوزن المتوسط المتوازن',
  'الوزن الثقيل الممدود',
  'الوزن المتسارع المعلق',
];

const NOTE_STRUCTURES: NoteStructure[] = [
  'فردية',
  'مزدوجة',
  'ثلاثية مركبة',
  'سلسلة متكررة',
];

const SYNTH_PRESET_OPTIONS: Array<{
  value: NoteSynthPreset;
  labels: Record<LanguageCode, string>;
}> = [
  {
    value: 'note_tsiwitt_call',
    labels: {
      ar: 'نغمة تسي-ويت الحادة (نداء فردي)',
      fr: 'Cri aigu Tsi-witt (appel simple)',
      en: 'Sharp Tsi-witt call (single call)',
      es: 'Reclamo agudo Tsi-witt (llamada simple)',
    },
  },
  {
    value: 'note_bliba_liquid',
    labels: {
      ar: 'البليبة الثلاثية المائية',
      fr: 'Bliba triple liquide',
      en: 'Liquid triple Bliba',
      es: 'Bliba triple líquida',
    },
  },
  {
    value: 'note_double_couplet',
    labels: {
      ar: 'النغمة المزدوجة المتلازمة',
      fr: 'Double couplet lié',
      en: 'Linked double couplet',
      es: 'Pareado doble enlazado',
    },
  },
  {
    value: 'note_talaa_ascending',
    labels: {
      ar: 'الطلعة التصاعدية الجبلية',
      fr: 'Talaa montante ascendante',
      en: 'Mountain ascending Talaa',
      es: 'Subida ascendente montana',
    },
  },
  {
    value: 'note_rash_cascade',
    labels: {
      ar: 'الرشّ المتصل المتسارع',
      fr: 'Cascade rapide accélérée',
      en: 'Accelerating rapid cascade',
      es: 'Cascada rápida acelerada',
    },
  },
  {
    value: 'note_bell_chime',
    labels: {
      ar: 'الجرس الحديدي العالي',
      fr: 'Clochette métallique aiguë',
      en: 'High metallic bell chime',
      es: 'Campanilla metálica aguda',
    },
  },
  {
    value: 'note_tartil_warble',
    labels: {
      ar: 'الترتيل الرخيم الممدود',
      fr: 'Gazouillis grave prolongé',
      en: 'Elongated mellow warble',
      es: 'Gorjeo grave prolongado',
    },
  },
  {
    value: 'note_qafla_closing',
    labels: {
      ar: 'القفلة المائلة الختامية',
      fr: 'Qafla descendante finale',
      en: 'Sloping closing Qafla cadence',
      es: 'Remate descendente final Qafla',
    },
  },
  {
    value: 'note_ricochet_snap',
    labels: {
      ar: 'القذف الارتدادي المزدوج',
      fr: 'Rebond percutant double',
      en: 'Double ricochet snap',
      es: 'Rebote percusivo doble',
    },
  },
  {
    value: 'note_ataba_intro',
    labels: {
      ar: 'العتبة التمهيدية الثلاثية',
      fr: 'Ataba introductive triple',
      en: 'Introductory triple Ataba',
      es: 'Ataba introductoria triple',
    },
  },
  {
    value: 'note_metallic_buzz',
    labels: {
      ar: 'التشريح النحاسي المزدوج',
      fr: 'Bourdonnement cuivré double',
      en: 'Double metallic buzz',
      es: 'Zumbido metálico doble',
    },
  },
  {
    value: 'note_alarm_sharp',
    labels: {
      ar: 'صيحة الإنذار الحادة',
      fr: 'Cri d’alarme strident',
      en: 'Sharp alarm call',
      es: 'Grito agudo de alarma',
    },
  },
];

const LEX_COPY: Record<
  LanguageCode,
  {
    eyebrow: string;
    paired: string;
    unpaired: string;
    phoneticPrefix: string;
    playAria: string;
    pauseAria: string;
    loopAria: string;
    loopBtn: string;
    downloadAria: string;
    throatLabel: string;
    deliveryLabel: string;
    positionLabel: string;
    rhythmLabel: string;
    structureLabel: string;
    pairedShort: string;
    unpairedShort: string;
    freqBandLabel: string;
    roleLabel: string;
    distinctionLabel: string;
    regionLabel: string;
    creditLabel: string;
    requiredErr: string;
    saveErr: string;
    genericErr: string;
    fieldNoteName: string;
    phNoteName: string;
    fieldPhonetic: string;
    phPhonetic: string;
    fieldThroat: string;
    fieldDelivery: string;
    fieldPosition: string;
    fieldRhythm: string;
    fieldStructure: string;
    fieldSynth: string;
    fieldTempo: string;
    fieldPeakFreq: string;
    fieldRegion: string;
    fieldContributor: string;
    fieldRole: string;
    phRole: string;
    fieldDistinction: string;
    phDistinction: string;
    savingBtn: string;
    seqCountSuffix: string;
    removeFromSeqAria: string;
    allThroatOpt: string;
    allDeliveryOpt: string;
    allPositionOpt: string;
    allRhythmOpt: string;
    structureFilterLabel: string;
    allStructureBtn: string;
    emptyMsg: string;
    resetBtn: string;
  }
> = {
  ar: {
    eyebrow: 'المرجع التحليلي للغة الحسون — chard-dz',
    paired: 'خصائص مزدوجة',
    unpaired: 'نوطة مفردة / غير مزدوجة',
    phoneticPrefix: 'النطق الصوتي:',
    playAria: 'تشغيل النوطة',
    pauseAria: 'إيقاف النوطة',
    loopAria: 'تكرار مستمر للتدريب السمعي',
    loopBtn: 'تكرار',
    downloadAria: 'تنزيل عينة النوطة',
    throatLabel: 'الحلق (الطبقة)',
    deliveryLabel: 'طريقة الأداء',
    positionLabel: 'الموقع في التغريد',
    rhythmLabel: 'عائلة الوزن والإيقاع',
    structureLabel: 'البنية والازدواج',
    pairedShort: 'مزدوجة',
    unpairedShort: 'غير مزدوجة',
    freqBandLabel: 'النطاق الترددي',
    roleLabel: 'التوظيف:',
    distinctionLabel: 'الخصائص والتمييز:',
    regionLabel: 'النطاق الإقليمي:',
    creditLabel: 'توثيق:',
    requiredErr: 'يرجى إدخال اسم النوطة، النطق الصوتي، التوظيف، واسم المساهم.',
    saveErr: 'تعذر حفظ النوطة في المعجم.',
    genericErr: 'حدث خطأ أثناء الإضافة.',
    fieldNoteName: 'اسم النوطة / المقطع *',
    phNoteName: 'مثال: البليبة الساحلية المزدوجة',
    fieldPhonetic: 'النطق الصوتي (الكتابة المقطعية) *',
    phPhonetic: 'مثال: Bli-bli-wit · بْلِي-بْلِي-وِت',
    fieldThroat: 'الحلق (الطبقة الصوتية)',
    fieldDelivery: 'طريقة الأداء',
    fieldPosition: 'الموقع في التغريد',
    fieldRhythm: 'العائلة حسب الوزن والإيقاع',
    fieldStructure: 'البنية (فردية / مزدوجة)',
    fieldSynth: 'النموذج الصوتي المرجعي للتشغيل',
    fieldTempo: 'الإيقاع التقديري (نبضة/ث)',
    fieldPeakFreq: 'التردد الذروي (kHz) والنطاق',
    fieldRegion: 'النطاق الجغرافي',
    fieldContributor: 'اسم الموثّق / المساهم *',
    fieldRole: 'التوظيف الصوتي في بنية التغريد *',
    phRole: 'اشرح دور النوطة في بناء التغريد (استفتاح، ربط، ذروة، قفلة...)',
    fieldDistinction: 'الخصائص وملاحظات التمييز عن الدخيل',
    phDistinction: 'ملاحظات النقاء، الفواصل الزمنية، وكيفية تمييزها عن أصوات الطيور المرافقة...',
    savingBtn: 'جاري الحفظ...',
    seqCountSuffix: 'مقاطع متتالية',
    removeFromSeqAria: 'إزالة من الجملة',
    allThroatOpt: 'الحلق: الكل',
    allDeliveryOpt: 'الأداء: الكل',
    allPositionOpt: 'الموقع: الكل',
    allRhythmOpt: 'الوزن والإيقاع: الكل',
    structureFilterLabel: 'البنية:',
    allStructureBtn: 'الكل',
    emptyMsg: 'لا توجد نوطات مطابقة لمعايير التصفية المحددة.',
    resetBtn: 'إعادة ضبط المرشحات',
  },
  fr: {
    eyebrow: 'Référentiel analytique du chant du Chardonneret — chard-dz',
    paired: 'Propriétés doubles',
    unpaired: 'Note simple / non doublée',
    phoneticPrefix: 'Notation phonétique :',
    playAria: 'Lire la note',
    pauseAria: 'Mettre en pause',
    loopAria: 'Lecture en boucle pour entraînement auditif',
    loopBtn: 'Boucle',
    downloadAria: 'Télécharger l’échantillon WAV',
    throatLabel: 'Registre vocal',
    deliveryLabel: 'Technique d’exécution',
    positionLabel: 'Position dans la strophe',
    rhythmLabel: 'Famille rythmique',
    structureLabel: 'Structure & couplage',
    pairedShort: 'doublée',
    unpairedShort: 'non doublée',
    freqBandLabel: 'Bande de fréquences',
    roleLabel: 'Rôle musical :',
    distinctionLabel: 'Critères distinctifs :',
    regionLabel: 'Aire d’usage :',
    creditLabel: 'Auteur :',
    requiredErr: 'Veuillez saisir le nom de la note, la phonétique, le rôle et le contributeur.',
    saveErr: 'Impossible d’enregistrer cette note dans le lexique.',
    genericErr: 'Une erreur est survenue lors de l’ajout.',
    fieldNoteName: 'Nom de la note / motif *',
    phNoteName: 'Ex. : Bliba côtière double',
    fieldPhonetic: 'Notation phonétique syllabique *',
    phPhonetic: 'Ex. : Bli-bli-wit',
    fieldThroat: 'Registre de gorge',
    fieldDelivery: 'Technique d’exécution',
    fieldPosition: 'Position dans le chant',
    fieldRhythm: 'Famille rythmique',
    fieldStructure: 'Structure (simple / double)',
    fieldSynth: 'Modèle acoustique de référence',
    fieldTempo: 'Cadence estimée (impulsions/s)',
    fieldPeakFreq: 'Pic (kHz) et bande spectrale',
    fieldRegion: 'Aire géographique',
    fieldContributor: 'Nom du contributeur *',
    fieldRole: 'Fonction dans l’architecture du chant *',
    phRole: 'Décrivez la fonction (prélude, liaison, climax, finale...)',
    fieldDistinction: 'Critères de pureté et distinction',
    phDistinction: 'Notes sur la pureté, les silences et la distinction des espèces compagnes...',
    savingBtn: 'Enregistrement...',
    seqCountSuffix: 'motifs enchaînés',
    removeFromSeqAria: 'Retirer de la séquence',
    allThroatOpt: 'Registre : Tous',
    allDeliveryOpt: 'Technique : Toutes',
    allPositionOpt: 'Position : Toutes',
    allRhythmOpt: 'Rythme : Tous',
    structureFilterLabel: 'Structure :',
    allStructureBtn: 'Toutes',
    emptyMsg: 'Aucune note ne correspond aux critères de filtrage actifs.',
    resetBtn: 'Réinitialiser les filtres',
  },
  en: {
    eyebrow: 'Analytical Reference for Goldfinch Bioacoustics — chard-dz',
    paired: 'Double / paired form',
    unpaired: 'Single / unpaired form',
    phoneticPrefix: 'Phonetic notation:',
    playAria: 'Play note',
    pauseAria: 'Pause note',
    loopAria: 'Continuous loop for ear training',
    loopBtn: 'Loop',
    downloadAria: 'Download WAV sample',
    throatLabel: 'Throat Register',
    deliveryLabel: 'Delivery Technique',
    positionLabel: 'Song Position',
    rhythmLabel: 'Rhythm & Meter',
    structureLabel: 'Structure & Pairing',
    pairedShort: 'paired',
    unpairedShort: 'unpaired',
    freqBandLabel: 'Frequency Band',
    roleLabel: 'Role:',
    distinctionLabel: 'Acoustic traits:',
    regionLabel: 'Regional usage:',
    creditLabel: 'Credit:',
    requiredErr: 'Please enter the note name, phonetic notation, function role, and contributor.',
    saveErr: 'Unable to save note to the lexicon.',
    genericErr: 'An error occurred while saving.',
    fieldNoteName: 'Note / Syllable Name *',
    phNoteName: 'e.g., Double Coastal Bliba',
    fieldPhonetic: 'Phonetic Syllabic Transcription *',
    phPhonetic: 'e.g., Bli-bli-wit',
    fieldThroat: 'Throat Register',
    fieldDelivery: 'Delivery Technique',
    fieldPosition: 'Song Position',
    fieldRhythm: 'Rhythm Family',
    fieldStructure: 'Structure (Single / Double)',
    fieldSynth: 'Reference Acoustic Synth Preset',
    fieldTempo: 'Estimated Tempo (pulses/s)',
    fieldPeakFreq: 'Peak Freq (kHz) & Bandwidth',
    fieldRegion: 'Geographic Region',
    fieldContributor: 'Contributor Name *',
    fieldRole: 'Vocal Role in Song Architecture *',
    phRole: 'Describe role in phrase structure (intro, bridge, climax, closing...)',
    fieldDistinction: 'Clarity & Distinction Notes',
    phDistinction: 'Notes on purity, intervals, and differentiation from companion finches...',
    savingBtn: 'Saving...',
    seqCountSuffix: 'chained syllables',
    removeFromSeqAria: 'Remove from sequence',
    allThroatOpt: 'Register: All',
    allDeliveryOpt: 'Delivery: All',
    allPositionOpt: 'Position: All',
    allRhythmOpt: 'Rhythm: All',
    structureFilterLabel: 'Structure:',
    allStructureBtn: 'All',
    emptyMsg: 'No lexicon notes match the current filter criteria.',
    resetBtn: 'Reset Filters',
  },
  es: {
    eyebrow: 'Referencia analítica del canto del jilguero — chard-dz',
    paired: 'Propiedades dobles',
    unpaired: 'Nota simple / no doble',
    phoneticPrefix: 'Notación fonética:',
    playAria: 'Reproducir nota',
    pauseAria: 'Pausar nota',
    loopAria: 'Repetición continua para entrenamiento auditivo',
    loopBtn: 'Bucle',
    downloadAria: 'Descargar muestra WAV',
    throatLabel: 'Registro de garganta',
    deliveryLabel: 'Técnica de ejecución',
    positionLabel: 'Posición en el canto',
    rhythmLabel: 'Familia rítmica',
    structureLabel: 'Estructura y emparejado',
    pairedShort: 'doble',
    unpairedShort: 'no doble',
    freqBandLabel: 'Banda de frecuencia',
    roleLabel: 'Función:',
    distinctionLabel: 'Rasgos distintivos:',
    regionLabel: 'Uso regional:',
    creditLabel: 'Autoría:',
    requiredErr: 'Introduce el nombre de la nota, fonética, función y colaborador.',
    saveErr: 'No se pudo guardar la nota en el léxico.',
    genericErr: 'Se produjo un error al guardar.',
    fieldNoteName: 'Nombre de la nota / pasaje *',
    phNoteName: 'Ej.: Bliba costera doble',
    fieldPhonetic: 'Transcripción fonética silábica *',
    phPhonetic: 'Ej.: Bli-bli-wit',
    fieldThroat: 'Registro de garganta',
    fieldDelivery: 'Técnica de ejecución',
    fieldPosition: 'Posición en el canto',
    fieldRhythm: 'Familia rítmica',
    fieldStructure: 'Estructura (simple / doble)',
    fieldSynth: 'Modelo acústico de referencia',
    fieldTempo: 'Ritmo estimado (pulsos/s)',
    fieldPeakFreq: 'Pico (kHz) y banda',
    fieldRegion: 'Ámbito geográfico',
    fieldContributor: 'Nombre del colaborador *',
    fieldRole: 'Función sonora en el canto *',
    phRole: 'Describe su papel (inicio, enlace, clímax, remate...)',
    fieldDistinction: 'Pureza y diferenciación',
    phDistinction: 'Notas sobre limpieza, pausas y distinción frente a otras aves...',
    savingBtn: 'Guardando...',
    seqCountSuffix: 'pasajes encadenados',
    removeFromSeqAria: 'Quitar de la secuencia',
    allThroatOpt: 'Registro: Todos',
    allDeliveryOpt: 'Técnica: Todas',
    allPositionOpt: 'Posición: Todas',
    allRhythmOpt: 'Ritmo: Todos',
    structureFilterLabel: 'Estructura:',
    allStructureBtn: 'Todas',
    emptyMsg: 'No hay notas que coincidan con los filtros seleccionados.',
    resetBtn: 'Restablecer filtros',
  },
};

interface LexiconCardProps {
  entry: LexiconEntry;
  activePlayId: string | null;
  onPlayStart: (id: string) => void;
  onAddToSequence: (entry: LexiconEntry) => void;
}

const LexiconCard: React.FC<LexiconCardProps> = ({
  entry,
  activePlayId,
  onPlayStart,
  onAddToSequence,
}) => {
  const { lang, t, translateEnum } = useLanguage();
  const copy = LEX_COPY[lang];

  const [prepared, setPrepared] = useState<PreparedAudio | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loopMode, setLoopMode] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    let active = true;
    prepareLexiconNoteAudio(entry).then((res) => {
      if (active) setPrepared(res);
    });
    return () => {
      active = false;
    };
  }, [entry]);

  useEffect(() => {
    if (activePlayId !== entry.id && isPlaying && audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }, [activePlayId, entry.id, isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.loop = loopMode;
    }
  }, [loopMode]);

  useEffect(() => {
    return () => {
      if (audioRef.current) audioRef.current.pause();
    };
  }, []);

  const ensureAudio = () => {
    if (!prepared) return null;
    if (!audioRef.current) {
      const el = new Audio(prepared.wavUrl);
      el.loop = loopMode;
      el.addEventListener('timeupdate', () => setCurrentTime(el.currentTime));
      el.addEventListener('ended', () => {
        if (!el.loop) {
          setIsPlaying(false);
          setCurrentTime(0);
        }
      });
      audioRef.current = el;
    }
    return audioRef.current;
  };

  const togglePlay = async () => {
    const el = ensureAudio();
    if (!el) return;
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else {
      onPlayStart(entry.id);
      await el.play();
      setIsPlaying(true);
    }
  };

  const handleSeek = (ratio: number) => {
    const el = ensureAudio();
    if (!el) return;
    const dur =
      Number.isFinite(el.duration) && el.duration > 0 ? el.duration : entry.durationSec;
    el.currentTime = ratio * dur;
    setCurrentTime(el.currentTime);
  };

  const handleDownload = () => {
    if (!prepared) return;
    const link = document.createElement('a');
    link.href = prepared.wavUrl;
    link.download = `${entry.lexiconCode}_chard-dz.wav`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const progressRatio =
    entry.durationSec > 0 ? Math.min(1, currentTime / entry.durationSec) : 0;

  return (
    <article className="flex flex-col justify-between rounded-lg border border-[#E4DFD5] bg-white p-5">
      <div>
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C635C]">
          <div className="flex flex-wrap items-center gap-2">
            <span dir="ltr" className="font-mono font-semibold text-[#1B4332] tabular-nums">
              {entry.lexiconCode}
            </span>
            <span aria-hidden="true">·</span>
            <span>{translateEnum(entry.noteStructure)}</span>
            <span aria-hidden="true">·</span>
            <span>{entry.isPaired ? copy.paired : copy.unpaired}</span>
          </div>
          <span dir="ltr" className="font-mono text-xs font-medium text-[#1A1D1A] tabular-nums">
            {entry.peakFreqKhz.toFixed(1)} kHz
          </span>
        </div>

        <h3 className="text-lg font-bold text-[#1A1D1A]">{entry.nameAr}</h3>
        <p className="mt-0.5 text-xs font-medium text-[#9A3412]">
          {copy.phoneticPrefix} {entry.phoneticNotation}
        </p>

        <div className="my-3.5 space-y-2.5">
          <SpectrogramCanvas
            spectrogram={prepared?.spectrogram ?? null}
            progress={progressRatio}
            durationSec={entry.durationSec}
            height={82}
            onSeek={handleSeek}
          />

          <div className="flex items-center justify-between gap-2 rounded-md border border-[#E8E4DC] bg-[#F7F5F0] px-3 py-2">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={togglePlay}
                disabled={!prepared}
                aria-label={isPlaying ? copy.pauseAria : copy.playAria}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#1B4332] text-white hover:bg-[#143326] disabled:opacity-50"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>

              <button
                type="button"
                onClick={() => setLoopMode((v) => !v)}
                aria-label={copy.loopAria}
                title={copy.loopAria}
                className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  loopMode
                    ? 'border-[#1B4332] bg-[#1B4332]/10 text-[#1B4332]'
                    : 'border-[#D8D2C7] bg-white text-[#5C635C] hover:text-[#1A1D1A]'
                }`}
              >
                <Repeat className="h-3 w-3" />
                <span>{copy.loopBtn}</span>
              </button>

              <span dir="ltr" className="font-mono text-xs text-[#4E544E] tabular-nums">
                {formatDuration(currentTime)} / {formatDuration(entry.durationSec)}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleDownload}
                disabled={!prepared}
                aria-label={copy.downloadAria}
                className="rounded-md border border-[#D8D2C7] bg-white p-1.5 text-[#4E544E] hover:border-[#1B4332] hover:text-[#1B4332]"
              >
                <Download className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onAddToSequence(entry)}
                className="inline-flex items-center gap-1 rounded-md border border-[#1B4332]/40 bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#1B4332] whitespace-nowrap shrink-0 hover:bg-[#1B4332]/5"
              >
                <Plus className="h-3 w-3" />
                <span>{t.lexicon.addToSeqBtn}</span>
              </button>
            </div>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-[#EEEAE2] pt-3 text-xs">
          <div>
            <dt className="text-[#6D736D]">{copy.throatLabel}</dt>
            <dd className="mt-0.5 font-semibold text-[#1A1D1A]">
              {translateEnum(entry.throatRegister)}
            </dd>
          </div>
          <div>
            <dt className="text-[#6D736D]">{copy.deliveryLabel}</dt>
            <dd className="mt-0.5 font-semibold text-[#1A1D1A]">
              {translateEnum(entry.deliveryTechnique)}
            </dd>
          </div>
          <div>
            <dt className="text-[#6D736D]">{copy.positionLabel}</dt>
            <dd className="mt-0.5 font-semibold text-[#1A1D1A]">
              {translateEnum(entry.songPosition)}
            </dd>
          </div>
          <div>
            <dt className="text-[#6D736D]">{copy.rhythmLabel}</dt>
            <dd className="mt-0.5 font-semibold text-[#1A1D1A]">
              {translateEnum(entry.rhythmFamily)} ({entry.tempoBpmOrHz})
            </dd>
          </div>
          <div>
            <dt className="text-[#6D736D]">{copy.structureLabel}</dt>
            <dd className="mt-0.5 text-[#1A1D1A]">
              {translateEnum(entry.noteStructure)} ·{' '}
              {entry.isPaired ? copy.pairedShort : copy.unpairedShort}
            </dd>
          </div>
          <div>
            <dt className="text-[#6D736D]">{copy.freqBandLabel}</dt>
            <dd dir="ltr" className="mt-0.5 text-start font-mono text-[#1A1D1A] tabular-nums">
              {entry.freqBandKhz} kHz
            </dd>
          </div>
        </dl>

        <div className="mt-3 space-y-2 border-t border-[#EEEAE2] pt-3 text-xs leading-relaxed">
          <p>
            <span className="font-semibold text-[#1A1D1A]">{copy.roleLabel} </span>
            <span className="text-[#3C413C]">{entry.functionRole}</span>
          </p>
          <p>
            <span className="font-semibold text-[#1A1D1A]">{copy.distinctionLabel} </span>
            <span className="text-[#4E544E]">{entry.distinctionNotes}</span>
          </p>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#EEEAE2] pt-2.5 text-[11px] text-[#6D736D]">
        <span>
          {copy.regionLabel} {translateEnum(entry.regionalUsage)}
        </span>
        <span>
          {copy.creditLabel} {entry.contributorName}
        </span>
      </div>
    </article>
  );
};

export const LexiconPanel: React.FC<LexiconPanelProps> = ({
  lexicon,
  onLexiconAdded,
}) => {
  const { lang, t, translateEnum } = useLanguage();
  const copy = LEX_COPY[lang];
  const { profile } = useAuth();

  const [searchQuery, setSearchQuery] = useState('');
  const [throatFilter, setThroatFilter] = useState<'الكل' | ThroatRegister>('الكل');
  const [techniqueFilter, setTechniqueFilter] =
    useState<'الكل' | DeliveryTechnique>('الكل');
  const [positionFilter, setPositionFilter] = useState<'الكل' | SongPosition>('الكل');
  const [rhythmFilter, setRhythmFilter] = useState<'الكل' | RhythmFamily>('الكل');
  const [structureFilter, setStructureFilter] =
    useState<'الكل' | NoteStructure>('الكل');

  const [activePlayId, setActivePlayId] = useState<string | null>(null);

  const [sequence, setSequence] = useState<LexiconEntry[]>([]);
  const [sequenceAudio, setSequenceAudio] = useState<PreparedAudio | null>(null);
  const [isPlayingSeq, setIsPlayingSeq] = useState(false);
  const [seqProgress, setSeqProgress] = useState(0);
  const seqAudioRef = useRef<HTMLAudioElement | null>(null);

  const [showAddForm, setShowAddForm] = useState(false);
  const [nameAr, setNameAr] = useState('');
  const [phoneticNotation, setPhoneticNotation] = useState('');
  const [throatRegister, setThroatRegister] =
    useState<ThroatRegister>('الحلق الصافي (المتوسط)');
  const [deliveryTechnique, setDeliveryTechnique] =
    useState<DeliveryTechnique>('نقر متقطع');
  const [songPosition, setSongPosition] = useState<SongPosition>('قلب التغريد');
  const [rhythmFamily, setRhythmFamily] =
    useState<RhythmFamily>('الوزن المتوسط المتوازن');
  const [noteStructure, setNoteStructure] = useState<NoteStructure>('فردية');
  const [functionRole, setFunctionRole] = useState('');
  const [freqBandKhz, setFreqBandKhz] = useState('3.6 - 6.8');
  const [peakFreqKhz, setPeakFreqKhz] = useState('5.4');
  const [tempoBpmOrHz, setTempoBpmOrHz] = useState('6.2 نبضة/ث');
  const [regionalUsage, setRegionalUsage] = useState('الجزائر');
  const [distinctionNotes, setDistinctionNotes] = useState('');
  const [synthPreset, setSynthPreset] =
    useState<NoteSynthPreset>('note_bliba_liquid');
  const [contributorName, setContributorName] = useState(
    profile?.displayName || 'ابو ادم'
  );
  const [formError, setFormError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (profile?.displayName) {
      setContributorName(profile.displayName);
    }
  }, [profile]);

  useEffect(() => {
    if (sequence.length === 0) {
      setSequenceAudio(null);
      if (seqAudioRef.current) {
        seqAudioRef.current.pause();
        seqAudioRef.current = null;
      }
      setIsPlayingSeq(false);
      setSeqProgress(0);
      return;
    }
    const built = prepareLexiconSequenceAudio(sequence);
    setSequenceAudio(built);
    if (seqAudioRef.current) {
      seqAudioRef.current.pause();
      seqAudioRef.current = null;
    }
    setIsPlayingSeq(false);
    setSeqProgress(0);
  }, [sequence]);

  useEffect(() => {
    return () => {
      if (seqAudioRef.current) seqAudioRef.current.pause();
    };
  }, []);

  const filtered = useMemo(() => {
    return lexicon.filter((item) => {
      if (throatFilter !== 'الكل' && item.throatRegister !== throatFilter) return false;
      if (techniqueFilter !== 'الكل' && item.deliveryTechnique !== techniqueFilter)
        return false;
      if (positionFilter !== 'الكل' && item.songPosition !== positionFilter) return false;
      if (rhythmFilter !== 'الكل' && item.rhythmFamily !== rhythmFilter) return false;
      if (structureFilter !== 'الكل' && item.noteStructure !== structureFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const hay =
          `${item.lexiconCode} ${item.nameAr} ${item.phoneticNotation} ${item.functionRole} ${item.distinctionNotes} ${item.regionalUsage}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    lexicon,
    throatFilter,
    techniqueFilter,
    positionFilter,
    rhythmFilter,
    structureFilter,
    searchQuery,
  ]);

  const togglePlaySequence = async () => {
    if (!sequenceAudio) return;
    if (!seqAudioRef.current) {
      const el = new Audio(sequenceAudio.wavUrl);
      el.addEventListener('timeupdate', () => {
        if (el.duration > 0) setSeqProgress(el.currentTime / el.duration);
      });
      el.addEventListener('ended', () => {
        setIsPlayingSeq(false);
        setSeqProgress(0);
      });
      seqAudioRef.current = el;
    }
    if (isPlayingSeq) {
      seqAudioRef.current.pause();
      setIsPlayingSeq(false);
    } else {
      setActivePlayId('__sequence__');
      await seqAudioRef.current.play();
      setIsPlayingSeq(true);
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (
      !nameAr.trim() ||
      !phoneticNotation.trim() ||
      !functionRole.trim() ||
      !contributorName.trim()
    ) {
      setFormError(copy.requiredErr);
      return;
    }
    setIsSaving(true);
    try {
      const response = await fetch('/api/lexicon', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nameAr,
          phoneticNotation,
          throatRegister,
          deliveryTechnique,
          songPosition,
          rhythmFamily,
          noteStructure,
          isPaired: noteStructure === 'مزدوجة',
          functionRole,
          freqBandKhz,
          peakFreqKhz: Number(peakFreqKhz) || 5.4,
          tempoBpmOrHz,
          regionalUsage,
          distinctionNotes,
          synthPreset,
          contributorName,
        }),
      });
      const data = (await response.json()) as {
        entry?: LexiconEntry;
        error?: string;
      };
      if (!response.ok || !data.entry) {
        throw new Error(data.error || copy.saveErr);
      }
      onLexiconAdded(data.entry);
      setNameAr('');
      setPhoneticNotation('');
      setFunctionRole('');
      setDistinctionNotes('');
      setShowAddForm(false);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : copy.genericErr);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <section className="mx-auto max-w-[1280px]">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E0D8] pb-4">
        <div>
          <p className="mb-1 text-xs font-medium text-[#9A3412]">{copy.eyebrow}</p>
          <h2 className="font-serif text-3xl font-bold text-[#1A1D1A]">{t.lexicon.h2}</h2>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#4E544E]">
            {t.lexicon.lead}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddForm((v) => !v)}
          className="inline-flex items-center gap-2 rounded-md bg-[#1B4332] px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#143326]"
        >
          <Plus className="h-4 w-4" />
          <span>{showAddForm ? t.lexicon.cancelBtn : t.lexicon.addEntryBtn}</span>
        </button>
      </div>

      {/* Add Lexicon Note Form */}
      {showAddForm && (
        <form
          onSubmit={handleAddNote}
          className="mb-6 rounded-lg border border-[#D8D2C7] bg-white p-6"
        >
          <h3 className="mb-4 text-base font-semibold text-[#1A1D1A]">
            {t.lexicon.formTitle}
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#4E544E]">
                {copy.fieldNoteName}
              </label>
              <input
                type="text"
                required
                value={nameAr}
                onChange={(e) => setNameAr(e.target.value)}
                placeholder={copy.phNoteName}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#4E544E]">
                {copy.fieldPhonetic}
              </label>
              <input
                type="text"
                required
                value={phoneticNotation}
                onChange={(e) => setPhoneticNotation(e.target.value)}
                placeholder={copy.phPhonetic}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#4E544E]">
                {copy.fieldThroat}
              </label>
              <select
                value={throatRegister}
                onChange={(e) => setThroatRegister(e.target.value as ThroatRegister)}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
              >
                {THROAT_REGISTERS.map((item) => (
                  <option key={item} value={item}>
                    {translateEnum(item)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#4E544E]">
                {copy.fieldDelivery}
              </label>
              <select
                value={deliveryTechnique}
                onChange={(e) =>
                  setDeliveryTechnique(e.target.value as DeliveryTechnique)
                }
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
              >
                {DELIVERY_TECHNIQUES.map((d) => (
                  <option key={d} value={d}>
                    {translateEnum(d)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#4E544E]">
                {copy.fieldPosition}
              </label>
              <select
                value={songPosition}
                onChange={(e) => setSongPosition(e.target.value as SongPosition)}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
              >
                {SONG_POSITIONS.map((p) => (
                  <option key={p} value={p}>
                    {translateEnum(p)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#4E544E]">
                {copy.fieldRhythm}
              </label>
              <select
                value={rhythmFamily}
                onChange={(e) => setRhythmFamily(e.target.value as RhythmFamily)}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
              >
                {RHYTHM_FAMILIES.map((r) => (
                  <option key={r} value={r}>
                    {translateEnum(r)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#4E544E]">
                {copy.fieldStructure}
              </label>
              <select
                value={noteStructure}
                onChange={(e) => setNoteStructure(e.target.value as NoteStructure)}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
              >
                {NOTE_STRUCTURES.map((s) => (
                  <option key={s} value={s}>
                    {translateEnum(s)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#4E544E]">
                {copy.fieldSynth}
              </label>
              <select
                value={synthPreset}
                onChange={(e) => setSynthPreset(e.target.value as NoteSynthPreset)}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
              >
                {SYNTH_PRESET_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.labels[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#4E544E]">
                {copy.fieldTempo}
              </label>
              <input
                type="text"
                value={tempoBpmOrHz}
                onChange={(e) => setTempoBpmOrHz(e.target.value)}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#4E544E]">
                {copy.fieldPeakFreq}
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  step="0.1"
                  dir="ltr"
                  value={peakFreqKhz}
                  onChange={(e) => setPeakFreqKhz(e.target.value)}
                  className="w-24 rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-2.5 py-2 font-mono text-sm tabular-nums"
                />
                <input
                  type="text"
                  dir="ltr"
                  value={freqBandKhz}
                  onChange={(e) => setFreqBandKhz(e.target.value)}
                  className="flex-1 rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-2.5 py-2 font-mono text-sm tabular-nums"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#4E544E]">
                {copy.fieldRegion}
              </label>
              <input
                type="text"
                value={regionalUsage}
                onChange={(e) => setRegionalUsage(e.target.value)}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#4E544E]">
                {copy.fieldContributor}
              </label>
              <input
                type="text"
                required
                value={contributorName}
                onChange={(e) => setContributorName(e.target.value)}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <label className="mb-1 block text-xs font-semibold text-[#4E544E]">
                {copy.fieldRole}
              </label>
              <input
                type="text"
                required
                value={functionRole}
                onChange={(e) => setFunctionRole(e.target.value)}
                placeholder={copy.phRole}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <label className="mb-1 block text-xs font-semibold text-[#4E544E]">
                {copy.fieldDistinction}
              </label>
              <input
                type="text"
                value={distinctionNotes}
                onChange={(e) => setDistinctionNotes(e.target.value)}
                placeholder={copy.phDistinction}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>
          </div>

          {formError && <p className="mt-3 text-xs text-[#9A3412]">{formError}</p>}

          <div className="mt-4 flex justify-end">
            <button
              type="submit"
              disabled={isSaving}
              className="rounded-md bg-[#1B4332] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#143326]"
            >
              {isSaving ? copy.savingBtn : t.lexicon.saveEntryBtn}
            </button>
          </div>
        </form>
      )}

      {/* Interactive Phrase Sequence Studio */}
      {sequence.length > 0 && (
        <div className="mb-6 rounded-lg border border-[#1B4332]/30 bg-white p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-[#1A1D1A]">
                {t.lexicon.seqBuilderTitle} ({sequence.length} {copy.seqCountSuffix})
              </h3>
              <p className="text-xs text-[#5C635C]">{t.lexicon.seqBuilderHint}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlaySequence}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#1B4332] px-4 py-2 text-xs font-semibold text-white hover:bg-[#143326]"
              >
                {isPlayingSeq ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5" />
                )}
                <span>{isPlayingSeq ? t.lexicon.seqStopBtn : t.lexicon.seqPlayBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => setSequence([])}
                className="inline-flex items-center gap-1 rounded-md border border-[#D8D2C7] px-3 py-2 text-xs font-medium text-[#5C635C] hover:text-[#9A3412]"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>{t.lexicon.seqClearBtn}</span>
              </button>
            </div>
          </div>

          <div className="mb-3 flex flex-wrap items-center gap-2">
            {sequence.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="inline-flex items-center gap-2 rounded-md border border-[#E4DFD5] bg-[#FAF9F6] px-2.5 py-1 text-xs"
              >
                <span className="font-mono text-[11px] font-semibold text-[#1B4332] tabular-nums">
                  {index + 1}.
                </span>
                <span className="font-medium text-[#1A1D1A]">{item.nameAr}</span>
                <span className="text-[#6D736D]">
                  ({translateEnum(item.songPosition)})
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setSequence((prev) => prev.filter((_, i) => i !== index))
                  }
                  aria-label={copy.removeFromSeqAria}
                  className="text-[#787E78] hover:text-[#9A3412]"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>

          {sequenceAudio && (
            <SpectrogramCanvas
              spectrogram={sequenceAudio.spectrogram}
              progress={seqProgress}
              durationSec={sequenceAudio.spectrogram.durationSec}
              height={90}
            />
          )}
        </div>
      )}

      {/* Multi-axis Classification Filter Bar */}
      <div className="mb-6 grid grid-cols-1 gap-3 rounded-lg border border-[#E4DFD5] bg-white p-4 md:grid-cols-12">
        <div className="relative md:col-span-4">
          <Search className="pointer-events-none absolute top-3 start-3 h-4 w-4 text-[#787E78]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.lexicon.searchPlaceholder}
            className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] py-2 ps-9 pe-3 text-sm"
          />
        </div>

        <div className="md:col-span-2">
          <select
            value={throatFilter}
            onChange={(e) =>
              setThroatFilter(e.target.value as 'الكل' | ThroatRegister)
            }
            aria-label={t.lexicon.allRegisters}
            className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-2.5 py-2 text-xs text-[#1A1D1A]"
          >
            <option value="الكل">{copy.allThroatOpt}</option>
            {THROAT_REGISTERS.map((item) => (
              <option key={item} value={item}>
                {translateEnum(item)}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <select
            value={techniqueFilter}
            onChange={(e) =>
              setTechniqueFilter(e.target.value as 'الكل' | DeliveryTechnique)
            }
            aria-label={t.lexicon.allTechniques}
            className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-2.5 py-2 text-xs text-[#1A1D1A]"
          >
            <option value="الكل">{copy.allDeliveryOpt}</option>
            {DELIVERY_TECHNIQUES.map((d) => (
              <option key={d} value={d}>
                {translateEnum(d)}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <select
            value={positionFilter}
            onChange={(e) =>
              setPositionFilter(e.target.value as 'الكل' | SongPosition)
            }
            aria-label={t.lexicon.allPositions}
            className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-2.5 py-2 text-xs text-[#1A1D1A]"
          >
            <option value="الكل">{copy.allPositionOpt}</option>
            {SONG_POSITIONS.map((p) => (
              <option key={p} value={p}>
                {translateEnum(p)}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <select
            value={rhythmFilter}
            onChange={(e) =>
              setRhythmFilter(e.target.value as 'الكل' | RhythmFamily)
            }
            aria-label={copy.allRhythmOpt}
            className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-2.5 py-2 text-xs text-[#1A1D1A]"
          >
            <option value="الكل">{copy.allRhythmOpt}</option>
            {RHYTHM_FAMILIES.map((r) => (
              <option key={r} value={r}>
                {translateEnum(r)}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EEEAE2] pt-3 md:col-span-12">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="me-2 text-xs font-medium text-[#5C635C]">
              {copy.structureFilterLabel}
            </span>
            {(['الكل', ...NOTE_STRUCTURES] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStructureFilter(st)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  structureFilter === st
                    ? 'bg-[#1B4332] text-white'
                    : 'bg-[#F2EFE8] text-[#4E544E] hover:text-[#1A1D1A]'
                }`}
              >
                {st === 'الكل' ? copy.allStructureBtn : translateEnum(st)}
              </button>
            ))}
          </div>

          <span className="font-mono text-xs text-[#5C635C] tabular-nums">
            {filtered.length} {t.lexicon.resultsCount}
          </span>
        </div>
      </div>

      {/* Lexicon Cards Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-lg border border-[#E4DFD5] bg-white p-10 text-center">
          <p className="text-sm font-medium text-[#1A1D1A]">{copy.emptyMsg}</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setThroatFilter('الكل');
              setTechniqueFilter('الكل');
              setPositionFilter('الكل');
              setRhythmFilter('الكل');
              setStructureFilter('الكل');
            }}
            className="mt-3 rounded-md border border-[#D8D2C7] px-4 py-2 text-xs font-medium text-[#1B4332] hover:border-[#1B4332]"
          >
            {copy.resetBtn}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {filtered.map((entry) => (
            <LexiconCard
              key={entry.id}
              entry={entry}
              activePlayId={activePlayId}
              onPlayStart={setActivePlayId}
              onAddToSequence={(e) => {
                if (sequence.length < 6) {
                  setSequence((prev) => [...prev, e]);
                }
              }}
            />
          ))}
        </div>
      )}
    </section>
  );
};
