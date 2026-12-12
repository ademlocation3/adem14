import crypto from 'crypto';
import { GoogleGenAI, Type } from '@google/genai';
import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { CommonsBulkImporter } from './server/commonsBulkImporter';
import { YouTubeGoldfinchImporter } from './server/youtubeGoldfinchImporter';
import { SEED_LEXICON } from './server/lexiconSeed';
import { SEED_RECORDINGS, SEED_REGISTRY } from './server/seedData';
import { ALGERIAN_NON_PASSERINES } from './src/utils/algerianNonPasserines';
import {
  ALGERIAN_SONGBIRDS,
  ALGERIAN_SONGBIRDS_BY_KEY,
} from './src/utils/algerianSongbirds';
import { ALGERIAN_WILAYA_CODES } from './src/utils/constants';
import type {
  AcousticStats,
  AIIdentificationResult,
  AlgerianRegistryEntry,
  LexiconEntry,
  QualityGrade,
  Recording,
  SpeciesKey,
  SpeciesMediaItem,
  SpeciesMediaType,
  TelegramInvestigationItem,
} from './src/types';

interface ArchiveStore {
  recordings: Recording[];
  registry: AlgerianRegistryEntry[];
  lexicon: LexiconEntry[];
  speciesMedia: SpeciesMediaItem[];
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
const STORE_PATH = path.join(DATA_DIR, 'archive.json');

function ensureStore(): ArchiveStore {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  if (!fs.existsSync(STORE_PATH)) {
    const initial: ArchiveStore = {
      recordings: SEED_RECORDINGS,
      registry: SEED_REGISTRY,
      lexicon: SEED_LEXICON,
      speciesMedia: [],
    };
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<ArchiveStore>;
    const hydrated: ArchiveStore = {
      recordings:
        Array.isArray(parsed.recordings) && parsed.recordings.length > 0
          ? parsed.recordings
          : SEED_RECORDINGS,
      registry:
        Array.isArray(parsed.registry) && parsed.registry.length > 0
          ? parsed.registry
          : SEED_REGISTRY,
      lexicon:
        Array.isArray(parsed.lexicon) && parsed.lexicon.length > 0
          ? parsed.lexicon
          : SEED_LEXICON,
      speciesMedia: Array.isArray(parsed.speciesMedia) ? parsed.speciesMedia : [],
    };
    if (
      !Array.isArray(parsed.recordings) ||
      parsed.recordings.length === 0 ||
      !Array.isArray(parsed.registry) ||
      parsed.registry.length === 0 ||
      !Array.isArray(parsed.lexicon) ||
      parsed.lexicon.length === 0
    ) {
      fs.writeFileSync(STORE_PATH, JSON.stringify(hydrated, null, 2), 'utf-8');
    }
    return hydrated;
  } catch {
    const fallback: ArchiveStore = {
      recordings: SEED_RECORDINGS,
      registry: SEED_REGISTRY,
      lexicon: SEED_LEXICON,
      speciesMedia: [],
    };
    fs.writeFileSync(STORE_PATH, JSON.stringify(fallback, null, 2), 'utf-8');
    return fallback;
  }
}

function saveStore(store: ArchiveStore): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmpPath = `${STORE_PATH}.${process.pid}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(store, null, 2), 'utf-8');
  fs.renameSync(tmpPath, STORE_PATH);
}

function getSpeciesMeta(speciesKey: string) {
  return (
    ALGERIAN_SONGBIRDS_BY_KEY[speciesKey] ||
    ALGERIAN_SONGBIRDS_BY_KEY.goldfinch
  );
}

const WILAYA_CODE_MAP: Record<string, string> = Object.fromEntries(
  ALGERIAN_WILAYA_CODES.map((w) => [w.name, `DZ${w.code}`])
);

function sanitizeAudioMimeType(mime?: string): string {
  if (!mime) return 'audio/wav';
  const clean = mime.split(';')[0].trim().toLowerCase();
  if (clean === 'audio/x-wav' || clean === 'audio/wave') return 'audio/wav';
  if (clean === 'audio/mpeg') return 'audio/mp3';
  return clean;
}

function extensionFromMime(mime: string): string {
  if (mime.includes('wav')) return '.wav';
  if (mime.includes('mp3') || mime.includes('mpeg')) return '.mp3';
  if (mime.includes('ogg')) return '.ogg';
  if (mime.includes('webm')) return '.webm';
  if (mime.includes('mp4') || mime.includes('m4a')) return '.m4a';
  return '.wav';
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const VALID_SPECIES_GROUP_BY_ID: Record<string, 'passerines' | 'non-passerines'> = {
  ...Object.fromEntries(
    ALGERIAN_SONGBIRDS.map((b) => [b.id, 'passerines' as const])
  ),
  ...Object.fromEntries(
    ALGERIAN_NON_PASSERINES.map((b) => [b.record_id, 'non-passerines' as const])
  ),
};

const MEDIA_MIME_TO_META: Record<
  string,
  { ext: string; mediaType: SpeciesMediaType }
> = {
  'image/jpeg': { ext: '.jpg', mediaType: 'image' },
  'image/jpg': { ext: '.jpg', mediaType: 'image' },
  'image/png': { ext: '.png', mediaType: 'image' },
  'image/webp': { ext: '.webp', mediaType: 'image' },
  'image/gif': { ext: '.gif', mediaType: 'image' },
  'video/mp4': { ext: '.mp4', mediaType: 'video' },
  'video/x-m4v': { ext: '.mp4', mediaType: 'video' },
  'video/3gpp': { ext: '.mp4', mediaType: 'video' },
  'video/webm': { ext: '.webm', mediaType: 'video' },
  'video/ogg': { ext: '.ogv', mediaType: 'video' },
  'video/quicktime': { ext: '.mov', mediaType: 'video' },
};

const ISO_BMFF_BOXES = new Set([
  'ftyp',
  'moov',
  'mdat',
  'free',
  'wide',
  'skip',
  'pnot',
]);

function matchesMediaSignature(buffer: Buffer, ext: string): boolean {
  if (buffer.length < 12) return false;
  if (ext === '.jpg') {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (ext === '.png') {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (ext === '.gif') {
    return buffer.subarray(0, 4).toString('ascii') === 'GIF8';
  }
  if (ext === '.webp') {
    return (
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }
  if (ext === '.mp4' || ext === '.mov') {
    const atom = buffer.subarray(4, 8).toString('ascii');
    if (ISO_BMFF_BOXES.has(atom)) return true;
    return buffer.subarray(0, 64).includes('ftyp');
  }
  if (ext === '.webm') {
    return (
      buffer[0] === 0x1a &&
      buffer[1] === 0x45 &&
      buffer[2] === 0xdf &&
      buffer[3] === 0xa3
    );
  }
  if (ext === '.ogv') {
    return buffer.subarray(0, 4).toString('ascii') === 'OggS';
  }
  return false;
}

function detectMediaMetaFromBuffer(
  buffer: Buffer
): { ext: string; mediaType: SpeciesMediaType } | null {
  const candidates: Array<{ ext: string; mediaType: SpeciesMediaType }> = [
    { ext: '.jpg', mediaType: 'image' },
    { ext: '.png', mediaType: 'image' },
    { ext: '.webp', mediaType: 'image' },
    { ext: '.gif', mediaType: 'image' },
    { ext: '.mp4', mediaType: 'video' },
    { ext: '.webm', mediaType: 'video' },
    { ext: '.ogv', mediaType: 'video' },
  ];
  for (const cand of candidates) {
    if (matchesMediaSignature(buffer, cand.ext)) {
      return cand;
    }
  }
  return null;
}

function parseSafeVideoEmbed(rawUrl: string): string | undefined {
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.toLowerCase();
    if (host === 'youtu.be') {
      const id = parsed.pathname.replace(/^\/+/, '').split('/')[0];
      if (/^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
        return `https://www.youtube-nocookie.com/embed/${id}`;
      }
    }
    if (
      host === 'youtube.com' ||
      host === 'www.youtube.com' ||
      host === 'm.youtube.com'
    ) {
      let id = parsed.searchParams.get('v') || '';
      if (!id && parsed.pathname.startsWith('/shorts/')) {
        id = parsed.pathname.slice('/shorts/'.length).split('/')[0];
      }
      if (!id && parsed.pathname.startsWith('/live/')) {
        id = parsed.pathname.slice('/live/'.length).split('/')[0];
      }
      if (!id && parsed.pathname.startsWith('/embed/')) {
        id = parsed.pathname.slice('/embed/'.length).split('/')[0];
      }
      if (/^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
        return `https://www.youtube-nocookie.com/embed/${id}`;
      }
    }
    if (host === 'vimeo.com' || host === 'www.vimeo.com') {
      const segments = parsed.pathname.replace(/^\/+/, '').split('/').filter(Boolean);
      const id = segments[segments.length - 1] || '';
      if (/^\d{5,15}$/.test(id)) {
        return `https://player.vimeo.com/video/${id}`;
      }
    }
  } catch {
    return undefined;
  }
  return undefined;
}

const SAFE_LOCAL_MEDIA_RE =
  /^\/uploads\/media_(?:img|vid)_\d+_[a-z0-9]+\.(?:jpg|png|webp|gif|mp4|webm|ogv|mov)$/;

async function startServer() {
  const app = express();
  const PORT = 3000;

  ensureStore();

  const commonsBulkImporter = new CommonsBulkImporter({
    uploadsDir: UPLOADS_DIR,
    getExistingSpeciesMedia: (speciesId) => {
      const store = ensureStore();
      return store.speciesMedia.filter((m) => m.speciesId === speciesId);
    },
    appendSpeciesMedia: (items) => {
      if (items.length === 0) return;
      const store = ensureStore();
      // Reverse prepend order so items remain chronological in array while newest appear nicely
      for (const item of items) {
        store.speciesMedia.push(item);
      }
      saveStore(store);
    },
    matchesImageSignature: matchesMediaSignature,
  });

  const youtubeGoldfinchImporter = new YouTubeGoldfinchImporter({
    getStoreSnapshot: () => {
      const store = ensureStore();
      return {
        speciesMedia: store.speciesMedia,
        recordings: store.recordings,
        registry: store.registry,
      };
    },
    commitImportedBatch: (batch) => {
      const store = ensureStore();
      for (let i = batch.speciesMedia.length - 1; i >= 0; i--) {
        store.speciesMedia.unshift(batch.speciesMedia[i]);
      }
      for (let i = batch.recordings.length - 1; i >= 0; i--) {
        store.recordings.unshift(batch.recordings[i]);
      }
      for (let i = batch.registry.length - 1; i >= 0; i--) {
        store.registry.unshift(batch.registry[i]);
      }
      saveStore(store);
    },
  });

  app.use(express.json({ limit: '25mb' }));
  app.use(
    '/uploads',
    express.static(UPLOADS_DIR, {
      setHeaders: (res) => {
        res.setHeader('X-Content-Type-Options', 'nosniff');
      },
    })
  );

  app.get('/api/archive', (_req, res) => {
    const store = ensureStore();
    res.json({
      recordings: store.recordings,
      registry: store.registry,
      lexicon: store.lexicon,
      speciesMedia: store.speciesMedia,
    });
  });

  app.post(
    '/api/uploads/media',
    express.raw({
      type: [...Object.keys(MEDIA_MIME_TO_META), 'application/octet-stream'],
      limit: '45mb',
    }),
    (req: express.Request, res: express.Response) => {
      ensureStore();
      const rawMime = (req.headers['content-type'] || '')
        .split(';')[0]
        .trim()
        .toLowerCase();

      if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
        res.status(400).json({ error: 'ملف الوسائط فارغ أو تالف أو صيغته غير مدعومة.' });
        return;
      }

      let meta = MEDIA_MIME_TO_META[rawMime];
      if (!meta || !matchesMediaSignature(req.body, meta.ext)) {
        const detected = detectMediaMetaFromBuffer(req.body);
        if (detected) {
          meta = detected;
        }
      }

      if (!meta) {
        res.status(400).json({
          error:
            'صيغة الملف غير مدعومة. الصيغ المسموحة للصور: JPG/PNG/WebP/GIF، وللفيديو: MP4/WebM/OGG/MOV.',
        });
        return;
      }

      const maxBytes = meta.mediaType === 'image' ? 15 * 1024 * 1024 : 45 * 1024 * 1024;
      if (req.body.length > maxBytes) {
        res.status(413).json({
          error:
            meta.mediaType === 'image'
              ? 'حجم الصورة يتجاوز الحد المسموح (15 ميغابايت).'
              : 'حجم الفيديو يتجاوز الحد المسموح (45 ميغابايت).',
        });
        return;
      }

      if (!matchesMediaSignature(req.body, meta.ext)) {
        res.status(400).json({
          error: 'تعذر التحقق من بنية ملف الصورة أو الفيديو، يرجى اختيار ملف سليم.',
        });
        return;
      }

      const prefix = meta.mediaType === 'image' ? 'media_img' : 'media_vid';
      const safeFileName = `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}${meta.ext}`;
      const targetPath = path.resolve(UPLOADS_DIR, safeFileName);
      if (!targetPath.startsWith(UPLOADS_DIR + path.sep)) {
        res.status(400).json({ error: 'مسار الحفظ غير صالح.' });
        return;
      }

      fs.writeFileSync(targetPath, req.body);
      res.status(201).json({
        url: `/uploads/${safeFileName}`,
        mediaType: meta.mediaType,
        mimeType: rawMime || (meta.mediaType === 'image' ? 'image/jpeg' : 'video/mp4'),
      });
    },
    (
      err: { type?: string; status?: number; message?: string },
      _req: express.Request,
      res: express.Response,
      _next: express.NextFunction
    ) => {
      if (err?.type === 'entity.too.large' || err?.status === 413) {
        res.status(413).json({
          error: 'حجم الملف يتجاوز الحد الأقصى المسموح على الخادم (45 ميغابايت).',
        });
        return;
      }
      res.status(400).json({
        error: err?.message || 'تعذر قراءة ملف الوسائط المرسل.',
      });
    }
  );

  app.post('/api/species-media', (req, res) => {
    const store = ensureStore();
    const body = req.body as Partial<SpeciesMediaItem>;

    const speciesId = typeof body.speciesId === 'string' ? body.speciesId.trim() : '';
    const speciesGroup = VALID_SPECIES_GROUP_BY_ID[speciesId];
    if (!speciesGroup) {
      res.status(400).json({ error: 'معرّف نوع الطائر غير صالح أو غير موجود في القائمة.' });
      return;
    }

    const mediaType = body.mediaType;
    if (mediaType !== 'image' && mediaType !== 'video') {
      res.status(400).json({ error: 'نوع الوسائط يجب أن يكون صورة أو فيديو.' });
      return;
    }

    const rawUrl = typeof body.url === 'string' ? body.url.trim() : '';
    if (!rawUrl || rawUrl.length > 2000) {
      res.status(400).json({ error: 'يرجى رفع ملف أو إدخال رابط مباشر صالح للوسائط.' });
      return;
    }

    let safeUrl = '';
    let embedUrl: string | undefined;
    if (SAFE_LOCAL_MEDIA_RE.test(rawUrl)) {
      safeUrl = rawUrl;
    } else {
      try {
        const parsed = new URL(rawUrl);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
          res.status(400).json({ error: 'يُسمح فقط بروابط http أو https.' });
          return;
        }
        safeUrl = parsed.toString();
        if (mediaType === 'video') {
          embedUrl = parseSafeVideoEmbed(safeUrl);
        }
      } catch {
        res.status(400).json({ error: 'الرابط المدخل غير صالح.' });
        return;
      }
    }

    const author = typeof body.author === 'string' ? body.author.trim() : '';
    if (author.length < 2 || author.length > 100) {
      res.status(400).json({ error: 'يرجى إدخال اسم صاحب الصورة أو الفيديو (من 2 إلى 100 حرف).' });
      return;
    }

    const titleAr =
      typeof body.titleAr === 'string' ? body.titleAr.trim().slice(0, 160) : '';
    const license =
      (typeof body.license === 'string' ? body.license.trim().slice(0, 80) : '') ||
      'مساهمة شخصية للأرشيف';
    const wilayaOrLocation =
      typeof body.wilayaOrLocation === 'string'
        ? body.wilayaOrLocation.trim().slice(0, 80)
        : '';

    const item: SpeciesMediaItem = {
      id: `spm-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      speciesId,
      speciesGroup,
      mediaType,
      url: safeUrl,
      ...(embedUrl ? { embedUrl } : {}),
      titleAr,
      author,
      license,
      ...(wilayaOrLocation ? { wilayaOrLocation } : {}),
      createdAt: new Date().toISOString(),
    };

    store.speciesMedia.unshift(item);
    saveStore(store);
    res.status(201).json({ media: item });
  });

  app.get('/api/species-media/bulk-import/status', (_req, res) => {
    res.json({ job: commonsBulkImporter.getStatus() });
  });

  app.post('/api/species-media/bulk-import/start', (req, res) => {
    const rawMode = (req.body as { mode?: unknown })?.mode;
    const mode =
      rawMode === 'retry-errors' ||
      rawMode === 'fill-shortfall' ||
      rawMode === 'resume'
        ? rawMode
        : 'all';
    const result = commonsBulkImporter.start(mode);
    res.status(result.started ? 202 : 409).json({
      started: result.started,
      job: result.snapshot,
    });
  });

  app.post('/api/species-media/bulk-import/pause', (_req, res) => {
    const snapshot = commonsBulkImporter.pause();
    res.json({ job: snapshot });
  });

  app.post('/api/species-media/bulk-import/cancel', (_req, res) => {
    const snapshot = commonsBulkImporter.cancel();
    res.json({ job: snapshot });
  });

  const TELEGRAM_STORE_PATH = path.join(
    DATA_DIR,
    'telegram-investigation-store.json'
  );

  interface TelegramStoreData {
    items: TelegramInvestigationItem[];
  }

  function ensureTelegramStore(): TelegramStoreData {
    try {
      if (fs.existsSync(TELEGRAM_STORE_PATH)) {
        const raw = fs.readFileSync(TELEGRAM_STORE_PATH, 'utf-8');
        const parsed = JSON.parse(raw) as Partial<TelegramStoreData>;
        if (parsed && Array.isArray(parsed.items)) {
          return { items: parsed.items };
        }
      }
    } catch {
      // fallback
    }
    const fallback: TelegramStoreData = { items: [] };
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(
      TELEGRAM_STORE_PATH,
      JSON.stringify(fallback, null, 2),
      'utf-8'
    );
    return fallback;
  }

  function saveTelegramStore(data: TelegramStoreData): void {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const tmpPath = `${TELEGRAM_STORE_PATH}.${process.pid}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf-8');
    fs.renameSync(tmpPath, TELEGRAM_STORE_PATH);
  }

  app.get('/api/telegram-investigation', (_req, res) => {
    const store = ensureTelegramStore();
    res.json(store);
  });

  app.post(
    '/api/telegram-investigation/upload',
    express.raw({
      type: ['audio/*', 'application/octet-stream', 'video/mp4'],
      limit: '50mb',
    }),
    (req: express.Request, res: express.Response) => {
      const store = ensureTelegramStore();
      const rawFilenameHeader = req.headers['x-original-filename'];
      let originalFileName = 'telegram_audio.mp3';
      if (typeof rawFilenameHeader === 'string' && rawFilenameHeader.trim()) {
        try {
          originalFileName = decodeURIComponent(rawFilenameHeader).trim();
        } catch {
          originalFileName = rawFilenameHeader.trim();
        }
      }

      if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
        res.status(400).json({ error: 'ملف الصوت فارغ أو تالف.' });
        return;
      }

      const fileSize = req.body.length;
      const sha1 = crypto.createHash('sha1').update(req.body).digest('hex');

      const existing = store.items.find(
        (it) =>
          it.sha1 === sha1 ||
          (it.originalFileName === originalFileName && it.fileSize === fileSize)
      );
      if (existing) {
        res.status(200).json({ item: existing, duplicated: true });
        return;
      }

      const rawMime = (req.headers['content-type'] || '')
        .split(';')[0]
        .trim()
        .toLowerCase();
      const mimeType =
        rawMime && rawMime !== 'application/octet-stream'
          ? rawMime
          : 'audio/mpeg';
      const ext = extensionFromMime(mimeType) || '.mp3';

      const safeStoredName = `telegram_inv_${Date.now()}_${Math.random()
        .toString(36)
        .slice(2, 8)}${ext}`;
      const targetPath = path.resolve(UPLOADS_DIR, safeStoredName);
      if (!targetPath.startsWith(UPLOADS_DIR + path.sep)) {
        res.status(400).json({ error: 'مسار الحفظ غير صالح.' });
        return;
      }

      fs.writeFileSync(targetPath, req.body);
      const url = `/uploads/${safeStoredName}`;

      const newItem: TelegramInvestigationItem = {
        id: `tel-inv-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        originalFileName,
        storedFileName: safeStoredName,
        url,
        mimeType,
        fileSize,
        sha1,
        source: 'Telegram Saved Messages',
        importedAt: new Date().toISOString(),
        status: 'قيد التحقيق',
      };

      store.items.unshift(newItem);
      saveTelegramStore(store);

      res.status(201).json({ item: newItem, duplicated: false });
    }
  );

  app.get('/api/youtube-goldfinch/status', (_req, res) => {
    res.json({ job: youtubeGoldfinchImporter.getStatus() });
  });

  app.post('/api/youtube-goldfinch/import', async (req, res) => {
    const body = (req.body || {}) as {
      channelUrlOrHandle?: string;
      channelInputs?: string[];
      customQuery?: string;
      maxVideos?: number;
      includeGeneralGoldfinchVideos?: boolean;
      addToArchiveAndRegistry?: boolean;
      addToRegistry?: boolean;
    };
    const resolvedChannel =
      (typeof body.channelUrlOrHandle === 'string' && body.channelUrlOrHandle.trim()) ||
      (Array.isArray(body.channelInputs)
        ? body.channelInputs.find((s) => typeof s === 'string' && s.trim())?.trim()
        : undefined) ||
      undefined;
    const resolvedAddToArchiveAndRegistry =
      typeof body.addToArchiveAndRegistry === 'boolean'
        ? body.addToArchiveAndRegistry
        : typeof body.addToRegistry === 'boolean'
          ? body.addToRegistry
          : undefined;
    const job = await youtubeGoldfinchImporter.runImport({
      channelUrlOrHandle: resolvedChannel,
      customQuery:
        typeof body.customQuery === 'string' ? body.customQuery : undefined,
      maxVideos: typeof body.maxVideos === 'number' ? body.maxVideos : undefined,
      includeGeneralGoldfinchVideos:
        typeof body.includeGeneralGoldfinchVideos === 'boolean'
          ? body.includeGeneralGoldfinchVideos
          : undefined,
      addToArchiveAndRegistry: resolvedAddToArchiveAndRegistry,
    });
    const store = ensureStore();
    res.status(job.status === 'error' ? 400 : 200).json({
      job,
      recordings: store.recordings,
      registry: store.registry,
      speciesMedia: store.speciesMedia,
    });
  });

  app.post('/api/recordings', (req, res) => {
    const store = ensureStore();
    const body = req.body as Partial<Recording> & {
      audioBase64?: string;
      audioMimeType?: string;
    };

    const speciesKey = (body.speciesKey || 'goldfinch') as SpeciesKey;
    const speciesInfo = getSpeciesMeta(speciesKey);
    const wilayaOrCountry = (body.wilayaOrCountry || '').trim();
    const country = (body.country || 'الجزائر').trim();
    const titleAr = (body.titleAr || '').trim();
    const recordistName = (body.recordistName || '').trim();
    const source = (body.source || 'مساهمة عضو في الأرشيف').trim();

    if (!titleAr || !wilayaOrCountry || !recordistName) {
      res.status(400).json({
        error: 'يرجى إدخال عنوان التسجيل والولاية أو البلد واسم صاحب التسجيل.',
      });
      return;
    }

    let savedAudioUrl: string | null = null;
    if (body.audioBase64 && typeof body.audioBase64 === 'string') {
      const cleanMime = sanitizeAudioMimeType(body.audioMimeType);
      const ext = extensionFromMime(cleanMime);
      const safeId = `rec_${Date.now()}_${Math.random().toString(36).slice(2, 8)}${ext}`;
      const base64Payload = body.audioBase64.includes(',')
        ? body.audioBase64.split(',')[1]
        : body.audioBase64;
      const buffer = Buffer.from(base64Payload, 'base64');
      if (buffer.length > 0 && buffer.length <= 20 * 1024 * 1024) {
        fs.writeFileSync(path.join(UPLOADS_DIR, safeId), buffer);
        savedAudioUrl = `/uploads/${safeId}`;
      }
    }

    const regionCode =
      WILAYA_CODE_MAP[wilayaOrCountry] ||
      (country === 'الجزائر' ? 'DZ00' : 'MED');
    const nextNum = String(store.recordings.length + 1).padStart(3, '0');
    const catalogCode = `SM-${regionCode}-${speciesInfo.code}-${nextNum}`;

    const license = (body.license || 'CC BY-NC-SA 4.0').trim();
    const downloadAllowed = license !== 'محفوظ الحقوق — استماع فقط';

    const newRecording: Recording = {
      id: `rec-${Date.now()}`,
      catalogCode,
      section: body.section || 'goldfinch',
      speciesKey,
      speciesAr: speciesInfo.ar,
      speciesLatin: speciesInfo.latin,
      titleAr,
      vocalizationType: body.vocalizationType || 'تغريد كامل',
      originType: body.originType || 'طبيعي / بري',
      wilayaOrCountry,
      country,
      coordinates: (body.coordinates || '36.75° N, 3.05° E').trim(),
      altitudeM: Number(body.altitudeM) || 350,
      recordedAt: body.recordedAt || new Date().toISOString().slice(0, 10),
      durationSec: Math.max(3, Math.round(Number(body.durationSec) || 24)),
      peakFreqKhz: Number(Number(body.peakFreqKhz || 5.5).toFixed(1)),
      freqRangeKhz: (body.freqRangeKhz || '2.2 - 8.2').trim(),
      qualityGrade: (body.qualityGrade || 'B') as QualityGrade,
      recordistName,
      source,
      license,
      downloadAllowed,
      ringNumber: body.ringNumber?.trim() || undefined,
      acousticNotes:
        (body.acousticNotes || '').trim() ||
        'تسجيل مرسل من عضو الأرشيف وبانتظار المراجعة الصوتية وتأكيد التصنيف.',
      synthPattern: body.synthPattern || speciesInfo.synthPattern || 'goldfinch_wild_atlas',
      audioUrl: savedAudioUrl,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    store.recordings.unshift(newRecording);
    saveStore(store);

    res.status(201).json({ recording: newRecording });
  });

  app.patch('/api/recordings/:id/review', (req, res) => {
    const store = ensureStore();
    const { id } = req.params;
    const { status, qualityGrade, reviewNotes } = req.body as {
      status?: 'approved' | 'rejected';
      qualityGrade?: QualityGrade;
      reviewNotes?: string;
    };

    const idx = store.recordings.findIndex((r) => r.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'التسجيل غير موجود في قاعدة البيانات.' });
      return;
    }

    if (status !== 'approved' && status !== 'rejected') {
      res.status(400).json({ error: 'حالة المراجعة غير صالحة.' });
      return;
    }

    store.recordings[idx] = {
      ...store.recordings[idx],
      status,
      qualityGrade: qualityGrade || store.recordings[idx].qualityGrade,
      reviewNotes: reviewNotes?.trim() || store.recordings[idx].reviewNotes,
    };

    saveStore(store);
    res.json({ recording: store.recordings[idx] });
  });

  app.post('/api/registry', (req, res) => {
    const store = ensureStore();
    const body = req.body as Partial<AlgerianRegistryEntry> & {
      initialNote?: string;
    };

    const speciesKey = (body.speciesKey || 'goldfinch') as SpeciesKey;
    const speciesInfo = getSpeciesMeta(speciesKey);

    if (!body.birdNameOrLineage?.trim() || !body.wilaya?.trim() || !body.recordistName?.trim()) {
      res.status(400).json({
        error: 'يرجى تعبئة اسم السلالة أو الطائر، الولاية، واسم المسجّل.',
      });
      return;
    }

    const nextNumber = String(store.registry.length + 14).padStart(3, '0');
    const entry: AlgerianRegistryEntry = {
      id: `reg-${Date.now()}`,
      registryId: `REG-DZ-2026-${nextNumber}`,
      birdNameOrLineage: body.birdNameOrLineage.trim(),
      speciesKey,
      speciesAr: speciesInfo.ar,
      speciesLatin: speciesInfo.latin,
      originCategory: body.originCategory || 'مولود في الأسر (محجل)',
      ringNumber: body.ringNumber?.trim() || 'غير محجل — رصد ميداني',
      wilaya: body.wilaya.trim(),
      locality: (body.locality || body.wilaya).trim(),
      breederName: (body.breederName || 'غير منطبق').trim(),
      recordistName: body.recordistName.trim(),
      association: (body.association || 'توثيق فردي معتمد').trim(),
      linkedCatalogCodes: Array.isArray(body.linkedCatalogCodes)
        ? body.linkedCatalogCodes
        : [],
      observations: body.initialNote?.trim()
        ? [
            {
              id: `obs-${Date.now()}`,
              date: new Date().toISOString().slice(0, 10),
              author: body.recordistName.trim(),
              note: body.initialNote.trim(),
            },
          ]
        : [],
      createdAt: new Date().toISOString(),
    };

    store.registry.unshift(entry);
    saveStore(store);
    res.status(201).json({ entry });
  });

  app.post('/api/registry/:id/observations', (req, res) => {
    const store = ensureStore();
    const { id } = req.params;
    const { author, note } = req.body as { author?: string; note?: string };

    if (!author?.trim() || !note?.trim()) {
      res.status(400).json({ error: 'يرجى إدخال اسم الموثّق ونص الملاحظة.' });
      return;
    }

    const idx = store.registry.findIndex((r) => r.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'سجل الطائر غير موجود.' });
      return;
    }

    store.registry[idx].observations.unshift({
      id: `obs-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      author: author.trim(),
      note: note.trim(),
    });

    saveStore(store);
    res.json({ entry: store.registry[idx] });
  });

  app.post('/api/lexicon', (req, res) => {
    const store = ensureStore();
    const body = req.body as Partial<LexiconEntry>;

    if (
      !body.nameAr?.trim() ||
      !body.phoneticNotation?.trim() ||
      !body.functionRole?.trim() ||
      !body.contributorName?.trim()
    ) {
      res.status(400).json({
        error: 'يرجى إدخال اسم النوطة، النطق الصوتي، التوظيف، واسم المساهم.',
      });
      return;
    }

    const nextNum = String(store.lexicon.length + 1).padStart(3, '0');
    const noteStructure = body.noteStructure || 'فردية';
    const isPaired =
      typeof body.isPaired === 'boolean'
        ? body.isPaired
        : noteStructure === 'مزدوجة';

    const newEntry: LexiconEntry = {
      id: `lex-${Date.now()}`,
      lexiconCode: `LEX-CHR-${nextNum}`,
      nameAr: body.nameAr.trim(),
      phoneticNotation: body.phoneticNotation.trim(),
      throatRegister: body.throatRegister || 'الحلق الصافي (المتوسط)',
      deliveryTechnique: body.deliveryTechnique || 'نقر متقطع',
      functionRole: body.functionRole.trim(),
      songPosition: body.songPosition || 'قلب التغريد',
      rhythmFamily: body.rhythmFamily || 'الوزن المتوسط المتوازن',
      noteStructure,
      isPaired,
      freqBandKhz: (body.freqBandKhz || '3.5 - 6.8').trim(),
      peakFreqKhz: Number(Number(body.peakFreqKhz || 5.4).toFixed(1)),
      durationSec: Math.max(2, Math.min(12, Math.round(Number(body.durationSec) || 4))),
      tempoBpmOrHz: (body.tempoBpmOrHz || '6.0 نبضة/ث').trim(),
      regionalUsage: (body.regionalUsage || 'الجزائر').trim(),
      distinctionNotes:
        (body.distinctionNotes || '').trim() ||
        'نوطة مضافة من مساهمات المعجم وتحتاج لمقارنة طيفية ميدانية.',
      synthPreset: body.synthPreset || 'note_bliba_liquid',
      contributorName: body.contributorName.trim(),
      createdAt: new Date().toISOString(),
    };

    store.lexicon.unshift(newEntry);
    saveStore(store);
    res.status(201).json({ entry: newEntry });
  });

  app.post('/api/identify', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'مفتاح Gemini API غير مهيأ على الخادم. يرجى إضافته في إعدادات الأسرار لتشغيل التعرف الصوتي بالذكاء الاصطناعي.',
      });
      return;
    }

    const { audioBase64, mimeType, fileName, acousticStats } = req.body as {
      audioBase64?: string;
      mimeType?: string;
      fileName?: string;
      acousticStats?: AcousticStats;
    };

    const store = ensureStore();
    const approvedCodes = store.recordings
      .filter((r) => r.status === 'approved')
      .map((r) => `${r.catalogCode} (${r.speciesAr} - ${r.titleAr})`)
      .join('\n');

    const promptText = `أنت عالم صوتيات طيور (Bioacoustics Ornithologist) متخصص في الحسون الأوراسي (Carduelis carduelis، وخاصة السلالة المغاربية C. c. parva المعروفة بالمقنين) والطيور الشبيهة والمرافقة له في البيئة المتوسطية وشمال أفريقيا (الخضري Chloris chloris، التفاحي Linaria cannabina، النعار Serinus serinus، الكناري البري Serinus canaria).

قم بتحليل هذا التسجيل الصوتي المجهول وبيانات الطيف المستخلصة منه:
- اسم الملف: ${fileName || 'عينة صوتية مجهولة'}
- المدة: ${acousticStats?.durationSec ?? 12} ثانية
- التردد الذروي (Peak Frequency): ${acousticStats?.peakFreqKhz ?? 5.5} kHz
- المركز الطيفي (Spectral Centroid): ${acousticStats?.spectralCentroidKhz ?? 4.8} kHz
- نطاق الترددات: ${acousticStats?.bandwidthKhz ?? '2.2 - 8.1 kHz'}
- معدل المقاطع الصوتية في الثانية: ${acousticStats?.syllableRateHz ?? 6.2} Hz
- نسبة التوافقية النغمية: ${acousticStats?.harmonicRatio ?? 0.72}

قائمة التسجيلات المرجعية المتاحة في أرشيف صدى المقنين:
${approvedCodes}

المطلوب:
1. تحديد النوع الأرجح باللغة العربية والاسم العلمي اللاتيني مع نسبة ثقة واقعية (0-100).
2. تقديم 3 إلى 4 مرشحين محتملين مع توزيع الاحتمالات بحيث يكون المجموع قريباً من 100% وشرح السبب الصوتي لكل مرشح.
3. تقييم متخصص للحسون (goldfinchAnalysis): هل الصوت يطابق الحسون؟ ما السلالة المحتملة؟ ما طور التغريد (الطلعة / الرش / الترتيل / نداء التواصل / غير حسون)؟ وهل يظهر طابعاً برياً طبيعياً أم تلقيناً في الأسر؟ مع سرد علامات طيفية دقيقة باللغة العربية.
4. اقتراح رموز الكتالوج (recommendedCatalogCodes) من القائمة أعلاه التي تساعد المستخدم على المقارنة السمعية.`;

    try {
      const parts: Array<
        { text: string } | { inlineData: { mimeType: string; data: string } }
      > = [];

      if (audioBase64 && typeof audioBase64 === 'string') {
        const cleanBase64 = audioBase64.includes(',')
          ? audioBase64.split(',')[1]
          : audioBase64;
        const normalizedMime = sanitizeAudioMimeType(mimeType);
        const supportedAudioMimes = [
          'audio/wav',
          'audio/mp3',
          'audio/ogg',
          'audio/aac',
          'audio/flac',
          'audio/webm',
        ];
        if (
          supportedAudioMimes.includes(normalizedMime) &&
          cleanBase64.length <= 12 * 1024 * 1024
        ) {
          parts.push({
            inlineData: {
              mimeType: normalizedMime,
              data: cleanBase64,
            },
          });
        }
      }

      parts.push({ text: promptText });

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: { parts },
        config: {
          systemInstruction:
            'أجب دائماً بصيغة JSON منظمة باللغة العربية الفصحى العلمية الدقيقة مع أسماء علمية لاتينية صحيحة.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            required: [
              'topSpeciesAr',
              'topSpeciesLatin',
              'confidencePercent',
              'candidates',
              'isGoldfinchMatch',
              'goldfinchAnalysis',
              'summaryAr',
              'recommendedCatalogCodes',
            ],
            properties: {
              topSpeciesAr: { type: Type.STRING },
              topSpeciesLatin: { type: Type.STRING },
              confidencePercent: { type: Type.NUMBER },
              candidates: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  required: [
                    'speciesAr',
                    'speciesLatin',
                    'probabilityPercent',
                    'acousticReasoning',
                  ],
                  properties: {
                    speciesAr: { type: Type.STRING },
                    speciesLatin: { type: Type.STRING },
                    probabilityPercent: { type: Type.NUMBER },
                    acousticReasoning: { type: Type.STRING },
                  },
                },
              },
              isGoldfinchMatch: { type: Type.BOOLEAN },
              goldfinchAnalysis: {
                type: Type.OBJECT,
                required: [
                  'subspeciesLikelihood',
                  'songPhase',
                  'originHint',
                  'dialectNotes',
                  'keyAcousticMarkers',
                ],
                properties: {
                  subspeciesLikelihood: { type: Type.STRING },
                  songPhase: { type: Type.STRING },
                  originHint: { type: Type.STRING },
                  dialectNotes: { type: Type.STRING },
                  keyAcousticMarkers: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                },
              },
              summaryAr: { type: Type.STRING },
              recommendedCatalogCodes: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
          },
        },
      });

      const rawText = (response.text ?? '{}')
        .trim()
        .replace(/^```(?:json)?\s*/i, '')
        .replace(/```$/i, '')
        .trim();
      const raw = JSON.parse(rawText || '{}') as Partial<AIIdentificationResult>;
      const gf = raw.goldfinchAnalysis;

      const normalized: AIIdentificationResult = {
        topSpeciesAr: raw.topSpeciesAr || 'غير محدد',
        topSpeciesLatin: raw.topSpeciesLatin || '',
        confidencePercent: Number.isFinite(Number(raw.confidencePercent))
          ? Number(raw.confidencePercent)
          : 0,
        candidates: Array.isArray(raw.candidates)
          ? raw.candidates.map((c) => ({
              speciesAr: c?.speciesAr || 'نوع مرشح',
              speciesLatin: c?.speciesLatin || '',
              probabilityPercent: Number.isFinite(Number(c?.probabilityPercent))
                ? Number(c?.probabilityPercent)
                : 0,
              acousticReasoning: c?.acousticReasoning || '',
            }))
          : [],
        isGoldfinchMatch: Boolean(raw.isGoldfinchMatch),
        goldfinchAnalysis: {
          subspeciesLikelihood: gf?.subspeciesLikelihood || 'غير محدد',
          songPhase: gf?.songPhase || 'غير محدد',
          originHint: gf?.originHint || 'غير محدد',
          dialectNotes: gf?.dialectNotes || '',
          keyAcousticMarkers: Array.isArray(gf?.keyAcousticMarkers)
            ? gf.keyAcousticMarkers.filter((m): m is string => typeof m === 'string')
            : [],
        },
        summaryAr: raw.summaryAr || '',
        recommendedCatalogCodes: Array.isArray(raw.recommendedCatalogCodes)
          ? raw.recommendedCatalogCodes.filter(
              (c): c is string => typeof c === 'string'
            )
          : [],
      };

      res.json({ result: normalized });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'حدث خطأ أثناء تحليل التسجيل الصوتي.';
      res.status(502).json({
        error: `تعذر إتمام التحليل الصوتي عبر Gemini: ${message}`,
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sada Al-Maqnin server listening on port ${PORT}`);
  });
}

startServer();
