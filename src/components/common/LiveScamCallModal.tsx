import React, { useState, useEffect } from 'react';
import {
  PhoneCall,
  PhoneOff,
  ShieldAlert,
  Bot,
  AlertTriangle,
  CheckCircle2,
  Volume2,
  Radio,
  FileText,
  X
} from 'lucide-react';
import { ScamCallEventData } from '../../services/realTimeTelemetry';

interface LiveScamCallModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBlockCompleted?: (callData: ScamCallEventData) => void;
}

export const LiveScamCallModal: React.FC<LiveScamCallModalProps> = ({
  isOpen,
  onClose,
  onBlockCompleted,
}) => {
  const [callState, setCallState] = useState<'ringing' | 'active_screening' | 'threat_detected' | 'blocked'>('ringing');
  const [threatScore, setThreatScore] = useState(15);
  const [transcriptLines, setTranscriptLines] = useState<string[]>([]);
  const [waveformBars, setWaveformBars] = useState<number[]>([40, 60, 30, 80, 50, 90, 70, 30, 85, 45, 65, 35]);

  useEffect(() => {
    if (!isOpen) {
      setCallState('ringing');
      setThreatScore(15);
      setTranscriptLines([]);
      return;
    }

    // Auto-answer or start screening after 1.8s
    const ringTimeout = setTimeout(() => {
      setCallState('active_screening');
    }, 2000);

    return () => clearTimeout(ringTimeout);
  }, [isOpen]);

  // When active screening starts, simulate real-time transcription and threat progression
  useEffect(() => {
    if (callState !== 'active_screening') return;

    const phrases = [
      '"Good morning Mrs. Eleanor Vance. This is Federal Agent Miller from Medicare Claims & Benefits..."',
      '"Our central security system detected an unauthorized suspension on your senior prescription card..."',
      '"To immediately prevent permanent cancellation of your healthcare coverage, we require your Social Security Number and an instant $450 verification wire transfer..."',
    ];

    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx < phrases.length) {
        setTranscriptLines((prev) => [...prev, phrases[currentIdx]]);
        setThreatScore((prev) => Math.min(98, prev + 28));
        currentIdx++;
      } else {
        clearInterval(interval);
        setCallState('threat_detected');
        // Trigger auto-block 2.5s later
        setTimeout(() => {
          setCallState('blocked');
          if (onBlockCompleted) {
            onBlockCompleted({
              id: `scam-intercept-${Date.now()}`,
              callerNumber: '+1 (800) 555-0193',
              callerName: 'Flagged: "Medicare Federal Claims Dept"',
              timestamp: 'Just now',
              riskScore: 98,
              threatType: 'Impersonation & Senior Extortion Fraud',
              status: 'Intercepted & Auto-Blocked',
              transcriptSnippet: '"We require your Social Security Number and an instant $450 verification wire transfer..."',
              threatKeywords: ['social security', 'suspension', 'wire transfer', 'federal agent'],
            });
          }
        }, 2200);
      }
    }, 1800);

    // Audio waveform animation
    const waveInterval = setInterval(() => {
      setWaveformBars(Array.from({ length: 14 }, () => Math.floor(Math.random() * 80) + 15));
    }, 180);

    return () => {
      clearInterval(interval);
      clearInterval(waveInterval);
    };
  }, [callState, onBlockCompleted]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn font-['Plus_Jakarta_Sans',sans-serif]">
      <div className="relative w-full max-w-xl bg-slate-900 border-2 border-rose-500/80 rounded-3xl shadow-2xl text-white overflow-hidden">
        
        {/* Top Header Banner */}
        <div className={`p-4 px-6 flex items-center justify-between transition-colors ${
          callState === 'blocked'
            ? 'bg-emerald-950/80 border-b border-emerald-800'
            : callState === 'threat_detected'
            ? 'bg-rose-950/90 border-b border-rose-700 animate-pulse'
            : 'bg-amber-950/60 border-b border-amber-800'
        }`}>
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-white shadow-md ${
              callState === 'blocked' ? 'bg-emerald-600' : 'bg-rose-600 animate-bounce'
            }`}>
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest font-mono text-rose-300 font-bold">
                {callState === 'ringing' && 'Incoming Call • Elder Guard Screening'}
                {callState === 'active_screening' && 'Live AI Voice Pattern Analysis'}
                {callState === 'threat_detected' && 'CRITICAL SCAM DETECTED'}
                {callState === 'blocked' && 'THREAT NEUTRALIZED & BLOCKED'}
              </div>
              <div className="font-extrabold text-sm text-white">
                Elder Guard Real-Time Fraud Interceptor
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Call Info Body */}
        <div className="p-6 space-y-6">
          
          {/* Caller ID Card */}
          <div className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-rose-900/60 border border-rose-500/50 flex items-center justify-center text-rose-300">
                <PhoneCall className={`w-7 h-7 ${callState === 'ringing' ? 'animate-bounce text-rose-400' : ''}`} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-black text-white">
                    +1 (800) 555-0193
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40">
                    VOIP SPOOFED
                  </span>
                </div>
                <div className="text-xs text-rose-400 font-bold mt-0.5">
                  Caller ID: Flagged "Medicare Claims & Federal Benefits"
                </div>
                <div className="text-[11px] text-slate-400">
                  Targeted Senior: Eleanor Vance (Residence Landline/Band)
                </div>
              </div>
            </div>

            {/* AI Risk Score Gauge */}
            <div className="text-right shrink-0">
              <div className="text-[10px] font-mono text-slate-400 uppercase">AI Threat Level</div>
              <div className={`text-2xl font-black font-mono transition-all ${
                threatScore > 75 ? 'text-rose-400 scale-110' : threatScore > 40 ? 'text-amber-400' : 'text-slate-300'
              }`}>
                {threatScore}%
              </div>
              <div className="text-[10px] font-bold text-rose-400">
                {threatScore > 75 ? 'CRITICAL FRAUD' : threatScore > 40 ? 'HIGH SUSPICION' : 'EVALUATING'}
              </div>
            </div>
          </div>

          {/* Audio Waveform Stream */}
          {(callState === 'active_screening' || callState === 'threat_detected') && (
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-2">
                  <Radio className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
                  Live Audio Biometric Stream (300ms latency)
                </span>
                <span className="text-emerald-400 font-bold">ElderGuard GuardBot Listening</span>
              </div>
              
              {/* Dynamic Equalizer Bars */}
              <div className="h-12 flex items-center justify-center gap-1.5 px-4 bg-slate-900/60 rounded-xl">
                {waveformBars.map((val, idx) => (
                  <div
                    key={idx}
                    style={{ height: `${val}%` }}
                    className={`w-2 rounded-full transition-all duration-150 ${
                      threatScore > 75 ? 'bg-rose-500' : 'bg-amber-400'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Real-Time Speech-to-Text Transcript Feed */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1.5 text-slate-300 font-bold">
                <FileText className="w-3.5 h-3.5 text-amber-400" />
                Live Speech-to-Text Transcription
              </span>
              <span className="text-[10px] text-slate-500">Natural Language NLP Classifier</span>
            </div>

            <div className="min-h-[110px] max-h-40 overflow-y-auto space-y-2 text-xs leading-relaxed">
              {transcriptLines.length === 0 ? (
                <div className="text-slate-500 italic py-4 text-center">
                  Connecting to audio stream... Listening for voice patterns...
                </div>
              ) : (
                transcriptLines.map((line, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-200 animate-fadeIn"
                  >
                    <span className="text-rose-400 font-mono font-bold mr-2">[CALLER]:</span>
                    <span>
                      {line.split(' ').map((word, wIdx) => {
                        const clean = word.toLowerCase().replace(/[^a-z]/g, '');
                        const isRed = ['social', 'security', 'cancellation', 'wire', '$450', 'transfer', 'agent'].includes(clean);
                        return isRed ? (
                          <strong key={wIdx} className="text-rose-400 bg-rose-950/80 px-1 rounded font-bold">
                            {word}{' '}
                          </strong>
                        ) : (
                          <span key={wIdx}>{word} </span>
                        );
                      })}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* AI Guardian Interception Notice */}
          {callState === 'blocked' ? (
            <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/80 flex items-start gap-3 animate-fadeIn">
              <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="font-extrabold text-sm text-emerald-300">
                  Call Intercepted & Automatically Terminated
                </div>
                <p className="text-xs text-emerald-200/90 leading-relaxed">
                  Elder Guard voice agent warned the scammer, severed the audio line, blocked the number, and dispatched an instant safety notification to Daughter Sarah Vance (Caregiver).
                </p>
              </div>
            </div>
          ) : callState === 'threat_detected' ? (
            <div className="p-4 rounded-2xl bg-rose-950/80 border border-rose-500 flex items-start gap-3 animate-bounce">
              <Bot className="w-6 h-6 text-rose-300 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="font-extrabold text-sm text-rose-200">
                  Elder Guard AI Intercepting Call Now...
                </div>
                <p className="text-xs text-rose-100">
                  "Warning: Unauthorized Federal Beneficiary impersonation detected. Call is terminated."
                </p>
              </div>
            </div>
          ) : null}

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-2">
            {callState !== 'blocked' ? (
              <button
                onClick={() => {
                  setCallState('blocked');
                  if (onBlockCompleted) {
                    onBlockCompleted({
                      id: `scam-intercept-${Date.now()}`,
                      callerNumber: '+1 (800) 555-0193',
                      callerName: 'Flagged: "Medicare Federal Claims Dept"',
                      timestamp: 'Just now',
                      riskScore: 98,
                      threatType: 'Impersonation & Senior Extortion Fraud',
                      status: 'Manually Intercepted & Blocked',
                      transcriptSnippet: '"We require your Social Security Number and an instant $450 verification wire transfer..."',
                      threatKeywords: ['social security', 'suspension', 'wire transfer'],
                    });
                  }
                }}
                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-md cursor-pointer"
              >
                <PhoneOff className="w-4 h-4" />
                <span>Force Terminate & Block (+1 800-555-0193)</span>
              </button>
            ) : (
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm transition-all shadow-md cursor-pointer"
              >
                Done (Back to Dashboard)
              </button>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
