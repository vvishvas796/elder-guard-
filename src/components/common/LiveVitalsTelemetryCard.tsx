import React, { useEffect, useState } from 'react';
import {
  Heart,
  Activity,
  Wind,
  Droplet,
  Footprints,
  Moon,
  ShieldCheck,
  Battery,
  Radio,
  AlertTriangle
} from 'lucide-react';
import { LiveEcgCanvas } from './LiveEcgCanvas';
import { realTimeTelemetry, LiveVitalsData } from '../../services/realTimeTelemetry';

interface LiveVitalsTelemetryCardProps {
  seniorName?: string;
  showEcg?: boolean;
  compact?: boolean;
}

export const LiveVitalsTelemetryCard: React.FC<LiveVitalsTelemetryCardProps> = ({
  seniorName = 'Eleanor Vance',
  showEcg = true,
  compact = false,
}) => {
  const [vitals, setVitals] = useState<LiveVitalsData>(realTimeTelemetry.getVitals());

  useEffect(() => {
    const unsubscribe = realTimeTelemetry.subscribeVitals((newVitals) => {
      setVitals(newVitals);
    });
    return () => unsubscribe();
  }, []);

  const isWarning = vitals.status === 'warning' || vitals.isArrhythmia;

  return (
    <div
      className={`rounded-3xl p-5 sm:p-6 border-2 transition-all shadow-md font-['Plus_Jakarta_Sans',sans-serif] ${
        isWarning
          ? 'bg-rose-50/90 border-rose-400 ring-2 ring-rose-200'
          : 'bg-white border-teal-200/90 shadow-sm'
      }`}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div
            className={`w-11 h-11 rounded-2xl flex items-center justify-center font-black border ${
              isWarning
                ? 'bg-rose-100 text-rose-700 border-rose-300 animate-bounce'
                : 'bg-teal-100 text-teal-800 border-teal-200'
            }`}
          >
            <Activity className="w-6 h-6 stroke-[2.4]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-xl font-black text-slate-900 font-['Outfit',sans-serif]">
                Live Wearable Health Telemetry
              </h2>
              <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-teal-50 text-teal-800 border border-teal-200">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-ping" />
                <span>10 Hz STREAM</span>
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Real-time biometric telemetry synced from {seniorName}'s smartband
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
            <Battery className="w-3.5 h-3.5 text-teal-600" />
            <span>{vitals.smartbandBattery}%</span>
          </span>
          <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
            <Radio className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
            <span>BLE 5.3 Active</span>
          </span>
        </div>
      </div>

      {/* Live ECG Waveform */}
      {showEcg && (
        <div className="mt-4 mb-5">
          <LiveEcgCanvas
            heartRate={vitals.heartRate}
            isArrhythmia={vitals.isArrhythmia}
            height={85}
          />
        </div>
      )}

      {/* Grid of Key Vitals */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-1">
        
        {/* Heart Rate */}
        <div className={`p-3.5 rounded-2xl border transition-all ${
          isWarning
            ? 'bg-rose-100/70 border-rose-300 text-rose-950'
            : 'bg-teal-50/50 border-teal-200 text-slate-900'
        }`}>
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-1">
            <span className="flex items-center gap-1">
              <Heart className={`w-3.5 h-3.5 ${isWarning ? 'text-rose-600 animate-ping' : 'text-rose-500 animate-pulse'}`} />
              Pulse
            </span>
            <span className="text-[10px] font-mono">BPM</span>
          </div>
          <div className="text-2xl font-black font-mono">
            {vitals.heartRate}
          </div>
          <div className="text-[10px] font-bold text-slate-500 mt-0.5">
            {isWarning ? 'Arrhythmia Spike' : 'Resting Sinus'}
          </div>
        </div>

        {/* Blood Pressure */}
        <div className={`p-3.5 rounded-2xl border transition-all ${
          isWarning
            ? 'bg-rose-100/70 border-rose-300 text-rose-950'
            : 'bg-teal-50/50 border-teal-200 text-slate-900'
        }`}>
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-1">
            <span className="flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 text-teal-600" />
              Blood Pressure
            </span>
            <span className="text-[10px] font-mono">mmHg</span>
          </div>
          <div className="text-xl sm:text-2xl font-black font-mono">
            {vitals.bloodPressureSystolic}/{vitals.bloodPressureDiastolic}
          </div>
          <div className="text-[10px] font-bold text-slate-500 mt-0.5">
            {isWarning ? 'Stage 2 Elevated' : 'Controlled / Normal'}
          </div>
        </div>

        {/* SpO2 */}
        <div className="p-3.5 rounded-2xl border bg-teal-50/50 border-teal-200 text-slate-900">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-1">
            <span className="flex items-center gap-1">
              <Wind className="w-3.5 h-3.5 text-blue-600" />
              Oxygen
            </span>
            <span className="text-[10px] font-mono">SpO2</span>
          </div>
          <div className="text-2xl font-black font-mono">
            {vitals.oxygenSaturation}%
          </div>
          <div className="text-[10px] font-bold text-slate-500 mt-0.5">
            Optimal Saturation
          </div>
        </div>

        {/* Blood Glucose */}
        <div className="p-3.5 rounded-2xl border bg-teal-50/50 border-teal-200 text-slate-900">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-1">
            <span className="flex items-center gap-1">
              <Droplet className="w-3.5 h-3.5 text-amber-600" />
              Glucose
            </span>
            <span className="text-[10px] font-mono">mg/dL</span>
          </div>
          <div className="text-2xl font-black font-mono">
            {vitals.glucose}
          </div>
          <div className="text-[10px] font-bold text-slate-500 mt-0.5">
            Fasting Normal
          </div>
        </div>

        {/* Daily Steps */}
        <div className="p-3.5 rounded-2xl border bg-teal-50/50 border-teal-200 text-slate-900">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-1">
            <span className="flex items-center gap-1">
              <Footprints className="w-3.5 h-3.5 text-indigo-600" />
              Steps
            </span>
            <span className="text-[10px] font-mono">Daily</span>
          </div>
          <div className="text-xl sm:text-2xl font-black font-mono">
            {vitals.steps.toLocaleString()}
          </div>
          <div className="text-[10px] font-bold text-slate-500 mt-0.5">
            Goal: 4,000 steps
          </div>
        </div>

        {/* Sleep & Gait */}
        <div className="p-3.5 rounded-2xl border bg-teal-50/50 border-teal-200 text-slate-900">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-1">
            <span className="flex items-center gap-1">
              <Moon className="w-3.5 h-3.5 text-violet-600" />
              Sleep
            </span>
            <span className="text-[10px] font-mono">Hours</span>
          </div>
          <div className="text-2xl font-black font-mono">
            {vitals.sleepHours}h
          </div>
          <div className="text-[10px] font-bold text-slate-500 mt-0.5">
            Deep Rest (92%)
          </div>
        </div>

      </div>

      {/* Gait & Fall Posture Status Pill */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-teal-700" />
          <span>Gait Stability Index: <strong className="font-mono text-slate-900">{vitals.gaitStability}% (Stable)</strong></span>
          <span>•</span>
          <span>Posture: <strong className="text-slate-900">{vitals.postureStatus}</strong></span>
        </div>
        <div className="text-slate-400 font-mono text-[11px] mt-1 sm:mt-0">
          Last sensor telemetry packet: {vitals.lastUpdated}
        </div>
      </div>
    </div>
  );
};
