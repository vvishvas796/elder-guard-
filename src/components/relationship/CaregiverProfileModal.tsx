import React from 'react';
import {
  X,
  User,
  ShieldCheck,
  Users,
  Heart,
  Lock,
  Phone,
  Calendar,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { IdentityRecord, SeniorCaregiverConnection } from '../../types';
import { RelationshipBadge } from './RelationshipBadge';
import { IdentityVerificationBadge } from './IdentityVerificationBadge';
import { ConnectionStatusBadge } from './ConnectionStatusBadge';

interface CaregiverProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  caregiverName?: string;
  caregiverId?: string;
  identity?: IdentityRecord;
  connections: SeniorCaregiverConnection[];
  onOpenConnectModal: () => void;
  onOpenVerification: () => void;
}

export const CaregiverProfileModal: React.FC<CaregiverProfileModalProps> = ({
  isOpen,
  onClose,
  caregiverName = 'Sarah Vance',
  caregiverId = 'CG-8921',
  identity,
  connections = [],
  onOpenConnectModal,
  onOpenVerification,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-6 animate-scaleUp">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-amber-900 text-white px-6 py-4 flex items-center justify-between border-b border-amber-700/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center font-black text-base shadow-md">
              SV
            </div>
            <div>
              <div className="font-extrabold tracking-tight text-lg font-['Outfit',sans-serif] flex items-center gap-2">
                <span>{caregiverName}</span>
                <span className="text-[10px] font-mono font-bold bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded border border-amber-400/30">
                  {caregiverId}
                </span>
              </div>
              <span className="text-xs text-amber-200/80 block -mt-0.5">
                Caregiver Identity & Connected Seniors Profile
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

        {/* Security Messaging */}
        <div className="bg-amber-50 px-6 py-2.5 border-b border-amber-200/80 flex items-center gap-2 text-xs text-amber-900">
          <Lock className="w-4 h-4 text-amber-700 shrink-0" />
          <span className="font-semibold">
            Your identity information is protected. Only authorized users can access connected senior information.
          </span>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {/* 1. Caregiver Government Identity Card */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-50/70 to-slate-50 border border-amber-200 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-700" />
                <span className="font-extrabold text-sm text-slate-900">
                  Caregiver Identity Verification
                </span>
              </div>
              <IdentityVerificationBadge
                status={identity?.verificationStatus || 'Verified'}
                size="md"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs pt-1">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Full Name</span>
                <span className="font-bold text-slate-900">{identity?.fullName || caregiverName}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Aadhaar (Masked)</span>
                <span className="font-mono font-bold text-slate-900">{identity?.maskedAadhaar || 'XXXX XXXX 5678'}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Mobile Number</span>
                <span className="font-mono font-bold text-slate-900">{identity?.phone || '+91 94432 10987'}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Date of Birth</span>
                <span className="font-semibold text-slate-900">{identity?.dob || '1982-09-24'}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Verification Mode</span>
                <span className="font-bold text-amber-800">Aadhaar OTP (Demo)</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Verification Status</span>
                <span className="font-semibold text-amber-800">Verified Active ✓</span>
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

          {/* 2. Connected Seniors List */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-amber-700" />
                <span className="font-extrabold text-sm text-slate-900">
                  Connected Seniors ({connections.length})
                </span>
              </div>
              <button
                type="button"
                onClick={onOpenConnectModal}
                className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
              >
                <span>+ Connect Another Senior</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {connections.map((conn) => (
                <div
                  key={conn.id}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-black text-sm text-slate-900">{conn.seniorName}</span>
                      <span className="text-[10px] font-mono font-bold bg-slate-200 text-slate-800 px-1.5 py-0.5 rounded">
                        {conn.seniorId}
                      </span>
                      <RelationshipBadge relationship={conn.relationship} size="sm" />
                    </div>
                    <div className="text-slate-500 flex items-center gap-2">
                      <span>Senior Identity: Verified ✓</span>
                      <span>•</span>
                      <span>Care Code: {conn.seniorCareCode}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <ConnectionStatusBadge status={conn.connectionStatus} size="sm" />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
