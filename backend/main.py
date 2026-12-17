from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import Base, engine
from seed import seed_database

app = FastAPI(
    title="ELDER GUARD Real-Time Telemetry & Healthcare API",
    version="2.0.0",
    description="Real-time backend for Senior Health Monitoring, IoT Vitals, Scam Call Detection, and Caregiver Sync",
)

# Allow Vite development servers (port 3000, 5173, etc.)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create tables and auto-seed database
Base.metadata.create_all(bind=engine)
try:
    seed_database()
except Exception as e:
    print(f"Seed note: {e}")


@app.get("/")
def root():
    return {
        "system": "ELDER GUARD API",
        "status": "ONLINE",
        "telemetryHz": 10,
        "activeModules": [
            "Senior Telemetry & Vitals",
            "Emergency & Fall Detection",
            "AI Scam Call Interceptor",
            "Medication Adherence Sync",
            "Doctor EMR Bridge",
            "Caregiver Companion",
        ],
    }


@app.get("/health")
def health():
    return {"status": "OK", "service": "ElderGuard Core", "realtime": True}


from routers.auth import router as auth_router
app.include_router(auth_router)

from routers.senior import router as senior_router
app.include_router(senior_router)

from routers.caregiver import router as caregiver_router
app.include_router(caregiver_router)

from routers.doctor import router as doctor_router
app.include_router(doctor_router)

from routers.medication import router as medication_router
app.include_router(medication_router)

from routers.prescription import router as prescription_router
app.include_router(prescription_router)

from routers.relationship import router as relationship_router
app.include_router(relationship_router)

from routers.emergency import router as emergency_router
app.include_router(emergency_router)
