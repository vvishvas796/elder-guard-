/**
 * ELDER GUARD Database API Client
 * Communicates with SQLite database via FastAPI backend (http://127.0.0.1:8000).
 */

const API_BASE = 'http://127.0.0.1:8000';

export const apiClient = {
  // Medications
  async getMedications() {
    const res = await fetch(`${API_BASE}/api/medication/list`);
    if (!res.ok) throw new Error('Failed to fetch medications from database');
    return res.json();
  },

  async toggleMedication(id: string) {
    const res = await fetch(`${API_BASE}/api/medication/toggle/${id}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    if (!res.ok) throw new Error('Failed to toggle medication in database');
    return res.json();
  },

  async getSyncLogs() {
    const res = await fetch(`${API_BASE}/api/medication/sync-logs`);
    if (!res.ok) throw new Error('Failed to fetch sync logs from database');
    return res.json();
  },

  async sendNudge(medicationId: string, customMessage: string, seniorName: string = 'Eleanor Vance') {
    const res = await fetch(`${API_BASE}/api/medication/nudge`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ medicationId, customMessage, seniorName }),
    });
    if (!res.ok) throw new Error('Failed to send nudge to database');
    return res.json();
  },

  // Senior-Caregiver Connections
  async getConnections() {
    const res = await fetch(`${API_BASE}/api/relationship/connections`);
    if (!res.ok) throw new Error('Failed to fetch connections from database');
    return res.json();
  },

  async acceptConnection(connectionId: string) {
    const res = await fetch(`${API_BASE}/api/relationship/accept/${connectionId}`, {
      method: 'POST',
    });
    if (!res.ok) throw new Error('Failed to accept connection in database');
    return res.json();
  },

  async updatePermissions(connectionId: string, permissions: Record<string, boolean>) {
    const res = await fetch(`${API_BASE}/api/relationship/permissions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ connectionId, permissions }),
    });
    if (!res.ok) throw new Error('Failed to update permissions in database');
    return res.json();
  },

  // Doctor Patients & Clinical Alerts
  async getDoctorPatients() {
    const res = await fetch(`${API_BASE}/api/doctor/patients`);
    if (!res.ok) throw new Error('Failed to fetch patients from database');
    return res.json();
  },

  async getClinicalAlerts() {
    const res = await fetch(`${API_BASE}/api/doctor/alerts`);
    if (!res.ok) throw new Error('Failed to fetch clinical alerts from database');
    return res.json();
  },

  async resolveClinicalAlert(alertId: string) {
    const res = await fetch(`${API_BASE}/api/doctor/resolve-alert`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ alertId }),
    });
    if (!res.ok) throw new Error('Failed to resolve alert in database');
    return res.json();
  },

  async prescribeMedication(newMed: {
    patientId: string;
    name: string;
    dosage: string;
    instructions: string;
    category: string;
    timeSlot: string;
  }) {
    const res = await fetch(`${API_BASE}/api/doctor/prescribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newMed),
    });
    if (!res.ok) throw new Error('Failed to save prescription in database');
    return res.json();
  },

  // Scam Calls & Emergency Alerts
  async getScamCalls() {
    const res = await fetch(`${API_BASE}/api/emergency/scam-stream`);
    if (!res.ok) throw new Error('Failed to fetch scam calls from database');
    return res.json();
  },

  async getEmergencyAlerts() {
    const res = await fetch(`${API_BASE}/api/emergency/alerts`);
    if (!res.ok) throw new Error('Failed to fetch emergency alerts from database');
    return res.json();
  },

  async triggerSos(location: string = '742 Evergreen Terrace, Apt 4B') {
    const res = await fetch(`${API_BASE}/api/emergency/sos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ location }),
    });
    if (!res.ok) throw new Error('Failed to trigger SOS in database');
    return res.json();
  },

  async triggerFall(impactG: number = 3.8, location: string = 'Home - Living Room') {
    const res = await fetch(`${API_BASE}/api/emergency/fall-detect`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ impactG, location }),
    });
    if (!res.ok) throw new Error('Failed to log fall in database');
    return res.json();
  },

  // Family Messages
  async getFamilyMessages() {
    const res = await fetch(`${API_BASE}/api/caregiver/messages`);
    if (!res.ok) throw new Error('Failed to fetch family messages from database');
    return res.json();
  },

  async sendFamilyMessage(senderName: string, senderRole: string, text: string) {
    const res = await fetch(`${API_BASE}/api/caregiver/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ senderName, senderRole, text }),
    });
    if (!res.ok) throw new Error('Failed to save family message in database');
    return res.json();
  },
};
