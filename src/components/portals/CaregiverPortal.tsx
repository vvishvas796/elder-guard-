import React, { useState, useRef, useEffect } from 'react';
import {
  Users,
  Heart,
  Pill,
  AlertTriangle,
  MapPin,
  Battery,
  PhoneCall,
  Video,
  CheckCircle2,
  Clock,
  ShieldAlert,
  Calendar,
  LogOut,
  Send,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Activity,
  MessageSquare,
  Shield,
  ShieldCheck,
  Phone,
  BellRing,
  Check,
  UserPlus,
  Eye,
  Sliders
} from 'lucide-react';
import { initialMedications, initialVitals, sampleScamCalls, sampleFamilyMessages } from '../../data/mockData';
import { CaregiverVideoModal } from './CaregiverVideoModal';
import { CaregiverCallModal } from './CaregiverCallModal';
import { CaregiverSendNudgeModal } from './CaregiverSendNudgeModal';
import { Medication, SeniorCaregiverConnection, IdentityRecord, CaregiverPermissions } from '../../types';
import { MedicationSyncLog, CaregiverNudgeAlert } from '../../types/medicationSync';
import { RelationshipBadge } from '../relationship/RelationshipBadge';
import { IdentityVerificationBadge } from '../relationship/IdentityVerificationBadge';
import { ConnectionStatusBadge } from '../relationship/ConnectionStatusBadge';
import { ConnectSeniorModal } from '../relationship/ConnectSeniorModal';
import { CaregiverProfileModal } from '../relationship/CaregiverProfileModal';
import { SeniorProfileModal } from '../relationship/SeniorProfileModal';
import { IdentityVerificationModal } from '../relationship/IdentityVerificationModal';
import { LiveVitalsTelemetryCard } from '../common/LiveVitalsTelemetryCard';
import { LiveGpsMapWidget } from '../common/LiveGpsMapWidget';
import { realTimeTelemetry, LiveGpsData, ScamCallEventData } from '../../services/realTimeTelemetry';
import { apiClient } from '../../services/apiClient';

interface CaregiverPortalProps {
  onBackToLanding: () => void;
  onSwitchRole: (role: 'senior' | 'doctor') => void;
  medications?: Medication[];
  onToggleMedication?: (id: string) => void;
  onSendNudgeAlert?: (medId: string, customMessage: string) => void;
  syncLogs?: MedicationSyncLog[];
  activeNudgeAlerts?: CaregiverNudgeAlert[];
  connections?: SeniorCaregiverConnection[];
  onSendConnectionRequest?: (conn: Partial<SeniorCaregiverConnection>) => void;
  caregiverIdentity?: IdentityRecord;
  onUpdateIdentity?: (identity: IdentityRecord) => void;
  caregiverId?: string;
  onTriggerScamCall?: () => void;
  onTriggerFall?: () => void;
}

const defaultCaregiverConnections: SeniorCaregiverConnection[] = [
  {
    id: 'conn-1',
    seniorId: 'EG-SEN-48291',
    seniorName: 'Eleanor Vance',
    seniorCareCode: 'EG-SEN-48291',
    seniorAadhaarMasked: 'XXXX XXXX 1234',
    seniorVerificationStatus: 'Verified',
    caregiverId: 'EG-CG-90412',
    caregiverName: 'Sarah Vance',
    caregiverAadhaarMasked: 'XXXX XXXX 5678',
    caregiverPhone: '+91 94432 10987',
    caregiverVerificationStatus: 'Verified',
    relationship: 'Daughter',
    connectionStatus: 'Accepted',
    requestDate: 'August 10, 2026',
    acceptedDate: 'August 10, 2026',
    permissions: {
      medicationReminders: true,
      medicationAdherence: true,
      emergencyAlerts: true,
      healthSummary: true,
      detailedMedicalReports: true,
      doctorInformation: true,
    },
  },
];

const defaultCaregiverIdentity: IdentityRecord = {
  fullName: 'Sarah Vance',
  dob: '1982-09-24',
  gender: 'Female',
  maskedAadhaar: 'XXXX XXXX 5678',
  phone: '+91 94432 10987',
  verificationStatus: 'Verified',
  verifiedAt: 'Today',
  isDemo: true,
};

export const CaregiverPortal: React.FC<CaregiverPortalProps> = ({
  onBackToLanding,
  onSwitchRole,
  medications: externalMeds,
  onToggleMedication: externalToggleMed,
  onSendNudgeAlert,
  syncLogs = [],
  activeNudgeAlerts = [],
  connections = defaultCaregiverConnections,
  onSendConnectionRequest,
  caregiverIdentity = defaultCaregiverIdentity,
  onUpdateIdentity,
  caregiverId = 'EG-CG-90412',
  onTriggerScamCall,
  onTriggerFall,
}) => {
  const [localMeds, setLocalMeds] = useState<Medication[]>(initialMedications);
  const meds = externalMeds || localMeds;
  const [messages, setMessages] = useState(sampleFamilyMessages);
  const [newMessage, setNewMessage] = useState('');
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);
  const [selectedNudgeMed, setSelectedNudgeMed] = useState<Medication | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [recentlyAlertedMeds, setRecentlyAlertedMeds] = useState<Record<string, boolean>>({});
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Real-time GPS & Scam Calls
  const [gps, setGps] = useState<LiveGpsData>(realTimeTelemetry.getGps());
  const [scamCalls, setScamCalls] = useState(sampleScamCalls);

  // Load scam calls and family messages from database on mount
  useEffect(() => {
    async function loadCaregiverDb() {
      try {
        const [dbScams, dbMsgs] = await Promise.all([
          apiClient.getScamCalls(),
          apiClient.getFamilyMessages(),
        ]);
        if (dbScams && dbScams.length > 0) setScamCalls(dbScams);
        if (dbMsgs && dbMsgs.length > 0) setMessages(dbMsgs);
      } catch (err) {
        console.warn('Could not load caregiver data from database:', err);
      }
    }
    loadCaregiverDb();
  }, []);

  useEffect(() => {
    const unsubGps = realTimeTelemetry.subscribeGps((newGps) => setGps(newGps));
    const unsubScam = realTimeTelemetry.subscribeScamCall((newCall) => {
      setScamCalls((prev) => [newCall, ...prev]);
      showToast(`🚨 AI Interceptor: Blocked scam call from ${newCall.callerNumber}!`);
    });
    return () => {
      unsubGps();
      unsubScam();
    };
  }, []);

  // Modals for Relationship & Profile
  const [isConnectModalOpen, setIsConnectModalOpen] = useState(false);
  const [isCaregiverProfileOpen, setIsCaregiverProfileOpen] = useState(false);
  const [isSeniorProfileOpen, setIsSeniorProfileOpen] = useState(false);
  const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false);
  const [selectedSeniorConn, setSelectedSeniorConn] = useState<SeniorCaregiverConnection | null>(connections[0] || null);

  const showToast = (msg: string) => {
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }
    setToastMessage(msg);
    toastTimeoutRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current);
      }
    };
  }, []);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const sender = caregiverIdentity.fullName || 'Sarah Vance';
    const text = newMessage;
    setNewMessage('');

    setMessages((prev) => [
      ...prev,
      {
        id: `msg-${Date.now()}`,
        senderName: sender,
        senderRole: 'Daughter / Primary Caregiver',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
        time: 'Just now',
        text: text,
      },
    ]);

    try {
      await apiClient.sendFamilyMessage(sender, 'Daughter / Primary Caregiver', text);
    } catch {}
    showToast("Message sent to Eleanor's tablet & saved to database.");
  };

  const handleNudgeSubmit = (medId: string, customMessage: string) => {
    if (onSendNudgeAlert) {
      onSendNudgeAlert(medId, customMessage);
    }
    const med = meds.find((m) => m.id === medId);
    showToast(`🔔 Alert sent to Eleanor for ${med?.name || 'medication'}. Message dispatched!`);

    // Temporarily mark as alerted with auto-vanishing status
    setRecentlyAlertedMeds((prev) => ({ ...prev, [medId]: true }));
    setTimeout(() => {
      setRecentlyAlertedMeds((prev) => ({ ...prev, [medId]: false }));
    }, 3500);
  };

  const handleViewSenior = (conn: SeniorCaregiverConnection) => {
    setSelectedSeniorConn(conn);
    setIsSeniorProfileOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-['Plus_Jakarta_Sans',sans-serif] text-slate-900 pb-20">
      
      {/* Interactive Video Modal */}
      <CaregiverVideoModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        seniorName={selectedSeniorConn?.seniorName || "Eleanor Vance"}
      />

      {/* Interactive Audio Call Modal */}
      <CaregiverCallModal
        isOpen={isCallModalOpen}
        onClose={() => setIsCallModalOpen(false)}
        seniorName={selectedSeniorConn?.seniorName || "Eleanor Vance"}
      />

      {/* Missed Medicine Alert / Nudge Modal */}
      <CaregiverSendNudgeModal
        isOpen={!!selectedNudgeMed}
        onClose={() => setSelectedNudgeMed(null)}
        medication={selectedNudgeMed}
        seniorName={selectedSeniorConn?.seniorName || "Eleanor Vance"}
        onSendNudge={handleNudgeSubmit}
      />

      {/* Connect With A Senior Modal */}
      <ConnectSeniorModal
        isOpen={isConnectModalOpen}
        onClose={() => setIsConnectModalOpen(false)}
        caregiverId={caregiverId}
        caregiverName={caregiverIdentity.fullName || 'Sarah Vance'}
        onSendRequest={(req) => {
          if (onSendConnectionRequest) {
            onSendConnectionRequest(req);
          }
          showToast(`Connection request sent to ${req.seniorName}! Pending approval.`);
        }}
      />

      {/* Caregiver Profile Modal */}
      <CaregiverProfileModal
        isOpen={isCaregiverProfileOpen}
        onClose={() => setIsCaregiverProfileOpen(false)}
        caregiverName={caregiverIdentity.fullName || 'Sarah Vance'}
        caregiverId={caregiverId}
        identity={caregiverIdentity}
        connections={connections}
        onOpenConnectModal={() => {
          setIsCaregiverProfileOpen(false);
          setIsConnectModalOpen(true);
        }}
        onOpenVerification={() => {
          setIsCaregiverProfileOpen(false);
          setIsVerificationModalOpen(true);
        }}
      />

      {/* Senior Profile View Modal */}
      {selectedSeniorConn && (
        <SeniorProfileModal
          isOpen={isSeniorProfileOpen}
          onClose={() => setIsSeniorProfileOpen(false)}
          seniorName={selectedSeniorConn.seniorName}
          seniorId={selectedSeniorConn.seniorId}
          identity={{
            fullName: selectedSeniorConn.seniorName,
            dob: '1948-04-12',
            gender: 'Female',
            maskedAadhaar: selectedSeniorConn.seniorAadhaarMasked || 'XXXX XXXX 1234',
            phone: selectedSeniorConn.seniorPhone,
            verificationStatus: selectedSeniorConn.seniorVerificationStatus,
            isDemo: true,
          }}
          connection={selectedSeniorConn}
          onOpenPermissions={() => {}}
          onOpenVerification={() => setIsVerificationModalOpen(true)}
        />
      )}

      {/* Identity Verification Modal */}
      <IdentityVerificationModal
        isOpen={isVerificationModalOpen}
        onClose={() => setIsVerificationModalOpen(false)}
        role="caregiver"
        initialName={caregiverIdentity.fullName || 'Sarah Vance'}
        onVerificationComplete={(newId) => {
          if (onUpdateIdentity) onUpdateIdentity(newId);
        }}
      />

      {/* Caregiver Portal Header */}
      <header className="bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-400 text-slate-950 px-4 sm:px-8 py-4 shadow-md sticky top-0 z-40 border-b border-amber-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsCaregiverProfileOpen(true)}
              className="w-10 h-10 rounded-xl bg-slate-950 text-amber-300 flex items-center justify-center font-bold shadow-md hover:scale-105 transition-transform cursor-pointer"
              title="View Caregiver Profile & Identity Verification"
            >
              <Users className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-lg font-['Outfit',sans-serif]">
                  CAREGIVER COMPANION PORTAL
                </span>
                <span className="bg-slate-950 text-amber-300 text-xs px-2.5 py-0.5 rounded-full font-bold">
                  {caregiverIdentity.fullName || 'Sarah Vance'}
                </span>
                <IdentityVerificationBadge
                  status={caregiverIdentity.verificationStatus}
                  size="sm"
                />
              </div>
              <div className="text-xs text-amber-950 font-semibold flex items-center gap-2">
                <span>Caregiver ID: <strong className="font-mono">{caregiverId}</strong></span>
                <span>•</span>
                <span>Connected loved one: <strong className="text-slate-950 font-black">{selectedSeniorConn?.seniorName || 'Eleanor Vance'} ({selectedSeniorConn?.relationship || 'Mother'})</strong></span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              id="caregiver-profile-btn"
              onClick={() => setIsCaregiverProfileOpen(true)}
              className="px-3 py-1.5 bg-amber-100/90 hover:bg-white text-slate-950 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all border border-amber-300 shadow-2xs cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-teal-800" />
              <span>My Profile</span>
            </button>

            <button
              onClick={() => onSwitchRole('senior')}
              className="hidden sm:inline-flex px-3 py-1.5 bg-amber-600/30 hover:bg-amber-600/50 text-slate-950 rounded-xl text-xs font-bold transition-colors border border-amber-500/40 cursor-pointer"
            >
              Switch to Senior View
            </button>
            <button
              onClick={onBackToLanding}
              className="px-3.5 py-1.5 bg-slate-950 hover:bg-slate-900 active:bg-slate-800 text-amber-300 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Exit</span>
            </button>
          </div>
        </div>
      </header>

      {/* Toast Notification Alert */}
      {toastMessage && (
        <div
          role="alert"
          className="fixed top-20 right-4 z-50 bg-slate-950 text-white px-5 py-3.5 rounded-2xl shadow-2xl border-2 border-amber-400 flex items-center gap-3 animate-fadeIn transition-all"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
          <span className="text-xs sm:text-sm font-extrabold">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
              setToastMessage(null);
            }}
            className="ml-2 w-5 h-5 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center text-xs font-bold transition-colors cursor-pointer"
            aria-label="Close notification"
          >
            ✕
          </button>
        </div>
      )}

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">

        {/* SECTION: CONNECTED SENIORS LIST */}
        <div className="bg-white rounded-3xl p-6 border border-teal-200/80 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center font-black border border-teal-200">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-black text-slate-900 font-['Outfit',sans-serif]">
                  Connected Seniors
                </h2>
                <p className="text-xs text-slate-500">
                  Verified seniors linked to your caregiving guardian profile
                </p>
              </div>
            </div>

            <button
              type="button"
              id="connect-with-senior-btn"
              onClick={() => setIsConnectModalOpen(true)}
              className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-black rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-xs cursor-pointer shrink-0"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>+ Connect With a Senior</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {connections.map((conn) => (
              <div
                key={conn.id}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-teal-400 transition-all flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-teal-700 text-white font-black text-base flex items-center justify-center shrink-0">
                    {conn.seniorName.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-extrabold text-sm text-slate-900 truncate">
                        {conn.seniorName}
                      </span>
                      <RelationshipBadge relationship={conn.relationship} size="sm" />
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span>Senior ID: <strong className="font-mono text-slate-700">{conn.seniorId}</strong></span>
                      <span>•</span>
                      <IdentityVerificationBadge status={conn.seniorVerificationStatus} size="sm" />
                      <ConnectionStatusBadge status={conn.connectionStatus} size="sm" />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleViewSenior(conn)}
                    className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 rounded-xl text-xs font-extrabold flex items-center gap-1 transition-all cursor-pointer shadow-2xs"
                  >
                    <Eye className="w-3 h-3 text-slate-600" />
                    <span>View Senior</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Top Status & Safe Zone Hero Banner for Currently Focused Senior */}
        <div className="bg-white rounded-3xl p-6 border border-amber-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-900 font-black text-2xl flex items-center justify-center shrink-0 shadow-xs border border-amber-200">
              {selectedSeniorConn ? selectedSeniorConn.seniorName.slice(0, 2).toUpperCase() : 'EV'}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-black text-slate-900 font-['Outfit',sans-serif]">
                  {selectedSeniorConn?.seniorName || 'Eleanor Vance'}
                </h1>
                {selectedSeniorConn && (
                  <RelationshipBadge relationship={selectedSeniorConn.relationship} size="sm" />
                )}
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-950 border border-amber-300 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                  Safe & Active
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mt-1.5 font-medium">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-600" />
                  Home (Living Room)
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  Last movement 4m ago
                </span>
                <span className="flex items-center gap-1 text-amber-800 font-bold">
                  <Battery className="w-3.5 h-3.5 text-amber-600" />
                  Smartband 88%
                </span>
              </div>
            </div>
          </div>

          {/* Quick Action Buttons for Caregiver */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <button
              id="caregiver-call-btn"
              onClick={() => setIsCallModalOpen(true)}
              className="flex-1 md:flex-none px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs bg-amber-400 hover:bg-amber-500 active:bg-amber-600 text-slate-950"
            >
              <PhoneCall className="w-4 h-4 stroke-[2.5]" />
              <span>Call Eleanor</span>
            </button>

            <button
              id="caregiver-video-btn"
              onClick={() => setIsVideoModalOpen(true)}
              className="flex-1 md:flex-none px-4 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Video className="w-4 h-4 text-amber-700" />
              <span>HD Video Check-in</span>
            </button>
          </div>
        </div>

        {/* SECTION: LIVE REAL-TIME BIOMETRIC TELEMETRY HUD */}
        <LiveVitalsTelemetryCard seniorName={selectedSeniorConn?.seniorName || 'Eleanor Vance'} />

        {/* 3-Column Metrics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Live GPS Geofence & AI Scam Radar (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Live GPS Geofence Radar Widget */}
            <LiveGpsMapWidget gps={gps} onToggleBreach={() => realTimeTelemetry.toggleSafeZoneBreach()} />

            {/* AI Scam Interception & Security Radar */}
            <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 text-white shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-rose-400" />
                  <h3 className="text-base font-bold text-white">AI Scam Call Interceptor</h3>
                </div>
                {onTriggerScamCall && (
                  <button
                    type="button"
                    onClick={onTriggerScamCall}
                    className="px-2.5 py-1 rounded-lg bg-rose-600/30 hover:bg-rose-600/50 text-rose-300 border border-rose-500/50 text-[11px] font-bold cursor-pointer transition-colors"
                  >
                    + Test Call
                  </button>
                )}
              </div>

              <div className="space-y-3">
                {scamCalls.slice(0, 3).map((call) => (
                  <div
                    key={call.id}
                    className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-xs text-rose-300">
                        {call.callerName}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-rose-950 text-rose-400 border border-rose-800">
                        {call.riskScore}% FRAUD RISK
                      </span>
                    </div>
                    <div className="text-[11px] font-mono text-slate-400">
                      {call.callerNumber} • {call.timestamp}
                    </div>
                    <p className="text-xs text-slate-300 italic line-clamp-2">
                      {call.transcriptSnippet}
                    </p>
                    <div className="pt-1 flex items-center justify-between text-[10px]">
                      <span className="text-emerald-400 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Auto-Blocked by AI Guard</span>
                      </span>
                      <span className="text-slate-500">{call.threatType}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Live Event Stream */}
            <div className="bg-white rounded-3xl p-6 border border-amber-200/80 shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-amber-100">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-600" />
                  Live Activity Timeline
                </h3>
                <span className="text-[11px] font-bold text-amber-950 bg-amber-100 px-2 py-0.5 rounded border border-amber-300">
                  Today
                </span>
              </div>

              <div className="space-y-3.5 text-xs">
                {/* Dynamically display recent medication logs or active state */}
                {syncLogs && syncLogs.length > 0 ? (
                  syncLogs.slice(0, 4).map((log) => (
                    <div
                      key={log.id}
                      className={`flex items-start gap-3 p-3 rounded-2xl border ${
                        log.status === 'taken'
                          ? 'bg-amber-50/80 border-amber-300 text-amber-950'
                          : log.status === 'missed_alert_sent'
                          ? 'bg-amber-100/90 border-amber-400 text-amber-950'
                          : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    >
                      {log.status === 'taken' ? (
                        <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      ) : log.status === 'missed_alert_sent' ? (
                        <BellRing className="w-4 h-4 text-amber-700 shrink-0 mt-0.5 animate-pulse" />
                      ) : (
                        <Clock className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <div className="font-bold text-slate-900 flex items-center gap-1.5">
                          <span>{log.medicationName} ({log.dosage})</span>
                          <span className="text-[10px] text-slate-400">{log.timestamp}</span>
                        </div>
                        <p className="text-slate-600 mt-0.5">{log.details}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-3 text-center text-slate-400 text-xs">
                    No recent activity logs yet today.
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Middle Column: Active Medications & Telemetry Monitor (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Medications Compliance Tracker */}
            <div className="bg-white rounded-3xl p-6 border border-amber-200/80 shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-amber-100">
                <div className="flex items-center gap-2">
                  <Pill className="w-4 h-4 text-amber-600" />
                  <h3 className="text-base font-bold text-slate-900">Today's Medication Adherence</h3>
                </div>
                <span className="text-xs font-bold text-amber-950 bg-amber-100 px-2.5 py-0.5 rounded-full border border-amber-300">
                  {meds.filter((m) => m.taken).length}/{meds.length} Taken
                </span>
              </div>

              <div className="space-y-3">
                {meds.map((med) => (
                  <div
                    key={med.id}
                    className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                      med.taken
                        ? 'bg-amber-50/60 border-amber-300 text-slate-900'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="space-y-0.5 flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                          {med.timeSlot}
                        </span>
                        <span className="font-bold text-sm text-slate-900 truncate">
                          {med.name}
                        </span>
                        <span className="text-xs text-slate-500">({med.dosage})</span>
                      </div>
                      <div className="text-xs text-slate-500">
                        {med.instructions}
                      </div>
                      {med.taken && med.takenAt && (
                        <div className="text-[11px] font-bold text-amber-700 flex items-center gap-1 pt-0.5">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Logged taken at {med.takenAt}</span>
                        </div>
                      )}
                    </div>

                    <div className="shrink-0 flex items-center gap-2">
                      {med.taken ? (
                        <span className="px-2.5 py-1 bg-amber-400 text-slate-950 text-xs font-black rounded-xl">
                          CONFIRMED ✓
                        </span>
                      ) : (
                        <div className="flex items-center gap-1.5">
                          {recentlyAlertedMeds[med.id] ? (
                            <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-xl flex items-center gap-1">
                              <Check className="w-3 h-3" />
                              <span>Alert Dispatched</span>
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setSelectedNudgeMed(med)}
                              className="px-3 py-1.5 bg-amber-400 hover:bg-amber-500 active:bg-amber-600 text-slate-950 font-extrabold rounded-xl transition-all shadow-xs flex items-center gap-1.5 cursor-pointer text-xs"
                              title="Alert Eleanor to consume this medicine"
                            >
                              <BellRing className="w-3.5 h-3.5 animate-bounce stroke-[2.5]" />
                              <span>Alert Eleanor to Consume</span>
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Family Circle Chat & Coordination (3 cols) */}
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-amber-200/80 shadow-sm flex flex-col justify-between h-full min-h-[420px]">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-amber-100">
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-amber-600" />
                    Family Circle
                  </h3>
                  <span className="text-[10px] font-bold text-amber-950 bg-amber-100 px-2 py-0.5 rounded border border-amber-300">
                    Encrypted
                  </span>
                </div>

                <div className="space-y-3 mt-3 max-h-72 overflow-y-auto">
                  {messages.map((m) => (
                    <div key={m.id} className="p-3 rounded-2xl bg-amber-50/30 border border-amber-100 text-xs">
                      <div className="font-bold text-slate-900 flex items-center justify-between">
                        <span>{m.senderName}</span>
                        <span className="text-[10px] text-slate-400 font-normal">{m.time}</span>
                      </div>
                      <p className="text-slate-600 mt-1">{m.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSendMessage} className="mt-4 pt-3 border-t border-amber-100 flex gap-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Message to Eleanor's tablet..."
                  className="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-300 focus:border-amber-400 focus:ring-1 focus:ring-amber-200"
                />
                <button
                  type="submit"
                  className="p-2 bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold rounded-xl cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 stroke-[2.5]" />
                </button>
              </form>
            </div>
          </div>

        </div>

      </main>
    </div>
  );
};

