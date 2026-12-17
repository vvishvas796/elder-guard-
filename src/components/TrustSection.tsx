import React from 'react';
import {
  Shield,
  Heart,
  Lock,
  Radio,
  Smile,
  CheckCircle2,
  Award,
  Sparkles
} from 'lucide-react';

interface TrustSectionProps {
  seniorMode: boolean;
}

export const TrustSection: React.FC<TrustSectionProps> = ({ seniorMode }) => {
  const trustItems = [
    {
      icon: Lock,
      title: 'Secure Health Management',
      description: 'End-to-end encrypted vitals, HIPAA-compliant protocols, and patient-controlled data sharing.',
      badge: 'HIPAA Compliant',
      color: 'teal',
    },
    {
      icon: Sparkles,
      title: 'AI-Assisted Monitoring',
      description: 'Non-invasive predictive anomaly detection for vital trends, sleep irregularities, and fall risks.',
      badge: 'Continuous AI Guard',
      color: 'cyan',
    },
    {
      icon: Radio,
      title: 'Emergency Alerts',
      description: 'Sub-second multi-channel SOS routing to 911, family circles, and nearby designated emergency contacts.',
      badge: '< 3.2s Dispatch',
      color: 'rose',
    },
    {
      icon: Heart,
      title: 'Caregiver Connectivity',
      description: 'Real-time peace of mind with medication confirmations, status checks, and two-way video/audio.',
      badge: 'Real-Time Sync',
      color: 'blue',
    },
    {
      icon: Smile,
      title: 'Senior-Friendly Experience',
      description: 'Zero-confusion interface, oversized touch targets, voice-assisted guidance, and high visual contrast.',
      badge: 'Age-Inclusive Design',
      color: 'amber',
    },
  ];

  return (
    <section id="trust-section" className="py-16 sm:py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-bold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5" />
            Built for Clinical Trust & Dignity
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight font-['Outfit',sans-serif]">
            Connected Care. <span className="text-teal-400">Smarter Protection.</span>
          </h2>
          <p className={`text-slate-300 mt-4 leading-relaxed ${seniorMode ? 'text-xl font-medium' : 'text-base sm:text-lg'}`}>
            Built from the ground up with geriatric healthcare specialists, family caregivers, and seniors to deliver safety without sacrificing independence.
          </p>
        </div>

        {/* 5 Trust Indicators Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
          {trustItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                id={`trust-item-${index}`}
                className="bg-slate-800/80 hover:bg-slate-800 rounded-2xl p-5 sm:p-6 border border-slate-700/80 hover:border-teal-500/50 transition-all flex flex-col justify-between group shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-700/70 text-teal-400 group-hover:bg-teal-500/20 group-hover:text-teal-300 flex items-center justify-center transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-900/60 px-2 py-0.5 rounded border border-slate-700">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white tracking-tight mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-700/60 flex items-center gap-1.5 text-teal-400 text-xs font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Standard</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Verification Statement */}
        <div className="mt-12 p-4 sm:p-6 rounded-2xl bg-slate-800/50 border border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-300 flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">SOC-2 Type II Certified & HIPAA Ready Architecture</div>
              <div className="text-xs text-slate-400">Zero selling of personal biometric data. Complete patient privacy sovereignty.</div>
            </div>
          </div>

          <div className="text-xs font-semibold text-slate-400 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-700 shrink-0">
            256-Bit Encrypted Data Stream
          </div>
        </div>

      </div>
    </section>
  );
};
