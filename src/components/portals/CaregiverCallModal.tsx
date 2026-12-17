import React, { useState, useEffect } from 'react';
import { PhoneCall, PhoneOff, Mic, MicOff, Volume2, VolumeX, Heart, Shield, Activity, X, Sparkles } from 'lucide-react';

interface CaregiverCallModalProps {
  isOpen: boolean;
  onClose: () => void;
  seniorName?: string;
}

export const CaregiverCallModal: React.FC<CaregiverCallModalProps> = ({
  isOpen,
  onClose,
  seniorName = 'Eleanor Vance',
}) => {
  const [callStatus, setCallStatus] = useState<'connecting' | 'connected'>('connecting');
  const [callDuration, setCallDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaker, setIsSpeaker] = useState(true);

  useEffect(() => {
    let timer: any;
    let durationTimer: any;
    if (isOpen) {
      setCallStatus('connecting');
      setCallDuration(0);
      timer = setTimeout(() => {
        setCallStatus('connected');
      }, 1500);

      durationTimer = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      clearTimeout(timer);
      clearInterval(durationTimer);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const formatDuration = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainder.toString().padStart(2, '0')}`;
  };

  return (
    <div
      id="caregiver-call-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        id="caregiver-call-modal-content"
        className="w-full max-w-sm bg-gradient-to-b from-slate-900 to-indigo-950 rounded-3xl shadow-2xl border border-slate-700 overflow-hidden animate-scaleUp text-white p-6 flex flex-col items-center text-center space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="w-full flex justify-between items-center text-xs text-slate-400">
          <span className="flex items-center gap-1.5 text-teal-400 font-bold">
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping" />
            Elder Guard Secure Audio Line
          </span>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Avatar & Pulse */}
        <div className="relative my-2">
          <div className="w-24 h-24 rounded-3xl bg-teal-600/30 border-2 border-teal-400/40 flex items-center justify-center text-3xl font-black text-white shadow-2xl relative z-10">
            EV
          </div>
          {callStatus === 'connected' && (
            <div className="absolute inset-0 -m-3 rounded-3xl border-2 border-teal-500/30 animate-ping pointer-events-none" />
          )}
        </div>

        {/* Contact Info */}
        <div className="space-y-1">
          <h3 className="text-xl font-black font-['Outfit',sans-serif]">{seniorName}</h3>
          <p className="text-xs text-slate-400 font-medium">Mother • Living Room Station</p>
          <div className="pt-1 text-sm font-bold text-teal-400">
            {callStatus === 'connecting' ? 'Connecting satellite audio line...' : `In Call • ${formatDuration(callDuration)}`}
          </div>
        </div>

        {/* Telemetry Capsule */}
        <div className="w-full bg-slate-800/80 rounded-2xl p-3 border border-slate-700/80 flex items-center justify-around text-xs">
          <div className="text-center">
            <div className="text-[10px] text-slate-400">Pulse</div>
            <div className="font-bold text-rose-400">72 BPM</div>
          </div>
          <div className="h-6 w-px bg-slate-700" />
          <div className="text-center">
            <div className="text-[10px] text-slate-400">BP</div>
            <div className="font-bold text-teal-400">120/78</div>
          </div>
          <div className="h-6 w-px bg-slate-700" />
          <div className="text-center">
            <div className="text-[10px] text-slate-400">Band Battery</div>
            <div className="font-bold text-emerald-400">88%</div>
          </div>
        </div>

        {/* Live Audio Transcript Preview */}
        {callStatus === 'connected' && (
          <div className="w-full bg-slate-900/90 rounded-xl p-3 border border-slate-800 text-[11px] text-slate-300 italic text-left">
            <span className="font-bold text-teal-300 not-italic">Eleanor: </span>
            "Hello Sarah, darling! Yes, I just sat down with my morning tea. Lisinopril is taken!"
          </div>
        )}

        {/* Control Buttons */}
        <div className="w-full flex items-center justify-center gap-4 pt-2">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`p-4 rounded-2xl font-bold transition-all ${
              isMuted ? 'bg-rose-600 text-white' : 'bg-slate-800 hover:bg-slate-700 text-white'
            }`}
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>

          <button
            id="end-audio-call-btn"
            onClick={onClose}
            className="p-4 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white shadow-lg shadow-rose-600/30 transition-all cursor-pointer"
            title="End Call"
          >
            <PhoneOff className="w-6 h-6" />
          </button>

          <button
            onClick={() => setIsSpeaker(!isSpeaker)}
            className={`p-4 rounded-2xl font-bold transition-all ${
              isSpeaker ? 'bg-teal-600 text-white' : 'bg-slate-800 hover:bg-slate-700 text-white'
            }`}
            title={isSpeaker ? 'Speaker On' : 'Speaker Off'}
          >
            {isSpeaker ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </div>
  );
};
