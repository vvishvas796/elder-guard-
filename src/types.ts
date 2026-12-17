export type UserRole = 'senior' | 'caregiver' | 'doctor';

export type RelationshipType =
  | 'Son'
  | 'Daughter'
  | 'Spouse'
  | 'Father'
  | 'Mother'
  | 'Brother'
  | 'Sister'
  | 'Grandson'
  | 'Granddaughter'
  | 'Relative'
  | 'Friend'
  | 'Professional Caregiver'
  | 'Other';

export type VerificationStatus = 'Not Verified' | 'Verification Pending' | 'Verified';

export type ConnectionStatus = 'Pending' | 'Accepted' | 'Rejected' | 'Revoked';

export interface CaregiverPermissions {
  medicationReminders: boolean;
  medicationAdherence: boolean;
  emergencyAlerts: boolean;
  healthSummary: boolean;
  detailedMedicalReports: boolean;
  doctorInformation: boolean;
}

export interface IdentityRecord {
  fullName: string;
  dob: string;
  gender: 'Male' | 'Female' | 'Other' | 'Prefer not to say';
  maskedAadhaar: string; // e.g. "XXXX XXXX 1234"
  phone?: string;
  verificationStatus: VerificationStatus;
  verifiedAt?: string;
  isDemo: boolean;
}

export interface SeniorCaregiverConnection {
  id: string;
  seniorId: string;
  seniorName: string;
  seniorCareCode: string; // e.g. "EG-SEN-48291"
  seniorAadhaarMasked?: string;
  seniorVerificationStatus: VerificationStatus;
  caregiverId: string;
  caregiverName: string;
  caregiverPhone: string;
  caregiverAadhaarMasked?: string;
  caregiverVerificationStatus: VerificationStatus;
  relationship: string;
  customRelationship?: string;
  connectionStatus: ConnectionStatus;
  requestDate: string;
  acceptedDate?: string;
  permissions: CaregiverPermissions;
}

export interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  phone?: string;
  avatar?: string;
  seniorId?: string; // For caregiver
  licenseId?: string; // For doctor
  hospital?: string; // For doctor
  identity?: IdentityRecord;
  seniorCareCode?: string;
}

export interface VitalRecord {
  heartRate: number; // bpm
  bloodPressureSystolic: number;
  bloodPressureDiastolic: number;
  oxygenSaturation: number; // %
  glucose: number; // mg/dL
  steps: number;
  sleepHours: number;
  lastUpdated: string;
  status: 'normal' | 'attention' | 'warning';
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  instructions: string;
  timeSlot: string; // e.g. "8:00 AM"
  taken: boolean;
  takenAt?: string;
  category: 'Cardiovascular' | 'Vitamins' | 'Blood Pressure' | 'Diabetes' | 'Pain Relief';
  color: string;
  remainingPills: number;
}

export interface EmergencyAlert {
  id: string;
  type: 'SOS_TRIGGER' | 'FALL_DETECTED' | 'MISSED_MEDICATION' | 'WANDERING_ZONE';
  severity: 'high' | 'critical' | 'moderate';
  timestamp: string;
  seniorName: string;
  location: string;
  status: 'active' | 'responded' | 'resolved';
  respondedBy?: string;
}

export interface ScamCallEvent {
  id: string;
  callerNumber: string;
  callerName?: string;
  timestamp: string;
  riskScore: number; // 0-100
  threatType: 'Fake Medicare Representative' | 'Urgent Bank Transfer' | 'Tech Support Fraud' | 'IRS Imposter';
  status: 'Blocked' | 'Warning Displayed' | 'Verified Safe';
  transcriptSnippet: string;
}

export interface FamilyCircleMessage {
  id: string;
  senderName: string;
  senderRole: string;
  avatar: string;
  time: string;
  text: string;
  photoUrl?: string;
}
