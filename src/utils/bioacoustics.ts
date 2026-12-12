import type {
  AcousticStats,
  LexiconEntry,
  NoteSynthPreset,
  Recording,
  SynthPattern,
} from '../types';

export interface SpectrogramData {
  bins: number;
  frames: number;
  durationSec: number;
  maxFreqHz: number;
  magnitudes: Float32Array; // frames * bins normalized 0..1
  stats: AcousticStats;
}

export interface PreparedAudio {
  wavUrl: string;
  wavBlob: Blob;
  spectrogram: SpectrogramData;
}

const audioCache = new Map<string, Promise<PreparedAudio>>();

function seededRandom(seedStr: string): () => number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function addSyllable(
  samples: Float32Array,
  sampleRate: number,
  startSec: number,
  durSec: number,
  fStart: number,
  fEnd: number,
  amp: number,
  vibratoHz = 0,
  vibratoDepth = 0,
  harmonic2 = 0.28,
  nasalBuzz = 0
) {
  const startIdx = Math.floor(startSec * sampleRate);
  const len = Math.floor(durSec * sampleRate);
  if (len <= 0 || startIdx >= samples.length) return;

  let phase1 = 0;
  let phase2 = 0;
  const twoPi = Math.PI * 2;

  for (let i = 0; i < len; i++) {
    const idx = startIdx + i;
    if (idx >= samples.length) break;
    const t = i / len;
    // Smooth biological syllable envelope
    const attack = Math.min(1, t / 0.12);
    const release = Math.min(1, (1 - t) / 0.2);
    const env = Math.sin(attack * (Math.PI / 2)) * Math.sin(release * (Math.PI / 2));

    const glide = fStart + (fEnd - fStart) * (t * t * (3 - 2 * t));
    const vib =
      vibratoHz > 0 ? Math.sin(twoPi * vibratoHz * (i / sampleRate)) * vibratoDepth : 0;
    const freq = Math.max(400, glide + vib);

    phase1 += (twoPi * freq) / sampleRate;
    phase2 += (twoPi * freq * 1.98) / sampleRate;

    let sig = Math.sin(phase1) + harmonic2 * Math.sin(phase2);
    if (nasalBuzz > 0) {
      // AM modulation for nasal greenfinch buzz
      const buzzEnv = 0.65 + 0.35 * Math.sin(twoPi * 48 * (i / sampleRate));
      sig *= buzzEnv * (1 + nasalBuzz * 0.3 * Math.sin(phase1 * 0.5));
    }
    samples[idx] += sig * env * amp;
  }
}

export function synthesizeBirdBuffer(
  pattern: SynthPattern,
  durationSec: number,
  seedId: string,
  sampleRate = 22050
): Float32Array {
  const renderSec = Math.min(Math.max(durationSec, 6), 48);
  const length = Math.floor(renderSec * sampleRate);
  const samples = new Float32Array(length);
  const rng = seededRandom(seedId);

  // Subtle natural outdoor/room ambient floor
  for (let i = 0; i < length; i++) {
    samples[i] = (rng() - 0.5) * 0.008;
  }

  let cursor = 0.35;

  while (cursor < renderSec - 0.8) {
    if (
      pattern === 'goldfinch_wild_atlas' ||
      pattern === 'goldfinch_talaa_taratil' ||
      pattern === 'goldfinch_captive_tutor' ||
      pattern === 'goldfinch_rare_dialect'
    ) {
      // Goldfinch signature: liquid triple call + rapid cascading trill + sweet warble
      const tripletCount = pattern === 'goldfinch_rare_dialect' ? 3 : 2 + Math.floor(rng() * 2);
      for (let k = 0; k < tripletCount; k++) {
        const f0 = 4200 + rng() * 900;
        addSyllable(samples, sampleRate, cursor, 0.09, f0, f0 + 1300, 0.24, 18, 90, 0.25);
        cursor += 0.115;
      }
      cursor += 0.08;

      // Rapid metallic trill ("الرش")
      const trillNotes = pattern === 'goldfinch_captive_tutor' ? 10 : 8 + Math.floor(rng() * 5);
      for (let k = 0; k < trillNotes; k++) {
        const base = 5100 + Math.sin(k * 0.6) * 750;
        addSyllable(samples, sampleRate, cursor, 0.055, base, base - 650, 0.2, 0, 0, 0.2);
        cursor += 0.068;
      }

      // Descending warble ("الطلعة والترتيل")
      const phraseLen = pattern === 'goldfinch_talaa_taratil' ? 6 : 4;
      for (let k = 0; k < phraseLen; k++) {
        const fA = 3600 + rng() * 1900;
        const fB = 2700 + rng() * 1400;
        addSyllable(samples, sampleRate, cursor, 0.14, fA, fB, 0.22, 22, 130, 0.3);
        cursor += 0.165;
      }

      cursor += pattern === 'goldfinch_captive_tutor' ? 0.55 : 0.45 + rng() * 0.65;
    } else if (pattern === 'goldfinch_contact_call') {
      // Classic "tswitt-witt-witt" contact calls
      const count = 2 + Math.floor(rng() * 3);
      for (let k = 0; k < count; k++) {
        addSyllable(
          samples,
          sampleRate,
          cursor,
          0.085,
          4400 + rng() * 400,
          6200 + rng() * 500,
          0.26,
          12,
          60,
          0.2
        );
        cursor += 0.14;
      }
      cursor += 0.65 + rng() * 0.7;
    } else if (
      pattern === 'greenfinch_olive_song' ||
      pattern === 'greenfinch_alarm_call'
    ) {
      if (pattern === 'greenfinch_olive_song') {
        // Twittering cascade followed by nasal "dzweee"
        for (let k = 0; k < 7; k++) {
          const f = 3100 + (k % 3) * 550;
          addSyllable(samples, sampleRate, cursor, 0.075, f, f + 450, 0.2, 0, 0, 0.25);
          cursor += 0.09;
        }
        cursor += 0.1;
      }
      // Characteristic nasal rising buzz
      addSyllable(
        samples,
        sampleRate,
        cursor,
        0.58,
        2650,
        3850,
        0.28,
        14,
        55,
        0.38,
        1
      );
      cursor += 0.9 + rng() * 0.6;
    } else if (pattern === 'linnet_coastal_song') {
      // Dry "tett-tett" followed by bright rapid warble
      for (let k = 0; k < 3; k++) {
        addSyllable(samples, sampleRate, cursor, 0.05, 3400, 2900, 0.22, 0, 0, 0.18);
        cursor += 0.09;
      }
      for (let k = 0; k < 6; k++) {
        const f1 = 3300 + rng() * 1900;
        const f2 = 2800 + rng() * 1700;
        addSyllable(samples, sampleRate, cursor, 0.12, f1, f2, 0.23, 19, 110, 0.28);
        cursor += 0.14;
      }
      cursor += 0.55 + rng() * 0.55;
    } else if (pattern === 'serin_pine_trill') {
      // High-pitched frantic jingling trill (4.8 - 8.2 kHz)
      const burstLen = 14 + Math.floor(rng() * 8);
      for (let k = 0; k < burstLen; k++) {
        const f1 = 5600 + (k % 4) * 550 + rng() * 300;
        addSyllable(samples, sampleRate, cursor, 0.045, f1, f1 - 800, 0.2, 35, 180, 0.15);
        cursor += 0.052;
      }
      cursor += 0.4 + rng() * 0.45;
    } else {
      // Wild Canary melodic phrasing
      for (let k = 0; k < 6; k++) {
        const f1 = 2700 + rng() * 1800;
        const f2 = f1 + (rng() - 0.4) * 1100;
        addSyllable(samples, sampleRate, cursor, 0.18, f1, f2, 0.24, 16, 140, 0.34);
        cursor += 0.21;
      }
      cursor += 0.55 + rng() * 0.5;
    }
  }

  // Peak normalize safely
  let maxVal = 0.001;
  for (let i = 0; i < length; i++) {
    const abs = Math.abs(samples[i]);
    if (abs > maxVal) maxVal = abs;
  }
  const gain = Math.min(1, 0.86 / maxVal);
  for (let i = 0; i < length; i++) {
    samples[i] *= gain;
  }

  return samples;
}

export function encodeWavBlob(samples: Float32Array, sampleRate: number): Blob {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);

  const writeString = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeString(0, 'RIFF');
  view.setUint32(4, 36 + samples.length * 2, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(36, 'data');
  view.setUint32(40, samples.length * 2, true);

  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    offset += 2;
  }

  return new Blob([buffer], { type: 'audio/wav' });
}

// Fast iterative Radix-2 Cooley-Tukey FFT
function fftRadix2(re: Float32Array, im: Float32Array) {
  const n = re.length;
  let j = 0;
  for (let i = 1; i < n; i++) {
    let bit = n >> 1;
    while (j & bit) {
      j ^= bit;
      bit >>= 1;
    }
    j ^= bit;
    if (i < j) {
      const tr = re[i];
      re[i] = re[j];
      re[j] = tr;
      const ti = im[i];
      im[i] = im[j];
      im[j] = ti;
    }
  }

  for (let len = 2; len <= n; len <<= 1) {
    const ang = (-2 * Math.PI) / len;
    const wlenRe = Math.cos(ang);
    const wlenIm = Math.sin(ang);
    for (let i = 0; i < n; i += len) {
      let wRe = 1;
      let wIm = 0;
      const half = len >> 1;
      for (let k = 0; k < half; k++) {
        const uRe = re[i + k];
        const uIm = im[i + k];
        const vRe = re[i + k + half] * wRe - im[i + k + half] * wIm;
        const vIm = re[i + k + half] * wIm + im[i + k + half] * wRe;
        re[i + k] = uRe + vRe;
        im[i + k] = uIm + vIm;
        re[i + k + half] = uRe - vRe;
        im[i + k + half] = uIm - vIm;
        const nextWRe = wRe * wlenRe - wIm * wlenIm;
        wIm = wRe * wlenIm + wIm * wlenRe;
        wRe = nextWRe;
      }
    }
  }
}

export function computeSpectrogramFromSamples(
  samples: Float32Array,
  sampleRate: number,
  targetFrames = 140
): SpectrogramData {
  const fftSize = 512;
  const maxFreqHz = 10000;
  const binHz = sampleRate / fftSize;
  const bins = Math.min(fftSize / 2, Math.max(32, Math.floor(maxFreqHz / binHz)));
  const frames = targetFrames;
  const magnitudes = new Float32Array(frames * bins);

  const hann = new Float32Array(fftSize);
  for (let i = 0; i < fftSize; i++) {
    hann[i] = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (fftSize - 1)));
  }

  const re = new Float32Array(fftSize);
  const im = new Float32Array(fftSize);
  const hop = Math.max(1, Math.floor((samples.length - fftSize) / Math.max(1, frames - 1)));

  let globalMax = 1e-6;
  const binEnergies = new Float32Array(bins);
  const frameEnergies = new Float32Array(frames);

  for (let f = 0; f < frames; f++) {
    const start = Math.min(Math.max(0, samples.length - fftSize), f * hop);
    for (let i = 0; i < fftSize; i++) {
      re[i] = (samples[start + i] || 0) * hann[i];
      im[i] = 0;
    }
    fftRadix2(re, im);

    let fEnergy = 0;
    for (let b = 0; b < bins; b++) {
      const mag = Math.sqrt(re[b] * re[b] + im[b] * im[b]);
      const db = Math.log1p(mag * 4.5);
      magnitudes[f * bins + b] = db;
      if (db > globalMax) globalMax = db;
      binEnergies[b] += mag;
      fEnergy += mag;
    }
    frameEnergies[f] = fEnergy;
  }

  for (let i = 0; i < magnitudes.length; i++) {
    magnitudes[i] = Math.min(1, magnitudes[i] / globalMax);
  }

  // Extract genuine acoustic telemetry
  let peakBin = 0;
  let peakVal = -1;
  let weightedSum = 0;
  let totalEnergy = 0;
  let activeMinBin = bins;
  let activeMaxBin = 0;

  for (let b = 2; b < bins; b++) {
    const e = binEnergies[b];
    if (e > peakVal) {
      peakVal = e;
      peakBin = b;
    }
    weightedSum += b * binHz * e;
    totalEnergy += e;
  }

  const threshold = peakVal * 0.18;
  for (let b = 2; b < bins; b++) {
    if (binEnergies[b] >= threshold) {
      if (b < activeMinBin) activeMinBin = b;
      if (b > activeMaxBin) activeMaxBin = b;
    }
  }

  const durationSec = samples.length / sampleRate;
  let bursts = 0;
  const avgFrame = frameEnergies.reduce((a, b) => a + b, 0) / frames;
  let inBurst = false;
  for (let f = 0; f < frames; f++) {
    if (frameEnergies[f] > avgFrame * 1.15 && !inBurst) {
      bursts++;
      inBurst = true;
    } else if (frameEnergies[f] <= avgFrame * 0.8) {
      inBurst = false;
    }
  }

  const peakFreqKhz = Number(((peakBin * binHz) / 1000).toFixed(1));
  const spectralCentroidKhz = Number(
    ((totalEnergy > 0 ? weightedSum / totalEnergy : 4500) / 1000).toFixed(1)
  );
  const lowKhz = Math.max(1.2, Number(((activeMinBin * binHz) / 1000).toFixed(1)));
  const highKhz = Math.min(9.8, Math.max(lowKhz + 1.5, Number(((activeMaxBin * binHz) / 1000).toFixed(1))));

  return {
    bins,
    frames,
    durationSec,
    maxFreqHz: bins * binHz,
    magnitudes,
    stats: {
      durationSec: Math.round(durationSec),
      peakFreqKhz,
      spectralCentroidKhz,
      bandwidthKhz: `${lowKhz} - ${highKhz}`,
      syllableRateHz: Number(Math.max(1.2, bursts / Math.max(1, durationSec)).toFixed(1)),
      harmonicRatio: Number(Math.min(0.95, Math.max(0.45, peakVal / (totalEnergy / bins + 1e-6) / 6)).toFixed(2)),
    },
  };
}

export async function decodeAudioFileToSpectrogram(file: File): Promise<{
  audioUrl: string;
  spectrogram: SpectrogramData;
}> {
  const arrayBuf = await file.arrayBuffer();
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AudioCtx();
  try {
    const decoded = await ctx.decodeAudioData(arrayBuf.slice(0));
    const channelData = decoded.getChannelData(0);
    const spectrogram = computeSpectrogramFromSamples(channelData, decoded.sampleRate, 160);
    const audioUrl = URL.createObjectURL(file);
    return { audioUrl, spectrogram };
  } finally {
    await ctx.close();
  }
}

export function prepareRecordingAudio(recording: Recording): Promise<PreparedAudio> {
  const cacheKey = `${recording.id}:${recording.audioUrl || recording.synthPattern}`;
  const cached = audioCache.get(cacheKey);
  if (cached) return cached;

  const task = (async () => {
    if (recording.audioUrl) {
      try {
        const res = await fetch(recording.audioUrl);
        const blob = await res.blob();
        const arrayBuf = await blob.arrayBuffer();
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        try {
          const decoded = await ctx.decodeAudioData(arrayBuf);
          const spectrogram = computeSpectrogramFromSamples(
            decoded.getChannelData(0),
            decoded.sampleRate,
            140
          );
          return {
            wavUrl: recording.audioUrl,
            wavBlob: blob,
            spectrogram,
          };
        } finally {
          await ctx.close();
        }
      } catch {
        // Fallback to synthesis if uploaded file cannot decode in browser
      }
    }

    const sampleRate = 22050;
    const samples = synthesizeBirdBuffer(
      recording.synthPattern,
      Math.min(recording.durationSec, 24),
      recording.id,
      sampleRate
    );
    const wavBlob = encodeWavBlob(samples, sampleRate);
    const wavUrl = URL.createObjectURL(wavBlob);
    const spectrogram = computeSpectrogramFromSamples(samples, sampleRate, 140);
    spectrogram.durationSec = recording.durationSec;
    return { wavUrl, wavBlob, spectrogram };
  })();

  audioCache.set(cacheKey, task);
  return task;
}

export function synthesizeLexiconNoteBuffer(
  preset: NoteSynthPreset,
  durationSec = 4,
  sampleRate = 22050
): Float32Array {
  const renderSec = Math.min(Math.max(durationSec, 2.5), 10);
  const length = Math.floor(renderSec * sampleRate);
  const samples = new Float32Array(length);
  const rng = seededRandom(preset);

  for (let i = 0; i < length; i++) {
    samples[i] = (rng() - 0.5) * 0.005;
  }

  let t = 0.25;
  while (t < renderSec - 0.55) {
    switch (preset) {
      case 'note_tsiwitt_call': {
        addSyllable(samples, sampleRate, t, 0.09, 4300, 6200, 0.3, 14, 70, 0.25);
        addSyllable(samples, sampleRate, t + 0.13, 0.09, 4600, 6500, 0.28, 12, 65, 0.25);
        t += 0.85;
        break;
      }
      case 'note_bliba_liquid': {
        // Bli-bli-you liquid triplet
        addSyllable(samples, sampleRate, t, 0.09, 3400, 5100, 0.26, 20, 120, 0.3);
        addSyllable(samples, sampleRate, t + 0.11, 0.09, 3600, 5300, 0.26, 20, 120, 0.3);
        addSyllable(samples, sampleRate, t + 0.22, 0.17, 5200, 3500, 0.28, 18, 140, 0.32);
        t += 0.95;
        break;
      }
      case 'note_double_couplet': {
        // Coupled double syllable <40ms gap, second slightly lower
        addSyllable(samples, sampleRate, t, 0.075, 4800, 5900, 0.29, 0, 0, 0.25);
        addSyllable(samples, sampleRate, t + 0.095, 0.08, 4300, 5100, 0.27, 0, 0, 0.25);
        addSyllable(samples, sampleRate, t + 0.26, 0.075, 4900, 6000, 0.29, 0, 0, 0.25);
        addSyllable(samples, sampleRate, t + 0.355, 0.08, 4350, 5150, 0.27, 0, 0, 0.25);
        t += 0.95;
        break;
      }
      case 'note_talaa_ascending': {
        // Ascending mountain step phrase
        const steps = [3700, 4500, 5400, 6600];
        steps.forEach((f, idx) => {
          addSyllable(
            samples,
            sampleRate,
            t + idx * 0.13,
            0.12,
            f,
            f + 650,
            0.26,
            15,
            80,
            0.25
          );
        });
        t += 1.1;
        break;
      }
      case 'note_rash_cascade': {
        // Rapid metallic accelerating cascade
        for (let k = 0; k < 12; k++) {
          const stepT = t + k * (0.068 - k * 0.0018);
          const f = 6600 - k * 140;
          addSyllable(samples, sampleRate, stepT, 0.045, f, f - 750, 0.25, 0, 0, 0.2);
        }
        t += 1.15;
        break;
      }
      case 'note_bell_chime': {
        // High-purity crystalline bell notes with strong 2nd harmonic
        for (let k = 0; k < 3; k++) {
          addSyllable(
            samples,
            sampleRate,
            t + k * 0.16,
            0.09,
            7200 + k * 200,
            7050 + k * 200,
            0.28,
            0,
            0,
            0.42
          );
        }
        t += 1.0;
        break;
      }
      case 'note_tartil_warble': {
        // Deep mellow lower-register double warble
        addSyllable(samples, sampleRate, t, 0.24, 3100, 3900, 0.28, 16, 150, 0.35);
        addSyllable(samples, sampleRate, t + 0.27, 0.24, 3800, 2700, 0.28, 16, 150, 0.35);
        t += 1.1;
        break;
      }
      case 'note_qafla_closing': {
        // Smooth descending closing cadence
        addSyllable(samples, sampleRate, t, 0.14, 5100, 4400, 0.27, 14, 90, 0.26);
        addSyllable(samples, sampleRate, t + 0.16, 0.34, 4600, 2800, 0.28, 18, 120, 0.3);
        t += 1.05;
        break;
      }
      case 'note_ricochet_snap': {
        // Sharp paired ricochet clicks
        addSyllable(samples, sampleRate, t, 0.048, 6300, 4200, 0.3, 0, 0, 0.2);
        addSyllable(samples, sampleRate, t + 0.075, 0.055, 5800, 3700, 0.28, 0, 0, 0.2);
        addSyllable(samples, sampleRate, t + 0.22, 0.048, 6400, 4300, 0.3, 0, 0, 0.2);
        addSyllable(samples, sampleRate, t + 0.295, 0.055, 5900, 3800, 0.28, 0, 0, 0.2);
        t += 0.9;
        break;
      }
      case 'note_metallic_buzz': {
        // Nasal metallic double buzz
        addSyllable(samples, sampleRate, t, 0.22, 3400, 4400, 0.26, 20, 60, 0.36, 1);
        addSyllable(samples, sampleRate, t + 0.27, 0.22, 3300, 4200, 0.25, 20, 60, 0.36, 1);
        t += 1.05;
        break;
      }
      case 'note_alarm_sharp': {
        // Piercing single alarm sweep
        addSyllable(samples, sampleRate, t, 0.26, 6800, 5200, 0.32, 8, 40, 0.18);
        t += 0.95;
        break;
      }
      case 'note_ataba_intro':
      default: {
        // Three gentle rising introductory taps
        addSyllable(samples, sampleRate, t, 0.07, 2900, 3300, 0.18, 0, 0, 0.25);
        addSyllable(samples, sampleRate, t + 0.14, 0.08, 3200, 3700, 0.23, 0, 0, 0.25);
        addSyllable(samples, sampleRate, t + 0.29, 0.11, 3500, 4500, 0.28, 12, 70, 0.28);
        t += 1.0;
        break;
      }
    }
  }

  let maxVal = 0.001;
  for (let i = 0; i < length; i++) {
    const abs = Math.abs(samples[i]);
    if (abs > maxVal) maxVal = abs;
  }
  const gain = Math.min(1, 0.88 / maxVal);
  for (let i = 0; i < length; i++) {
    samples[i] *= gain;
  }

  return samples;
}

export function prepareLexiconNoteAudio(entry: LexiconEntry): Promise<PreparedAudio> {
  const cacheKey = `lex:${entry.id}:${entry.synthPreset}`;
  const cached = audioCache.get(cacheKey);
  if (cached) return cached;

  const task = (async () => {
    const sampleRate = 22050;
    const samples = synthesizeLexiconNoteBuffer(entry.synthPreset, entry.durationSec, sampleRate);
    const wavBlob = encodeWavBlob(samples, sampleRate);
    const wavUrl = URL.createObjectURL(wavBlob);
    const spectrogram = computeSpectrogramFromSamples(samples, sampleRate, 110);
    return { wavUrl, wavBlob, spectrogram };
  })();

  audioCache.set(cacheKey, task);
  return task;
}

export function prepareLexiconSequenceAudio(entries: LexiconEntry[]): PreparedAudio {
  const sampleRate = 22050;
  const parts = entries.map((e) =>
    synthesizeLexiconNoteBuffer(e.synthPreset, 1.4, sampleRate)
  );
  const gapSamples = Math.floor(0.18 * sampleRate);
  const totalLen =
    parts.reduce((sum, p) => sum + p.length, 0) +
    Math.max(0, parts.length - 1) * gapSamples;

  const combined = new Float32Array(Math.max(sampleRate, totalLen));
  let offset = 0;
  for (const part of parts) {
    combined.set(part, offset);
    offset += part.length + gapSamples;
  }

  const wavBlob = encodeWavBlob(combined, sampleRate);
  const wavUrl = URL.createObjectURL(wavBlob);
  const spectrogram = computeSpectrogramFromSamples(combined, sampleRate, 140);
  return { wavUrl, wavBlob, spectrogram };
}

