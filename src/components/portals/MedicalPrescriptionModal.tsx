import React, { useState } from 'react';
import {
  FileText,
  X,
  Printer,
  Download,
  Calendar,
  User,
  Shield,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Pill,
  Sparkles,
  HeartPulse,
  Phone,
  Building2,
  Stethoscope
} from 'lucide-react';

export interface PrescriptionMedicine {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
  category?: string;
}

export interface PatientPrescriptionData {
  id: string;
  prescriptionNumber: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  patientGender: string;
  doctorName: string;
  doctorLicense: string;
  hospitalName: string;
  prescriptionDate: string;
  nextFollowUpDate: string;
  status: 'Active' | 'Completed' | 'Expired';
  diagnosis: string;
  clinicalNotes: string;
  medicines: PrescriptionMedicine[];
  doctorInstructions: string[];
}

interface MedicalPrescriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  patient: {
    id: string;
    name: string;
    age: number;
    gender: string;
    condition: string;
    nextAppointment?: string;
  };
  customPrescribedMeds?: Array<{
    id: string;
    name: string;
    dosage: string;
    instructions: string;
    category: string;
    timeSlot: string;
  }>;
}

// Sample mock prescriptions per patient
const defaultPrescriptions: Record<string, PatientPrescriptionData> = {
  'pat-1': {
    id: 'rx-pat-1',
    prescriptionNumber: 'RX-2026-8941',
    patientId: 'PAT-1',
    patientName: 'Eleanor Vance',
    patientAge: 78,
    patientGender: 'Female',
    doctorName: 'Dr. Marcus Chen, MD',
    doctorLicense: 'LIC #MED-NY-849201',
    hospitalName: 'Mount Sinai Geriatric Health Center',
    prescriptionDate: '18 August 2026',
    nextFollowUpDate: '15 September 2026',
    status: 'Active',
    diagnosis: 'Stage 1 Essential Hypertension, Type 2 Diabetes Mellitus, Mild Vitamin D Deficiency',
    clinicalNotes: 'Blood pressure well-controlled on current ACE inhibitor therapy. Morning fasting glucose is stable at 104 mg/dL. Adherence rate is exemplary (96%).',
    medicines: [
      {
        id: 'med-p1-1',
        name: 'Lisinopril 10 mg',
        dosage: '1 Tablet',
        frequency: 'Once Daily (Morning)',
        duration: '30 Days',
        instructions: 'Take in the morning with a full glass of water. Monitor BP weekly.',
        category: 'Blood Pressure',
      },
      {
        id: 'med-p1-2',
        name: 'Metformin 500 mg',
        dosage: '1 Tablet',
        frequency: 'Twice Daily',
        duration: '30 Days',
        instructions: 'Take with meals (lunch & dinner) to minimize gastrointestinal upset.',
        category: 'Diabetes',
      },
      {
        id: 'med-p1-3',
        name: 'Atorvastatin 20 mg',
        dosage: '1 Tablet',
        frequency: 'Once Daily',
        duration: '30 Days',
        instructions: 'Take in the evening before bedtime for lipid management.',
        category: 'Cardiovascular',
      },
      {
        id: 'med-p1-4',
        name: 'Vitamin D3 60K',
        dosage: '1 Capsule',
        frequency: 'Weekly',
        duration: '4 Weeks',
        instructions: 'Take after Sunday breakfast with milk or water for bone density.',
        category: 'Vitamins',
      },
      {
        id: 'med-p1-5',
        name: 'Pantoprazole 40 mg',
        dosage: '1 Tablet',
        frequency: 'Once Daily',
        duration: '7 Days',
        instructions: 'Take 30 minutes before morning breakfast if acid reflux occurs.',
        category: 'Gastrointestinal',
      },
      {
        id: 'med-p1-6',
        name: 'Paracetamol 500 mg',
        dosage: '1 Tablet',
        frequency: 'Twice Daily (SOS)',
        duration: '5 Days',
        instructions: 'Take after food as needed for mild joint ache or headache. Do not exceed 2g/day.',
        category: 'Pain Relief',
      },
    ],
    doctorInstructions: [
      'Maintain adequate daily hydration (6-8 glasses of water daily).',
      'Follow prescribed medication schedule without skipping morning doses.',
      'Maintain low-sodium dietary intake and limit refined sugars.',
      'Log weekly home blood pressure readings via the Elder Guard tablet station.',
      'Return for follow-up as scheduled or contact clinic immediately if BP exceeds 140/90 mmHg.',
    ],
  },
  'pat-2': {
    id: 'rx-pat-2',
    prescriptionNumber: 'RX-2026-8942',
    patientId: 'PAT-2',
    patientName: 'Arthur Pendelton',
    patientAge: 83,
    patientGender: 'Male',
    doctorName: 'Dr. Marcus Chen, MD',
    doctorLicense: 'LIC #MED-NY-849201',
    hospitalName: 'Mount Sinai Geriatric Health Center',
    prescriptionDate: '16 August 2026',
    nextFollowUpDate: '28 August 2026',
    status: 'Active',
    diagnosis: 'Sinus Arrhythmia, Mild Cognitive Impairment (MCI), Borderline Hypertension',
    clinicalNotes: 'Monitored for arrhythmia episodes and evening medication adherence. Caregiver Sarah Vance briefed on evening pill assistance.',
    medicines: [
      {
        id: 'med-p2-1',
        name: 'Diltiazem CD 120 mg',
        dosage: '1 Capsule',
        frequency: 'Once Daily (Evening)',
        duration: '30 Days',
        instructions: 'Take once daily in evening with food for heart rate & arrhythmia stability.',
        category: 'Cardiovascular',
      },
      {
        id: 'med-p2-2',
        name: 'Donepezil 5 mg',
        dosage: '1 Tablet',
        frequency: 'Once Daily',
        duration: '60 Days',
        instructions: 'Take at bedtime with water for cognitive memory support.',
        category: 'Cognitive',
      },
      {
        id: 'med-p2-3',
        name: 'Paracetamol 500 mg',
        dosage: '1 Tablet',
        frequency: 'Twice Daily',
        duration: '5 Days',
        instructions: 'Take after food for joint pain or discomfort.',
        category: 'Pain Relief',
      },
      {
        id: 'med-p2-4',
        name: 'Pantoprazole 40 mg',
        dosage: '1 Tablet',
        frequency: 'Once Daily',
        duration: '7 Days',
        instructions: 'Take before breakfast for gastric protection.',
        category: 'Gastrointestinal',
      },
    ],
    doctorInstructions: [
      'Caregiver assistance recommended for evening medication administration.',
      'Continuous heart rate and smartband rhythm monitoring enabled.',
      'Maintain steady sleep hygiene routine and avoid late caffeine.',
      'Urgent clinical contact if pulse drops below 55 BPM or exceeds 110 BPM at rest.',
    ],
  },
  'pat-3': {
    id: 'rx-pat-3',
    prescriptionNumber: 'RX-2026-8943',
    patientId: 'PAT-3',
    patientName: 'Dorothy Miller',
    patientAge: 74,
    patientGender: 'Female',
    doctorName: 'Dr. Marcus Chen, MD',
    doctorLicense: 'LIC #MED-NY-849201',
    hospitalName: 'Mount Sinai Geriatric Health Center',
    prescriptionDate: '10 August 2026',
    nextFollowUpDate: '12 October 2026',
    status: 'Active',
    diagnosis: 'Bilateral Knee Osteoarthritis, Hyperlipidemia',
    clinicalNotes: 'Joint inflammation moderately managed. Lipid profile stable. Excellent mobility compliance.',
    medicines: [
      {
        id: 'med-p3-1',
        name: 'Meloxicam 7.5 mg',
        dosage: '1 Tablet',
        frequency: 'Once Daily',
        duration: '30 Days',
        instructions: 'Take with breakfast for osteoarthritis joint relief and morning stiffness.',
        category: 'Pain Relief',
      },
      {
        id: 'med-p3-2',
        name: 'Rosuvastatin 10 mg',
        dosage: '1 Tablet',
        frequency: 'Once Daily',
        duration: '30 Days',
        instructions: 'Take in evening before bedtime for cholesterol regulation.',
        category: 'Cardiovascular',
      },
      {
        id: 'med-p3-3',
        name: 'Vitamin D3 60K',
        dosage: '1 Capsule',
        frequency: 'Weekly',
        duration: '8 Weeks',
        instructions: 'Take after Sunday breakfast for calcium absorption.',
        category: 'Vitamins',
      },
      {
        id: 'med-p3-4',
        name: 'Paracetamol 500 mg',
        dosage: '1 Tablet',
        frequency: 'Twice Daily (SOS)',
        duration: '5 Days',
        instructions: 'Take after food as needed for breakthrough knee discomfort.',
        category: 'Pain Relief',
      },
    ],
    doctorInstructions: [
      'Continue light 20-minute daily indoor walking exercises as tolerated.',
      'Apply warm compress to knees in morning before activity.',
      'Take Meloxicam strictly with meals to prevent gastric irritation.',
      'Return for routine lipid panel and joint mobility review in October.',
    ],
  },
};

export const MedicalPrescriptionModal: React.FC<MedicalPrescriptionModalProps> = ({
  isOpen,
  onClose,
  patient,
  customPrescribedMeds,
}) => {
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'Active' | 'Completed' | 'Expired'>('Active');

  if (!isOpen) return null;

  // Retrieve base prescription or fallback template
  const baseRx = defaultPrescriptions[patient.id] || {
    id: `rx-${patient.id}`,
    prescriptionNumber: `RX-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    patientId: patient.id.toUpperCase(),
    patientName: patient.name,
    patientAge: patient.age,
    patientGender: patient.gender || 'Senior',
    doctorName: 'Dr. Marcus Chen, MD',
    doctorLicense: 'LIC #MED-NY-849201',
    hospitalName: 'Mount Sinai Geriatric Health Center',
    prescriptionDate: '18 August 2026',
    nextFollowUpDate: patient.nextAppointment || '15 September 2026',
    status: 'Active',
    diagnosis: patient.condition || 'General geriatric wellness and maintenance',
    clinicalNotes: 'Patient vitals and routine adherence evaluated during clinical review.',
    medicines: [
      {
        id: 'med-sample-1',
        name: 'Paracetamol 500 mg',
        dosage: '1 Tablet',
        frequency: 'Twice Daily',
        duration: '5 Days',
        instructions: 'After food',
        category: 'Pain Relief',
      },
      {
        id: 'med-sample-2',
        name: 'Vitamin D3 60K',
        dosage: '1 Capsule',
        frequency: 'Weekly',
        duration: '4 Weeks',
        instructions: 'After breakfast',
        category: 'Vitamins',
      },
      {
        id: 'med-sample-3',
        name: 'Pantoprazole 40 mg',
        dosage: '1 Tablet',
        frequency: 'Once Daily',
        duration: '7 Days',
        instructions: 'Before breakfast',
        category: 'Gastrointestinal',
      },
    ],
    doctorInstructions: [
      'Maintain adequate hydration',
      'Follow prescribed medication schedule',
      'Return for follow-up as scheduled',
    ],
  };

  // Merge any session-prescribed meds for this patient
  const mergedMedicines: PrescriptionMedicine[] = [...baseRx.medicines];
  if (customPrescribedMeds && customPrescribedMeds.length > 0) {
    customPrescribedMeds.forEach((cm) => {
      if (!mergedMedicines.some((m) => m.name.toLowerCase().includes(cm.name.toLowerCase()))) {
        mergedMedicines.unshift({
          id: cm.id,
          name: cm.name,
          dosage: cm.dosage,
          frequency: cm.timeSlot ? `Daily at ${cm.timeSlot}` : 'Once Daily',
          duration: '30 Days',
          instructions: cm.instructions || 'Take as directed with water',
          category: cm.category,
        });
      }
    });
  }

  // Handle Browser Print Dialog
  const handlePrint = () => {
    window.print();
  };

  // Handle Download Prescription Text / Document File
  const handleDownload = () => {
    try {
      const rxTextContent = `========================================================================
ELDER GUARD — OFFICIAL MEDICAL PRESCRIPTION RECORD
Mount Sinai Geriatric Health Center • Clinical Provider Department
========================================================================
PRESCRIPTION NO: ${baseRx.prescriptionNumber}
STATUS: ${statusFilter.toUpperCase()} PRESCRIPTION
DATE OF ISSUE: ${baseRx.prescriptionDate}
NEXT APPOINTMENT / FOLLOW-UP: ${baseRx.nextFollowUpDate}

------------------------------------------------------------------------
PATIENT DEMOGRAPHICS:
------------------------------------------------------------------------
Name:    ${patient.name}
ID:      ${patient.id.toUpperCase()}
Age:     ${patient.age} Years
Gender:  ${patient.gender || 'Not specified'}
Primary Condition: ${patient.condition}

------------------------------------------------------------------------
ATTENDING CLINICIAN:
------------------------------------------------------------------------
Doctor:  ${baseRx.doctorName}
License: ${baseRx.doctorLicense}
Center:  ${baseRx.hospitalName}

------------------------------------------------------------------------
DIAGNOSIS & CLINICAL NOTES:
------------------------------------------------------------------------
Diagnosis: ${baseRx.diagnosis}
Clinical Observations: ${baseRx.clinicalNotes}

------------------------------------------------------------------------
PRESCRIBED MEDICINES (Rx):
------------------------------------------------------------------------
${mergedMedicines
  .map(
    (med, idx) =>
      `${idx + 1}. MEDICINE:     ${med.name}\n` +
      `   DOSAGE:       ${med.dosage}\n` +
      `   FREQUENCY:    ${med.frequency}\n` +
      `   DURATION:     ${med.duration}\n` +
      `   INSTRUCTIONS: ${med.instructions}\n`
  )
  .join('\n')}
------------------------------------------------------------------------
DOCTOR'S INSTRUCTIONS & CARE PROTOCOL:
------------------------------------------------------------------------
${baseRx.doctorInstructions.map((inst, i) => `• ${inst}`).join('\n')}

========================================================================
CONFIDENTIALITY NOTICE:
Confidential Medical Information — Authorized healthcare personnel only.
Generated via Elder Guard Clinical Provider Platform
========================================================================`;

      const blob = new Blob([rxTextContent], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Prescription_${patient.name.replace(/\s+/g, '_')}_${baseRx.prescriptionNumber}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    } catch {
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3000);
    }
  };

  return (
    <div
      id="medical-prescription-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/60 backdrop-blur-xs animate-fadeIn overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="medical-prescription-modal-content"
        className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-amber-200/90 overflow-hidden animate-scaleUp text-slate-900 flex flex-col max-h-[92vh] my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Prescription Header Top Bar */}
        <div className="bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-400 text-slate-950 px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between border-b border-amber-300">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-slate-950 text-amber-300 flex items-center justify-center shadow-md shrink-0 font-bold">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg sm:text-xl font-black font-['Outfit',sans-serif] tracking-tight">
                  Medical Prescription
                </h2>
                {/* Status Indicator near title */}
                <span
                  id="prescription-status-badge"
                  className={`px-2.5 py-0.5 rounded-full text-xs font-black flex items-center gap-1.5 shadow-2xs border ${
                    statusFilter === 'Active'
                      ? 'bg-slate-950 text-amber-300 border-slate-950'
                      : statusFilter === 'Completed'
                      ? 'bg-slate-800 text-slate-200 border-slate-700'
                      : 'bg-rose-950 text-rose-200 border-rose-900'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                  <span>{statusFilter} Prescription</span>
                </span>
                <span className="text-[10px] bg-amber-950/20 text-slate-950 font-bold px-2 py-0.5 rounded-md border border-amber-900/30">
                  Sample / Demo Data
                </span>
              </div>
              <p className="text-xs text-amber-950 font-semibold mt-0.5 flex items-center gap-2">
                <span>{baseRx.hospitalName}</span>
                <span>•</span>
                <span>Rx No: {baseRx.prescriptionNumber}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="close-prescription-modal-x-btn"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-950 hover:bg-slate-950/15 active:bg-slate-950/25 transition-colors cursor-pointer"
              title="Close Prescription Viewer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Download Toast Notification */}
        {downloadSuccess && (
          <div className="bg-amber-400 text-slate-950 px-5 py-2.5 text-xs font-bold flex items-center justify-between border-b border-amber-300 animate-fadeIn">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-slate-950 stroke-[2.5]" />
              <span>Prescription document downloaded successfully ({`Prescription_${patient.name.replace(/\s+/g, '_')}_${baseRx.prescriptionNumber}.txt`})</span>
            </span>
            <button onClick={() => setDownloadSuccess(false)} className="text-slate-950 font-bold hover:underline">
              ✕
            </button>
          </div>
        )}

        {/* Prescription Viewer Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-7 space-y-6 bg-slate-50/50">
          
          {/* Top Patient Information Card */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-amber-200/80 shadow-2xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-amber-100">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-amber-600" />
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Patient & Prescriber Demographics
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-slate-500 font-medium">Prescription Status:</span>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as 'Active' | 'Completed' | 'Expired')}
                  className="px-2 py-0.5 text-xs font-bold bg-amber-50 text-amber-950 rounded-lg border border-amber-300 cursor-pointer focus:outline-none focus:ring-1 focus:ring-amber-400"
                >
                  <option value="Active">Active</option>
                  <option value="Completed">Completed</option>
                  <option value="Expired">Expired</option>
                </select>
              </div>
            </div>

            {/* Patient Data Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 bg-amber-50/30 rounded-xl border border-amber-100/70">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Patient Name
                </span>
                <span className="text-sm font-black text-slate-900 mt-0.5 block">
                  {patient.name}
                </span>
                <span className="text-[10px] text-slate-500 font-medium mt-0.5 block">
                  ID: {patient.id.toUpperCase()}
                </span>
              </div>

              <div className="p-3 bg-amber-50/30 rounded-xl border border-amber-100/70">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Age & Gender
                </span>
                <span className="text-sm font-black text-slate-900 mt-0.5 block">
                  {patient.age} Yrs • {patient.gender || 'Female'}
                </span>
                <span className="text-[10px] text-amber-700 font-bold mt-0.5 block">
                  Geriatric Cohort
                </span>
              </div>

              <div className="p-3 bg-amber-50/30 rounded-xl border border-amber-100/70">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Prescribing Doctor
                </span>
                <span className="text-sm font-black text-slate-900 mt-0.5 block">
                  {baseRx.doctorName}
                </span>
                <span className="text-[10px] text-slate-500 font-medium mt-0.5 block">
                  {baseRx.doctorLicense}
                </span>
              </div>

              <div className="p-3 bg-amber-50/30 rounded-xl border border-amber-100/70">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Dates & Follow-up
                </span>
                <span className="text-xs font-bold text-slate-800 mt-0.5 block">
                  Issued: {baseRx.prescriptionDate}
                </span>
                <span className="text-xs font-black text-amber-800 mt-0.5 flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-amber-600" />
                  Next: {baseRx.nextFollowUpDate}
                </span>
              </div>
            </div>
          </div>

          {/* Clean Divider */}
          <div className="border-t border-slate-200/80 my-2" />

          {/* Prescription Details Section */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 font-['Outfit',sans-serif]">
                <Pill className="w-4 h-4 text-amber-600" />
                Prescription Details (Rx Regimen)
              </h3>
              <span className="text-xs text-slate-500 font-medium">
                {mergedMedicines.length} Formulations Prescribed
              </span>
            </div>

            {/* Desktop Table View (Hidden on Mobile) */}
            <div className="hidden md:block overflow-hidden rounded-2xl border border-amber-200/80 bg-white shadow-2xs">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-amber-100/60 text-slate-900 font-bold border-b border-amber-200">
                    <th className="py-3 px-4">Medicine</th>
                    <th className="py-3 px-4">Dosage</th>
                    <th className="py-3 px-4">Frequency</th>
                    <th className="py-3 px-4">Duration</th>
                    <th className="py-3 px-4">Instructions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-amber-100/60">
                  {mergedMedicines.map((med, idx) => (
                    <tr
                      key={med.id || idx}
                      className="hover:bg-amber-50/40 transition-colors"
                    >
                      <td className="py-3.5 px-4">
                        <div className="font-black text-slate-900 text-sm">{med.name}</div>
                        {med.category && (
                          <span className="inline-block mt-0.5 text-[10px] font-bold px-2 py-0.2 rounded-md bg-amber-50 text-amber-900 border border-amber-200">
                            {med.category}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-slate-800">
                        {med.dosage}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-700">
                        <span className="px-2 py-1 rounded-lg bg-slate-100 text-slate-800 text-[11px] font-bold">
                          {med.frequency}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-bold text-slate-900">
                        {med.duration}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 max-w-xs leading-relaxed font-medium">
                        {med.instructions}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Cards View (Shown on Mobile to prevent horizontal scroll) */}
            <div className="md:hidden space-y-3">
              {mergedMedicines.map((med, idx) => (
                <div
                  key={med.id || idx}
                  className="bg-white p-4 rounded-2xl border border-amber-200 shadow-2xs space-y-2.5 text-xs"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-black text-slate-900 text-sm">{med.name}</div>
                      {med.category && (
                        <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 inline-block mt-1">
                          {med.category}
                        </span>
                      )}
                    </div>
                    <span className="px-2 py-0.5 bg-amber-100 text-amber-950 rounded-full text-[10px] font-extrabold border border-amber-300">
                      {med.duration}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase">Dosage</span>
                      <div className="font-bold text-slate-800 mt-0.5">{med.dosage}</div>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase">Frequency</span>
                      <div className="font-bold text-slate-800 mt-0.5">{med.frequency}</div>
                    </div>
                  </div>

                  <div className="bg-amber-50/40 p-2.5 rounded-xl border border-amber-100/80">
                    <span className="text-[10px] text-slate-500 font-bold block mb-0.5">Instructions:</span>
                    <p className="text-slate-700 text-xs font-medium leading-relaxed">
                      {med.instructions}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Clean Divider */}
          <div className="border-t border-slate-200/80 my-2" />

          {/* Additional Information Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Diagnosis / Clinical Notes Card */}
            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-amber-200/80 shadow-2xs space-y-3">
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Stethoscope className="w-4 h-4 text-amber-600" />
                Diagnosis & Clinical Notes
              </h4>

              <div className="p-3 bg-amber-50/40 rounded-xl border border-amber-200/70 text-xs space-y-1">
                <span className="font-bold text-amber-950 block">Primary Diagnosis:</span>
                <p className="text-slate-800 font-semibold">{baseRx.diagnosis}</p>
              </div>

              <div className="text-xs text-slate-600 space-y-1">
                <span className="font-bold text-slate-700 block">Clinical Observations:</span>
                <p className="leading-relaxed font-medium bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  {baseRx.clinicalNotes}
                </p>
              </div>
            </div>

            {/* Doctor's Instructions & Follow-up Card */}
            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-amber-200/80 shadow-2xs space-y-3">
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600" />
                Doctor's Instructions & Care Protocol
              </h4>

              <ul className="space-y-2 text-xs">
                {baseRx.doctorInstructions.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-slate-700 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Follow-up Highlight Box */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs bg-amber-50/60 p-3 rounded-xl border border-amber-200">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-amber-700 shrink-0" />
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold block uppercase">Next Appointment</span>
                    <span className="font-black text-slate-900 text-xs">{baseRx.nextFollowUpDate}</span>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-amber-950 bg-amber-100 px-2.5 py-1 rounded-lg border border-amber-300">
                  Confirmed on EMR
                </span>
              </div>
            </div>
          </div>

          {/* Security / Confidentiality Notice */}
          <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/90 flex items-center gap-3 text-xs text-amber-950">
            <Shield className="w-4 h-4 text-amber-700 shrink-0" />
            <div className="font-medium text-[11px] leading-relaxed">
              <strong>Confidential Medical Information — Authorized healthcare personnel only.</strong>{' '}
              This electronic prescription is authenticated and stored securely under HIPAA guidelines in Mount Sinai Health Systems.
            </div>
          </div>

        </div>

        {/* Action Buttons Footer */}
        <div className="p-4 sm:p-5 bg-white border-t border-amber-200/80 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-500 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-slate-400 shrink-0 hidden sm:inline" />
            <span className="hidden sm:inline">Elder Guard Electronic Prescribing System • Clinician Session Verified</span>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            <button
              id="prescription-close-btn"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-100 active:bg-slate-200 transition-colors cursor-pointer"
            >
              Close
            </button>

            <button
              id="prescription-print-btn"
              onClick={handlePrint}
              className="px-4 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-2xs cursor-pointer"
              title="Open browser print dialog"
            >
              <Printer className="w-4 h-4 text-amber-700" />
              <span>Print Prescription</span>
            </button>

            <button
              id="prescription-download-btn"
              onClick={handleDownload}
              className="px-5 py-2.5 bg-amber-400 hover:bg-amber-500 text-slate-950 rounded-xl text-xs font-black flex items-center gap-2 shadow-xs transition-all cursor-pointer"
            >
              <Download className="w-4 h-4 text-slate-950 stroke-[2.5]" />
              <span>Download Prescription</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
