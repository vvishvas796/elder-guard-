import React, { useState } from 'react';
import {
  Heart,
  Pill,
  AlertTriangle,
  Bot,
  Users,
  Mic,
  Volume2,
  CheckCircle2,
  PhoneCall,
  Clock,
  LogOut,
  Send,
  Sparkles,
  Smile,
  Shield,
  ShieldCheck,
  Activity,
  ThumbsUp,
  Sliders,
  UserCheck,
  Eye,
  Lock,
  Image as ImageIcon
} from 'lucide-react';
import { initialMedications, initialVitals, sampleFamilyMessages } from '../../data/mockData';
import { Medication, VitalRecord, SeniorCaregiverConnection, CaregiverPermissions, IdentityRecord } from '../../types';
import { CaregiverNudgeAlert, MedicationSyncLog } from '../../types/medicationSync';
import { RelationshipBadge } from '../relationship/RelationshipBadge';
import { IdentityVerificationBadge } from '../relationship/IdentityVerificationBadge';
import { ConnectionStatusBadge } from '../relationship/ConnectionStatusBadge';
import { SeniorApprovalBanner } from '../relationship/SeniorApprovalBanner';
import { CaregiverPermissionsModal } from '../relationship/CaregiverPermissionsModal';
import { IdentityVerificationModal } from '../relationship/IdentityVerificationModal';
import { SeniorProfileModal } from '../relationship/SeniorProfileModal';
import { CaregiverProfileModal } from '../relationship/CaregiverProfileModal';
import { LiveVitalsTelemetryCard } from '../common/LiveVitalsTelemetryCard';

interface SeniorPortalProps {
  onBackToLanding: () => void;
  onSwitchRole: (role: 'caregiver' | 'doctor') => void;
  medications?: Medication[];
  onToggleMedication?: (id: string) => void;
  activeNudgeAlerts?: CaregiverNudgeAlert[];
  onAcknowledgeNudge?: (nudgeId: string, medId: string) => void;
  recentSyncLogs?: MedicationSyncLog[];
  connections?: SeniorCaregiverConnection[];
  onAcceptConnection?: (connectionId: string) => void;
  onRejectConnection?: (connectionId: string) => void;
  onRemoveConnection?: (connectionId: string) => void;
  onUpdatePermissions?: (connectionId: string, perms: CaregiverPermissions) => void;
  seniorIdentity?: IdentityRecord;
  onUpdateIdentity?: (identity: IdentityRecord) => void;
  seniorCareCode?: string;
  onTriggerScamCall?: () => void;
}

export const SeniorPortal: React.FC<SeniorPortalProps> = ({
  onBackToLanding,
  onSwitchRole,
  medications: externalMeds,
  onToggleMedication: externalToggleMed,
  activeNudgeAlerts = [],
  onAcknowledgeNudge,
  recentSyncLogs = [],
  connections = [],
  onAcceptConnection,
  onRejectConnection,
  onRemoveConnection,
  onUpdatePermissions,
  seniorIdentity = {
    fullName: 'Eleanor Vance',
    dob: '1948-04-12',
    gender: 'Female',
    maskedAadhaar: 'XXXX XXXX 1234',
    phone: '+91 98765 43210',
    verificationStatus: 'Verified',
    verifiedAt: 'Today',
    isDemo: true,
  },
  onUpdateIdentity,
  seniorCareCode = 'EG-SEN-48291',
  onTriggerScamCall,
}) => {
  const [localMeds, setLocalMeds] = useState<Medication[]>(initialMedications);
  const meds = externalMeds || localMeds;
  const [syncToast, setSyncToast] = useState<{ title: string; desc: string; time: string } | null>(null);
  const [sosTriggered, setSosTriggered] = useState(false);
  const [sosCountdown, setSosCountdown] = useState(5);
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [aiMessages, setAiMessages] = useState<{ sender: 'ai' | 'user'; text: string; time: string }[]>([
    { sender: 'ai', text: 'Good morning Eleanor! How did you sleep last night? I logged 7.5 hours of peaceful rest on your smart band.', time: '8:00 AM' },
  ]);
  const [userSpeechInput, setUserSpeechInput] = useState('');
  const [familyLoveSent, setFamilyLoveSent] = useState(false);

  // Modals
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false);
  const [isPermissionsModalOpen, setIsPermissionsModalOpen] = useState(false);
  const [isCaregiverDetailModalOpen, setIsCaregiverDetailModalOpen] = useState(false);
  const [selectedCaregiverConn, setSelectedCaregiverConn] = useState<SeniorCaregiverConnection | null>(null);

  // Active connected caregiver (Accepted status)
  const activeConnection = connections.find((c) => c.connectionStatus === 'Accepted') || null;
  // Pending caregiver requests
  const pendingRequests = connections.filter((c) => c.connectionStatus === 'Pending');

  const toggleMed = (id: string) => {
    if (externalToggleMed) {
      externalToggleMed(id);
      const targetMed = meds.find((m) => m.id === id);
      if (targetMed) {
        const willBeTaken = !targetMed.taken;
        const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        if (willBeTaken) {
          setSyncToast({
            title: `✓ Dose Logged: ${targetMed.name} at ${nowStr}`,
            desc: `Instant push notification broadcasted to ${activeConnection?.relationship || 'Daughter'} ${activeConnection?.caregiverName || 'Sarah'} (Caregiver) & Dr. Marcus Chen.`,
            time: nowStr,
          });
          setTimeout(() => setSyncToast(null), 6000);
        }
      }
      return;
    }

    setLocalMeds((prev) =>
      prev.map((m) => {
        if (m.id === id) {
          const newTaken = !m.taken;
          const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          if (newTaken) {
            setSyncToast({
              title: `✓ Dose Logged: ${m.name} at ${time}`,
              desc: `Instant push notification broadcasted to ${activeConnection?.relationship || 'Daughter'} ${activeConnection?.caregiverName || 'Sarah'} (Caregiver) & Dr. Marcus Chen.`,
              time,
            });
            setTimeout(() => setSyncToast(null), 6000);
          }
          return {
            ...m,
            taken: newTaken,
            takenAt: newTaken ? time : undefined,
          };
        }
        return m;
      })
    );
  };

  const handleSos = () => {
    if (!sosTriggered) {
      setSosTriggered(true);
      setSosCountdown(5);
      const timer = setInterval(() => {
        setSosCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      setSosTriggered(false);
    }
  };

  const handleSendAiMessage = (textToSend?: string) => {
    const text = textToSend || userSpeechInput;
    if (!text.trim()) return;

    const newMsg = { sender: 'user' as const, text, time: 'Just now' };
    setAiMessages((prev) => [...prev, newMsg]);
    setUserSpeechInput('');

    // AI smart reply
    setTimeout(() => {
      let reply = "I've noted that Eleanor. Everything looks right on track today!";
      if (text.toLowerCase().includes('pain') || text.toLowerCase().includes('hurt')) {
        reply = "I've noted the discomfort in your health journal and gently updated Sarah's caregiver feed.";
      } else if (text.toLowerCase().includes('walk') || text.toLowerCase().includes('exercise')) {
        reply = "The weather outside is 74°F and sunny! Perfect for your 20-minute morning garden stroll.";
      } else if (text.toLowerCase().includes('pill') || text.toLowerCase().includes('medicine')) {
        reply = "Your next dose is Metformin (500mg) scheduled at 12:30 PM with your lunch.";
      }
      setAiMessages((prev) => [...prev, { sender: 'ai', text: reply, time: 'Just now' }]);
    }, 900);
  };

  const handleOpenPermissionsForCaregiver = (conn: SeniorCaregiverConnection) => {
    setSelectedCaregiverConn(conn);
    setIsPermissionsModalOpen(true);
  };

  const handleViewCaregiverDetails = (conn: SeniorCaregiverConnection) => {
    setSelectedCaregiverConn(conn);
    setIsCaregiverDetailModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-['Plus_Jakarta_Sans',sans-serif] text-slate-950 pb-20">
      
      {/* Senior Identity Verification Modal */}
      <IdentityVerificationModal
        isOpen={isVerificationModalOpen}
        onClose={() => setIsVerificationModalOpen(false)}
        role="senior"
        initialName={seniorIdentity.fullName || 'Eleanor Vance'}
        onVerificationComplete={(newId) => {
          if (onUpdateIdentity) onUpdateIdentity(newId);
        }}
      />

      {/* Senior Profile Modal */}
      <SeniorProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        seniorName={seniorIdentity.fullName || 'Eleanor Vance'}
        seniorId={seniorCareCode}
        identity={seniorIdentity}
        connection={activeConnection}
        onOpenPermissions={() => {
          setIsProfileModalOpen(false);
          if (activeConnection) {
            setSelectedCaregiverConn(activeConnection);
            setIsPermissionsModalOpen(true);
          }
        }}
        onOpenVerification={() => {
          setIsProfileModalOpen(false);
          setIsVerificationModalOpen(true);
        }}
      />

      {/* Caregiver Permissions Modal */}
      {selectedCaregiverConn && (
        <CaregiverPermissionsModal
          isOpen={isPermissionsModalOpen}
          onClose={() => setIsPermissionsModalOpen(false)}
          caregiverName={selectedCaregiverConn.caregiverName}
          relationship={selectedCaregiverConn.relationship}
          currentPermissions={selectedCaregiverConn.permissions}
          onSavePermissions={(updatedPerms) => {
            if (onUpdatePermissions) {
              onUpdatePermissions(selectedCaregiverConn.id, updatedPerms);
            }
          }}
        />
      )}

      {/* Caregiver Profile View Modal for Senior */}
      {selectedCaregiverConn && (
        <CaregiverProfileModal
          isOpen={isCaregiverDetailModalOpen}
          onClose={() => setIsCaregiverDetailModalOpen(false)}
          caregiverName={selectedCaregiverConn.caregiverName}
          caregiverId={selectedCaregiverConn.caregiverId}
          identity={{
            fullName: selectedCaregiverConn.caregiverName,
            dob: '1982-09-24',
            gender: 'Female',
            maskedAadhaar: selectedCaregiverConn.caregiverAadhaarMasked || 'XXXX XXXX 5678',
            phone: selectedCaregiverConn.caregiverPhone,
            verificationStatus: selectedCaregiverConn.caregiverVerificationStatus,
            isDemo: true,
          }}
          connections={connections}
          onOpenConnectModal={() => {}}
          onOpenVerification={() => setIsVerificationModalOpen(true)}
        />
      )}

      {/* Top Senior App Bar */}
      <header className="bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-400 text-slate-950 px-4 sm:px-8 py-4 shadow-md sticky top-0 z-40 border-b border-amber-300">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsProfileModalOpen(true)}
              className="w-12 h-12 rounded-2xl bg-slate-950 text-amber-300 flex items-center justify-center font-black text-xl shadow-md hover:scale-105 transition-transform cursor-pointer"
              title="View Senior Profile & Identity Card"
            >
              EV
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-black font-['Outfit',sans-serif]">
                  Good Morning, Eleanor!
                </span>
                <IdentityVerificationBadge
                  status={seniorIdentity.verificationStatus}
                  size="sm"
                />
              </div>
              <div className="text-xs text-amber-950 flex flex-wrap items-center gap-2 font-bold mt-0.5">
                <span>Care Code: <strong className="font-mono">{seniorCareCode}</strong></span>
                <span>•</span>
                {activeConnection ? (
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-teal-800 animate-pulse" />
                    <span>{activeConnection.caregiverName} ({activeConnection.relationship}) Connected</span>
                  </span>
                ) : (
                  <span className="text-amber-900">No Caregiver Connected</span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              id="senior-profile-btn"
              onClick={() => setIsProfileModalOpen(true)}
              className="px-3.5 py-2 bg-amber-100/90 hover:bg-white text-slate-950 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all border border-amber-300 shadow-2xs cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-teal-800" />
              <span className="hidden sm:inline">My Profile & Care Code</span>
              <span className="sm:hidden">Profile</span>
            </button>

            <button
              id="senior-portal-exit"
              onClick={onBackToLanding}
              className="px-3.5 py-2 bg-slate-950 hover:bg-slate-900 active:bg-slate-800 text-amber-300 rounded-xl text-xs sm:text-sm font-extrabold flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Exit</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Senior Grid */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-6">

        {/* Real-time Dose Broadcast Toast */}
        {syncToast && (
          <div className="p-4 rounded-2xl bg-amber-500 text-slate-950 shadow-xl border-2 border-amber-400 flex items-start justify-between gap-3 animate-fadeIn">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-slate-950 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle2 className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <div className="font-extrabold text-sm sm:text-base flex items-center gap-2">
                  <span>{syncToast.title}</span>
                  <span className="text-[10px] bg-slate-950 text-amber-300 px-2 py-0.5 rounded-full font-bold uppercase">
                    Caregiver & Doctor Synced
                  </span>
                </div>
                <div className="text-xs text-slate-900 font-medium mt-0.5">{syncToast.desc}</div>
              </div>
            </div>
            <button
              onClick={() => setSyncToast(null)}
              className="text-slate-950 hover:bg-slate-950/20 text-xs font-bold px-2 py-1 bg-amber-600/30 rounded-lg cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* PENDING CAREGIVER CONNECTION REQUEST APPROVAL BANNER */}
        {pendingRequests.map((req) => (
          <SeniorApprovalBanner
            key={req.id}
            connection={req}
            onAccept={(id) => {
              if (onAcceptConnection) onAcceptConnection(id);
            }}
            onReject={(id) => {
              if (onRejectConnection) onRejectConnection(id);
            }}
          />
        ))}

        {/* Caregiver Nudge Reminder Banner (If Caregiver Alerted Senior to Take Missed Dose) */}
        {activeNudgeAlerts && activeNudgeAlerts.length > 0 && (
          <div className="space-y-3">
            {activeNudgeAlerts.map((nudge) => {
              const med = meds.find((m) => m.id === nudge.medicationId);
              const messageContent = nudge.message || nudge.customMessage || `Please remember to take your ${nudge.medicationName || 'scheduled medicine'}.`;
              const scheduledTime = nudge.timeSlot || med?.timeSlot || 'Today';

              return (
                <div
                  key={nudge.id}
                  id={`senior-nudge-${nudge.id}`}
                  className="p-5 rounded-3xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400 text-slate-950 shadow-xl border-2 border-amber-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-scaleUp"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-slate-950 text-amber-400 flex items-center justify-center shrink-0 shadow-md">
                      <Pill className="w-6 h-6 animate-bounce" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-black text-base sm:text-lg font-['Outfit',sans-serif]">
                          Caregiver Alert: {nudge.medicationName || med?.name} ({nudge.dosage || med?.dosage})
                        </span>
                        <span className="text-[11px] font-bold bg-slate-950 text-amber-300 px-2.5 py-0.5 rounded-full">
                          From {activeConnection?.relationship || 'Daughter'} {activeConnection?.caregiverName || 'Sarah'}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-slate-950 mt-1">
                        "{messageContent}"
                      </p>
                      <p className="text-[11px] font-medium text-slate-800 mt-0.5">
                        Scheduled for: {scheduledTime} • Sent at {nudge.timestamp || nudge.sentAt || 'Just now'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 w-full sm:w-auto shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        if (onAcknowledgeNudge) {
                          onAcknowledgeNudge(nudge.id, nudge.medicationId);
                        }
                      }}
                      className="px-3 py-2.5 bg-amber-600/30 hover:bg-amber-600/50 text-slate-950 font-bold text-xs rounded-xl transition-all cursor-pointer"
                    >
                      Remind Later
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        toggleMed(nudge.medicationId);
                        if (onAcknowledgeNudge) {
                          onAcknowledgeNudge(nudge.id, nudge.medicationId);
                        }
                      }}
                      className="flex-1 sm:flex-none px-5 py-2.5 bg-slate-950 hover:bg-slate-900 active:bg-slate-800 text-amber-300 font-extrabold text-xs sm:text-sm rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-amber-400" />
                      <span>I Just Took It Now ✓</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* SECTION: MY CAREGIVER & VERIFIED RELATIONSHIP */}
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-teal-200/80 shadow-md space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center font-black border border-teal-200">
                <Users className="w-6 h-6 stroke-[2.4]" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 font-['Outfit',sans-serif]">
                  My Caregiver
                </h2>
                <p className="text-xs text-slate-500">
                  Verified caregiver identity and active access permissions
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-teal-900 font-semibold bg-teal-50 px-3 py-1 rounded-full border border-teal-200 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-teal-700" />
                <span>Protected Circle</span>
              </span>
            </div>
          </div>

          {/* Active Caregiver Card */}
          {activeConnection ? (
            <div className="p-5 rounded-2xl bg-gradient-to-r from-teal-50/80 via-slate-50 to-teal-50/50 border border-teal-300 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-teal-700 text-white flex items-center justify-center font-black text-lg shrink-0 shadow-md">
                  {activeConnection.caregiverName.slice(0, 2).toUpperCase()}
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-lg font-black text-slate-900">
                      {activeConnection.caregiverName}
                    </span>
                    <RelationshipBadge relationship={activeConnection.relationship} size="md" />
                    <IdentityVerificationBadge status={activeConnection.caregiverVerificationStatus} size="sm" />
                    <ConnectionStatusBadge status={activeConnection.connectionStatus} size="sm" />
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
                    <span>Phone: <strong className="font-mono text-slate-900">{activeConnection.caregiverPhone}</strong></span>
                    <span>•</span>
                    <span>Masked Aadhaar: <strong className="font-mono text-slate-900">{activeConnection.caregiverAadhaarMasked || 'XXXX XXXX 5678'}</strong></span>
                    <span>•</span>
                    <span className="text-teal-800 font-semibold">Permissions: 4 Active</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2 w-full md:w-auto shrink-0 pt-2 md:pt-0">
                <button
                  type="button"
                  id="view-caregiver-btn"
                  onClick={() => handleViewCaregiverDetails(activeConnection)}
                  className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-xs font-extrabold flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-slate-600" />
                  <span>View Caregiver</span>
                </button>

                <button
                  type="button"
                  id="manage-caregiver-permissions-btn"
                  onClick={() => handleOpenPermissionsForCaregiver(activeConnection)}
                  className="px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-black flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Manage Permissions</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="p-6 rounded-2xl bg-amber-50/70 border border-amber-300 text-center space-y-2">
              <div className="font-bold text-amber-950 text-sm">
                No Active Caregiver Connected
              </div>
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                Share your Senior Care Code <strong className="font-mono text-slate-900 bg-white px-2 py-0.5 rounded border border-amber-300">{seniorCareCode}</strong> with your family or caregiver so they can send you a verified connection request.
              </p>
            </div>
          )}
        </div>

        {/* SECTION: LIVE REAL-TIME BIOMETRIC TELEMETRY HUD */}
        <LiveVitalsTelemetryCard seniorName={seniorIdentity.fullName || 'Eleanor Vance'} />

        {/* SECTION: REAL-TIME AI SCAM CALL DEFENSE SHIELD */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 rounded-3xl p-6 border-2 border-rose-500/60 shadow-xl text-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-rose-600 text-white flex items-center justify-center font-bold shadow-lg shrink-0">
                <PhoneCall className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg sm:text-xl font-black text-white font-['Outfit',sans-serif]">
                    Elder Guard AI Scam & Fraud Shield
                  </h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                    Active 24/7
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-0.5">
                  Real-time voice biometric screening blocks imposter scams, fake Medicare agents, and bank transfer fraud.
                </p>
              </div>
            </div>

            {onTriggerScamCall && (
              <button
                type="button"
                id="senior-test-scam-btn"
                onClick={onTriggerScamCall}
                className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-black text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer shrink-0"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Test Live Scam Defense</span>
              </button>
            )}
          </div>
        </div>
        
        {/* Giant Emergency SOS Safeguard Bar */}
        <div className={`rounded-3xl p-5 sm:p-6 border-2 transition-all shadow-md ${
          sosTriggered
            ? 'bg-rose-50 border-rose-500 ring-4 ring-rose-200 animate-pulse'
            : 'bg-white border-rose-300 hover:border-rose-400'
        }`}>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-5">
            <div className="flex items-center gap-4 text-center sm:text-left">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
                sosTriggered ? 'bg-rose-600 text-white animate-bounce' : 'bg-rose-100 text-rose-700'
              }`}>
                <AlertTriangle className="w-9 h-9" />
              </div>
              <div>
                <div className="flex items-center gap-2 justify-center sm:justify-start">
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit',sans-serif]">
                    Emergency Help & SOS
                  </h2>
                  <span className="text-[11px] font-bold text-rose-700 bg-rose-100 px-2.5 py-0.5 rounded-full border border-rose-200">
                    Senior Safety Shield
                  </span>
                </div>
                <p className="text-sm text-slate-600 mt-1 max-w-xl">
                  One tap immediately alerts emergency dispatchers, dials {activeConnection?.relationship || 'Daughter'} {activeConnection?.caregiverName || 'Sarah'} (VoIP line), and broadcasts precise GPS location.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
              <button
                id="senior-sos-main-trigger"
                onClick={handleSos}
                className={`w-full sm:w-auto px-8 py-5 rounded-2xl font-black text-lg tracking-wide uppercase shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  sosTriggered
                    ? 'bg-rose-700 text-white animate-pulse ring-4 ring-rose-300 hover:bg-rose-800'
                    : 'bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white hover:scale-[1.02]'
                }`}
              >
                <AlertTriangle className="w-6 h-6" />
                <span>{sosTriggered ? `CANCEL SOS (${sosCountdown}s)` : 'PRESS FOR HELP (SOS)'}</span>
              </button>
            </div>
          </div>

          {/* Active Emergency Dispatch HUD */}
          {sosTriggered && (
            <div className="mt-5 p-4 rounded-2xl bg-white border border-rose-300 shadow-inner space-y-3">
              <div className="flex flex-wrap items-center justify-between text-xs font-bold text-rose-900 border-b border-rose-100 pb-2">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-600 animate-ping" />
                  🚨 LIVE EMERGENCY DISPATCH IN PROGRESS ({sosCountdown > 0 ? `Connecting in ${sosCountdown}s` : 'EMERGENCY LINE ACTIVE'})
                </span>
                <span className="text-slate-500">Tap button above to cancel if triggered by accident</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <div className="bg-rose-50 p-2.5 rounded-xl border border-rose-200">
                  <div className="font-bold text-rose-900">1. GPS Location Broadcast</div>
                  <div className="text-slate-600 mt-0.5">742 Evergreen Terrace, Apt 4B (Accurate to 3m)</div>
                </div>
                <div className="bg-rose-50 p-2.5 rounded-xl border border-rose-200">
                  <div className="font-bold text-rose-900">2. Caregiver Phone Dial</div>
                  <div className="text-slate-600 mt-0.5">Auto-calling {activeConnection?.caregiverName || 'Sarah Vance'} ({activeConnection?.caregiverPhone || '+91 94432 10987'})...</div>
                </div>
                <div className="bg-rose-50 p-2.5 rounded-xl border border-rose-200">
                  <div className="font-bold text-rose-900">3. Vitals Telemetry Pack</div>
                  <div className="text-slate-600 mt-0.5">BP: 122/78 • Pulse: 72 BPM • SpO2: 98%</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Medications Section */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-amber-200/80 shadow-md space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 border border-amber-200">
                <Pill className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-black text-slate-900 font-['Outfit',sans-serif]">
                  Today's Medicines
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
                  Tap each box when you swallow your medicine.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-950 bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
                {meds.filter((m) => m.taken).length} of {meds.length} Taken
              </span>
            </div>
          </div>

          {/* Medicine List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {meds.map((med) => (
              <div
                key={med.id}
                id={`senior-med-${med.id}`}
                onClick={() => toggleMed(med.id)}
                className={`p-5 rounded-2xl border-2 transition-all flex items-center justify-between gap-4 cursor-pointer ${
                  med.taken
                    ? 'bg-amber-50/70 border-amber-400 text-slate-900 shadow-xs'
                    : 'bg-white border-slate-200 hover:border-amber-400 shadow-xs'
                }`}
              >
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                      {med.timeSlot}
                    </span>
                    <span className="text-xs font-bold text-amber-700">
                      {med.category}
                    </span>
                  </div>

                  <div className="text-xl font-extrabold text-slate-900 truncate">
                    {med.name}
                  </div>

                  <div className="text-xs text-slate-600 font-medium">
                    {med.dosage} • {med.instructions}
                  </div>

                  {med.taken && med.takenAt && (
                    <div className="text-xs font-bold text-amber-700 flex items-center gap-1 pt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Taken at {med.takenAt}</span>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  className={`px-4 py-3 rounded-xl font-black text-sm transition-all shrink-0 cursor-pointer ${
                    med.taken
                      ? 'bg-amber-400 text-slate-950 hover:bg-amber-500 shadow-xs'
                      : 'bg-slate-100 hover:bg-amber-100 text-slate-800 border border-slate-200'
                  }`}
                >
                  {med.taken ? 'TAKEN ✓' : 'TAP TO CONFIRM'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* AI Wellness Companion & Family Circle */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* AI Companion Card (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-amber-200/80 shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center border border-amber-200">
                    <Bot className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900">
                      AI Wellness Companion
                    </h3>
                    <p className="text-xs text-slate-500">
                      Voice assistant for daily questions, mood, and health updates
                    </p>
                  </div>
                </div>

                <span className="flex items-center gap-1.5 text-xs font-bold text-amber-950 bg-amber-100 px-2.5 py-1 rounded-full border border-amber-300">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  Active
                </span>
              </div>

              {/* Chat Thread */}
              <div className="space-y-3 max-h-64 overflow-y-auto p-3 bg-amber-50/30 rounded-2xl border border-amber-100">
                {aiMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] p-3.5 rounded-2xl text-sm font-medium ${
                        msg.sender === 'user'
                          ? 'bg-amber-400 text-slate-950 font-bold rounded-br-none shadow-xs'
                          : 'bg-white text-slate-900 border border-amber-200/80 shadow-xs rounded-bl-none'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Voice & Quick Answers */}
            <div className="mt-4 space-y-3 pt-3 border-t border-amber-100">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => handleSendAiMessage("I'm feeling great and ready for breakfast!")}
                  className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-xs font-bold text-slate-800 border border-amber-200/60 rounded-lg transition-colors cursor-pointer"
                >
                  "I'm feeling great"
                </button>
                <button
                  onClick={() => handleSendAiMessage("When is my next medicine?")}
                  className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-xs font-bold text-slate-800 border border-amber-200/60 rounded-lg transition-colors cursor-pointer"
                >
                  "When is my next medicine?"
                </button>
                <button
                  onClick={() => handleSendAiMessage("Can we play today's word puzzle?")}
                  className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-xs font-bold text-slate-800 border border-amber-200/60 rounded-lg transition-colors cursor-pointer"
                >
                  "Play word puzzle"
                </button>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={userSpeechInput}
                  onChange={(e) => setUserSpeechInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendAiMessage()}
                  placeholder="Type or speak a message to Elder Guard..."
                  className="flex-1 px-4 py-3 rounded-xl border border-slate-300 text-sm focus:border-amber-400 focus:ring-2 focus:ring-amber-200"
                />
                <button
                  onClick={() => handleSendAiMessage()}
                  className="p-3 bg-amber-400 hover:bg-amber-500 active:bg-amber-600 text-slate-950 font-bold rounded-xl shadow-xs transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>
            </div>
          </div>

          {/* Family Circle Message Card (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-amber-200/80 shadow-md">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-amber-700" />
                  <h3 className="text-lg font-bold text-slate-900">Family Circle</h3>
                </div>
                <span className="text-xs font-bold text-amber-950 bg-amber-100 px-2 py-0.5 rounded border border-amber-300">
                  {activeConnection?.caregiverName || 'Sarah'} & Leo
                </span>
              </div>

              <div className="bg-amber-50/40 p-3.5 rounded-2xl border border-amber-200/60 text-xs text-slate-700 space-y-1.5">
                <div className="font-bold text-slate-900 flex items-center justify-between">
                  <span>{activeConnection?.caregiverName || 'Sarah'} ({activeConnection?.relationship || 'Daughter'})</span>
                  <span className="text-[10px] text-slate-400 font-normal">9:30 AM</span>
                </div>
                <p>
                  "Good morning Mom! I saw you took your Lisinopril on time. I'll bring fresh peaches after work at 5:30 PM! ❤️"
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <button
                  onClick={() => setFamilyLoveSent(!familyLoveSent)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                    familyLoveSent
                      ? 'bg-rose-600 text-white'
                      : 'bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200'
                  }`}
                >
                  <Heart className="w-3.5 h-3.5 fill-current" />
                  <span>{familyLoveSent ? 'Love Sent! ❤️' : `Send Love to ${activeConnection?.caregiverName || 'Sarah'} ❤️`}</span>
                </button>

                <button
                  onClick={() => onSwitchRole('caregiver')}
                  className="text-xs font-bold text-amber-800 hover:text-amber-950 hover:underline cursor-pointer"
                >
                  View Caregiver Portal →
                </button>
              </div>
            </div>
          </div>

        </div>

      </main>
    </div>
  );
};

