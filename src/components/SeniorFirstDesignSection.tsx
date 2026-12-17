import React, { useState } from 'react';
import {
  Type,
  Eye,
  MousePointerClick,
  Compass,
  Mic,
  AlertTriangle,
  Brain,
  CheckCircle2,
  Sparkles,
  Heart,
  Pill,
  PhoneCall,
  Volume2
} from 'lucide-react';

interface SeniorFirstDesignProps {
  seniorMode: boolean;
  onToggleSeniorMode: () => void;
}

export const SeniorFirstDesignSection: React.FC<SeniorFirstDesignProps> = ({
  seniorMode,
  onToggleSeniorMode,
}) => {
  const [mockPillTaken, setMockPillTaken] = useState(false);
  const [voiceSpeaking, setVoiceSpeaking] = useState(false);

  const designPillars = [
    {
      icon: Type,
      title: 'Large Readable Typography',
      desc: 'Optimized 20px+ font baselines with generous line heights and zero optical clutter.',
    },
    {
      icon: Eye,
      title: 'High Contrast Color Science',
      desc: 'Tested WCAG AAA contrast ratios that stay crisp even with cataracts or low vision.',
    },
    {
      icon: MousePointerClick,
      title: 'Large Touch Targets',
      desc: 'Minimum 56px touch boundaries that prevent frustrating accidental taps with tremors.',
    },
    {
      icon: Compass,
      title: 'Simple Navigation',
      desc: 'Zero complex nested menus or hidden gestures. Everything is 1 tap away.',
    },
    {
      icon: Mic,
      title: 'Voice-First Interactions',
      desc: 'Speak naturally: "Elder Guard, did I take my blood pressure pills today?"',
    },
    {
      icon: AlertTriangle,
      title: 'Clear Emergency Actions',
      desc: 'Unmissable safety triggers equipped with generous cancellation count-downs.',
    },
    {
      icon: Brain,
      title: 'Minimal Cognitive Load',
      desc: 'Eliminates unnecessary tech jargon, cryptic icons, and confusing password prompts.',
    },
  ];

  const handleVoiceTest = () => {
    setVoiceSpeaking(true);
    setTimeout(() => {
      setVoiceSpeaking(false);
    }, 3000);
  };

  return (
    <section id="senior-first-design" className="py-16 sm:py-24 bg-slate-50 relative border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Eye className="w-3.5 h-3.5 text-teal-600" />
            Human-Centered Accessibility
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-['Outfit',sans-serif]">
            Designed for Seniors. <span className="text-teal-600">Simple for Everyone.</span>
          </h2>
          <p className={`text-slate-600 mt-4 leading-relaxed ${seniorMode ? 'text-xl font-medium' : 'text-base sm:text-lg'}`}>
            Most apps are designed for 25-year-old tech enthusiasts. Elder Guard is engineered with deep empathy for senior ergonomics, visual acuity, and motor precision.
          </p>

          {/* Interactive Senior Mode Switch in Section */}
          <div className="mt-6 flex items-center justify-center">
            <button
              onClick={onToggleSeniorMode}
              className={`px-5 py-2.5 rounded-2xl text-sm font-bold flex items-center gap-2 transition-all cursor-pointer shadow-sm ${
                seniorMode
                  ? 'bg-amber-500 text-white shadow-amber-500/30 ring-4 ring-amber-300'
                  : 'bg-white text-slate-800 border border-slate-300 hover:bg-slate-100'
              }`}
            >
              <Eye className="w-4 h-4" />
              <span>{seniorMode ? '✓ Senior High-Contrast Mode Active (Click to Reset)' : 'Test High-Contrast Senior Mode'}</span>
            </button>
          </div>
        </div>

        {/* 2-Column: Features list on left, Mobile Senior Dashboard Mockup on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: 7 Design Pillars */}
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {designPillars.map((pillar, i) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    id={`pillar-${i}`}
                    className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs hover:border-teal-400 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 tracking-tight">
                          {pillar.title}
                        </h4>
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Accessibility Guarantee */}
            <div className="bg-teal-50/70 border border-teal-200 rounded-2xl p-4 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" />
              <div className="text-xs text-teal-900 font-medium">
                Tested with over 450 seniors across ages 65–94 for immediate intuitive comprehension.
              </div>
            </div>
          </div>

          {/* Right Column: Beautiful Mobile Senior Dashboard Mockup */}
          <div className="lg:col-span-5">
            <div className="max-w-xs sm:max-w-sm mx-auto bg-slate-900 p-3 rounded-[36px] shadow-2xl border-4 border-slate-800">
              
              {/* Phone Speaker & Notch */}
              <div className="w-24 h-4 bg-slate-800 rounded-full mx-auto mb-2 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-slate-900" />
              </div>

              {/* Mobile Screen Container */}
              <div className={`rounded-[28px] overflow-hidden p-4 space-y-3 transition-colors ${
                seniorMode ? 'bg-amber-50 text-slate-950 font-bold' : 'bg-slate-100 text-slate-900'
              }`}>
                
                {/* Senior Greeting & Date */}
                <div className="flex items-center justify-between pb-1">
                  <div>
                    <div className="text-xs font-semibold text-slate-500">Tuesday, August 18</div>
                    <div className="text-lg font-black text-slate-900">Hello Eleanor!</div>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-teal-600 text-white font-black flex items-center justify-center text-sm shadow-xs">
                    EV
                  </div>
                </div>

                {/* Big Voice Assistant Banner */}
                <button
                  id="senior-mock-voice-btn"
                  onClick={handleVoiceTest}
                  className="w-full bg-white p-3 rounded-2xl border border-teal-200 shadow-xs flex items-center justify-between hover:bg-teal-50/50 transition-all text-left"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center">
                      <Mic className={`w-5 h-5 ${voiceSpeaking ? 'animate-pulse text-amber-300' : ''}`} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-teal-800">Talk to Elder Guard</div>
                      <div className="text-[11px] text-slate-500 font-medium">
                        {voiceSpeaking ? '“Listening... How are you feeling?”' : 'Tap to ask anything by voice'}
                      </div>
                    </div>
                  </div>
                  <Volume2 className="w-4 h-4 text-teal-600" />
                </button>

                {/* Big Medication Touch Target */}
                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                      <Pill className="w-3.5 h-3.5 text-teal-600" />
                      Morning Medicine
                    </span>
                    <span className="text-[11px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded">
                      8:00 AM
                    </span>
                  </div>

                  <div className="text-base font-black text-slate-900">
                    Lisinopril 10mg
                  </div>
                  <div className="text-xs text-slate-500">1 white round pill with water</div>

                  <button
                    id="senior-mock-take-med-btn"
                    onClick={() => setMockPillTaken(!mockPillTaken)}
                    className={`w-full py-3.5 rounded-xl font-black text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md ${
                      mockPillTaken
                        ? 'bg-teal-600 text-white ring-2 ring-teal-300'
                        : 'bg-teal-700 hover:bg-teal-800 text-white'
                    }`}
                  >
                    <CheckCircle2 className="w-5 h-5" />
                    <span>{mockPillTaken ? 'I Took This Medicine ✓' : 'TAP HERE: I Took This'}</span>
                  </button>
                </div>

                {/* Big Family Call Target */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    id="senior-mock-call-sarah"
                    className="p-3 bg-white hover:bg-blue-50 rounded-2xl border border-slate-200 shadow-xs flex flex-col items-center justify-center text-center cursor-pointer"
                  >
                    <PhoneCall className="w-5 h-5 text-blue-600 mb-1" />
                    <span className="text-xs font-bold text-slate-900">Call Sarah</span>
                    <span className="text-[10px] text-slate-500">Daughter</span>
                  </button>

                  <button
                    id="senior-mock-vitals-btn"
                    className="p-3 bg-white hover:bg-teal-50 rounded-2xl border border-slate-200 shadow-xs flex flex-col items-center justify-center text-center cursor-pointer"
                  >
                    <Heart className="w-5 h-5 text-rose-500 mb-1" />
                    <span className="text-xs font-bold text-slate-900">My Vitals</span>
                    <span className="text-[10px] text-teal-600 font-semibold">72 BPM • Good</span>
                  </button>
                </div>

                {/* Big Routine Check-In Target */}
                <div className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-black text-xs uppercase tracking-wider rounded-2xl shadow-md flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-200" />
                  <span>Daily Morning Routine: Completed ✓</span>
                </div>

              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
