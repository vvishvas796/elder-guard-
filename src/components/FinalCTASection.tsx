import React from 'react';
import { Shield, ArrowRight, Sparkles, CheckCircle2, Heart } from 'lucide-react';
import { UserRole } from '../types';

interface FinalCTASectionProps {
  onOpenAuth: (role?: UserRole, isRegister?: boolean) => void;
  onNavigateSection: (sectionId: string) => void;
  seniorMode: boolean;
}

export const FinalCTASection: React.FC<FinalCTASectionProps> = ({
  onOpenAuth,
  onNavigateSection,
  seniorMode,
}) => {
  return (
    <section className="py-20 sm:py-28 bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 text-white relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-96 bg-teal-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/20 border border-teal-500/40 text-teal-300 text-xs sm:text-sm font-bold uppercase tracking-wider mb-6">
          <Sparkles className="w-4 h-4 text-teal-400" />
          Join The Future of Compassionate Care
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight font-['Outfit',sans-serif] leading-tight">
          A Safer Tomorrow Starts Today.
        </h2>

        {/* Subtitle */}
        <p className={`text-slate-300 max-w-2xl mx-auto mt-6 leading-relaxed ${
          seniorMode ? 'text-xl font-medium text-white' : 'text-base sm:text-xl'
        }`}>
          Give seniors the confidence to live independently while keeping caregivers and healthcare professionals connected.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            id="final-cta-get-started"
            onClick={() => onOpenAuth(undefined, true)}
            className="w-full sm:w-auto px-8 py-4 bg-teal-500 hover:bg-teal-400 active:bg-teal-600 text-slate-950 font-black text-lg rounded-2xl shadow-xl shadow-teal-500/20 hover:shadow-teal-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer group"
          >
            <span>Get Started</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            id="final-cta-explore"
            onClick={() => onNavigateSection('features')}
            className="w-full sm:w-auto px-7 py-4 bg-slate-800/90 hover:bg-slate-800 text-white font-bold text-lg rounded-2xl border border-slate-700 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Explore Elder Guard</span>
          </button>
        </div>

        {/* Three Guarantees */}
        <div className="mt-12 pt-10 border-t border-slate-800 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm text-slate-400 font-medium">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-teal-400" />
            <span>14-Day Free Family Trial</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-teal-400" />
            <span>No Long-Term Lock-in</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-teal-400" />
            <span>Dedicated Setup Assistance</span>
          </div>
        </div>

      </div>
    </section>
  );
};
