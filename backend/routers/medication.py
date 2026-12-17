from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import SessionLocal
from models import MedicationModel, MedicationSyncLogModel
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

router = APIRouter(prefix="/api/medication", tags=["Medication"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


class NudgeRequest(BaseModel):
    medicationId: str
    seniorName: Optional[str] = "Eleanor Vance"
    customMessage: Optional[str] = "Mom, please remember to take your afternoon medicine!"


class NewMedicationRequest(BaseModel):
    name: str
    dosage: str
    instructions: str
    timeSlot: str
    category: str


@router.get("/status")
def medication_status():
    return {"message": "Medication database sync service is active.", "status": "ONLINE"}


@router.get("/list")
def get_medications(db: Session = Depends(get_db)):
    """Fetches all medications directly from the database table."""
    meds = db.query(MedicationModel).all()
    if not meds:
        from seed import seed_database
        seed_database()
        meds = db.query(MedicationModel).all()

    return [
        {
            "id": m.id,
            "name": m.name,
            "dosage": m.dosage,
            "instructions": m.instructions,
            "timeSlot": m.time_slot,
            "taken": m.taken,
            "takenAt": m.taken_at,
            "category": m.category,
            "color": m.color,
            "remainingPills": m.remaining_pills,
        }
        for m in meds
    ]


@router.post("/toggle/{med_id}")
def toggle_medication(med_id: str, db: Session = Depends(get_db)):
    """Toggles medication taken state and saves sync event into the database."""
    med = db.query(MedicationModel).filter(MedicationModel.id == med_id).first()
    if not med:
        raise HTTPException(status_code=404, detail="Medication not found")

    med.taken = not med.taken
    now_str = datetime.now().strftime("%I:%M %p")
    med.taken_at = now_str if med.taken else None

    # Decrement remaining pills if taken
    if med.taken and med.remaining_pills > 0:
        med.remaining_pills -= 1

    # Insert into database sync logs table
    log_id = f"log-{int(datetime.now().timestamp()*1000)}"
    new_log = MedicationSyncLogModel(
        id=log_id,
        medication_id=med.id,
        medication_name=med.name,
        dosage=med.dosage,
        time_slot=med.time_slot,
        status="taken" if med.taken else "skipped",
        timestamp=f"Today, {now_str}",
        time_taken=now_str if med.taken else None,
        actor="senior",
        senior_name="Eleanor Vance",
        notified_caregiver=True,
        notified_doctor=True if med.taken else False,
        details=f"Eleanor {'confirmed' if med.taken else 'unmarked'} {med.name} ({med.dosage}) at {now_str}. Persisted to database & auto-synced.",
    )
    db.add(new_log)
    db.commit()
    db.refresh(med)

    return {
        "success": True,
        "medication": {
            "id": med.id,
            "name": med.name,
            "taken": med.taken,
            "takenAt": med.taken_at,
            "remainingPills": med.remaining_pills,
        },
        "syncLog": {
            "id": new_log.id,
            "medicationId": new_log.medication_id,
            "medicationName": new_log.medication_name,
            "dosage": new_log.dosage,
            "status": new_log.status,
            "timestamp": new_log.timestamp,
            "timeTaken": new_log.time_taken,
            "notifiedCaregiver": new_log.notified_caregiver,
            "notifiedDoctor": new_log.notified_doctor,
            "details": new_log.details,
        },
    }


@router.get("/sync-logs")
def get_sync_logs(db: Session = Depends(get_db)):
    """Fetches real-time medication synchronization history directly from the database table."""
    logs = db.query(MedicationSyncLogModel).order_by(MedicationSyncLogModel.id.desc()).limit(20).all()
    if not logs:
        from seed import seed_database
        seed_database()
        logs = db.query(MedicationSyncLogModel).all()

    return [
        {
            "id": log.id,
            "medicationId": log.medication_id,
            "medicationName": log.medication_name,
            "dosage": log.dosage,
            "timeSlot": log.time_slot,
            "status": log.status,
            "timestamp": log.timestamp,
            "timeTaken": log.time_taken,
            "actor": log.actor,
            "seniorName": log.senior_name,
            "notifiedCaregiver": log.notified_caregiver,
            "notifiedDoctor": log.notified_doctor,
            "details": log.details,
        }
        for log in logs
    ]


@router.post("/nudge")
def send_caregiver_nudge(req: NudgeRequest, db: Session = Depends(get_db)):
    """Persists caregiver nudge reminder into the database."""
    med = db.query(MedicationModel).filter(MedicationModel.id == req.medicationId).first()
    time_str = datetime.now().strftime("%I:%M %p")

    new_log = MedicationSyncLogModel(
        id=f"nudge-log-{int(datetime.now().timestamp()*1000)}",
        medication_id=req.medicationId,
        medication_name=med.name if med else "Scheduled Medicine",
        dosage=med.dosage if med else "",
        time_slot=med.time_slot if med else "Today",
        status="missed_alert_sent",
        timestamp=f"Today, {time_str}",
        actor="caregiver",
        senior_name=req.seniorName,
        notified_caregiver=True,
        notified_doctor=False,
        details=f'Caregiver Sarah dispatched dose reminder to Eleanor: "{req.customMessage}"',
    )
    db.add(new_log)
    db.commit()

    return {
        "success": True,
        "nudge": {
            "id": f"nudge-{int(datetime.now().timestamp()*1000)}",
            "medicationId": req.medicationId,
            "medicationName": med.name if med else "Prescription",
            "message": req.customMessage,
            "time": time_str,
        },
        "log": {
            "id": new_log.id,
            "medicationId": new_log.medication_id,
            "medicationName": new_log.medication_name,
            "status": new_log.status,
            "timestamp": new_log.timestamp,
            "details": new_log.details,
        },
    }


@router.post("/add")
def add_medication(req: NewMedicationRequest, db: Session = Depends(get_db)):
    """Adds a new prescribed medication directly into the database."""
    new_id = f"med-{int(datetime.now().timestamp())}"
    new_med = MedicationModel(
        id=new_id,
        name=req.name,
        dosage=req.dosage,
        instructions=req.instructions,
        time_slot=req.timeSlot,
        taken=False,
        category=req.category,
        color="teal",
        remaining_pills=30,
    )
    db.add(new_med)
    db.commit()

    return {"success": True, "medicationId": new_id}
