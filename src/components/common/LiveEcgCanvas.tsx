import React, { useEffect, useRef } from 'react';

interface LiveEcgCanvasProps {
  heartRate?: number;
  isArrhythmia?: boolean;
  height?: number;
  color?: string;
  showBpmBadge?: boolean;
}

export const LiveEcgCanvas: React.FC<LiveEcgCanvasProps> = ({
  heartRate = 72,
  isArrhythmia = false,
  height = 80,
  color = '#10b981', // Emerald / Cyan medical monitor
  showBpmBadge = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let x = 0;
    const width = canvas.width;
    const h = canvas.height;
    const midY = h / 2;

    // Grid background
    const drawGrid = () => {
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.08)';
      ctx.lineWidth = 1;
      const step = 15;
      for (let i = 0; i < width; i += step) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, h);
        ctx.stroke();
      }
      for (let j = 0; j < h; j += step) {
        ctx.beginPath();
        ctx.moveTo(0, j);
        ctx.lineTo(width, j);
        ctx.stroke();
      }
    };

    // Clear and draw grid initially
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, width, h);
    drawGrid();

    let cycleProgress = 0;

    const render = () => {
      // Calculate cycle speed based on Heart Rate
      // 72 bpm = 1.2 beats/sec -> cycle repeats approx every 50 frames at 60fps
      const cycleLength = Math.max(25, Math.floor(3600 / heartRate));
      cycleProgress = (cycleProgress + 1) % cycleLength;

      // P-Q-R-S-T synthesis
      let yOffset = 0;
      const norm = cycleProgress / cycleLength;

      if (norm > 0.15 && norm < 0.25) {
        // P Wave
        yOffset = -Math.sin((norm - 0.15) * 10 * Math.PI) * (h * 0.12);
      } else if (norm >= 0.28 && norm < 0.31) {
        // Q Dip
        yOffset = 4;
      } else if (norm >= 0.31 && norm < 0.36) {
        // Sharp R Peak
        const rHeight = isArrhythmia ? h * 0.46 : h * 0.40;
        yOffset = -Math.sin((norm - 0.31) * 20 * Math.PI) * rHeight;
      } else if (norm >= 0.36 && norm < 0.40) {
        // S Dip
        yOffset = 8;
      } else if (norm > 0.46 && norm < 0.62) {
        // T Wave
        yOffset = -Math.sin((norm - 0.46) * 6.25 * Math.PI) * (h * 0.18);
      }

      // Add mild organic jitter
      yOffset += (Math.random() - 0.5) * 1.5;

      const currentY = midY + yOffset;

      // Erase ahead (radar sweep effect)
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(x, 0, 16, h);

      // Redraw faint grid in erased section
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.08)';
      ctx.lineWidth = 1;
      const step = 15;
      const gridX = Math.floor(x / step) * step;
      ctx.beginPath();
      ctx.moveTo(gridX, 0);
      ctx.lineTo(gridX, h);
      ctx.stroke();

      // Draw ECG line segment
      ctx.shadowBlur = isArrhythmia ? 8 : 5;
      ctx.shadowColor = isArrhythmia ? '#ef4444' : color;
      ctx.strokeStyle = isArrhythmia ? '#f87171' : color;
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.beginPath();
      ctx.moveTo(x === 0 ? 0 : x - 1, currentY);
      ctx.lineTo(x, currentY);
      ctx.stroke();

      // Reset shadow for performance
      ctx.shadowBlur = 0;

      x = (x + 1.8) % width;
      if (x < 1.8) {
        x = 0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [heartRate, isArrhythmia, color]);

  return (
    <div className="relative rounded-2xl overflow-hidden border border-emerald-900/60 bg-slate-950 shadow-inner flex flex-col justify-center">
      <canvas
        ref={canvasRef}
        width={360}
        height={height}
        className="w-full h-full block"
      />
      {showBpmBadge && (
        <div className="absolute top-2 right-2 flex items-center gap-2 pointer-events-none">
          <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-950/80 text-emerald-300 border border-emerald-800">
            <span className={`w-1.5 h-1.5 rounded-full ${isArrhythmia ? 'bg-rose-500 animate-ping' : 'bg-emerald-400 animate-pulse'}`} />
            {isArrhythmia ? 'ARRHYTHMIA ⚠️' : 'LEAD II • ECG'}
          </span>
          <span className={`font-mono text-xs font-black px-2 py-0.5 rounded-full border ${
            isArrhythmia
              ? 'bg-rose-950/80 text-rose-300 border-rose-700 animate-bounce'
              : 'bg-slate-900/90 text-emerald-400 border-emerald-700'
          }`}>
            {heartRate} BPM
          </span>
        </div>
      )}
    </div>
  );
};
