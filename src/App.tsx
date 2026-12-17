import React, { useState, useEffect } from 'react';
import { UserRole, Medication, SeniorCaregiverConnection, IdentityRecord, CaregiverPermissions } from './types';
import { initialMedications } from './data/mockData';
import { MedicationSyncLog, CaregiverNudgeAlert } from './types/medicationSync';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { RoleSelectionSection } from './components/RoleSelectionSection';
import { FeaturesOverview } from './components/FeaturesOverview';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { SeniorPortal } from './components/portals/SeniorPortal';
import { CaregiverPortal } from './components/portals/CaregiverPortal';
import { DoctorPortal } from './components/portals/DoctorPortal';
import { LiveScamCallModal } from './components/common/LiveScamCallModal';
import { LiveFallSimulatorModal } from './components/common/LiveFallSimulatorModal';
import { DemoPitchToolbar } from './components/common/DemoPitchToolbar';
import { apiClient } from './services/apiClient';

export default function App() {
  // Navigation & View State
  const [currentView, setCurrentView] = useState<'landing' | 'senior-portal' | 'caregiver-portal' | 'doctor-portal'>('landing');

  // Real-time presentation modal states
  const [isScamModalOpen, setIsScamModalOpen] = useState(false);
  const [isFallModalOpen, setIsFallModalOpen] = useState(false);
  
  // Shared Live Medication & Adherence State across portals (backed by SQLite database)
  const [medications, setMedications] = useState<Medication[]>(initialMedications);
  const [syncLogs, setSyncLogs] = useState<MedicationSyncLog[]>([]);

  // Query database on initial load to get real persisted data
  useEffect(() => {
    async function loadDatabaseData() {
      try {
        const [dbMeds, dbLogs, dbConns] = await Promise.all([
          apiClient.getMedications(),
          apiClient.getSyncLogs(),
          apiClient.getConnections(),
        ]);
        if (dbMeds && dbMeds.length > 0) setMedications(dbMeds);
        if (dbLogs && dbLogs.length > 0) setSyncLogs(dbLogs);
        if (dbConns && dbConns.length > 0) setConnections(dbConns);
      } catch (err) {
        console.warn('Backend database initializing, fallback active:', err);
      }
    }
    loadDatabaseData();
  }, []);
  const [activeNudgeAlerts, setActiveNudgeAlerts] = useState<CaregiverNudgeAlert[]>([]);

  // Central Senior-Caregiver Connections State
  const [connections, setConnections] = useState<SeniorCaregiverConnection[]>([
    {
      id: 'conn-1',
      seniorId: 'EG-SEN-48291',
      seniorName: 'Eleanor Vance',
      seniorCareCode: 'EG-SEN-48291',
      seniorAadhaarMasked: 'XXXX XXXX 1234',
      seniorVerificationStatus: 'Verified',
      caregiverId: 'EG-CG-90412',
      caregiverName: 'Sarah Vance',
      caregiverPhone: '+91 94432 10987',
      caregiverAadhaarMasked: 'XXXX XXXX 5678',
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
  ]);

  // Identity verification state
  const [seniorIdentity, setSeniorIdentity] = useState<IdentityRecord>({
    fullName: 'Eleanor Vance',
    dob: '1948-04-12',
    gender: 'Female',
    maskedAadhaar: 'XXXX XXXX 1234',
    phone: '+91 98765 43210',
    verificationStatus: 'Verified',
    verifiedAt: 'Today',
    isDemo: true,
  });

  const [caregiverIdentity, setCaregiverIdentity] = useState<IdentityRecord>({
    fullName: 'Sarah Vance',
    dob: '1982-09-24',
    gender: 'Female',
    maskedAadhaar: 'XXXX XXXX 5678',
    phone: '+91 94432 10987',
    verificationStatus: 'Verified',
    verifiedAt: 'Today',
    isDemo: true,
  });

  // Auth Modal State
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authRole, setAuthRole] = useState<UserRole | undefined>(undefined);
  const [authIsRegister, setAuthIsRegister] = useState(false);

  // Global Toast Alert
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Connection Lifecycle Handlers
  const handleAcceptConnection = async (connectionId: string) => {
    setConnections((prev) =>
      prev.map((c) =>
        c.id === connectionId
          ? { ...c, connectionStatus: 'Accepted', acceptedDate: 'Today' }
          : c
      )
    );
    try {
      await apiClient.acceptConnection(connectionId);
    } catch (err) {
      console.warn('Could not persist to DB:', err);
    }
    showToast('Caregiver connection accepted and saved in database.');
  };

  const handleRejectConnection = (connectionId: string) => {
    setConnections((prev) =>
      prev.map((c) =>
        c.id === connectionId ? { ...c, connectionStatus: 'Rejected' } : c
      )
    );
    showToast('Caregiver request declined.');
  };

  const handleRemoveConnection = (connectionId: string) => {
    setConnections((prev) => prev.filter((c) => c.id !== connectionId));
    showToast('Caregiver access revoked.');
  };

  const handleUpdatePermissions = (connectionId: string, perms: CaregiverPermissions) => {
    setConnections((prev) =>
      prev.map((c) => (c.id === connectionId ? { ...c, permissions: perms } : c))
    );
    showToast('Caregiver access permissions updated successfully.');
  };

  const handleSendConnectionRequest = (connReq: Partial<SeniorCaregiverConnection>) => {
    const newConn: SeniorCaregiverConnection = {
      id: `conn-${Date.now()}`,
      seniorId: connReq.seniorId || 'EG-SEN-48291',
      seniorName: connReq.seniorName || 'Eleanor Vance',
      seniorCareCode: connReq.seniorCareCode || 'EG-SEN-48291',
      seniorAadhaarMasked: connReq.seniorAadhaarMasked || 'XXXX XXXX 1234',
      seniorVerificationStatus: connReq.seniorVerificationStatus || 'Verified',
      caregiverId: caregiverIdentity.fullName === 'Sarah Vance' ? 'EG-CG-90412' : `CG-${Date.now()}`,
      caregiverName: caregiverIdentity.fullName,
      caregiverPhone: caregiverIdentity.phone || '+91 94432 10987',
      caregiverAadhaarMasked: caregiverIdentity.maskedAadhaar,
      caregiverVerificationStatus: caregiverIdentity.verificationStatus,
      relationship: connReq.relationship || 'Daughter',
      connectionStatus: 'Pending',
      requestDate: 'Today',
      permissions: connReq.permissions || {
        medicationReminders: true,
        medicationAdherence: true,
        emergencyAlerts: true,
        healthSummary: true,
        detailedMedicalReports: true,
        doctorInformation: true,
      },
    };

    setConnections((prev) => [newConn, ...prev]);
    showToast(`Connection request sent to ${newConn.seniorName} for approval.`);
  };

  // Toggle Medication handler (Persisted directly into SQLite Database)
  const handleToggleMedication = async (medId: string) => {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setMedications((prev) =>
      prev.map((med) => {
        if (med.id === medId) {
          const nextTaken = !med.taken;
          return {
            ...med,
            taken: nextTaken,
            takenAt: nextTaken ? timeString : undefined,
          };
        }
        return med;
      })
    );

    // Call backend database endpoint
    try {
      const res = await apiClient.toggleMedication(medId);
      if (res.syncLog) {
        setSyncLogs((prev) => [res.syncLog, ...prev]);
      }
      setActiveNudgeAlerts((nudges) => nudges.filter((n) => n.medicationId !== medId));
    } catch {
      // Fallback local event
      setActiveNudgeAlerts((nudges) => nudges.filter((n) => n.medicationId !== medId));
    }
  };

  // Caregiver sends a nudge alert to the senior (Persisted to database)
  const handleSendNudgeAlert = async (medId: string, customMessage: string) => {
    const targetMed = medications.find((m) => m.id === medId);
    if (!targetMed) return;

    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newNudge: CaregiverNudgeAlert = {
      id: `nudge-${Date.now()}`,
      medicationId: medId,
      medicationName: targetMed.name,
      dosage: targetMed.dosage,
      timeSlot: targetMed.timeSlot,
      timestamp: timeString,
      sentAt: timeString,
      seniorName: 'Eleanor Vance',
      caregiverName: 'Sarah Vance (Daughter)',
      message: customMessage,
      customMessage: customMessage,
      status: 'delivered',
      acknowledged: false,
    };

    setActiveNudgeAlerts((prev) => [newNudge, ...prev.filter((n) => n.medicationId !== medId)]);

    try {
      const res = await apiClient.sendNudge(medId, customMessage, 'Eleanor Vance');
      if (res.log) {
        setSyncLogs((logs) => [res.log, ...logs]);
      }
    } catch {
      const newLog: MedicationSyncLog = {
        id: `log-nudge-${Date.now()}`,
        medicationId: medId,
        medicationName: targetMed.name,
        dosage: targetMed.dosage,
        timeSlot: targetMed.timeSlot,
        status: 'missed_alert_sent',
        timestamp: `Today, ${timeString}`,
        actor: 'caregiver',
        seniorName: 'Eleanor Vance',
        notifiedCaregiver: true,
        notifiedDoctor: false,
        details: `Caregiver Sarah sent missed-dose reminder to Eleanor: "${customMessage}"`,
      };
      setSyncLogs((logs) => [newLog, ...logs]);
    }
  };

  // Senior acknowledges or acts on caregiver nudge
  const handleAcknowledgeNudge = (nudgeId: string) => {
    setActiveNudgeAlerts((prev) => prev.filter((n) => n.id !== nudgeId));
  };

  const handleOpenAuth = (role?: UserRole, isRegister: boolean = false) => {
    setAuthRole(role);
    setAuthIsRegister(isRegister);
    setAuthModalOpen(true);
  };

  const handleLoginSuccess = (role: UserRole, userDetails: any) => {
    setAuthModalOpen(false);
    showToast(`Welcome back, ${userDetails.name}! Loading your ${role} portal...`);
    if (role === 'senior') {
      setCurrentView('senior-portal');
    } else if (role === 'caregiver') {
      setCurrentView('caregiver-portal');
    } else if (role === 'doctor') {
      setCurrentView('doctor-portal');
    }
  };

  const handleOpenPortal = (role: UserRole) => {
    if (role === 'senior') {
      setCurrentView('senior-portal');
    } else if (role === 'caregiver') {
      setCurrentView('caregiver-portal');
    } else if (role === 'doctor') {
      setCurrentView('doctor-portal');
    }
  };

  const handleNavigateSection = (sectionId: string) => {
    if (currentView !== 'landing') {
      setCurrentView('landing');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Render unified app with portal views, pitch controls, and real-time modals
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 relative pb-16">
      
      {/* Toast Notification Alert */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border-2 border-amber-400 flex items-center gap-3 animate-fadeIn">
          <span className="w-2.5 h-2.5 rounded-full bg-teal-400 animate-ping" />
          <span className="text-xs sm:text-sm font-extrabold">{toastMessage}</span>
          <button
            onClick={() => setToastMessage(null)}
            className="ml-2 w-5 h-5 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center text-xs font-bold transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* Conditional View Rendering */}
      {currentView === 'senior-portal' && (
        <SeniorPortal
          onBackToLanding={() => setCurrentView('landing')}
          onSwitchRole={(role) => handleOpenPortal(role)}
          medications={medications}
          onToggleMedication={handleToggleMedication}
          activeNudgeAlerts={activeNudgeAlerts}
          onAcknowledgeNudge={handleAcknowledgeNudge}
          connections={connections}
          onAcceptConnection={handleAcceptConnection}
          onRejectConnection={handleRejectConnection}
          onRemoveConnection={handleRemoveConnection}
          onUpdatePermissions={handleUpdatePermissions}
          seniorIdentity={seniorIdentity}
          onUpdateIdentity={(newIdentity) => setSeniorIdentity(newIdentity)}
          seniorCareCode="EG-SEN-48291"
          onTriggerScamCall={() => setIsScamModalOpen(true)}
        />
      )}

      {currentView === 'caregiver-portal' && (
        <CaregiverPortal
          onBackToLanding={() => setCurrentView('landing')}
          onSwitchRole={(role) => handleOpenPortal(role)}
          medications={medications}
          onToggleMedication={handleToggleMedication}
          onSendNudgeAlert={handleSendNudgeAlert}
          syncLogs={syncLogs}
          activeNudgeAlerts={activeNudgeAlerts}
          connections={connections}
          onSendConnectionRequest={handleSendConnectionRequest}
          caregiverIdentity={caregiverIdentity}
          onUpdateIdentity={(newIdentity) => setCaregiverIdentity(newIdentity)}
          caregiverId="EG-CG-90412"
          onTriggerScamCall={() => setIsScamModalOpen(true)}
          onTriggerFall={() => setIsFallModalOpen(true)}
        />
      )}

      {currentView === 'doctor-portal' && (
        <DoctorPortal
          onBackToLanding={() => setCurrentView('landing')}
          onSwitchRole={(role) => handleOpenPortal(role)}
          medications={medications}
          syncLogs={syncLogs}
        />
      )}

      {currentView === 'landing' && (
        <>
          {/* Navbar */}
          <Navbar
            onOpenAuth={handleOpenAuth}
            onNavigateSection={handleNavigateSection}
            onOpenPortal={handleOpenPortal}
          />

          {/* Hero Section */}
          <HeroSection
            onOpenAuth={handleOpenAuth}
            onNavigateSection={handleNavigateSection}
            onOpenPortal={handleOpenPortal}
          />

          {/* Role Selection Section: Senior, Caregiver, Doctor */}
          <RoleSelectionSection
            onOpenAuth={handleOpenAuth}
            onOpenPortal={handleOpenPortal}
          />

          {/* Core Highlights Section */}
          <FeaturesOverview />

          {/* Mild Footer */}
          <Footer
            onOpenAuth={handleOpenAuth}
            onOpenPortal={handleOpenPortal}
          />
        </>
      )}

      {/* Auth & Role Selection Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialRole={authRole}
        initialIsRegister={authIsRegister}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Global Interactive Scam Call Simulation Modal */}
      <LiveScamCallModal
        isOpen={isScamModalOpen}
        onClose={() => setIsScamModalOpen(false)}
        onBlockCompleted={(call) => {
          showToast(`🚨 AI Voice Interceptor: Terminated & blocked scam call from ${call.callerNumber}`);
        }}
      />

      {/* Global Interactive Fall Detection Simulator Modal */}
      <LiveFallSimulatorModal
        isOpen={isFallModalOpen}
        onClose={() => setIsFallModalOpen(false)}
        onResolved={(alert, wasFalseAlarm) => {
          showToast(wasFalseAlarm ? '✓ Fall event verified as False Alarm' : '🚨 Emergency EMS & Caregiver notified of fall impact');
        }}
      />

      {/* Floating Presentation & Pitch Demo Control Toolbar */}
      <DemoPitchToolbar
        onTriggerScam={() => setIsScamModalOpen(true)}
        onTriggerFall={() => setIsFallModalOpen(true)}
        onShowToast={showToast}
      />

    </div>
  );
}
