from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import SessionLocal
from models import EmergencyAlertModel, ScamCallModel
from pydantic import BaseModel
from typing import Optional
from datetime import datetime

router = APIRouter(prefix="/api/emergency", tags=["Emergency"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


class SosRequest(BaseModel):
    seniorName: Optional[str] = "Eleanor Vance"
    location: Optional[str] = "742 Evergreen Terrace, Apt 4B"
    notes: Optional[str] = "Emergency button activated by senior"


class FallEventRequest(BaseModel):
    seniorName: Optional[str] = "Eleanor Vance"
    impactG: Optional[float] = 3.8
    location: Optional[str] = "Home - Living Room"


class ScamSimulateRequest(BaseModel):
    scenario: Optional[str] = "medicare_card_cancellation"


@router.get("/status")
def emergency_status():
    return {"message": "Emergency response & fraud AI service is active.", "status": "ONLINE"}


@router.get("/alerts")
def get_alerts(db: Session = Depends(get_db)):
    alerts = db.query(EmergencyAlertModel).order_by(EmergencyAlertModel.timestamp.desc()).all()
    if not alerts:
        from seed import seed_database
        seed_database()
        alerts = db.query(EmergencyAlertModel).all()

    return [
        {
            "id": a.id,
            "type": a.type,
            "severity": a.severity,
            "timestamp": a.timestamp,
            "seniorName": a.senior_name,
            "location": a.location,
            "status": a.status,
            "respondedBy": a.responded_by,
            "details": a.details,
        }
        for a in alerts
    ]


@router.post("/sos")
def trigger_sos(req: SosRequest, db: Session = Depends(get_db)):
    now_str = datetime.now().strftime("Today at %I:%M %p")
    new_alert = EmergencyAlertModel(
        id=f"sos-{int(datetime.now().timestamp()*1000)}",
        type="SOS_BUTTON",
        severity="critical",
        timestamp=now_str,
        senior_name=req.seniorName,
        location=req.location,
        status="active",
        responded_by="Automatic Dispatch Initiated",
        details=f"Senior pressed one-touch SOS button. Real-time GPS broadcasted to emergency contacts and emergency dispatchers.",
    )
    db.add(new_alert)
    db.commit()

    return {
        "success": True,
        "alert": {
            "id": new_alert.id,
            "type": new_alert.type,
            "severity": new_alert.severity,
            "timestamp": new_alert.timestamp,
            "seniorName": new_alert.senior_name,
            "location": new_alert.location,
            "status": new_alert.status,
        },
        "dispatches": [
            {"service": "EMS / 911", "status": "dispatched", "etaMins": 7},
            {"service": "Caregiver VoIP (Sarah Vance)", "status": "calling", "phone": "+91 94432 10987"},
            {"service": "Primary Physician (Dr. Marcus Chen)", "status": "alerted_push"},
        ],
    }


@router.post("/fall-detect")
def trigger_fall(req: FallEventRequest, db: Session = Depends(get_db)):
    now_str = datetime.now().strftime("Today at %I:%M %p")
    new_alert = EmergencyAlertModel(
        id=f"fall-{int(datetime.now().timestamp()*1000)}",
        type="FALL_DETECTED",
        severity="critical",
        timestamp=now_str,
        senior_name=req.seniorName,
        location=req.location,
        status="active",
        responded_by="Accelerometer 3.8G Impact Sensor Alert",
        details=f"Sudden downward kinetic acceleration ({req.impactG}G) followed by horizontal stillness detected in {req.location}. 15-second siren activated.",
    )
    db.add(new_alert)
    db.commit()

    return {
        "success": True,
        "impactG": req.impactG,
        "alertId": new_alert.id,
        "location": req.location,
        "countdownSeconds": 15,
        "timestamp": now_str,
    }


@router.get("/scam-stream")
def get_scam_calls(db: Session = Depends(get_db)):
    scams = db.query(ScamCallModel).all()
    if not scams:
        from seed import seed_database
        seed_database()
        scams = db.query(ScamCallModel).all()

    return [
        {
            "id": s.id,
            "callerNumber": s.caller_number,
            "callerName": s.caller_name,
            "timestamp": s.timestamp,
            "riskScore": s.risk_score,
            "threatType": s.threat_type,
            "status": s.status,
            "transcriptSnippet": s.transcript_snippet,
        }
        for s in scams
    ]


@router.post("/scam-simulate")
def simulate_scam_call(req: ScamSimulateRequest, db: Session = Depends(get_db)):
    now_str = datetime.now().strftime("Today, %I:%M %p")
    new_scam = ScamCallModel(
        id=f"scam-live-{int(datetime.now().timestamp()*1000)}",
        caller_number="+1 (800) 555-0193",
        caller_name='Flagged: "Medicare Federal Beneficiary Service"',
        timestamp=now_str,
        risk_score=98,
        threat_type="AI Voice Impersonation & Identity Theft",
        status="Blocked & Intercepted",
        transcript_snippet='"This is Agent Miller from Medicare Federal Office. Your prescription coverage is being cancelled immediately unless you verify your banking routing number..."',
    )
    db.add(new_scam)
    db.commit()

    return {
        "success": True,
        "call": {
            "id": new_scam.id,
            "callerNumber": new_scam.caller_number,
            "callerName": new_scam.caller_name,
            "timestamp": new_scam.timestamp,
            "riskScore": new_scam.risk_score,
            "threatType": new_scam.threat_type,
            "status": new_scam.status,
            "transcriptSnippet": new_scam.transcript_snippet,
            "threatKeywords": ["social security", "cancel coverage", "wire transfer", "immediate verification"],
        },
    }
