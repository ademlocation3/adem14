import { ExternalLink, FileAudio, Loader2, Plus, Search, Upload, Youtube } from 'lucide-react';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import type { LanguageCode } from '../i18n/domainTranslations';
import type {
  AlgerianRegistryEntry,
  SpeciesKey,
  TelegramInvestigationItem,
  YouTubeImportStatusSnapshot,
} from '../types';
import {
  ALGERIAN_BIRD_FAMILIES,
  ALGERIAN_SONGBIRDS,
} from '../utils/algerianSongbirds';
import { ALGERIAN_WILAYA_CODES } from '../utils/constants';
import { PaginationBar } from './PaginationBar';
import { YouTubeEmbedPlayer } from './YouTubeEmbedPlayer';

interface AlgerianRegistryPanelProps {
  registry: AlgerianRegistryEntry[];
  onEntryAdded: (entry: AlgerianRegistryEntry) => void;
  onEntryUpdated: (entry: AlgerianRegistryEntry) => void;
  onInspectCode: (catalogCode: string) => void;
  onArchiveSynced?: () => Promise<void> | void;
}

const REG_COPY: Record<
  LanguageCode,
  {
    requiredErr: string;
    saveErr: string;
    genericErr: string;
    fieldLineage: string;
    phLineage: string;
    fieldSpecies: string;
    fieldOrigin: string;
    fieldRing: string;
    fieldWilaya: string;
    fieldLocality: string;
    phLocality: string;
    fieldBreeder: string;
    phBreeder: string;
    fieldRecordist: string;
    fieldAssociation: string;
    fieldInitialNote: string;
    phInitialNote: string;
    savingBtn: string;
    ringLabel: string;
    wilayaLocLabel: string;
    breederLabel: string;
    recordistLabel: string;
    associationLabel: string;
    noObservations: string;
    obsAuthorPh: string;
    obsNotePh: string;
    ytToggleBtn: string;
    ytCancelBtn: string;
    ytPanelTitle: string;
    ytPanelLead: string;
    ytChannelPh: string;
    ytQueryPh: string;
    ytRunBtn: string;
    ytRunningBtn: string;
    ytDoneMsg: string;
    ytErrMsg: string;
    ytWatchBtn: string;
    ytChannelLabel: string;
    ytEmbedLicenseNote: string;
    ytDirectPlayerLabel: string;
    tabRegistry: string;
    tabInvestigation: string;
    investigationHeading: string;
    investigationLead: string;
    uploadTelegramBtn: string;
    uploadingTelegram: string;
    sourceTelegram: string;
    statusInvestigation: string;
    searchInvestigationPh: string;
    noInvestigationItems: string;
    importDateLabel: string;
  }
> = {
  ar: {
    requiredErr: 'يرجى إدخال اسم السلالة أو الطائر واسم المسجّل.',
    saveErr: 'تعذر حفظ السجل.',
    genericErr: 'حدث خطأ أثناء الحفظ.',
    fieldLineage: 'اسم الطائر / السلالة / الموقع الميداني *',
    phLineage: 'مثال: سلالة القل الجبلية — ذكر محجل 2025',
    fieldSpecies: 'النوع',
    fieldOrigin: 'توثيق أصل الطائر',
    fieldRing: 'رقم التحجيل (عند توفره)',
    fieldWilaya: 'الولاية',
    fieldLocality: 'البلدية / المنطقة',
    phLocality: 'مثال: الشريعة، إيعكورن، سرايدي',
    fieldBreeder: 'اسم المربي',
    phBreeder: 'اتركه فارغاً إذا كان رصداً برياً',
    fieldRecordist: 'اسم المسجّل / الموثّق *',
    fieldAssociation: 'الجمعية أو المرصد',
    fieldInitialNote: 'الملاحظة التوثيقية الأولى',
    phInitialNote: 'ملاحظات النسب، البيئة، أو جودة التغريد الموثق',
    savingBtn: 'جاري الحفظ...',
    ringLabel: 'رقم التحجيل',
    wilayaLocLabel: 'الولاية والموقع',
    breederLabel: 'المربي',
    recordistLabel: 'المسجّل الصوتي',
    associationLabel: 'الجمعية / المرجع',
    noObservations: 'لا توجد ملاحظات مسجلة بعد.',
    obsAuthorPh: 'اسم الموثّق',
    obsNotePh: 'أضف ملاحظة ميدانية أو صوتية جديدة...',
    ytToggleBtn: 'استيراد تغاريد المقنين من يوتيوب',
    ytCancelBtn: 'إغلاق استيراد يوتيوب',
    ytPanelTitle: 'جلب فيديوهات الحسون الأوروبي وتغاريد الولايات الجزائرية من يوتيوب',
    ytPanelLead: 'يبحث مباشرة في قنوات المقنين الجزائرية ويدرج التسجيلات المطابقة للولايات والمناطق في المكتبة الصوتية والسجل الجزائري.',
    ytChannelPh: 'رابط قناة يوتيوب أو @المعرّف (اختياري)',
    ytQueryPh: 'كلمة أو منطقة/ولاية إضافية (مثال: مقنين جيجل، خلوة تيزي وزو)',
    ytRunBtn: 'بدء الاستيراد والربط بالسجل',
    ytRunningBtn: 'جاري الجلب من يوتيوب...',
    ytDoneMsg: 'اكتمل الربط: فيديوهات {videos} · تسجيلات {recs} · قيود السجل {reg}',
    ytErrMsg: 'تعذر إتمام الاستيراد من يوتيوب.',
    ytWatchBtn: 'مشاهدة على يوتيوب',
    ytChannelLabel: 'قناة يوتيوب',
    ytEmbedLicenseNote: 'بث مضمّن رسمي من يوتيوب — جميع حقوق النشر والتغريد محفوظة لصاحب القناة والمصدر الأصلي',
    ytDirectPlayerLabel: 'عرض مباشر للفيديو الموثق',
    tabRegistry: 'السجلات الموثقة',
    tabInvestigation: 'التسجيلات الصوتية قيد التحقيق',
    investigationHeading: 'التسجيلات الصوتية الواردة من Telegram Saved Messages قيد التحقيق',
    investigationLead: 'وجهة مستقلة ومخصصة لاستقبال ورفع ملفات الصوت (MP3, M4A, OGG, WAV) مع الاحتفاظ بأسمائها الأصلية الحرفية ومتابعتها دون فرض أي أنواع أو قيود بيولوجية.',
    uploadTelegramBtn: 'رفع ملفات صوتية جماعية من Telegram Saved Messages',
    uploadingTelegram: 'جاري رفع الملفات ومعالجتها...',
    sourceTelegram: 'Telegram Saved Messages',
    statusInvestigation: 'قيد التحقيق',
    searchInvestigationPh: 'بحث في اسم الملف الأصلي...',
    noInvestigationItems: 'لا توجد تسجيلات قيد التحقيق مرفوعة حتى الآن.',
    importDateLabel: 'وقت الاستيراد:',
  },
  fr: {
    requiredErr: 'Veuillez saisir le nom de l’oiseau/lignée et le nom du déclarant.',
    saveErr: 'Impossible d’enregistrer la fiche.',
    genericErr: 'Erreur lors de l’enregistrement.',
    fieldLineage: 'Nom de l’oiseau / Lignée / Site *',
    phLineage: 'Ex. : Lignée montagnarde de Collo — mâle bagué 2025',
    fieldSpecies: 'Espèce',
    fieldOrigin: 'Origine documentée',
    fieldRing: 'Numéro de bague (si disponible)',
    fieldWilaya: 'Wilaya',
    fieldLocality: 'Commune / Localité',
    phLocality: 'Ex. : Chréa, Yakouren, Seraïdi',
    fieldBreeder: 'Nom de l’éleveur',
    phBreeder: 'Laisser vide pour une observation sauvage',
    fieldRecordist: 'Enregistreur / Déclarant *',
    fieldAssociation: 'Association ou observatoire',
    fieldInitialNote: 'Première note de documentation',
    phInitialNote: 'Notes sur la lignée, le biotope ou la qualité vocale',
    savingBtn: 'Enregistrement...',
    ringLabel: 'N° de bague',
    wilayaLocLabel: 'Wilaya & localité',
    breederLabel: 'Éleveur',
    recordistLabel: 'Preneur de son',
    associationLabel: 'Association / Réf.',
    noObservations: 'Aucune observation enregistrée pour le moment.',
    obsAuthorPh: 'Nom de l’auteur',
    obsNotePh: 'Ajouter une note de terrain ou acoustique...',
    ytToggleBtn: 'Importer chardonnerets (YouTube)',
    ytCancelBtn: 'Fermer l’import YouTube',
    ytPanelTitle: 'Importer les vidéos du Chardonneret et chants régionaux algériens',
    ytPanelLead: 'Interroge les chaînes algériennes et associe automatiquement les wilayas/régions à la phonothèque et au Registre Algérien.',
    ytChannelPh: 'URL de chaîne ou @identifiant (optionnel)',
    ytQueryPh: 'Wilaya ou requête ciblée (ex. : maqnin Jijel, Chréa)',
    ytRunBtn: 'Importer et lier au registre',
    ytRunningBtn: 'Importation YouTube...',
    ytDoneMsg: 'Terminé : {videos} vidéos · {recs} chants · {reg} fiches registre',
    ytErrMsg: 'Échec de l’import YouTube.',
    ytWatchBtn: 'Voir sur YouTube',
    ytChannelLabel: 'Chaîne YouTube',
    ytEmbedLicenseNote: 'Lecture intégrée officielle YouTube — tous droits réservés au créateur et à la chaîne d’origine',
    ytDirectPlayerLabel: 'Lecture vidéo directe',
    tabRegistry: 'Registres authentifiés',
    tabInvestigation: 'Enregistrements sous investigation',
    investigationHeading: 'Enregistrements audio de Telegram Saved Messages sous investigation',
    investigationLead: 'Destination indépendante dédiée à l’importation de fichiers audio (MP3, M4A, OGG, WAV) en conservant leurs noms originaux exacts, sans imposer d’espèces ou de contraintes biologiques.',
    uploadTelegramBtn: 'Importer des fichiers audio depuis Telegram',
    uploadingTelegram: 'Importation et traitement en cours...',
    sourceTelegram: 'Telegram Saved Messages',
    statusInvestigation: 'Sous investigation',
    searchInvestigationPh: 'Rechercher par nom original...',
    noInvestigationItems: 'Aucun enregistrement sous investigation pour le moment.',
    importDateLabel: 'Heure d’import :',
  },
  en: {
    requiredErr: 'Please enter the bird/lineage name and recordist name.',
    saveErr: 'Unable to save registry card.',
    genericErr: 'An error occurred while saving.',
    fieldLineage: 'Bird / Lineage / Field Site Name *',
    phLineage: 'e.g., Collo Highland Lineage — ringed male 2025',
    fieldSpecies: 'Species',
    fieldOrigin: 'Origin Documentation',
    fieldRing: 'Ring Number (if applicable)',
    fieldWilaya: 'Wilaya',
    fieldLocality: 'Municipality / Locality',
    phLocality: 'e.g., Chrea, Yakouren, Seraidi',
    fieldBreeder: 'Breeder Name',
    phBreeder: 'Leave blank for wild field sighting',
    fieldRecordist: 'Recordist / Documenter *',
    fieldAssociation: 'Club or Observatory',
    fieldInitialNote: 'Initial Documentation Note',
    phInitialNote: 'Lineage, habitat, or song clarity notes',
    savingBtn: 'Saving...',
    ringLabel: 'Ring No.',
    wilayaLocLabel: 'Wilaya & Locality',
    breederLabel: 'Breeder',
    recordistLabel: 'Recordist',
    associationLabel: 'Association / Ref.',
    noObservations: 'No observations logged yet.',
    obsAuthorPh: 'Author name',
    obsNotePh: 'Add a new field or vocal observation...',
    ytToggleBtn: 'Import YouTube Goldfinch',
    ytCancelBtn: 'Close YouTube Import',
    ytPanelTitle: 'Import European Goldfinch Videos & Regional Algerian Songs',
    ytPanelLead: 'Searches live YouTube goldfinch channels and maps Algerian wilayas & regions into the Sound Library and Algerian Registry.',
    ytChannelPh: 'YouTube channel URL or @handle (optional)',
    ytQueryPh: 'Optional wilaya or query (e.g., maqnin Jijel, Kabylie)',
    ytRunBtn: 'Run YouTube & Registry Sync',
    ytRunningBtn: 'Fetching from YouTube...',
    ytDoneMsg: 'Synced: {videos} videos · {recs} recordings · {reg} registry cards',
    ytErrMsg: 'YouTube import failed.',
    ytWatchBtn: 'Watch on YouTube',
    ytChannelLabel: 'YouTube Channel',
    ytEmbedLicenseNote: 'Official YouTube embed — all copyright and credits remain with the original channel owner',
    ytDirectPlayerLabel: 'Direct video playback',
    tabRegistry: 'Authenticated Records',
    tabInvestigation: 'Recordings Under Investigation',
    investigationHeading: 'Audio Recordings from Telegram Saved Messages Under Investigation',
    investigationLead: 'Independent destination for uploading audio files (MP3, M4A, OGG, WAV) while preserving exact original filenames verbatim, without enforcing any biological species or constraints.',
    uploadTelegramBtn: 'Upload Audio Files from Telegram',
    uploadingTelegram: 'Uploading and processing...',
    sourceTelegram: 'Telegram Saved Messages',
    statusInvestigation: 'Under Investigation',
    searchInvestigationPh: 'Search by original filename...',
    noInvestigationItems: 'No recordings under investigation uploaded yet.',
    importDateLabel: 'Import Time:',
  },
  es: {
    requiredErr: 'Introduce el nombre del ave/linaje y del registrador.',
    saveErr: 'No se pudo guardar la ficha.',
    genericErr: 'Se produjo un error al guardar.',
    fieldLineage: 'Nombre del ave / Linaje / Paraje *',
    phLineage: 'Ej.: Linaje montano de Collo — macho anillado 2025',
    fieldSpecies: 'Especie',
    fieldOrigin: 'Origen documentado',
    fieldRing: 'Número de anilla (si procede)',
    fieldWilaya: 'Wilaya',
    fieldLocality: 'Municipio / Localidad',
    phLocality: 'Ej.: Chrea, Yakouren, Seraïdi',
    fieldBreeder: 'Nombre del criador',
    phBreeder: 'Déjalo vacío si es registro silvestre',
    fieldRecordist: 'Grabador / Documentador *',
    fieldAssociation: 'Asociación u observatorio',
    fieldInitialNote: 'Primera nota de campo',
    phInitialNote: 'Notas sobre linaje, biotopo o calidad vocal',
    savingBtn: 'Guardando...',
    ringLabel: 'N.º de anilla',
    wilayaLocLabel: 'Wilaya y localidad',
    breederLabel: 'Criador',
    recordistLabel: 'Grabador',
    associationLabel: 'Asociación / Ref.',
    noObservations: 'Todavía no hay observaciones registradas.',
    obsAuthorPh: 'Autor',
    obsNotePh: 'Añadir una nueva nota de campo o vocal...',
    ytToggleBtn: 'Importar Jilguero de YouTube',
    ytCancelBtn: 'Cerrar importación YouTube',
    ytPanelTitle: 'Importar vídeos de Jilguero Europeo y cantos regionales de Argelia',
    ytPanelLead: 'Busca en canales argelinos de YouTube y vincula cada wilaya o región con la fonoteca y el Registro Argelino.',
    ytChannelPh: 'URL del canal o @usuario (opcional)',
    ytQueryPh: 'Wilaya o búsqueda opcional (ej.: maqnin Jijel, Kabylie)',
    ytRunBtn: 'Importar y vincular al registro',
    ytRunningBtn: 'Importando de YouTube...',
    ytDoneMsg: 'Sincronizado: {videos} vídeos · {recs} grabaciones · {reg} fichas',
    ytErrMsg: 'Error al importar desde YouTube.',
    ytWatchBtn: 'Ver en YouTube',
    ytChannelLabel: 'Canal de YouTube',
    ytEmbedLicenseNote: 'Reproducción oficial integrada de YouTube — todos los derechos pertenecen al canal original',
    ytDirectPlayerLabel: 'Reproducción directa de vídeo',
    tabRegistry: 'Registros autenticados',
    tabInvestigation: 'Grabaciones bajo investigación',
    investigationHeading: 'Grabaciones de Telegram Saved Messages bajo investigación',
    investigationLead: 'Destino independiente para subir archivos de audio (MP3, M4A, OGG, WAV) conservando los nombres de archivo originales exactos, sin imponer especies ni restricciones biológicas.',
    uploadTelegramBtn: 'Subir audios desde Telegram',
    uploadingTelegram: 'Subiendo y procesando...',
    sourceTelegram: 'Telegram Saved Messages',
    statusInvestigation: 'Bajo investigación',
    searchInvestigationPh: 'Buscar por nombre original...',
    noInvestigationItems: 'No hay grabaciones bajo investigación subidas todavía.',
    importDateLabel: 'Hora de importación:',
  },
};

const ORIGIN_OPTIONS: AlgerianRegistryEntry['originCategory'][] = [
  'مولود في الأسر (محجل)',
  'سلالة محلية موثقة',
  'بري من الطبيعة',
];

export const AlgerianRegistryPanel: React.FC<AlgerianRegistryPanelProps> = ({
  registry,
  onEntryAdded,
  onEntryUpdated,
  onInspectCode,
  onArchiveSynced,
}) => {
  const { profile } = useAuth();
  const {
    lang,
    t,
    getFamilyLabel,
    getPasserineDisplayName,
    getFeaturedSpeciesName,
    getWilayaLabel,
    translateEnum,
  } = useLanguage();
  const copy = REG_COPY[lang];

  const [searchQuery, setSearchQuery] = useState('');
  const [wilayaFilter, setWilayaFilter] = useState('الكل');
  const [originFilter, setOriginFilter] = useState('الكل');
  const [showNewForm, setShowNewForm] = useState(false);
  const [showYoutubePanel, setShowYoutubePanel] = useState(false);
  const [ytChannelInput, setYtChannelInput] = useState('');
  const [ytQueryInput, setYtQueryInput] = useState('');
  const [ytRunning, setYtRunning] = useState(false);
  const [ytMessage, setYtMessage] = useState<string | null>(null);
  const [ytError, setYtError] = useState<string | null>(null);

  const [registryTab, setRegistryTab] = useState<'registry' | 'investigation'>('registry');
  const [investigationItems, setInvestigationItems] = useState<TelegramInvestigationItem[]>([]);
  const [investigationLoading, setInvestigationLoading] = useState(false);
  const [investigationUploading, setInvestigationUploading] = useState(false);
  const [investigationError, setInvestigationError] = useState<string | null>(null);
  const [investigationSearch, setInvestigationSearch] = useState('');
  const investigationFileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (registryTab === 'investigation') {
      setInvestigationLoading(true);
      fetch('/api/telegram-investigation')
        .then((res) => res.json())
        .then((data: { items?: TelegramInvestigationItem[] }) => {
          if (data?.items) setInvestigationItems(data.items);
        })
        .catch(() => {})
        .finally(() => setInvestigationLoading(false));
    }
  }, [registryTab]);

  const handleTelegramUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setInvestigationUploading(true);
    setInvestigationError(null);

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const originalName = file.name;
        const res = await fetch('/api/telegram-investigation/upload', {
          method: 'POST',
          headers: {
            'Content-Type': file.type || 'audio/mpeg',
            'X-Original-Filename': encodeURIComponent(originalName),
          },
          body: file,
        });
        const data = (await res.json()) as { item?: TelegramInvestigationItem; error?: string };
        if (res.ok && data.item) {
          setInvestigationItems((prev) => {
            const exists = prev.some((it) => it.id === data.item!.id);
            if (exists) return prev;
            return [data.item!, ...prev];
          });
        } else if (!res.ok) {
          throw new Error(data.error || `تعذر رفع الملف: ${originalName}`);
        }
      }
    } catch (err) {
      setInvestigationError(err instanceof Error ? err.message : 'حدث خطأ أثناء رفع ملفات Telegram.');
    } finally {
      setInvestigationUploading(false);
      if (investigationFileInputRef.current) {
        investigationFileInputRef.current.value = '';
      }
    }
  };

  const filteredInvestigationItems = useMemo(() => {
    if (!investigationSearch.trim()) return investigationItems;
    const q = investigationSearch.trim().toLowerCase();
    return investigationItems.filter((item) =>
      item.originalFileName.toLowerCase().includes(q)
    );
  }, [investigationItems, investigationSearch]);

  const [birdNameOrLineage, setBirdNameOrLineage] = useState('');
  const [speciesKey, setSpeciesKey] = useState<SpeciesKey>('goldfinch');
  const [originCategory, setOriginCategory] =
    useState<AlgerianRegistryEntry['originCategory']>('مولود في الأسر (محجل)');
  const [ringNumber, setRingNumber] = useState(profile?.breederRingCode || '');
  const [wilaya, setWilaya] = useState(profile?.wilaya || 'الجزائر العاصمة');
  const [locality, setLocality] = useState('');
  const [breederName, setBreederName] = useState('');
  const [recordistName, setRecordistName] = useState(
    profile?.displayName || 'ابو ادم'
  );
  const [association, setAssociation] = useState(profile?.association || '');
  const [initialNote, setInitialNote] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (profile) {
      setRecordistName(profile.displayName);
      if (profile.wilaya) setWilaya(profile.wilaya);
      if (profile.association) setAssociation(profile.association);
      if (profile.breederRingCode) setRingNumber(profile.breederRingCode);
    }
  }, [profile]);

  const [obsAuthors, setObsAuthors] = useState<Record<string, string>>({});
  const [obsNotes, setObsNotes] = useState<Record<string, string>>({});
  const [registryPage, setRegistryPage] = useState(1);
  const REGISTRY_PAGE_SIZE = 6;

  const filtered = useMemo(() => {
    return registry.filter((item) => {
      if (wilayaFilter !== 'الكل' && item.wilaya !== wilayaFilter) return false;
      if (originFilter !== 'الكل' && item.originCategory !== originFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const haystack =
          `${item.registryId} ${item.birdNameOrLineage} ${item.ringNumber} ${item.breederName} ${item.recordistName} ${item.wilaya} ${getWilayaLabel(item.wilaya)} ${item.association}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [registry, wilayaFilter, originFilter, searchQuery, getWilayaLabel]);

  const totalRegistryPages = Math.max(
    1,
    Math.ceil(filtered.length / REGISTRY_PAGE_SIZE)
  );
  const safeRegistryPage = Math.min(registryPage, totalRegistryPages);
  const paginatedRegistry = useMemo(() => {
    const start = (safeRegistryPage - 1) * REGISTRY_PAGE_SIZE;
    return filtered.slice(start, start + REGISTRY_PAGE_SIZE);
  }, [filtered, safeRegistryPage]);

  useEffect(() => {
    setRegistryPage(1);
  }, [wilayaFilter, originFilter, searchQuery]);

  const handleCreateEntry = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!birdNameOrLineage.trim() || !recordistName.trim()) {
      setFormError(copy.requiredErr);
      return;
    }

    setIsSaving(true);
    try {
      const response = await fetch('/api/registry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          birdNameOrLineage,
          speciesKey,
          originCategory,
          ringNumber,
          wilaya,
          locality,
          breederName,
          recordistName,
          association,
          initialNote,
        }),
      });
      const data = (await response.json()) as {
        entry?: AlgerianRegistryEntry;
        error?: string;
      };
      if (!response.ok || !data.entry) {
        throw new Error(data.error || copy.saveErr);
      }
      onEntryAdded(data.entry);
      setBirdNameOrLineage('');
      setRingNumber('');
      setLocality('');
      setBreederName('');
      setInitialNote('');
      setShowNewForm(false);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : copy.genericErr);
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddObservation = async (entryId: string) => {
    const defaultAuthor = profile?.displayName || 'ابو ادم';
    const author = (obsAuthors[entryId] ?? defaultAuthor).trim() || defaultAuthor;
    const note = obsNotes[entryId]?.trim();
    if (!note) return;

    const response = await fetch(`/api/registry/${entryId}/observations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ author, note }),
    });
    const data = (await response.json()) as { entry?: AlgerianRegistryEntry };
    if (response.ok && data.entry) {
      onEntryUpdated(data.entry);
      setObsNotes((prev) => ({ ...prev, [entryId]: '' }));
    }
  };

  const handleRunYoutubeImport = async (e: React.FormEvent) => {
    e.preventDefault();
    setYtError(null);
    setYtMessage(null);
    setYtRunning(true);
    try {
      const trimmedChannel = ytChannelInput.trim();
      const res = await fetch('/api/youtube-goldfinch/import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          channelUrlOrHandle: trimmedChannel || undefined,
          customQuery: ytQueryInput.trim() || undefined,
          addToArchiveAndRegistry: true,
          maxVideos: trimmedChannel ? 300 : 28,
        }),
      });
      const data = (await res.json()) as {
        job?: YouTubeImportStatusSnapshot;
        error?: string;
      };
      if (!res.ok || !data.job) {
        throw new Error(data.error || copy.ytErrMsg);
      }
      setYtMessage(
        copy.ytDoneMsg
          .replace('{videos}', String(data.job.addedVideosCount))
          .replace('{recs}', String(data.job.addedRecordingsCount))
          .replace('{reg}', String(data.job.addedRegistryCount))
      );
      if (onArchiveSynced) {
        await onArchiveSynced();
      }
    } catch (err) {
      setYtError(err instanceof Error ? err.message : copy.ytErrMsg);
    } finally {
      setYtRunning(false);
    }
  };

  return (
    <section className="mx-auto max-w-6xl">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E0D8] pb-4">
        <div>
          <h2 className="font-serif text-3xl font-bold text-[#1A1D1A]">{t.registry.h2}</h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#4E544E]">
            {t.registry.lead}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {registryTab === 'registry' && (
            <>
              <button
                type="button"
                onClick={() => {
                  setShowYoutubePanel((v) => !v);
                  setShowNewForm(false);
                }}
                className="inline-flex items-center gap-2 rounded-md border border-[#C62828]/40 bg-[#FFF5F5] px-3.5 py-2.5 text-xs font-semibold text-[#991B1B] whitespace-nowrap shrink-0 hover:border-[#991B1B] hover:bg-[#FEE2E2]"
              >
                <Youtube className="h-4 w-4 text-[#DC2626]" />
                <span>{showYoutubePanel ? copy.ytCancelBtn : copy.ytToggleBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowNewForm((v) => !v);
                  setShowYoutubePanel(false);
                }}
                className="inline-flex items-center gap-2 rounded-md bg-[#1B4332] px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#143326]"
              >
                <Plus className="h-4 w-4" />
                <span>{showNewForm ? t.registry.cancelBtn : t.registry.addBtn}</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="mb-6 flex items-center gap-2 border-b border-[#E5E0D8] pb-3">
        <button
          type="button"
          onClick={() => setRegistryTab('registry')}
          className={`rounded-md px-4 py-2 text-xs font-bold transition-colors ${
            registryTab === 'registry'
              ? 'bg-[#1B4332] text-white'
              : 'bg-[#FAF9F6] text-[#4E544E] hover:bg-[#F2EFE8]'
          }`}
        >
          {copy.tabRegistry} ({registry.length})
        </button>
        <button
          type="button"
          onClick={() => setRegistryTab('investigation')}
          className={`rounded-md px-4 py-2 text-xs font-bold transition-colors ${
            registryTab === 'investigation'
              ? 'bg-[#1B4332] text-white'
              : 'bg-[#FAF9F6] text-[#4E544E] hover:bg-[#F2EFE8]'
          }`}
        >
          {copy.tabInvestigation} ({investigationItems.length})
        </button>
      </div>

      {registryTab === 'investigation' ? (
        <div className="space-y-6">
          <div className="rounded-lg border border-[#D8D2C7] bg-[#FAF9F6] p-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-[#1A1D1A]">
                  {copy.investigationHeading}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4E544E]">
                  {copy.investigationLead}
                </p>
              </div>

              <div>
                <input
                  ref={investigationFileInputRef}
                  type="file"
                  multiple
                  accept=".mp3,.m4a,.ogg,.wav,audio/*"
                  onChange={handleTelegramUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={investigationUploading}
                  onClick={() => investigationFileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-md bg-[#1B4332] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#143326] disabled:opacity-50 whitespace-nowrap"
                >
                  {investigationUploading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Upload className="h-4 w-4" />
                  )}
                  <span>
                    {investigationUploading ? copy.uploadingTelegram : copy.uploadTelegramBtn}
                  </span>
                </button>
              </div>
            </div>

            {investigationError && (
              <p className="mt-3 rounded-md bg-[#9A3412]/10 p-2.5 text-xs font-medium text-[#9A3412]">
                {investigationError}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative min-w-[260px] flex-1">
              <Search className="absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-[#787E78]" />
              <input
                type="text"
                value={investigationSearch}
                onChange={(e) => setInvestigationSearch(e.target.value)}
                placeholder={copy.searchInvestigationPh}
                className="w-full rounded-md border border-[#D8D2C7] bg-white ps-9 pe-3 py-2 text-xs text-[#1A1D1A]"
              />
            </div>
            <span className="font-mono text-xs text-[#5C635C]">
              {filteredInvestigationItems.length} ملف
            </span>
          </div>

          {investigationLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-[#1B4332]" />
            </div>
          ) : filteredInvestigationItems.length === 0 ? (
            <div className="rounded-lg border border-[#D8D2C7] bg-white p-12 text-center">
              <FileAudio className="mx-auto h-10 w-10 text-[#A39E93]" />
              <p className="mt-3 text-sm font-medium text-[#1A1D1A]">
                {copy.noInvestigationItems}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {filteredInvestigationItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-lg border border-[#E4DFD5] bg-white p-4 shadow-xs"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5">
                        <FileAudio className="mt-0.5 h-5 w-5 shrink-0 text-[#1B4332]" />
                        <div>
                          <h4
                            dir="ltr"
                            className="font-mono text-xs font-bold text-[#1A1D1A] break-all"
                            title={item.originalFileName}
                          >
                            {item.originalFileName}
                          </h4>
                          <p className="mt-1 text-[11px] text-[#5C635C]">
                            {copy.sourceTelegram} ·{' '}
                            <span className="font-mono tabular-nums">
                              {Math.round(item.fileSize / 1024)} KB
                            </span>
                          </p>
                        </div>
                      </div>

                      <span className="rounded bg-[#D97706]/15 px-2 py-0.5 text-[10px] font-bold text-[#92400E]">
                        {copy.statusInvestigation}
                      </span>
                    </div>

                    <div className="mt-3">
                      <audio
                        controls
                        preload="metadata"
                        src={item.url}
                        className="w-full h-9"
                      />
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-[#F0ECE1] pt-2 text-[10px] text-[#787E78]">
                    <span>
                      {copy.importDateLabel} {new Date(item.importedAt).toLocaleString()}
                    </span>
                    <span className="font-mono uppercase">{item.mimeType.split('/')[1] || 'audio'}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <>
          {showYoutubePanel && (
        <form
          onSubmit={handleRunYoutubeImport}
          className="mb-6 rounded-lg border border-[#E6C7C7] bg-[#FFFDFD] p-5"
        >
          <div className="mb-3 flex items-start gap-2.5">
            <Youtube className="mt-0.5 h-5 w-5 shrink-0 text-[#DC2626]" />
            <div>
              <h3 className="text-sm font-bold text-[#1A1D1A]">{copy.ytPanelTitle}</h3>
              <p className="mt-0.5 text-xs text-[#4E544E]">{copy.ytPanelLead}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              type="text"
              value={ytChannelInput}
              onChange={(e) => setYtChannelInput(e.target.value)}
              placeholder={copy.ytChannelPh}
              className="w-full rounded-md border border-[#D8D2C7] bg-white px-3 py-2 text-xs"
            />
            <input
              type="text"
              value={ytQueryInput}
              onChange={(e) => setYtQueryInput(e.target.value)}
              placeholder={copy.ytQueryPh}
              className="w-full rounded-md border border-[#D8D2C7] bg-white px-3 py-2 text-xs"
            />
          </div>
          {ytError && <p className="mt-2.5 text-xs font-medium text-[#9A3412]">{ytError}</p>}
          {ytMessage && <p className="mt-2.5 text-xs font-semibold text-[#1B4332]">{ytMessage}</p>}
          <div className="mt-3 flex justify-end">
            <button
              type="submit"
              disabled={ytRunning}
              className="inline-flex items-center gap-2 rounded-md bg-[#991B1B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#7F1D1D] disabled:opacity-60"
            >
              {ytRunning ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Youtube className="h-3.5 w-3.5" />}
              <span>{ytRunning ? copy.ytRunningBtn : copy.ytRunBtn}</span>
            </button>
          </div>
        </form>
      )}

      {showNewForm && (
        <form
          onSubmit={handleCreateEntry}
          className="mb-6 rounded-lg border border-[#D8D2C7] bg-white p-6"
        >
          <h3 className="mb-4 text-base font-semibold text-[#1A1D1A]">
            {t.registry.formTitle}
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-[#4E544E]">
                {copy.fieldLineage}
              </label>
              <input
                type="text"
                required
                value={birdNameOrLineage}
                onChange={(e) => setBirdNameOrLineage(e.target.value)}
                placeholder={copy.phLineage}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#4E544E]">
                {copy.fieldSpecies}
              </label>
              <select
                value={speciesKey}
                onChange={(e) => setSpeciesKey(e.target.value as SpeciesKey)}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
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
              <label className="mb-1 block text-xs font-semibold text-[#4E544E]">
                {copy.fieldOrigin}
              </label>
              <select
                value={originCategory}
                onChange={(e) =>
                  setOriginCategory(
                    e.target.value as AlgerianRegistryEntry['originCategory']
                  )
                }
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
              >
                {ORIGIN_OPTIONS.map((orig) => (
                  <option key={orig} value={orig}>
                    {translateEnum(orig)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#4E544E]">
                {copy.fieldRing}
              </label>
              <input
                type="text"
                dir="ltr"
                value={ringNumber}
                onChange={(e) => setRingNumber(e.target.value)}
                placeholder="DZ-16-2026-0084"
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 font-mono text-sm tabular-nums"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#4E544E]">
                {copy.fieldWilaya}
              </label>
              <select
                value={wilaya}
                onChange={(e) => setWilaya(e.target.value)}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
              >
                {ALGERIAN_WILAYA_CODES.map((w) => (
                  <option key={w.code} value={w.name}>
                    {w.code} — {getWilayaLabel(w.name)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#4E544E]">
                {copy.fieldLocality}
              </label>
              <input
                type="text"
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                placeholder={copy.phLocality}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#4E544E]">
                {copy.fieldBreeder}
              </label>
              <input
                type="text"
                value={breederName}
                onChange={(e) => setBreederName(e.target.value)}
                placeholder={copy.phBreeder}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#4E544E]">
                {copy.fieldRecordist}
              </label>
              <input
                type="text"
                required
                value={recordistName}
                onChange={(e) => setRecordistName(e.target.value)}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#4E544E]">
                {copy.fieldAssociation}
              </label>
              <input
                type="text"
                value={association}
                onChange={(e) => setAssociation(e.target.value)}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-[#4E544E]">
                {copy.fieldInitialNote}
              </label>
              <input
                type="text"
                value={initialNote}
                onChange={(e) => setInitialNote(e.target.value)}
                placeholder={copy.phInitialNote}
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
              {isSaving ? copy.savingBtn : t.registry.saveBtn}
            </button>
          </div>
        </form>
      )}

      {/* Filters */}
      <div className="mb-5 grid grid-cols-1 gap-3 rounded-lg border border-[#E4DFD5] bg-white p-4 md:grid-cols-12">
        <div className="relative md:col-span-6">
          <Search className="pointer-events-none absolute top-3 start-3 h-4 w-4 text-[#787E78]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.registry.searchPlaceholder}
            className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] py-2 ps-9 pe-3 text-sm"
          />
        </div>
        <div className="md:col-span-3">
          <select
            value={wilayaFilter}
            onChange={(e) => setWilayaFilter(e.target.value)}
            className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
          >
            <option value="الكل">{t.registry.allWilayas}</option>
            {ALGERIAN_WILAYA_CODES.map((w) => (
              <option key={w.code} value={w.name}>
                {w.code} — {getWilayaLabel(w.name)}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-3">
          <select
            value={originFilter}
            onChange={(e) => setOriginFilter(e.target.value)}
            className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
          >
            <option value="الكل">{t.registry.allOrigins}</option>
            {ORIGIN_OPTIONS.map((orig) => (
              <option key={orig} value={orig}>
                {translateEnum(orig)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Registry Cards */}
      <div className="space-y-5">
        {paginatedRegistry.map((entry) => {
          const resolvedVideoId =
            entry.youtubeVideoId ||
            (entry.youtubeUrl
              ? entry.youtubeUrl.match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{11})/)?.[1]
              : undefined);
          const embedSrc = resolvedVideoId
            ? `https://www.youtube-nocookie.com/embed/${resolvedVideoId}?rel=0&modestbranding=1`
            : null;

          return (
            <article
              key={entry.id}
              className="rounded-lg border border-[#E4DFD5] bg-white p-5"
            >
              <div className="mb-3 flex flex-wrap items-start justify-between gap-3 border-b border-[#EEEAE2] pb-3">
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex flex-wrap items-center gap-2 text-xs text-[#5C635C]">
                    <span dir="ltr" className="font-mono font-semibold text-[#1B4332] tabular-nums">
                      {entry.registryId}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{translateEnum(entry.originCategory)}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {getFeaturedSpeciesName(entry.speciesKey, entry.speciesAr)}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#1A1D1A]">
                    {entry.birdNameOrLineage}
                  </h3>
                </div>

                <div className="text-end shrink-0">
                  <span className="block text-[11px] text-[#6D736D]">{copy.ringLabel}</span>
                  <span dir="ltr" className="font-mono text-sm font-semibold text-[#1A1D1A] tabular-nums">
                    {entry.ringNumber}
                  </span>
                </div>
              </div>

              <div className={embedSrc ? 'grid grid-cols-1 gap-5 lg:grid-cols-12' : ''}>
                {embedSrc && (
                  <div className="min-w-0 lg:col-span-5">
                    <div className="overflow-hidden rounded-lg border border-[#DCD6CA] bg-[#141614]">
                      <YouTubeEmbedPlayer
                        embedUrl={embedSrc}
                        title={entry.birdNameOrLineage}
                        videoId={resolvedVideoId}
                        className="aspect-video w-full border-0 bg-black"
                      />
                      <div className="border-t border-[#262926] bg-[#1A1D1A] px-3 py-2 text-[11px] text-[#E5E0D8]">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 font-medium text-white">
                            <Youtube className="h-3.5 w-3.5 shrink-0 text-[#F87171]" />
                            <span>{copy.ytDirectPlayerLabel}</span>
                          </span>
                          {entry.youtubeUrl && (
                            <a
                              href={entry.youtubeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-medium text-[#FCA5A5] underline-offset-2 hover:underline"
                            >
                              <span>{copy.ytWatchBtn}</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                        <p className="mt-1 text-[10px] leading-relaxed text-[#B9B4AA]">
                          {copy.ytEmbedLicenseNote}
                          {entry.youtubeChannelName ? ` (${entry.youtubeChannelName})` : ''}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className={embedSrc ? 'min-w-0 lg:col-span-7' : 'min-w-0'}>
                  <dl className="mb-4 grid grid-cols-2 gap-4 text-xs sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                    <div>
                      <dt className="text-[#6D736D]">{copy.wilayaLocLabel}</dt>
                      <dd className="mt-0.5 font-medium text-[#1A1D1A]">
                        {getWilayaLabel(entry.wilaya)} — {entry.locality}
                        {entry.localityRegionTag && (
                          <span className="ms-1.5 inline-block rounded bg-[#F1EDE4] px-1.5 py-0.5 text-[10px] font-semibold text-[#1B4332]">
                            {entry.localityRegionTag}
                          </span>
                        )}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#6D736D]">{copy.breederLabel}</dt>
                      <dd className="mt-0.5 font-medium text-[#1A1D1A]">{entry.breederName}</dd>
                    </div>
                    <div>
                      <dt className="text-[#6D736D]">{copy.recordistLabel}</dt>
                      <dd className="mt-0.5 font-medium text-[#1A1D1A]">
                        {entry.youtubeChannelUrl ? (
                          <a
                            href={entry.youtubeChannelUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#991B1B] underline-offset-2 hover:underline"
                          >
                            <Youtube className="h-3.5 w-3.5 shrink-0 text-[#DC2626]" />
                            <span>{entry.youtubeChannelName || entry.recordistName}</span>
                          </a>
                        ) : (
                          entry.recordistName
                        )}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#6D736D]">{copy.associationLabel}</dt>
                      <dd className="mt-0.5 font-medium text-[#1A1D1A]">{entry.association}</dd>
                    </div>
                  </dl>

                  {(entry.linkedCatalogCodes.length > 0 || entry.youtubeUrl) && (
                    <div className="mb-4 flex flex-wrap items-center gap-2 text-xs">
                      {entry.linkedCatalogCodes.length > 0 && (
                        <>
                          <span className="text-[#5C635C]">{t.registry.linkedCodesTitle}</span>
                          {entry.linkedCatalogCodes.map((code) => (
                            <button
                              key={code}
                              type="button"
                              onClick={() => onInspectCode(code)}
                              className="inline-flex items-center gap-1 rounded border border-[#D8D2C7] bg-[#FAF9F6] px-2.5 py-1 font-mono text-xs text-[#1B4332] hover:border-[#1B4332]"
                            >
                              <span dir="ltr" className="tabular-nums">
                                {code}
                              </span>
                              <ExternalLink className="h-3 w-3" />
                            </button>
                          ))}
                        </>
                      )}
                      {entry.youtubeUrl && (
                        <a
                          href={entry.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded border border-[#E6C7C7] bg-[#FFF5F5] px-2.5 py-1 text-xs font-medium text-[#991B1B] hover:border-[#991B1B]"
                        >
                          <Youtube className="h-3.5 w-3.5 text-[#DC2626]" />
                          <span>{copy.ytWatchBtn}</span>
                        </a>
                      )}
                    </div>
                  )}

                  <div className="rounded-md border border-[#EEEAE2] bg-[#FAF9F6] p-3.5">
                    <h4 className="mb-2 text-xs font-semibold text-[#3C413C]">
                      {t.registry.observationsTitle}
                    </h4>
                    {entry.observations.length === 0 ? (
                      <p className="text-xs text-[#6D736D]">{copy.noObservations}</p>
                    ) : (
                      <ul className="space-y-2 text-xs">
                        {entry.observations.map((obs) => (
                          <li
                            key={obs.id}
                            className="border-b border-[#E8E4DC] pb-2 last:border-b-0 last:pb-0"
                          >
                            <span dir="ltr" className="font-mono text-[#5C635C] tabular-nums">
                              {obs.date}
                            </span>
                            <span className="mx-1.5 text-[#A39E93]">·</span>
                            <span className="font-semibold text-[#1A1D1A]">{obs.author}:</span>{' '}
                            <span className="text-[#3C413C]">{obs.note}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#E5E0D8] pt-3">
                      <input
                        type="text"
                        value={obsAuthors[entry.id] ?? (profile?.displayName || 'ابو ادم')}
                        onChange={(e) =>
                          setObsAuthors((prev) => ({ ...prev, [entry.id]: e.target.value }))
                        }
                        placeholder={copy.obsAuthorPh}
                        className="w-36 rounded-md border border-[#D8D2C7] bg-white px-2.5 py-1.5 text-xs"
                      />
                      <input
                        type="text"
                        value={obsNotes[entry.id] || ''}
                        onChange={(e) =>
                          setObsNotes((prev) => ({ ...prev, [entry.id]: e.target.value }))
                        }
                        placeholder={copy.obsNotePh}
                        className="min-w-[180px] flex-1 rounded-md border border-[#D8D2C7] bg-white px-2.5 py-1.5 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => handleAddObservation(entry.id)}
                        className="rounded-md bg-[#1B4332] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#143326]"
                      >
                        {t.registry.addObsBtn}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}

        {filtered.length === 0 && (
          <div className="rounded-lg border border-[#E4DFD5] bg-white p-10 text-center text-sm text-[#5C635C]">
            {t.registry.emptyMsg}
          </div>
        )}
      </div>

      <PaginationBar
        currentPage={safeRegistryPage}
        totalPages={totalRegistryPages}
        totalItems={filtered.length}
        pageSize={REGISTRY_PAGE_SIZE}
        onPageChange={(page) => {
          setRegistryPage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
        </>
      )}
    </section>
  );
};
