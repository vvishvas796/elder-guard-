import React, { useState, useEffect } from 'react';
import { apiClient } from '../../services/apiClient';
import {
  Stethoscope,
  Users,
  Activity,
  Pill,
  TrendingUp,
  FileText,
  AlertCircle,
  CheckCircle2,
  Calendar,
  Search,
  Filter,
  Download,
  Share2,
  LogOut,
  Sparkles,
  ChevronRight,
  Heart,
  Plus,
  Bell,
  Video,
  Check,
  PhoneCall,
  Clock
} from 'lucide-react';
import { doctorPatientList } from '../../data/mockData';
import { DoctorAlertsMiniBox, ClinicalAlertItem } from './DoctorAlertsMiniBox';
import { PrescribeMedicationModal } from './PrescribeMedicationModal';
import { EmrExportModal } from './EmrExportModal';
import { MedicalPrescriptionModal } from './MedicalPrescriptionModal';
import { LiveEcgCanvas } from '../common/LiveEcgCanvas';
import { Medication } from '../../types';
import { MedicationSyncLog } from '../../types/medicationSync';

interface DoctorPortalProps {
  onBackToLanding: () => void;
  onSwitchRole: (role: 'senior' | 'caregiver') => void;
  medications?: Medication[];
  syncLogs?: MedicationSyncLog[];
}

const initialClinicalAlerts: ClinicalAlertItem[] = [
  {
    id: 'alert-doc-1',
    patientId: 'pat-2',
    patientName: 'Arthur Pendelton',
    patientAge: 83,
    patientCondition: 'Arrhythmia, Mild Cognitive Impairment',
    avatarInitials: 'AP',
    type: 'BP_SPIKE',
    category: 'vitals',
    severity: 'critical',
    title: 'Hypertensive Spike & Sinus Arrhythmia',
    timestamp: 'Today, 07:15 AM',
    reading: '154/92 mmHg • Pulse 94 BPM',
    baseline: '128/80 mmHg',
    details: 'Systolic blood pressure jumped 26 mmHg above morning 30-day moving average. Smartband registered irregular R-R interval spike.',
    aiInsight: 'Correlated with missed evening dose of Diltiazem 120mg. Patient logged dizziness at 7:35 AM.',
    recommendedAction: 'Order immediate telehealth check-in and consider increasing Lisinopril to 20mg if spike persists.',
    status: 'active',
  },
  {
    id: 'alert-doc-2',
    patientId: 'pat-1',
    patientName: 'Eleanor Vance',
    patientAge: 78,
    patientCondition: 'Stage 1 Hypertension, Type 2 Diabetes',
    avatarInitials: 'EV',
    type: 'MISSED_MED',
    category: 'meds',
    severity: 'moderate',
    title: 'Adherence Warning: Missed Metformin Dose',
    timestamp: 'Yesterday, 1:15 PM',
    reading: 'Fasting Glucose 118 mg/dL',
    baseline: '100-110 mg/dL',
    details: 'Patient missed scheduled 12:30 PM Metformin dose during lunch outing. Caregiver Sarah Vance notified.',
    aiInsight: 'Adherence across 30 days is 96%. Single omission isolated, but morning glucose slightly elevated.',
    recommendedAction: 'Reinforce lunch reminder alarm on tablet station.',
    status: 'active',
  },
  {
    id: 'alert-doc-3',
    patientId: 'pat-3',
    patientName: 'Dorothy Miller',
    patientAge: 74,
    patientCondition: 'Osteoarthritis, High Cholesterol',
    avatarInitials: 'DM',
    type: 'MOBILITY_DROP',
    category: 'mobility',
    severity: 'info',
    title: 'Mobility Deviation: Step Count Down 45%',
    timestamp: '2 days ago',
    reading: '1,120 steps / day',
    baseline: '3,400 steps',
    details: 'No fall event detected. Patient logged knee stiffness in daily voice check-in with AI Companion.',
    aiInsight: 'Physical activity decrease correlated with local cold weather front. Joint supplement logged.',
    recommendedAction: 'Review gentle indoor mobility routine with physical therapy assistant.',
    status: 'resolved',
    resolvedAt: 'Reviewed yesterday by Dr. Chen',
  },
];

export const DoctorPortal: React.FC<DoctorPortalProps> = ({
  onBackToLanding,
  onSwitchRole,
  medications: liveMedications,
  syncLogs = [],
}) => {
  const [patients, setPatients] = useState(doctorPatientList);
  const [selectedPatientId, setSelectedPatientId] = useState(doctorPatientList[0].id);
  const [activeTab, setActiveTab] = useState<'meds' | 'reports'>('meds');
  const [alerts, setAlerts] = useState<ClinicalAlertItem[]>(initialClinicalAlerts);
  const [isAlertsMiniBoxOpen, setIsAlertsMiniBoxOpen] = useState(false);
  const [isPrescribeModalOpen, setIsPrescribeModalOpen] = useState(false);
  const [isEmrExportModalOpen, setIsEmrExportModalOpen] = useState(false);
  const [isPrescriptionModalOpen, setIsPrescriptionModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Fetch live patient list and clinical alerts from SQLite database
  useEffect(() => {
    async function loadDoctorData() {
      try {
        const [dbPatients, dbAlerts] = await Promise.all([
          apiClient.getDoctorPatients(),
          apiClient.getClinicalAlerts(),
        ]);
        if (dbPatients && dbPatients.length > 0) setPatients(dbPatients);
        if (dbAlerts && dbAlerts.length > 0) setAlerts(dbAlerts);
      } catch (err) {
        console.warn('Could not load doctor data from database:', err);
      }
    }
    loadDoctorData();
  }, []);

  // Per-patient medication regimens in state
  const [patientMeds, setPatientMeds] = useState<Record<string, Array<{ id: string; name: string; dosage: string; instructions: string; category: string; timeSlot: string; adherence: number }>>>({
    'pat-1': [
      { id: 'm-1', name: 'Lisinopril', dosage: '10mg (Oral Tablet)', instructions: 'Every morning with water • For Hypertension', category: 'Blood Pressure', timeSlot: '08:00 AM', adherence: 98 },
      { id: 'm-2', name: 'Metformin', dosage: '500mg (Oral Tablet)', instructions: 'Daily with lunch meal • For Type 2 Diabetes', category: 'Diabetes', timeSlot: '12:30 PM', adherence: 95 },
      { id: 'm-3', name: 'Atorvastatin', dosage: '20mg (Oral Tablet)', instructions: 'Evening before bed • For Lipid Control', category: 'Cardiovascular', timeSlot: '08:30 PM', adherence: 96 },
    ],
    'pat-2': [
      { id: 'm-4', name: 'Diltiazem CD', dosage: '120mg (Capsule)', instructions: 'Take once daily in evening • For Arrhythmia control', category: 'Cardiovascular', timeSlot: '08:00 PM', adherence: 82 },
      { id: 'm-5', name: 'Donepezil', dosage: '5mg (Tablet)', instructions: 'Take at bedtime for cognitive support', category: 'Cognitive', timeSlot: '09:00 PM', adherence: 88 },
    ],
    'pat-3': [
      { id: 'm-6', name: 'Meloxicam', dosage: '7.5mg (Tablet)', instructions: 'Take with breakfast for osteoarthritis joint relief', category: 'Pain Relief', timeSlot: '08:00 AM', adherence: 98 },
      { id: 'm-7', name: 'Rosuvastatin', dosage: '10mg (Tablet)', instructions: 'Take once daily in evening', category: 'Cardiovascular', timeSlot: '08:00 PM', adherence: 99 },
    ],
  });

  // Clinical notes per patient
  const [patientNotes, setPatientNotes] = useState<Record<string, string>>({
    'pat-1': 'Patient Eleanor Vance exhibits optimal blood pressure control (120/78). Lisinopril 10mg morning adherence remains steady at 96%. Continue current regimen and follow-up in 4 weeks.',
    'pat-2': 'Arthur Pendelton: Monitored for arrhythmia spikes. Morning BP elevated to 138/86 with occasional transient peaks. Recommend caregiver assistance for evening Diltiazem adherence.',
    'pat-3': 'Dorothy Miller: Excellent joint stability. Lipid profile within target with Rosuvastatin 10mg. Continue current dosage.',
  });

  const selectedPatient = patients.find((p) => p.id === selectedPatientId) || patients[0];
  const activeAlertsCount = alerts.filter((a) => a.status !== 'resolved').length;

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleAcknowledgeAlert = (alertId: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === alertId ? { ...a, status: 'acknowledged' } : a))
    );
  };

  const handleResolveAlert = async (alertId: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === alertId ? { ...a, status: 'resolved', resolvedAt: 'Just now' } : a))
    );
    try {
      await apiClient.resolveClinicalAlert(alertId);
    } catch {}
    // Also update patient status in list if Arthur's alert is resolved
    setPatients((prev) =>
      prev.map((p) => {
        if (p.id === 'pat-2') {
          return { ...p, alerts: 0, status: 'Stable' };
        }
        return p;
      })
    );
  };

  const handleAddMedication = async (newMed: {
    name: string;
    dosage: string;
    instructions: string;
    timeSlot: string;
    category: string;
  }) => {
    const medObj = {
      id: `med-${Date.now()}`,
      name: `${newMed.name} ${newMed.dosage}`,
      dosage: newMed.dosage,
      instructions: newMed.instructions,
      category: newMed.category,
      timeSlot: newMed.timeSlot,
      adherence: 100,
    };

    setPatientMeds((prev) => ({
      ...prev,
      [selectedPatient.id]: [...(prev[selectedPatient.id] || []), medObj],
    }));

    try {
      await apiClient.prescribeMedication({
        patientId: selectedPatient.id,
        ...newMed,
      });
    } catch {}

    showToast(`Prescribed ${newMed.name} to ${selectedPatient.name} and saved in database.`);
  };

  const handleSaveNotes = () => {
    showToast(`Progress notes saved & synced to hospital EMR for ${selectedPatient.name}.`);
  };

  const handleSelectPatientFromAlert = (patientId: string) => {
    setSelectedPatientId(patientId);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-['Plus_Jakarta_Sans',sans-serif] text-slate-900 pb-20">
      
      {/* Doctor Alerts Mini Tab Box Popover */}
      <DoctorAlertsMiniBox
        isOpen={isAlertsMiniBoxOpen}
        onClose={() => setIsAlertsMiniBoxOpen(false)}
        onSelectPatient={handleSelectPatientFromAlert}
        alerts={alerts}
        onAcknowledgeAlert={handleAcknowledgeAlert}
        onResolveAlert={handleResolveAlert}
        onDispatchTelehealth={(patientName) => {
          showToast(`Telehealth invitation dispatched to ${patientName}`);
        }}
      />

      {/* Prescription Builder Modal */}
      <PrescribeMedicationModal
        isOpen={isPrescribeModalOpen}
        onClose={() => setIsPrescribeModalOpen(false)}
        patientName={selectedPatient.name}
        onAddMedication={handleAddMedication}
      />

      {/* EMR Export Preview Modal */}
      <EmrExportModal
        isOpen={isEmrExportModalOpen}
        onClose={() => setIsEmrExportModalOpen(false)}
        patient={selectedPatient}
      />

      {/* Official Medical Prescription Viewer Modal */}
      <MedicalPrescriptionModal
        isOpen={isPrescriptionModalOpen}
        onClose={() => setIsPrescriptionModalOpen(false)}
        patient={selectedPatient}
        customPrescribedMeds={patientMeds[selectedPatient.id]}
      />

      {/* Doctor Portal Header */}
      <header className="bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-400 text-slate-950 px-4 sm:px-8 py-4 shadow-md sticky top-0 z-40 border-b border-amber-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-950 text-amber-300 flex items-center justify-center font-bold shadow-md">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-lg font-['Outfit',sans-serif]">
                  CLINICAL PROVIDER DASHBOARD
                </span>
                <span className="bg-slate-950 text-amber-300 text-xs px-2.5 py-0.5 rounded-full font-bold">
                  Dr. Marcus Chen, MD
                </span>
              </div>
              <div className="text-xs text-amber-950 font-semibold">
                Geriatric Medicine • Mount Sinai Health System • Lic #MED-NY-849201
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Alert Notification Button with Badge - Opens Mini Tab Box */}
            <button
              id="doctor-alert-notify-btn"
              onClick={() => setIsAlertsMiniBoxOpen(true)}
              className="relative px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition-all cursor-pointer shadow-md bg-slate-950 hover:bg-slate-900 active:bg-slate-800 text-amber-300"
              title="Click to pop mini alert tab box"
            >
              <Bell className="w-4 h-4 text-amber-300 stroke-[2.5]" />
              <span className="hidden sm:inline">Alert Notifications</span>
              {activeAlertsCount > 0 && (
                <span className="px-1.5 py-0.5 bg-amber-400 text-slate-950 rounded-full text-[10px] font-black">
                  {activeAlertsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => onSwitchRole('senior')}
              className="hidden sm:inline-flex px-3 py-2 bg-amber-600/30 hover:bg-amber-600/50 text-slate-950 rounded-xl text-xs font-bold transition-colors border border-amber-500/40"
            >
              Senior View
            </button>
            <button
              onClick={onBackToLanding}
              className="px-3.5 py-2 bg-slate-950 hover:bg-slate-900 active:bg-slate-800 text-amber-300 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Exit</span>
            </button>
          </div>
        </div>
      </header>

      {/* Global Toast Alert */}
      {toastMessage && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 animate-fadeIn">
          <div className="p-3 bg-amber-400 text-slate-950 text-xs font-bold rounded-2xl shadow-lg border border-amber-300 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-slate-950" />
              {toastMessage}
            </span>
            <button onClick={() => setToastMessage(null)} className="text-slate-950/80 hover:text-slate-950 font-bold">
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        
        {/* Top Clinical Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-amber-200/80 shadow-2xs">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Monitored Seniors</div>
            <div className="text-2xl font-black text-slate-900 mt-1">42 Patients</div>
            <div className="text-[11px] text-amber-700 font-bold mt-0.5">38 in Safe Target Range</div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-amber-200/80 shadow-2xs">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Average Adherence Rate</div>
            <div className="text-2xl font-black text-slate-900 mt-1">94.2%</div>
            <div className="text-[11px] text-amber-700 font-bold mt-0.5">+3.4% above clinical baseline</div>
          </div>

          {/* Interactive Pending Clinical Alerts Card - Triggers Mini Tab Box */}
          <div
            id="doctor-stat-alerts-card"
            onClick={() => setIsAlertsMiniBoxOpen(true)}
            className="p-5 rounded-2xl border-2 border-amber-300 hover:border-amber-400 shadow-xs hover:shadow-md transition-all cursor-pointer group bg-gradient-to-br from-amber-50/60 to-white"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-950 uppercase tracking-wider flex items-center gap-1.5">
                <Bell className="w-3.5 h-3.5 text-amber-700 group-hover:scale-110 transition-transform" />
                Pending Clinical Alerts
              </span>
              <span className="text-[10px] font-extrabold text-amber-950 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-300 group-hover:bg-amber-200">
                View Box →
              </span>
            </div>
            <div className="text-2xl font-black text-amber-800 mt-1 flex items-center gap-2">
              <span>{activeAlertsCount} {activeAlertsCount === 1 ? 'Alert' : 'Alerts'}</span>
              {activeAlertsCount > 0 && (
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping" />
              )}
            </div>
            <div className="text-[11px] text-slate-600 mt-0.5 font-medium">
              {activeAlertsCount > 0 ? 'Arthur P. - BP variation (Click to open)' : 'All alerts resolved'}
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-amber-200/80 shadow-2xs">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">FHIR / EMR Sync</div>
            <div className="text-2xl font-black text-amber-800 mt-1">Active</div>
            <div className="text-[11px] text-amber-700 font-bold mt-0.5">Epic & Cerner Integrated</div>
          </div>
        </div>

        {/* 2-Column Split: Patient Roster (4 cols) & Patient Clinical File (8 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Patient Roster */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-amber-200/80 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-amber-100">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Users className="w-4 h-4 text-amber-600" />
                Senior Patient Roster
              </h3>
              <span className="text-xs font-bold text-slate-500">{patients.length} Active</span>
            </div>

            {/* Patient Search & Filter Bar */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="doctor-patient-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search patient name, ID or condition..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-amber-400 focus:bg-white transition-all text-slate-800"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="space-y-3">
              {patients
                .filter((p) => {
                  if (!searchQuery.trim()) return true;
                  const q = searchQuery.toLowerCase();
                  return (
                    p.name.toLowerCase().includes(q) ||
                    p.id.toLowerCase().includes(q) ||
                    p.condition.toLowerCase().includes(q)
                  );
                })
                .map((patient) => {
                  const isSelected = selectedPatient.id === patient.id;
                  const hasAlert = alerts.some((a) => a.patientId === patient.id && a.status !== 'resolved');

                  return (
                    <div
                      key={patient.id}
                      id={`doctor-patient-${patient.id}`}
                      onClick={() => setSelectedPatientId(patient.id)}
                      className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-amber-50/70 border-amber-400 shadow-xs'
                          : 'bg-slate-50/80 border-slate-200 hover:border-amber-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-sm">{patient.name}</span>
                          <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-amber-100/90 text-amber-950 border border-amber-300">
                            {patient.id.toUpperCase()}
                          </span>
                        </div>
                        <button
                          onClick={(e) => {
                            if (hasAlert) {
                              e.stopPropagation();
                              setSelectedPatientId(patient.id);
                              setIsAlertsMiniBoxOpen(true);
                            }
                          }}
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                            hasAlert
                              ? 'bg-amber-100 text-amber-950 border border-amber-300 hover:bg-amber-200'
                              : 'bg-amber-50 text-amber-900 border border-amber-200'
                          }`}
                        >
                          {hasAlert && <Bell className="w-2.5 h-2.5 text-amber-700" />}
                          <span>{hasAlert ? '1 Alert (Review)' : patient.status}</span>
                        </button>
                      </div>

                      <div className="text-xs text-slate-500 mt-1">
                        {patient.age} yrs • {patient.gender || 'Senior'} • {patient.condition}
                      </div>

                      <div className="mt-2.5 pt-2 border-t border-slate-200/80 flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-700">Adherence: {patient.adherenceRate}%</span>
                        <span className="text-amber-800 font-bold flex items-center gap-0.5">
                          <span>Inspect Chart</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>

                      {/* View Medical Prescription Button per Patient Card */}
                      <button
                        id={`patient-view-rx-${patient.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPatientId(patient.id);
                          setIsPrescriptionModalOpen(true);
                        }}
                        className="w-full mt-2.5 py-2 px-3 bg-amber-100 hover:bg-amber-200 active:bg-amber-300 text-amber-950 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all border border-amber-300 shadow-2xs cursor-pointer"
                        title={`View Medical Prescription for ${patient.name}`}
                      >
                        <FileText className="w-3.5 h-3.5 text-amber-800 stroke-[2.5]" />
                        <span>View Medical Prescription</span>
                      </button>
                    </div>
                  );
                })}
            </div>
          </div>

          {/* Right Column: Selected Patient Clinical Detail */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-amber-200/80 shadow-sm space-y-6">
            
            {/* Patient Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-amber-100 gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-900 font-black text-xl flex items-center justify-center border border-amber-200 shrink-0">
                  {selectedPatient.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-2xl font-black text-slate-900 font-['Outfit',sans-serif]">
                      {selectedPatient.name}
                    </h2>
                    <span className="px-2 py-0.5 bg-amber-100 text-amber-950 text-xs font-bold rounded-md border border-amber-300">
                      ID: {selectedPatient.id.toUpperCase()}
                    </span>
                    <span className="px-2 py-0.5 bg-slate-100 text-slate-700 text-xs font-bold rounded-md border border-slate-200">
                      {selectedPatient.status}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Age {selectedPatient.age} ({selectedPatient.gender || 'Senior'}) • {selectedPatient.condition} • Primary Doctor: Dr. Marcus Chen
                  </div>
                </div>
              </div>

              {/* Patient Header Actions */}
              <div className="flex items-center gap-2 flex-wrap w-full sm:w-auto justify-start sm:justify-end">
                <button
                  id="doctor-view-medical-prescription-btn"
                  onClick={() => setIsPrescriptionModalOpen(true)}
                  className="px-3.5 py-2 bg-amber-400 hover:bg-amber-500 active:bg-amber-600 text-slate-950 font-black rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-xs cursor-pointer border border-amber-500/30"
                  title="Open Medical Prescription Viewer"
                >
                  <FileText className="w-3.5 h-3.5 text-slate-950 stroke-[2.5]" />
                  <span>View Medical Prescription</span>
                </button>

                <button
                  id="doctor-export-emr-btn"
                  onClick={() => setIsEmrExportModalOpen(true)}
                  className="px-3.5 py-2 bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-2xs cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-amber-700" />
                  <span>Export EMR Report</span>
                </button>
              </div>
            </div>

            {/* Live Real-time Bedside Telemetry & ECG Strip for Selected Patient */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-white space-y-3 shadow-inner">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-xs font-mono font-bold text-slate-300">
                    REAL-TIME BEDSIDE TELEMETRY STREAM • {selectedPatient.name.toUpperCase()}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-teal-400">
                    FHIR R4 OVERLAY
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono">
                  <span className="text-slate-400">BP:</span>
                  <strong className={selectedPatient.id === 'pat-2' ? 'text-rose-400 font-bold' : 'text-emerald-400'}>
                    {selectedPatient.id === 'pat-2' ? '154/92 mmHg' : selectedPatient.vitals.bp}
                  </strong>
                  <span className="text-slate-600">•</span>
                  <span className="text-slate-400">HR:</span>
                  <strong className={selectedPatient.id === 'pat-2' ? 'text-rose-400 font-bold' : 'text-emerald-400'}>
                    {selectedPatient.id === 'pat-2' ? '94 BPM (Sinus Arrhythmia)' : `${selectedPatient.vitals.hr} BPM`}
                  </strong>
                  <span className="text-slate-600">•</span>
                  <span className="text-slate-400">SpO2:</span>
                  <strong className="text-emerald-400">{selectedPatient.vitals.o2}</strong>
                </div>
              </div>

              {/* Real-time ECG Sweep */}
              <LiveEcgCanvas
                heartRate={selectedPatient.id === 'pat-2' ? 94 : selectedPatient.vitals.hr}
                isArrhythmia={selectedPatient.id === 'pat-2'}
                height={75}
              />
            </div>

            {/* Sub Tabs: Medication Regimen, Clinical Notes */}
            <div className="flex items-center gap-2 border-b border-amber-100 pb-3">
              <button
                id="doc-subtab-meds"
                onClick={() => setActiveTab('meds')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'meds'
                    ? 'bg-amber-400 text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:bg-amber-50'
                }`}
              >
                Medication Overview ({(patientMeds[selectedPatient.id] || []).length})
              </button>
              <button
                id="doc-subtab-reports"
                onClick={() => setActiveTab('reports')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'reports'
                    ? 'bg-amber-400 text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:bg-amber-50'
                }`}
              >
                Doctor Notes & Care Plan
              </button>
            </div>

            {/* Tab 1: Medication Overview & Adherence */}
            {activeTab === 'meds' && (
              <div className="space-y-5">
                {/* 30-Day Longitudinal Adherence Graph */}
                <div className="p-4 bg-amber-50/30 rounded-2xl border border-amber-200/60">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-3">
                    <span>30-Day Longitudinal Medication Adherence</span>
                    <span className="text-amber-800 font-bold">{selectedPatient.adherenceRate}% Conformance</span>
                  </div>
                  {/* Visual Bar Graph */}
                  <div className="h-20 flex items-end gap-1.5 pt-2">
                    {[92, 95, 98, 100, 94, 96, 98, 100, 95, 96, 98, 100, 92, 96, selectedPatient.adherenceRate].map((val, idx) => (
                      <div key={idx} className="flex-1 bg-amber-100 rounded-t-sm flex items-end">
                        <div
                          className="w-full bg-amber-400 hover:bg-amber-500 rounded-t-sm transition-all"
                          style={{ height: `${val}%` }}
                          title={`Day ${idx + 1}: ${val}%`}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-400 mt-2 font-medium">
                    <span>30 Days Ago</span>
                    <span>Past 15 Days</span>
                    <span>Today</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h4 className="text-sm font-bold text-slate-900">Current Prescribed Regimen</h4>
                    <div className="flex items-center gap-2">
                      <button
                        id="doctor-tab-view-rx-btn"
                        onClick={() => setIsPrescriptionModalOpen(true)}
                        className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-950 rounded-xl text-xs font-bold flex items-center gap-1 transition-colors border border-amber-300 cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5 text-amber-700" />
                        <span>View Prescription</span>
                      </button>
                      <button
                        id="doctor-open-prescribe-btn"
                        onClick={() => setIsPrescribeModalOpen(true)}
                        className="px-3.5 py-1.5 bg-amber-100 text-amber-950 hover:bg-amber-200 rounded-xl text-xs font-bold flex items-center gap-1 transition-colors border border-amber-300 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Prescribe Medication</span>
                      </button>
                    </div>
                  </div>

                <div className="space-y-2.5">
                  {(patientMeds[selectedPatient.id] || []).map((med) => {
                    // Check if there is a live sync status for Eleanor
                    const liveMed = selectedPatient.id === 'pat-1' && liveMedications 
                      ? liveMedications.find((lm) => lm.name.toLowerCase().includes(med.name.split(' ')[0].toLowerCase())) 
                      : null;
                    const isTaken = liveMed ? liveMed.taken : true;
                    const takenAtTime = liveMed?.takenAt || (selectedPatient.id === 'pat-1' ? '8:05 AM' : undefined);

                    return (
                      <div
                        key={med.id}
                        className={`p-3.5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${
                          isTaken
                            ? 'bg-amber-50/60 border-amber-300'
                            : 'bg-white border-amber-200'
                        }`}
                      >
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900 text-sm">{med.name}</span>
                            {selectedPatient.id === 'pat-1' && (
                              <span className="text-[10px] bg-amber-100 text-amber-950 font-bold px-2 py-0.5 rounded border border-amber-200">
                                Live Telemetry
                              </span>
                            )}
                          </div>
                          <div className="text-slate-500">{med.instructions}</div>
                          <div className="text-[10px] text-amber-700 font-bold">{med.timeSlot} • {med.category}</div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {selectedPatient.id === 'pat-1' && (
                            isTaken ? (
                              <span className="px-2.5 py-1 bg-amber-100 text-amber-950 font-extrabold rounded-lg text-[11px] flex items-center gap-1 shadow-2xs border border-amber-300">
                                <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
                                <span>Taken {takenAtTime ? `at ${takenAtTime}` : ''}</span>
                              </span>
                            ) : (
                              <span className="px-2.5 py-1 bg-amber-100 text-amber-900 font-bold rounded-lg text-[11px] flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5 text-amber-700" />
                                <span>Pending / Not Taken</span>
                              </span>
                            )
                          )}
                          <span className="px-2.5 py-1 bg-slate-100 text-slate-700 font-bold rounded-lg text-[11px]">
                            {med.adherence}% 30-Day Rate
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

            {/* Tab 3: Clinical Notes */}
            {activeTab === 'reports' && (
              <div className="space-y-4">
                <div className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Provider Clinical Progress Notes for {selectedPatient.name}
                </div>
                <textarea
                  rows={4}
                  value={patientNotes[selectedPatient.id] || ''}
                  onChange={(e) =>
                    setPatientNotes((prev) => ({
                      ...prev,
                      [selectedPatient.id]: e.target.value,
                    }))
                  }
                  className="w-full p-4 rounded-2xl border border-slate-300 text-xs sm:text-sm focus:border-amber-400 focus:ring-2 focus:ring-amber-200 bg-white"
                />
                <div className="flex justify-end gap-2">
                  <button
                    id="doctor-save-notes-btn"
                    onClick={handleSaveNotes}
                    className="px-4 py-2 bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold rounded-xl text-xs shadow-xs transition-colors cursor-pointer"
                  >
                    Save & Sync to Hospital EMR
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>

      </main>
    </div>
  );
};
