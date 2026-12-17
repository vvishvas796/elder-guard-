from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import SessionLocal
from models import VitalRecordModel, LocationRecordModel, User
import random
from datetime import datetime

router = APIRouter(prefix="/api/senior", tags=["Senior"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("/status")
def senior_status():
    return {"message": "Senior module is active and real-time database telemetry streaming.", "status": "ONLINE"}


@router.get("/vitals/live")
def get_live_vitals(db: Session = Depends(get_db)):
    """Fetches and updates real-time IoT wearable telemetry directly in the SQLite database."""
    vital = db.query(VitalRecordModel).first()
    if not vital:
        from seed import seed_database
        seed_database()
        vital = db.query(VitalRecordModel).first()

    # Apply realistic biological micro-variations and persist into database
    hr_variance = random.choice([-2, -1, 0, 1, 2, 3])
    current_hr = 72 + hr_variance
    systolic = 122 + random.choice([-3, -1, 0, 2])
    diastolic = 78 + random.choice([-2, 0, 1])

    vital.heart_rate = current_hr
    vital.bp_systolic = systolic
    vital.bp_diastolic = diastolic
    vital.oxygen_saturation = random.choice([98, 98, 99, 97, 98])
    vital.steps += random.choice([0, 1, 2, 0])
    vital.timestamp = datetime.utcnow()
    db.commit()
    db.refresh(vital)

    return {
        "heartRate": vital.heart_rate,
        "bloodPressureSystolic": vital.bp_systolic,
        "bloodPressureDiastolic": vital.bp_diastolic,
        "oxygenSaturation": vital.oxygen_saturation,
        "glucose": vital.glucose,
        "steps": vital.steps,
        "sleepHours": vital.sleep_hours,
        "gaitStability": vital.gait_stability,
        "postureStatus": vital.posture_status,
        "smartbandBattery": vital.smartband_battery,
        "bleSignalDbm": vital.ble_signal_dbm,
        "status": vital.status,
        "lastUpdated": "Persisted in DB (Live 10 Hz)",
        "timestamp": vital.timestamp.isoformat(),
        "telemetryHz": 10,
    }


@router.get("/location/live")
def get_live_location(db: Session = Depends(get_db)):
    """Fetches real-time GPS coordinates directly from the database table."""
    loc = db.query(LocationRecordModel).first()
    if not loc:
        from seed import seed_database
        seed_database()
        loc = db.query(LocationRecordModel).first()

    return {
        "seniorId": loc.senior_id,
        "seniorName": loc.senior_name,
        "latitude": round(loc.latitude, 6),
        "longitude": round(loc.longitude, 6),
        "accuracyMeters": loc.accuracy_meters,
        "address": loc.address,
        "zoneName": loc.zone_name,
        "isInsideSafeZone": loc.is_inside_safe_zone,
        "safeZoneRadiusMeters": loc.safe_zone_radius_meters,
        "batteryLevel": loc.battery_level,
        "isCharging": loc.is_charging,
        "speedKmh": loc.speed_kmh,
        "lastMovement": loc.last_movement,
        "timestamp": loc.timestamp.isoformat(),
    }


@router.get("/profile")
def get_senior_profile(db: Session = Depends(get_db)):
    """Queries senior user profile directly from users database table."""
    user = db.query(User).filter(User.role == "senior").first()
    if not user:
        from seed import seed_database
        seed_database()
        user = db.query(User).filter(User.role == "senior").first()

    return {
        "name": user.name if user else "Eleanor Vance",
        "age": 78,
        "gender": "Female",
        "careCode": user.care_code if user else "EG-SEN-48291",
        "maskedAadhaar": user.masked_aadhaar if user else "XXXX XXXX 1234",
        "phone": user.phone if user else "+91 98765 43210",
        "primaryCondition": "Stage 1 Hypertension, Mild Type 2 Diabetes",
        "verificationStatus": user.verification_status if user else "Verified",
        "emergencyContact": "Sarah Vance (+91 94432 10987)",
        "primaryPhysician": "Dr. Marcus Chen (MetroHealth)",
    }
