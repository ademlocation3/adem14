import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Database,
  Link as LinkIcon,
  Loader2,
  Pause,
  Play,
  RefreshCw,
  Search,
  Square,
  Upload,
  Video,
  X,
} from 'lucide-react';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import type {
  BulkImportStatusSnapshot,
  SpeciesMediaItem,
  SpeciesMediaType,
  YouTubeImportStatusSnapshot,
} from '../types';
import type { LanguageCode } from '../i18n/domainTranslations';
import { ALGERIAN_NON_PASSERINES } from '../utils/algerianNonPasserines';
import {
  ALGERIAN_BIRD_FAMILIES,
  ALGERIAN_SONGBIRDS,
} from '../utils/algerianSongbirds';
import { ALGERIAN_WILAYA_CODES } from '../utils/constants';

export interface SpeciesOptionSummary {
  id: string;
  group: 'passerines' | 'non-passerines';
  groupLabel: string;
  nameAr: string;
  nameEn: string;
  scientificName: string;
  localDzName?: string;
}

const ALL_SPECIES_OPTIONS: SpeciesOptionSummary[] = [
  ...ALGERIAN_SONGBIRDS.map((b) => ({
    id: b.id,
    group: 'passerines' as const,
    groupLabel: `${b.familyAr} (${b.familyLatin})`,
    nameAr: b.commonNameArabic,
    nameEn: b.commonNameEnglish,
    scientificName: b.scientificName,
    localDzName: b.localDzName,
  })),
  ...ALGERIAN_NON_PASSERINES.map((b) => ({
    id: b.record_id,
    group: 'non-passerines' as const,
    groupLabel: `الطيور الأخرى — ${b.order.ar} (${b.family.ar})`,
    nameAr: b.name_ar,
    nameEn: b.name_en,
    scientificName: b.scientific_name,
  })),
];

const MEDIA_LICENSE_CHOICES = [
  'CC BY-NC-SA 4.0 (غير تجاري مع النسبة)',
  'CC BY 4.0 (مفتوح مع النسبة)',
  'مساهمة شخصية للعرض في أرشيف chard-dz',
];

interface AddSpeciesMediaModalProps {
  isOpen: boolean;
  initialSpeciesId?: string;
  initialMediaType?: SpeciesMediaType;
  onClose: () => void;
  onAdded: (media: SpeciesMediaItem) => void;
  onBulkMediaUpdated?: () => Promise<void> | void;
}

const YT_TAB_COPY: Record<
  LanguageCode,
  {
    tabLabel: string;
    heading: string;
    desc: string;
    channelLabel: string;
    channelPh: string;
    queryLabel: string;
    queryPh: string;
    addToRegistryLabel: string;
    startBtn: string;
    runningBtn: string;
    videosAdded: string;
    recsAdded: string;
    regAdded: string;
    skippedDups: string;
    wilayasTitle: string;
    itemsTitle: string;
    openChannel: string;
  }
> = {
  ar: {
    tabLabel: 'قنوات يوتيوب — المقنين',
    heading: 'استيراد فيديوهات وتغاريد الحسون الأوروبي (المقنين) من قنوات يوتيوب',
    desc: 'يستورد فيديوهات حقيقية وموثقة من قنوات الحسون على يوتيوب، ويطابق أسماء الولايات والمناطق الجزائرية لإدراجها تلقائياً في المكتبة الصوتية والسجل الجزائري والخريطة.',
    channelLabel: 'رابط قناة يوتيوب أو معرّفها (اختياري — اتركه فارغاً للمسح الشامل لقنوات الحسون الجزائري)',
    channelPh: 'https://www.youtube.com/@mouadcarduelis أو UC...',
    queryLabel: 'بحث مخصص باسم ولاية أو منطقة جزائرية (اختياري)',
    queryPh: 'مثال: تغريد مقنين تيزي وزو جرجرة / عنابة / قسنطينة / الشلف',
    addToRegistryLabel: 'إدراج التغاريد الحاملة لأسماء مناطق وولايات جزائرية تلقائياً في المكتبة والسجل الجزائري',
    startBtn: 'استيراد فيديوهات وتغاريد الحسون من يوتيوب',
    runningBtn: 'جاري البحث والتحقق عبر YouTube...',
    videosAdded: 'فيديوهات للحسون (DZ-PS-174)',
    recsAdded: 'تغاريد أُضيفت للمكتبة',
    regAdded: 'بطاقات أُدرجت بالسجل الجزائري',
    skippedDups: 'مكررات متجاهَلة',
    wilayasTitle: 'الولايات الجزائرية المطابقة:',
    itemsTitle: 'الفيديوهات والتغاريد المدرجة:',
    openChannel: 'القناة',
  },
  fr: {
    tabLabel: 'YouTube — Chardonneret',
    heading: 'Importer des vidéos et chants du Chardonneret (Maqnin) depuis YouTube',
    desc: 'Recherche et vérifie de vraies vidéos issues de chaînes YouTube spécialisées, puis indexe automatiquement les chants mentionnant une wilaya ou localité algérienne dans la sonothèque et le Registre algérien.',
    channelLabel: 'URL ou @handle d’une chaîne YouTube (optionnel — laisser vide pour l’exploration auto)',
    channelPh: 'https://www.youtube.com/@mouadcarduelis ou UC...',
    queryLabel: 'Recherche ciblée par wilaya ou région algérienne (optionnel)',
    queryPh: 'Ex. : chant chardonneret Djurdjura / Annaba / Constantine / Chlef',
    addToRegistryLabel: 'Inscrire automatiquement les chants associés aux wilayas et régions algériennes dans la sonothèque et le Registre',
    startBtn: 'Lancer l’import depuis YouTube',
    runningBtn: 'Recherche et vérification YouTube en cours...',
    videosAdded: 'Vidéos Chardonneret (DZ-PS-174)',
    recsAdded: 'Chants ajoutés à la sonothèque',
    regAdded: 'Fiches au Registre algérien',
    skippedDups: 'Doublons ignorés',
    wilayasTitle: 'Wilayas algériennes détectées :',
    itemsTitle: 'Vidéos et chants importés :',
    openChannel: 'Chaîne',
  },
  en: {
    tabLabel: 'YouTube — Goldfinch',
    heading: 'Import European Goldfinch Videos & Songs from YouTube Channels',
    desc: 'Fetches verified videos from YouTube Goldfinch channels and automatically matches Algerian wilayas and localities to register chants in the Sound Library, Algerian Registry, and distribution map.',
    channelLabel: 'YouTube Channel URL or @handle (optional — leave blank for curated Algerian scan)',
    channelPh: 'https://www.youtube.com/@mouadcarduelis or UC...',
    queryLabel: 'Custom Wilaya or Region Search Query (optional)',
    queryPh: 'e.g., Goldfinch song Algeria Djurdjura / Constantine / Annaba / Chlef',
    addToRegistryLabel: 'Automatically catalog Algerian wilaya/region chants into Sound Library & Algerian Registry',
    startBtn: 'Import Goldfinch Videos from YouTube',
    runningBtn: 'Scanning & verifying via YouTube...',
    videosAdded: 'Goldfinch Videos (DZ-PS-174)',
    recsAdded: 'Songs Added to Library',
    regAdded: 'Algerian Registry Entries',
    skippedDups: 'Duplicates Skipped',
    wilayasTitle: 'Matched Algerian Wilayas:',
    itemsTitle: 'Imported Videos & Regional Songs:',
    openChannel: 'Channel',
  },
  es: {
    tabLabel: 'YouTube — Jilguero',
    heading: 'Importar vídeos y cantos del Jilguero europeo desde canales de YouTube',
    desc: 'Obtiene vídeos verificados de canales especializados de YouTube e indexa automáticamente los cantos con nombres de wilayas o regiones argelinas en la fonoteca y el Registro argelino.',
    channelLabel: 'URL o @handle del canal de YouTube (opcional — dejar vacío para escaneo automático)',
    channelPh: 'https://www.youtube.com/@mouadcarduelis o UC...',
    queryLabel: 'Búsqueda por wilaya o región argelina (opcional)',
    queryPh: 'Ej.: canto jilguero Argelia / Constantina / Annaba / Chlef',
    addToRegistryLabel: 'Catalogar automáticamente cantos con regiones argelinas en la Fonoteca y Registro Argelino',
    startBtn: 'Importar vídeos de Jilguero desde YouTube',
    runningBtn: 'Buscando y verificando en YouTube...',
    videosAdded: 'Vídeos Jilguero (DZ-PS-174)',
    recsAdded: 'Cantos en Fonoteca',
    regAdded: 'Fichas Registro Argelino',
    skippedDups: 'Duplicados omitidos',
    wilayasTitle: 'Wilayas argelinas detectadas:',
    itemsTitle: 'Vídeos y cantos importados:',
    openChannel: 'Canal',
  },
};

export const AddSpeciesMediaModal: React.FC<AddSpeciesMediaModalProps> = ({
  isOpen,
  initialSpeciesId,
  initialMediaType = 'image',
  onClose,
  onAdded,
  onBulkMediaUpdated,
}) => {
  const { profile } = useAuth();
  const { lang, t, getFamilyLabel, getPasserineDisplayName, getNonPasserineDisplayName, getWilayaLabel } =
    useLanguage();
  const ytCopy = YT_TAB_COPY[lang];
  const [modalTab, setModalTab] = useState<'single' | 'youtube' | 'bulk'>('single');

  // Single item form state
  const [speciesId, setSpeciesId] = useState<string>(
    initialSpeciesId || ALGERIAN_SONGBIRDS[0]?.id || 'DZ-PS-001'
  );
  const [speciesSearch, setSpeciesSearch] = useState('');
  const [mediaType, setMediaType] = useState<SpeciesMediaType>(initialMediaType);
  const [sourceMode, setSourceMode] = useState<'file' | 'url'>('file');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewObjectUrl, setPreviewObjectUrl] = useState<string | null>(null);
  const [externalUrl, setExternalUrl] = useState('');
  const [titleAr, setTitleAr] = useState('');
  const [author, setAuthor] = useState(profile?.displayName || '');
  const [wilayaOrLocation, setWilayaOrLocation] = useState(
    profile?.wilaya || ''
  );
  const [license, setLicense] = useState(MEDIA_LICENSE_CHOICES[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Bulk Commons Importer state
  const [bulkJob, setBulkJob] = useState<BulkImportStatusSnapshot | null>(null);
  const [bulkActionLoading, setBulkActionLoading] = useState(false);
  const [bulkErrorMsg, setBulkErrorMsg] = useState<string | null>(null);
  const [summaryFilter, setSummaryFilter] = useState<
    'all' | 'full' | 'shortfall' | 'error'
  >('all');
  const [summaryPage, setSummaryPage] = useState<number>(1);
  const [ytChannelInput, setYtChannelInput] = useState('');
  const [ytQueryInput, setYtQueryInput] = useState('');
  const [ytSyncRegistry, setYtSyncRegistry] = useState(true);
  const [ytLoading, setYtLoading] = useState(false);
  const [ytJob, setYtJob] = useState<YouTubeImportStatusSnapshot | null>(null);
  const [ytError, setYtError] = useState<string | null>(null);
  const lastSyncedCountRef = useRef<number>(0);
  const hasNewImportsRef = useRef<boolean>(false);
  const onBulkMediaUpdatedRef = useRef(onBulkMediaUpdated);
  const modalCardRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    onBulkMediaUpdatedRef.current = onBulkMediaUpdated;
  }, [onBulkMediaUpdated]);

  const fetchBulkStatus = useCallback(async () => {
    try {
      const res = await fetch('/api/species-media/bulk-import/status');
      if (!res.ok) return null;
      const data = (await res.json()) as { job?: BulkImportStatusSnapshot };
      if (!data.job) return null;

      if (data.job.importedPhotosCount > lastSyncedCountRef.current) {
        lastSyncedCountRef.current = data.job.importedPhotosCount;
        hasNewImportsRef.current = true;
      }
      setBulkJob(data.job);

      // Only invoke parent refresh upon job terminal completion, not per-photo polling
      if (
        (data.job.status === 'completed' || data.job.status === 'cancelled') &&
        hasNewImportsRef.current &&
        onBulkMediaUpdatedRef.current
      ) {
        hasNewImportsRef.current = false;
        void onBulkMediaUpdatedRef.current();
      }
      return data.job;
    } catch {
      return null;
    }
  }, []);

  const handleCloseModal = useCallback(() => {
    if (isSubmitting) return;
    if (hasNewImportsRef.current && onBulkMediaUpdatedRef.current) {
      hasNewImportsRef.current = false;
      void onBulkMediaUpdatedRef.current();
    }
    onClose();
  }, [isSubmitting, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    setSpeciesId(initialSpeciesId || ALGERIAN_SONGBIRDS[0]?.id || 'DZ-PS-001');
    setMediaType(initialMediaType);
    setSourceMode('file');
    setSpeciesSearch('');
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setExternalUrl('');
    setTitleAr('');
    setErrorMsg(null);
    setSuccessMsg(null);
    setModalTab('single');

    if (modalCardRef.current) {
      modalCardRef.current.scrollTop = 0;
    }

    let cancelled = false;
    void fetchBulkStatus().then((job) => {
      if (cancelled) return;
      if (
        job?.status === 'running' &&
        !initialSpeciesId &&
        initialMediaType !== 'video'
      ) {
        setModalTab('bulk');
      }
    });
    return () => {
      cancelled = true;
    };
  }, [isOpen, initialSpeciesId, initialMediaType, fetchBulkStatus]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopImmediatePropagation();
        handleCloseModal();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [isOpen, handleCloseModal]);

  useEffect(() => {
    if (!isOpen || bulkJob?.status !== 'running') return;
    const timer = setInterval(() => {
      void fetchBulkStatus();
    }, 1200);
    return () => clearInterval(timer);
  }, [isOpen, bulkJob?.status, fetchBulkStatus]);

  useEffect(() => {
    if (profile?.displayName && !author) {
      setAuthor(profile.displayName);
    }
    if (profile?.wilaya && !wilayaOrLocation) {
      setWilayaOrLocation(profile.wilaya);
    }
  }, [profile, author, wilayaOrLocation]);

  useEffect(() => {
    if (!selectedFile) {
      setPreviewObjectUrl(null);
      return;
    }
    const objUrl = URL.createObjectURL(selectedFile);
    setPreviewObjectUrl(objUrl);
    return () => {
      URL.revokeObjectURL(objUrl);
    };
  }, [selectedFile]);

  const localizedSpeciesOptions = useMemo(
    () => [
      ...ALGERIAN_SONGBIRDS.map((b) => ({
        id: b.id,
        group: 'passerines' as const,
        groupLabel: `${getFamilyLabel(b.familyAr, b.familyLatin)} (${b.familyLatin})`,
        displayName: getPasserineDisplayName(b),
        nameAr: b.commonNameArabic,
        nameEn: b.commonNameEnglish,
        scientificName: b.scientificName,
        localDzName: b.localDzName,
      })),
      ...ALGERIAN_NON_PASSERINES.map((b) => ({
        id: b.record_id,
        group: 'non-passerines' as const,
        groupLabel: `${t.birds.viewNonPasserines} — ${getFamilyLabel(b.family.ar, b.family.scientific)}`,
        displayName: getNonPasserineDisplayName(b),
        nameAr: b.name_ar,
        nameEn: b.name_en,
        scientificName: b.scientific_name,
        localDzName: undefined as string | undefined,
      })),
    ],
    [getFamilyLabel, getNonPasserineDisplayName, getPasserineDisplayName, t.birds.viewNonPasserines]
  );

  const filteredSpeciesOptions = useMemo(() => {
    const q = speciesSearch.trim().toLowerCase();
    if (!q) return localizedSpeciesOptions;
    return localizedSpeciesOptions.filter((sp) =>
      `${sp.id} ${sp.displayName} ${sp.nameAr} ${sp.nameEn} ${sp.scientificName} ${sp.localDzName || ''} ${sp.groupLabel}`
        .toLowerCase()
        .includes(q)
    );
  }, [speciesSearch, localizedSpeciesOptions]);

  useEffect(() => {
    if (
      speciesSearch.trim() &&
      filteredSpeciesOptions.length > 0 &&
      !filteredSpeciesOptions.some((s) => s.id === speciesId)
    ) {
      setSpeciesId(filteredSpeciesOptions[0].id);
    }
  }, [speciesSearch, filteredSpeciesOptions, speciesId]);

  const selectedSpecies = useMemo(
    () =>
      localizedSpeciesOptions.find((s) => s.id === speciesId) ||
      localizedSpeciesOptions[0],
    [speciesId, localizedSpeciesOptions]
  );

  const SUMMARY_PAGE_SIZE = 12;

  const filteredSummaryRows = useMemo(() => {
    if (!bulkJob) return [];
    const doneRows = bulkJob.speciesResults.filter((r) => r.status !== 'pending');
    if (summaryFilter === 'all') return doneRows;
    return doneRows.filter((r) => r.status === summaryFilter);
  }, [bulkJob, summaryFilter]);

  const totalSummaryPages = Math.max(
    1,
    Math.ceil(filteredSummaryRows.length / SUMMARY_PAGE_SIZE)
  );

  const pagedSummaryRows = useMemo(() => {
    const start = (summaryPage - 1) * SUMMARY_PAGE_SIZE;
    return filteredSummaryRows.slice(start, start + SUMMARY_PAGE_SIZE);
  }, [filteredSummaryRows, summaryPage]);

  if (!isOpen) return null;

  const inferMediaContentType = (
    file: File,
    kind: SpeciesMediaType
  ): string | null => {
    const rawType = file.type.split(';')[0].trim().toLowerCase();
    const ext = file.name.split('.').pop()?.toLowerCase() || '';

    if (kind === 'image') {
      if (
        rawType === 'image/jpeg' ||
        rawType === 'image/jpg' ||
        rawType === 'image/png' ||
        rawType === 'image/webp' ||
        rawType === 'image/gif'
      ) {
        return rawType;
      }
      if (ext === 'jpg' || ext === 'jpeg') return 'image/jpeg';
      if (ext === 'png') return 'image/png';
      if (ext === 'webp') return 'image/webp';
      if (ext === 'gif') return 'image/gif';
      return rawType && rawType !== 'application/octet-stream' ? rawType : null;
    }

    if (
      rawType === 'video/mp4' ||
      rawType === 'video/webm' ||
      rawType === 'video/ogg' ||
      rawType === 'video/quicktime' ||
      rawType === 'video/x-m4v' ||
      rawType === 'video/3gpp'
    ) {
      return rawType;
    }
    if (ext === 'mp4' || ext === 'm4v') return 'video/mp4';
    if (ext === 'webm') return 'video/webm';
    if (ext === 'mov') return 'video/quicktime';
    if (ext === 'ogv' || ext === 'ogg') return 'video/ogg';
    if (ext === '3gp') return 'video/3gpp';
    return rawType && rawType !== 'application/octet-stream' ? rawType : null;
  };

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg(null);
    setSuccessMsg(null);
    const file = e.target.files?.[0];
    if (!file) return;

    const detectedMime = inferMediaContentType(file, mediaType);
    if (!detectedMime) {
      e.target.value = '';
      setSelectedFile(null);
      setErrorMsg(
        mediaType === 'image'
          ? 'صيغة الصورة غير مدعومة. يرجى اختيار ملف JPG أو PNG أو WebP أو GIF.'
          : 'صيغة الفيديو غير مدعومة للعرض المباشر. يرجى اختيار ملف MP4 أو WebM أو MOV أو OGG.'
      );
      return;
    }

    const expectedPrefix = mediaType === 'image' ? 'image/' : 'video/';
    if (!detectedMime.startsWith(expectedPrefix)) {
      e.target.value = '';
      setSelectedFile(null);
      setErrorMsg(
        mediaType === 'image'
          ? 'الملف المختار ليس صورة. استخدم خيار «إضافة فيديو» أو اختر ملف صورة.'
          : 'الملف المختار ليس فيديو. استخدم خيار «إضافة صورة» أو اختر ملف فيديو.'
      );
      return;
    }

    const maxBytes = mediaType === 'image' ? 15 * 1024 * 1024 : 45 * 1024 * 1024;
    if (file.size > maxBytes) {
      e.target.value = '';
      setSelectedFile(null);
      setErrorMsg(
        mediaType === 'image'
          ? 'حجم الصورة يتجاوز الحد الأقصى المسموح (15 ميغابايت).'
          : 'حجم الفيديو يتجاوز الحد الأقصى المسموح (45 ميغابايت).'
      );
      return;
    }

    setSelectedFile(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!author.trim() || author.trim().length < 2) {
      setErrorMsg('يرجى إدخال اسم صاحب الصورة أو الفيديو (حرفين على الأقل).');
      return;
    }

    let finalUrl = '';

    setIsSubmitting(true);
    try {
      if (sourceMode === 'file') {
        if (!selectedFile) {
          throw new Error(
            mediaType === 'image'
              ? 'يرجى اختيار ملف صورة من جهازك أولاً.'
              : 'يرجى اختيار ملف فيديو من جهازك أولاً.'
          );
        }

        const contentType =
          inferMediaContentType(selectedFile, mediaType) ||
          (mediaType === 'image' ? 'image/jpeg' : 'video/mp4');

        const uploadRes = await fetch('/api/uploads/media', {
          method: 'POST',
          headers: {
            'Content-Type': contentType,
          },
          body: selectedFile,
        });
        const rawUploadBody = await uploadRes.text();
        let uploadData: { url?: string; error?: string } = {};
        if (rawUploadBody) {
          try {
            uploadData = JSON.parse(rawUploadBody) as {
              url?: string;
              error?: string;
            };
          } catch {
            uploadData = {};
          }
        }
        if (!uploadRes.ok || !uploadData.url) {
          throw new Error(
            uploadData.error ||
              (uploadRes.status === 413
                ? 'حجم الملف يتجاوز الحد الأقصى المسموح على الخادم (45 ميغابايت).'
                : 'تعذر رفع الملف إلى الخادم.')
          );
        }
        finalUrl = uploadData.url;
      } else {
        let trimmed = externalUrl.trim();
        if (!trimmed) {
          throw new Error('يرجى إدخال رابط مباشر صالح للوسائط.');
        }
        if (
          !/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(trimmed) &&
          (trimmed.startsWith('www.') ||
            /^(?:youtube\.com|youtu\.be|vimeo\.com)\//i.test(trimmed))
        ) {
          trimmed = `https://${trimmed}`;
        }
        let parsed: URL;
        try {
          parsed = new URL(trimmed);
        } catch {
          throw new Error('الرابط المدخل غير مكتمل أو غير صالح (يجب أن يبدأ بـ https://).');
        }
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
          throw new Error('يُسمح فقط بروابط http أو https.');
        }
        finalUrl = parsed.toString();
      }

      const saveRes = await fetch('/api/species-media', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          speciesId,
          mediaType,
          url: finalUrl,
          titleAr: titleAr.trim(),
          author: author.trim(),
          license,
          wilayaOrLocation: wilayaOrLocation.trim(),
        }),
      });
      const saveData = (await saveRes.json()) as {
        media?: SpeciesMediaItem;
        error?: string;
      };
      if (!saveRes.ok || !saveData.media) {
        throw new Error(saveData.error || 'تعذر حفظ بيانات الصورة أو الفيديو.');
      }

      onAdded(saveData.media);
      setSuccessMsg(
        mediaType === 'image'
          ? `تمت إضافة الصورة بنجاح إلى سجل ${selectedSpecies.nameAr}.`
          : `تمت إضافة الفيديو بنجاح إلى سجل ${selectedSpecies.nameAr}.`
      );
      setSelectedFile(null);
      setExternalUrl('');
      setTitleAr('');
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'حدث خطأ أثناء إضافة الوسائط.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStartBulkImport = async (
    mode: 'all' | 'retry-errors' | 'fill-shortfall' | 'resume'
  ) => {
    setBulkErrorMsg(null);
    setBulkActionLoading(true);
    try {
      if (mode !== 'resume') {
        lastSyncedCountRef.current = 0;
      }
      const res = await fetch('/api/species-media/bulk-import/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode }),
      });
      const data = (await res.json()) as {
        job?: BulkImportStatusSnapshot;
        error?: string;
      };
      if (data.job) {
        setBulkJob(data.job);
      }
      if (!res.ok && res.status !== 409) {
        throw new Error(data.error || 'تعذر بدء الاستيراد الجماعي.');
      }
    } catch (err) {
      setBulkErrorMsg(
        err instanceof Error ? err.message : 'تعذر بدء عملية الاستيراد الشامل.'
      );
    } finally {
      setBulkActionLoading(false);
    }
  };

  const handlePauseBulkImport = async () => {
    setBulkActionLoading(true);
    setBulkErrorMsg(null);
    try {
      const res = await fetch('/api/species-media/bulk-import/pause', {
        method: 'POST',
      });
      const data = (await res.json()) as { job?: BulkImportStatusSnapshot };
      if (data.job) setBulkJob(data.job);
      if (hasNewImportsRef.current && onBulkMediaUpdatedRef.current) {
        hasNewImportsRef.current = false;
        void onBulkMediaUpdatedRef.current();
      }
    } catch (err) {
      setBulkErrorMsg(
        err instanceof Error ? err.message : 'تعذر إيقاف الاستيراد مؤقتاً.'
      );
    } finally {
      setBulkActionLoading(false);
    }
  };

  const handleCancelBulkImport = async () => {
    setBulkActionLoading(true);
    try {
      const res = await fetch('/api/species-media/bulk-import/cancel', {
        method: 'POST',
      });
      const data = (await res.json()) as { job?: BulkImportStatusSnapshot };
      if (data.job) setBulkJob(data.job);
      if (hasNewImportsRef.current && onBulkMediaUpdatedRef.current) {
        hasNewImportsRef.current = false;
        void onBulkMediaUpdatedRef.current();
      }
    } finally {
      setBulkActionLoading(false);
    }
  };

  const handleStartYouTubeImport = async (e: React.FormEvent) => {
    e.preventDefault();
    setYtError(null);
    setYtLoading(true);
    try {
      const trimmedChannel = ytChannelInput.trim();
      const res = await fetch('/api/youtube-goldfinch/import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          channelUrlOrHandle: trimmedChannel || undefined,
          customQuery: ytQueryInput.trim() || undefined,
          maxVideos: trimmedChannel ? 300 : 28,
          includeGeneralGoldfinchVideos: true,
          addToArchiveAndRegistry: ytSyncRegistry,
        }),
      });
      const data = (await res.json()) as {
        job?: YouTubeImportStatusSnapshot;
        error?: string;
      };
      if (data.job) {
        setYtJob(data.job);
      }
      if (!res.ok || data.job?.status === 'error') {
        throw new Error(data.job?.lastError || data.error || 'تعذر إتمام الاستيراد من يوتيوب.');
      }
      if (onBulkMediaUpdated) {
        await onBulkMediaUpdated();
      }
    } catch (err) {
      setYtError(err instanceof Error ? err.message : 'تعذر الاستيراد من يوتيوب.');
    } finally {
      setYtLoading(false);
    }
  };

  const isBulkRunning = bulkJob?.status === 'running';
  const progressPercent =
    bulkJob && bulkJob.totalSpecies > 0
      ? Math.round((bulkJob.processedSpecies / bulkJob.totalSpecies) * 100)
      : 0;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-species-media-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isSubmitting) {
          handleCloseModal();
        }
      }}
    >
      <div
        ref={modalCardRef}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-[#D8D2C7] bg-white shadow-xl"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 border-b border-[#E5E0D8] bg-[#FAF9F6] px-5 pt-4 pb-3">
          <div className="flex items-center justify-between">
            <div>
              <h3
                id="add-species-media-title"
                className="font-serif text-xl font-bold text-[#1A1D1A]"
              >
                {t.addMedia.title}
              </h3>
              <p className="mt-0.5 text-xs text-[#5C635C]">
                {t.addMedia.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCloseModal}
              aria-label={t.addMedia.closeAria}
              className="rounded-md border border-[#D8D2C7] bg-white p-1.5 text-[#4E544E] hover:border-[#1A1D1A] hover:text-[#1A1D1A]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Modal Mode Switcher: Single Upload vs YouTube Goldfinch vs Commons Bulk Import */}
          <div className="mt-3 grid grid-cols-1 gap-1.5 rounded-lg border border-[#E4DFD5] bg-[#F2EFE8] p-1 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => setModalTab('single')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-2 text-xs font-semibold transition-colors ${
                modalTab === 'single'
                  ? 'bg-white text-[#1B4332] shadow-xs'
                  : 'text-[#4E544E] hover:text-[#1A1D1A]'
              }`}
            >
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.addMedia.tabSingle}</span>
            </button>
            <button
              type="button"
              onClick={() => setModalTab('youtube')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-2 text-xs font-semibold transition-colors ${
                modalTab === 'youtube'
                  ? 'bg-white text-[#9A3412] shadow-xs'
                  : 'text-[#4E544E] hover:text-[#1A1D1A]'
              }`}
            >
              <Video className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ytCopy.tabLabel}</span>
              {ytLoading && (
                <Loader2
                  className="h-3.5 w-3.5 animate-spin text-[#9A3412]"
                  aria-hidden="true"
                />
              )}
            </button>
            <button
              type="button"
              onClick={() => setModalTab('bulk')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-2 text-xs font-semibold transition-colors ${
                modalTab === 'bulk'
                  ? 'bg-white text-[#1B4332] shadow-xs'
                  : 'text-[#4E544E] hover:text-[#1A1D1A]'
              }`}
            >
              <Database className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.addMedia.tabBulk}</span>
              {isBulkRunning && (
                <Loader2
                  className="h-3.5 w-3.5 animate-spin text-[#9A3412]"
                  aria-hidden="true"
                />
              )}
            </button>
          </div>
        </div>

        {modalTab === 'single' ? (
          <form onSubmit={handleSubmit} className="space-y-4 p-5">
            {/* Media Type Switcher */}
            <div className="grid grid-cols-2 gap-2 rounded-lg border border-[#E4DFD5] bg-[#FAF9F6] p-1.5">
              <button
                type="button"
                onClick={() => {
                  setMediaType('image');
                  setSelectedFile(null);
                  if (fileInputRef.current) fileInputRef.current.value = '';
                  setErrorMsg(null);
                }}
                className={`inline-flex items-center justify-center gap-2 rounded-md py-2 text-xs font-semibold transition-colors ${
                  mediaType === 'image'
                    ? 'bg-[#1B4332] text-white'
                    : 'text-[#4E544E] hover:text-[#1A1D1A]'
                }`}
              >
                <Camera className="h-4 w-4" aria-hidden="true" />
                <span>{t.addMedia.typeImage}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMediaType('video');
                  setSelectedFile(null);
                  if (fileInputRef.current) fileInputRef.current.value = '';
                  setErrorMsg(null);
                }}
                className={`inline-flex items-center justify-center gap-2 rounded-md py-2 text-xs font-semibold transition-colors ${
                  mediaType === 'video'
                    ? 'bg-[#9A3412] text-white'
                    : 'text-[#4E544E] hover:text-[#1A1D1A]'
                }`}
              >
                <Video className="h-4 w-4" aria-hidden="true" />
                <span>{t.addMedia.typeVideo}</span>
              </button>
            </div>

            {/* Species Picker covering all 198 species */}
            <div className="space-y-2 rounded-lg border border-[#E4DFD5] bg-[#FAF9F6] p-3.5">
              <label
                htmlFor="media-species-select"
                className="block text-xs font-semibold text-[#1A1D1A]"
              >
                {t.addMedia.targetSpeciesLabel} ({ALL_SPECIES_OPTIONS.length}) *
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute top-2.5 start-3 h-3.5 w-3.5 text-[#787E78]" />
                <input
                  type="text"
                  value={speciesSearch}
                  onChange={(e) => setSpeciesSearch(e.target.value)}
                  placeholder={t.addMedia.searchSpeciesPlaceholder}
                  className="w-full rounded-md border border-[#D8D2C7] bg-white py-1.5 ps-8 pe-3 text-xs text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
                />
              </div>

              <select
                id="media-species-select"
                value={speciesId}
                onChange={(e) => setSpeciesId(e.target.value)}
                className="w-full rounded-md border border-[#D8D2C7] bg-white px-3 py-2 text-xs text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
              >
                {speciesSearch.trim() ? (
                  filteredSpeciesOptions.length === 0 ? (
                    <option value={speciesId}>{t.addMedia.noMatchOpt}</option>
                  ) : (
                    filteredSpeciesOptions.map((sp) => (
                      <option key={sp.id} value={sp.id}>
                        [{sp.id}] {sp.displayName} ({sp.scientificName})
                      </option>
                    ))
                  )
                ) : (
                  <>
                    {ALGERIAN_BIRD_FAMILIES.map((fam) => {
                      const famBirds = ALGERIAN_SONGBIRDS.filter(
                        (b) => b.familyKey === fam.key
                      );
                      if (famBirds.length === 0) return null;
                      return (
                        <optgroup
                          key={fam.key}
                          label={`${t.birds.viewPasserines} — ${getFamilyLabel(fam.ar, fam.latin)} (${fam.latin})`}
                        >
                          {famBirds.map((b) => (
                            <option key={b.id} value={b.id}>
                              [{b.id}] {getPasserineDisplayName(b)} ({b.scientificName})
                            </option>
                          ))}
                        </optgroup>
                      );
                    })}
                    <optgroup label={t.addMedia.nonPassOptgroup}>
                      {ALGERIAN_NON_PASSERINES.map((b) => (
                        <option key={b.record_id} value={b.record_id}>
                          [{b.record_id}] {getNonPasserineDisplayName(b)} ({b.scientific_name})
                        </option>
                      ))}
                    </optgroup>
                  </>
                )}
              </select>

              {selectedSpecies && (
                <p className="text-[11px] text-[#4E544E]">
                  {t.addMedia.selectedSpeciesLabel}{' '}
                  <span className="font-semibold text-[#1B4332]">
                    {selectedSpecies.displayName}
                  </span>{' '}
                  <span
                    dir="ltr"
                    className="font-mono text-[10px] text-[#5C635C]"
                  >
                    ({selectedSpecies.id} · {selectedSpecies.scientificName})
                  </span>
                </p>
              )}
            </div>

            {/* Source Mode Switcher */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setSourceMode('file');
                  setErrorMsg(null);
                }}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium ${
                  sourceMode === 'file'
                    ? 'border-[#1B4332] bg-[#1B4332]/10 text-[#1B4332]'
                    : 'border-[#D8D2C7] bg-white text-[#4E544E]'
                }`}
              >
                <Upload className="h-3.5 w-3.5" />
                <span>{t.addMedia.sourceFileBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSourceMode('url');
                  setErrorMsg(null);
                }}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium ${
                  sourceMode === 'url'
                    ? 'border-[#1B4332] bg-[#1B4332]/10 text-[#1B4332]'
                    : 'border-[#D8D2C7] bg-white text-[#4E544E]'
                }`}
              >
                <LinkIcon className="h-3.5 w-3.5" />
                <span>
                  {mediaType === 'video'
                    ? t.addMedia.sourceUrlVideoBtn
                    : t.addMedia.sourceUrlImageBtn}
                </span>
              </button>
            </div>

            {/* File Picker or URL Input */}
            {sourceMode === 'file' ? (
              <div className="rounded-lg border border-dashed border-[#BDB6A8] bg-[#FAF9F6] p-4 text-center">
                <p className="text-xs font-semibold text-[#1A1D1A]">
                  {mediaType === 'image'
                    ? t.addMedia.pickImagePrompt
                    : t.addMedia.pickVideoPrompt}
                </p>
                <label className="mt-3 inline-block cursor-pointer rounded-md bg-[#1B4332] px-4 py-2 text-xs font-medium text-white hover:bg-[#143326]">
                  <span>
                    {selectedFile ? t.addMedia.changeFileBtn : t.addMedia.chooseFileBtn}
                  </span>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept={
                      mediaType === 'image'
                        ? 'image/jpeg,image/png,image/webp,image/gif,.jpg,.jpeg,.png,.webp,.gif'
                        : 'video/mp4,video/webm,video/quicktime,video/ogg,video/x-m4v,video/3gpp,.mp4,.m4v,.webm,.mov,.ogv,.ogg,.3gp'
                    }
                    onChange={handleFilePick}
                    className="hidden"
                  />
                </label>

                {selectedFile && (
                  <div className="mt-3 space-y-2">
                    <p
                      dir="ltr"
                      className="font-mono text-[11px] text-[#1B4332]"
                    >
                      {selectedFile.name} (
                      {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB)
                    </p>
                    {previewObjectUrl &&
                      (mediaType === 'image' ? (
                        <img
                          src={previewObjectUrl}
                          alt={`معاينة الصورة المختارة لـ ${selectedSpecies?.nameAr || ''}`}
                          loading="lazy"
                          className="mx-auto max-h-48 rounded border border-[#D8D2C7] object-contain"
                        />
                      ) : (
                        <video
                          src={previewObjectUrl}
                          controls
                          playsInline
                          preload="metadata"
                          className="mx-auto max-h-48 w-full rounded border border-[#D8D2C7] bg-black"
                        />
                      ))}
                  </div>
                )}
              </div>
            ) : (
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#3C413C]">
                  {mediaType === 'video'
                    ? t.addMedia.urlVideoLabel
                    : t.addMedia.urlImageLabel}
                </label>
                <input
                  type="text"
                  inputMode="url"
                  dir="ltr"
                  value={externalUrl}
                  onChange={(e) => setExternalUrl(e.target.value)}
                  placeholder={
                    mediaType === 'video'
                      ? 'https://www.youtube.com/watch?v=... | https://.../bird.mp4'
                      : 'https://example.com/bird-photo.jpg'
                  }
                  className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 font-mono text-xs text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
                />
                {mediaType === 'video' && (
                  <p className="mt-1 text-[11px] text-[#5C635C]">
                    {t.addMedia.urlVideoHint}
                  </p>
                )}
              </div>
            )}

            {/* Metadata Fields */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#3C413C]">
                  {t.addMedia.authorLabel}
                </label>
                <input
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder={t.addMedia.authorPlaceholder}
                  className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-xs text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#3C413C]">
                  {t.addMedia.wilayaLabel}
                </label>
                <input
                  type="text"
                  list="media-wilayas-list"
                  value={wilayaOrLocation}
                  onChange={(e) => setWilayaOrLocation(e.target.value)}
                  placeholder={t.addMedia.wilayaPlaceholder}
                  className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-xs text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
                />
                <datalist id="media-wilayas-list">
                  {ALGERIAN_WILAYA_CODES.map((w) => (
                    <option key={w.code} value={`${w.code} — ${getWilayaLabel(w.name)}`} />
                  ))}
                </datalist>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#3C413C]">
                  {t.addMedia.noteLabel}
                </label>
                <input
                  type="text"
                  value={titleAr}
                  onChange={(e) => setTitleAr(e.target.value)}
                  placeholder={
                    mediaType === 'video'
                      ? t.addMedia.notePlaceholderVideo
                      : t.addMedia.notePlaceholderImage
                  }
                  className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-xs text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#3C413C]">
                  {t.addMedia.licenseLabel}
                </label>
                <select
                  value={license}
                  onChange={(e) => setLicense(e.target.value)}
                  className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-xs text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
                >
                  {MEDIA_LICENSE_CHOICES.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {errorMsg && (
              <p className="rounded-md border border-[#9A3412]/30 bg-[#9A3412]/5 px-3 py-2 text-xs text-[#9A3412]">
                {errorMsg}
              </p>
            )}

            {successMsg && (
              <div className="flex items-center gap-2 rounded-md border border-[#1B4332]/30 bg-[#1B4332]/5 px-3 py-2 text-xs font-medium text-[#1B4332]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[#E5E0D8] pt-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-[#D8D2C7] bg-white px-4 py-2 text-xs font-medium text-[#4E544E] hover:text-[#1A1D1A]"
              >
                {t.addMedia.closeBtn}
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#1B4332] px-5 py-2 text-xs font-semibold text-white hover:bg-[#143326] disabled:opacity-50"
              >
                {mediaType === 'video' ? (
                  <Video className="h-3.5 w-3.5" />
                ) : (
                  <Camera className="h-3.5 w-3.5" />
                )}
                <span>
                  {isSubmitting
                    ? t.addMedia.savingBtn
                    : mediaType === 'video'
                      ? t.addMedia.saveVideoBtn
                      : t.addMedia.saveImageBtn}
                </span>
              </button>
            </div>
          </form>
        ) : modalTab === 'youtube' ? (
          <form onSubmit={handleStartYouTubeImport} className="space-y-4 p-5">
            <div className="rounded-lg border border-[#D8D2C7] bg-[#FAF9F6] p-4">
              <p className="text-xs font-bold text-[#1A1D1A]">{ytCopy.heading}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-[#4E544E]">
                {ytCopy.desc}
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#3C413C]">
                  {ytCopy.channelLabel}
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={ytChannelInput}
                  onChange={(e) => setYtChannelInput(e.target.value)}
                  placeholder={ytCopy.channelPh}
                  className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 font-mono text-xs text-[#1A1D1A] focus:border-[#9A3412] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#3C413C]">
                  {ytCopy.queryLabel}
                </label>
                <input
                  type="text"
                  value={ytQueryInput}
                  onChange={(e) => setYtQueryInput(e.target.value)}
                  placeholder={ytCopy.queryPh}
                  className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-xs text-[#1A1D1A] focus:border-[#9A3412] focus:outline-none"
                />
              </div>

              <label className="flex items-start gap-2 rounded-md border border-[#E4DFD5] bg-[#FAF9F6] p-3 text-xs text-[#1A1D1A] cursor-pointer">
                <input
                  type="checkbox"
                  checked={ytSyncRegistry}
                  onChange={(e) => setYtSyncRegistry(e.target.checked)}
                  className="mt-0.5 accent-[#1B4332]"
                />
                <span>{ytCopy.addToRegistryLabel}</span>
              </label>
            </div>

            {ytError && (
              <p className="rounded-md border border-[#9A3412]/30 bg-[#9A3412]/5 px-3 py-2 text-xs text-[#9A3412]">
                {ytError}
              </p>
            )}

            {ytJob && ytJob.status === 'completed' && (
              <div className="space-y-3 rounded-lg border border-[#D8D2C7] bg-white p-4">
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  <div className="rounded-md border border-[#D8D2C7] bg-[#FAF9F6] p-2.5">
                    <p className="text-[11px] text-[#5C635C]">{ytCopy.videosAdded}</p>
                    <p className="mt-0.5 font-mono text-lg font-bold text-[#9A3412] tabular-nums">
                      +{ytJob.addedVideosCount}
                    </p>
                  </div>
                  <div className="rounded-md border border-[#D8D2C7] bg-[#FAF9F6] p-2.5">
                    <p className="text-[11px] text-[#5C635C]">{ytCopy.recsAdded}</p>
                    <p className="mt-0.5 font-mono text-lg font-bold text-[#1B4332] tabular-nums">
                      +{ytJob.addedRecordingsCount}
                    </p>
                  </div>
                  <div className="rounded-md border border-[#D8D2C7] bg-[#FAF9F6] p-2.5">
                    <p className="text-[11px] text-[#5C635C]">{ytCopy.regAdded}</p>
                    <p className="mt-0.5 font-mono text-lg font-bold text-[#1A1D1A] tabular-nums">
                      +{ytJob.addedRegistryCount}
                    </p>
                  </div>
                  <div className="rounded-md border border-[#D8D2C7] bg-[#FAF9F6] p-2.5">
                    <p className="text-[11px] text-[#5C635C]">{ytCopy.skippedDups}</p>
                    <p className="mt-0.5 font-mono text-lg font-bold text-[#5C635C] tabular-nums">
                      {ytJob.skippedDuplicatesCount}
                    </p>
                  </div>
                </div>

                {ytJob.wilayasMatched.length > 0 && (
                  <p className="text-[11px] text-[#4E544E]">
                    <span className="font-semibold text-[#1B4332]">{ytCopy.wilayasTitle} </span>
                    {ytJob.wilayasMatched.map((w) => getWilayaLabel(w)).join(' · ')}
                  </p>
                )}

                {ytJob.recentItems.length > 0 && (
                  <div className="max-h-56 overflow-y-auto rounded-md border border-[#E4DFD5] divide-y divide-[#EEEAE2]">
                    {ytJob.recentItems.map((it) => (
                      <div
                        key={it.videoId}
                        className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-[11px]"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-semibold text-[#1A1D1A]">{it.title}</p>
                          <p className="text-[10px] text-[#5C635C]">
                            {it.channelName}
                            {it.wilaya ? ` · ${getWilayaLabel(it.wilaya)}` : ''}
                            {it.registryId ? ` · ${it.registryId}` : ''}
                          </p>
                        </div>
                        <a
                          href={it.watchUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 rounded border border-[#D8D2C7] px-2 py-0.5 font-medium text-[#9A3412] hover:border-[#9A3412]"
                        >
                          YouTube
                        </a>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[#E5E0D8] pt-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-[#D8D2C7] bg-white px-4 py-2 text-xs font-medium text-[#4E544E] hover:text-[#1A1D1A]"
              >
                {t.addMedia.closeBtn}
              </button>
              <button
                type="submit"
                disabled={ytLoading}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#9A3412] px-5 py-2 text-xs font-semibold text-white hover:bg-[#7C2D12] disabled:opacity-50"
              >
                {ytLoading ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Video className="h-3.5 w-3.5" />
                )}
                <span>{ytLoading ? ytCopy.runningBtn : ytCopy.startBtn}</span>
              </button>
            </div>
          </form>
        ) : (
          /* Bulk Wikimedia Commons Importer Panel */
          <div className="space-y-4 p-5">
            {/* Import Specifications & Rules */}
            <div className="rounded-lg border border-[#D8D2C7] bg-[#FAF9F6] p-4 text-xs leading-relaxed text-[#3C413C]">
              <p className="font-bold text-[#1A1D1A]">
                {t.addMedia.bulkTitle}
              </p>
              {lang === 'ar' && (
                <ul className="mt-2 list-disc space-y-1 ps-4 text-[11px] text-[#4E544E]">
                  <li>
                    تشمل القائمة كاملة: <strong className="text-[#1A1D1A]">191 عصفورياً + 7 أنواع أخرى</strong>{' '}
                    مع البحث حصراً بالاسم العلمي الثنائي دون إسناد لتشابه الأسماء.
                  </li>
                  <li>
                    تجلب حتى <strong className="text-[#1A1D1A]">5 صور مختلفة</strong> لكل نوع بصيغ الصور فقط (
                    <span dir="ltr" className="font-mono">image/*</span>) وبأبعاد أصلية لا تقل عن{' '}
                    <span dir="ltr" className="font-mono font-semibold">1600 × 1000</span> بكسل، مع استبعاد الصوت والفيديو وخرائط التوزيع والتكرارات.
                  </li>
                  <li>
                    تقبل فقط تراخيص{' '}
                    <span dir="ltr" className="font-mono font-semibold text-[#1B4332]">
                      Public domain / CC0 / CC BY / CC BY-SA
                    </span>{' '}
                    وترفض <span dir="ltr" className="font-mono">NC / ND</span> وأي ترخيص غير واضح.
                  </li>
                  <li>
                    تُحفظ الصور في مخزن الخادم الحالي (<span dir="ltr" className="font-mono">/uploads/</span>) وتُربط بالنوع مع بيانات المصوّر والترخيص ورابط صفحة Commons والأبعاد دون استبدال الصور القائمة.
                  </li>
                </ul>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              {bulkJob?.status === 'running' ? (
                <>
                  <button
                    type="button"
                    disabled={bulkActionLoading}
                    onClick={() => void handlePauseBulkImport()}
                    className="inline-flex items-center gap-2 rounded-md bg-[#B45309] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#92400E] disabled:opacity-50"
                  >
                    <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>إيقاف مؤقت</span>
                  </button>
                  <button
                    type="button"
                    disabled={bulkActionLoading}
                    onClick={() => void handleCancelBulkImport()}
                    className="inline-flex items-center gap-2 rounded-md bg-[#9A3412] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#7C2D12] disabled:opacity-50"
                  >
                    <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>{t.addMedia.bulkCancelBtn}</span>
                  </button>
                </>
              ) : bulkJob?.status === 'paused' ? (
                <>
                  <button
                    type="button"
                    disabled={bulkActionLoading}
                    onClick={() => void handleStartBulkImport('resume')}
                    className="inline-flex items-center gap-2 rounded-md bg-[#1B4332] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#143326] disabled:opacity-50"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>استئناف الاستيراد</span>
                  </button>
                  <button
                    type="button"
                    disabled={bulkActionLoading}
                    onClick={() => void handleCancelBulkImport()}
                    className="inline-flex items-center gap-2 rounded-md border border-[#9A3412] bg-white px-3.5 py-2 text-xs font-semibold text-[#9A3412] hover:bg-[#9A3412] hover:text-white disabled:opacity-50"
                  >
                    <Square className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.addMedia.bulkCancelBtn}</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    disabled={bulkActionLoading}
                    onClick={() => void handleStartBulkImport('all')}
                    className="inline-flex items-center gap-2 rounded-md bg-[#1B4332] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#143326] disabled:opacity-50"
                  >
                    <Database className="h-4 w-4" aria-hidden="true" />
                    <span>{t.addMedia.bulkStartBtn}</span>
                  </button>

                  {bulkJob &&
                    bulkJob.processedSpecies > 0 &&
                    bulkJob.processedSpecies < bulkJob.totalSpecies &&
                    bulkJob.status !== 'completed' && (
                      <button
                        type="button"
                        disabled={bulkActionLoading}
                        onClick={() => void handleStartBulkImport('resume')}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#1B4332] bg-white px-3.5 py-2 text-xs font-semibold text-[#1B4332] hover:bg-[#1B4332] hover:text-white disabled:opacity-50"
                      >
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        <span>استئناف من التوقف الأخير</span>
                      </button>
                    )}

                  {bulkJob && bulkJob.errorSpeciesCount > 0 && (
                    <button
                      type="button"
                      disabled={bulkActionLoading}
                      onClick={() => void handleStartBulkImport('retry-errors')}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#9A3412] bg-white px-3.5 py-2 text-xs font-semibold text-[#9A3412] hover:bg-[#9A3412] hover:text-white disabled:opacity-50"
                    >
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {t.addMedia.bulkRetryErrors} ({bulkJob.errorSpeciesCount})
                      </span>
                    </button>
                  )}

                  {bulkJob && bulkJob.shortfallSpeciesCount > 0 && (
                    <button
                      type="button"
                      disabled={bulkActionLoading}
                      onClick={() => void handleStartBulkImport('fill-shortfall')}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#1B4332] bg-white px-3.5 py-2 text-xs font-semibold text-[#1B4332] hover:bg-[#1B4332] hover:text-white disabled:opacity-50"
                    >
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {t.addMedia.bulkRetryShortfall} ({bulkJob.shortfallSpeciesCount})
                      </span>
                    </button>
                  )}
                </>
              )}
            </div>

            {bulkErrorMsg && (
              <p className="rounded-md border border-[#9A3412]/30 bg-[#9A3412]/5 px-3 py-2 text-xs text-[#9A3412]">
                {bulkErrorMsg}
              </p>
            )}

            {/* Progress Bar & Live Counters */}
            {bulkJob && bulkJob.status !== 'idle' && (
              <div className="space-y-3 rounded-lg border border-[#D8D2C7] bg-white p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[#1A1D1A]">
                    {bulkJob.status === 'running'
                      ? t.addMedia.bulkRunning
                      : bulkJob.status === 'completed'
                        ? t.addMedia.bulkDone
                        : bulkJob.status === 'cancelled'
                          ? t.addMedia.bulkCancelled
                          : t.addMedia.bulkError}
                  </span>
                  <span dir="ltr" className="font-mono font-semibold text-[#1B4332] tabular-nums">
                    {bulkJob.processedSpecies} / {bulkJob.totalSpecies} ({progressPercent}%)
                  </span>
                </div>

                {/* Progress Bar */}
                <div
                  className="h-3 w-full overflow-hidden rounded-full bg-[#EEEAE2]"
                  role="progressbar"
                  aria-valuenow={progressPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className={`h-full transition-all duration-300 ${
                      bulkJob.status === 'error'
                        ? 'bg-[#9A3412]'
                        : 'bg-[#1B4332]'
                    }`}
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                {/* Current Species & Image Activity */}
                {bulkJob.currentSpecies && (
                  <div className="rounded-md border border-[#E5E0D8] bg-[#FAF9F6] px-3 py-2 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span>
                        <span className="text-[#6D736D]">{t.addMedia.bulkCurrentSpecies} </span>
                        <span className="font-semibold text-[#1A1D1A]">
                          [{bulkJob.currentSpecies.id}] {bulkJob.currentSpecies.nameAr}
                        </span>{' '}
                        <span dir="ltr" className="font-mono italic text-[#5C635C]">
                          ({bulkJob.currentSpecies.scientificName})
                        </span>
                      </span>
                      {bulkJob.currentImageIndex > 0 && (
                        <span className="font-mono text-[11px] font-semibold text-[#1B4332] tabular-nums">
                          {t.addMedia.bulkImageWord} {bulkJob.currentImageIndex} / {bulkJob.targetPerSpecies}
                        </span>
                      )}
                    </div>
                    {bulkJob.currentImageTitle && (
                      <p
                        dir="ltr"
                        className="mt-1 truncate font-mono text-[10px] text-[#5C635C]"
                      >
                        {bulkJob.currentImageTitle}
                      </p>
                    )}
                  </div>
                )}

                {/* 4 Archival Outcome Counters */}
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  <div className="rounded-md border border-[#D8D2C7] bg-[#FAF9F6] p-2.5">
                    <p className="text-[11px] text-[#5C635C]">{t.addMedia.bulkAddedCount}</p>
                    <p className="mt-0.5 font-mono text-lg font-bold text-[#1B4332] tabular-nums">
                      {bulkJob.importedPhotosCount}
                    </p>
                  </div>
                  <div className="rounded-md border border-[#D8D2C7] bg-[#FAF9F6] p-2.5">
                    <p className="text-[11px] text-[#5C635C]">{t.addMedia.bulkFullCount}</p>
                    <p className="mt-0.5 font-mono text-lg font-bold text-[#1A1D1A] tabular-nums">
                      {bulkJob.fullSpeciesCount}
                    </p>
                  </div>
                  <div className="rounded-md border border-[#D8D2C7] bg-[#FAF9F6] p-2.5">
                    <p className="text-[11px] text-[#5C635C]">{t.addMedia.bulkShortfallCount}</p>
                    <p className="mt-0.5 font-mono text-lg font-bold text-[#B45309] tabular-nums">
                      {bulkJob.shortfallSpeciesCount}
                    </p>
                  </div>
                  <div className="rounded-md border border-[#D8D2C7] bg-[#FAF9F6] p-2.5">
                    <p className="text-[11px] text-[#5C635C]">{t.addMedia.bulkErrorCount}</p>
                    <p className="mt-0.5 font-mono text-lg font-bold text-[#9A3412] tabular-nums">
                      {bulkJob.errorSpeciesCount}
                    </p>
                  </div>
                </div>

                <p className="text-[11px] text-[#5C635C]">
                  {t.addMedia.bulkSkippedDup}{' '}
                  <span className="font-mono font-semibold tabular-nums">
                    {bulkJob.skippedDuplicatesCount}
                  </span>
                </p>

                {bulkJob.status === 'completed' && (
                  <div className="flex items-start gap-2 rounded-md border border-[#1B4332]/30 bg-[#1B4332]/5 p-3 text-xs text-[#1B4332]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <div>
                      <p className="font-bold">
                        {t.addMedia.bulkDone}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] leading-relaxed">
                        {bulkJob.processedSpecies}/{bulkJob.totalSpecies} · +{bulkJob.importedPhotosCount} · {t.addMedia.bulkStatusFull}: {bulkJob.fullSpeciesCount} · {t.addMedia.bulkStatusShortfall}: {bulkJob.shortfallSpeciesCount} · {t.addMedia.bulkStatusError}: {bulkJob.errorSpeciesCount}
                      </p>
                    </div>
                  </div>
                )}

                {bulkJob.lastError && (
                  <div className="flex items-center gap-2 rounded-md border border-[#9A3412]/30 bg-[#9A3412]/5 p-2.5 text-xs text-[#9A3412]">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    <span>{bulkJob.lastError}</span>
                  </div>
                )}

                {/* Per-Species Outcomes Summary List */}
                {bulkJob.speciesResults.some((r) => r.status !== 'pending') && (
                  <div className="border-t border-[#E5E0D8] pt-3">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-[#1A1D1A]">
                        {t.addMedia.bulkDetailsTitle}
                      </p>
                      <div className="flex flex-wrap items-center gap-1 text-[11px]">
                        {(
                          [
                            ['all', t.addMedia.bulkFilterAll],
                            ['full', t.addMedia.bulkFilterFull],
                            ['shortfall', t.addMedia.bulkFilterShortfall],
                            ['error', t.addMedia.bulkFilterError],
                          ] as const
                        ).map(([key, label]) => (
                          <button
                            key={key}
                            type="button"
                            onClick={() => {
                              setSummaryFilter(key);
                              setSummaryPage(1);
                            }}
                            className={`rounded border px-2 py-0.5 font-medium ${
                              summaryFilter === key
                                ? 'border-[#1B4332] bg-[#1B4332] text-white'
                                : 'border-[#D8D2C7] bg-[#FAF9F6] text-[#4E544E]'
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="max-h-60 overflow-y-auto rounded-md border border-[#E4DFD5] divide-y divide-[#EEEAE2]">
                      {filteredSummaryRows.length === 0 ? (
                        <p className="p-3 text-center text-xs text-[#5C635C]">
                          {t.addMedia.bulkNoRows}
                        </p>
                      ) : (
                        pagedSummaryRows.map((row) => (
                          <div
                            key={row.speciesId}
                            className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-[11px]"
                          >
                            <div className="min-w-0 flex-1">
                              <p className="truncate font-semibold text-[#1A1D1A]">
                                <span dir="ltr" className="font-mono text-[#1B4332]">
                                  [{row.speciesId}]
                                </span>{' '}
                                {row.nameAr}{' '}
                                <span
                                  dir="ltr"
                                  className="font-normal italic text-[#5C635C]"
                                >
                                  ({row.scientificName})
                                </span>
                              </p>
                              {(row.errorMessage || row.note) && (
                                <p className="truncate text-[10px] text-[#5C635C]">
                                  {row.errorMessage || row.note}
                                </p>
                              )}
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <span
                                dir="ltr"
                                className="font-mono text-[11px] font-semibold tabular-nums text-[#1A1D1A]"
                              >
                                +{row.addedCount} ({row.totalCommonsCount}/
                                {row.targetCount})
                              </span>
                              <span
                                className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                                  row.status === 'full'
                                    ? 'bg-[#1B4332]/10 text-[#1B4332]'
                                    : row.status === 'shortfall'
                                      ? 'bg-[#D97706]/15 text-[#92400E]'
                                      : 'bg-[#9A3412]/10 text-[#9A3412]'
                                }`}
                              >
                                {row.status === 'full'
                                  ? t.addMedia.bulkStatusFull
                                  : row.status === 'shortfall'
                                    ? `${t.addMedia.bulkStatusShortfall} (${row.shortfall})`
                                    : t.addMedia.bulkStatusError}
                              </span>
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    {totalSummaryPages > 1 && (
                      <div className="mt-2 flex items-center justify-between border-t border-[#E5E0D8] pt-2 text-xs">
                        <span className="font-mono text-[11px] text-[#5C635C]">
                          {summaryPage} / {totalSummaryPages} ({filteredSummaryRows.length} نوع)
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={summaryPage <= 1}
                            onClick={() => setSummaryPage((p) => Math.max(1, p - 1))}
                            className="inline-flex items-center gap-1 rounded border border-[#D8D2C7] bg-white px-2 py-1 text-[11px] font-medium text-[#4E544E] hover:border-[#1B4332] disabled:opacity-40"
                          >
                            <ChevronRight className="h-3 w-3" />
                            <span>السابق</span>
                          </button>
                          <button
                            type="button"
                            disabled={summaryPage >= totalSummaryPages}
                            onClick={() =>
                              setSummaryPage((p) => Math.min(totalSummaryPages, p + 1))
                            }
                            className="inline-flex items-center gap-1 rounded border border-[#D8D2C7] bg-white px-2 py-1 text-[11px] font-medium text-[#4E544E] hover:border-[#1B4332] disabled:opacity-40"
                          >
                            <span>التالي</span>
                            <ChevronLeft className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            <div className="flex justify-end border-t border-[#E5E0D8] pt-3">
              <button
                type="button"
                onClick={handleCloseModal}
                className="rounded-md border border-[#D8D2C7] bg-white px-4 py-2 text-xs font-medium text-[#4E544E] hover:text-[#1A1D1A]"
              >
                {t.addMedia.closeBtn}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
