import React from 'react';
import { CheckCircle2, Clock, XCircle, AlertTriangle } from 'lucide-react';
import { ConnectionStatus } from '../../types';

interface ConnectionStatusBadgeProps {
  status: ConnectionStatus;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const ConnectionStatusBadge: React.FC<ConnectionStatusBadgeProps> = ({
  status,
  size = 'md',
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

  if (status === 'Accepted') {
    return (
      <span
        className={`inline-flex items-center font-bold rounded-full bg-teal-50 text-teal-800 border border-teal-300 shadow-2xs ${sizeClasses} ${className}`}
      >
        <CheckCircle2 className={`${iconSizes} text-teal-600 shrink-0 stroke-[2.4]`} />
        <span>Connected ✓</span>
      </span>
    );
  }

  if (status === 'Pending') {
    return (
      <span
        className={`inline-flex items-center font-bold rounded-full bg-amber-50 text-amber-900 border border-amber-300 shadow-2xs ${sizeClasses} ${className}`}
      >
        <Clock className={`${iconSizes} text-amber-600 shrink-0 stroke-[2.2] animate-pulse`} />
        <span>Connection Request Pending</span>
      </span>
    );
  }

  if (status === 'Rejected') {
    return (
      <span
        className={`inline-flex items-center font-bold rounded-full bg-rose-50 text-rose-800 border border-rose-300 shadow-2xs ${sizeClasses} ${className}`}
      >
        <XCircle className={`${iconSizes} text-rose-600 shrink-0 stroke-[2.4]`} />
        <span>Request Rejected</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center font-bold rounded-full bg-slate-100 text-slate-700 border border-slate-300 shadow-2xs ${sizeClasses} ${className}`}
    >
      <AlertTriangle className={`${iconSizes} text-slate-600 shrink-0 stroke-[2.2]`} />
      <span>Access Revoked</span>
    </span>
  );
};
