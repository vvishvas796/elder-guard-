import React from 'react';
import {
  Heart,
  Users,
  Stethoscope,
  Pill,
  Activity,
  Bell,
  FileText,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { UserRole } from '../types';

interface RoleSelectionSectionProps {
  onOpenAuth: (role?: UserRole, isRegister?: boolean) => void;
  onOpenPortal: (role: UserRole) => void;
  seniorMode?: boolean;
}

export const RoleSelectionSection: React.FC<RoleSelectionSectionProps> = ({
  onOpenAuth,
  onOpenPortal,
}) => {
  return (
    <section id="role-selection" className="py-12 sm:py-16 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-100/90 text-amber-950 text-xs font-bold uppercase tracking-wider mb-2.5 border border-amber-300">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-600 stroke-[2.5]" />
            <span>Select Your Access Role</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-['Outfit',sans-serif]">
            Choose your portal
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Access tailored tools for seniors, family caregivers, and physicians.
          </p>
        </div>

        {/* 3 Golden Themed Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          
          {/* 1. Senior / User */}
          <div
            id="role-card-senior"
            className="bg-amber-50/40 rounded-2xl border border-amber-200/80 hover:border-amber-400 p-6 sm:p-7 flex flex-col justify-between transition-all shadow-xs"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-5 shadow-xs border border-amber-200">
                <Heart className="w-6 h-6 fill-amber-300/60" />
              </div>

              <h3 className="text-xl font-bold text-slate-900 font-['Outfit',sans-serif]">
                Senior / Resident
              </h3>

              <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed">
                Large, easy-to-read tablet dashboard for daily medications, one-touch caregiver calls, and vitals.
              </p>

              <div className="mt-5 pt-4 border-t border-amber-200/60 space-y-2 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <Pill className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>Scheduled medication reminders</span>
                </div>
                <div className="flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>Daily vitals & wellness tracker</span>
                </div>
                <div className="flex items-center gap-2">
                  <Heart className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>One-tap family connection</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-amber-200/60 space-y-2">
              <button
                id="role-senior-demo-btn"
                onClick={() => onOpenPortal('senior')}
                className="w-full py-2.5 px-4 bg-amber-400 hover:bg-amber-500 active:bg-amber-600 text-slate-950 font-bold text-xs sm:text-sm rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <span>Open Senior Tablet</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>

              <button
                id="role-senior-login-btn"
                onClick={() => onOpenAuth('senior', false)}
                className="w-full py-2 px-3 text-xs font-semibold text-amber-900 hover:text-amber-950 transition-colors cursor-pointer text-center"
              >
                Senior Account Login
              </button>
            </div>
          </div>

          {/* 2. Caregiver */}
          <div
            id="role-card-caregiver"
            className="bg-amber-50/40 rounded-2xl border border-amber-200/80 hover:border-amber-400 p-6 sm:p-7 flex flex-col justify-between transition-all shadow-xs"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-5 shadow-xs border border-amber-200">
                <Users className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold text-slate-900 font-['Outfit',sans-serif]">
                Family Caregiver
              </h3>

              <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed">
                Stay updated on medication intake, receive missed-dose alerts, and send direct reminders.
              </p>

              <div className="mt-5 pt-4 border-t border-amber-200/60 space-y-2 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <Bell className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>Real-time dose intake notifications</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>Missed medication alerts to senior</span>
                </div>
                <div className="flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>Daily routine & vitals monitoring</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-amber-200/60 space-y-2">
              <button
                id="role-caregiver-demo-btn"
                onClick={() => onOpenPortal('caregiver')}
                className="w-full py-2.5 px-4 bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-slate-950 font-bold text-xs sm:text-sm rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <span>Open Caregiver Portal</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>

              <button
                id="role-caregiver-login-btn"
                onClick={() => onOpenAuth('caregiver', false)}
                className="w-full py-2 px-3 text-xs font-semibold text-amber-900 hover:text-amber-950 transition-colors cursor-pointer text-center"
              >
                Caregiver Account Login
              </button>
            </div>
          </div>

          {/* 3. Doctor / Physician */}
          <div
            id="role-card-doctor"
            className="bg-amber-50/40 rounded-2xl border border-amber-200/80 hover:border-amber-400 p-6 sm:p-7 flex flex-col justify-between transition-all shadow-xs"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-5 shadow-xs border border-amber-200">
                <Stethoscope className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold text-slate-900 font-['Outfit',sans-serif]">
                Physician / Doctor
              </h3>

              <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed">
                Review patient adherence rates, vitals trends, and clinical history for timely medical care.
              </p>

              <div className="mt-5 pt-4 border-t border-amber-200/60 space-y-2 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>30-day adherence & telemetry</span>
                </div>
                <div className="flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>Vitals summaries & clinical notes</span>
                </div>
                <div className="flex items-center gap-2">
                  <Stethoscope className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>Patient cohort management</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-amber-200/60 space-y-2">
              <button
                id="role-doctor-demo-btn"
                onClick={() => onOpenPortal('doctor')}
                className="w-full py-2.5 px-4 bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-slate-950 font-bold text-xs sm:text-sm rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <span>Open Doctor Clinical View</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>

              <button
                id="role-doctor-login-btn"
                onClick={() => onOpenAuth('doctor', false)}
                className="w-full py-2 px-3 text-xs font-semibold text-amber-900 hover:text-amber-950 transition-colors cursor-pointer text-center"
              >
                Physician Account Login
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
