import React from 'react';
import { MapPin, Navigation, ShieldCheck, AlertTriangle, Battery, Signal, Compass } from 'lucide-react';
import { LiveGpsData } from '../../services/realTimeTelemetry';

interface LiveGpsMapWidgetProps {
  gps: LiveGpsData;
  onToggleBreach?: () => void;
}

export const LiveGpsMapWidget: React.FC<LiveGpsMapWidgetProps> = ({
  gps,
  onToggleBreach,
}) => {
  return (
    <div className="bg-slate-900 rounded-3xl p-5 border border-slate-800 text-white shadow-md space-y-4">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center border border-teal-500/30">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-extrabold text-sm text-white flex items-center gap-2">
              <span>Live GPS & Safe Zone Geofence</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </h3>
            <p className="text-[11px] text-slate-400">
              Real-time GNSS + Cellular Triangulation (±3.2m)
            </p>
          </div>
        </div>

        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold font-mono border flex items-center gap-1.5 ${
          gps.isInsideSafeZone
            ? 'bg-emerald-950/80 text-emerald-300 border-emerald-700'
            : 'bg-rose-950/90 text-rose-300 border-rose-600 animate-pulse'
        }`}>
          {gps.isInsideSafeZone ? (
            <>
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>INSIDE SAFE ZONE</span>
            </>
          ) : (
            <>
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>SAFE ZONE BREACH</span>
            </>
          )}
        </span>
      </div>

      {/* Interactive Map Visualizer */}
      <div className="relative h-56 rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden flex items-center justify-center">
        
        {/* Subtle Map Grid / Street Lines */}
        <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="street-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#334155" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#street-grid)" />
          {/* Main Avenue Roads */}
          <line x1="0" y1="110" x2="100%" y2="110" stroke="#0ea5e9" strokeWidth="2.5" strokeOpacity="0.4" />
          <line x1="160" y1="0" x2="160" y2="100%" stroke="#0ea5e9" strokeWidth="2" strokeOpacity="0.3" />
          <line x1="280" y1="0" x2="280" y2="100%" stroke="#0ea5e9" strokeWidth="1.5" strokeOpacity="0.25" />
        </svg>

        {/* Safe Zone Geofence Circle */}
        <div className={`absolute w-44 h-44 rounded-full border-2 border-dashed transition-all flex items-center justify-center ${
          gps.isInsideSafeZone
            ? 'border-emerald-500/60 bg-emerald-500/5'
            : 'border-rose-500/70 bg-rose-500/10'
        }`}>
          <span className="text-[9px] font-mono tracking-widest text-emerald-400/80 uppercase">
            250m Safe Radius
          </span>
        </div>

        {/* Home Center Anchor */}
        <div className="absolute flex flex-col items-center pointer-events-none">
          <div className="w-5 h-5 rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center text-[8px] font-bold text-slate-300">
            🏠
          </div>
          <span className="text-[8px] text-slate-400 font-mono mt-0.5">Residence</span>
        </div>

        {/* Senior's Position Pin (animated sonar beacon) */}
        <div
          className={`absolute flex flex-col items-center transition-all duration-700 ${
            gps.isInsideSafeZone ? 'translate-x-6 -translate-y-4' : 'translate-x-24 -translate-y-16'
          }`}
        >
          <div className="relative flex items-center justify-center">
            <span className={`absolute w-8 h-8 rounded-full animate-ping ${
              gps.isInsideSafeZone ? 'bg-teal-400/50' : 'bg-rose-500/60'
            }`} />
            <div className={`w-9 h-9 rounded-2xl flex items-center justify-center text-white shadow-lg border-2 ${
              gps.isInsideSafeZone ? 'bg-teal-600 border-teal-300' : 'bg-rose-600 border-rose-300'
            }`}>
              <MapPin className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-1 px-2 py-0.5 rounded-full bg-slate-900/90 border border-slate-700 text-[10px] font-black text-white whitespace-nowrap shadow-md">
            Eleanor Vance • {gps.speedKmh} km/h
          </div>
        </div>

        {/* Bottom Coordinates HUD Overlay */}
        <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-[10px] font-mono text-slate-400">
          <span>Lat: {gps.latitude.toFixed(6)}° N</span>
          <span>Lng: {gps.longitude.toFixed(6)}° E</span>
          <span className="text-teal-400 font-bold">Accuracy: ±{gps.accuracyMeters}m</span>
        </div>
      </div>

      {/* Metadata Readout */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
        <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 space-y-0.5">
          <div className="text-[10px] font-mono text-slate-400">CURRENT ADDRESS</div>
          <div className="font-bold text-white text-xs truncate">{gps.address}</div>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 space-y-0.5">
          <div className="text-[10px] font-mono text-slate-400">SMARTBAND TELEMETRY</div>
          <div className="font-bold text-teal-400 flex items-center gap-1.5">
            <Battery className="w-3.5 h-3.5" />
            <span>{gps.batteryLevel}% Charged</span>
            <span className="text-slate-500">•</span>
            <Signal className="w-3.5 h-3.5 text-emerald-400" />
            <span>4G BLE</span>
          </div>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 col-span-2 sm:col-span-1 flex items-center justify-between">
          <div>
            <div className="text-[10px] font-mono text-slate-400">PRESENTATION DEMO</div>
            <div className="font-bold text-xs text-amber-300">Wander Alert</div>
          </div>
          {onToggleBreach && (
            <button
              onClick={onToggleBreach}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer transition-colors ${
                gps.isInsideSafeZone
                  ? 'bg-rose-600/30 hover:bg-rose-600/50 text-rose-300 border border-rose-500/50'
                  : 'bg-emerald-600/30 hover:bg-emerald-600/50 text-emerald-300 border border-emerald-500/50'
              }`}
            >
              {gps.isInsideSafeZone ? 'Trigger Breach' : 'Return Home'}
            </button>
          )}
        </div>
      </div>

    </div>
  );
};
