from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import SessionLocal
from models import DoctorPatientModel, ClinicalAlertModel, MedicationModel
from pydantic import BaseModel
from typing import Optional
from datetime import datetime
import time

router = APIRouter(prefix="/api/doctor", tags=["Doctor"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


class PrescribeRequest(BaseModel):
    patientId: str
    name: str
    dosage: str
    instructions: str
    category: str
    timeSlot: str


class AlertResolveRequest(BaseModel):
    alertId: str
    doctorName: Optional[str] = "Dr. Marcus Chen"


@router.get("/status")
def doctor_status():
    return {"message": "Clinical telemetry & prescription database service is active.", "status": "ONLINE"}


@router.get("/patients")
def get_patients(db: Session = Depends(get_db)):
    """Queries all monitored clinical patients directly from the database table."""
    patients = db.query(DoctorPatientModel).all()
    if not patients:
        from seed import seed_database
        seed_database()
        patients = db.query(DoctorPatientModel).all()

    return [
        {
            "id": p.id,
            "name": p.name,
            "age": p.age,
            "gender": p.gender,
            "condition": p.condition,
            "adherenceRate": p.adherence_rate,
            "lastVisit": p.last_visit,
            "nextAppointment": p.next_appointment,
            "vitals": {
                "bp": p.bp,
                "hr": p.hr,
                "bg": p.bg,
                "o2": p.o2,
            },
            "status": p.status,
            "alerts": p.alerts,
        }
        for p in patients
    ]


@router.get("/alerts")
def get_clinical_alerts(db: Session = Depends(get_db)):
    """Queries all active and historical clinical alerts directly from the database table."""
    alerts = db.query(ClinicalAlertModel).all()
    if not alerts:
        from seed import seed_database
        seed_database()
        alerts = db.query(ClinicalAlertModel).all()

    return [
        {
            "id": a.id,
            "patientId": a.patient_id,
            "patientName": a.patient_name,
            "patientAge": a.patient_age,
            "patientCondition": a.patient_condition,
            "avatarInitials": a.avatar_initials,
            "type": a.type,
            "category": a.category,
            "severity": a.severity,
            "title": a.title,
            "timestamp": a.timestamp,
            "reading": a.reading,
            "baseline": a.baseline,
            "details": a.details,
            "aiInsight": a.ai_insight,
            "recommendedAction": a.recommended_action,
            "status": a.status,
            "resolvedAt": a.resolved_at,
        }
        for a in alerts
    ]


@router.post("/resolve-alert")
def resolve_clinical_alert(req: AlertResolveRequest, db: Session = Depends(get_db)):
    """Updates clinical alert status to resolved in database."""
    alert = db.query(ClinicalAlertModel).filter(ClinicalAlertModel.id == req.alertId).first()
    if not alert:
        raise HTTPException(status_code=404, detail="Clinical alert not found")

    alert.status = "resolved"
    alert.resolved_at = f"Reviewed by {req.doctorName} at {datetime.now().strftime('%I:%M %p')}"
    db.commit()

    return {"success": True, "alertId": alert.id, "status": alert.status, "resolvedAt": alert.resolved_at}


@router.post("/prescribe")
def prescribe_medicine(req: PrescribeRequest, db: Session = Depends(get_db)):
    """Saves new prescription directly into the database medications table."""
    new_id = f"rx-{int(time.time()*1000)}"
    med = MedicationModel(
        id=new_id,
        name=req.name,
        dosage=req.dosage,
        instructions=req.instructions,
        time_slot=req.timeSlot,
        taken=False,
        category=req.category,
        color="indigo",
        remaining_pills=30,
    )
    db.add(med)
    db.commit()

    return {
        "success": True,
        "message": f"Prescription for {req.name} {req.dosage} created and persisted to database.",
        "prescription": {
            "id": new_id,
            "patientId": req.patientId,
            "name": req.name,
            "dosage": req.dosage,
            "instructions": req.instructions,
            "timeSlot": req.timeSlot,
            "category": req.category,
        },
    }
