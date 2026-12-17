from sqlalchemy import Column, Integer, String, Boolean, Float, DateTime, Text
from datetime import datetime
from database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(120), nullable=False)
    email = Column(String(255), unique=True, index=True, nullable=False)
    role = Column(String(30), nullable=False)  # senior, caregiver, doctor
    phone = Column(String(30), nullable=True)
    care_code = Column(String(50), nullable=True)
    masked_aadhaar = Column(String(30), nullable=True)
    verification_status = Column(String(30), default="Verified")


class VitalRecordModel(Base):
    __tablename__ = "vitals"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, default=1)
    heart_rate = Column(Integer, default=72)
    bp_systolic = Column(Integer, default=122)
    bp_diastolic = Column(Integer, default=78)
    oxygen_saturation = Column(Integer, default=98)
    glucose = Column(Integer, default=104)
    steps = Column(Integer, default=3420)
    sleep_hours = Column(Float, default=7.5)
    gait_stability = Column(Integer, default=96)
    posture_status = Column(String(100), default="Normal - Upright Active")
    smartband_battery = Column(Integer, default=86)
    ble_signal_dbm = Column(Integer, default=-62)
    status = Column(String(30), default="normal")
    timestamp = Column(DateTime, default=datetime.utcnow)


class LocationRecordModel(Base):
    __tablename__ = "locations"

    id = Column(Integer, primary_key=True, index=True)
    senior_id = Column(String(50), default="EG-SEN-48291")
    senior_name = Column(String(120), default="Eleanor Vance")
    latitude = Column(Float, default=12.971598)
    longitude = Column(Float, default=77.594562)
    accuracy_meters = Column(Float, default=3.2)
    address = Column(String(255), default="24 Oak Ridge Lane, Bangalore, Karnataka")
    zone_name = Column(String(100), default="Home Residence Safe Zone")
    is_inside_safe_zone = Column(Boolean, default=True)
    safe_zone_radius_meters = Column(Integer, default=250)
    battery_level = Column(Integer, default=86)
    is_charging = Column(Boolean, default=False)
    speed_kmh = Column(Float, default=0.4)
    last_movement = Column(String(100), default="4 minutes ago (Living Room)")
    timestamp = Column(DateTime, default=datetime.utcnow)


class MedicationModel(Base):
    __tablename__ = "medications"

    id = Column(String(50), primary_key=True)
    name = Column(String(120), nullable=False)
    dosage = Column(String(100), nullable=False)
    instructions = Column(String(255), nullable=False)
    time_slot = Column(String(50), nullable=False)
    taken = Column(Boolean, default=False)
    taken_at = Column(String(50), nullable=True)
    category = Column(String(50), default="General")
    color = Column(String(30), default="teal")
    remaining_pills = Column(Integer, default=30)


class MedicationSyncLogModel(Base):
    __tablename__ = "medication_sync_logs"

    id = Column(String(50), primary_key=True)
    medication_id = Column(String(50), nullable=False)
    medication_name = Column(String(120), nullable=False)
    dosage = Column(String(100), nullable=True)
    time_slot = Column(String(50), nullable=True)
    status = Column(String(50), nullable=False)  # taken, skipped, missed_alert_sent
    timestamp = Column(String(100), nullable=False)
    time_taken = Column(String(50), nullable=True)
    actor = Column(String(50), default="senior")
    senior_name = Column(String(120), default="Eleanor Vance")
    notified_caregiver = Column(Boolean, default=True)
    notified_doctor = Column(Boolean, default=True)
    details = Column(Text, nullable=False)


class EmergencyAlertModel(Base):
    __tablename__ = "emergency_alerts"

    id = Column(String(50), primary_key=True)
    type = Column(String(50), nullable=False)  # FALL_DETECTED, MISSED_MEDICATION, SOS, BP_SPIKE
    severity = Column(String(30), default="critical")  # moderate, high, critical
    timestamp = Column(String(100), nullable=False)
    senior_name = Column(String(120), default="Eleanor Vance")
    location = Column(String(255), default="Home - Living Room")
    status = Column(String(30), default="active")  # active, resolved
    responded_by = Column(String(255), nullable=True)
    details = Column(Text, nullable=True)


class ScamCallModel(Base):
    __tablename__ = "scam_calls"

    id = Column(String(50), primary_key=True)
    caller_number = Column(String(50), nullable=False)
    caller_name = Column(String(150), nullable=False)
    timestamp = Column(String(100), nullable=False)
    risk_score = Column(Integer, default=95)
    threat_type = Column(String(100), default="Impersonation / Fraud")
    status = Column(String(50), default="Blocked")
    transcript_snippet = Column(Text, nullable=False)


class ConnectionModel(Base):
    __tablename__ = "connections"

    id = Column(String(50), primary_key=True)
    senior_id = Column(String(50), default="EG-SEN-48291")
    senior_name = Column(String(120), default="Eleanor Vance")
    senior_care_code = Column(String(50), default="EG-SEN-48291")
    senior_aadhaar_masked = Column(String(30), default="XXXX XXXX 1234")
    senior_verification_status = Column(String(30), default="Verified")
    caregiver_id = Column(String(50), default="EG-CG-90412")
    caregiver_name = Column(String(120), default="Sarah Vance")
    caregiver_phone = Column(String(50), default="+91 94432 10987")
    caregiver_aadhaar_masked = Column(String(30), default="XXXX XXXX 5678")
    caregiver_verification_status = Column(String(30), default="Verified")
    relationship = Column(String(50), default="Daughter")
    connection_status = Column(String(30), default="Accepted")
    request_date = Column(String(50), default="August 10, 2026")
    accepted_date = Column(String(50), default="August 10, 2026")
    permissions_json = Column(Text, nullable=True)


class DoctorPatientModel(Base):
    __tablename__ = "doctor_patients"

    id = Column(String(50), primary_key=True)
    name = Column(String(120), nullable=False)
    age = Column(Integer, nullable=False)
    gender = Column(String(20), default="Senior")
    condition = Column(String(200), nullable=False)
    adherence_rate = Column(Integer, default=95)
    last_visit = Column(String(50), default="2 weeks ago")
    next_appointment = Column(String(50), default="Sep 4, 2026")
    bp = Column(String(30), default="122/78")
    hr = Column(Integer, default=72)
    bg = Column(String(30), default="104 mg/dL")
    o2 = Column(String(30), default="98%")
    status = Column(String(50), default="Stable")
    alerts = Column(Integer, default=0)


class ClinicalAlertModel(Base):
    __tablename__ = "clinical_alerts"

    id = Column(String(50), primary_key=True)
    patient_id = Column(String(50), nullable=False)
    patient_name = Column(String(120), nullable=False)
    patient_age = Column(Integer, nullable=False)
    patient_condition = Column(String(200), nullable=False)
    avatar_initials = Column(String(10), default="EV")
    type = Column(String(50), nullable=False)  # BP_SPIKE, MISSED_MED, MOBILITY_DROP
    category = Column(String(50), default="vitals")
    severity = Column(String(30), default="critical")
    title = Column(String(200), nullable=False)
    timestamp = Column(String(100), nullable=False)
    reading = Column(String(100), nullable=False)
    baseline = Column(String(100), nullable=False)
    details = Column(Text, nullable=False)
    ai_insight = Column(Text, nullable=True)
    recommended_action = Column(Text, nullable=True)
    status = Column(String(30), default="active")  # active, acknowledged, resolved
    resolved_at = Column(String(100), nullable=True)


class FamilyMessageModel(Base):
    __tablename__ = "family_messages"

    id = Column(String(50), primary_key=True)
    sender_name = Column(String(120), nullable=False)
    sender_role = Column(String(100), nullable=False)
    avatar = Column(String(255), nullable=True)
    time = Column(String(50), default="Just now")
    text = Column(Text, nullable=False)
