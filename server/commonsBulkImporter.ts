import fs from 'fs';
import path from 'path';
import type {
  BulkImportSpeciesOutcome,
  BulkImportStatusSnapshot,
  SpeciesMediaItem,
} from '../src/types';
import { ALGERIAN_NON_PASSERINES } from '../src/utils/algerianNonPasserines';
import { ALGERIAN_SONGBIRDS } from '../src/utils/algerianSongbirds';

const COMMONS_API_ENDPOINT = 'https://commons.wikimedia.org/w/api.php';
const USER_AGENT =
  'chard-dz-bird-archive/1.0 (https://github.com/chard-dz; ornithology-archive)';

const TARGET_PHOTOS_PER_SPECIES = 5;
const MIN_WIDTH = 1600;
const MIN_HEIGHT = 1000;
const MAX_DOWNLOAD_BYTES = 22 * 1024 * 1024;
const API_DELAY_MS = 520;
const DOWNLOAD_DELAY_MS = 180;

const ALLOWED_IMAGE_MIME_TO_EXT: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
};

const NON_PHOTO_TITLE_OR_CATEGORY_RE =
  /\b(?:iucn|distribution[\s_-]*map|range[\s_-]*map|locator[\s_-]*map|verbreitungskarte|carte[\s_-]*de[\s_-]*r[ée]partition|spectrogram|sonogram|cladogram|phylogeny|taxobox|world[\s_-]*map|area[\s_-]*map|migration[\s_-]*map)\b/i;

export interface ImportSpeciesTarget {
  id: string;
  group: 'passerines' | 'non-passerines';
  nameAr: string;
  scientificName: string;
  existingCommonsUrl?: string | null;
  existingCommonsFile?: string | null;
  existingCommonsPageUrl?: string | null;
}

const ALL_IMPORT_TARGETS: ImportSpeciesTarget[] = [
  ...ALGERIAN_SONGBIRDS.map((b) => ({
    id: b.id,
    group: 'passerines' as const,
    nameAr: b.commonNameArabic,
    scientificName: b.scientificName,
    existingCommonsUrl: b.photoStatus === 'تم التنزيل' ? b.photoUrl : null,
    existingCommonsFile: b.photoWikimediaFile,
    existingCommonsPageUrl: b.photoPageUrl,
  })),
  ...ALGERIAN_NON_PASSERINES.map((b) => ({
    id: b.record_id,
    group: 'non-passerines' as const,
    nameAr: b.name_ar,
    scientificName: b.scientific_name,
    existingCommonsUrl: null,
    existingCommonsFile: null,
    existingCommonsPageUrl: null,
  })),
];

interface CommonsImageInfo {
  url?: string;
  descriptionurl?: string;
  mime?: string;
  width?: number;
  height?: number;
  size?: number;
  sha1?: string;
  extmetadata?: {
    LicenseShortName?: { value?: string };
    LicenseUrl?: { value?: string };
    UsageTerms?: { value?: string };
    NonFree?: { value?: string };
    Artist?: { value?: string };
    Attribution?: { value?: string };
    Credit?: { value?: string };
    Categories?: { value?: string };
    ObjectName?: { value?: string };
  };
}

interface CommonsPage {
  pageid?: number;
  title?: string;
  imageinfo?: CommonsImageInfo[];
}

interface QualifiedCandidate {
  title: string;
  normalizedFile: string;
  stemKey: string;
  sha1: string;
  imageUrl: string;
  commonsPageUrl: string;
  mime: string;
  ext: string;
  width: number;
  height: number;
  size: number;
  author: string;
  license: string;
  licenseUrl: string;
  fromExactCategory: boolean;
}

export interface BulkImporterDependencies {
  uploadsDir: string;
  getExistingSpeciesMedia: (speciesId: string) => SpeciesMediaItem[];
  appendSpeciesMedia: (items: SpeciesMediaItem[]) => void;
  matchesImageSignature: (buffer: Buffer, ext: string) => boolean;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function stripHtmlAndEntities(raw: string | undefined): string {
  if (!raw) return '';
  const withoutTags = raw.replace(/<[^>]*>/g, ' ');
  const decoded = withoutTags
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#039;|&apos;/gi, "'")
    .replace(/&nbsp;/gi, ' ')
    .replace(/&#(\d+);/g, (_m, code) => {
      const n = Number(code);
      return Number.isFinite(n) && n > 0 && n < 65535 ? String.fromCharCode(n) : ' ';
    });
  return decoded.replace(/\s+/g, ' ').trim();
}

function normalizeCommonsFileTitle(titleOrUrl: string): string {
  let clean = titleOrUrl.trim();
  if (clean.startsWith('http://') || clean.startsWith('https://')) {
    try {
      const u = new URL(clean);
      const parts = u.pathname.split('/');
      clean = decodeURIComponent(parts[parts.length - 1] || '');
    } catch {
      // keep clean as is
    }
  }
  clean = clean.replace(/^File:/i, '').replace(/ /g, '_').toLowerCase();
  return clean;
}

function buildDuplicateStemKey(fileTitle: string): string {
  const norm = normalizeCommonsFileTitle(fileTitle);
  const dotIdx = norm.lastIndexOf('.');
  const base = dotIdx > 0 ? norm.slice(0, dotIdx) : norm;
  return base
    .replace(/(?:[-_](?:edit|crop|cropped|retouched|modified|v\d+)|\(cropped\))+/gi, '')
    .replace(/[-_]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

function parseApprovedLicense(
  shortNameRaw?: string,
  licenseUrlRaw?: string,
  nonFreeRaw?: string
): { license: string; licenseUrl: string } | null {
  if (nonFreeRaw && nonFreeRaw.trim().toLowerCase() === 'true') {
    return null;
  }
  const shortName = stripHtmlAndEntities(shortNameRaw);
  const licenseUrl = (licenseUrlRaw || '').trim();
  if (!shortName) return null;

  // Strictly reject NC, ND, non-commercial, no-derivatives, fair use, copyrighted, GFDL-only
  if (
    /\b(?:nc|nd)\b|-nc\b|nc-|-nd\b|nd-|non-?commercial|no-?derivatives|all rights reserved|copyrighted|fair use|permission|attribution required only/i.test(
      shortName
    ) ||
    /\/by-(?:nc|nd)/i.test(licenseUrl)
  ) {
    return null;
  }

  let safeLicenseUrl = '';
  if (licenseUrl) {
    try {
      const parsed = new URL(licenseUrl);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        safeLicenseUrl = parsed.toString();
      }
    } catch {
      safeLicenseUrl = '';
    }
  }

  // Public domain
  if (
    /^(?:public[\s_-]*domain|pd(?:-[a-z0-9-]+)?|no known copyright restrictions)$/i.test(
      shortName
    )
  ) {
    return {
      license: 'Public domain',
      licenseUrl:
        safeLicenseUrl || 'https://creativecommons.org/publicdomain/mark/1.0/',
    };
  }

  // CC0
  if (/^(?:cc0(?:\s+1\.0)?|cc-zero)$/i.test(shortName)) {
    return {
      license: shortName.toUpperCase().includes('CC0') ? shortName : 'CC0 1.0',
      licenseUrl:
        safeLicenseUrl || 'https://creativecommons.org/publicdomain/zero/1.0/',
    };
  }

  // CC BY-SA (must check before CC BY)
  if (
    /^cc[\s-]+by[\s-]+sa(?:[\s-]+\d+\.\d+(?:[\s-]+[a-z]{2,4})?(?:,\s*\d+\.\d+)*)?$/i.test(
      shortName
    )
  ) {
    return {
      license: shortName,
      licenseUrl:
        safeLicenseUrl || 'https://creativecommons.org/licenses/by-sa/4.0/',
    };
  }

  // CC BY
  if (
    /^cc[\s-]+by(?:[\s-]+\d+\.\d+(?:[\s-]+[a-z]{2,4})?(?:,\s*\d+\.\d+)*)?$/i.test(
      shortName
    )
  ) {
    return {
      license: shortName,
      licenseUrl:
        safeLicenseUrl || 'https://creativecommons.org/licenses/by/4.0/',
    };
  }

  return null;
}

function buildBinomialRegex(scientificName: string): RegExp | null {
  const parts = scientificName.trim().split(/\s+/);
  if (parts.length < 2) return null;
  const genus = escapeRegExp(parts[0]);
  const epithet = escapeRegExp(parts[1]);
  return new RegExp(`\\b${genus}[\\s_]+${epithet}\\b`, 'i');
}

function isAllowedUploadHostname(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return (
      parsed.protocol === 'https:' && parsed.hostname === 'upload.wikimedia.org'
    );
  } catch {
    return false;
  }
}

async function fetchWithRetry(
  url: string,
  options: { timeoutMs?: number; maxRetries?: number; expectHost?: string }
): Promise<Response> {
  const timeoutMs = options.timeoutMs ?? 20000;
  const maxRetries = options.maxRetries ?? 3;
  let currentUrl = url;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      let redirects = 0;
      let res: Response;
      while (true) {
        res = await fetch(currentUrl, {
          headers: {
            'User-Agent': USER_AGENT,
            Accept: 'application/json,image/*;q=0.9,*/*;q=0.5',
          },
          redirect: 'manual',
          signal: controller.signal,
        });

        if (
          res.status >= 300 &&
          res.status < 400 &&
          res.headers.get('location') &&
          redirects < 3
        ) {
          const nextParsed = new URL(res.headers.get('location')!, currentUrl);
          const allowedHost = options.expectHost
            ? nextParsed.hostname === options.expectHost ||
              nextParsed.hostname.endsWith('.wikimedia.org')
            : nextParsed.hostname.endsWith('.wikimedia.org');
          if (nextParsed.protocol !== 'https:' || !allowedHost) {
            throw new Error(`Blocked redirect host: ${nextParsed.hostname}`);
          }
          currentUrl = nextParsed.toString();
          redirects += 1;
          continue;
        }
        break;
      }
      clearTimeout(timer);

      if (res.status === 429 || res.status === 503 || res.status === 502) {
        if (attempt === maxRetries) return res;
        const retryAfterRaw = res.headers.get('retry-after');
        const retryAfterSec = retryAfterRaw ? Number(retryAfterRaw) : NaN;
        const waitMs =
          Number.isFinite(retryAfterSec) && retryAfterSec > 0
            ? Math.min(retryAfterSec * 1000, 20000)
            : 2500 * Math.pow(2, attempt);
        await sleep(waitMs);
        continue;
      }

      return res;
    } catch (err) {
      clearTimeout(timer);
      if (attempt === maxRetries) throw err;
      await sleep(1800 * Math.pow(2, attempt));
    }
  }
  throw new Error('Exhausted retries');
}

async function queryCommonsPages(
  params: Record<string, string>
): Promise<CommonsPage[]> {
  const url = `${COMMONS_API_ENDPOINT}?${new URLSearchParams({
    action: 'query',
    prop: 'imageinfo',
    iiprop: 'url|size|mime|extmetadata|sha1',
    format: 'json',
    ...params,
  }).toString()}`;

  const res = await fetchWithRetry(url, {
    timeoutMs: 18000,
    maxRetries: 3,
    expectHost: 'commons.wikimedia.org',
  });
  if (!res.ok) {
    throw new Error(`Commons API HTTP ${res.status}`);
  }
  const text = await res.text();
  let json: { query?: { pages?: Record<string, CommonsPage> } };
  try {
    json = JSON.parse(text);
  } catch {
    throw new Error('استجابة غير صالحة من Commons API');
  }
  return Object.values(json.query?.pages || {});
}

function evaluateCommonsPage(
  page: CommonsPage,
  binomialRegex: RegExp,
  fromExactCategory: boolean
): QualifiedCandidate | null {
  const title = (page.title || '').trim();
  const ii = page.imageinfo?.[0];
  if (!title || !ii || !ii.url || !ii.descriptionurl) return null;

  const mime = (ii.mime || '').split(';')[0].trim().toLowerCase();
  if (!mime.startsWith('image/')) return null;
  const ext = ALLOWED_IMAGE_MIME_TO_EXT[mime];
  if (!ext) return null;

  const width = Number(ii.width || 0);
  const height = Number(ii.height || 0);
  if (width < MIN_WIDTH || height < MIN_HEIGHT) return null;

  const size = Number(ii.size || 0);
  if (size <= 0 || size > MAX_DOWNLOAD_BYTES) return null;

  const categoriesText = stripHtmlAndEntities(
    ii.extmetadata?.Categories?.value
  );
  if (
    NON_PHOTO_TITLE_OR_CATEGORY_RE.test(title) ||
    NON_PHOTO_TITLE_OR_CATEGORY_RE.test(categoriesText)
  ) {
    return null;
  }

  // Strict scientific name matching: never assign photos solely by common-name similarity
  if (!fromExactCategory) {
    const objectName = stripHtmlAndEntities(ii.extmetadata?.ObjectName?.value);
    const matchesTitleOrCat =
      binomialRegex.test(title) ||
      binomialRegex.test(categoriesText) ||
      binomialRegex.test(objectName);
    if (!matchesTitleOrCat) return null;
  }

  if (!isAllowedUploadHostname(ii.url)) return null;

  const lic = parseApprovedLicense(
    ii.extmetadata?.LicenseShortName?.value,
    ii.extmetadata?.LicenseUrl?.value,
    ii.extmetadata?.NonFree?.value
  );
  if (!lic) return null;

  const rawArtist =
    stripHtmlAndEntities(ii.extmetadata?.Artist?.value) ||
    stripHtmlAndEntities(ii.extmetadata?.Attribution?.value) ||
    stripHtmlAndEntities(ii.extmetadata?.Credit?.value);
  const author =
    rawArtist.slice(0, 100).trim() || 'غير مذكور في صفحة Commons';

  let commonsPageUrl = ii.descriptionurl.trim();
  try {
    const parsedPage = new URL(commonsPageUrl);
    if (
      parsedPage.protocol !== 'https:' ||
      !parsedPage.hostname.endsWith('wikimedia.org')
    ) {
      return null;
    }
    commonsPageUrl = parsedPage.toString();
  } catch {
    return null;
  }

  return {
    title,
    normalizedFile: normalizeCommonsFileTitle(title),
    stemKey: buildDuplicateStemKey(title),
    sha1: (ii.sha1 || '').trim().toLowerCase(),
    imageUrl: ii.url.trim(),
    commonsPageUrl,
    mime,
    ext,
    width,
    height,
    size,
    author,
    license: lic.license,
    licenseUrl: lic.licenseUrl,
    fromExactCategory,
  };
}

function rankCandidates(candidates: QualifiedCandidate[]): QualifiedCandidate[] {
  return [...candidates].sort((a, b) => {
    // 1. Prefer candidates from exact scientific Category over text search
    if (a.fromExactCategory !== b.fromExactCategory) {
      return a.fromExactCategory ? -1 : 1;
    }
    // 2. Prefer JPEG/WebP photographs over PNG
    const aPhotoScore = a.mime === 'image/jpeg' || a.mime === 'image/webp' ? 0 : 1;
    const bPhotoScore = b.mime === 'image/jpeg' || b.mime === 'image/webp' ? 0 : 1;
    if (aPhotoScore !== bPhotoScore) return aPhotoScore - bPhotoScore;
    // 3. Prefer files under 6MB (faster & clean) while meeting >= 1600x1000
    const aHeavy = a.size > 6 * 1024 * 1024 ? 1 : 0;
    const bHeavy = b.size > 6 * 1024 * 1024 ? 1 : 0;
    if (aHeavy !== bHeavy) return aHeavy - bHeavy;
    return a.size - b.size;
  });
}

const STATUS_FILE_PATH = path.join(
  process.cwd(),
  'data',
  'bulk-import-status.json'
);

export class CommonsBulkImporter {
  private deps: BulkImporterDependencies;
  private status: BulkImportStatusSnapshot;
  private cancelRequested = false;
  private pauseRequested = false;
  private activePromise: Promise<void> | null = null;

  constructor(deps: BulkImporterDependencies) {
    this.deps = deps;
    this.status =
      this.loadPersistedStatus() || this.createEmptyStatus('idle', 'all');
  }

  private loadPersistedStatus(): BulkImportStatusSnapshot | null {
    try {
      if (fs.existsSync(STATUS_FILE_PATH)) {
        const raw = fs.readFileSync(STATUS_FILE_PATH, 'utf-8');
        const parsed = JSON.parse(raw) as BulkImportStatusSnapshot;
        if (parsed && Array.isArray(parsed.speciesResults)) {
          // If the server previously crashed or restarted while running, mark it paused to prevent auto-start on load
          if (parsed.status === 'running') {
            parsed.status = 'paused';
            parsed.currentSpecies = null;
            parsed.currentImageIndex = 0;
            parsed.currentImageTitle = null;
          }
          return parsed;
        }
      }
    } catch (err) {
      console.warn('Could not load bulk-import-status.json:', err);
    }
    return null;
  }

  private persistStatus(): void {
    try {
      const dir = path.dirname(STATUS_FILE_PATH);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(
        STATUS_FILE_PATH,
        JSON.stringify(this.status, null, 2),
        'utf-8'
      );
    } catch (err) {
      console.warn('Failed to persist bulk-import-status.json:', err);
    }
  }

  private createEmptyStatus(
    status: BulkImportStatusSnapshot['status'],
    mode: BulkImportStatusSnapshot['mode']
  ): BulkImportStatusSnapshot {
    return {
      jobId: null,
      status,
      mode,
      totalSpecies: ALL_IMPORT_TARGETS.length,
      processedSpecies: 0,
      targetPerSpecies: TARGET_PHOTOS_PER_SPECIES,
      currentSpecies: null,
      currentImageIndex: 0,
      currentImageTitle: null,
      importedPhotosCount: 0,
      skippedDuplicatesCount: 0,
      fullSpeciesCount: 0,
      shortfallSpeciesCount: 0,
      errorSpeciesCount: 0,
      startedAt: null,
      finishedAt: null,
      lastUpdatedAt: null,
      lastError: null,
      speciesResults: [],
    };
  }

  public getStatus(): BulkImportStatusSnapshot {
    return {
      ...this.status,
      speciesResults: [...this.status.speciesResults],
    };
  }

  public pause(): BulkImportStatusSnapshot {
    if (this.status.status === 'running') {
      this.pauseRequested = true;
      this.status.lastUpdatedAt = new Date().toISOString();
      this.persistStatus();
    }
    return this.getStatus();
  }

  public cancel(): BulkImportStatusSnapshot {
    this.cancelRequested = true;
    if (this.status.status === 'running' || this.status.status === 'paused') {
      this.status.status = 'cancelled';
      this.status.currentSpecies = null;
      this.status.currentImageIndex = 0;
      this.status.currentImageTitle = null;
      this.status.finishedAt = new Date().toISOString();
      this.status.lastUpdatedAt = this.status.finishedAt;
      this.persistStatus();
    }
    return this.getStatus();
  }

  public start(
    mode: 'all' | 'retry-errors' | 'fill-shortfall' | 'resume' = 'all'
  ): { started: boolean; snapshot: BulkImportStatusSnapshot } {
    if (this.status.status === 'running' && this.activePromise) {
      return { started: false, snapshot: this.getStatus() };
    }

    this.cancelRequested = false;
    this.pauseRequested = false;
    const now = new Date().toISOString();

    if (mode === 'resume') {
      if (
        !this.status.speciesResults ||
        this.status.speciesResults.length === 0
      ) {
        return this.start('all');
      }
      this.status.status = 'running';
      this.status.mode = 'resume';
      this.status.lastUpdatedAt = now;
      this.persistStatus();

      this.activePromise = this.runResumeJob().finally(() => {
        this.activePromise = null;
      });
      return { started: true, snapshot: this.getStatus() };
    }

    const prevResultsMap = new Map<string, BulkImportSpeciesOutcome>(
      this.status.speciesResults.map((r) => [r.speciesId, r])
    );

    const targets = ALL_IMPORT_TARGETS.filter((t) => {
      if (mode === 'all') return true;
      const prev = prevResultsMap.get(t.id);
      if (mode === 'retry-errors') {
        return !prev || prev.status === 'error';
      }
      if (mode === 'fill-shortfall') {
        return !prev || prev.status === 'error' || prev.status === 'shortfall';
      }
      return true;
    });

    this.status = {
      jobId: `bulk-${Date.now()}`,
      status: 'running',
      mode,
      totalSpecies: targets.length,
      processedSpecies: 0,
      targetPerSpecies: TARGET_PHOTOS_PER_SPECIES,
      currentSpecies: null,
      currentImageIndex: 0,
      currentImageTitle: null,
      importedPhotosCount: 0,
      skippedDuplicatesCount: 0,
      fullSpeciesCount: 0,
      shortfallSpeciesCount: 0,
      errorSpeciesCount: 0,
      startedAt: now,
      finishedAt: null,
      lastUpdatedAt: now,
      lastError: null,
      speciesResults: targets.map((t) => ({
        speciesId: t.id,
        speciesGroup: t.group,
        nameAr: t.nameAr,
        scientificName: t.scientificName,
        existingCount: this.countImportedCommonsPhotos(t.id),
        addedCount: 0,
        totalCommonsCount: this.countImportedCommonsPhotos(t.id),
        targetCount: TARGET_PHOTOS_PER_SPECIES,
        shortfall: Math.max(
          0,
          TARGET_PHOTOS_PER_SPECIES - this.countImportedCommonsPhotos(t.id)
        ),
        status: 'pending',
      })),
    };
    this.persistStatus();

    this.activePromise = this.runJob(targets).finally(() => {
      this.activePromise = null;
    });

    return { started: true, snapshot: this.getStatus() };
  }

  private countImportedCommonsPhotos(speciesId: string): number {
    return this.deps
      .getExistingSpeciesMedia(speciesId)
      .filter(
        (item) =>
          item.mediaType === 'image' &&
          (item.sourceType === 'commons-bulk' || Boolean(item.commonsPageUrl))
      ).length;
  }

  private recomputeCounts(): void {
    let full = 0;
    let shortfall = 0;
    let errors = 0;
    let added = 0;
    for (const r of this.status.speciesResults) {
      added += r.addedCount || 0;
      if (r.status === 'full') full++;
      else if (r.status === 'shortfall') shortfall++;
      else if (r.status === 'error') errors++;
    }
    this.status.fullSpeciesCount = full;
    this.status.shortfallSpeciesCount = shortfall;
    this.status.errorSpeciesCount = errors;
    this.status.importedPhotosCount = added;
    this.status.processedSpecies = this.status.speciesResults.filter(
      (r) => r.status !== 'pending'
    ).length;
  }

  private async runJob(targets: ImportSpeciesTarget[]): Promise<void> {
    try {
      for (let i = 0; i < targets.length; i++) {
        if (this.pauseRequested) {
          this.status.status = 'paused';
          this.status.currentSpecies = null;
          this.status.currentImageIndex = 0;
          this.status.currentImageTitle = null;
          this.status.lastUpdatedAt = new Date().toISOString();
          this.persistStatus();
          return;
        }

        if (this.cancelRequested) {
          this.status.status = 'cancelled';
          this.status.currentSpecies = null;
          this.status.currentImageIndex = 0;
          this.status.currentImageTitle = null;
          this.status.finishedAt = new Date().toISOString();
          this.status.lastUpdatedAt = this.status.finishedAt;
          this.persistStatus();
          return;
        }

        const target = targets[i];
        this.status.currentSpecies = {
          id: target.id,
          nameAr: target.nameAr,
          scientificName: target.scientificName,
          group: target.group,
        };
        this.status.currentImageIndex = 0;
        this.status.currentImageTitle = null;
        this.status.lastUpdatedAt = new Date().toISOString();

        const outcome = await this.processOneSpecies(target);
        this.status.speciesResults[i] = outcome;
        this.recomputeCounts();
        this.status.lastUpdatedAt = new Date().toISOString();
        this.persistStatus();
      }

      this.status.status = 'completed';
      this.status.currentSpecies = null;
      this.status.currentImageIndex = 0;
      this.status.currentImageTitle = null;
      this.status.finishedAt = new Date().toISOString();
      this.status.lastUpdatedAt = this.status.finishedAt;
      this.persistStatus();
    } catch (err) {
      this.status.status = 'error';
      this.status.lastError =
        err instanceof Error ? err.message : 'حدث خطأ غير متوقع أثناء الاستيراد.';
      this.status.finishedAt = new Date().toISOString();
      this.status.lastUpdatedAt = this.status.finishedAt;
      this.persistStatus();
    }
  }

  private async runResumeJob(): Promise<void> {
    try {
      const targetsMap = new Map<string, ImportSpeciesTarget>(
        ALL_IMPORT_TARGETS.map((t) => [t.id, t])
      );

      for (let i = 0; i < this.status.speciesResults.length; i++) {
        const item = this.status.speciesResults[i];
        if (
          item.status !== 'pending' &&
          item.status !== 'error' &&
          item.status !== 'shortfall'
        ) {
          continue;
        }

        if (this.pauseRequested) {
          this.status.status = 'paused';
          this.status.currentSpecies = null;
          this.status.currentImageIndex = 0;
          this.status.currentImageTitle = null;
          this.status.lastUpdatedAt = new Date().toISOString();
          this.persistStatus();
          return;
        }

        if (this.cancelRequested) {
          this.status.status = 'cancelled';
          this.status.currentSpecies = null;
          this.status.currentImageIndex = 0;
          this.status.currentImageTitle = null;
          this.status.finishedAt = new Date().toISOString();
          this.status.lastUpdatedAt = this.status.finishedAt;
          this.persistStatus();
          return;
        }

        const target =
          targetsMap.get(item.speciesId) ||
          ({
            id: item.speciesId,
            group: item.speciesGroup,
            nameAr: item.nameAr,
            scientificName: item.scientificName,
          } as ImportSpeciesTarget);

        this.status.currentSpecies = {
          id: target.id,
          nameAr: target.nameAr,
          scientificName: target.scientificName,
          group: target.group,
        };
        this.status.currentImageIndex = 0;
        this.status.currentImageTitle = null;
        this.status.lastUpdatedAt = new Date().toISOString();

        const outcome = await this.processOneSpecies(target);
        this.status.speciesResults[i] = outcome;
        this.recomputeCounts();
        this.status.lastUpdatedAt = new Date().toISOString();
        this.persistStatus();
      }

      this.status.status = 'completed';
      this.status.currentSpecies = null;
      this.status.currentImageIndex = 0;
      this.status.currentImageTitle = null;
      this.status.finishedAt = new Date().toISOString();
      this.status.lastUpdatedAt = this.status.finishedAt;
      this.persistStatus();
    } catch (err) {
      this.status.status = 'error';
      this.status.lastError =
        err instanceof Error ? err.message : 'حدث خطأ غير متوقع أثناء الاستيراد.';
      this.status.finishedAt = new Date().toISOString();
      this.status.lastUpdatedAt = this.status.finishedAt;
      this.persistStatus();
    }
  }

  private async processOneSpecies(
    target: ImportSpeciesTarget
  ): Promise<BulkImportSpeciesOutcome> {
    const existingAll = this.deps.getExistingSpeciesMedia(target.id);
    const existingImportedCount = this.countImportedCommonsPhotos(target.id);

    if (existingImportedCount >= TARGET_PHOTOS_PER_SPECIES) {
      return {
        speciesId: target.id,
        speciesGroup: target.group,
        nameAr: target.nameAr,
        scientificName: target.scientificName,
        existingCount: existingImportedCount,
        addedCount: 0,
        totalCommonsCount: existingImportedCount,
        targetCount: TARGET_PHOTOS_PER_SPECIES,
        shortfall: 0,
        status: 'full',
        note: 'مكتمل مسبقاً (5 صور مستوردة)',
      };
    }

    const binomialRegex = buildBinomialRegex(target.scientificName);
    if (!binomialRegex) {
      return {
        speciesId: target.id,
        speciesGroup: target.group,
        nameAr: target.nameAr,
        scientificName: target.scientificName,
        existingCount: existingImportedCount,
        addedCount: 0,
        totalCommonsCount: existingImportedCount,
        targetCount: TARGET_PHOTOS_PER_SPECIES,
        shortfall: TARGET_PHOTOS_PER_SPECIES - existingImportedCount,
        status: 'error',
        errorMessage: 'الاسم العلمي الثنائي غير مكتمل.',
      };
    }

    // Build per-species dedup sets covering static catalog image + already-imported images
    const seenSha1 = new Set<string>();
    const seenFiles = new Set<string>();
    const seenStems = new Set<string>();
    const seenPageUrls = new Set<string>();
    const seenImageUrls = new Set<string>();

    if (target.existingCommonsFile) {
      seenFiles.add(normalizeCommonsFileTitle(target.existingCommonsFile));
      seenStems.add(buildDuplicateStemKey(target.existingCommonsFile));
    }
    if (target.existingCommonsPageUrl) {
      seenPageUrls.add(target.existingCommonsPageUrl.trim());
    }
    if (target.existingCommonsUrl) {
      seenImageUrls.add(target.existingCommonsUrl.trim().split('?')[0]);
    }
    for (const item of existingAll) {
      if (item.sha1) seenSha1.add(item.sha1.toLowerCase());
      if (item.commonsFile) {
        seenFiles.add(normalizeCommonsFileTitle(item.commonsFile));
        seenStems.add(buildDuplicateStemKey(item.commonsFile));
      }
      if (item.commonsPageUrl) seenPageUrls.add(item.commonsPageUrl.trim());
      if (item.originalImageUrl) {
        seenImageUrls.add(item.originalImageUrl.trim().split('?')[0]);
      }
      if (item.url) seenImageUrls.add(item.url.trim().split('?')[0]);
    }

    try {
      const candidatesByPageId = new Map<number, QualifiedCandidate>();

      // Step A: Exact Commons scientific Category lookup
      const catPages = await queryCommonsPages({
        generator: 'categorymembers',
        gcmtitle: `Category:${target.scientificName}`,
        gcmtype: 'file',
        gcmlimit: '45',
      });
      await sleep(API_DELAY_MS);

      for (const page of catPages) {
        if (!page.pageid) continue;
        const evalResult = evaluateCommonsPage(page, binomialRegex, true);
        if (evalResult) candidatesByPageId.set(page.pageid, evalResult);
      }

      // Step B: Fallback strict scientific-name bitmap search if fewer than needed
      const neededCount = TARGET_PHOTOS_PER_SPECIES - existingImportedCount;
      if (candidatesByPageId.size < neededCount + 2) {
        const searchPages = await queryCommonsPages({
          generator: 'search',
          gsrsearch: `"${target.scientificName}" filetype:bitmap`,
          gsrnamespace: '6',
          gsrlimit: '40',
        });
        await sleep(API_DELAY_MS);

        for (const page of searchPages) {
          if (!page.pageid || candidatesByPageId.has(page.pageid)) continue;
          const evalResult = evaluateCommonsPage(page, binomialRegex, false);
          if (evalResult) candidatesByPageId.set(page.pageid, evalResult);
        }
      }

      const ranked = rankCandidates(Array.from(candidatesByPageId.values()));
      const newlyAdded: SpeciesMediaItem[] = [];
      let downloadErrors = 0;

      for (const cand of ranked) {
        if (this.cancelRequested) break;
        if (newlyAdded.length >= neededCount) break;

        const baseUrl = cand.imageUrl.split('?')[0];
        if (
          (cand.sha1 && seenSha1.has(cand.sha1)) ||
          seenFiles.has(cand.normalizedFile) ||
          seenStems.has(cand.stemKey) ||
          seenPageUrls.has(cand.commonsPageUrl) ||
          seenImageUrls.has(baseUrl)
        ) {
          this.status.skippedDuplicatesCount += 1;
          continue;
        }

        this.status.currentImageIndex = existingImportedCount + newlyAdded.length + 1;
        this.status.currentImageTitle = cand.title.replace(/^File:/i, '');
        this.status.lastUpdatedAt = new Date().toISOString();

        try {
          const localUrl = await this.downloadAndStoreImage(cand);
          if (!localUrl) {
            downloadErrors += 1;
            continue;
          }

          if (cand.sha1) seenSha1.add(cand.sha1);
          seenFiles.add(cand.normalizedFile);
          seenStems.add(cand.stemKey);
          seenPageUrls.add(cand.commonsPageUrl);
          seenImageUrls.add(baseUrl);

          const cleanTitle = cand.title
            .replace(/^File:/i, '')
            .replace(/\.[a-z0-9]+$/i, '')
            .replace(/_/g, ' ')
            .slice(0, 140);

          const item: SpeciesMediaItem = {
            id: `spm-cm-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            speciesId: target.id,
            speciesGroup: target.group,
            mediaType: 'image',
            url: localUrl,
            originalImageUrl: cand.imageUrl,
            commonsPageUrl: cand.commonsPageUrl,
            commonsFile: cand.title,
            sha1: cand.sha1 || undefined,
            titleAr: cleanTitle,
            author: cand.author,
            license: cand.license,
            licenseUrl: cand.licenseUrl,
            width: cand.width,
            height: cand.height,
            sourceType: 'commons-bulk',
            createdAt: new Date().toISOString(),
          };
          newlyAdded.push(item);
          this.status.importedPhotosCount += 1;
          await sleep(DOWNLOAD_DELAY_MS);
        } catch {
          downloadErrors += 1;
        }
      }

      if (newlyAdded.length > 0) {
        this.deps.appendSpeciesMedia(newlyAdded);
      }

      const totalAfter = existingImportedCount + newlyAdded.length;
      const shortfall = Math.max(0, TARGET_PHOTOS_PER_SPECIES - totalAfter);

      return {
        speciesId: target.id,
        speciesGroup: target.group,
        nameAr: target.nameAr,
        scientificName: target.scientificName,
        existingCount: existingImportedCount,
        addedCount: newlyAdded.length,
        totalCommonsCount: totalAfter,
        targetCount: TARGET_PHOTOS_PER_SPECIES,
        shortfall,
        status: shortfall === 0 ? 'full' : 'shortfall',
        note:
          shortfall === 0
            ? 'تم استيفاء 5 صور مطابقة'
            : totalAfter === 0
              ? `لم تتوفر صور في Commons تطابق ${target.scientificName} (≥1600×1000 وبرخصة مسموحة)`
              : `توفّر ${totalAfter} من أصل 5 صور مطابقة${downloadErrors > 0 ? ` (تعذر تنزيل ${downloadErrors})` : ''}`,
      };
    } catch (err) {
      return {
        speciesId: target.id,
        speciesGroup: target.group,
        nameAr: target.nameAr,
        scientificName: target.scientificName,
        existingCount: existingImportedCount,
        addedCount: 0,
        totalCommonsCount: existingImportedCount,
        targetCount: TARGET_PHOTOS_PER_SPECIES,
        shortfall: Math.max(
          0,
          TARGET_PHOTOS_PER_SPECIES - existingImportedCount
        ),
        status: 'error',
        errorMessage:
          err instanceof Error ? err.message : 'خطأ في الاتصال بـ Commons API',
      };
    }
  }

  private async downloadAndStoreImage(
    cand: QualifiedCandidate
  ): Promise<string | null> {
    if (!isAllowedUploadHostname(cand.imageUrl)) return null;

    const res = await fetchWithRetry(cand.imageUrl, {
      timeoutMs: 25000,
      maxRetries: 2,
      expectHost: 'upload.wikimedia.org',
    });
    if (!res.ok) return null;

    const respMime = (res.headers.get('content-type') || '')
      .split(';')[0]
      .trim()
      .toLowerCase();
    const ext = ALLOWED_IMAGE_MIME_TO_EXT[respMime] || cand.ext;
    if (!respMime.startsWith('image/') || !ALLOWED_IMAGE_MIME_TO_EXT[respMime]) {
      return null;
    }

    const arrayBuf = await res.arrayBuffer();
    const buffer = Buffer.from(arrayBuf);
    if (buffer.length < 100 || buffer.length > MAX_DOWNLOAD_BYTES) {
      return null;
    }
    if (!this.deps.matchesImageSignature(buffer, ext)) {
      return null;
    }

    const safeFileName = `media_img_${Date.now()}_${Math.random().toString(36).slice(2, 8)}${ext}`;
    const targetPath = path.resolve(this.deps.uploadsDir, safeFileName);
    if (!targetPath.startsWith(this.deps.uploadsDir + path.sep)) {
      return null;
    }

    fs.mkdirSync(this.deps.uploadsDir, { recursive: true });
    fs.writeFileSync(targetPath, buffer);
    return `/uploads/${safeFileName}`;
  }
}
