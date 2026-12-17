import React, { useState } from 'react';
import {
  PhoneCall,
  AlertTriangle,
  HeartPulse,
  Compass,
  RotateCcw,
  Sparkles,
  ChevronUp,
  ChevronDown,
  Activity,
  CheckCircle2,
  Server
} from 'lucide-react';
import { realTimeTelemetry } from '../../services/realTimeTelemetry';

interface DemoPitchToolbarProps {
  onTriggerScam: () => void;
  onTriggerFall: () => void;
  onShowToast: (msg: string) => void;
}

export const DemoPitchToolbar: React.FC<DemoPitchToolbarProps> = ({
  onTriggerScam,
  onTriggerFall,
  onShowToast,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isArrhythmia, setIsArrhythmia] = useState(false);
  const [isBreach, setIsBreach] = useState(false);

  const handleToggleArrhythmia = () => {
    const nextState = realTimeTelemetry.toggleArrhythmiaSimulation();
    setIsArrhythmia(nextState);
    onShowToast(
      nextState
        ? '⚠️ Arrhythmia & BP Spike (154/92 mmHg) injected into telemetry stream!'
        : '✓ Heart rhythm returned to normal sinus rhythm (72 BPM).'
    );
  };

  const handleToggleBreach = () => {
    const nextState = realTimeTelemetry.toggleSafeZoneBreach();
    setIsBreach(nextState);
    onShowToast(
      nextState
        ? '⚠️ Safe Zone Breach simulated: Eleanor has exited 250m home perimeter!'
        : '✓ Senior returned safely inside home geofence.'
    );
  };

  const handleReset = () => {
    realTimeTelemetry.resetAllToBaseline();
    setIsArrhythmia(false);
    setIsBreach(false);
    onShowToast('✓ All demo scenarios reset to baseline healthy state.');
  };

  const isBackend = realTimeTelemetry.isBackendConnected();

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 font-['Plus_Jakarta_Sans',sans-serif] max-w-4xl w-[95%]">
      <div className="bg-slate-950/95 border-2 border-amber-400/90 rounded-2xl shadow-2xl backdrop-blur-md text-white p-3 sm:p-4">
        
        {/* Top Control Bar / Summary */}
        <div className="flex items-center justify-between gap-3">
          
          <div className="flex items-center gap-2.5">
            <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-extrabold text-xs sm:text-sm text-amber-300 font-['Outfit',sans-serif] tracking-wide uppercase flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Presentation Pitch Controls</span>
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-300">
                <Server className="w-3 h-3 text-emerald-400" />
                <span>{isBackend ? 'FastAPI @ 127.0.0.1:8000' : 'Real-Time Stream Engine (10Hz)'}</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 flex items-center gap-1 cursor-pointer transition-colors"
            >
              <span>{isExpanded ? 'Hide Triggers' : 'Live Pitch Triggers'}</span>
              {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
            </button>
          </div>

        </div>

        {/* Expandable Live Presentation Triggers */}
        {isExpanded && (
          <div className="mt-3 pt-3 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-5 gap-2 animate-fadeIn text-xs">
            
            {/* 1. Simulate Scam Call */}
            <button
              id="pitch-trigger-scam"
              onClick={onTriggerScam}
              className="p-2.5 rounded-xl bg-gradient-to-r from-rose-900/60 to-rose-800/80 hover:from-rose-800 hover:to-rose-700 border border-rose-500/60 font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer shadow-sm text-center"
            >
              <PhoneCall className="w-4 h-4 text-rose-300 animate-bounce" />
              <span className="text-[11px] text-white">Simulate Scam Call</span>
              <span className="text-[9px] text-rose-300/80 font-mono">Live Voice AI</span>
            </button>

            {/* 2. Simulate Fall Impact */}
            <button
              id="pitch-trigger-fall"
              onClick={onTriggerFall}
              className="p-2.5 rounded-xl bg-gradient-to-r from-amber-900/60 to-amber-800/80 hover:from-amber-800 hover:to-amber-700 border border-amber-500/60 font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer shadow-sm text-center"
            >
              <AlertTriangle className="w-4 h-4 text-amber-300 animate-pulse" />
              <span className="text-[11px] text-white">Simulate Fall Impact</span>
              <span className="text-[9px] text-amber-300/80 font-mono">3.8G Sensor Shock</span>
            </button>

            {/* 3. Arrhythmia / BP Spike */}
            <button
              id="pitch-trigger-arrhythmia"
              onClick={handleToggleArrhythmia}
              className={`p-2.5 rounded-xl border font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer shadow-sm text-center ${
                isArrhythmia
                  ? 'bg-rose-600 text-white border-rose-400 animate-pulse'
                  : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-700'
              }`}
            >
              <HeartPulse className="w-4 h-4 text-emerald-400" />
              <span className="text-[11px]">{isArrhythmia ? 'Arrhythmia Active' : 'Trigger BP Spike'}</span>
              <span className="text-[9px] text-slate-400 font-mono">154/92 mmHg</span>
            </button>

            {/* 4. Wander / Safe Zone Breach */}
            <button
              id="pitch-trigger-geofence"
              onClick={handleToggleBreach}
              className={`p-2.5 rounded-xl border font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer shadow-sm text-center ${
                isBreach
                  ? 'bg-amber-600 text-white border-amber-400 animate-pulse'
                  : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-700'
              }`}
            >
              <Compass className="w-4 h-4 text-teal-400" />
              <span className="text-[11px]">{isBreach ? 'Breach Active' : 'Simulate Wander'}</span>
              <span className="text-[9px] text-slate-400 font-mono">Outside 250m</span>
            </button>

            {/* 5. Reset to Baseline */}
            <button
              id="pitch-trigger-reset"
              onClick={handleReset}
              className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer shadow-sm text-center col-span-2 sm:col-span-1"
            >
              <RotateCcw className="w-4 h-4 text-slate-300" />
              <span className="text-[11px] text-slate-200">Reset Scenarios</span>
              <span className="text-[9px] text-slate-400 font-mono">Healthy Normal</span>
            </button>

          </div>
        )}

      </div>
    </div>
  );
};
