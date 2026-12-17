import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  Check,
  Lock,
  Sliders,
  Pill,
  Activity,
  AlertTriangle,
  FileText,
  Stethoscope,
  Heart,
  Save
} from 'lucide-react';
import { CaregiverPermissions } from '../../types';
import { RelationshipBadge } from './RelationshipBadge';

interface CaregiverPermissionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  caregiverName: string;
  relationship: string;
  currentPermissions: CaregiverPermissions;
  onSavePermissions: (updated: CaregiverPermissions) => void;
}

export const CaregiverPermissionsModal: React.FC<CaregiverPermissionsModalProps> = ({
  isOpen,
  onClose,
  caregiverName,
  relationship,
  currentPermissions,
  onSavePermissions,
}) => {
  const [permissions, setPermissions] = useState<CaregiverPermissions>({
    ...currentPermissions,
  });
  const [saveToast, setSaveToast] = useState(false);

  if (!isOpen) return null;

  const handleToggle = (key: keyof CaregiverPermissions) => {
    setPermissions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSavePermissions(permissions);
    setSaveToast(true);
    setTimeout(() => {
      setSaveToast(false);
      onClose();
    }, 900);
  };

  const permissionItems: {
    key: keyof CaregiverPermissions;
    label: string;
    description: string;
    icon: React.ElementType;
    sensitive?: boolean;
  }[] = [
    {
      key: 'medicationReminders',
      label: 'Medication Reminders',
      description: 'Allow caregiver to send gentle audio and tablet reminders for scheduled medicine doses.',
      icon: Pill,
    },
    {
      key: 'medicationAdherence',
      label: 'Medication Adherence',
      description: 'Allow caregiver to see if daily morning/evening medication doses have been marked as taken.',
      icon: Activity,
    },
    {
      key: 'emergencyAlerts',
      label: 'Emergency Alerts & SOS',
      description: 'Automatically notify caregiver in real-time during emergency SOS triggers or detected falls.',
      icon: AlertTriangle,
    },
    {
      key: 'healthSummary',
      label: 'Health Summary & Safe Zone',
      description: 'View daily activity summaries, step goals, sleep hours, and geofence home zone safety status.',
      icon: Heart,
    },
    {
      key: 'detailedMedicalReports',
      label: 'Detailed Medical Reports',
      description: 'Access full clinical lab panels, blood biochemistry, and historical prescription records.',
      icon: FileText,
      sensitive: true,
    },
    {
      key: 'doctorInformation',
      label: 'Doctor Information & Clinical Notes',
      description: 'Allow caregiver to view primary physician contact info and direct doctor consultation notes.',
      icon: Stethoscope,
      sensitive: true,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-6 animate-scaleUp">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-amber-900 text-white px-6 py-4 flex items-center justify-between border-b border-amber-700/40">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-400/40 flex items-center justify-center font-bold">
              <Sliders className="w-5 h-5 stroke-[2.4]" />
            </div>
            <div>
              <div className="font-extrabold tracking-tight text-base font-['Outfit',sans-serif]">
                Caregiver Permissions
              </div>
              <span className="text-xs text-amber-200/80 block -mt-0.5">
                Senior-Controlled Data Privacy & Access Controls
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

        {/* Security Messaging Header */}
        <div className="bg-amber-50 px-6 py-3 border-b border-amber-200/80 flex items-center justify-between gap-3 text-xs text-amber-950">
          <div>
            <span>Configuring permissions for: </span>
            <strong className="font-bold text-slate-900">{caregiverName}</strong>
          </div>
          <RelationshipBadge relationship={relationship} size="sm" />
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="p-6 sm:p-7 space-y-4">
          <div className="space-y-1">
            <h3 className="text-base font-black text-slate-900 font-['Outfit',sans-serif]">
              Select What {caregiverName} Can Access
            </h3>
            <p className="text-xs text-slate-600">
              You retain 100% control over your personal medical records and notifications.
            </p>
          </div>

          {/* Toggle List */}
          <div className="space-y-2.5 pt-1">
            {permissionItems.map((item) => {
              const isChecked = permissions[item.key];
              const Icon = item.icon;

              return (
                <div
                  key={item.key}
                  onClick={() => handleToggle(item.key)}
                  className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer flex items-start justify-between gap-3 ${
                    isChecked
                      ? 'bg-amber-50/70 border-amber-400 shadow-2xs'
                      : 'bg-slate-50/70 border-slate-200 hover:border-amber-300'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                        isChecked ? 'bg-amber-500 text-slate-950' : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      <Icon className="w-4 h-4 stroke-[2.2]" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-xs sm:text-sm text-slate-900">
                          {item.label}
                        </span>
                        {item.sensitive && (
                          <span className="text-[10px] font-bold text-amber-900 bg-amber-100 px-1.5 py-0.2 rounded">
                            Sensitive
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Checkbox Styled Switch */}
                  <div className="shrink-0 mt-1">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => {}} // handled by parent onClick
                      className="w-5 h-5 rounded-md text-amber-600 focus:ring-amber-500 border-slate-300 cursor-pointer"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Save Button */}
          <div className="pt-3">
            <button
              type="submit"
              id="save-caregiver-permissions-btn"
              className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-500 active:bg-amber-600 text-slate-950 font-black text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {saveToast ? (
                <>
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>Permissions Saved Successfully ✓</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Save Permissions</span>
                </>
              )}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
