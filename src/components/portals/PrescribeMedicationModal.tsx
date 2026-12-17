import React, { useState } from 'react';
import { Pill, X, CheckCircle2, AlertCircle, Plus, Sparkles, Clock, Shield } from 'lucide-react';

interface PrescribeMedicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  patientName: string;
  onAddMedication: (med: {
    name: string;
    dosage: string;
    instructions: string;
    timeSlot: string;
    category: string;
  }) => void;
}

export const PrescribeMedicationModal: React.FC<PrescribeMedicationModalProps> = ({
  isOpen,
  onClose,
  patientName,
  onAddMedication,
}) => {
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [instructions, setInstructions] = useState('');
  const [timeSlot, setTimeSlot] = useState('08:00 AM');
  const [category, setCategory] = useState('Blood Pressure');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !dosage.trim() || !instructions.trim()) {
      setError('Please fill in all prescription fields.');
      return;
    }

    onAddMedication({
      name: name.trim(),
      dosage: dosage.trim(),
      instructions: instructions.trim(),
      timeSlot,
      category,
    });

    onClose();
  };

  const quickMeds = [
    { name: 'Lisinopril', dosage: '20 mg', instructions: 'Take once daily in morning with water', category: 'Blood Pressure', timeSlot: '08:00 AM' },
    { name: 'Amlodipine', dosage: '5 mg', instructions: 'Take with or without food once daily', category: 'Cardiovascular', timeSlot: '08:00 AM' },
    { name: 'Metformin XR', dosage: '1000 mg', instructions: 'Take with dinner meal', category: 'Diabetes', timeSlot: '07:00 PM' },
    { name: 'Gabapentin', dosage: '300 mg', instructions: 'Take before sleep for neuropathy', category: 'Pain Relief', timeSlot: '09:00 PM' },
  ];

  return (
    <div
      id="prescribe-medication-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fadeIn"
      onClick={onClose}
    >
      <div
        id="prescribe-medication-modal-content"
        className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-scaleUp text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-400 text-slate-950 p-5 flex items-center justify-between border-b border-amber-300">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-950 text-amber-300 flex items-center justify-center shadow-md">
              <Pill className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black font-['Outfit',sans-serif]">
                EMR Prescription Builder
              </h3>
              <p className="text-xs text-amber-950 font-semibold">
                Prescribing for patient: <strong className="text-slate-950">{patientName}</strong>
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

        {/* Quick Presets */}
        <div className="p-4 bg-amber-50/40 border-b border-amber-200">
          <div className="text-[11px] font-bold text-amber-950 uppercase tracking-wider mb-2 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-600" />
            Common Geriatric Formulations
          </div>
          <div className="flex flex-wrap gap-1.5">
            {quickMeds.map((med, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setName(med.name);
                  setDosage(med.dosage);
                  setInstructions(med.instructions);
                  setCategory(med.category);
                  setTimeSlot(med.timeSlot);
                  setError('');
                }}
                className="px-2.5 py-1 bg-white hover:bg-amber-100 border border-amber-200 rounded-lg text-xs font-semibold text-slate-700 hover:text-amber-950 transition-colors cursor-pointer"
              >
                + {med.name} {med.dosage}
              </button>
            ))}
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Medication Name</label>
              <input
                type="text"
                id="med-name-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Lisinopril"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:border-amber-400 focus:ring-1 focus:ring-amber-200"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Dosage Strength</label>
              <input
                type="text"
                id="med-dosage-input"
                value={dosage}
                onChange={(e) => setDosage(e.target.value)}
                placeholder="e.g. 10 mg (1 tab)"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:border-amber-400 focus:ring-1 focus:ring-amber-200"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:border-amber-400 focus:ring-1 focus:ring-amber-200 bg-white"
              >
                <option value="Blood Pressure">Blood Pressure</option>
                <option value="Cardiovascular">Cardiovascular</option>
                <option value="Diabetes">Diabetes</option>
                <option value="Vitamins">Vitamins / Supplement</option>
                <option value="Pain Relief">Pain Relief</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Scheduled Time</label>
              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:border-amber-400 focus:ring-1 focus:ring-amber-200 bg-white"
              >
                <option value="08:00 AM">08:00 AM (Morning)</option>
                <option value="12:30 PM">12:30 PM (Noon / Lunch)</option>
                <option value="06:00 PM">06:00 PM (Evening)</option>
                <option value="09:00 PM">09:00 PM (Bedtime)</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Administration Instructions</label>
            <textarea
              rows={2}
              id="med-instructions-input"
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="e.g. Take once in the morning with a full glass of water. Monitor blood pressure weekly."
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:border-amber-400 focus:ring-1 focus:ring-amber-200"
              required
            />
          </div>

          <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-[11px] text-amber-950 flex items-center gap-2">
            <Shield className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              Prescription will immediately synchronize with the Senior's Elder Guard device & notify caregiver.
            </span>
          </div>

          {/* Action Buttons */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              id="confirm-prescribe-btn"
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-amber-400 hover:bg-amber-500 text-slate-950 flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Confirm & Send to Patient Tablet</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
