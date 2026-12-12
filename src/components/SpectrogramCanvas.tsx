import React, { useEffect, useRef, useState } from 'react';
import type { SpectrogramData } from '../utils/bioacoustics';
import { formatDuration } from '../utils/constants';

interface SpectrogramCanvasProps {
  spectrogram: SpectrogramData | null;
  progress: number; // 0..1
  durationSec: number;
  height?: number;
  onSeek?: (ratio: number) => void;
  showAxes?: boolean;
}

export const SpectrogramCanvas: React.FC<SpectrogramCanvasProps> = ({
  spectrogram,
  progress,
  durationSec,
  height = 104,
  onSeek,
  showAxes = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hoverInfo, setHoverInfo] = useState<{
    freqKhz: string;
    timeStr: string;
    xPct: number;
  } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !spectrogram) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(240, Math.floor(rect.width));
    const canvasH = height;

    canvas.width = width * dpr;
    canvas.height = canvasH * dpr;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);

    // Deep archival scientific slate-forest chamber background
    ctx.fillStyle = '#0F1814';
    ctx.fillRect(0, 0, width, canvasH);

    const { bins, frames, magnitudes } = spectrogram;
    const cellW = width / frames;
    const cellH = canvasH / bins;

    // Render STFT magnitudes using calibrated amber-emerald scientific ramp
    for (let f = 0; f < frames; f++) {
      const x = f * cellW;
      for (let b = 0; b < bins; b++) {
        const val = magnitudes[f * bins + b];
        if (val < 0.08) continue;
        const y = canvasH - (b + 1) * cellH;

        // Ramp: muted deep moss -> emerald -> warm amber gold -> crisp ivory peak
        const boosted = Math.pow(val, 0.85);
        let r = 20;
        let g = 65;
        let bl = 48;

        if (boosted < 0.45) {
          const t = boosted / 0.45;
          r = Math.round(18 + t * 34);
          g = Math.round(52 + t * 98);
          bl = Math.round(40 + t * 48);
        } else if (boosted < 0.78) {
          const t = (boosted - 0.45) / 0.33;
          r = Math.round(52 + t * 185);
          g = Math.round(150 + t * 34);
          bl = Math.round(88 - t * 48);
        } else {
          const t = (boosted - 0.78) / 0.22;
          r = Math.round(237 + t * 18);
          g = Math.round(184 + t * 65);
          bl = Math.round(40 + t * 170);
        }

        ctx.fillStyle = `rgb(${r},${g},${bl})`;
        ctx.fillRect(x, y, Math.ceil(cellW + 0.5), Math.ceil(cellH + 0.5));
      }
    }

    // Subtle kHz horizontal reference lines
    if (showAxes) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.10)';
      ctx.lineWidth = 1;
      for (let khz = 2; khz <= 8; khz += 2) {
        const ratio = (khz * 1000) / spectrogram.maxFreqHz;
        if (ratio > 0 && ratio < 1) {
          const y = Math.round(canvasH * (1 - ratio)) + 0.5;
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }
      }
    }

    // Live playback needle
    if (progress > 0 && progress <= 1) {
      const px = Math.round(progress * width) + 0.5;
      ctx.strokeStyle = '#FDE68A';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, canvasH);
      ctx.stroke();
    }
  }, [spectrogram, progress, height, showAxes]);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!spectrogram || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
    const ratioX = x / rect.width;
    const ratioY = 1 - y / rect.height;
    const freqKhz = ((ratioY * spectrogram.maxFreqHz) / 1000).toFixed(1);
    const timeStr = formatDuration(ratioX * durationSec);
    setHoverInfo({
      freqKhz,
      timeStr,
      xPct: ratioX * 100,
    });
  };

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!onSeek || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    onSeek(ratio);
  };

  return (
    <div className="relative w-full overflow-hidden rounded-md border border-[#1E2A24] bg-[#0F1814]">
      <canvas
        ref={canvasRef}
        style={{ height: `${height}px` }}
        className={`block w-full ${onSeek ? 'cursor-crosshair' : 'cursor-default'}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoverInfo(null)}
        onClick={handleClick}
      />
      {showAxes && spectrogram && (
        <div
          dir="ltr"
          className="pointer-events-none absolute inset-y-1 left-1.5 flex flex-col justify-between font-mono text-[10px] leading-none text-stone-300/75 tabular-nums"
        >
          <span>{Math.round(spectrogram.maxFreqHz / 1000)} kHz</span>
          <span>5 kHz</span>
          <span>0 kHz</span>
        </div>
      )}
      {hoverInfo && (
        <div
          dir="ltr"
          className="pointer-events-none absolute top-1.5 right-2 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[10px] text-amber-200 tabular-nums"
        >
          {hoverInfo.freqKhz} kHz · {hoverInfo.timeStr}
        </div>
      )}
    </div>
  );
};
