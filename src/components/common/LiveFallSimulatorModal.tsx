import React, { useState, useEffect } from 'react';
import {
  AlertTriangle,
  MapPin,
  Clock,
  PhoneCall,
  CheckCircle2,
  X,
  Shield,
  Activity
} from 'lucide-react';
import { FallAlertEventData } from '../../services/realTimeTelemetry';

interface LiveFallSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onResolved?: (alert: FallAlertEventData, wasFalseAlarm: boolean) => void;
}

export const LiveFallSimulatorModal: React.FC<LiveFallSimulatorModalProps> = ({
  isOpen,
  onClose,
  onResolved,
}) => {
  const [countdown, setCountdown] = useState(15);
  const [isDispatched, setIsDispatched] = useState(false);
  const [isFalseAlarm, setIsFalseAlarm] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setCountdown(15);
      setIsDispatched(false);
      setIsFalseAlarm(false);
      return;
    }

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsDispatched(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen]);

  const handleCancelFalseAlarm = () => {
    setIsFalseAlarm(true);
    setTimeout(() => {
      if (onResolved) {
        onResolved(
          {
            id: `fall-${Date.now()}`,
            impactG: 3.8,
            location: 'Home - Living Room',
            timestamp: 'Just now',
            seniorName: 'Eleanor Vance',
            countdownSeconds: 0,
            status: 'cancelled',
          },
          true
        );
      }
      onClose();
    }, 1000);
  };

  const handleDispatchNow = () => {
    setIsDispatched(true);
    if (onResolved) {
      onResolved(
        {
          id: `fall-${Date.now()}`,
          impactG: 3.8,
          location: 'Home - Living Room',
          timestamp: 'Just now',
          seniorName: 'Eleanor Vance',
          countdownSeconds: 0,
          status: 'dispatched',
        },
        false
      );
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn font-['Plus_Jakarta_Sans',sans-serif]">
      <div className="relative w-full max-w-lg bg-slate-900 border-2 border-rose-500 rounded-3xl shadow-2xl text-white overflow-hidden animate-scaleUp">
        
        {/* Siren Header */}
        <div className="p-5 bg-gradient-to-r from-rose-700 via-red-600 to-rose-700 text-white flex items-center justify-between animate-pulse">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 animate-bounce" />
            </div>
            <div>
              <div className="text-[10px] uppercase font-mono tracking-widest font-black text-rose-200">
                🚨 ACCELEROMETER HIGH-G SHOCK DETECTED
              </div>
              <h2 className="text-xl font-black font-['Outfit',sans-serif]">
                Fall Detected: Eleanor Vance
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-black/20 hover:bg-black/30 text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          
          {/* Siren Countdown HUD */}
          {!isDispatched && !isFalseAlarm && (
            <div className="p-5 rounded-2xl bg-rose-950/50 border border-rose-500/60 text-center space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-rose-300 font-bold">
                Automatic Emergency Broadcast Countdown
              </div>
              <div className="text-5xl font-black font-mono text-rose-400 tracking-wider">
                00:{countdown < 10 ? `0${countdown}` : countdown}
              </div>
              <p className="text-xs text-slate-300">
                Eleanor, are you okay? If you do not tap "I'm OK", emergency services and Daughter Sarah will be called automatically.
              </p>
            </div>
          )}

          {/* Telemetry Sensor Readout */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-slate-400 font-mono text-[10px]">IMU KINETIC IMPACT</div>
              <div className="text-base font-black text-rose-400 font-mono">3.8 G Impact</div>
              <div className="text-[10px] text-slate-500">Horizontal drop detected</div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-slate-400 font-mono text-[10px]">LOCATION (BLE BEACON)</div>
              <div className="text-base font-black text-white truncate">Home (Living Room)</div>
              <div className="text-[10px] text-slate-500">Beacon accuracy ±1.5m</div>
            </div>
          </div>

          {/* If Dispatched Status */}
          {isDispatched && (
            <div className="p-4 rounded-2xl bg-rose-950 border border-rose-500 text-rose-200 text-xs space-y-2 animate-fadeIn">
              <div className="font-extrabold text-sm text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400 animate-ping" />
                Emergency Line Active • EMS Alert Dispatched
              </div>
              <p>
                1. GPS Coordinates (24 Oak Ridge Lane) broadcasted to 911 dispatch.<br />
                2. Auto-dialing Daughter Sarah Vance (+91 94432 10987)...<br />
                3. Speakerphone on Eleanor's smartband activated for two-way audio.
              </p>
            </div>
          )}

          {isFalseAlarm && (
            <div className="p-4 rounded-2xl bg-emerald-950 border border-emerald-500 text-emerald-200 text-xs flex items-center gap-3 animate-fadeIn">
              <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
              <div>
                <div className="font-bold text-sm text-white">False Alarm Confirmed</div>
                <div>Alert cancelled. A peaceful status note was logged to Caregiver feed.</div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            {!isDispatched && !isFalseAlarm && (
              <>
                <button
                  onClick={handleCancelFalseAlarm}
                  className="w-full sm:flex-1 py-3.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-extrabold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer border border-slate-700"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>I'm OK (False Alarm)</span>
                </button>

                <button
                  onClick={handleDispatchNow}
                  className="w-full sm:flex-1 py-3.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-black text-sm flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4 animate-bounce" />
                  <span>Call 911 & Sarah Now</span>
                </button>
              </>
            )}

            {(isDispatched || isFalseAlarm) && (
              <button
                onClick={onClose}
                className="w-full py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-extrabold text-sm transition-all cursor-pointer"
              >
                Close Window
              </button>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
