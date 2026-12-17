import React, { useState } from 'react';
import {
  Bot,
  Activity,
  ShieldCheck,
  Sparkles,
  Info,
  Play,
  Volume2,
  AlertTriangle,
  CheckCircle,
  MessageSquare,
  ShieldAlert,
  RotateCcw
} from 'lucide-react';

interface AISectionProps {
  seniorMode: boolean;
}

export const AISection: React.FC<AISectionProps> = ({ seniorMode }) => {
  // Interactive mini simulator for AI capabilities
  const [activeSim, setActiveSim] = useState<'companion' | 'fall' | 'scam'>('companion');
  const [simStep, setSimStep] = useState(0);
  const [companionMood, setCompanionMood] = useState<'great' | 'tired' | 'pain' | null>(null);

  return (
    <section id="ai-section" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            Ethical & Compassionate Intelligence
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-['Outfit',sans-serif]">
            AI That Supports Care, <span className="text-teal-600">Not Replaces It</span>
          </h2>
          <p className={`text-slate-600 mt-4 leading-relaxed ${seniorMode ? 'text-xl font-medium' : 'text-base sm:text-lg'}`}>
            We believe in human-centered artificial intelligence. Our algorithms serve as a vigilant, friendly safety net—empowering seniors while honoring their autonomy.
          </p>
        </div>

        {/* 3 AI Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12">
          
          {/* 1. AI Fall Detection */}
          <div
            id="ai-cap-fall"
            onClick={() => setActiveSim('fall')}
            className={`p-6 sm:p-8 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between ${
              activeSim === 'fall'
                ? 'bg-rose-50/50 border-rose-400 shadow-lg ring-2 ring-rose-300/40'
                : 'bg-slate-50 hover:bg-white border-slate-200 hover:shadow-md'
            }`}
          >
            <div>
              <div className="w-14 h-14 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center mb-6">
                <Activity className="w-7 h-7" />
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight font-['Outfit',sans-serif]">
                AI Fall Detection
              </h3>
              <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
                Helps identify potential falls using supported phone or wearable sensor data.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                  <span>High-G impact & angle trajectory modeling</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                  <span>Reduces false alarms from dropped phones</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-200/60 text-xs font-bold text-rose-700">
              {activeSim === 'fall' ? '▶ Viewing Simulation Below' : 'Click to Test Fall Simulation →'}
            </div>
          </div>

          {/* 2. AI Companion */}
          <div
            id="ai-cap-companion"
            onClick={() => setActiveSim('companion')}
            className={`p-6 sm:p-8 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between ${
              activeSim === 'companion'
                ? 'bg-teal-50/50 border-teal-400 shadow-lg ring-2 ring-teal-300/40'
                : 'bg-slate-50 hover:bg-white border-slate-200 hover:shadow-md'
            }`}
          >
            <div>
              <div className="w-14 h-14 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center mb-6">
                <Bot className="w-7 h-7" />
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight font-['Outfit',sans-serif]">
                AI Companion
              </h3>
              <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
                Provides daily wellness interactions and cognitive activities.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                  <span>Gentle morning voice check-ins & trivia</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                  <span>Cognitive word games and memory stimulation</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-200/60 text-xs font-bold text-teal-700">
              {activeSim === 'companion' ? '▶ Viewing Simulation Below' : 'Click to Test Voice Companion →'}
            </div>
          </div>

          {/* 3. Safety Intelligence */}
          <div
            id="ai-cap-safety"
            onClick={() => setActiveSim('scam')}
            className={`p-6 sm:p-8 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between ${
              activeSim === 'scam'
                ? 'bg-amber-50/50 border-amber-400 shadow-lg ring-2 ring-amber-300/40'
                : 'bg-slate-50 hover:bg-white border-slate-200 hover:shadow-md'
            }`}
          >
            <div>
              <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mb-6">
                <ShieldAlert className="w-7 h-7" />
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight font-['Outfit',sans-serif]">
                Safety Intelligence
              </h3>
              <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
                Helps identify suspicious communication and potential safety concerns.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                  <span>Real-time phone scam & robocall filtering</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                  <span>Geofenced perimeter & night routine monitoring</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-200/60 text-xs font-bold text-amber-800">
              {activeSim === 'scam' ? '▶ Viewing Simulation Below' : 'Click to Test Scam Shield →'}
            </div>
          </div>

        </div>

        {/* Live Interactive AI Capability Demonstration Sandbox */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-slate-800 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-white">Live AI Feature Simulator</h4>
                <p className="text-xs text-slate-400">Test how Elder Guard’s AI assists seniors in everyday moments.</p>
              </div>
            </div>

            {/* Switch simulator buttons */}
            <div className="flex items-center gap-2 bg-slate-800 p-1 rounded-xl border border-slate-700">
              <button
                onClick={() => { setActiveSim('companion'); setCompanionMood(null); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeSim === 'companion' ? 'bg-teal-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                AI Companion
              </button>
              <button
                onClick={() => setActiveSim('fall')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeSim === 'fall' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Fall Detection
              </button>
              <button
                onClick={() => setActiveSim('scam')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeSim === 'scam' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Scam Shield
              </button>
            </div>
          </div>

          {/* Active Simulator Content */}
          <div className="mt-6">
            {activeSim === 'companion' && (
              <div className="max-w-xl mx-auto space-y-4">
                <div className="flex items-start gap-3 bg-slate-800/90 p-4 rounded-2xl border border-slate-700">
                  <div className="w-9 h-9 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-teal-300">Elder Guard AI Companion</div>
                    <div className="text-sm text-slate-200 mt-1">
                      "Good morning Eleanor! How are you feeling after waking up today?"
                    </div>
                  </div>
                </div>

                {!companionMood ? (
                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-slate-400 text-center">Select Eleanor's response:</div>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        onClick={() => setCompanionMood('great')}
                        className="p-3 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-bold text-white border border-slate-700 transition-colors"
                      >
                        😊 Feeling energetic!
                      </button>
                      <button
                        onClick={() => setCompanionMood('tired')}
                        className="p-3 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-bold text-white border border-slate-700 transition-colors"
                      >
                        🥱 Slept a bit lightly
                      </button>
                      <button
                        onClick={() => setCompanionMood('pain')}
                        className="p-3 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-bold text-white border border-slate-700 transition-colors"
                      >
                        ⚠️ Knee feels sore
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="bg-teal-950/60 border border-teal-800/80 p-4 rounded-2xl text-xs sm:text-sm text-teal-200">
                      {companionMood === 'great' && (
                        <div>
                          <strong>AI Response:</strong> "Wonderful! Your resting pulse was 72 BPM. Would you like to do a quick 3-minute morning crossword before breakfast?"
                        </div>
                      )}
                      {companionMood === 'tired' && (
                        <div>
                          <strong>AI Response:</strong> "I noticed you woke up at 3:15 AM. Let's schedule a relaxed morning walk. I've logged your sleep score for Dr. Chen."
                        </div>
                      )}
                      {companionMood === 'pain' && (
                        <div>
                          <strong>AI Response:</strong> "I'm sorry to hear that. I've logged this in your pain journal and sent a gentle notification to your daughter Sarah."
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => setCompanionMood(null)}
                      className="text-xs text-slate-400 hover:text-white flex items-center gap-1 mx-auto"
                    >
                      <RotateCcw className="w-3 h-3" /> Try another response
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeSim === 'fall' && (
              <div className="max-w-xl mx-auto space-y-4">
                <div className="bg-rose-950/50 border border-rose-800/80 p-4 rounded-2xl">
                  <div className="flex items-center gap-2 text-rose-300 font-bold text-sm mb-2">
                    <AlertTriangle className="w-4 h-4 text-rose-400" />
                    Simulated Sensor Reading: Rapid Deceleration & Ground Impact (Living Room)
                  </div>
                  <div className="text-xs text-slate-300">
                    Smart sensors detected an abrupt drop from standing position followed by 20 seconds of zero movement.
                  </div>
                </div>

                <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-slate-200">Autonomous Safety Protocol:</div>
                    <div className="text-xs text-slate-400 mt-1">1. Audio verification prompt → 2. SMS to Caregiver Sarah → 3. 911 dispatch standby</div>
                  </div>
                  <span className="px-2.5 py-1 bg-teal-500/20 text-teal-300 text-xs font-bold rounded-lg">
                    Multi-Path Ready
                  </span>
                </div>
              </div>
            )}

            {activeSim === 'scam' && (
              <div className="max-w-xl mx-auto space-y-4">
                <div className="bg-amber-950/50 border border-amber-800/80 p-4 rounded-2xl">
                  <div className="flex items-center justify-between text-amber-300 font-bold text-sm mb-2">
                    <span className="flex items-center gap-2">
                      <ShieldAlert className="w-4 h-4 text-amber-400" />
                      Incoming Call Flagged: +1 (800) 555-0193
                    </span>
                    <span className="text-xs bg-rose-900/80 text-rose-200 px-2 py-0.5 rounded font-black">
                      Risk: 98%
                    </span>
                  </div>
                  <div className="text-xs text-slate-300 italic bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                    AI Analysis: "Caller claiming to represent Medicare demanding immediate Social Security numbers for new card issuance. Known imposter template."
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs bg-slate-800 p-3 rounded-xl border border-slate-700">
                  <span className="text-slate-300">Action taken by Elder Guard Scam Shield:</span>
                  <span className="text-rose-400 font-bold">Call Blocked & Daughter Sarah Notified</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Required Mandatory Medical & Emergency Disclaimer Note */}
        <div className="mt-8 p-4 sm:p-5 rounded-2xl bg-amber-50 border border-amber-200/90 text-amber-900 flex items-start gap-3.5">
          <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm leading-relaxed">
            <strong className="font-bold">Medical Disclaimer:</strong>{' '}
            AI provides assistance and insights; it does not replace professional medical advice or emergency services. Always consult licensed healthcare providers for clinical diagnosis.
          </div>
        </div>

      </div>
    </section>
  );
};
