import React, { useState, useEffect } from 'react';
import { Video, Mic, MicOff, VideoOff, PhoneOff, Heart, Shield, Activity, Sparkles, X, MessageSquare } from 'lucide-react';

interface CaregiverVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  seniorName?: string;
}

export const CaregiverVideoModal: React.FC<CaregiverVideoModalProps> = ({
  isOpen,
  onClose,
  seniorName = 'Eleanor Vance',
}) => {
  const [micActive, setMicActive] = useState(true);
  const [videoActive, setVideoActive] = useState(true);
  const [callDuration, setCallDuration] = useState(0);

  useEffect(() => {
    let interval: any;
    if (isOpen) {
      setCallDuration(0);
      interval = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  const formatDuration = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainder.toString().padStart(2, '0')}`;
  };

  return (
    <div
      id="caregiver-video-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        id="caregiver-video-modal-content"
        className="w-full max-w-3xl bg-slate-900 rounded-3xl shadow-2xl border border-slate-700 overflow-hidden animate-scaleUp text-white flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Video Header */}
        <div className="p-4 bg-slate-950/80 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
            <div>
              <div className="text-sm font-black flex items-center gap-2">
                <span>Private Video Check-In: {seniorName}</span>
                <span className="bg-emerald-950 text-emerald-300 border border-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  HD Encrypted
                </span>
              </div>
              <div className="text-xs text-slate-400">Duration: {formatDuration(callDuration)}</div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Canvas Simulation */}
        <div className="relative flex-1 min-h-[380px] bg-slate-950 flex items-center justify-center overflow-hidden">
          {/* Main Simulated Senior Video Feed */}
          <div className="relative w-full h-full flex items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?auto=format&fit=crop&q=80&w=800"
              alt="Eleanor Vance Video Feed"
              className="w-full h-full object-cover opacity-90"
            />

            {/* Senior Name HUD Tag */}
            <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700/80 text-xs font-bold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Eleanor Vance (Living Room)</span>
            </div>

            {/* Live Real-Time Telemetry HUD Over Video */}
            <div className="absolute top-4 right-4 bg-slate-900/85 backdrop-blur-md p-3 rounded-2xl border border-slate-700/80 text-xs space-y-1.5 hidden sm:block">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                <Activity className="w-3.5 h-3.5 text-teal-400" />
                Live Vitals Overlay
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 text-rose-400 font-bold">
                  <Heart className="w-3.5 h-3.5 fill-rose-500/20" />
                  <span>72 BPM</span>
                </div>
                <div className="text-teal-400 font-bold">BP: 120/78</div>
                <div className="text-cyan-400 font-bold">SpO2: 98%</div>
              </div>
            </div>

            {/* Picture-in-Picture (Caregiver Self View) */}
            <div className="absolute bottom-4 right-4 w-32 sm:w-40 aspect-video bg-slate-800 rounded-xl overflow-hidden border-2 border-slate-600 shadow-xl">
              {videoActive ? (
                <img
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300"
                  alt="Caregiver Sarah"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-slate-900 text-xs text-slate-400">
                  Camera Off
                </div>
              )}
              <div className="absolute bottom-1 left-1.5 text-[9px] font-bold bg-slate-950/80 px-1.5 py-0.5 rounded text-white">
                You (Sarah)
              </div>
            </div>

            {/* Closed Caption / Speech subtitle overlay */}
            <div className="absolute bottom-4 left-4 max-w-sm sm:max-w-md bg-slate-950/85 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-slate-700 text-xs text-slate-200">
              <span className="font-bold text-teal-400">Eleanor: </span>
              <span>"Hi sweetheart! I was just enjoying a cup of chamomile tea after taking my morning vitamins."</span>
            </div>
          </div>
        </div>

        {/* Video Control Bar */}
        <div className="p-4 bg-slate-950 flex items-center justify-center gap-4 border-t border-slate-800">
          <button
            onClick={() => setMicActive(!micActive)}
            className={`p-3.5 rounded-2xl font-bold transition-all ${
              micActive ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-rose-600 text-white'
            }`}
            title={micActive ? 'Mute Microphone' : 'Unmute Microphone'}
          >
            {micActive ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
          </button>

          <button
            onClick={() => setVideoActive(!videoActive)}
            className={`p-3.5 rounded-2xl font-bold transition-all ${
              videoActive ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-rose-600 text-white'
            }`}
            title={videoActive ? 'Turn Off Camera' : 'Turn On Camera'}
          >
            {videoActive ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
          </button>

          <button
            id="end-video-checkin-btn"
            onClick={onClose}
            className="px-6 py-3.5 rounded-2xl font-black text-sm bg-rose-600 hover:bg-rose-700 text-white flex items-center gap-2 shadow-lg shadow-rose-600/30 transition-all"
          >
            <PhoneOff className="w-5 h-5" />
            <span>End Call</span>
          </button>
        </div>
      </div>
    </div>
  );
};
