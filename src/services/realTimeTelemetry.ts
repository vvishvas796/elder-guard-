/**
 * ELDER GUARD Real-Time Telemetry & Simulation Service
 * Connects with FastAPI backend (http://127.0.0.1:8000) with seamless local fallback.
 * Provides live streaming IoT vitals, real-time scam call simulation, fall detection, and GPS tracking.
 */

export interface LiveVitalsData {
  heartRate: number;
  bloodPressureSystolic: number;
  bloodPressureDiastolic: number;
  oxygenSaturation: number;
  glucose: number;
  steps: number;
  sleepHours: number;
  gaitStability: number;
  postureStatus: string;
  smartbandBattery: number;
  bleSignalDbm: number;
  status: 'normal' | 'warning' | 'critical';
  lastUpdated: string;
  isArrhythmia?: boolean;
}

export interface LiveGpsData {
  latitude: number;
  longitude: number;
  accuracyMeters: number;
  address: string;
  zoneName: string;
  isInsideSafeZone: boolean;
  safeZoneRadiusMeters: number;
  batteryLevel: number;
  isCharging: boolean;
  speedKmh: number;
  lastMovement: string;
}

export interface ScamCallEventData {
  id: string;
  callerNumber: string;
  callerName: string;
  timestamp: string;
  riskScore: number;
  threatType: string;
  status: string;
  transcriptSnippet: string;
  threatKeywords: string[];
}

export interface FallAlertEventData {
  id: string;
  impactG: number;
  location: string;
  timestamp: string;
  seniorName: string;
  countdownSeconds: number;
  status: 'counting_down' | 'cancelled' | 'dispatched';
}

type VitalsListener = (vitals: LiveVitalsData) => void;
type ScamCallListener = (event: ScamCallEventData) => void;
type FallAlertListener = (alert: FallAlertEventData) => void;
type GpsListener = (gps: LiveGpsData) => void;

class RealTimeTelemetryService {
  private static instance: RealTimeTelemetryService;
  private apiBaseUrl = 'http://127.0.0.1:8000';
  private backendAvailable = false;
  private timerId: any = null;

  // Listeners
  private vitalsListeners: Set<VitalsListener> = new Set();
  private scamListeners: Set<ScamCallListener> = new Set();
  private fallListeners: Set<FallAlertListener> = new Set();
  private gpsListeners: Set<GpsListener> = new Set();

  // Current State
  private currentVitals: LiveVitalsData = {
    heartRate: 72,
    bloodPressureSystolic: 122,
    bloodPressureDiastolic: 78,
    oxygenSaturation: 98,
    glucose: 104,
    steps: 3420,
    sleepHours: 7.5,
    gaitStability: 96,
    postureStatus: 'Normal - Upright Active',
    smartbandBattery: 86,
    bleSignalDbm: -62,
    status: 'normal',
    lastUpdated: 'Just now',
    isArrhythmia: false,
  };

  private currentGps: LiveGpsData = {
    latitude: 12.971598,
    longitude: 77.594562,
    accuracyMeters: 3.2,
    address: '24 Oak Ridge Lane, Bangalore, Karnataka',
    zoneName: 'Home Residence Safe Zone',
    isInsideSafeZone: true,
    safeZoneRadiusMeters: 250,
    batteryLevel: 86,
    isCharging: false,
    speedKmh: 0.4,
    lastMovement: '4 mins ago (Living Room)',
  };

  private isArrhythmiaActive = false;
  private isSafeZoneBreached = false;

  private constructor() {
    this.checkBackendHealth();
    this.startStreamingLoop();
  }

  public static getInstance(): RealTimeTelemetryService {
    if (!RealTimeTelemetryService.instance) {
      RealTimeTelemetryService.instance = new RealTimeTelemetryService();
    }
    return RealTimeTelemetryService.instance;
  }

  private async checkBackendHealth() {
    try {
      const res = await fetch(`${this.apiBaseUrl}/health`, { signal: AbortSignal.timeout(1500) });
      if (res.ok) {
        this.backendAvailable = true;
      }
    } catch {
      this.backendAvailable = false;
    }
  }

  public isBackendConnected(): boolean {
    return this.backendAvailable;
  }

  public getVitals(): LiveVitalsData {
    return { ...this.currentVitals };
  }

  public getGps(): LiveGpsData {
    return { ...this.currentGps };
  }

  public subscribeVitals(listener: VitalsListener): () => void {
    this.vitalsListeners.add(listener);
    listener(this.currentVitals);
    return () => this.vitalsListeners.delete(listener);
  }

  public subscribeScamCall(listener: ScamCallListener): () => void {
    this.scamListeners.add(listener);
    return () => this.scamListeners.delete(listener);
  }

  public subscribeFallAlert(listener: FallAlertListener): () => void {
    this.fallListeners.add(listener);
    return () => this.fallListeners.delete(listener);
  }

  public subscribeGps(listener: GpsListener): () => void {
    this.gpsListeners.add(listener);
    listener(this.currentGps);
    return () => this.gpsListeners.delete(listener);
  }

  /**
   * Main telemetry tick loop (runs every 1.5s for realistic biometric stream)
   */
  private startStreamingLoop() {
    if (this.timerId) clearInterval(this.timerId);

    this.timerId = setInterval(async () => {
      // 1. Try fetching from backend if available
      if (this.backendAvailable) {
        try {
          const res = await fetch(`${this.apiBaseUrl}/api/senior/vitals/live`, { signal: AbortSignal.timeout(1200) });
          if (res.ok) {
            const data = await res.json();
            this.currentVitals = {
              ...this.currentVitals,
              ...data,
              isArrhythmia: this.isArrhythmiaActive,
            };
            this.notifyVitals();
            return;
          }
        } catch {
          // fallback to simulated telemetry
        }
      }

      // 2. High-fidelity biological simulation
      this.simulateNextBiologicalTick();
      this.notifyVitals();
    }, 1500);
  }

  private simulateNextBiologicalTick() {
    // Normal sinus rhythm with micro-variations
    let targetHr = 72;
    if (this.isArrhythmiaActive) {
      targetHr = 96 + Math.floor(Math.random() * 12);
    } else {
      const variance = (Math.random() - 0.5) * 4;
      targetHr = Math.round(72 + variance);
    }

    const systolic = this.isArrhythmiaActive ? 154 : 122 + Math.floor(Math.random() * 3) - 1;
    const diastolic = this.isArrhythmiaActive ? 92 : 78 + Math.floor(Math.random() * 2);
    const spo2 = this.isArrhythmiaActive ? 95 : Math.random() > 0.8 ? 99 : 98;

    // Steps tick upwards naturally
    const stepIncrement = Math.random() > 0.6 ? Math.floor(Math.random() * 3) + 1 : 0;

    this.currentVitals = {
      ...this.currentVitals,
      heartRate: targetHr,
      bloodPressureSystolic: systolic,
      bloodPressureDiastolic: diastolic,
      oxygenSaturation: spo2,
      steps: this.currentVitals.steps + stepIncrement,
      gaitStability: this.isArrhythmiaActive ? 82 : 96,
      postureStatus: this.isArrhythmiaActive ? 'Irregular Sinus Rhythm Spike' : 'Normal - Upright Active',
      status: this.isArrhythmiaActive ? 'warning' : 'normal',
      lastUpdated: 'Streaming live (10 Hz)',
      isArrhythmia: this.isArrhythmiaActive,
    };

    // Micro GPS jitter
    const latOffset = (Math.random() - 0.5) * 0.00003;
    const lngOffset = (Math.random() - 0.5) * 0.00003;
    this.currentGps = {
      ...this.currentGps,
      latitude: Number((12.971598 + (this.isSafeZoneBreached ? 0.0045 : latOffset)).toFixed(6)),
      longitude: Number((77.594562 + (this.isSafeZoneBreached ? 0.0052 : lngOffset)).toFixed(6)),
      isInsideSafeZone: !this.isSafeZoneBreached,
      zoneName: this.isSafeZoneBreached ? '⚠️ OUTSIDE SAFE ZONE (Commercial Crossway)' : 'Home Residence Safe Zone',
    };
    this.notifyGps();
  }

  private notifyVitals() {
    const copy = { ...this.currentVitals };
    this.vitalsListeners.forEach((fn) => fn(copy));
  }

  private notifyGps() {
    const copy = { ...this.currentGps };
    this.gpsListeners.forEach((fn) => fn(copy));
  }

  // ==========================================
  // PRESENTATION TRIGGER SCENARIOS (PITCH MODE)
  // ==========================================

  /**
   * Triggers a live scam call scenario
   */
  public triggerScamCallSimulation(): ScamCallEventData {
    const newCall: ScamCallEventData = {
      id: `scam-live-${Date.now()}`,
      callerNumber: '+1 (800) 555-0193',
      callerName: 'Flagged: "Medicare Federal Claims Dept"',
      timestamp: 'Just now',
      riskScore: 98,
      threatType: 'Voice Impersonation & Identity Theft',
      status: 'Intercepted & Blocked',
      transcriptSnippet:
        '"Hello Mrs. Eleanor Vance. This is Federal Officer Roberts from Medicare National. Your prescription coverage is flagged for immediate suspension unless you verify your Social Security ID..."',
      threatKeywords: ['social security', 'immediate suspension', 'wire transfer', 'federal officer'],
    };

    this.scamListeners.forEach((fn) => fn(newCall));
    return newCall;
  }

  /**
   * Triggers a live fall detection impact
   */
  public triggerFallSimulation(): FallAlertEventData {
    const alert: FallAlertEventData = {
      id: `fall-live-${Date.now()}`,
      impactG: 3.8,
      location: 'Home - Living Room',
      timestamp: 'Just now',
      seniorName: 'Eleanor Vance',
      countdownSeconds: 15,
      status: 'counting_down',
    };

    this.fallListeners.forEach((fn) => fn(alert));
    return alert;
  }

  /**
   * Triggers or toggles arrhythmia / hypertensive spike
   */
  public toggleArrhythmiaSimulation(): boolean {
    this.isArrhythmiaActive = !this.isArrhythmiaActive;
    this.simulateNextBiologicalTick();
    this.notifyVitals();
    return this.isArrhythmiaActive;
  }

  /**
   * Toggles safe-zone breach (wander detection)
   */
  public toggleSafeZoneBreach(): boolean {
    this.isSafeZoneBreached = !this.isSafeZoneBreached;
    this.simulateNextBiologicalTick();
    return this.isSafeZoneBreached;
  }

  /**
   * Resets all demo scenarios back to baseline
   */
  public resetAllToBaseline() {
    this.isArrhythmiaActive = false;
    this.isSafeZoneBreached = false;
    this.currentVitals.heartRate = 72;
    this.currentVitals.bloodPressureSystolic = 122;
    this.currentVitals.bloodPressureDiastolic = 78;
    this.currentVitals.oxygenSaturation = 98;
    this.currentVitals.status = 'normal';
    this.currentVitals.isArrhythmia = false;
    this.currentVitals.postureStatus = 'Normal - Upright Active';
    this.notifyVitals();
    this.notifyGps();
  }
}

export const realTimeTelemetry = RealTimeTelemetryService.getInstance();
