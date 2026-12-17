import React, { useState } from 'react';
import {
  X,
  Shield,
  ShieldCheck,
  Lock,
  CheckCircle2,
  KeyRound,
  Sparkles,
  Phone,
  User,
  Calendar,
  AlertCircle,
  ArrowRight,
  RefreshCw,
  Eye,
  EyeOff
} from 'lucide-react';
import { UserRole, IdentityRecord } from '../../types';

interface IdentityVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  role: 'senior' | 'caregiver';
  initialName?: string;
  onVerificationComplete: (identity: IdentityRecord) => void;
}

export const IdentityVerificationModal: React.FC<IdentityVerificationModalProps> = ({
  isOpen,
  onClose,
  role,
  initialName = '',
  onVerificationComplete,
}) => {
  // Wizard steps: 'details' -> 'otp' -> 'verified'
  const [step, setStep] = useState<'details' | 'otp' | 'verified'>('details');

  // Form Fields
  const [fullName, setFullName] = useState(
    initialName || (role === 'senior' ? 'Eleanor Vance' : 'Sarah Vance')
  );
  const [dob, setDob] = useState(role === 'senior' ? '1948-04-12' : '1982-09-24');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other' | 'Prefer not to say'>('Female');
  const [aadhaarRaw, setAadhaarRaw] = useState(role === 'senior' ? '5482 9103 1234' : '8291 4059 5678');
  const [phone, setPhone] = useState(role === 'senior' ? '+91 98765 43210' : '+91 94432 10987');
  
  // OTP state
  const [otp, setOtp] = useState('');
  const [demoOtpCode, setDemoOtpCode] = useState('784129');
  const [otpSentTime, setOtpSentTime] = useState<string>('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  // Format Aadhaar number with spaces (12 digits -> XXXX XXXX XXXX)
  const handleAadhaarChange = (val: string) => {
    const digitsOnly = val.replace(/\D/g, '').slice(0, 12);
    let formatted = '';
    for (let i = 0; i < digitsOnly.length; i++) {
      if (i > 0 && i % 4 === 0) formatted += ' ';
      formatted += digitsOnly[i];
    }
    setAadhaarRaw(formatted);
  };

  const getMaskedAadhaar = () => {
    const clean = aadhaarRaw.replace(/\s+/g, '');
    const last4 = clean.length >= 4 ? clean.slice(-4) : '1234';
    return `XXXX XXXX ${last4}`;
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setErrorMsg('Please enter your full name as per identity documents.');
      return;
    }
    const cleanAadhaar = aadhaarRaw.replace(/\s+/g, '');
    if (cleanAadhaar.length < 12) {
      setErrorMsg('Please enter a valid 12-digit Aadhaar number for demo verification.');
      return;
    }
    if (role === 'caregiver' && !phone.trim()) {
      setErrorMsg('Please provide your active mobile number for verification.');
      return;
    }

    setErrorMsg('');
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setOtpSentTime(nowTime);
    setDemoOtpCode(Math.floor(100000 + Math.random() * 900000).toString());
    setStep('otp');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp.trim() || otp.trim().length < 4) {
      setErrorMsg('Please enter the verification OTP code.');
      return;
    }

    setIsVerifying(true);
    setErrorMsg('');

    setTimeout(() => {
      setIsVerifying(false);
      setStep('verified');
      
      const identityRecord: IdentityRecord = {
        fullName: fullName.trim(),
        dob,
        gender,
        maskedAadhaar: getMaskedAadhaar(),
        phone: phone.trim(),
        verificationStatus: 'Verified',
        verifiedAt: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }),
        isDemo: true,
      };

      onVerificationComplete(identityRecord);
    }, 800);
  };

  const handleClose = () => {
    setStep('details');
    setErrorMsg('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-6 animate-scaleUp">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-amber-900 text-white px-6 py-4 flex items-center justify-between border-b border-amber-700/40">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-400/40 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5 stroke-[2.4]" />
            </div>
            <div>
              <div className="font-extrabold tracking-tight text-base font-['Outfit',sans-serif] flex items-center gap-2">
                <span>{role === 'senior' ? 'Verify Your Identity' : 'Caregiver Identity Verification'}</span>
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-amber-400 text-slate-950">
                  Demo
                </span>
              </div>
              <span className="text-xs text-amber-200/80 block -mt-0.5">
                Elder Guard Secure Healthcare Identity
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
            Your identity information is protected. Only authorized users can access connected senior information.
          </span>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7 space-y-5">

          {/* STEP 1: ENTER DETAILS */}
          {step === 'details' && (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <h3 className="text-lg font-black text-slate-900 font-['Outfit',sans-serif]">
                  {role === 'senior' ? 'Verify Your Identity' : 'Verify Caregiver Identity'}
                </h3>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  {role === 'senior'
                    ? 'To keep your healthcare profile secure, verify your identity before connecting with a caregiver.'
                    : 'Establish verified caregiver credentials to safely connect and view your loved one’s care plan.'}
                </p>
              </div>

              {errorMsg && (
                <div className="p-3 bg-rose-50 text-rose-800 border border-rose-200 rounded-xl text-xs font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Full Name (as per Govt ID) *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full px-3.5 py-2.5 pl-9 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-100 text-sm text-slate-900"
                  />
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                </div>
              </div>

              {/* Date of Birth & Gender Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Date of Birth *
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      required
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-100 text-sm text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Gender *
                  </label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-100 text-sm text-slate-900 bg-white"
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                </div>
              </div>

              {/* Aadhaar Number */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Aadhaar Number *
                  </label>
                  <span className="text-[10px] text-amber-800 font-bold bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    Masked Demo Entry
                  </span>
                </div>
                <div className="relative">
                  <input
                    type="text"
                    required
                    maxLength={14}
                    value={aadhaarRaw}
                    onChange={(e) => handleAadhaarChange(e.target.value)}
                    placeholder="XXXX XXXX 1234"
                    className="w-full px-3.5 py-2.5 pl-9 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-100 text-sm text-slate-900 font-mono"
                  />
                  <Shield className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  Demo flow: No real Aadhaar data is stored or transmitted.
                </p>
              </div>

              {/* Mobile Number (Caregiver required / Senior optional) */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {role === 'caregiver' ? 'Mobile Number *' : 'Registered Mobile Number'}
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    required={role === 'caregiver'}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 pl-9 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-100 text-sm text-slate-900 font-mono"
                  />
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                </div>
              </div>

              {/* Send OTP Button */}
              <button
                type="submit"
                id="identity-send-otp-btn"
                className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-500 active:bg-amber-600 text-slate-950 font-black text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Send OTP</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </form>
          )}

          {/* STEP 2: ENTER OTP INTERFACE */}
          {step === 'otp' && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="text-center space-y-1">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto mb-2 border border-amber-200">
                  <KeyRound className="w-6 h-6 stroke-[2.2]" />
                </div>
                <h3 className="text-lg font-black text-slate-900 font-['Outfit',sans-serif]">
                  Enter OTP Verification Code
                </h3>
                <p className="text-xs text-slate-600 max-w-sm mx-auto">
                  A 6-digit one-time passcode was generated for Aadhaar ending in{' '}
                  <strong className="text-slate-900 font-mono">{getMaskedAadhaar()}</strong>
                </p>
              </div>

              {/* Demo Helper Banner with 1-Click Fill */}
              <div className="p-3 bg-amber-50 border border-amber-300 rounded-2xl flex items-center justify-between text-xs text-amber-950">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>
                    Demo OTP Code: <strong className="font-mono text-sm tracking-widest text-slate-950">{demoOtpCode}</strong>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setOtp(demoOtpCode)}
                  className="px-2.5 py-1 bg-amber-200 hover:bg-amber-300 text-slate-950 font-bold rounded-lg text-xs cursor-pointer"
                >
                  Auto-Fill
                </button>
              </div>

              {errorMsg && (
                <div className="p-3 bg-rose-50 text-rose-800 border border-rose-200 rounded-xl text-xs font-semibold">
                  {errorMsg}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 text-center">
                  Enter 6-Digit OTP
                </label>
                <input
                  type="text"
                  maxLength={6}
                  required
                  autoFocus
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder="• • • • • •"
                  className="w-full py-3 text-center text-2xl font-mono tracking-widest rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-100 text-slate-950 font-black bg-slate-50"
                />
              </div>

              {/* Verify Aadhaar Button */}
              <button
                type="submit"
                id="identity-verify-aadhaar-btn"
                disabled={isVerifying}
                className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-500 active:bg-amber-600 disabled:bg-amber-300 text-slate-950 font-black text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isVerifying ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Verifying Identity Credentials...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 stroke-[2.5]" />
                    <span>{role === 'senior' ? 'Verify Aadhaar' : 'Verify Identity'}</span>
                  </>
                )}
              </button>

              <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                <button
                  type="button"
                  onClick={() => setStep('details')}
                  className="text-slate-600 hover:text-slate-900 font-semibold"
                >
                  ← Edit Details
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const newCode = Math.floor(100000 + Math.random() * 900000).toString();
                    setDemoOtpCode(newCode);
                    setOtp('');
                  }}
                  className="text-amber-800 hover:text-amber-950 font-bold"
                >
                  Resend OTP
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: SUCCESSFUL VERIFICATION */}
          {step === 'verified' && (
            <div className="text-center space-y-4 py-2 animate-scaleUp">
              <div className="w-16 h-16 rounded-3xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto border-2 border-amber-300 shadow-sm">
                <CheckCircle2 className="w-9 h-9 stroke-[2.5]" />
              </div>

              <div>
                <span className="text-xs font-black uppercase tracking-wider text-amber-800 bg-amber-100 px-3 py-1 rounded-full border border-amber-300 inline-block mb-1.5">
                  Demo Verification Completed
                </span>
                <h3 className="text-2xl font-black text-slate-900 font-['Outfit',sans-serif]">
                  {role === 'senior' ? '✅ Identity Verified' : '✅ Caregiver Identity Verified'}
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  Your digital identity has been verified and securely linked to your Elder Guard profile.
                </p>
              </div>

              {/* Verified Identity Card Preview */}
              <div className="bg-gradient-to-br from-amber-50 to-slate-50 p-4 rounded-2xl border border-amber-200 text-left space-y-2 text-xs">
                <div className="flex items-center justify-between border-b border-amber-200/80 pb-2">
                  <span className="font-bold text-amber-950 text-sm">{fullName}</span>
                  <span className="text-amber-800 font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                    Verified ✓
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-slate-600 pt-1">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Aadhaar (Masked)</span>
                    <span className="font-mono font-bold text-slate-900">{getMaskedAadhaar()}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Date of Birth</span>
                    <span className="font-semibold text-slate-900">{dob}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Role</span>
                    <span className="font-bold text-slate-900 capitalize">{role}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Verification Date</span>
                    <span className="font-semibold text-slate-900">Today</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-500 active:bg-amber-600 text-slate-950 font-black text-sm shadow-md transition-all cursor-pointer"
              >
                Continue to Portal
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
