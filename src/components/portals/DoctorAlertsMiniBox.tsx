import React, { useState } from 'react';
import {
  AlertTriangle,
  Bell,
  CheckCircle2,
  ChevronRight,
  Clock,
  Heart,
  Pill,
  Search,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  Video,
  X,
  PhoneCall,
  User,
  ArrowUpRight,
  Activity,
  Filter
} from 'lucide-react';

export interface ClinicalAlertItem {
  id: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  patientCondition: string;
  avatarInitials: string;
  type: 'BP_SPIKE' | 'MISSED_MED' | 'ARRHYTHMIA' | 'MOBILITY_DROP' | 'GLUCOSE_ANOMALY';
  category: 'vitals' | 'meds' | 'mobility';
  severity: 'critical' | 'moderate' | 'info';
  title: string;
  timestamp: string;
  reading?: string;
  baseline?: string;
  details: string;
  aiInsight: string;
  recommendedAction: string;
  status: 'active' | 'acknowledged' | 'resolved';
  resolvedAt?: string;
}

interface DoctorAlertsMiniBoxProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPatient: (patientId: string) => void;
  alerts: ClinicalAlertItem[];
  onAcknowledgeAlert: (alertId: string) => void;
  onResolveAlert: (alertId: string) => void;
  onDispatchTelehealth?: (patientName: string) => void;
}

export const DoctorAlertsMiniBox: React.FC<DoctorAlertsMiniBoxProps> = ({
  isOpen,
  onClose,
  onSelectPatient,
  alerts,
  onAcknowledgeAlert,
  onResolveAlert,
  onDispatchTelehealth,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'critical' | 'vitals' | 'meds' | 'resolved'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [actionSuccessMessage, setActionSuccessMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const showToast = (msg: string) => {
    setActionSuccessMessage(msg);
    setTimeout(() => {
      setActionSuccessMessage(null);
    }, 3500);
  };

  const filteredAlerts = alerts.filter((alert) => {
    // Tab filter
    if (activeTab === 'critical' && (alert.severity !== 'critical' || alert.status === 'resolved')) return false;
    if (activeTab === 'vitals' && (alert.category !== 'vitals' || alert.status === 'resolved')) return false;
    if (activeTab === 'meds' && (alert.category !== 'meds' || alert.status === 'resolved')) return false;
    if (activeTab === 'resolved' && alert.status !== 'resolved') return false;
    if (activeTab === 'all' && alert.status === 'resolved') return false;

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        alert.patientName.toLowerCase().includes(q) ||
        alert.title.toLowerCase().includes(q) ||
        alert.details.toLowerCase().includes(q) ||
        alert.patientCondition.toLowerCase().includes(q)
      );
    }

    return true;
  });

  const activeCount = alerts.filter((a) => a.status !== 'resolved').length;
  const criticalCount = alerts.filter((a) => a.severity === 'critical' && a.status !== 'resolved').length;
  const vitalsCount = alerts.filter((a) => a.category === 'vitals' && a.status !== 'resolved').length;
  const medsCount = alerts.filter((a) => a.category === 'meds' && a.status !== 'resolved').length;
  const resolvedCount = alerts.filter((a) => a.status === 'resolved').length;

  const handleAction = (type: 'inspect' | 'resolve' | 'telehealth', alert: ClinicalAlertItem) => {
    if (type === 'inspect') {
      onSelectPatient(alert.patientId);
      showToast(`Switched chart view to ${alert.patientName}`);
      onClose();
    } else if (type === 'resolve') {
      onResolveAlert(alert.id);
      showToast(`Alert for ${alert.patientName} marked as Resolved`);
    } else if (type === 'telehealth') {
      if (onDispatchTelehealth) {
        onDispatchTelehealth(alert.patientName);
      }
      showToast(`Telehealth invitation sent to ${alert.patientName} & caregiver`);
    }
  };

  return (
    <div
      id="doctor-alert-mini-box-overlay"
      className="fixed inset-0 z-50 flex items-start justify-end sm:p-6 bg-slate-900/40 backdrop-blur-xs animate-fadeIn"
      onClick={onClose}
    >
      {/* Mini Tab Box Container */}
      <div
        id="doctor-alert-mini-box-container"
        className="w-full sm:max-w-xl h-full sm:h-auto sm:max-h-[90vh] bg-white sm:rounded-3xl shadow-2xl border border-slate-200/90 flex flex-col overflow-hidden animate-scaleUp text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-400 text-slate-950 p-4 sm:p-5 flex items-center justify-between border-b border-amber-300">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-2xl bg-slate-950 text-amber-300 flex items-center justify-center shadow-md">
                <Bell className="w-5 h-5" />
              </div>
              {activeCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-400 text-slate-950 rounded-full text-[10px] font-black flex items-center justify-center border border-slate-950">
                  {activeCount}
                </span>
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-black font-['Outfit',sans-serif] tracking-tight">
                  Clinical Alert Notification Center
                </h3>
                <span className="bg-slate-950 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Live Triage
                </span>
              </div>
              <p className="text-xs text-amber-950 font-semibold">
                {activeCount > 0
                  ? `${activeCount} pending clinical triggers require provider attention`
                  : 'All monitored patient parameters in safe target range'}
              </p>
            </div>
          </div>

          <button
            id="close-alert-mini-box-btn"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-950 hover:bg-slate-950/10 transition-colors cursor-pointer"
            title="Close Alert Mini Box"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action Toast Feedback */}
        {actionSuccessMessage && (
          <div className="bg-amber-400 text-slate-950 px-4 py-2 text-xs font-bold flex items-center justify-between animate-fadeIn border-b border-amber-300">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-slate-950" />
              {actionSuccessMessage}
            </span>
            <button onClick={() => setActionSuccessMessage(null)} className="text-slate-950/80 hover:text-slate-950">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Search & Filter Header */}
        <div className="p-3.5 sm:p-4 bg-amber-50/40 border-b border-amber-200/80 space-y-3">
          {/* Quick Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              id="alert-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by patient name, condition, or alert trigger..."
              className="w-full pl-9 pr-4 py-2 bg-white text-xs rounded-xl border border-amber-200 focus:border-amber-400 focus:ring-2 focus:ring-amber-200 placeholder:text-slate-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
              >
                Clear
              </button>
            )}
          </div>

          {/* Mini Tabs Switcher */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs font-bold scrollbar-none">
            <button
              id="alert-tab-all"
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-amber-400 text-slate-950 shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-amber-50 border border-amber-200'
              }`}
            >
              <span>Active</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${activeTab === 'all' ? 'bg-slate-950 text-amber-300' : 'bg-slate-100 text-slate-700'}`}>
                {activeCount}
              </span>
            </button>

            <button
              id="alert-tab-critical"
              onClick={() => setActiveTab('critical')}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'critical'
                  ? 'bg-amber-500 text-slate-950 shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-amber-50 border border-amber-200'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-pulse" />
              <span>Critical</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${activeTab === 'critical' ? 'bg-slate-950 text-amber-300' : 'bg-amber-100 text-amber-900'}`}>
                {criticalCount}
              </span>
            </button>

            <button
              id="alert-tab-vitals"
              onClick={() => setActiveTab('vitals')}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'vitals'
                  ? 'bg-amber-400 text-slate-950 shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-amber-50 border border-amber-200'
              }`}
            >
              <Activity className="w-3.5 h-3.5 text-amber-700" />
              <span>Vitals</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${activeTab === 'vitals' ? 'bg-slate-950 text-amber-300' : 'bg-slate-100 text-slate-700'}`}>
                {vitalsCount}
              </span>
            </button>

            <button
              id="alert-tab-meds"
              onClick={() => setActiveTab('meds')}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'meds'
                  ? 'bg-amber-400 text-slate-950 shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-amber-50 border border-amber-200'
              }`}
            >
              <Pill className="w-3.5 h-3.5 text-amber-700" />
              <span>Adherence</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${activeTab === 'meds' ? 'bg-slate-950 text-amber-300' : 'bg-slate-100 text-slate-700'}`}>
                {medsCount}
              </span>
            </button>

            <button
              id="alert-tab-resolved"
              onClick={() => setActiveTab('resolved')}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'resolved'
                  ? 'bg-slate-950 text-amber-300 shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-amber-50 border border-amber-200'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
              <span>Resolved</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${activeTab === 'resolved' ? 'bg-slate-800 text-amber-300' : 'bg-slate-100 text-slate-700'}`}>
                {resolvedCount}
              </span>
            </button>
          </div>
        </div>

        {/* Alert Cards List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[60vh]">
          {filteredAlerts.length === 0 ? (
            <div className="py-12 text-center text-slate-400 space-y-3">
              <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto border border-amber-200">
                <CheckCircle2 className="w-6 h-6 text-amber-600" />
              </div>
              <div className="text-sm font-bold text-slate-700">No alerts found for this filter</div>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                All patient biometric telemetry channels and medication logs are currently within safe thresholds.
              </p>
            </div>
          ) : (
            filteredAlerts.map((alert) => {
              const isCritical = alert.severity === 'critical';
              const isModerate = alert.severity === 'moderate';
              const isResolved = alert.status === 'resolved';

              return (
                <div
                  key={alert.id}
                  id={`clinical-alert-${alert.id}`}
                  className={`p-4 rounded-2xl border-2 transition-all space-y-3 ${
                    isResolved
                      ? 'bg-slate-50 border-slate-200 opacity-75'
                      : isCritical
                      ? 'bg-amber-50/80 border-amber-400 shadow-xs'
                      : isModerate
                      ? 'bg-amber-50/50 border-amber-300 shadow-xs'
                      : 'bg-white border-amber-200 shadow-xs'
                  }`}
                >
                  {/* Top Bar of Alert Card */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-9 h-9 rounded-xl font-black text-xs flex items-center justify-center text-slate-950 bg-amber-400 shadow-xs"
                      >
                        {alert.avatarInitials}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-slate-900 text-sm">{alert.patientName}</span>
                          <span className="text-xs text-slate-500">({alert.patientAge} yrs)</span>
                        </div>
                        <div className="text-[11px] text-slate-500">{alert.patientCondition}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                          isResolved
                            ? 'bg-amber-100 text-amber-950 border border-amber-300'
                            : isCritical
                            ? 'bg-amber-200 text-amber-950 border border-amber-400 font-extrabold'
                            : isModerate
                            ? 'bg-amber-100 text-amber-900 border border-amber-300'
                            : 'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}
                      >
                        {isResolved ? 'Resolved' : alert.severity}
                      </span>
                    </div>
                  </div>

                  {/* Title & Reading */}
                  <div>
                    <div className="text-xs font-bold text-slate-900 flex items-center justify-between">
                      <span>{alert.title}</span>
                      <span className="text-[10px] text-slate-400 font-medium flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {alert.timestamp}
                      </span>
                    </div>

                    {alert.reading && (
                      <div className="mt-1.5 p-2 bg-white rounded-xl border border-amber-200 flex items-center justify-between text-xs">
                        <span className="text-slate-500 font-medium">Triggered Reading:</span>
                        <span className="font-black text-amber-800">{alert.reading}</span>
                        {alert.baseline && (
                          <span className="text-[10px] text-slate-400 font-normal">
                            (Target: {alert.baseline})
                          </span>
                        )}
                      </div>
                    )}

                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {alert.details}
                    </p>
                  </div>

                  {/* AI Clinical Insight Box */}
                  <div className="p-2.5 rounded-xl bg-amber-50/60 border border-amber-200 text-xs space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-950">
                      <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                      <span>AI Triage Protocol:</span>
                    </div>
                    <p className="text-[11px] text-amber-950 leading-relaxed font-medium">
                      {alert.aiInsight}
                    </p>
                    <div className="text-[10px] text-amber-800 font-bold pt-0.5">
                      Recommended: {alert.recommendedAction}
                    </div>
                  </div>

                  {/* Action Buttons Footer */}
                  <div className="pt-2 border-t border-amber-200/80 flex flex-wrap items-center justify-between gap-2">
                    <button
                      id={`inspect-patient-btn-${alert.patientId}`}
                      onClick={() => handleAction('inspect', alert)}
                      className="px-3 py-1.5 bg-amber-400 hover:bg-amber-500 text-slate-950 rounded-xl text-xs font-bold flex items-center gap-1 shadow-2xs transition-colors cursor-pointer"
                    >
                      <User className="w-3.5 h-3.5" />
                      <span>Inspect Patient Chart</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>

                    <div className="flex items-center gap-1.5">
                      {!isResolved && (
                        <>
                          <button
                            id={`telehealth-btn-${alert.id}`}
                            onClick={() => handleAction('telehealth', alert)}
                            className="px-2.5 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-950 rounded-xl text-xs font-bold flex items-center gap-1 transition-colors border border-amber-300 cursor-pointer"
                            title="Dispatch Telehealth Check"
                          >
                            <Video className="w-3.5 h-3.5 text-amber-700" />
                            <span className="hidden sm:inline">Telehealth</span>
                          </button>

                          <button
                            id={`resolve-alert-btn-${alert.id}`}
                            onClick={() => handleAction('resolve', alert)}
                            className="px-2.5 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-950 rounded-xl text-xs font-bold flex items-center gap-1 transition-colors border border-amber-300 cursor-pointer"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-amber-700" />
                            <span>Acknowledge / Resolve</span>
                          </button>
                        </>
                      )}

                      {isResolved && (
                        <span className="text-[11px] text-amber-800 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
                          Resolved
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer / Summary Action Strip */}
        <div className="p-3 sm:p-4 bg-amber-50/50 border-t border-amber-200 flex items-center justify-between text-xs">
          <span className="text-slate-500 font-medium hidden sm:inline">
            Synced with Hospital EMR / HL7 FHIR Stream
          </span>
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              onClick={() => {
                alerts.forEach((a) => {
                  if (a.status !== 'resolved') onResolveAlert(a.id);
                });
                showToast('All active alerts marked as acknowledged');
              }}
              className="text-amber-800 hover:underline font-bold text-xs px-2 cursor-pointer"
            >
              Acknowledge All
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-950 text-amber-300 rounded-xl text-xs font-bold hover:bg-slate-900 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
