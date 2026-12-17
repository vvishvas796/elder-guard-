import React from 'react';
import { UserCheck, ShieldCheck, Check, X, BellRing, Heart } from 'lucide-react';
import { SeniorCaregiverConnection } from '../../types';
import { RelationshipBadge } from './RelationshipBadge';
import { IdentityVerificationBadge } from './IdentityVerificationBadge';

interface SeniorApprovalBannerProps {
  connection: SeniorCaregiverConnection;
  onAccept: (connectionId: string) => void;
  onReject: (connectionId: string) => void;
}

export const SeniorApprovalBanner: React.FC<SeniorApprovalBannerProps> = ({
  connection,
  onAccept,
  onReject,
}) => {
  return (
    <div
      id={`senior-approval-banner-${connection.id}`}
      className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-amber-950 via-slate-900 to-amber-900 text-white shadow-xl border-2 border-amber-500/50 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 animate-scaleUp"
    >
      <div className="flex items-start sm:items-center gap-4">
        <div className="w-13 h-13 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 shadow-lg font-black">
          <UserCheck className="w-7 h-7 stroke-[2.4]" />
        </div>

        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-black uppercase tracking-wider bg-amber-400 text-slate-950 px-2.5 py-0.5 rounded-full">
              New Caregiver Request
            </span>
            <IdentityVerificationBadge status={connection.caregiverVerificationStatus} size="sm" />
          </div>

          <h3 className="text-lg sm:text-xl font-black font-['Outfit',sans-serif] text-white">
            {connection.caregiverName} wants to connect with you as your{' '}
            <span className="text-amber-300 underline decoration-amber-400 decoration-2 underline-offset-4">
              {connection.relationship}
            </span>.
          </h3>

          <div className="flex flex-wrap items-center gap-3 text-xs text-amber-200/90 pt-0.5">
            <span>Caregiver: <strong className="text-white">{connection.caregiverName}</strong></span>
            <span>•</span>
            <span className="flex items-center gap-1">
              Relationship: <RelationshipBadge relationship={connection.relationship} size="sm" />
            </span>
            <span>•</span>
            <span>Requested: <strong>{connection.requestDate || 'Today'}</strong></span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 w-full lg:w-auto shrink-0 pt-2 lg:pt-0">
        <button
          id={`reject-caregiver-btn-${connection.id}`}
          onClick={() => onReject(connection.id)}
          className="flex-1 lg:flex-none px-4 py-2.5 bg-slate-800 hover:bg-slate-700 active:bg-slate-900 text-rose-300 hover:text-rose-200 font-bold text-xs sm:text-sm rounded-xl transition-all border border-rose-500/30 flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <X className="w-4 h-4" />
          <span>Reject</span>
        </button>

        <button
          id={`accept-caregiver-btn-${connection.id}`}
          onClick={() => onAccept(connection.id)}
          className="flex-1 lg:flex-none px-6 py-2.5 bg-amber-400 hover:bg-amber-300 active:bg-amber-500 text-slate-950 font-black text-xs sm:text-sm rounded-xl transition-all shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Check className="w-4 h-4 stroke-[3]" />
          <span>Accept & Connect</span>
        </button>
      </div>
    </div>
  );
};
