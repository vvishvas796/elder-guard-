import React, { useState } from 'react';
import {
  PlusCircle,
  Clock,
  BellRing,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowDown,
  User,
  Users,
  Stethoscope,
  Shield,
  Zap,
  Activity,
  Layers
} from 'lucide-react';

interface HowItWorksSectionProps {
  seniorMode: boolean;
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({ seniorMode }) => {
  const [activeStep, setActiveStep] = useState(3);

  const steps = [
    {
      number: '1',
      title: 'Add Medicine',
      desc: 'Scan prescription label with camera or doctor syncs EMR prescription directly.',
      icon: PlusCircle,
      actor: 'Doctor / Caregiver',
    },
    {
      number: '2',
      title: 'Set Reminder',
      desc: 'Customize audio chime, spoken voice reminder, and visual pill bottle image.',
      icon: Clock,
      actor: 'Platform AI',
    },
    {
      number: '3',
      title: 'Receive Reminder',
      desc: 'Senior receives pleasant chime and spoken prompt on tablet or smartwatch.',
      icon: BellRing,
      actor: 'Senior',
    },
    {
      number: '4',
      title: 'Confirm Intake',
      desc: 'Senior taps big "Taken" button or confirms verbally to the voice assistant.',
      icon: CheckCircle2,
      actor: 'Senior',
    },
    {
      number: '5',
      title: 'Caregiver Alert if Needed',
      desc: 'If unconfirmed after 30 mins, caregiver receives friendly nudge SMS/call.',
      icon: AlertCircle,
      actor: 'Caregiver',
    },
  ];

  return (
    <section id="how-it-works" className="py-16 sm:py-24 bg-gradient-to-b from-slate-50 to-teal-50/40 relative border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Layers className="w-3.5 h-3.5 text-teal-600" />
            Seamless Daily Workflow
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-['Outfit',sans-serif]">
            Simple Care. <span className="text-teal-600">Smarter Protection.</span>
          </h2>
          <p className={`text-slate-600 mt-4 leading-relaxed ${seniorMode ? 'text-xl font-medium' : 'text-base sm:text-lg'}`}>
            Experience how Elder Guard automates medication safety and peace of mind through a graceful five-step cycle.
          </p>
        </div>

        {/* 5-Step Workflow Cards */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative z-10">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isSelected = activeStep === idx;
              return (
                <div
                  key={step.title}
                  id={`workflow-step-${idx}`}
                  onClick={() => setActiveStep(idx)}
                  className={`rounded-2xl p-5 border transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-white border-teal-500 shadow-lg ring-2 ring-teal-400/30'
                      : 'bg-white/80 border-slate-200 hover:border-teal-300 hover:bg-white'
                  }`}
                >
                  <div>
                    {/* Top Row: Number & Actor */}
                    <div className="flex items-center justify-between mb-3">
                      <span className={`w-8 h-8 rounded-xl font-black text-sm flex items-center justify-center ${
                        isSelected ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-700'
                      }`}>
                        {step.number}
                      </span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        {step.actor}
                      </span>
                    </div>

                    <div className="my-2">
                      <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center mb-2">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-base font-extrabold text-slate-900 tracking-tight font-['Outfit',sans-serif]">
                        {step.title}
                      </h3>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed mt-2">
                      {step.desc}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-teal-700">
                    <span>{isSelected ? 'Active Step' : `Step ${idx + 1}`}</span>
                    {idx < steps.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 hidden md:block text-slate-400" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Connected Ecosystem Section: Senior ↕ ELDER GUARD PLATFORM ↕ Caregiver & Doctor */}
        <div className="mt-16 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-md">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-['Outfit',sans-serif]">
              The Elder Guard 3-Way Connected Care Ecosystem
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Synchronizing senior independence, caregiver assurance, and clinical healthcare oversight in real time.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            {/* 1. Senior Node (3 cols) */}
            <div className="lg:col-span-3 bg-teal-50/80 rounded-2xl p-5 border border-teal-200 text-center flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl bg-teal-600 text-white flex items-center justify-center shadow-md mb-3">
                <User className="w-7 h-7" />
              </div>
              <h4 className="text-lg font-bold text-slate-900">SENIOR</h4>
              <p className="text-xs text-slate-600 mt-1">
                Simplified Voice & Touch Tablet, Fall Detect Sensors, Emergency SOS
              </p>
              <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-teal-800 bg-teal-100 px-2 py-0.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                Live Vitals & Intake
              </div>
            </div>

            {/* Connecting Bidirectional Arrow (1 col) */}
            <div className="lg:col-span-1 flex flex-col items-center justify-center text-teal-600">
              <div className="hidden lg:flex items-center gap-1 font-bold text-xs">
                <span>↕</span>
              </div>
              <div className="lg:hidden">
                <ArrowDown className="w-5 h-5 text-teal-600 my-1" />
              </div>
            </div>

            {/* 2. ELDER GUARD PLATFORM (4 cols) */}
            <div className="lg:col-span-4 bg-slate-900 text-white rounded-3xl p-6 border-2 border-teal-500 shadow-xl text-center relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-teal-500/20 rounded-full blur-2xl pointer-events-none" />
              
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-teal-500 to-cyan-500 text-white mx-auto flex items-center justify-center shadow-lg mb-3">
                <Shield className="w-8 h-8" />
              </div>

              <div className="text-xs font-black uppercase tracking-widest text-teal-400 mb-1">
                SECURE CLOUD HUB
              </div>
              <h4 className="text-xl sm:text-2xl font-black tracking-tight font-['Outfit',sans-serif]">
                ELDER GUARD PLATFORM
              </h4>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Autonomous AI Rule Engine, HIPAA Encrypted Telemetry, Geofence Watcher, Scam Call Interceptor & Instant Alert Dispatch.
              </p>

              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-center gap-3 text-[11px] text-teal-300 font-semibold">
                <span>99.99% Uptime</span>
                <span>•</span>
                <span>Sub-Second Latency</span>
              </div>
            </div>

            {/* Connecting Bidirectional Arrow (1 col) */}
            <div className="lg:col-span-1 flex flex-col items-center justify-center text-teal-600">
              <div className="hidden lg:flex items-center gap-1 font-bold text-xs">
                <span>↕</span>
              </div>
              <div className="lg:hidden">
                <ArrowDown className="w-5 h-5 text-teal-600 my-1" />
              </div>
            </div>

            {/* 3. Caregiver & Doctor Combined Stack (3 cols) */}
            <div className="lg:col-span-3 space-y-4">
              
              {/* Caregiver Node */}
              <div className="bg-blue-50/80 rounded-2xl p-4 border border-blue-200 flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Users className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-bold text-slate-900">CAREGIVER</div>
                  <div className="text-[11px] text-slate-600">
                    Real-time status, Missed dose alerts, Family Circle photo feed
                  </div>
                </div>
              </div>

              {/* Doctor Node */}
              <div className="bg-indigo-50/80 rounded-2xl p-4 border border-indigo-200 flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-bold text-slate-900">DOCTOR / PROVIDER</div>
                  <div className="text-[11px] text-slate-600">
                    Longitudinal adherence, vital trend telemetry, clinical reports
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
