import React from 'react';
import {
  Pill,
  AlertCircle,
  Activity,
  HeartHandshake,
  CheckCircle2,
  XCircle,
  ArrowRight
} from 'lucide-react';

interface ProblemSectionProps {
  seniorMode: boolean;
}

export const ProblemSection: React.FC<ProblemSectionProps> = ({ seniorMode }) => {
  const problems = [
    {
      id: 'problem-meds',
      icon: Pill,
      title: 'Medication Management',
      shortDesc: 'Help seniors remember and confirm their medicines on time.',
      stat: '50%+',
      statLabel: 'of seniors miss or mismanage critical prescriptions',
      theChallenge: 'Complex dosing schedules, confusing pill bottles, and accidental double-dosing.',
      theSolution: 'Clear visual & voice reminders, smart one-tap confirmation, and caregiver alerts if missed.',
      accentColor: 'teal',
    },
    {
      id: 'problem-emergency',
      icon: AlertCircle,
      title: 'Emergency Safety',
      shortDesc: 'Provide quick access to SOS and caregiver alerts.',
      stat: '1 in 4',
      statLabel: 'seniors experience an accidental fall each year',
      theChallenge: 'Inability to reach the phone during falls or medical events, delayed emergency response.',
      theSolution: 'One-touch SOS button, AI fall detection telemetry, and instant family + 911 dispatch.',
      accentColor: 'rose',
    },
    {
      id: 'problem-health',
      icon: Activity,
      title: 'Health Monitoring',
      shortDesc: 'Keep important health information organized and accessible.',
      stat: '73%',
      statLabel: 'of chronic conditions benefit from proactive trend tracking',
      theChallenge: 'Scattered paper notes, forgotten vitals, and delayed doctor intervention until crisis.',
      theSolution: 'Continuous blood pressure, glucose, and heart trends shared seamlessly with doctors.',
      accentColor: 'blue',
    },
    {
      id: 'problem-connection',
      icon: HeartHandshake,
      title: 'Social & Family Connection',
      shortDesc: 'Help seniors stay connected with caregivers and trusted family members.',
      stat: '43%',
      statLabel: 'of seniors report feeling isolated or overwhelmed',
      theChallenge: 'Caregivers worry constantly from afar while seniors feel micro-managed or lonely.',
      theSolution: 'Shared Family Circle feed, gentle check-ins, and AI companion conversations.',
      accentColor: 'amber',
    },
  ];

  return (
    <section id="why-elder-guard" className="py-16 sm:py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-bold uppercase tracking-wider mb-3">
            Real Healthcare Challenges
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-['Outfit',sans-serif]">
            Why Elder Guard?
          </h2>
          <p className={`text-slate-600 mt-4 leading-relaxed ${seniorMode ? 'text-xl font-medium' : 'text-base sm:text-lg'}`}>
            Independent living shouldn't mean living with anxiety. We bridge the gap between senior self-reliance and compassionate family oversight.
          </p>
        </div>

        {/* 4 Problem / Solution Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {problems.map((prob) => {
            const Icon = prob.icon;
            return (
              <div
                key={prob.id}
                id={prob.id}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar: Icon & Stat */}
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-teal-50 border border-teal-100 text-teal-700 flex items-center justify-center shrink-0">
                      <Icon className="w-7 h-7" />
                    </div>

                    <div className="text-right">
                      <div className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit',sans-serif]">
                        {prob.stat}
                      </div>
                      <div className="text-[11px] font-medium text-slate-500 max-w-[140px] ml-auto">
                        {prob.statLabel}
                      </div>
                    </div>
                  </div>

                  {/* Title & Short Description */}
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight font-['Outfit',sans-serif]">
                    {prob.title}
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base font-medium mt-1 mb-5">
                    {prob.shortDesc}
                  </p>

                  {/* Problem vs Elder Guard Solution Box */}
                  <div className="space-y-3 pt-4 border-t border-slate-100">
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 bg-rose-50/70 p-3 rounded-xl border border-rose-100">
                      <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-rose-900 block mb-0.5">The Reality:</span>
                        {prob.theChallenge}
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 bg-teal-50/70 p-3 rounded-xl border border-teal-100">
                      <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-teal-900 block mb-0.5">Elder Guard Solves This:</span>
                        {prob.theSolution}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-teal-700">
                  <span>Included in Core Plan</span>
                  <div className="flex items-center gap-1">
                    <span>Autonomous Protection</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
