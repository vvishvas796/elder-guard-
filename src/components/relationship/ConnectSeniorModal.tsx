import React, { useState } from 'react';
import {
  X,
  Users,
  QrCode,
  Search,
  CheckCircle2,
  Shield,
  Heart,
  ArrowRight,
  AlertCircle,
  Phone,
  UserCheck,
  Lock
} from 'lucide-react';
import { RelationshipType, SeniorCaregiverConnection, CaregiverPermissions } from '../../types';
import { RelationshipBadge } from './RelationshipBadge';

interface ConnectSeniorModalProps {
  isOpen: boolean;
  onClose: () => void;
  caregiverName?: string;
  caregiverPhone?: string;
  onSendConnectionRequest: (connection: Partial<SeniorCaregiverConnection>) => void;
}

const RELATIONSHIP_OPTIONS: RelationshipType[] = [
  'Son',
  'Daughter',
  'Spouse',
  'Father',
  'Mother',
  'Brother',
  'Sister',
  'Grandson',
  'Granddaughter',
  'Relative',
  'Friend',
  'Professional Caregiver',
  'Other',
];

// Sample Senior Directory for Safe Matching (Demo)
const KNOWN_SENIORS = [
  {
    seniorId: 'EG-SEN-48291',
    name: 'Eleanor Vance',
    gender: 'Female',
    age: 78,
    phoneMasked: '+91 98765 ****0',
    aadhaarMasked: 'XXXX XXXX 1234',
    city: 'New York, NY',
    verified: true,
  },
  {
    seniorId: 'EG-SEN-10245',
    name: 'Lakshmi R',
    gender: 'Female',
    age: 76,
    phoneMasked: '+91 94421 ****5',
    aadhaarMasked: 'XXXX XXXX 8901',
    city: 'Bengaluru, KA',
    verified: true,
  },
  {
    seniorId: 'EG-SEN-39104',
    name: 'Arthur Pendelton',
    gender: 'Male',
    age: 83,
    phoneMasked: '+1 555-01**-2',
    aadhaarMasked: 'XXXX XXXX 4567',
    city: 'Chicago, IL',
    verified: true,
  },
];

export const ConnectSeniorModal: React.FC<ConnectSeniorModalProps> = ({
  isOpen,
  onClose,
  caregiverName = 'Sarah Vance',
  caregiverPhone = '+91 94432 10987',
  onSendConnectionRequest,
}) => {
  // Connection method tab: 'invite_code' or 'search'
  const [method, setMethod] = useState<'invite_code' | 'search'>('invite_code');

  // Relationship Selection
  const [relationship, setRelationship] = useState<RelationshipType>('Daughter');
  const [customRelationship, setCustomRelationship] = useState('');

  // Option A: Care Code
  const [seniorCareCode, setSeniorCareCode] = useState('EG-SEN-48291');

  // Option B: Search Query
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSearchResult, setSelectedSearchResult] = useState<typeof KNOWN_SENIORS[0] | null>(null);

  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const resolvedRelationship = relationship === 'Other' ? (customRelationship.trim() || 'Caregiver') : relationship;

  const handleSendRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    let targetSeniorName = 'Eleanor Vance';
    let targetSeniorId = 'EG-SEN-48291';
    let targetMaskedAadhaar = 'XXXX XXXX 1234';

    if (method === 'invite_code') {
      const code = seniorCareCode.trim().toUpperCase();
      if (!code) {
        setErrorMsg('Please enter a valid Senior Care Code.');
        return;
      }
      const matched = KNOWN_SENIORS.find((s) => s.seniorId.toUpperCase() === code);
      if (matched) {
        targetSeniorName = matched.name;
        targetSeniorId = matched.seniorId;
        targetMaskedAadhaar = matched.aadhaarMasked;
      } else {
        targetSeniorId = code;
        targetSeniorName = 'Connected Senior';
      }
    } else {
      if (!selectedSearchResult) {
        setErrorMsg('Please search and select a verified senior profile to connect.');
        return;
      }
      targetSeniorName = selectedSearchResult.name;
      targetSeniorId = selectedSearchResult.seniorId;
      targetMaskedAadhaar = selectedSearchResult.aadhaarMasked;
    }

    if (relationship === 'Other' && !customRelationship.trim()) {
      setErrorMsg('Please specify your relationship with the senior.');
      return;
    }

    const defaultPermissions: CaregiverPermissions = {
      medicationReminders: true,
      medicationAdherence: true,
      emergencyAlerts: true,
      healthSummary: true,
      detailedMedicalReports: false,
      doctorInformation: false,
    };

    const newConnection: Partial<SeniorCaregiverConnection> = {
      id: `conn-${Date.now()}`,
      seniorId: targetSeniorId,
      seniorName: targetSeniorName,
      seniorCareCode: targetSeniorId,
      seniorAadhaarMasked: targetMaskedAadhaar,
      seniorVerificationStatus: 'Verified',
      caregiverId: 'CG-8921',
      caregiverName,
      caregiverPhone,
      caregiverAadhaarMasked: 'XXXX XXXX 5678',
      caregiverVerificationStatus: 'Verified',
      relationship: resolvedRelationship,
      customRelationship: relationship === 'Other' ? customRelationship : undefined,
      connectionStatus: 'Pending',
      requestDate: 'Today',
      permissions: defaultPermissions,
    };

    onSendConnectionRequest(newConnection);
    setIsSuccess(true);
  };

  const handleClose = () => {
    setIsSuccess(false);
    setErrorMsg('');
    onClose();
  };

  const filteredSeniors = searchQuery.trim()
    ? KNOWN_SENIORS.filter(
        (s) =>
          s.seniorId.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.phoneMasked.includes(searchQuery)
      )
    : KNOWN_SENIORS;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-6 animate-scaleUp">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-amber-900 text-white px-6 py-4 flex items-center justify-between border-b border-amber-700/40">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-400/40 flex items-center justify-center font-bold">
              <Users className="w-5 h-5 stroke-[2.4]" />
            </div>
            <div>
              <div className="font-extrabold tracking-tight text-base font-['Outfit',sans-serif]">
                Connect With a Senior
              </div>
              <span className="text-xs text-amber-200/80 block -mt-0.5">
                Senior–Caregiver Relationship & Permission Binding
              </span>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-1.5 text-amber-200 hover:text-white rounded-lg hover:bg-amber-800/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Security Trust Banner */}
        <div className="bg-amber-50 px-6 py-2.5 border-b border-amber-200/80 flex items-center gap-2 text-xs text-amber-900">
          <Lock className="w-4 h-4 text-amber-700 shrink-0" />
          <span className="font-semibold">
            Only authorized users can access connected senior information. Connection requires Senior approval.
          </span>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7 space-y-5">
          {!isSuccess ? (
            <form onSubmit={handleSendRequest} className="space-y-5">
              <div>
                <h3 className="text-lg font-black text-slate-900 font-['Outfit',sans-serif]">
                  Establish Trusted Senior Link
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Tell us your relationship with the senior you care for.
                </p>
              </div>

              {errorMsg && (
                <div className="p-3 bg-rose-50 text-rose-800 border border-rose-200 rounded-xl text-xs font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* 1. Relationship Selection Dropdown */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Relationship with Senior *
                </label>
                <select
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value as RelationshipType)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-100 text-sm text-slate-900 font-semibold bg-white cursor-pointer"
                >
                  {RELATIONSHIP_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>

                {/* Conditional Text Field if "Other" */}
                {relationship === 'Other' && (
                  <div className="pt-2 animate-fadeIn">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Enter Relationship *
                    </label>
                    <input
                      type="text"
                      required
                      value={customRelationship}
                      onChange={(e) => setCustomRelationship(e.target.value)}
                      placeholder="e.g. Neighbor, Volunteer Guardian, Legal Custodian"
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:border-amber-500 text-sm text-slate-900"
                    />
                  </div>
                )}

                <div className="pt-1 flex items-center gap-2">
                  <span className="text-xs text-slate-500">Preview Badge:</span>
                  <RelationshipBadge relationship={resolvedRelationship} size="sm" />
                </div>
              </div>

              {/* 2. Connection Method Toggle: Option A or Option B */}
              <div className="space-y-3 pt-2 border-t border-slate-200">
                <div className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Senior Connection Method
                </div>

                <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-2xl">
                  <button
                    type="button"
                    onClick={() => setMethod('invite_code')}
                    className={`py-2 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      method === 'invite_code'
                        ? 'bg-amber-400 text-slate-950 shadow-xs border border-amber-300'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    <span>Option A: Invite Code</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMethod('search')}
                    className={`py-2 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      method === 'search'
                        ? 'bg-amber-400 text-slate-950 shadow-xs border border-amber-300'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Search className="w-3.5 h-3.5" />
                    <span>Option B: Search Request</span>
                  </button>
                </div>

                {/* Option A View: Senior Care Code */}
                {method === 'invite_code' && (
                  <div className="space-y-2 p-4 bg-amber-50/60 rounded-2xl border border-amber-200">
                    <label className="block text-xs font-bold text-amber-950 uppercase tracking-wider">
                      Enter Senior Care Code *
                    </label>
                    <input
                      type="text"
                      required
                      value={seniorCareCode}
                      onChange={(e) => setSeniorCareCode(e.target.value.toUpperCase())}
                      placeholder="e.g. EG-SEN-48291"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-amber-300 focus:border-amber-600 text-sm font-mono uppercase font-black text-slate-900 bg-white"
                    />
                    <div className="text-[11px] text-amber-800 flex items-center justify-between">
                      <span>Found on Senior's Elder Guard Portal / Tablet</span>
                      <button
                        type="button"
                        onClick={() => setSeniorCareCode('EG-SEN-48291')}
                        className="font-bold underline cursor-pointer hover:text-amber-950"
                      >
                        Sample Code: EG-SEN-48291
                      </button>
                    </div>
                  </div>
                )}

                {/* Option B View: Search by Senior ID or Registered Mobile */}
                {method === 'search' && (
                  <div className="space-y-3 p-4 bg-amber-50/60 rounded-2xl border border-amber-200">
                    <div>
                      <label className="block text-xs font-bold text-amber-950 uppercase tracking-wider mb-1">
                        Search by Senior ID or Registered Mobile Number
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search 'EG-SEN' or 'Eleanor' or '+91'"
                          className="w-full px-3.5 py-2 pl-9 rounded-xl border border-amber-300 text-xs text-slate-900 bg-white"
                        />
                        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1">
                        Privacy protected: Sensitive personal details are strictly masked.
                      </p>
                    </div>

                    {/* Search Results List */}
                    <div className="space-y-2 max-h-40 overflow-y-auto pt-1">
                      {filteredSeniors.map((senior) => {
                        const isSelected = selectedSearchResult?.seniorId === senior.seniorId;
                        return (
                          <div
                            key={senior.seniorId}
                            onClick={() => setSelectedSearchResult(senior)}
                            className={`p-3 rounded-xl border-2 transition-all cursor-pointer text-xs ${
                              isSelected
                                ? 'bg-amber-100/90 border-amber-600 text-amber-950 shadow-2xs'
                                : 'bg-white border-slate-200 hover:border-amber-300'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-slate-900">{senior.name}</span>
                              <span className="font-mono text-[10px] font-black px-1.5 py-0.5 rounded bg-amber-100 text-amber-900">
                                {senior.seniorId}
                              </span>
                            </div>
                            <div className="text-slate-500 text-[11px] mt-0.5 flex items-center justify-between">
                              <span>
                                {senior.age} yrs • {senior.gender} • {senior.city}
                              </span>
                              <span className="font-mono text-slate-600">{senior.phoneMasked}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                id="send-senior-connection-request-btn"
                className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-500 active:bg-amber-600 text-slate-950 font-black text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Send Connection Request</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </form>
          ) : (
            /* SUCCESS STATE */
            <div className="text-center space-y-4 py-3 animate-scaleUp">
              <div className="w-16 h-16 rounded-3xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto border-2 border-amber-300 shadow-sm">
                <UserCheck className="w-9 h-9 stroke-[2.4]" />
              </div>

              <div>
                <span className="text-xs font-black uppercase tracking-wider text-amber-900 bg-amber-100 px-3 py-1 rounded-full border border-amber-300 inline-block mb-1.5">
                  Connection Request Pending Approval
                </span>
                <h3 className="text-2xl font-black text-slate-900 font-['Outfit',sans-serif]">
                  Request Sent Successfully!
                </h3>
                <p className="text-xs text-slate-600 mt-1 max-w-sm mx-auto">
                  A connection request as <strong>{resolvedRelationship}</strong> was dispatched to the Senior's portal. Full access will be activated once approved by the Senior.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-left text-xs space-y-1.5 text-amber-950">
                <div className="flex items-center justify-between font-bold">
                  <span>Connection Status:</span>
                  <span className="text-amber-800 bg-amber-200/80 px-2 py-0.5 rounded-full">
                    Pending Senior Acceptance
                  </span>
                </div>
                <div className="text-slate-600">
                  Relationship: <strong>{resolvedRelationship}</strong>
                </div>
                <div className="text-slate-600">
                  Caregiver: <strong>{caregiverName} ({caregiverPhone})</strong>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-500 active:bg-amber-600 text-slate-950 font-black text-sm shadow-md transition-all cursor-pointer"
              >
                Done
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
