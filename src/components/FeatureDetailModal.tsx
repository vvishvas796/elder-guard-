import React, { useState } from 'react';
import {
  X,
  AlertTriangle,
  HeartPulse,
  Compass,
  ShieldAlert,
  Bot,
  Users2,
  CheckCircle2,
  Volume2,
  MapPin,
  Pill,
  PhoneCall,
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface FeatureDetailModalProps {
  featureKey: string | null;
  onClose: () => void;
  onOpenPortal: (role: 'senior' | 'caregiver' | 'doctor') => void;
}

export const FeatureDetailModal: React.FC<FeatureDetailModalProps> = ({
  featureKey,
  onClose,
  onOpenPortal,
}) => {
  if (!featureKey) return null;

  const [simState, setSimState] = useState<any>({});

  const renderContent = () => {
    switch (featureKey) {
      case 'emergency-hub':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-900">Emergency Hub</h3>
                <p className="text-xs text-slate-500">One-tap SOS, fall detection, and emergency alerts</p>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              When an accident occurs, every second matters. Elder Guard’s Emergency Hub routes critical alerts across redundant cellular, Wi-Fi, and VoIP channels with zero manual delays.
            </p>

            <div className="bg-rose-50 p-4 rounded-2xl border border-rose-200 text-xs space-y-2">
              <div className="font-bold text-rose-950 flex items-center justify-between">
                <span>Active Safety Protocols:</span>
                <span className="text-rose-600">Sub-3 Second Dispatch</span>
              </div>
              <ul className="space-y-1.5 text-rose-900">
                <li>• 5-Second False-Alarm Buffer prevents accidental emergency calls</li>
                <li>• Automatic GPS coordinates and building floor elevation sent to paramedics</li>
                <li>• Automated phone conference bridging family caregivers directly to first responders</li>
              </ul>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                onClick={() => { onClose(); onOpenPortal('senior'); }}
                className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl"
              >
                Test in Senior Portal →
              </button>
            </div>
          </div>
        );

      case 'health-manager':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center">
                <HeartPulse className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-900">Health Manager</h3>
                <p className="text-xs text-slate-500">Medication reminders, vital tracking, and health dashboard</p>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              Eliminate medicine confusion forever. Seniors receive visual and spoken prompts for their exact prescription bottles, while vitals flow directly to their medical chart.
            </p>

            <div className="bg-teal-50 p-4 rounded-2xl border border-teal-200 text-xs space-y-2 text-teal-950">
              <div className="font-bold flex items-center justify-between">
                <span>Clinical Capabilities:</span>
                <span className="text-teal-700">Adherence Engine</span>
              </div>
              <ul className="space-y-1.5 text-teal-900">
                <li>• Color-coded pill identification with dosage instructions in plain English</li>
                <li>• Automatic Bluetooth synchronizing with Omron, Withings, and Dexcom vitals</li>
                <li>• Direct HL7 FHIR sync with hospital EMR systems for quarterly physician reviews</li>
              </ul>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                onClick={() => { onClose(); onOpenPortal('senior'); }}
                className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl"
              >
                Try Health Manager →
              </button>
            </div>
          </div>
        );

      case 'safety-intelligence':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center">
                <Compass className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-900">Safety Intelligence</h3>
                <p className="text-xs text-slate-500">Geofencing, wandering alerts, and night safety mode</p>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              Provides peace of mind without invasive cameras. Smart environmental sensors identify night wandering, prolonged inactivity, or boundary departures.
            </p>

            <div className="bg-blue-50 p-4 rounded-2xl border border-blue-200 text-xs space-y-2 text-blue-950">
              <div className="font-bold">Routine & Perimeter Protection:</div>
              <ul className="space-y-1.5 text-blue-900">
                <li>• Dynamic safe zones with friendly spoken prompts if a senior becomes disoriented</li>
                <li>• Night-time pathway illumination sensor integration to avoid trip hazards</li>
                <li>• Long-term mobility trend analysis detecting gradual changes in walking gait</li>
              </ul>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                onClick={() => { onClose(); onOpenPortal('caregiver'); }}
                className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl"
              >
                Inspect in Caregiver View →
              </button>
            </div>
          </div>
        );

      case 'scam-shield':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-900">Scam Shield</h3>
                <p className="text-xs text-slate-500">AI-assisted detection of suspicious calls and messages</p>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              Seniors lose over $3 billion annually to financial fraud. Scam Shield listens on-device to detect urgency cues, fake IRS/Medicare demands, and blocks predators before they steal.
            </p>

            <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 text-xs space-y-2 text-amber-950">
              <div className="font-bold">Fraud Defense Architecture:</div>
              <ul className="space-y-1.5 text-amber-900">
                <li>• Automatic screening and silence of unregistered high-risk toll numbers</li>
                <li>• Real-time transcript phrase matching against known elder financial exploitation templates</li>
                <li>• Instant SMS alert to designated family caregiver with audio playback capability</li>
              </ul>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                onClick={() => { onClose(); onOpenPortal('caregiver'); }}
                className="px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl"
              >
                View Scam Shield Logs →
              </button>
            </div>
          </div>
        );

      case 'ai-companion':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-900">AI Companion</h3>
                <p className="text-xs text-slate-500">Voice-first wellness check-ins, cognitive activities, and daily support</p>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              A warm, non-judgmental presence that encourages daily hydration, memory exercises, and joyful conversations that counteract social isolation.
            </p>

            <div className="bg-teal-50 p-4 rounded-2xl border border-teal-200 text-xs space-y-2 text-teal-950">
              <div className="font-bold">Wellness Engagements:</div>
              <ul className="space-y-1.5 text-teal-900">
                <li>• Friendly morning conversational check-in and cheerful weather overview</li>
                <li>• Daily cognitive stimulation with word associations, historical trivia, and puzzles</li>
                <li>• Longitudinal sentiment and speech clarity logging for cognitive decline detection</li>
              </ul>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                onClick={() => { onClose(); onOpenPortal('senior'); }}
                className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl"
              >
                Chat with AI Companion →
              </button>
            </div>
          </div>
        );

      case 'family-circle':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center">
                <Users2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-900">Family Circle</h3>
                <p className="text-xs text-slate-500">Private updates, video calls, and caregiver coordination</p>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              Connect children, grandchildren, and home healthcare aids in a single, loving private circle. Share high-res photos, voice notes, and coordinate doctor ride-alongs.
            </p>

            <div className="bg-blue-50 p-4 rounded-2xl border border-blue-200 text-xs space-y-2 text-blue-950">
              <div className="font-bold">Family Features:</div>
              <ul className="space-y-1.5 text-blue-900">
                <li>• Auto-updating photo frame on the senior's countertop tablet</li>
                <li>• Simple 1-touch high-definition video calls without meeting links or logins</li>
                <li>• Caregiver task calendar (who is bringing groceries vs. taking Eleanor to doctor)</li>
              </ul>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                onClick={() => { onClose(); onOpenPortal('caregiver'); }}
                className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl"
              >
                Open Family Feed →
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-8 animate-scaleUp">
        <button
          onClick={onClose}
          className="absolute right-5 top-5 p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {renderContent()}
      </div>
    </div>
  );
};
