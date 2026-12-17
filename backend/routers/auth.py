from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/api/auth", tags=["Authentication"])


class LoginRequest(BaseModel):
    email: str
    password: str
    role: str


@router.get("/status")
def auth_status():
    return {"message": "Authentication service is ready.", "status": "ONLINE"}


@router.post("/login")
def login(req: LoginRequest):
    return {
        "success": True,
        "token": "eg-token-demo-jwt",
        "user": {
            "name": "Eleanor Vance" if req.role == "senior" else ("Sarah Vance" if req.role == "caregiver" else "Dr. Marcus Chen"),
            "email": req.email,
            "role": req.role,
        },
    }
