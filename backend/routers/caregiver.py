from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import SessionLocal
from models import ConnectionModel, VitalRecordModel, LocationRecordModel, FamilyMessageModel
from pydantic import BaseModel
from datetime import datetime

router = APIRouter(prefix="/api/caregiver", tags=["Caregiver"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


class NewFamilyMessageRequest(BaseModel):
    senderName: str
    senderRole: str
    text: str


@router.get("/status")
def caregiver_status():
    return {"message": "Caregiver companion database bridge is active.", "status": "ONLINE"}


@router.get("/dashboard")
def get_caregiver_dashboard(db: Session = Depends(get_db)):
    """Fetches caregiver monitoring state from the database tables."""
    conn = db.query(ConnectionModel).filter(ConnectionModel.connection_status == "Accepted").first()
    vital = db.query(VitalRecordModel).first()
    loc = db.query(LocationRecordModel).first()

    return {
        "caregiverId": conn.caregiver_id if conn else "EG-CG-90412",
        "caregiverName": conn.caregiver_name if conn else "Sarah Vance",
        "relationship": conn.relationship if conn else "Daughter",
        "monitoredSenior": {
            "name": conn.senior_name if conn else "Eleanor Vance",
            "age": 78,
            "condition": "Hypertension & Diabetes (Stable)",
            "safetyStatus": "Safe & Active (Inside Safe Zone)" if (loc and loc.is_inside_safe_zone) else "Safe Zone Alert",
            "battery": loc.battery_level if loc else 86,
            "lastMovement": loc.last_movement if loc else "4 mins ago",
            "adherenceScore": 96,
            "vitals": {
                "heartRate": vital.heart_rate if vital else 72,
                "bp": f"{vital.bp_systolic}/{vital.bp_diastolic}" if vital else "122/78",
                "o2": vital.oxygen_saturation if vital else 98,
            },
        },
    }


@router.get("/messages")
def get_family_messages(db: Session = Depends(get_db)):
    """Queries family circle messages directly from database."""
    msgs = db.query(FamilyMessageModel).all()
    if not msgs:
        from seed import seed_database
        seed_database()
        msgs = db.query(FamilyMessageModel).all()

    return [
        {
            "id": m.id,
            "senderName": m.sender_name,
            "senderRole": m.sender_role,
            "avatar": m.avatar,
            "time": m.time,
            "text": m.text,
        }
        for m in msgs
    ]


@router.post("/messages")
def send_family_message(req: NewFamilyMessageRequest, db: Session = Depends(get_db)):
    """Inserts a new family message into the database table."""
    now_str = datetime.now().strftime("%I:%M %p")
    new_msg = FamilyMessageModel(
        id=f"msg-{int(datetime.now().timestamp()*1000)}",
        sender_name=req.senderName,
        sender_role=req.senderRole,
        avatar=None,
        time=now_str,
        text=req.text,
    )
    db.add(new_msg)
    db.commit()

    return {
        "success": True,
        "message": {
            "id": new_msg.id,
            "senderName": new_msg.sender_name,
            "senderRole": new_msg.sender_role,
            "time": new_msg.time,
            "text": new_msg.text,
        },
    }
