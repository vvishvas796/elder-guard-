import json
from database import SessionLocal, Base, engine
from models import (
    User,
    VitalRecordModel,
    LocationRecordModel,
    MedicationModel,
    MedicationSyncLogModel,
    EmergencyAlertModel,
    ScamCallModel,
    ConnectionModel,
    DoctorPatientModel,
    ClinicalAlertModel,
    FamilyMessageModel,
)
from datetime import datetime


def seed_database():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    # 1. Seed Users
    if not db.query(User).first():
        users = [
            User(id=1, name="Eleanor Vance", email="eleanor.vance@elderguard.life", role="senior", phone="+91 98765 43210", care_code="EG-SEN-48291", masked_aadhaar="XXXX XXXX 1234"),
            User(id=2, name="Sarah Vance", email="sarah.vance@family.org", role="caregiver", phone="+91 94432 10987", care_code=None, masked_aadhaar="XXXX XXXX 5678"),
            User(id=3, name="Dr. Marcus Chen", email="marcus.chen@metrohealth.med", role="doctor", phone="+91 91234 56789", care_code=None, masked_aadhaar=None),
        ]
        db.add_all(users)
        db.commit()

    # 2. Seed Vitals
    if not db.query(VitalRecordModel).first():
        vital = VitalRecordModel(
            user_id=1,
            heart_rate=72,
            bp_systolic=122,
            bp_diastolic=78,
            oxygen_saturation=98,
            glucose=104,
            steps=3420,
            sleep_hours=7.5,
            gait_stability=96,
            posture_status="Normal - Upright Active",
            smartband_battery=86,
            ble_signal_dbm=-62,
            status="normal",
            timestamp=datetime.utcnow(),
        )
        db.add(vital)
        db.commit()

    # 3. Seed Location
    if not db.query(LocationRecordModel).first():
        loc = LocationRecordModel(
            senior_id="EG-SEN-48291",
            senior_name="Eleanor Vance",
            latitude=12.971598,
            longitude=77.594562,
            accuracy_meters=3.2,
            address="24 Oak Ridge Lane, Bangalore, Karnataka",
            zone_name="Home Residence Safe Zone",
            is_inside_safe_zone=True,
            safe_zone_radius_meters=250,
            battery_level=86,
            is_charging=False,
            speed_kmh=0.4,
            last_movement="4 minutes ago (Living Room)",
            timestamp=datetime.utcnow(),
        )
        db.add(loc)
        db.commit()

    # 4. Seed Medications
    if not db.query(MedicationModel).first():
        meds = [
            MedicationModel(
                id="med-1",
                name="Lisinopril",
                dosage="10 mg (1 tablet)",
                instructions="Take in the morning with a full glass of water",
                time_slot="08:00 AM",
                taken=True,
                taken_at="8:05 AM",
                category="Blood Pressure",
                color="teal",
                remaining_pills=24,
            ),
            MedicationModel(
                id="med-2",
                name="Metformin",
                dosage="500 mg (1 tablet)",
                instructions="Take with lunch meal",
                time_slot="12:30 PM",
                taken=False,
                category="Diabetes",
                color="blue",
                remaining_pills=45,
            ),
            MedicationModel(
                id="med-3",
                name="Atorvastatin",
                dosage="20 mg (1 tablet)",
                instructions="Take in the evening before bedtime",
                time_slot="08:30 PM",
                taken=False,
                category="Cardiovascular",
                color="indigo",
                remaining_pills=18,
            ),
            MedicationModel(
                id="med-4",
                name="Vitamin D3 & Calcium",
                dosage="1000 IU (1 capsule)",
                instructions="Take with breakfast",
                time_slot="08:00 AM",
                taken=True,
                taken_at="8:06 AM",
                category="Vitamins",
                color="amber",
                remaining_pills=60,
            ),
        ]
        db.add_all(meds)
        db.commit()

    # 5. Seed Medication Sync Logs (persisted in DB table)
    if not db.query(MedicationSyncLogModel).first():
        logs = [
            MedicationSyncLogModel(
                id="log-seed-1",
                medication_id="med-1",
                medication_name="Lisinopril",
                dosage="10 mg",
                time_slot="08:00 AM",
                status="taken",
                timestamp="Today, 8:05 AM",
                time_taken="8:05 AM",
                actor="senior",
                senior_name="Eleanor Vance",
                notified_caregiver=True,
                notified_doctor=True,
                details="Eleanor confirmed Lisinopril 10mg. Push notification auto-dispatched to Sarah Vance and Dr. Marcus Chen.",
            )
        ]
        db.add_all(logs)
        db.commit()

    # 6. Seed Emergency Alerts
    if not db.query(EmergencyAlertModel).first():
        alerts = [
            EmergencyAlertModel(
                id="alert-1",
                type="MISSED_MEDICATION",
                severity="moderate",
                timestamp="Today at 8:45 AM",
                senior_name="Eleanor Vance (Age 78)",
                location="Home - Master Bedroom",
                status="resolved",
                responded_by="Self-confirmed at 8:05 AM",
                details="Morning Lisinopril window was approaching threshold. Confirmed by patient.",
            ),
            EmergencyAlertModel(
                id="alert-2",
                type="FALL_DETECTED",
                severity="critical",
                timestamp="3 days ago at 2:15 PM",
                senior_name="Eleanor Vance",
                location="Home - Living Room",
                status="resolved",
                responded_by="Caregiver Sarah arrived in 8 mins (False alarm - dropped phone)",
                details="Accelerometer impact threshold triggered. Verified safe.",
            ),
        ]
        db.add_all(alerts)
        db.commit()

    # 7. Seed Scam Calls
    if not db.query(ScamCallModel).first():
        scams = [
            ScamCallModel(
                id="scam-1",
                caller_number="+1 (800) 555-0193",
                caller_name='Flagged: "Medicare Claims Dept"',
                timestamp="Today, 10:24 AM",
                risk_score=98,
                threat_type="Fake Medicare Representative",
                status="Blocked",
                transcript_snippet='"We need your social security and new card ID to prevent immediate suspension of your senior benefits..."',
            ),
            ScamCallModel(
                id="scam-2",
                caller_number="+1 (312) 555-0847",
                caller_name="Unknown Chicago Toll",
                timestamp="Yesterday, 3:12 PM",
                risk_score=92,
                threat_type="Urgent Bank Wire Transfer",
                status="Blocked",
                transcript_snippet='"Your banking account has an unauthorized wire transfer of $4,900. Press 1 to connect to an agent..."',
            ),
        ]
        db.add_all(scams)
        db.commit()

    # 8. Seed Connections
    if not db.query(ConnectionModel).first():
        default_perms = {
            "medicationReminders": True,
            "medicationAdherence": True,
            "emergencyAlerts": True,
            "healthSummary": True,
            "detailedMedicalReports": True,
            "doctorInformation": True,
        }
        conn = ConnectionModel(
            id="conn-1",
            senior_id="EG-SEN-48291",
            senior_name="Eleanor Vance",
            senior_care_code="EG-SEN-48291",
            senior_aadhaar_masked="XXXX XXXX 1234",
            senior_verification_status="Verified",
            caregiver_id="EG-CG-90412",
            caregiver_name="Sarah Vance",
            caregiver_phone="+91 94432 10987",
            caregiver_aadhaar_masked="XXXX XXXX 5678",
            caregiver_verification_status="Verified",
            relationship="Daughter",
            connection_status="Accepted",
            request_date="August 10, 2026",
            accepted_date="August 10, 2026",
            permissions_json=json.dumps(default_perms),
        )
        db.add(conn)
        db.commit()

    # 9. Seed Doctor Patients
    if not db.query(DoctorPatientModel).first():
        patients = [
            DoctorPatientModel(
                id="pat-1",
                name="Eleanor Vance",
                age=78,
                gender="Female",
                condition="Stage 1 Hypertension, Type 2 Diabetes",
                adherence_rate=96,
                last_visit="2 weeks ago",
                next_appointment="Sep 4, 2026",
                bp="122/78",
                hr=72,
                bg="104 mg/dL",
                o2="98%",
                status="Stable",
                alerts=0,
            ),
            DoctorPatientModel(
                id="pat-2",
                name="Arthur Pendelton",
                age=83,
                gender="Male",
                condition="Arrhythmia, Mild Cognitive Impairment",
                adherence_rate=84,
                last_visit="1 month ago",
                next_appointment="Aug 28, 2026",
                bp="138/86",
                hr=88,
                bg="112 mg/dL",
                o2="96%",
                status="Requires Review",
                alerts=1,
            ),
            DoctorPatientModel(
                id="pat-3",
                name="Dorothy Miller",
                age=74,
                gender="Female",
                condition="Osteoarthritis, High Cholesterol",
                adherence_rate=98,
                last_visit="3 months ago",
                next_appointment="Oct 12, 2026",
                bp="118/74",
                hr=68,
                bg="95 mg/dL",
                o2="99%",
                status="Optimal",
                alerts=0,
            ),
        ]
        db.add_all(patients)
        db.commit()

    # 10. Seed Clinical Alerts
    if not db.query(ClinicalAlertModel).first():
        clinical_alerts = [
            ClinicalAlertModel(
                id="alert-doc-1",
                patient_id="pat-2",
                patient_name="Arthur Pendelton",
                patient_age=83,
                patient_condition="Arrhythmia, Mild Cognitive Impairment",
                avatar_initials="AP",
                type="BP_SPIKE",
                category="vitals",
                severity="critical",
                title="Hypertensive Spike & Sinus Arrhythmia",
                timestamp="Today, 07:15 AM",
                reading="154/92 mmHg • Pulse 94 BPM",
                baseline="128/80 mmHg",
                details="Systolic blood pressure jumped 26 mmHg above morning 30-day moving average. Smartband registered irregular R-R interval spike.",
                ai_insight="Correlated with missed evening dose of Diltiazem 120mg. Patient logged dizziness at 7:35 AM.",
                recommended_action="Order immediate telehealth check-in and consider increasing Lisinopril to 20mg if spike persists.",
                status="active",
                resolved_at=None,
            ),
            ClinicalAlertModel(
                id="alert-doc-2",
                patient_id="pat-1",
                patient_name="Eleanor Vance",
                patient_age=78,
                patient_condition="Stage 1 Hypertension, Type 2 Diabetes",
                avatar_initials="EV",
                type="MISSED_MED",
                category="meds",
                severity="moderate",
                title="Adherence Warning: Missed Metformin Dose",
                timestamp="Yesterday, 1:15 PM",
                reading="Fasting Glucose 118 mg/dL",
                baseline="100-110 mg/dL",
                details="Patient missed scheduled 12:30 PM Metformin dose during lunch outing. Caregiver Sarah Vance notified.",
                ai_insight="Adherence across 30 days is 96%. Single omission isolated, but morning glucose slightly elevated.",
                recommended_action="Reinforce lunch reminder alarm on tablet station.",
                status="active",
                resolved_at=None,
            ),
            ClinicalAlertModel(
                id="alert-doc-3",
                patient_id="pat-3",
                patient_name="Dorothy Miller",
                patient_age=74,
                patient_condition="Osteoarthritis, High Cholesterol",
                avatar_initials="DM",
                type="MOBILITY_DROP",
                category="mobility",
                severity="info",
                title="Mobility Deviation: Step Count Down 45%",
                timestamp="2 days ago",
                reading="1,120 steps / day",
                baseline="3,400 steps",
                details="No fall event detected. Patient logged knee stiffness in daily voice check-in with AI Companion.",
                ai_insight="Physical activity decrease correlated with local cold weather front. Joint supplement logged.",
                recommended_action="Review gentle indoor mobility routine with physical therapy assistant.",
                status="resolved",
                resolved_at="Reviewed yesterday by Dr. Chen",
            ),
        ]
        db.add_all(clinical_alerts)
        db.commit()

    # 11. Seed Family Messages
    if not db.query(FamilyMessageModel).first():
        msgs = [
            FamilyMessageModel(
                id="msg-1",
                sender_name="Sarah Vance",
                sender_role="Daughter / Primary Caregiver",
                avatar="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150",
                time="9:30 AM",
                text="Good morning Mom! I saw you took your morning vitamins and Lisinopril on time. I will swing by after work around 5:30 PM with fresh groceries! ❤️",
            ),
            FamilyMessageModel(
                id="msg-2",
                sender_name="Leo Vance",
                sender_role="Grandson (Age 10)",
                avatar="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150",
                time="Yesterday",
                text="Hi Grandma Eleanor! I scored two goals in soccer today! Can we play Scrabble on Friday?",
            ),
        ]
        db.add_all(msgs)
        db.commit()

    db.close()


if __name__ == "__main__":
    seed_database()
    print("All tables seeded in database successfully!")
