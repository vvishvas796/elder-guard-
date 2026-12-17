# 🛡️ Elder Guard: Real-Time AI Guardian & Senior Care Platform

**Elder Guard** is an end-to-end, real-time AI-powered healthcare & safety platform built for seniors, family caregivers, and physicians. It features live IoT sensor telemetry, hospital-grade ECG waveforms, real-time AI scam call interception, accelerometer fall detection, and interactive GPS safe-zone geofencing.

---

## 🚀 Live Demo & Presentation Features

The platform includes a dedicated **Presentation Pitch Controls** floating toolbar designed for live pitches, demonstrations, and jury reviews:

1. **💓 Live Wearable Biometrics & ECG Monitor**:
   - Hospital-grade Lead II ECG canvas visualizer with real-time sweeping cardiac rhythm.
   - Dynamic 10 Hz telemetry: Heart Rate (BPM), Blood Pressure ($122/78$ mmHg), $SpO_2$ ($98\%$), Fasting Glucose, Step Counter, and Gait Stability Index ($96\%$).
2. **📞 Real-Time AI Scam Call Interceptor**:
   - Live incoming scam call simulator (Medicare imposter / IRS wire transfer fraud).
   - Real-time speech-to-text transcript typing out word by word.
   - Dynamic AI Threat Score Gauge climbing up to $98\%$ (Critical Fraud).
   - Automated AI voice interception and auto-blocking with instant caregiver alert.
3. **🚨 Fall Detection & Impact Telemetry**:
   - Simulates 3.8G kinetic accelerometer shockwave in the Living Room.
   - 15-second audible countdown siren with one-click false alarm cancellation or instant EMS dispatch.
4. **📍 Live GPS & Safe-Zone Geofencing Radar**:
   - Interactive map showing Eleanor's exact coordinates ($24\text{ Oak Ridge Lane}$, accuracy $\pm 3.2\text{m}$).
   - 250m geofence safe zone with live sonar beacon and "Simulate Wander" breach trigger.
5. **🔄 Multi-Role Real-Time Synchronization**:
   - Cross-portal live sync between Senior Tablet, Caregiver Portal, and Doctor Clinical Provider Dashboard.

---

## 🛠️ Architecture & Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS, Lucide Icons, Canvas API for 60fps ECG rendering.
- **Backend API**: Python FastAPI, SQLAlchemy, SQLite (auto-seeded with realistic senior cohorts and prescriptions), Uvicorn.
- **Telemetry Engine**: Dual-mode real-time engine:
  - Connects to FastAPI backend at `http://127.0.0.1:8000`.
  - Fallback to high-fidelity biological simulated stream if running frontend independently.

---

## 💻 How to Run Locally

### 1. Start the FastAPI Backend
```bash
cd backend
python -m pip install -r requirements.txt
python -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload
```
*The backend automatically seeds `elder_guard.db` with Eleanor Vance, Sarah Vance, and Dr. Marcus Chen on startup.*

### 2. Start the Vite Frontend
```bash
npm install
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## 🎙️ Presentation Quick Tips

- Use the floating **"Presentation Pitch Controls"** at the bottom of the screen.
- Click **"Live Pitch Triggers"** to expand the 1-click scenario triggers:
  - **Simulate Scam Call**: Demonstrates AI voice screening & live transcript fraud detection.
  - **Simulate Fall Impact**: Demonstrates wearable accelerometer shock & 15s safety countdown.
  - **Trigger BP Spike**: Injects an Arrhythmia spike ($154/92$ mmHg), turning the ECG waveform red across all portals.
  - **Simulate Wander**: Triggers Safe Zone geofence alert when Eleanor leaves the 250m perimeter.
  - **Reset Scenarios**: Instantly restores all vitals to normal baseline.
