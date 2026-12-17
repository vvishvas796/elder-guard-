import React from 'react';
import { ArrowRight } from 'lucide-react';
import { UserRole } from '../types';

interface HeroSectionProps {
  onOpenAuth: (role?: UserRole, isRegister?: boolean) => void;
  onNavigateSection?: (sectionId: string) => void;
  onOpenPortal?: (role: UserRole) => void;
  seniorMode?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenAuth,
}) => {
  return (
    <section id="hero" className="relative pt-12 pb-16 sm:pt-16 sm:pb-20 bg-amber-50/40 border-b border-amber-200/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/80 border border-amber-300/80 text-amber-900 text-xs font-bold">
            <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
            <span>Compassionate Senior Care Platform</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-tight font-['Outfit',sans-serif]">
            Simple health and safety care for seniors &amp; families.
          </h1>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            ElderGuard provides easy medication tracking, daily check-ins, and direct communication between seniors, family caregivers, and physicians.
          </p>

          <div className="flex items-center justify-center pt-2">
            <button
              id="hero-get-started-btn"
              onClick={() => onOpenAuth(undefined, true)}
              className="px-8 py-3.5 text-base font-bold text-slate-950 bg-amber-400 hover:bg-amber-500 active:bg-amber-600 rounded-xl shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4 text-slate-950 stroke-[2.5]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
