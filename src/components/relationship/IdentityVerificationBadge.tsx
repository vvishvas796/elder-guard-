import React from 'react';
import { ShieldCheck, ShieldAlert, Clock, Shield } from 'lucide-react';
import { VerificationStatus } from '../../types';

interface IdentityVerificationBadgeProps {
  status: VerificationStatus;
  size?: 'sm' | 'md' | 'lg';
  showDemoTag?: boolean;
  className?: string;
}

export const IdentityVerificationBadge: React.FC<IdentityVerificationBadgeProps> = ({
  status,
  size = 'md',
  showDemoTag = true,
  className = '',
}) => {
  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-1 gap-1.5',
    lg: 'text-sm px-3 py-1.5 gap-2',
  }[size];

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-3.5 h-3.5',
    lg: 'w-4 h-4',
  }[size];

  if (status === 'Verified') {
    return (
      <span
        className={`inline-flex items-center font-bold rounded-full bg-teal-50 text-teal-800 border border-teal-300 shadow-2xs ${sizeClasses} ${className}`}
        title="Identity Verified via Aadhaar Demo Flow"
      >
        <ShieldCheck className={`${iconSizes} text-teal-600 shrink-0 stroke-[2.4]`} />
        <span>Identity: Verified ✓</span>
        {showDemoTag && (
          <span className="text-[9px] px-1 py-0.2 rounded bg-teal-200/80 text-teal-900 font-extrabold uppercase">
            Demo
          </span>
        )}
      </span>
    );
  }

  if (status === 'Verification Pending') {
    return (
      <span
        className={`inline-flex items-center font-bold rounded-full bg-amber-50 text-amber-900 border border-amber-300 ${sizeClasses} ${className}`}
        title="Identity Verification is Pending"
      >
        <Clock className={`${iconSizes} text-amber-600 shrink-0 stroke-[2.2] animate-pulse`} />
        <span>Verification Pending</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center font-bold rounded-full bg-slate-100 text-slate-700 border border-slate-300 ${sizeClasses} ${className}`}
      title="Identity Not Verified"
    >
      <Shield className={`${iconSizes} text-slate-500 shrink-0 stroke-[2]`} />
      <span>Identity Not Verified</span>
    </span>
  );
};
