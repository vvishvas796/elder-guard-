import React from 'react';
import { HeartHandshake, User, Users, ShieldCheck, Heart } from 'lucide-react';

interface RelationshipBadgeProps {
  relationship: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const RelationshipBadge: React.FC<RelationshipBadgeProps> = ({
  relationship,
  size = 'md',
  className = '',
}) => {
  const rel = relationship.trim();
  
  // Choose thematic styling and icon based on relationship
  let colorClasses = 'bg-teal-50 text-teal-800 border-teal-200';
  let Icon = Heart;

  if (rel === 'Son' || rel === 'Daughter' || rel === 'Grandson' || rel === 'Granddaughter') {
    colorClasses = 'bg-amber-50 text-amber-900 border-amber-200';
    Icon = Heart;
  } else if (rel === 'Spouse') {
    colorClasses = 'bg-rose-50 text-rose-800 border-rose-200';
    Icon = HeartHandshake;
  } else if (rel === 'Professional Caregiver') {
    colorClasses = 'bg-blue-50 text-blue-800 border-blue-200';
    Icon = ShieldCheck;
  } else if (rel === 'Father' || rel === 'Mother' || rel === 'Brother' || rel === 'Sister') {
    colorClasses = 'bg-indigo-50 text-indigo-800 border-indigo-200';
    Icon = Users;
  }

  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-1 gap-1.5',
    lg: 'text-sm px-3 py-1.5 gap-2',
  }[size];

  const iconSizes = {
    sm: 'w-2.5 h-2.5',
    md: 'w-3.5 h-3.5',
    lg: 'w-4 h-4',
  }[size];

  return (
    <span
      className={`inline-flex items-center font-bold rounded-full border shadow-2xs ${colorClasses} ${sizeClasses} ${className}`}
      title={`Relationship: ${relationship}`}
    >
      <Icon className={`${iconSizes} shrink-0 stroke-[2.2]`} />
      <span>{relationship}</span>
    </span>
  );
};
