import os
import random
from datetime import datetime, timedelta
from faker import Faker
import pandas as pd

import models
import database
from auth import get_password_hash
from risk_engine import calculate_risk_score, get_risk_level
from ml_engine import ml_engine

fake = Faker()

def generate_data():
    db = database.SessionLocal()
    
    # Drop and recreate all tables
    models.Base.metadata.drop_all(bind=database.engine)
    models.Base.metadata.create_all(bind=database.engine)
    
    print("Generating Departments...")
    departments = [
        {"name": "IT Infrastructure", "business_unit": "Technology"},
        {"name": "Cybersecurity", "business_unit": "Technology"},
        {"name": "Retail Banking", "business_unit": "Consumer"},
        {"name": "Investment Banking", "business_unit": "Corporate"},
        {"name": "Human Resources", "business_unit": "Operations"},
        {"name": "Compliance", "business_unit": "Risk"},
    ]
    db_deps = []
    for d in departments:
        dept = models.Department(**d)
        db.add(dept)
        db_deps.append(dept)
    db.commit()
    
    print("Generating Policies...")
    policies = [
        {"name": "POL-001 Firewall Rules", "category": "Network Security", "criticality": 5},
        {"name": "POL-002 Production DB Access", "category": "Access Control", "criticality": 5},
        {"name": "POL-003 Third-Party VPN", "category": "Vendor Management", "criticality": 4},
        {"name": "POL-004 Local Admin Rights", "category": "Endpoint Security", "criticality": 3},
        {"name": "POL-005 Data Exfiltration", "category": "Data Protection", "criticality": 5},
        {"name": "POL-006 USB Storage", "category": "Endpoint Security", "criticality": 2},
    ]
    db_pols = []
    for p in policies:
        pol = models.Policy(**p, description=fake.paragraph())
        db.add(pol)
        db_pols.append(pol)
    db.commit()
    
    print("Generating Users...")
    roles = ["Employee", "Manager", "Risk Officer", "Compliance Officer", "Auditor", "Administrator"]
    db_users = []
    
    # Admin User
    admin = models.User(
        email="admin@sentinelgrc.com",
        hashed_password=get_password_hash("Admin@1234"),
        full_name="System Admin",
        role="Administrator",
        department_id=1,
        mfa_enabled=True
    )
    db.add(admin)
    db_users.append(admin)

    # Regular Users
    for i in range(50):
        user = models.User(
            email=f"user{i}@sentinelgrc.com",
            hashed_password=get_password_hash("Password@123"),
            full_name=fake.name(),
            role=random.choice(roles),
            department_id=random.choice(db_deps).id,
            mfa_enabled=random.choice([True, False])
        )
        db.add(user)
        db_users.append(user)
    db.commit()
    
    print("Generating Exceptions...")
    exceptions_list = []
    ml_training_data = []
    
    for i in range(600):
        req_date = fake.date_time_between(start_date='-2y', end_date='now')
        is_active = random.choice([True, False, True, True]) # Bias towards active
        status = "Active" if is_active else random.choice(["Expired", "Revoked", "Rejected"])
        
        # Introduce anomalies
        anomaly_type = random.choice(["NONE", "NONE", "NONE", "NONE", "EXPIRED_ACTIVE", "LONG_RUNNING", "STALLED_REVIEW"])
        
        duration_days = random.randint(10, 200)
        renewal_count = random.randint(0, 3)
        
        if anomaly_type == "EXPIRED_ACTIVE":
            exp_date = req_date + timedelta(days=30)
            status = "Active" # Bug/Risk: expired but status active
            duration_days = (datetime.now() - req_date).days
        elif anomaly_type == "LONG_RUNNING":
            req_date = datetime.now() - timedelta(days=800)
            exp_date = datetime.now() + timedelta(days=30)
            duration_days = 800
            renewal_count = random.randint(5, 10)
        else:
            if status == "Active":
                exp_date = datetime.now() + timedelta(days=random.randint(10, 100))
                duration_days = (datetime.now() - req_date).days
            else:
                exp_date = req_date + timedelta(days=random.randint(10, 100))
                duration_days = (exp_date - req_date).days

        pol = random.choice(db_pols)
        biz_criticality = random.randint(1, 5)
        
        # Calculate scores
        risk_score = calculate_risk_score(
            policy_criticality=pol.criticality,
            duration_days=duration_days,
            renewal_count=renewal_count,
            user_exception_count=random.randint(1, 5),
            business_impact=biz_criticality,
            compliance_impact=pol.criticality
        )
        risk_level = get_risk_level(risk_score)
        
        ml_training_data.append({
            "duration_days": duration_days,
            "renewal_count": renewal_count,
            "criticality": pol.criticality,
            "risk_score": risk_score
        })
        
        exc = models.ExceptionRequest(
            policy_id=pol.id,
            requester_id=random.choice(db_users).id,
            department_id=random.choice(db_deps).id,
            risk_owner_id=random.choice(db_users).id,
            approver_id=random.choice(db_users).id if status != "Requested" else None,
            exception_type="Access Waiver" if "Access" in pol.category else "Security Exception",
            justification=fake.paragraph(),
            risk_level=risk_level,
            system_impacted=random.choice(["Prod-DB-01", "AWS-VPC-A", "HR-Payroll", "VPN-Gateway", "Corp-Laptop"]),
            request_date=req_date,
            approval_date=req_date + timedelta(days=random.randint(1, 5)) if status != "Requested" else None,
            expiry_date=exp_date,
            status=status,
            renewal_count=renewal_count,
            review_date=req_date + timedelta(days=90),
            business_criticality=biz_criticality,
            compensating_controls=fake.sentence(),
            audit_flag=random.choice([True, False, False]),
            risk_score=risk_score,
            root_cause=random.choice(["Legacy Systems", "Vendor Dependencies", "Emergency Changes", "Technical Debt", "Process Failures", "Security Tool Limitations"]),
            financial_exposure=round(random.uniform(50000, 2500000) * (risk_score / 100), 2) if risk_score > 30 else 0.0,
            compliance_penalty_exposure=round(random.uniform(10000, 500000) * (risk_score / 100), 2) if risk_score > 30 else 0.0
        )
        db.add(exc)
        exceptions_list.append(exc)
        
    db.commit()
    
    print("Training ML Models...")
    df = pd.DataFrame(ml_training_data)
    ml_engine.train(df)
    
    print("Updating exceptions with ML scores & AI Mock Narratives (Skipping actual API to save time/cost during generation)...")
    for exc in exceptions_list:
        preds = ml_engine.predict(
            duration_days=(datetime.now() - exc.request_date).days if exc.status == "Active" else 0,
            renewal_count=exc.renewal_count,
            criticality=exc.policy.criticality,
            risk_score=exc.risk_score
        )
        exc.ml_anomaly_prob = preds["anomaly_probability"]
        exc.ml_risk_category = preds["risk_category"]
        
        # We pre-fill simulated AI data so the dashboard is fast
        exc.ai_risk_narrative = f"Simulated: Active for {exc.risk_score} risk score."
        exc.ai_business_impact = "High business impact on operations."
        exc.ai_compliance_impact = "Affects NIST and GDPR compliance posture."
        exc.ai_recommended_action = "Review immediately."
        
    db.commit()
    print("Database generation complete.")

if __name__ == "__main__":
    generate_data()
