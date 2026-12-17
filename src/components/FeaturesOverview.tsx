import React from 'react';
import { Pill, Users, Stethoscope, Shield, CheckCircle } from 'lucide-react';

export const FeaturesOverview: React.FC = () => {
  const highlights = [
    {
      icon: Pill,
      title: 'Medication Management',
      description: 'Clear, high-visibility medicine schedules with one-touch intake logging and timing confirmation.',
      points: ['Morning, afternoon, and evening slots', 'Automatic caregiver log updates', 'Gentle spoken audio reminders'],
    },
    {
      icon: Users,
      title: 'Caregiver Connectivity',
      description: 'Family members stay informed without intrusive checks, knowing immediately when doses are completed.',
      points: ['Instant dose confirmation pings', 'Custom missed-medication alerts', 'Direct voice check-in capability'],
    },
    {
      icon: Stethoscope,
      title: 'Physician Telemetry',
      description: 'Clinical adherence records and vital trends ready for routine consultations and remote care reviews.',
      points: ['30-day compliance percentages', 'Consolidated vitals history', 'Secure patient health timeline'],
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-amber-50/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-100/80 text-amber-950 text-xs font-bold uppercase tracking-wider mb-2.5 border border-amber-300">
            <Shield className="w-3.5 h-3.5 text-amber-600 stroke-[2.5]" />
            <span>Core Ecosystem</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-['Outfit',sans-serif]">
            How ElderGuard supports everyday care
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Essential tools designed with clarity and calm simplicity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl border border-amber-200/70 p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:border-amber-400 transition-all"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-4 border border-amber-200 shadow-xs">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 font-['Outfit',sans-serif]">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed">
                    {item.description}
                  </p>

                  <ul className="mt-5 space-y-2 text-xs text-slate-600 border-t border-amber-100 pt-4">
                    {item.points.map((pt, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
