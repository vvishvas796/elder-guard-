from fastapi import APIRouter

router = APIRouter(prefix="/api/prescription", tags=["Prescription"])


@router.get("/status")
def prescription_status():
    return {"message": "Prescription module is ready."}
