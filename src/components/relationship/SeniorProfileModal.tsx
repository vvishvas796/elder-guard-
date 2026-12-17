import React, { useState } from 'react';
import {
  X,
  User,
  ShieldCheck,
  QrCode,
  Copy,
  Check,
  Share2,
  Sliders,
  Heart,
  Lock,
  Calendar,
  Phone,
  Sparkles
} from 'lucide-react';
import { IdentityRecord, SeniorCaregiverConnection, CaregiverPermissions } from '../../types';
import { RelationshipBadge } from './RelationshipBadge';
import { IdentityVerificationBadge } from './IdentityVerificationBadge';
import { ConnectionStatusBadge } from './ConnectionStatusBadge';

interface SeniorProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  seniorName?: string;
  seniorId?: string;
  identity?: IdentityRecord;
  connection?: SeniorCaregiverConnection | null;
  onOpenPermissions: () => void;
  onOpenVerification: () => void;
}

export const SeniorProfileModal: React.FC<SeniorProfileModalProps> = ({
  isOpen,
  onClose,
  seniorName = 'Eleanor Vance',
  seniorId = 'EG-SEN-48291',
  identity,
  connection,
  onOpenPermissions,
  onOpenVerification,
}) => {
  const [copiedCode, setCopiedCode] = useState(false);

  if (!isOpen) return null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(seniorId);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  const isVerified = identity?.verificationStatus === 'Verified';

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-6 animate-scaleUp">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-amber-900 text-white px-6 py-4 flex items-center justify-between border-b border-amber-700/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center font-black text-base shadow-md">
              EV
            </div>
            <div>
              <div className="font-extrabold tracking-tight text-lg font-['Outfit',sans-serif] flex items-center gap-2">
                <span>{seniorName}</span>
                <span className="text-[10px] font-mono font-bold bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded border border-amber-400/30">
                  {seniorId}
                </span>
              </div>
              <span className="text-xs text-amber-200/80 block -mt-0.5">
                Senior Patient Identity & Trusted Circle Profile
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-amber-200 hover:text-white rounded-lg hover:bg-amber-800/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Security Trust Banner */}
        <div className="bg-amber-50 px-6 py-2.5 border-b border-amber-200/80 flex items-center gap-2 text-xs text-amber-900">
          <Lock className="w-4 h-4 text-amber-700 shrink-0" />
          <span className="font-semibold">
            Your identity information is protected. Only authorized users can access connected senior information.
          </span>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {/* 1. Identity Verification Section */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-50/70 to-slate-50 border border-amber-200 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-700" />
                <span className="font-extrabold text-sm text-slate-900">
                  Government Identity Verification
                </span>
              </div>
              <IdentityVerificationBadge
                status={identity?.verificationStatus || 'Verified'}
                size="md"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs pt-1">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Full Legal Name</span>
                <span className="font-bold text-slate-900">{identity?.fullName || seniorName}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Aadhaar (Masked)</span>
                <span className="font-mono font-bold text-slate-900">{identity?.maskedAadhaar || 'XXXX XXXX 1234'}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Date of Birth</span>
                <span className="font-semibold text-slate-900">{identity?.dob || '1948-04-12'}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Gender</span>
                <span className="font-semibold text-slate-900">{identity?.gender || 'Female'}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Verification Mode</span>
                <span className="font-bold text-amber-800">Aadhaar OTP (Demo)</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Verification Date</span>
                <span className="font-semibold text-slate-900">{identity?.verifiedAt || 'Verified Active'}</span>
              </div>
            </div>

            <div className="pt-1 text-right">
              <button
                type="button"
                onClick={onOpenVerification}
                className="text-xs text-amber-800 hover:text-amber-950 font-bold underline cursor-pointer"
              >
                Re-verify Identity (Demo Flow) →
              </button>
            </div>
          </div>

          {/* 2. Senior Care Code Generator for Caregiver Connection */}
          <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-300 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <QrCode className="w-5 h-5 text-amber-700" />
                <span className="font-extrabold text-sm text-amber-950">
                  Your Senior Care Code
                </span>
              </div>
              <span className="text-[10px] font-extrabold px-2 py-0.5 bg-amber-200 text-amber-950 rounded-full">
                Share With Family
              </span>
            </div>

            <p className="text-xs text-slate-600">
              Provide this unique code to your family or caregiver so they can send a verified connection request.
            </p>

            <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-amber-300 shadow-2xs">
              <div className="font-mono text-xl font-black text-slate-950 tracking-wider">
                {seniorId}
              </div>
              <button
                type="button"
                onClick={handleCopyCode}
                className="px-3.5 py-1.5 bg-amber-400 hover:bg-amber-500 active:bg-amber-600 text-slate-950 text-xs font-black rounded-lg transition-all flex items-center gap-1.5 shadow-2xs cursor-pointer"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* 3. Connected Caregiver & Permissions Overview */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-sm text-slate-900">
                Connected Caregiver Link
              </span>
              {connection && <ConnectionStatusBadge status={connection.connectionStatus} size="sm" />}
            </div>

            {connection && connection.connectionStatus === 'Accepted' ? (
              <div className="space-y-3">
                <div className="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-black text-sm text-slate-900">
                        {connection.caregiverName}
                      </span>
                      <RelationshipBadge relationship={connection.relationship} size="sm" />
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Phone: {connection.caregiverPhone} • Identity: Verified ✓
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onOpenPermissions}
                    className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Sliders className="w-3.5 h-3.5 text-amber-700" />
                    <span>Manage Permissions</span>
                  </button>
                </div>

                {/* Active Permissions Checklist */}
                <div className="text-xs text-slate-600 bg-white p-3 rounded-xl border border-slate-200">
                  <div className="font-bold text-slate-800 mb-1">Active Caregiver Permissions:</div>
                  <div className="grid grid-cols-2 gap-1 text-[11px]">
                    <span className={connection.permissions.medicationReminders ? 'text-amber-800 font-bold' : 'text-slate-400 line-through'}>
                      {connection.permissions.medicationReminders ? '☑' : '☐'} Medication Reminders
                    </span>
                    <span className={connection.permissions.medicationAdherence ? 'text-amber-800 font-bold' : 'text-slate-400 line-through'}>
                      {connection.permissions.medicationAdherence ? '☑' : '☐'} Medication Adherence
                    </span>
                    <span className={connection.permissions.emergencyAlerts ? 'text-amber-800 font-bold' : 'text-slate-400 line-through'}>
                      {connection.permissions.emergencyAlerts ? '☑' : '☐'} Emergency Alerts
                    </span>
                    <span className={connection.permissions.healthSummary ? 'text-amber-800 font-bold' : 'text-slate-400 line-through'}>
                      {connection.permissions.healthSummary ? '☑' : '☐'} Health Summary
                    </span>
                    <span className={connection.permissions.detailedMedicalReports ? 'text-amber-800 font-bold' : 'text-slate-400 line-through'}>
                      {connection.permissions.detailedMedicalReports ? '☑' : '☐'} Detailed Medical Reports
                    </span>
                    <span className={connection.permissions.doctorInformation ? 'text-amber-800 font-bold' : 'text-slate-400 line-through'}>
                      {connection.permissions.doctorInformation ? '☑' : '☐'} Doctor Information
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-3 bg-amber-50 text-amber-950 rounded-xl border border-amber-200 text-xs">
                No active caregiver currently linked. Share your Senior Care Code above to connect your family.
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
