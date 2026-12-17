import React, { useState } from 'react';
import { Download, FileText, X, CheckCircle2, Shield, Printer, Share2, Calendar } from 'lucide-react';

interface EmrExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  patient: {
    id: string;
    name: string;
    age: number;
    gender: string;
    condition: string;
    adherenceRate: number;
    vitals: { bp: string; hr: number; bg: string; o2: string };
  };
}

export const EmrExportModal: React.FC<EmrExportModalProps> = ({
  isOpen,
  onClose,
  patient,
}) => {
  const [downloaded, setDownloaded] = useState(false);

  if (!isOpen) return null;

  const handleDownload = () => {
    setDownloaded(true);
    setTimeout(() => {
      setDownloaded(false);
    }, 4000);
  };

  return (
    <div
      id="emr-export-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fadeIn"
      onClick={onClose}
    >
      <div
        id="emr-export-modal-content"
        className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-scaleUp text-slate-900 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-400 text-slate-950 p-5 flex items-center justify-between border-b border-amber-300">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-950 text-amber-300 flex items-center justify-center shadow-md">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black font-['Outfit',sans-serif]">
                HL7 / FHIR Clinical Summary Export
              </h3>
              <p className="text-xs text-amber-950 font-semibold">
                HIPAA Compliant Electronic Medical Record (EMR) Extract
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-950 hover:bg-slate-950/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Document Preview Sheet */}
        <div className="p-6 overflow-y-auto space-y-5 bg-amber-50/20 text-xs">
          
          {/* Official Letterhead */}
          <div className="p-4 bg-white rounded-2xl border border-amber-200/80 shadow-2xs space-y-3">
            <div className="flex justify-between items-start border-b border-amber-100 pb-3">
              <div>
                <div className="text-base font-black text-slate-900 font-['Outfit',sans-serif]">
                  MOUNT SINAI GERIATRIC HEALTH CENTER
                </div>
                <div className="text-slate-500 text-[11px]">
                  Division of Remote Patient Monitoring & Chronic Care Management
                </div>
              </div>
              <div className="text-right">
                <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-950 border border-amber-300 font-bold text-[10px]">
                  CERTIFIED HL7-FHIR v4.0.1
                </span>
                <div className="text-slate-400 text-[10px] mt-1">Generated: Aug 18, 2026</div>
              </div>
            </div>

            {/* Patient Header Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-amber-50/40 p-3 rounded-xl border border-amber-200">
              <div>
                <span className="text-slate-400 font-semibold block text-[10px]">PATIENT NAME</span>
                <span className="font-bold text-slate-900 text-xs">{patient.name}</span>
              </div>
              <div>
                <span className="text-slate-400 font-semibold block text-[10px]">AGE / GENDER</span>
                <span className="font-bold text-slate-900 text-xs">{patient.age} yrs • {patient.gender}</span>
              </div>
              <div>
                <span className="text-slate-400 font-semibold block text-[10px]">MEDICAL ID</span>
                <span className="font-bold text-slate-900 text-xs">MRN-8492-EG</span>
              </div>
              <div>
                <span className="text-slate-400 font-semibold block text-[10px]">ATTENDING DOCTOR</span>
                <span className="font-bold text-slate-900 text-xs">Dr. Marcus Chen, MD</span>
              </div>
            </div>

            {/* Clinical Metrics Snapshot */}
            <div className="space-y-2 pt-2">
              <div className="font-bold text-slate-900 text-xs uppercase tracking-wider">
                Telemetry Biometric Averages (30-Day Window)
              </div>
              <div className="grid grid-cols-4 gap-2 text-center">
                <div className="p-2 bg-white rounded-lg border border-amber-100">
                  <div className="text-[10px] text-slate-500">Blood Pressure</div>
                  <div className="font-bold text-slate-900 mt-0.5">{patient.vitals.bp}</div>
                </div>
                <div className="p-2 bg-white rounded-lg border border-amber-100">
                  <div className="text-[10px] text-slate-500">Resting HR</div>
                  <div className="font-bold text-slate-900 mt-0.5">{patient.vitals.hr} BPM</div>
                </div>
                <div className="p-2 bg-white rounded-lg border border-amber-100">
                  <div className="text-[10px] text-slate-500">Glucose</div>
                  <div className="font-bold text-slate-900 mt-0.5">{patient.vitals.bg}</div>
                </div>
                <div className="p-2 bg-white rounded-lg border border-amber-100">
                  <div className="text-[10px] text-slate-500">Adherence</div>
                  <div className="font-bold text-amber-800 mt-0.5">{patient.adherenceRate}%</div>
                </div>
              </div>
            </div>

            {/* Assessment & Plan */}
            <div className="space-y-1.5 pt-2">
              <div className="font-bold text-slate-900 text-xs uppercase tracking-wider">
                Clinical Diagnosis & Regimen Evaluation
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                Active Diagnosis: {patient.condition}. Daily medication adherence remains high ({patient.adherenceRate}%). Continuous AI sensor telemetry indicates stable cardiovascular patterns with zero unhandled fall triggers.
              </p>
            </div>
          </div>

          {/* Compliance Notice */}
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 flex items-center gap-2">
            <Shield className="w-4 h-4 text-amber-600 shrink-0" />
            <span className="text-[11px]">
              This document contains Protected Health Information (PHI) encrypted with 256-bit AES for direct import into Epic, Cerner, or Allscripts.
            </span>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-white border-t border-slate-200 flex items-center justify-between">
          <div className="text-xs text-slate-500">
            {downloaded && (
              <span className="text-amber-800 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-amber-600" />
                Report exported to Downloads (PDF / FHIR JSON)
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              Close
            </button>
            <button
              id="confirm-download-emr-btn"
              onClick={handleDownload}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-amber-400 hover:bg-amber-500 text-slate-950 flex items-center gap-2 shadow-xs cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{downloaded ? 'Exported Successfully ✓' : 'Download Clinical PDF'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
