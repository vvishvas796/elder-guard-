import React, { useState, useEffect } from 'react';
import { Pill, BellRing, Send, X, AlertTriangle, Sparkles } from 'lucide-react';
import { Medication } from '../../types';

interface CaregiverSendNudgeModalProps {
  isOpen: boolean;
  onClose: () => void;
  medication: Medication | null;
  seniorName: string;
  onSendNudge: (medId: string, customMessage: string) => void;
}

export const CaregiverSendNudgeModal: React.FC<CaregiverSendNudgeModalProps> = ({
  isOpen,
  onClose,
  medication,
  seniorName,
  onSendNudge,
}) => {
  const [messageText, setMessageText] = useState('');

  useEffect(() => {
    if (medication) {
      setMessageText(
        `Hi Mom! Please remember to take your ${medication.name} (${medication.dosage}) scheduled for ${medication.timeSlot}. Love you!`
      );
    }
  }, [medication]);

  if (!isOpen || !medication) return null;

  const quickTemplates = [
    `Hi Mom! Please remember to take your ${medication.name} (${medication.dosage}) scheduled for ${medication.timeSlot}. Love you!`,
    `Gentle reminder: Your ${medication.name} has not been marked as taken yet today. Tap confirm on your tablet once taken.`,
    `Hi ${seniorName.split(' ')[0]}, don't forget to take your ${medication.name} with a glass of water!`,
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalMsg = messageText.trim() || quickTemplates[0];
    onSendNudge(medication.id, finalMsg);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-scaleUp text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold shadow-md">
              <BellRing className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-lg font-black font-['Outfit',sans-serif]">
                Send Missed Medication Alert
              </h3>
              <p className="text-xs text-blue-200">
                Alerts {seniorName}'s tablet station & AI Companion voice prompt
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Target Medication Summary Card */}
          <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-200 text-amber-900 flex items-center justify-center shrink-0">
              <Pill className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-sm font-extrabold text-amber-950">
                  {medication.name} ({medication.dosage})
                </span>
                <span className="text-xs font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
                  {medication.timeSlot}
                </span>
              </div>
              <p className="text-xs text-amber-800 mt-0.5 font-medium">
                {medication.instructions} • Category: {medication.category}
              </p>
              <div className="flex items-center gap-1 text-[11px] font-bold text-rose-700 mt-1.5">
                <AlertTriangle className="w-3 h-3 shrink-0" />
                <span>Status: Untaken / Pending consumption</span>
              </div>
            </div>
          </div>

          {/* Quick Preset Templates */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Quick Prompt Templates:
            </label>
            <div className="space-y-2">
              {quickTemplates.map((template, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setMessageText(template)}
                  className={`w-full text-left p-2.5 rounded-xl text-xs font-medium transition-all border cursor-pointer ${
                    messageText === template
                      ? 'bg-blue-50 border-blue-400 text-blue-900 ring-1 ring-blue-300 font-semibold'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                  }`}
                >
                  "{template}"
                </button>
              ))}
            </div>
          </div>

          {/* Custom Message Field */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Caregiver Reminder Note (Spoken by AI Companion on tablet):
            </label>
            <textarea
              rows={3}
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium text-slate-900 bg-slate-50"
              placeholder="Write a gentle reminder to consume the medicine..."
              required
            />
          </div>

          {/* Delivery Channels */}
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-semibold text-slate-800">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              Delivery Channels:
            </span>
            <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
              Senior Tablet Screen + Voice Ping + Caregiver Log
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 px-4 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-bold transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-xs font-extrabold shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Send Alert to Eleanor</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
