export interface MedicationSyncLog {
  id: string;
  medicationId: string;
  medicationName: string;
  dosage: string;
  timeSlot?: string;
  status: 'taken' | 'unmarked' | 'skipped' | 'missed_alert_sent';
  timestamp: string;
  timeTaken?: string;
  actor?: 'senior' | 'caregiver' | 'doctor';
  seniorName?: string;
  notifiedCaregiver?: boolean;
  notifiedDoctor?: boolean;
  details: string;
}

export interface CaregiverNudgeAlert {
  id: string;
  medicationId: string;
  medicationName: string;
  dosage: string;
  timeSlot: string;
  timestamp: string;
  sentAt?: string;
  seniorName?: string;
  caregiverName?: string;
  message: string;
  customMessage?: string;
  status?: 'pending' | 'delivered' | 'acknowledged';
  acknowledged?: boolean;
}
