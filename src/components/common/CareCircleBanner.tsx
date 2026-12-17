import React from 'react';
import { Heart, Users, Stethoscope, ShieldCheck, CheckCircle2, Phone, Sparkles } from 'lucide-react';
import { UserRole } from '../../types';

interface CareCircleBannerProps {
  currentRole: UserRole;
  seniorName?: string;
  seniorAge?: number;
  seniorCareCode?: string;
  seniorStatus?: string;
  caregiverName?: string;
  caregiverRelationship?: string;
  caregiverPhone?: string;
  caregiverStatus?: string;
  doctorName?: string;
  doctorHospital?: string;
  doctorLicense?: string;
  doctorSpecialty?: string;
  onOpenSeniorProfile?: () => void;
  onOpenCaregiverProfile?: () => void;
  onOpenDoctorRx?: () => void;
}

export const CareCircleBanner: React.FC<CareCircleBannerProps> = ({
  currentRole,
  seniorName = 'Eleanor Vance',
  seniorAge = 78,
  seniorCareCode = 'EG-SEN-48291',
  seniorStatus = 'Verified & Active',
  caregiverName = 'Sarah Vance',
  caregiverRelationship = 'Daughter / Primary Guardian',
  caregiverPhone = '+91 94432 10987',
  caregiverStatus = 'Aadhaar Verified',
  doctorName = 'Dr. Marcus Chen, MD',
  doctorHospital = 'Mount Sinai Geriatric Center',
  doctorLicense = 'MED-NY-849201',
  doctorSpecialty = 'Cardiology & Geriatrics',
  onOpenSeniorProfile,
  onOpenCaregiverProfile,
  onOpenDoctorRx,
}) => {
  return (
    <div className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-slate-950 shadow-md">
      {/* Title bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-200">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-slate-950 text-white flex items-center justify-center font-black">
            <Sparkles className="w-4 h-4 text-amber-400" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-black text-slate-950 font-['Outfit',sans-serif]">
              Connected Care Circle &amp; Role Identity
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Real-time synchronization across Senior, Caregiver, and Physician
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-slate-950 text-white border border-slate-800 flex items-center gap-1.5 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Active Portal: <strong className="text-amber-300 uppercase">{currentRole}</strong></span>
          </span>
        </div>
      </div>

      {/* 3 Identity Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* 1. SENIOR CARD */}
        <div
          onClick={onOpenSeniorProfile}
          className={`p-4 rounded-2xl border-2 transition-all flex flex-col justify-between ${
            currentRole === 'senior'
              ? 'bg-amber-50/80 border-slate-950 ring-2 ring-slate-950 shadow-md'
              : 'bg-slate-50/80 border-slate-300 hover:border-slate-800'
          } ${onOpenSeniorProfile ? 'cursor-pointer hover:scale-[1.01]' : ''}`}
        >
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-slate-950 text-white flex items-center justify-center">
                  <Heart className="w-4 h-4 text-rose-400 fill-rose-400/50" />
                </div>
                <span className="text-xs font-black uppercase tracking-wider text-slate-900 font-['Outfit',sans-serif]">
                  Senior (Patient)
                </span>
              </div>

              {currentRole === 'senior' ? (
                <span className="px-2 py-0.5 rounded-full bg-slate-950 text-amber-300 text-[10px] font-black tracking-wide uppercase border border-slate-800">
                  ★ YOU
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-full bg-slate-200 text-slate-800 text-[10px] font-bold">
                  Care Recipient
                </span>
              )}
            </div>

            <div className="text-base font-black text-slate-950">
              {seniorName}
            </div>

            <div className="text-xs text-slate-600 mt-1 space-y-0.5">
              <div>Age: <strong className="text-slate-900">{seniorAge} Years</strong> • Home Station</div>
              <div>Care Code: <strong className="font-mono text-slate-900 bg-white px-1.5 py-0.5 rounded border border-slate-300 text-[11px]">{seniorCareCode}</strong></div>
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-200/80 flex items-center justify-between text-[11px]">
            <span className="text-emerald-800 font-extrabold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5]" />
              <span>{seniorStatus}</span>
            </span>
            {onOpenSeniorProfile && (
              <span className="font-bold text-slate-900 underline text-[10px]">View Details</span>
            )}
          </div>
        </div>

        {/* 2. CAREGIVER CARD */}
        <div
          onClick={onOpenCaregiverProfile}
          className={`p-4 rounded-2xl border-2 transition-all flex flex-col justify-between ${
            currentRole === 'caregiver'
              ? 'bg-amber-50/80 border-slate-950 ring-2 ring-slate-950 shadow-md'
              : 'bg-slate-50/80 border-slate-300 hover:border-slate-800'
          } ${onOpenCaregiverProfile ? 'cursor-pointer hover:scale-[1.01]' : ''}`}
        >
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-slate-950 text-white flex items-center justify-center">
                  <Users className="w-4 h-4 text-amber-400" />
                </div>
                <span className="text-xs font-black uppercase tracking-wider text-slate-900 font-['Outfit',sans-serif]">
                  Caregiver (Family)
                </span>
              </div>

              {currentRole === 'caregiver' ? (
                <span className="px-2 py-0.5 rounded-full bg-slate-950 text-amber-300 text-[10px] font-black tracking-wide uppercase border border-slate-800">
                  ★ YOU
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-full bg-slate-200 text-slate-800 text-[10px] font-bold">
                  Primary Contact
                </span>
              )}
            </div>

            <div className="text-base font-black text-slate-950">
              {caregiverName}
            </div>

            <div className="text-xs text-slate-600 mt-1 space-y-0.5">
              <div>Role: <strong className="text-slate-900">{caregiverRelationship}</strong></div>
              <div>Contact: <strong className="font-mono text-slate-900">{caregiverPhone}</strong></div>
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-200/80 flex items-center justify-between text-[11px]">
            <span className="text-emerald-800 font-extrabold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5]" />
              <span>{caregiverStatus}</span>
            </span>
            {onOpenCaregiverProfile && (
              <span className="font-bold text-slate-900 underline text-[10px]">Manage</span>
            )}
          </div>
        </div>

        {/* 3. DOCTOR CARD */}
        <div
          onClick={onOpenDoctorRx}
          className={`p-4 rounded-2xl border-2 transition-all flex flex-col justify-between ${
            currentRole === 'doctor'
              ? 'bg-amber-50/80 border-slate-950 ring-2 ring-slate-950 shadow-md'
              : 'bg-slate-50/80 border-slate-300 hover:border-slate-800'
          } ${onOpenDoctorRx ? 'cursor-pointer hover:scale-[1.01]' : ''}`}
        >
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-slate-950 text-white flex items-center justify-center">
                  <Stethoscope className="w-4 h-4 text-cyan-400" />
                </div>
                <span className="text-xs font-black uppercase tracking-wider text-slate-900 font-['Outfit',sans-serif]">
                  Physician (Doctor)
                </span>
              </div>

              {currentRole === 'doctor' ? (
                <span className="px-2 py-0.5 rounded-full bg-slate-950 text-amber-300 text-[10px] font-black tracking-wide uppercase border border-slate-800">
                  ★ YOU
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-full bg-slate-200 text-slate-800 text-[10px] font-bold">
                  Attending MD
                </span>
              )}
            </div>

            <div className="text-base font-black text-slate-950">
              {doctorName}
            </div>

            <div className="text-xs text-slate-600 mt-1 space-y-0.5">
              <div>Clinic: <strong className="text-slate-900">{doctorHospital}</strong></div>
              <div>License: <strong className="font-mono text-slate-900 text-[11px]">{doctorLicense}</strong> • {doctorSpecialty}</div>
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-200/80 flex items-center justify-between text-[11px]">
            <span className="text-emerald-800 font-extrabold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5]" />
              <span>EMR &amp; Rx Synced</span>
            </span>
            {onOpenDoctorRx && (
              <span className="font-bold text-slate-900 underline text-[10px]">Inspect Rx</span>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
