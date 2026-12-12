import {
  Compass,
  ExternalLink,
  Layers,
  MapPin,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import type { LanguageCode } from '../i18n/domainTranslations';
import type { AlgerianRegistryEntry, Recording } from '../types';
import {
  ALGERIA_69_WILAYAS_GEO,
  ALGERIA_BORDER_POLYGON,
  parseCoordinatesString,
  WILAYA_GEO_BY_NAME,
  type WilayaGeoPoint,
} from '../utils/algeriaGeoData';

interface AlgeriaDistributionMapProps {
  registry: AlgerianRegistryEntry[];
  recordings: Recording[];
  onInspectCode?: (catalogCode: string) => void;
  onOpenRegistry?: () => void;
}

type SpeciesLayer = 'all' | 'goldfinch' | 'companion';
type SourceLayer = 'combined' | 'registry' | 'recordings';
type MapExtent = 'north' | 'full';

interface WilayaDensityStat {
  geo: WilayaGeoPoint;
  registryEntries: AlgerianRegistryEntry[];
  recordings: Recording[];
  goldfinchCount: number;
  companionCount: number;
  totalCount: number;
  observationsCount: number;
  minAltitude: number | null;
  maxAltitude: number | null;
  speciesCounts: Array<{ speciesAr: string; speciesKey: string; count: number }>;
  gpsPoints: Array<{
    catalogCode: string;
    lat: number;
    lon: number;
    isGoldfinch: boolean;
    speciesAr: string;
    altitudeM: number;
  }>;
}

const SVG_WIDTH = 760;
const SVG_HEIGHT = 440;

const EXTENT_BOUNDS: Record<
  MapExtent,
  { minLat: number; maxLat: number; minLon: number; maxLon: number }
> = {
  north: { minLat: 33.7, maxLat: 37.45, minLon: -2.4, maxLon: 9.05 },
  full: { minLat: 18.5, maxLat: 37.6, minLon: -9.3, maxLon: 12.6 },
};

const MAP_COPY: Record<
  LanguageCode,
  {
    eyebrow: string;
    layerLabel: string;
    sourceLabel: string;
    southNotice: string;
    clickPrompt: string;
    recordUnit: string;
    mediterranean: string;
    svgAria: string;
    zeroTooltipSuffix: string;
    legendCompanion: string;
    legendBalanced: string;
    legendRefWilaya: string;
    circleScaleNote: string;
    wilayaCodePrefix: string;
    noWilayaSub: string;
    lastObservation: string;
    rankingSubtitle: string;
    activeUnit: string;
    goldfinchShort: string;
    companionShort: string;
    metersUnit: string;
    openRegistryCta: string;
    biomes: {
      coast: string;
      tell: string;
      plateaus: string;
      steppe: string;
      saharaNorth: string;
      saharaDeep: string;
    };
  }
> = {
  ar: {
    eyebrow: 'الأطلس التفاعلي للتوزيع الجغرافي · 69 ولاية جزائرية',
    layerLabel: 'الطبقة:',
    sourceLabel: 'المصدر:',
    southNotice: 'توجد سجلات جنوبية — بدّل إلى الخريطة الكاملة لعرضها',
    clickPrompt: 'اضغط على أي دائرة ولاية للاستعراض',
    recordUnit: 'توثيق',
    mediterranean: 'البحر الأبيض المتوسط',
    svgAria: 'خريطة التوزيع الجغرافي لكثافة الحسون والطيور المرافقة في الولايات الجزائرية',
    zeroTooltipSuffix: 'توثيق تحت المرشح الحالي',
    legendCompanion: 'الطيور المرافقة',
    legendBalanced: 'تواجد مشترك',
    legendRefWilaya: 'ولاية مرجعية (69 ولاية)',
    circleScaleNote: 'حجم الدائرة يتناسب مع عدد التوثيقات',
    wilayaCodePrefix: 'ولاية رقم',
    noWilayaSub:
      'يمكنك اختيار ولاية مظللة على الخريطة أو إضافة توثيق جديد في السجل الجزائري ليظهر تلقائياً هنا.',
    lastObservation: 'آخر رصد:',
    rankingSubtitle: 'انقر على أي ولاية لتحديدها على الخريطة',
    activeUnit: 'ولاية نشطة',
    goldfinchShort: 'حسون',
    companionShort: 'مرافقة',
    metersUnit: 'م',
    openRegistryCta: 'فتح السجل الجزائري الكامل أو إضافة توثيق ميداني ←',
    biomes: {
      coast: 'الشريط الساحلي المتوسطي',
      tell: 'الأطلس التلي والغابات',
      plateaus: 'الهضاب العليا والسهول',
      steppe: 'الأطلس الصحراوي والسهوب',
      saharaNorth: 'الواحات والصحراء الشمالية',
      saharaDeep: 'الصحراء الكبرى والهقار/الطاسيلي',
    },
  },
  fr: {
    eyebrow: 'Atlas interactif de répartition · 69 wilayas d’Algérie',
    layerLabel: 'Couche :',
    sourceLabel: 'Source :',
    southNotice: 'Mentions sahariennes disponibles — passez à la carte complète',
    clickPrompt: 'Cliquez sur une wilaya pour afficher les détails',
    recordUnit: 'mention(s)',
    mediterranean: 'Mer Méditerranée',
    svgAria: 'Carte de densité du Chardonneret et espèces compagnes par wilaya',
    zeroTooltipSuffix: 'mention sous le filtre actif',
    legendCompanion: 'Espèces compagnes',
    legendBalanced: 'Présence mixte',
    legendRefWilaya: 'Wilaya de référence (69)',
    circleScaleNote: 'Le diamètre reflète le volume de mentions',
    wilayaCodePrefix: 'Wilaya n°',
    noWilayaSub:
      'Sélectionnez une wilaya active sur la carte ou ajoutez une fiche dans le Registre algérien.',
    lastObservation: 'Dernière obs. :',
    rankingSubtitle: 'Cliquez sur une wilaya pour la cibler sur la carte',
    activeUnit: 'wilayas actives',
    goldfinchShort: 'Chard.',
    companionShort: 'Comp.',
    metersUnit: 'm',
    openRegistryCta: 'Ouvrir le Registre algérien complet ou ajouter une fiche →',
    biomes: {
      coast: 'Littoral méditerranéen',
      tell: 'Atlas tellien et piémonts',
      plateaus: 'Hauts Plateaux',
      steppe: 'Atlas saharien et steppes',
      saharaNorth: 'Oasis et Sahara septentrional',
      saharaDeep: 'Grand Sahara, Hoggar et Tassili',
    },
  },
  en: {
    eyebrow: 'Interactive Geographic Atlas · 69 Algerian Wilayas',
    layerLabel: 'Layer:',
    sourceLabel: 'Source:',
    southNotice: 'Southern records exist — switch to Full Map to view',
    clickPrompt: 'Click any wilaya bubble to inspect',
    recordUnit: 'record(s)',
    mediterranean: 'Mediterranean Sea',
    svgAria: 'Geographic density map of European Goldfinch and companion songbirds across Algeria',
    zeroTooltipSuffix: 'records under current filter',
    legendCompanion: 'Companion species',
    legendBalanced: 'Mixed presence',
    legendRefWilaya: 'Reference wilaya (69)',
    circleScaleNote: 'Circle size scales with documented count',
    wilayaCodePrefix: 'Wilaya #',
    noWilayaSub:
      'Select a highlighted wilaya on the map or add a new record in the Algerian Registry.',
    lastObservation: 'Latest note:',
    rankingSubtitle: 'Click any wilaya card to focus it on the map',
    activeUnit: 'active wilayas',
    goldfinchShort: 'Goldfinch',
    companionShort: 'Companion',
    metersUnit: 'm',
    openRegistryCta: 'Open full Algerian Registry or add a field record →',
    biomes: {
      coast: 'Mediterranean Coastline',
      tell: 'Tell Atlas & Woodlands',
      plateaus: 'High Plateaus & Plains',
      steppe: 'Saharan Atlas & Steppes',
      saharaNorth: 'Northern Oases & Sahara',
      saharaDeep: 'Central Sahara, Hoggar & Tassili',
    },
  },
  es: {
    eyebrow: 'Atlas geográfico interactivo · 69 wilayas de Argelia',
    layerLabel: 'Capa:',
    sourceLabel: 'Fuente:',
    southNotice: 'Existen registros meridionales — cambia al mapa completo',
    clickPrompt: 'Pulsa cualquier wilaya para inspeccionar',
    recordUnit: 'registro(s)',
    mediterranean: 'Mar Mediterráneo',
    svgAria: 'Mapa de densidad geográfica de jilguero y aves acompañantes en Argelia',
    zeroTooltipSuffix: 'registros con el filtro actual',
    legendCompanion: 'Aves acompañantes',
    legendBalanced: 'Presencia mixta',
    legendRefWilaya: 'Wilaya de referencia (69)',
    circleScaleNote: 'El tamaño del círculo escala según registros',
    wilayaCodePrefix: 'Wilaya n.º',
    noWilayaSub:
      'Selecciona una wilaya activa en el mapa o añade un nuevo registro en el Registro argelino.',
    lastObservation: 'Última obs.:',
    rankingSubtitle: 'Haz clic en cualquier wilaya para enfocarla',
    activeUnit: 'wilayas activas',
    goldfinchShort: 'Jilg.',
    companionShort: 'Acomp.',
    metersUnit: 'm',
    openRegistryCta: 'Abrir el Registro argelino completo o añadir ficha →',
    biomes: {
      coast: 'Franja litoral mediterránea',
      tell: 'Atlas teliano y bosques',
      plateaus: 'Altas Mesetas y llanuras',
      steppe: 'Atlas sahariano y estepas',
      saharaNorth: 'Oasis y Sahara septentrional',
      saharaDeep: 'Gran Sahara, Hoggar y Tassili',
    },
  },
};

function createProjector(extent: MapExtent) {
  const b = EXTENT_BOUNDS[extent];
  const midLatRad = (((b.minLat + b.maxLat) / 2) * Math.PI) / 180;
  const cosLat = Math.cos(midLatRad);

  const lonSpan = (b.maxLon - b.minLon) * cosLat;
  const latSpan = b.maxLat - b.minLat;

  const padX = 38;
  const padY = 28;
  const usableW = SVG_WIDTH - padX * 2;
  const usableH = SVG_HEIGHT - padY * 2;

  const scale = Math.min(usableW / lonSpan, usableH / latSpan);
  const renderedW = lonSpan * scale;
  const renderedH = latSpan * scale;
  const offsetX = padX + (usableW - renderedW) / 2;
  const offsetY = padY + (usableH - renderedH) / 2;

  return (lat: number, lon: number): { x: number; y: number } => {
    const x = offsetX + (lon - b.minLon) * cosLat * scale;
    const y = offsetY + (b.maxLat - lat) * scale;
    return { x, y };
  };
}

const LABEL_OFFSETS_NORTH: Record<
  string,
  { dx: number; dy: number; anchor?: 'start' | 'end' | 'middle' }
> = {
  'الجزائر العاصمة': { dx: 0, dy: -21, anchor: 'middle' },
  'البليدة': { dx: -16, dy: 18, anchor: 'end' },
  'تيزي وزو': { dx: 12, dy: -18, anchor: 'start' },
  'بجاية': { dx: 14, dy: -16, anchor: 'start' },
  'جيجل': { dx: 10, dy: -18, anchor: 'start' },
  'سطيف': { dx: -8, dy: 21, anchor: 'middle' },
  'قسنطينة': { dx: 12, dy: 19, anchor: 'start' },
  'عنابة': { dx: 14, dy: -14, anchor: 'start' },
  'وهران': { dx: -14, dy: -15, anchor: 'end' },
  'تلمسان': { dx: -14, dy: 18, anchor: 'end' },
};

export const AlgeriaDistributionMap: React.FC<AlgeriaDistributionMapProps> = ({
  registry,
  recordings,
  onInspectCode,
  onOpenRegistry,
}) => {
  const { lang, t, getWilayaLabel, getFeaturedSpeciesName, translateEnum } =
    useLanguage();
  const copy = MAP_COPY[lang];

  const [speciesLayer, setSpeciesLayer] = useState<SpeciesLayer>('all');
  const [sourceLayer, setSourceLayer] = useState<SourceLayer>('combined');
  const [mapExtent, setMapExtent] = useState<MapExtent>('north');
  const [selectedWilayaName, setSelectedWilayaName] = useState<string>('تيزي وزو');
  const [hoveredWilayaName, setHoveredWilayaName] = useState<string | null>(null);

  const matchesSpecies = (speciesKey: string): boolean => {
    if (speciesLayer === 'all') return true;
    if (speciesLayer === 'goldfinch') return speciesKey === 'goldfinch';
    return speciesKey !== 'goldfinch';
  };

  const wilayaStats = useMemo(() => {
    const map = new Map<string, WilayaDensityStat>();

    const ensureEntry = (wilayaName: string): WilayaDensityStat | null => {
      const geo = WILAYA_GEO_BY_NAME[wilayaName];
      if (!geo) return null;
      let existing = map.get(wilayaName);
      if (!existing) {
        existing = {
          geo,
          registryEntries: [],
          recordings: [],
          goldfinchCount: 0,
          companionCount: 0,
          totalCount: 0,
          observationsCount: 0,
          minAltitude: null,
          maxAltitude: null,
          speciesCounts: [],
          gpsPoints: [],
        };
        map.set(wilayaName, existing);
      }
      return existing;
    };

    if (sourceLayer === 'combined' || sourceLayer === 'registry') {
      for (const entry of registry) {
        if (!matchesSpecies(entry.speciesKey)) continue;
        const stat = ensureEntry(entry.wilaya);
        if (!stat) continue;
        stat.registryEntries.push(entry);
        stat.observationsCount += entry.observations?.length || 0;
        if (entry.speciesKey === 'goldfinch') stat.goldfinchCount += 1;
        else stat.companionCount += 1;
      }
    }

    if (sourceLayer === 'combined' || sourceLayer === 'recordings') {
      for (const rec of recordings) {
        if (rec.country !== 'الجزائر') continue;
        if (!matchesSpecies(rec.speciesKey)) continue;
        const stat = ensureEntry(rec.wilayaOrCountry);
        if (!stat) continue;
        stat.recordings.push(rec);
        if (rec.speciesKey === 'goldfinch') stat.goldfinchCount += 1;
        else stat.companionCount += 1;

        if (Number.isFinite(rec.altitudeM) && rec.altitudeM > 0) {
          stat.minAltitude =
            stat.minAltitude === null
              ? rec.altitudeM
              : Math.min(stat.minAltitude, rec.altitudeM);
          stat.maxAltitude =
            stat.maxAltitude === null
              ? rec.altitudeM
              : Math.max(stat.maxAltitude, rec.altitudeM);
        }

        const parsed = parseCoordinatesString(rec.coordinates);
        if (parsed) {
          stat.gpsPoints.push({
            catalogCode: rec.catalogCode,
            lat: parsed.lat,
            lon: parsed.lon,
            isGoldfinch: rec.speciesKey === 'goldfinch',
            speciesAr: rec.speciesAr,
            altitudeM: rec.altitudeM,
          });
        }
      }
    }

    for (const stat of map.values()) {
      stat.totalCount = stat.registryEntries.length + stat.recordings.length;
      const countsMap = new Map<
        string,
        { speciesAr: string; speciesKey: string; count: number }
      >();
      for (const r of stat.registryEntries) {
        const cur = countsMap.get(r.speciesKey) ?? {
          speciesAr: r.speciesAr,
          speciesKey: r.speciesKey,
          count: 0,
        };
        cur.count += 1;
        countsMap.set(r.speciesKey, cur);
      }
      for (const rec of stat.recordings) {
        const cur = countsMap.get(rec.speciesKey) ?? {
          speciesAr: rec.speciesAr,
          speciesKey: rec.speciesKey,
          count: 0,
        };
        cur.count += 1;
        countsMap.set(rec.speciesKey, cur);
      }
      stat.speciesCounts = Array.from(countsMap.values()).sort(
        (a, b) => b.count - a.count
      );
    }

    return Array.from(map.values()).sort((a, b) => b.totalCount - a.totalCount);
  }, [registry, recordings, speciesLayer, sourceLayer]);

  const statsByWilayaName = useMemo(
    () => new Map(wilayaStats.map((s) => [s.geo.name, s])),
    [wilayaStats]
  );

  const activeWilayaName = useMemo(() => {
    if (statsByWilayaName.has(selectedWilayaName)) return selectedWilayaName;
    if (WILAYA_GEO_BY_NAME[selectedWilayaName] && wilayaStats.length === 0) {
      return selectedWilayaName;
    }
    return wilayaStats[0]?.geo.name ?? selectedWilayaName;
  }, [selectedWilayaName, statsByWilayaName, wilayaStats]);

  const selectedGeo =
    WILAYA_GEO_BY_NAME[activeWilayaName] ?? ALGERIA_69_WILAYAS_GEO[14];
  const selectedStat = statsByWilayaName.get(activeWilayaName) ?? null;
  const hoveredStat = hoveredWilayaName
    ? statsByWilayaName.get(hoveredWilayaName) ?? null
    : null;

  const totals = useMemo(() => {
    const activeWilayas = wilayaStats.length;
    const totalRecords = wilayaStats.reduce((sum, s) => sum + s.totalCount, 0);
    const totalGoldfinch = wilayaStats.reduce((sum, s) => sum + s.goldfinchCount, 0);
    const totalCompanion = wilayaStats.reduce((sum, s) => sum + s.companionCount, 0);
    const maxCount = Math.max(1, ...wilayaStats.map((s) => s.totalCount));
    return { activeWilayas, totalRecords, totalGoldfinch, totalCompanion, maxCount };
  }, [wilayaStats]);

  const project = useMemo(() => createProjector(mapExtent), [mapExtent]);

  const algeriaPolygonPath = useMemo(() => {
    return (
      ALGERIA_BORDER_POLYGON.map(([lon, lat], i) => {
        const { x, y } = project(lat, lon);
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      }).join(' ') + ' Z'
    );
  }, [project]);

  const graticule = useMemo(() => {
    const lats = mapExtent === 'north' ? [34, 35, 36, 37] : [20, 24, 28, 32, 36];
    const lons = mapExtent === 'north' ? [-2, 0, 2, 4, 6, 8] : [-8, -4, 0, 4, 8, 12];
    const b = EXTENT_BOUNDS[mapExtent];
    return {
      parallels: lats.map((lat) => ({
        lat,
        start: project(lat, b.minLon),
        end: project(lat, b.maxLon),
      })),
      meridians: lons.map((lon) => ({
        lon,
        start: project(b.maxLat, lon),
        end: project(b.minLat, lon),
      })),
    };
  }, [mapExtent, project]);

  const visibleBackgroundWilayas = useMemo(() => {
    const b = EXTENT_BOUNDS[mapExtent];
    return ALGERIA_69_WILAYAS_GEO.filter(
      (w) =>
        w.lat >= b.minLat &&
        w.lat <= b.maxLat &&
        w.lon >= b.minLon &&
        w.lon <= b.maxLon
    );
  }, [mapExtent]);

  const hasSouthRecords = useMemo(
    () => wilayaStats.some((s) => s.geo.lat < 33.7),
    [wilayaStats]
  );

  const getBiomeLabel = (geo: WilayaGeoPoint): string => {
    if (lang === 'ar') return geo.biomeAr;
    if (geo.lat >= 36.45) return copy.biomes.coast;
    if (geo.lat >= 35.4) return copy.biomes.tell;
    if (geo.lat >= 34.4) return copy.biomes.plateaus;
    if (geo.lat >= 33.1) return copy.biomes.steppe;
    if (geo.lat >= 28.0) return copy.biomes.saharaNorth;
    return copy.biomes.saharaDeep;
  };

  return (
    <div className="space-y-6">
      {/* Header + Controls */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E0D8] pb-4">
        <div>
          <p className="text-xs font-medium text-[#9A3412]">{copy.eyebrow}</p>
          <h3 className="mt-1 font-serif text-2xl font-bold text-[#1A1D1A]">
            {t.map.title}
          </h3>
          <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#4E544E]">
            {t.map.subtitle}
          </p>
        </div>

        <div className="flex min-w-0 max-w-full flex-wrap items-center gap-2">
          <div className="flex max-w-full flex-wrap items-center gap-1 rounded-lg border border-[#E4DFD5] bg-[#F2EFE8] p-1">
            <button
              type="button"
              onClick={() => setMapExtent('north')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                mapExtent === 'north'
                  ? 'bg-white font-semibold text-[#1B4332] shadow-xs'
                  : 'text-[#4E544E] hover:text-[#1A1D1A]'
              }`}
            >
              <Minimize2 className="h-3.5 w-3.5" />
              <span>{t.map.extentNorth}</span>
            </button>
            <button
              type="button"
              onClick={() => setMapExtent('full')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                mapExtent === 'full'
                  ? 'bg-white font-semibold text-[#1B4332] shadow-xs'
                  : 'text-[#4E544E] hover:text-[#1A1D1A]'
              }`}
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>{t.map.extentFull}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filter Bar + Summary Strip */}
      <div className="grid grid-cols-1 gap-4 rounded-lg border border-[#E4DFD5] bg-white p-4 lg:grid-cols-12 lg:items-center">
        <div className="flex flex-wrap items-center gap-1.5 lg:col-span-5">
          <span className="me-1 inline-flex items-center gap-1 text-xs font-semibold text-[#5C635C]">
            <Layers className="h-3.5 w-3.5" />
            <span>{copy.layerLabel}</span>
          </span>
          {[
            { id: 'all' as const, label: t.map.layerAll },
            { id: 'goldfinch' as const, label: t.map.layerGoldfinch },
            { id: 'companion' as const, label: t.map.layerCompanion },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSpeciesLayer(opt.id)}
              className={`rounded-md border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                speciesLayer === opt.id
                  ? 'border-[#1B4332] bg-[#1B4332] text-white'
                  : 'border-[#E4DFD5] bg-[#FAF9F6] text-[#3C413C] hover:border-[#1B4332]/60'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 lg:col-span-4">
          <span className="me-1 text-xs font-semibold text-[#5C635C]">
            {copy.sourceLabel}
          </span>
          {[
            { id: 'combined' as const, label: t.map.sourceCombined },
            { id: 'registry' as const, label: t.map.sourceRegistry },
            { id: 'recordings' as const, label: t.map.sourceRecordings },
          ].map((src) => (
            <button
              key={src.id}
              type="button"
              onClick={() => setSourceLayer(src.id)}
              className={`rounded-md border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                sourceLayer === src.id
                  ? 'border-[#9A3412] bg-[#9A3412] text-white'
                  : 'border-[#E4DFD5] bg-[#FAF9F6] text-[#3C413C] hover:border-[#9A3412]/60'
              }`}
            >
              {src.label}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-[#EFECE4] pt-3 text-xs lg:col-span-3 lg:justify-end lg:border-t-0 lg:pt-0">
          <div>
            <span className="text-[#6D736D]">{t.map.activeWilayas}: </span>
            <span className="font-mono font-bold text-[#1A1D1A] tabular-nums">
              {totals.activeWilayas}
            </span>
          </div>
          <div>
            <span className="text-[#6D736D]">{t.map.totalDocumented}: </span>
            <span className="font-mono font-bold text-[#1B4332] tabular-nums">
              {totals.totalRecords}
            </span>
          </div>
        </div>
      </div>

      {/* Main Asymmetric Split: Interactive Georeferenced Map + Wilaya Detail Drawer */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        <div className="flex flex-col justify-between overflow-hidden rounded-lg border border-[#E4DFD5] bg-white lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFECE4] bg-[#FAF9F6] px-4 py-2.5 text-xs text-[#5C635C]">
            <div className="flex items-center gap-2">
              <Compass className="h-3.5 w-3.5 text-[#1B4332]" />
              <span className="font-semibold text-[#1A1D1A]">
                {mapExtent === 'north' ? t.map.extentNorth : t.map.extentFull}
              </span>
            </div>
            <div className="font-mono text-[11px] tabular-nums">
              {hoveredStat
                ? `${hoveredStat.geo.code} ${getWilayaLabel(hoveredStat.geo.name)}: ${hoveredStat.totalCount} ${copy.recordUnit}`
                : hasSouthRecords && mapExtent === 'north'
                  ? copy.southNotice
                  : copy.clickPrompt}
            </div>
          </div>

          <div className="relative overflow-hidden bg-[#EDF3F5]">
            <svg
              viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
              className="block h-auto w-full select-none"
              role="img"
              aria-label={copy.svgAria}
            >
              <text
                x={SVG_WIDTH / 2}
                y={22}
                textAnchor="middle"
                fill="#5A7782"
                fontSize="11"
                fontWeight="600"
              >
                {copy.mediterranean}
              </text>

              {graticule.parallels.map((p) => (
                <g key={`lat-${p.lat}`}>
                  <line
                    x1={0}
                    y1={p.start.y}
                    x2={SVG_WIDTH}
                    y2={p.end.y}
                    stroke="#D6E0E3"
                    strokeWidth="0.8"
                    strokeDasharray="3 3"
                  />
                  <text
                    x={10}
                    y={p.start.y - 3}
                    fill="#7A8A90"
                    fontSize="9"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {p.lat}°N
                  </text>
                </g>
              ))}
              {graticule.meridians.map((m) => (
                <g key={`lon-${m.lon}`}>
                  <line
                    x1={m.start.x}
                    y1={0}
                    x2={m.end.x}
                    y2={SVG_HEIGHT}
                    stroke="#D6E0E3"
                    strokeWidth="0.8"
                    strokeDasharray="3 3"
                  />
                  <text
                    x={m.start.x + 3}
                    y={SVG_HEIGHT - 8}
                    fill="#7A8A90"
                    fontSize="9"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {m.lon === 0 ? '0°' : m.lon > 0 ? `${m.lon}°E` : `${Math.abs(m.lon)}°W`}
                  </text>
                </g>
              ))}

              <path
                d={algeriaPolygonPath}
                fill="#F7F4EC"
                stroke="#B8B0A0"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />

              {visibleBackgroundWilayas.map((w) => {
                if (statsByWilayaName.has(w.name)) return null;
                const pos = project(w.lat, w.lon);
                const isSelectedEmpty = activeWilayaName === w.name;
                return (
                  <g
                    key={`bg-${w.code}`}
                    className="cursor-pointer"
                    onClick={() => setSelectedWilayaName(w.name)}
                    onMouseEnter={() => setHoveredWilayaName(w.name)}
                    onMouseLeave={() => setHoveredWilayaName(null)}
                  >
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={isSelectedEmpty ? 4.5 : 2.3}
                      fill={isSelectedEmpty ? '#4E544E' : '#C8C0B2'}
                      stroke={isSelectedEmpty ? '#1A1D1A' : 'none'}
                      strokeWidth={1.2}
                    />
                    <title>{`${w.code} — ${getWilayaLabel(w.name)} (0 ${copy.zeroTooltipSuffix})`}</title>
                  </g>
                );
              })}

              {wilayaStats.map((stat) => {
                const pos = project(stat.geo.lat, stat.geo.lon);
                const isSelected = activeWilayaName === stat.geo.name;
                const isHovered = hoveredWilayaName === stat.geo.name;

                const ratio = stat.totalCount / totals.maxCount;
                const baseRadius = mapExtent === 'north' ? 10 : 7;
                const radius = baseRadius + ratio * (mapExtent === 'north' ? 11 : 8);
                const haloRadius = radius + (isSelected ? 8 : 5);

                const hasGoldfinch = stat.goldfinchCount > 0;
                const hasCompanion = stat.companionCount > 0;
                const primaryFill =
                  hasGoldfinch && !hasCompanion
                    ? '#9A3412'
                    : !hasGoldfinch && hasCompanion
                      ? '#1B4332'
                      : stat.goldfinchCount >= stat.companionCount
                        ? '#9A3412'
                        : '#1B4332';

                const labelOffset =
                  mapExtent === 'north'
                    ? LABEL_OFFSETS_NORTH[stat.geo.name] ?? {
                        dx: 0,
                        dy: -(radius + 6),
                        anchor: 'middle' as const,
                      }
                    : { dx: 0, dy: -(radius + 5), anchor: 'middle' as const };

                const wilayaDisplay = getWilayaLabel(stat.geo.name);

                return (
                  <g
                    key={`stat-${stat.geo.code}`}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`${wilayaDisplay}: ${stat.totalCount} ${copy.recordUnit}`}
                    onClick={() => setSelectedWilayaName(stat.geo.name)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedWilayaName(stat.geo.name);
                      }
                    }}
                    onMouseEnter={() => setHoveredWilayaName(stat.geo.name)}
                    onMouseLeave={() => setHoveredWilayaName(null)}
                  >
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={haloRadius}
                      fill={primaryFill}
                      opacity={isSelected ? 0.24 : isHovered ? 0.2 : 0.12}
                    />

                    {hasGoldfinch && hasCompanion && (
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={radius + 2.5}
                        fill="none"
                        stroke="#1B4332"
                        strokeWidth="2.2"
                      />
                    )}

                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={radius}
                      fill={primaryFill}
                      stroke={isSelected ? '#1A1D1A' : '#FFFFFF'}
                      strokeWidth={isSelected ? 2.4 : 1.6}
                    />

                    <text
                      x={pos.x}
                      y={pos.y + 4}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="11"
                      fontWeight="700"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {stat.totalCount}
                    </text>

                    <text
                      x={pos.x + labelOffset.dx}
                      y={pos.y + labelOffset.dy}
                      textAnchor={labelOffset.anchor ?? 'middle'}
                      fill="#1A1D1A"
                      fontSize={mapExtent === 'north' ? '10.5' : '9.5'}
                      fontWeight={isSelected ? '700' : '600'}
                      stroke="#F7F4EC"
                      strokeWidth="2.5"
                      paintOrder="stroke"
                    >
                      {wilayaDisplay}
                    </text>

                    {mapExtent === 'north' &&
                      stat.gpsPoints.map((pt) => {
                        const gp = project(pt.lat, pt.lon);
                        return (
                          <circle
                            key={pt.catalogCode}
                            cx={gp.x}
                            cy={gp.y}
                            r={2.4}
                            fill={pt.isGoldfinch ? '#FDE68A' : '#A7F3D0'}
                            stroke="#1A1D1A"
                            strokeWidth="0.7"
                          >
                            <title>{`${pt.catalogCode} — ${getFeaturedSpeciesName(pt.isGoldfinch ? 'goldfinch' : '', pt.speciesAr)} (${pt.altitudeM}${copy.metersUnit})`}</title>
                          </circle>
                        );
                      })}
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EFECE4] bg-[#FAF9F6] px-4 py-3 text-[11px] text-[#4E544E]">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-3 w-3 rounded-full bg-[#9A3412]" />
                <span>{getFeaturedSpeciesName('goldfinch', 'الحسون الأوروبي (المقنين)')}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-3 w-3 rounded-full bg-[#1B4332]" />
                <span>{copy.legendCompanion}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-3 w-3 rounded-full border-2 border-[#1B4332] bg-[#9A3412]" />
                <span>{copy.legendBalanced}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#C8C0B2]" />
                <span>{copy.legendRefWilaya}</span>
              </span>
            </div>
            <span className="text-[#6D736D]">{copy.circleScaleNote}</span>
          </div>
        </div>

        {/* Selected Wilaya Dossier Panel */}
        <aside className="flex flex-col justify-between rounded-lg border border-[#E4DFD5] bg-white p-5 lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#EFECE4] pb-3">
              <div>
                <p className="text-xs font-medium text-[#9A3412]">
                  {copy.wilayaCodePrefix}{' '}
                  <span className="font-mono tabular-nums">{selectedGeo.code}</span> ·{' '}
                  {getBiomeLabel(selectedGeo)}
                </p>
                <h4 className="mt-1 font-serif text-2xl font-bold text-[#1A1D1A]">
                  {getWilayaLabel(selectedGeo.name)}
                </h4>
              </div>
              <span dir="ltr" className="font-mono text-[11px] text-[#6D736D] tabular-nums">
                {selectedGeo.lat.toFixed(2)}°N,{' '}
                {selectedGeo.lon >= 0
                  ? `${selectedGeo.lon.toFixed(2)}°E`
                  : `${Math.abs(selectedGeo.lon).toFixed(2)}°W`}
              </span>
            </div>

            {!selectedStat ? (
              <div className="py-10 text-center">
                <MapPin className="mx-auto h-7 w-7 text-[#9EA39E]" />
                <p className="mt-3 text-sm font-medium text-[#1A1D1A]">
                  {t.map.noWilayaData}
                </p>
                <p className="mt-1 text-xs text-[#6D736D]">{copy.noWilayaSub}</p>
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <div className="grid grid-cols-3 gap-2 rounded-md border border-[#EAE5DC] bg-[#FAF9F6] p-3 text-center">
                  <div>
                    <p className="text-[11px] text-[#6D736D]">{t.map.totalDocumented}</p>
                    <p className="mt-0.5 font-mono text-lg font-bold text-[#1A1D1A] tabular-nums">
                      {selectedStat.totalCount}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#6D736D]">{t.map.goldfinchCount}</p>
                    <p className="mt-0.5 font-mono text-lg font-bold text-[#9A3412] tabular-nums">
                      {selectedStat.goldfinchCount}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#6D736D]">{t.map.companionCount}</p>
                    <p className="mt-0.5 font-mono text-lg font-bold text-[#1B4332] tabular-nums">
                      {selectedStat.companionCount}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4E544E]">
                  <span>
                    {t.map.speciesBreakdown}{' '}
                    <strong className="text-[#1A1D1A]">
                      {selectedStat.speciesCounts
                        .map(
                          (s) =>
                            `${getFeaturedSpeciesName(s.speciesKey, s.speciesAr, true)} (${s.count})`
                        )
                        .join(' · ')}
                    </strong>
                  </span>
                  {selectedStat.minAltitude !== null && (
                    <span className="font-mono text-[11px] text-[#6D736D] tabular-nums">
                      {t.map.elevationRange}{' '}
                      {selectedStat.minAltitude === selectedStat.maxAltitude
                        ? `${selectedStat.minAltitude} ${copy.metersUnit}`
                        : `${selectedStat.minAltitude}–${selectedStat.maxAltitude} ${copy.metersUnit}`}
                    </span>
                  )}
                </div>

                {selectedStat.registryEntries.length > 0 && (
                  <div className="border-t border-[#EFECE4] pt-3">
                    <h5 className="text-xs font-bold text-[#1A1D1A]">
                      {t.map.registryInWilaya} ({selectedStat.registryEntries.length})
                    </h5>
                    <div className="mt-2 space-y-2.5">
                      {selectedStat.registryEntries.map((reg) => (
                        <div
                          key={reg.id}
                          className="rounded-md border border-[#EAE5DC] bg-[#FAF9F6] p-3 text-xs"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-semibold text-[#1A1D1A]">
                              {reg.birdNameOrLineage}
                            </span>
                            <span dir="ltr" className="font-mono text-[11px] text-[#1B4332]">
                              {reg.registryId}
                            </span>
                          </div>
                          <p className="mt-1 text-[#5C635C]">
                            {getFeaturedSpeciesName(reg.speciesKey, reg.speciesAr, true)} ·{' '}
                            {reg.locality} · {translateEnum(reg.originCategory)}
                          </p>
                          {reg.observations.length > 0 && (
                            <p className="mt-1.5 text-[11px] leading-relaxed text-[#3C413C]">
                              {copy.lastObservation} «{reg.observations[0].note}»
                            </p>
                          )}
                          {reg.linkedCatalogCodes.length > 0 && onInspectCode && (
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {reg.linkedCatalogCodes.map((code) => (
                                <button
                                  key={code}
                                  type="button"
                                  dir="ltr"
                                  onClick={() => onInspectCode(code)}
                                  className="inline-flex items-center gap-1 rounded border border-[#D8D2C7] bg-white px-2 py-0.5 font-mono text-[11px] text-[#1B4332] hover:border-[#1B4332]"
                                >
                                  <span>{code}</span>
                                  <ExternalLink className="h-2.5 w-2.5" />
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedStat.recordings.length > 0 && (
                  <div className="border-t border-[#EFECE4] pt-3">
                    <h5 className="text-xs font-bold text-[#1A1D1A]">
                      {t.map.recordingsInWilaya} ({selectedStat.recordings.length})
                    </h5>
                    <div className="mt-2 divide-y divide-[#F2EFE8]">
                      {selectedStat.recordings.map((rec) => (
                        <div
                          key={rec.id}
                          className="flex items-start justify-between gap-2 py-2 text-xs first:pt-0 last:pb-0"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-[#1A1D1A]">
                              {rec.titleAr}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[#5C635C]">
                              {getFeaturedSpeciesName(rec.speciesKey, rec.speciesAr, true)} ·{' '}
                              {translateEnum(rec.vocalizationType)} ·{' '}
                              <span className="font-mono tabular-nums">
                                {rec.altitudeM}
                                {copy.metersUnit}
                              </span>
                            </p>
                          </div>
                          {onInspectCode && (
                            <button
                              type="button"
                              dir="ltr"
                              onClick={() => onInspectCode(rec.catalogCode)}
                              className="shrink-0 rounded border border-[#D8D2C7] px-2 py-1 font-mono text-[11px] font-medium text-[#1B4332] hover:border-[#1B4332]"
                            >
                              {rec.catalogCode}
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {onOpenRegistry && (
            <div className="mt-5 border-t border-[#EFECE4] pt-3 text-end">
              <button
                type="button"
                onClick={onOpenRegistry}
                className="text-xs font-semibold text-[#1B4332] hover:underline"
              >
                {copy.openRegistryCta}
              </button>
            </div>
          )}
        </aside>
      </div>

      {/* Density Ranking Table Across Active Wilayas */}
      {wilayaStats.length > 0 && (
        <div className="rounded-lg border border-[#E4DFD5] bg-white p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-bold text-[#1A1D1A]">
              {t.map.wilayaRankingTitle} ({wilayaStats.length} {copy.activeUnit})
            </h4>
            <span className="text-xs text-[#6D736D]">{copy.rankingSubtitle}</span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {wilayaStats.map((stat) => {
              const isSelected = activeWilayaName === stat.geo.name;
              const gfPct =
                stat.totalCount > 0
                  ? (stat.goldfinchCount / totals.maxCount) * 100
                  : 0;
              const compPct =
                stat.totalCount > 0
                  ? (stat.companionCount / totals.maxCount) * 100
                  : 0;
              return (
                <button
                  key={stat.geo.code}
                  type="button"
                  onClick={() => setSelectedWilayaName(stat.geo.name)}
                  className={`rounded-md border p-3 text-start transition-colors ${
                    isSelected
                      ? 'border-[#1B4332] bg-[#F4F8F5]'
                      : 'border-[#EAE5DC] bg-[#FAF9F6] hover:border-[#BDB6A8]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="truncate text-xs font-bold text-[#1A1D1A]">
                      {stat.geo.code} — {getWilayaLabel(stat.geo.name)}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#1B4332] tabular-nums">
                      {stat.totalCount}
                    </span>
                  </div>
                  <div className="mt-2 flex h-1.5 w-full overflow-hidden rounded-full bg-[#E6E1D8]">
                    {gfPct > 0 && (
                      <div
                        style={{ width: `${gfPct}%` }}
                        className="bg-[#9A3412]"
                        title={`${copy.goldfinchShort}: ${stat.goldfinchCount}`}
                      />
                    )}
                    {compPct > 0 && (
                      <div
                        style={{ width: `${compPct}%` }}
                        className="bg-[#1B4332]"
                        title={`${copy.companionShort}: ${stat.companionCount}`}
                      />
                    )}
                  </div>
                  <p className="mt-1.5 font-mono text-[10px] text-[#6D736D] tabular-nums">
                    {copy.goldfinchShort}: {stat.goldfinchCount} · {copy.companionShort}:{' '}
                    {stat.companionCount}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
