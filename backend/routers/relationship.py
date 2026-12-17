import json
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import SessionLocal
from models import ConnectionModel
from pydantic import BaseModel
from typing import Optional, Dict

router = APIRouter(prefix="/api/relationship", tags=["Relationship"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


class ConnectionRequest(BaseModel):
    seniorCareCode: str
    seniorName: Optional[str] = "Eleanor Vance"
    relationship: str
    caregiverName: str
    caregiverPhone: str
    permissions: Optional[Dict[str, bool]] = None


class PermissionsUpdateRequest(BaseModel):
    connectionId: str
    permissions: Dict[str, bool]


@router.get("/status")
def relationship_status():
    return {"message": "Senior-caregiver relationship database module is active.", "status": "ONLINE"}


@router.get("/connections")
def get_connections(db: Session = Depends(get_db)):
    """Queries all senior-caregiver relationships directly from the database table."""
    conns = db.query(ConnectionModel).all()
    if not conns:
        from seed import seed_database
        seed_database()
        conns = db.query(ConnectionModel).all()

    result = []
    for c in conns:
        perms = {
            "medicationReminders": True,
            "medicationAdherence": True,
            "emergencyAlerts": True,
            "healthSummary": True,
            "detailedMedicalReports": True,
            "doctorInformation": True,
        }
        if c.permissions_json:
            try:
                perms = json.loads(c.permissions_json)
            except Exception:
                pass

        result.append({
            "id": c.id,
            "seniorId": c.senior_id,
            "seniorName": c.senior_name,
            "seniorCareCode": c.senior_care_code,
            "seniorAadhaarMasked": c.senior_aadhaar_masked,
            "seniorVerificationStatus": c.senior_verification_status,
            "caregiverId": c.caregiver_id,
            "caregiverName": c.caregiver_name,
            "caregiverPhone": c.caregiver_phone,
            "caregiverAadhaarMasked": c.caregiver_aadhaar_masked,
            "caregiverVerificationStatus": c.caregiver_verification_status,
            "relationship": c.relationship,
            "connectionStatus": c.connection_status,
            "requestDate": c.request_date,
            "acceptedDate": c.accepted_date,
            "permissions": perms,
        })
    return result


@router.post("/accept/{connection_id}")
def accept_connection(connection_id: str, db: Session = Depends(get_db)):
    """Updates connection status to Accepted in the database."""
    conn = db.query(ConnectionModel).filter(ConnectionModel.id == connection_id).first()
    if not conn:
        raise HTTPException(status_code=404, detail="Connection request not found")

    conn.connection_status = "Accepted"
    conn.accepted_date = "Today"
    db.commit()

    return {"success": True, "connectionId": conn.id, "status": "Accepted"}


@router.post("/permissions")
def update_permissions(req: PermissionsUpdateRequest, db: Session = Depends(get_db)):
    """Updates permissions in the database."""
    conn = db.query(ConnectionModel).filter(ConnectionModel.id == req.connectionId).first()
    if not conn:
        raise HTTPException(status_code=404, detail="Connection not found")

    conn.permissions_json = json.dumps(req.permissions)
    db.commit()

    return {"success": True, "connectionId": conn.id}
