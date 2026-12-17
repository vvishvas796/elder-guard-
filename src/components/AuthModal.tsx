import React, { useState, useEffect } from 'react';
import {
  X,
  Heart,
  Users,
  Stethoscope,
  ArrowLeft,
  ArrowRight,
  Shield,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Mail,
  Phone,
  KeyRound,
  RefreshCw,
  Zap,
  PlusCircle,
  Sparkles,
  Check,
  UserPlus
} from 'lucide-react';
import { UserRole, RelationshipType, IdentityRecord } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialRole?: UserRole;
  initialIsRegister?: boolean;
  onLoginSuccess: (role: UserRole, userDetails: any) => void;
}

export interface RegisteredAccount {
  id: string;
  role: UserRole;
  name: string;
  emailOrPhone: string;
  password?: string;
  identity: IdentityRecord;
  seniorCareCode?: string;
  relationship?: RelationshipType;
  licenseId?: string;
  hospital?: string;
  isRegistered: boolean;
  registeredDate: string;
}

const DEFAULT_REGISTERED_ACCOUNTS: RegisteredAccount[] = [
  {
    id: 'reg-senior-1',
    role: 'senior',
    name: 'Eleanor Vance',
    emailOrPhone: 'eleanor.vance@elderguard.care',
    password: 'senior123',
    seniorCareCode: 'EG-SEN-48291',
    identity: {
      fullName: 'Eleanor Vance',
      dob: '1948-04-12',
      gender: 'Female',
      maskedAadhaar: 'XXXX XXXX 1234',
      phone: '+91 98765 43210',
      verificationStatus: 'Verified',
      verifiedAt: 'August 10, 2026',
      isDemo: true,
    },
    isRegistered: true,
    registeredDate: 'August 10, 2026',
  },
  {
    id: 'reg-caregiver-1',
    role: 'caregiver',
    name: 'Sarah Vance',
    emailOrPhone: 'sarah.vance@gmail.com',
    password: 'caregiver123',
    relationship: 'Daughter',
    seniorCareCode: 'EG-SEN-48291',
    identity: {
      fullName: 'Sarah Vance',
      dob: '1982-09-24',
      gender: 'Female',
      maskedAadhaar: 'XXXX XXXX 5678',
      phone: '+91 94432 10987',
      verificationStatus: 'Verified',
      verifiedAt: 'August 10, 2026',
      isDemo: true,
    },
    isRegistered: true,
    registeredDate: 'August 10, 2026',
  },
  {
    id: 'reg-doctor-1',
    role: 'doctor',
    name: 'Dr. Marcus Chen, MD',
    emailOrPhone: 'dr.marcus.chen@mountsinai.org',
    password: 'doctor123',
    licenseId: 'MED-NY-849201',
    hospital: 'Mount Sinai Geriatric Center',
    identity: {
      fullName: 'Dr. Marcus Chen, MD',
      dob: '1975-11-03',
      gender: 'Male',
      maskedAadhaar: 'XXXX XXXX 9988',
      phone: '+1 212 555 0192',
      verificationStatus: 'Verified',
      verifiedAt: 'August 10, 2026',
      isDemo: true,
    },
    isRegistered: true,
    registeredDate: 'August 10, 2026',
  },
];

const RELATIONSHIP_OPTIONS: RelationshipType[] = [
  'Son',
  'Daughter',
  'Spouse',
  'Father',
  'Mother',
  'Brother',
  'Sister',
  'Grandson',
  'Granddaughter',
  'Relative',
  'Friend',
  'Professional Caregiver',
  'Other',
];

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialRole,
  initialIsRegister = false,
  onLoginSuccess,
}) => {
  // Mode state: isRegister = true (New User Registration Only) or false (Quick Sign In Only)
  const [isRegister, setIsRegister] = useState<boolean>(initialIsRegister);
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(initialRole || null);

  // Persistent registry of registered accounts
  const [registeredAccounts, setRegisteredAccounts] = useState<RegisteredAccount[]>(() => {
    try {
      const saved = localStorage.getItem('elderguard_registered_account_list');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Error loading registered accounts', e);
    }
    return DEFAULT_REGISTERED_ACCOUNTS;
  });

  // Registration sub-step for NEW registrations:
  // 'details' -> 'otp' -> 'connect_senior' (caregiver only) -> 'verified'
  const [regStep, setRegStep] = useState<'details' | 'otp' | 'connect_senior' | 'verified'>('details');

  // Form Fields for New Registration
  const [fullName, setFullName] = useState('');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [dob, setDob] = useState('1950-01-01');
  const [gender, setGender] = useState<'Female' | 'Male' | 'Other' | 'Prefer not to say'>('Female');
  const [aadhaarRaw, setAadhaarRaw] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [password, setPassword] = useState('');
  
  // Doctor specific fields
  const [licenseId, setLicenseId] = useState('');
  const [hospitalAffiliation, setHospitalAffiliation] = useState('');

  // OTP state for registration
  const [otp, setOtp] = useState('');
  const [demoOtpCode, setDemoOtpCode] = useState('784129');
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);

  // Caregiver Connection State
  const [relationship, setRelationship] = useState<RelationshipType>('Daughter');
  const [customRelationship, setCustomRelationship] = useState('');
  const [seniorCareCode, setSeniorCareCode] = useState('EG-SEN-48291');

  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setIsRegister(initialIsRegister);
    if (initialRole) {
      setSelectedRole(initialRole);
    } else {
      setSelectedRole(null);
    }
    setRegStep('details');
    setErrorMsg('');
    resetNewUserForm(initialRole);
  }, [initialRole, initialIsRegister, isOpen]);

  if (!isOpen) return null;

  function resetNewUserForm(role?: UserRole) {
    if (role === 'senior') {
      setFullName('Robert Vance');
      setEmailOrPhone('robert.vance@elderguard.care');
      setDob('1946-05-18');
      setGender('Male');
      setAadhaarRaw('6192 8401 9921');
      setMobileNumber('+91 98765 00112');
    } else if (role === 'caregiver') {
      setFullName('David Vance');
      setEmailOrPhone('david.vance@gmail.com');
      setDob('1980-03-14');
      setGender('Male');
      setAadhaarRaw('7483 9102 3344');
      setMobileNumber('+91 98450 88231');
      setRelationship('Son');
      setSeniorCareCode('EG-SEN-48291');
    } else if (role === 'doctor') {
      setFullName('Dr. Emily Watson, MD');
      setEmailOrPhone('dr.emily.watson@geriatric.org');
      setLicenseId('MED-NY-902184');
      setHospitalAffiliation('NYU Langone Geriatric Center');
      setPassword('doctor123');
    } else {
      setFullName('');
      setEmailOrPhone('');
      setAadhaarRaw('');
      setMobileNumber('');
      setPassword('');
      setLicenseId('');
      setHospitalAffiliation('');
    }
    setOtp('');
    setErrorMsg('');
  }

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
    const last4 = clean.length >= 4 ? clean.slice(-4) : '9921';
    return `XXXX XXXX ${last4}`;
  };

  // Direct 1-Click Login for already registered accounts
  const handleRegisteredLogin = (account: RegisteredAccount) => {
    onLoginSuccess(account.role, {
      name: account.name,
      role: account.role,
      email: account.emailOrPhone,
      phone: account.identity.phone,
      seniorCareCode: account.seniorCareCode,
      relationship: account.relationship,
      licenseId: account.licenseId,
      hospital: account.hospital,
      identity: account.identity,
    });
  };

  // Start Registration for selected role
  const handleSelectRoleForNewRegistration = (role: UserRole) => {
    setSelectedRole(role);
    resetNewUserForm(role);
    setRegStep('details');
    setErrorMsg('');
  };

  // Submit Step 1 of New Registration -> Request OTP
  const handleSendRegistrationOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setErrorMsg('Please enter full name.');
      return;
    }

    if (selectedRole === 'doctor') {
      // Doctor does not require Aadhaar OTP
      handleCompleteDoctorRegistration();
      return;
    }

    const cleanAadhaar = aadhaarRaw.replace(/\s+/g, '');
    if (cleanAadhaar.length < 12) {
      setErrorMsg('Please enter a valid 12-digit Aadhaar number for one-time identity verification.');
      return;
    }
    if (selectedRole === 'caregiver' && !mobileNumber.trim()) {
      setErrorMsg('Please enter mobile number.');
      return;
    }

    setErrorMsg('');
    setDemoOtpCode(Math.floor(100000 + Math.random() * 900000).toString());
    setRegStep('otp');
  };

  // Verify OTP for New Registration
  const handleVerifyRegistrationOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp.trim() || otp.trim().length < 4) {
      setErrorMsg('Please enter the OTP verification code.');
      return;
    }

    setIsVerifyingOtp(true);
    setErrorMsg('');

    setTimeout(() => {
      setIsVerifyingOtp(false);
      if (selectedRole === 'senior') {
        setRegStep('verified');
      } else if (selectedRole === 'caregiver') {
        setRegStep('connect_senior');
      }
    }, 600);
  };

  // Complete Doctor Registration
  const handleCompleteDoctorRegistration = () => {
    if (!fullName.trim()) {
      setErrorMsg('Please enter doctor name.');
      return;
    }
    if (!licenseId.trim()) {
      setErrorMsg('Please enter medical registration/license ID.');
      return;
    }

    const newDocAccount: RegisteredAccount = {
      id: `doc-${Date.now()}`,
      role: 'doctor',
      name: fullName,
      emailOrPhone: emailOrPhone || `${fullName.toLowerCase().replace(/[^a-z]/g, '')}@hospital.org`,
      password: password || 'doctor123',
      licenseId,
      hospital: hospitalAffiliation || 'Geriatric Health Center',
      identity: {
        fullName,
        dob: '1975-01-01',
        gender: 'Male',
        maskedAadhaar: 'XXXX XXXX 8899',
        verificationStatus: 'Verified',
        verifiedAt: 'Today',
        isDemo: true,
      },
      isRegistered: true,
      registeredDate: 'Today',
    };

    saveAndLogin(newDocAccount);
  };

  // Complete Senior or Caregiver Registration
  const handleCompleteSeniorOrCaregiverRegistration = () => {
    const resolvedRel = relationship === 'Other' ? (customRelationship.trim() || 'Caregiver') : relationship;
    const generatedCode = selectedRole === 'senior' ? `EG-SEN-${Math.floor(10000 + Math.random() * 90000)}` : undefined;

    const newAccount: RegisteredAccount = {
      id: `reg-${selectedRole}-${Date.now()}`,
      role: selectedRole!,
      name: fullName,
      emailOrPhone: emailOrPhone || `${fullName.toLowerCase().replace(/\s+/g, '.')}@elderguard.care`,
      password: 'elderguard123',
      seniorCareCode: selectedRole === 'senior' ? generatedCode : seniorCareCode,
      relationship: selectedRole === 'caregiver' ? resolvedRel : undefined,
      identity: {
        fullName,
        dob,
        gender,
        maskedAadhaar: getMaskedAadhaar(),
        phone: mobileNumber || '+91 98765 43210',
        verificationStatus: 'Verified',
        verifiedAt: 'Today',
        isDemo: true,
      },
      isRegistered: true,
      registeredDate: 'Today',
    };

    saveAndLogin(newAccount);
  };

  const saveAndLogin = (newAccount: RegisteredAccount) => {
    const updatedList = [newAccount, ...registeredAccounts];
    setRegisteredAccounts(updatedList);
    try {
      localStorage.setItem('elderguard_registered_account_list', JSON.stringify(updatedList));
    } catch (e) {
      console.error('Error saving registered accounts', e);
    }

    onLoginSuccess(newAccount.role, {
      name: newAccount.name,
      role: newAccount.role,
      email: newAccount.emailOrPhone,
      phone: newAccount.identity.phone,
      seniorCareCode: newAccount.seniorCareCode,
      relationship: newAccount.relationship,
      licenseId: newAccount.licenseId,
      hospital: newAccount.hospital,
      identity: newAccount.identity,
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8 animate-scaleUp">
        
        {/* Modal Top Banner & Close */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-amber-500/20">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-500 to-yellow-400 flex items-center justify-center text-slate-950 font-bold">
              <Shield className="w-4 h-4 stroke-[2.5]" />
            </div>
            <div>
              <span className="font-extrabold tracking-tight text-base font-['Outfit',sans-serif]">
                ELDER<span className="text-amber-400 font-black">GUARD</span> PORTAL
              </span>
              <span className="text-[11px] text-slate-400 block -mt-1">
                {isRegister ? 'New User Registration & Verification' : 'Quick Sign In (Registered Accounts Only)'}
              </span>
            </div>
          </div>

          <button
            id="auth-modal-close-btn"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Clean Mode Switch Tabs */}
        <div className="grid grid-cols-2 bg-slate-100 p-1.5 border-b border-slate-200 text-xs font-bold">
          <button
            type="button"
            onClick={() => {
              setIsRegister(false);
              setSelectedRole(null);
              setErrorMsg('');
            }}
            className={`py-2 px-4 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
              !isRegister
                ? 'bg-amber-400 text-slate-950 shadow-xs font-black'
                : 'text-slate-600 hover:text-slate-950 hover:bg-slate-200/60'
            }`}
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>Quick Sign In ({registeredAccounts.length} Registered)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setIsRegister(true);
              setSelectedRole(null);
              setRegStep('details');
              setErrorMsg('');
            }}
            className={`py-2 px-4 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
              isRegister
                ? 'bg-amber-400 text-slate-950 shadow-xs font-black'
                : 'text-slate-600 hover:text-slate-950 hover:bg-slate-200/60'
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>New User Registration</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8">
          
          {/* ========================================================================= */}
          {/* MODE 1: QUICK SIGN IN (SHOWS ONLY ALREADY REGISTERED ACCESS, NOTHING ELSE) */}
          {/* ========================================================================= */}
          {!isRegister ? (
            <div className="space-y-5">
              
              {/* Header */}
              <div className="text-center max-w-md mx-auto">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-950 text-xs font-bold mb-2 border border-amber-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-700" />
                  <span>Verified &amp; Ready Access</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit',sans-serif]">
                  Quick Sign In
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm mt-1">
                  Choose your registered profile below for 1-click portal entry. No verification prompts required.
                </p>
              </div>

              {/* LIST OF ONLY ALREADY REGISTERED ACCOUNTS */}
              <div className="space-y-3 pt-2">
                {registeredAccounts.map((account) => {
                  const isSenior = account.role === 'senior';
                  const isCaregiver = account.role === 'caregiver';
                  const isDoctor = account.role === 'doctor';

                  return (
                    <div
                      key={account.id}
                      className="group p-4 sm:p-5 rounded-2xl border-2 border-amber-200 bg-amber-50/40 hover:bg-amber-100/70 hover:border-amber-400 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs"
                    >
                      <div className="flex items-start sm:items-center gap-3.5">
                        {/* Icon */}
                        <div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border ${
                            isSenior
                              ? 'bg-amber-100 text-amber-800 border-amber-300'
                              : isCaregiver
                              ? 'bg-amber-200 text-amber-900 border-amber-300'
                              : 'bg-amber-300 text-slate-950 border-amber-400'
                          }`}
                        >
                          {isSenior && <Heart className="w-6 h-6 fill-current" />}
                          {isCaregiver && <Users className="w-6 h-6" />}
                          {isDoctor && <Stethoscope className="w-6 h-6" />}
                        </div>

                        {/* Details */}
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-base font-black text-slate-900 font-['Outfit',sans-serif]">
                              {account.name}
                            </span>
                            <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-100 text-amber-950 border border-amber-300 flex items-center gap-1">
                              <Check className="w-2.5 h-2.5 stroke-[3]" />
                              <span>Registered</span>
                            </span>
                          </div>

                          <div className="text-xs text-slate-600 mt-1 flex items-center gap-2 flex-wrap">
                            <span className="font-bold text-slate-800">
                              {isSenior ? 'Senior Portal' : isCaregiver ? `Caregiver (${account.relationship || 'Family'})` : 'Physician / Doctor'}
                            </span>
                            <span className="text-slate-400">•</span>
                            {isDoctor ? (
                              <span className="font-mono text-slate-600">{account.licenseId || account.hospital}</span>
                            ) : isSenior ? (
                              <span className="font-mono text-amber-900 font-semibold">{account.seniorCareCode}</span>
                            ) : (
                              <span className="text-slate-600">Connected: <strong className="font-mono">{account.seniorCareCode || 'EG-SEN-48291'}</strong></span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* 1-Click Sign In Button */}
                      <button
                        type="button"
                        onClick={() => handleRegisteredLogin(account)}
                        className="shrink-0 px-4 py-2.5 bg-amber-400 hover:bg-amber-500 active:bg-amber-600 text-slate-950 font-black rounded-xl text-xs sm:text-sm shadow-xs hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Zap className="w-4 h-4 fill-current" />
                        <span>Sign In as {account.name.split(' ')[0]}</span>
                        <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Callout to Register New Account */}
              <div className="pt-4 border-t border-slate-200 text-center">
                <div className="text-xs text-slate-600">
                  Need to register a new senior, caregiver, or doctor?
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsRegister(true);
                    setSelectedRole(null);
                    setRegStep('details');
                  }}
                  className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold text-xs cursor-pointer transition-all"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Register a New User Profile</span>
                </button>
              </div>

            </div>
          ) : (

            /* ========================================================================= */
            /* MODE 2: NEW USER REGISTRATION ONLY (ONE-TIME IDENTITY VERIFICATION)       */
            /* ========================================================================= */
            <div className="space-y-5">
              
              {/* Step 2.1: Choose Role to Register */}
              {!selectedRole ? (
                <div className="space-y-5">
                  <div className="text-center max-w-md mx-auto">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-950 text-xs font-bold mb-2 border border-amber-300">
                      <UserPlus className="w-3.5 h-3.5 text-amber-700" />
                      <span>Create New User Access</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit',sans-serif]">
                      Register New User
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-sm mt-1">
                      Select which type of user account you want to register.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                    
                    {/* Senior */}
                    <button
                      type="button"
                      onClick={() => handleSelectRoleForNewRegistration('senior')}
                      className="group bg-amber-50/60 hover:bg-amber-400 p-5 rounded-2xl border-2 border-amber-200 hover:border-amber-400 transition-all text-left flex flex-col justify-between cursor-pointer"
                    >
                      <div>
                        <div className="w-12 h-12 rounded-xl bg-white text-amber-600 group-hover:bg-slate-950 group-hover:text-amber-400 flex items-center justify-center mb-3 shadow-xs transition-colors">
                          <Heart className="w-6 h-6 fill-current" />
                        </div>
                        <div className="text-base font-black text-slate-900 group-hover:text-slate-950 font-['Outfit',sans-serif]">
                          New Senior
                        </div>
                        <div className="text-xs text-slate-600 group-hover:text-slate-900 mt-1">
                          Tablet dashboard, medication alerts, and identity protection.
                        </div>
                      </div>
                      <div className="mt-4 pt-3 border-t border-amber-200 group-hover:border-amber-500/40 text-xs font-bold text-amber-900 group-hover:text-slate-950 flex items-center justify-between">
                        <span>Register Senior</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>

                    {/* Caregiver */}
                    <button
                      type="button"
                      onClick={() => handleSelectRoleForNewRegistration('caregiver')}
                      className="group bg-amber-50/60 hover:bg-amber-400 p-5 rounded-2xl border-2 border-amber-200 hover:border-amber-400 transition-all text-left flex flex-col justify-between cursor-pointer"
                    >
                      <div>
                        <div className="w-12 h-12 rounded-xl bg-white text-amber-700 group-hover:bg-slate-950 group-hover:text-amber-400 flex items-center justify-center mb-3 shadow-xs transition-colors">
                          <Users className="w-6 h-6" />
                        </div>
                        <div className="text-base font-black text-slate-900 group-hover:text-slate-950 font-['Outfit',sans-serif]">
                          New Caregiver
                        </div>
                        <div className="text-xs text-slate-600 group-hover:text-slate-900 mt-1">
                          Connect to your loved one with verified caregiver credentials.
                        </div>
                      </div>
                      <div className="mt-4 pt-3 border-t border-amber-200 group-hover:border-amber-500/40 text-xs font-bold text-amber-900 group-hover:text-slate-950 flex items-center justify-between">
                        <span>Register Caregiver</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>

                    {/* Doctor */}
                    <button
                      type="button"
                      onClick={() => handleSelectRoleForNewRegistration('doctor')}
                      className="group bg-amber-50/60 hover:bg-amber-400 p-5 rounded-2xl border-2 border-amber-200 hover:border-amber-400 transition-all text-left flex flex-col justify-between cursor-pointer"
                    >
                      <div>
                        <div className="w-12 h-12 rounded-xl bg-white text-amber-800 group-hover:bg-slate-950 group-hover:text-amber-400 flex items-center justify-center mb-3 shadow-xs transition-colors">
                          <Stethoscope className="w-6 h-6" />
                        </div>
                        <div className="text-base font-black text-slate-900 group-hover:text-slate-950 font-['Outfit',sans-serif]">
                          New Doctor
                        </div>
                        <div className="text-xs text-slate-600 group-hover:text-slate-900 mt-1">
                          Medical license registration for clinical monitoring and EMR.
                        </div>
                      </div>
                      <div className="mt-4 pt-3 border-t border-amber-200 group-hover:border-amber-500/40 text-xs font-bold text-amber-900 group-hover:text-slate-950 flex items-center justify-between">
                        <span>Register Doctor</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>

                  </div>

                  <div className="text-center pt-2 text-xs text-slate-600">
                    Already registered?{' '}
                    <button
                      type="button"
                      onClick={() => setIsRegister(false)}
                      className="font-bold text-amber-800 hover:underline cursor-pointer"
                    >
                      Back to Quick Sign In
                    </button>
                  </div>
                </div>
              ) : (

                /* Step 2.2: Registration Form for Chosen Role */
                <div className="space-y-4">
                  
                  {/* Top Bar with Back Button */}
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                    <button
                      type="button"
                      onClick={() => setSelectedRole(null)}
                      className="text-xs font-bold text-slate-500 hover:text-slate-900 flex items-center gap-1.5 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Choose Different Role</span>
                    </button>

                    <span className="px-2.5 py-1 rounded-md text-xs font-black uppercase tracking-wider bg-amber-100 text-amber-950 border border-amber-300">
                      {selectedRole === 'senior' ? 'Senior Registration' : selectedRole === 'caregiver' ? 'Caregiver Registration' : 'Doctor Registration'}
                    </span>
                  </div>

                  {errorMsg && (
                    <div className="p-3 rounded-xl bg-rose-50 text-rose-700 text-xs font-semibold border border-rose-200">
                      {errorMsg}
                    </div>
                  )}

                  {/* FORM: DETAILS ENTRY */}
                  {regStep === 'details' && (
                    <form onSubmit={handleSendRegistrationOtp} className="space-y-4">
                      
                      <div>
                        <h4 className="text-xl font-black text-slate-900 font-['Outfit',sans-serif]">
                          {selectedRole === 'senior' ? 'Register New Senior' : selectedRole === 'caregiver' ? 'Register New Caregiver' : 'Register New Doctor'}
                        </h4>
                        <p className="text-xs text-slate-600 mt-0.5">
                          {selectedRole === 'doctor'
                            ? 'Provide your clinical credentials for healthcare provider access.'
                            : 'One-time registration. Once verified, your account is remembered and never asked for OTP again.'}
                        </p>
                      </div>

                      {/* Full Name */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Eleanor Vance"
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-100 text-sm text-slate-900"
                        />
                      </div>

                      {/* Doctor Registration Specific Fields */}
                      {selectedRole === 'doctor' ? (
                        <>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                                Medical License ID *
                              </label>
                              <input
                                type="text"
                                required
                                value={licenseId}
                                onChange={(e) => setLicenseId(e.target.value)}
                                placeholder="MED-NY-849201"
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-100 text-sm font-mono text-slate-900"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                                Hospital / Clinic
                              </label>
                              <input
                                type="text"
                                value={hospitalAffiliation}
                                onChange={(e) => setHospitalAffiliation(e.target.value)}
                                placeholder="Mount Sinai Geriatric Center"
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-100 text-sm text-slate-900"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                              Professional Email
                            </label>
                            <input
                              type="email"
                              value={emailOrPhone}
                              onChange={(e) => setEmailOrPhone(e.target.value)}
                              placeholder="doctor@hospital.org"
                              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-100 text-sm text-slate-900"
                            />
                          </div>

                          <button
                            type="submit"
                            className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-500 active:bg-amber-600 text-slate-950 font-black text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                          >
                            <span>Complete Doctor Registration</span>
                            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                          </button>
                        </>
                      ) : (
                        /* Senior & Caregiver Fields with One-Time Aadhaar Verification */
                        <>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                                Date of Birth *
                              </label>
                              <input
                                type="date"
                                required
                                value={dob}
                                onChange={(e) => setDob(e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-100 text-sm text-slate-900"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                                Gender *
                              </label>
                              <select
                                value={gender}
                                onChange={(e) => setGender(e.target.value as any)}
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-100 text-sm text-slate-900 bg-white"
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
                                1-Time Verification Only
                              </span>
                            </div>
                            <input
                              type="text"
                              required
                              maxLength={14}
                              value={aadhaarRaw}
                              onChange={(e) => handleAadhaarChange(e.target.value)}
                              placeholder="XXXX XXXX 1234"
                              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-100 font-mono text-sm text-slate-900"
                            />
                          </div>

                          {/* Caregiver Mobile Number */}
                          {selectedRole === 'caregiver' && (
                            <div>
                              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                                Caregiver Mobile Number *
                              </label>
                              <input
                                type="tel"
                                required
                                value={mobileNumber}
                                onChange={(e) => setMobileNumber(e.target.value)}
                                placeholder="+91 94432 10987"
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-100 text-sm font-mono text-slate-900"
                              />
                            </div>
                          )}

                          <button
                            type="submit"
                            className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-500 active:bg-amber-600 text-slate-950 font-black text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                          >
                            <span>Send OTP Verification</span>
                            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                          </button>
                        </>
                      )}

                    </form>
                  )}

                  {/* FORM: OTP ENTRY */}
                  {regStep === 'otp' && (
                    <form onSubmit={handleVerifyRegistrationOtp} className="space-y-4">
                      <div className="text-center space-y-1">
                        <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto mb-2 border border-amber-200">
                          <KeyRound className="w-6 h-6 stroke-[2.2]" />
                        </div>
                        <h4 className="text-xl font-black text-slate-900 font-['Outfit',sans-serif]">
                          Enter OTP Verification Code
                        </h4>
                        <p className="text-xs text-slate-600">
                          Enter OTP sent for Aadhaar ending in <strong className="font-mono">{getMaskedAadhaar()}</strong>
                        </p>
                      </div>

                      <div className="p-3 bg-amber-50 border border-amber-300 rounded-2xl flex items-center justify-between text-xs text-amber-950">
                        <span>
                          Demo Code: <strong className="font-mono text-sm tracking-widest text-slate-950">{demoOtpCode}</strong>
                        </span>
                        <button
                          type="button"
                          onClick={() => setOtp(demoOtpCode)}
                          className="px-2.5 py-1 bg-amber-200 hover:bg-amber-300 text-slate-950 font-bold rounded-lg cursor-pointer text-xs"
                        >
                          Auto-Fill
                        </button>
                      </div>

                      <div>
                        <input
                          type="text"
                          maxLength={6}
                          required
                          autoFocus
                          value={otp}
                          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                          placeholder="• • • • • •"
                          className="w-full py-3 text-center text-2xl font-mono tracking-widest rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-100 font-black text-slate-950 bg-slate-50"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isVerifyingOtp}
                        className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-500 active:bg-amber-600 text-slate-950 font-black text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        {isVerifyingOtp ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            <span>Verifying...</span>
                          </>
                        ) : (
                          <>
                            <ShieldCheck className="w-4 h-4 stroke-[2.5]" />
                            <span>Verify &amp; Continue</span>
                          </>
                        )}
                      </button>
                    </form>
                  )}

                  {/* FORM: SENIOR VERIFIED SUCCESS */}
                  {regStep === 'verified' && selectedRole === 'senior' && (
                    <div className="text-center space-y-4 py-2 animate-scaleUp">
                      <div className="w-16 h-16 rounded-3xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto border-2 border-amber-300 shadow-sm">
                        <CheckCircle2 className="w-9 h-9 stroke-[2.5]" />
                      </div>

                      <div>
                        <span className="text-xs font-black uppercase tracking-wider text-amber-800 bg-amber-100 px-3 py-1 rounded-full border border-amber-300 inline-block mb-1.5">
                          Registration Complete
                        </span>
                        <h4 className="text-2xl font-black text-slate-900 font-['Outfit',sans-serif]">
                          Identity Verified &amp; Saved
                        </h4>
                        <p className="text-xs text-slate-600 mt-1">
                          Aadhaar verified as <strong className="font-mono">{getMaskedAadhaar()}</strong>.
                        </p>
                      </div>

                      <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-left text-xs space-y-1.5">
                        <div className="flex items-center justify-between font-bold text-slate-900">
                          <span>{fullName}</span>
                          <span className="text-amber-800 font-black">Registered Senior ✓</span>
                        </div>
                        <div className="text-slate-600">Masked ID: <strong className="font-mono">{getMaskedAadhaar()}</strong></div>
                        <div className="text-amber-900 font-semibold pt-1 border-t border-amber-200/80">
                          ★ Your account is now saved in Quick Sign In for future 1-click access.
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleCompleteSeniorOrCaregiverRegistration}
                        className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-500 active:bg-amber-600 text-slate-950 font-black text-sm shadow-md transition-all cursor-pointer"
                      >
                        Enter Senior Portal Now
                      </button>
                    </div>
                  )}

                  {/* FORM: CAREGIVER CONNECT SENIOR */}
                  {regStep === 'connect_senior' && selectedRole === 'caregiver' && (
                    <div className="space-y-4 animate-scaleUp">
                      <div className="p-3 bg-amber-50 border border-amber-300 rounded-2xl flex items-center gap-2 text-xs text-amber-950 font-bold">
                        <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0" />
                        <span>Caregiver Identity Verified ({getMaskedAadhaar()})</span>
                      </div>

                      <div>
                        <h4 className="text-lg font-black text-slate-900 font-['Outfit',sans-serif]">
                          Connect With Senior
                        </h4>
                        <p className="text-xs text-slate-600 mt-0.5">
                          Specify your family relationship and the senior care code.
                        </p>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                          Relationship with Senior *
                        </label>
                        <select
                          value={relationship}
                          onChange={(e) => setRelationship(e.target.value as RelationshipType)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-100 text-sm text-slate-900 bg-white font-semibold cursor-pointer"
                        >
                          {RELATIONSHIP_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-2 pt-1">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                          Enter Senior Care Code *
                        </label>
                        <input
                          type="text"
                          required
                          value={seniorCareCode}
                          onChange={(e) => setSeniorCareCode(e.target.value.toUpperCase())}
                          placeholder="e.g. EG-SEN-48291"
                          className="w-full px-4 py-2.5 rounded-xl border border-amber-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-100 font-mono uppercase font-black text-sm text-slate-900 bg-amber-50/50"
                        />
                        <div className="text-[11px] text-amber-800 flex items-center justify-between">
                          <span>Default Demo Senior: <strong>EG-SEN-48291</strong></span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleCompleteSeniorOrCaregiverRegistration}
                        className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-500 active:bg-amber-600 text-slate-950 font-black text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>Complete Registration &amp; Enter Portal</span>
                        <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                      </button>
                    </div>
                  )}

                </div>
              )}

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
