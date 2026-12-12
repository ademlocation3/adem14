export type LibrarySectionId =
  | 'all'
  | 'goldfinch'
  | 'companion'
  | 'wild'
  | 'captive'
  | 'calls'
  | 'rare';

export type SpeciesKey = string;

export type QualityGrade = 'A' | 'B' | 'C';

export type RecordingStatus = 'approved' | 'pending' | 'rejected';

export type OriginType = 'طبيعي / بري' | 'في الأسر / مربى';

export type VocalizationType =
  | 'تغريد كامل'
  | 'نداء تواصل'
  | 'نداء إنذار'
  | 'تغريد تلقين'
  | 'لهجة نادرة';

export type SynthPattern =
  | 'goldfinch_wild_atlas'
  | 'goldfinch_talaa_taratil'
  | 'goldfinch_captive_tutor'
  | 'goldfinch_contact_call'
  | 'goldfinch_rare_dialect'
  | 'greenfinch_olive_song'
  | 'greenfinch_alarm_call'
  | 'linnet_coastal_song'
  | 'serin_pine_trill'
  | 'wild_canary_melody';

export interface Recording {
  id: string;
  catalogCode: string;
  section: Exclude<LibrarySectionId, 'all'>;
  speciesKey: SpeciesKey;
  speciesAr: string;
  speciesLatin: string;
  titleAr: string;
  vocalizationType: VocalizationType;
  originType: OriginType;
  wilayaOrCountry: string;
  country: string;
  coordinates: string;
  altitudeM: number;
  recordedAt: string;
  durationSec: number;
  peakFreqKhz: number;
  freqRangeKhz: string;
  qualityGrade: QualityGrade;
  recordistName: string;
  source: string;
  license: string;
  downloadAllowed: boolean;
  ringNumber?: string;
  acousticNotes: string;
  synthPattern: SynthPattern;
  audioUrl?: string | null;
  youtubeVideoId?: string;
  youtubeUrl?: string;
  youtubeEmbedUrl?: string;
  youtubeChannelId?: string;
  youtubeChannelUrl?: string;
  youtubeThumbnailUrl?: string;
  status: RecordingStatus;
  reviewNotes?: string;
  createdAt: string;
}

export interface RegistryObservation {
  id: string;
  date: string;
  author: string;
  note: string;
}

export interface AlgerianRegistryEntry {
  id: string;
  registryId: string;
  birdNameOrLineage: string;
  speciesKey: SpeciesKey;
  speciesAr: string;
  speciesLatin: string;
  originCategory: 'بري من الطبيعة' | 'مولود في الأسر (محجل)' | 'سلالة محلية موثقة';
  ringNumber: string;
  wilaya: string;
  locality: string;
  breederName: string;
  recordistName: string;
  association: string;
  linkedCatalogCodes: string[];
  youtubeVideoId?: string;
  youtubeUrl?: string;
  youtubeChannelName?: string;
  youtubeChannelUrl?: string;
  localityRegionTag?: string;
  observations: RegistryObservation[];
  createdAt: string;
}

export interface AcousticStats {
  durationSec: number;
  peakFreqKhz: number;
  spectralCentroidKhz: number;
  bandwidthKhz: string;
  syllableRateHz: number;
  harmonicRatio: number;
}

export interface IdentificationCandidate {
  speciesAr: string;
  speciesLatin: string;
  probabilityPercent: number;
  acousticReasoning: string;
}

export interface GoldfinchAnalysis {
  subspeciesLikelihood: string;
  songPhase: string;
  originHint: string;
  dialectNotes: string;
  keyAcousticMarkers: string[];
}

export interface AIIdentificationResult {
  topSpeciesAr: string;
  topSpeciesLatin: string;
  confidencePercent: number;
  candidates: IdentificationCandidate[];
  isGoldfinchMatch: boolean;
  goldfinchAnalysis: GoldfinchAnalysis;
  summaryAr: string;
  recommendedCatalogCodes: string[];
}

export type ThroatRegister =
  | 'الحلق الحاد (العلوي)'
  | 'الحلق الصافي (المتوسط)'
  | 'الحلق الرخيم (الغليظ)'
  | 'الحلق المعدني المبحوح';

export type DeliveryTechnique =
  | 'نقر متقطع'
  | 'رش متصل سريع'
  | 'سحب وتطويل'
  | 'ترديد متموج'
  | 'قذف ارتدادي';

export type SongPosition =
  | 'الاستهلال والمقدمة'
  | 'الطلعة التصاعدية'
  | 'قلب التغريد'
  | 'الرش والتصعيد'
  | 'القفلة والختام'
  | 'نداء مستقل';

export type RhythmFamily =
  | 'الوزن الخفيف السريع'
  | 'الوزن المتوسط المتوازن'
  | 'الوزن الثقيل الممدود'
  | 'الوزن المتسارع المعلق';

export type NoteStructure =
  | 'فردية'
  | 'مزدوجة'
  | 'ثلاثية مركبة'
  | 'سلسلة متكررة';

export type NoteSynthPreset =
  | 'note_tsiwitt_call'
  | 'note_bliba_liquid'
  | 'note_double_couplet'
  | 'note_talaa_ascending'
  | 'note_rash_cascade'
  | 'note_bell_chime'
  | 'note_tartil_warble'
  | 'note_qafla_closing'
  | 'note_ricochet_snap'
  | 'note_metallic_buzz'
  | 'note_alarm_sharp'
  | 'note_ataba_intro';

export interface LexiconEntry {
  id: string;
  lexiconCode: string;
  nameAr: string;
  phoneticNotation: string;
  throatRegister: ThroatRegister;
  deliveryTechnique: DeliveryTechnique;
  functionRole: string;
  songPosition: SongPosition;
  rhythmFamily: RhythmFamily;
  noteStructure: NoteStructure;
  isPaired: boolean;
  freqBandKhz: string;
  peakFreqKhz: number;
  durationSec: number;
  tempoBpmOrHz: string;
  regionalUsage: string;
  distinctionNotes: string;
  synthPreset: NoteSynthPreset;
  contributorName: string;
  createdAt: string;
}

export type MemberSpecialty =
  | 'باحث في الصوتيات'
  | 'مسجّل ميداني'
  | 'مربي حسون'
  | 'هاوٍ ومستمع';

export interface UserProfile {
  uid: string;
  displayName: string;
  wilaya: string;
  specialty: MemberSpecialty;
  association?: string;
  breederRingCode?: string;
  bio?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type SpeciesMediaType = 'image' | 'video';

export interface SpeciesMediaItem {
  id: string;
  speciesId: string;
  speciesGroup: 'passerines' | 'non-passerines';
  mediaType: SpeciesMediaType;
  url: string;
  thumbnailUrl?: string;
  originalImageUrl?: string;
  commonsPageUrl?: string;
  commonsFile?: string;
  sha1?: string;
  embedUrl?: string;
  titleAr: string;
  author: string;
  license: string;
  licenseUrl?: string;
  width?: number;
  height?: number;
  sourceType?: 'user' | 'commons-bulk' | 'youtube-import';
  youtubeVideoId?: string;
  youtubeChannelUrl?: string;
  durationText?: string;
  wilayaOrLocation?: string;
  createdAt: string;
}

export type BulkImportJobStatus =
  | 'idle'
  | 'running'
  | 'paused'
  | 'completed'
  | 'cancelled'
  | 'error';

export interface BulkImportSpeciesOutcome {
  speciesId: string;
  speciesGroup: 'passerines' | 'non-passerines';
  nameAr: string;
  scientificName: string;
  existingCount: number;
  addedCount: number;
  totalCommonsCount: number;
  targetCount: number;
  shortfall: number;
  status: 'pending' | 'full' | 'shortfall' | 'error';
  note?: string;
  errorMessage?: string;
}

export interface BulkImportStatusSnapshot {
  jobId: string | null;
  status: BulkImportJobStatus;
  mode: 'all' | 'retry-errors' | 'fill-shortfall' | 'resume';
  totalSpecies: number;
  processedSpecies: number;
  targetPerSpecies: number;
  currentSpecies: {
    id: string;
    nameAr: string;
    scientificName: string;
    group: 'passerines' | 'non-passerines';
  } | null;
  currentImageIndex: number;
  currentImageTitle: string | null;
  importedPhotosCount: number;
  skippedDuplicatesCount: number;
  fullSpeciesCount: number;
  shortfallSpeciesCount: number;
  errorSpeciesCount: number;
  startedAt: string | null;
  finishedAt: string | null;
  lastUpdatedAt: string | null;
  lastError: string | null;
  speciesResults: BulkImportSpeciesOutcome[];
}

export interface YouTubeImportItemSummary {
  videoId: string;
  title: string;
  channelName: string;
  channelUrl: string;
  watchUrl: string;
  embedUrl: string;
  wilaya: string | null;
  localityLabel: string | null;
  catalogCode?: string;
  registryId?: string;
  addedToSpeciesGallery: boolean;
  addedToRecordings: boolean;
  addedToRegistry: boolean;
}

export interface YouTubeImportStatusSnapshot {
  jobId: string | null;
  status: 'idle' | 'running' | 'completed' | 'error';
  queryLabel: string | null;
  discoveredCount: number;
  verifiedCount: number;
  addedVideosCount: number;
  addedRecordingsCount: number;
  addedRegistryCount: number;
  skippedDuplicatesCount: number;
  wilayasMatched: string[];
  recentItems: YouTubeImportItemSummary[];
  startedAt: string | null;
  finishedAt: string | null;
  lastError: string | null;
}

export interface TelegramInvestigationItem {
  id: string;
  originalFileName: string;
  storedFileName: string;
  url: string;
  mimeType: string;
  fileSize: number;
  sha1: string;
  source: 'Telegram Saved Messages';
  importedAt: string;
  status: 'قيد التحقيق';
}

