from fastapi import FastAPI, Depends, HTTPException, status, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from datetime import timedelta
import uvicorn
from typing import List
import csv
import io

import models
import schemas
import database
import auth
from ml_engine import ml_engine
from risk_engine import calculate_risk_score, get_risk_level
from ai_copilot import generate_risk_narrative

app = FastAPI(title="SentinelGRC AI API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize database
models.Base.metadata.create_all(bind=database.engine)

@app.post("/token", response_model=schemas.Token)
def login_for_access_token(db: Session = Depends(database.get_db), form_data: dict = dict):
    # Mocking form_data since we might pass JSON in frontend instead of OAuth2 form
    pass

@app.post("/api/auth/login")
def login(request: dict, db: Session = Depends(database.get_db)):
    user = db.query(models.User).filter(models.User.email == request.get("email")).first()
    if not user:
        raise HTTPException(status_code=400, detail="Incorrect email or password")
    
    if user.is_locked:
        raise HTTPException(status_code=403, detail="Account is locked")

    if not auth.verify_password(request.get("password"), user.hashed_password):
        user.failed_logins += 1
        if user.failed_logins >= 5:
            user.is_locked = True
        db.commit()
        auth.log_audit(db, user.id, "Failed Login", "User Account", request.get("ip", "unknown"), "Failure")
        raise HTTPException(status_code=400, detail="Incorrect email or password")

    user.failed_logins = 0
    db.commit()
    
    auth.log_audit(db, user.id, "User Login", "System", request.get("ip", "unknown"), "Success")
    
    # If MFA enabled, we'd normally return a partial token and require MFA verification.
    # For this demo, we'll return the full token if mfa_code is passed or simulated.
    
    access_token_expires = timedelta(minutes=auth.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = auth.create_access_token(
        data={"sub": user.email, "role": user.role}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer", "user": {"id": user.id, "email": user.email, "role": user.role, "full_name": user.full_name}}


@app.get("/api/dashboard/summary")
def get_dashboard_summary(db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    # Calculate some stats
    total_exceptions = db.query(models.ExceptionRequest).filter(models.ExceptionRequest.status == "Active").count()
    high_risk_exceptions = db.query(models.ExceptionRequest).filter(models.ExceptionRequest.status == "Active", models.ExceptionRequest.risk_level.in_(["HIGH", "CRITICAL"])).count()
    
    import datetime
    now = datetime.datetime.utcnow()
    expired_exceptions = db.query(models.ExceptionRequest).filter(models.ExceptionRequest.status == "Active", models.ExceptionRequest.expiry_date < now).count()
    
    # Exception debt logic (simplified)
    debt_score = min(expired_exceptions * 5 + high_risk_exceptions * 2, 100)
    
    return {
        "total_exceptions": total_exceptions,
        "high_risk_exceptions": high_risk_exceptions,
        "expired_exceptions": expired_exceptions,
        "exception_debt_score": debt_score,
        "average_risk_score": 45.5 # Mock value
    }

@app.get("/api/exceptions", response_model=List[schemas.ExceptionRequest])
def get_exceptions(db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    return db.query(models.ExceptionRequest).all()

@app.get("/api/exceptions/{exc_id}", response_model=schemas.ExceptionRequest)
def get_exception(exc_id: int, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    exc = db.query(models.ExceptionRequest).filter(models.ExceptionRequest.id == exc_id).first()
    if not exc:
        raise HTTPException(status_code=404, detail="Not found")
    return exc

@app.post("/api/exceptions/{exc_id}/ai-explain")
def explain_exception_ai(exc_id: int, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    exc = db.query(models.ExceptionRequest).filter(models.ExceptionRequest.id == exc_id).first()
    if not exc:
        raise HTTPException(status_code=404, detail="Not found")
    
    import datetime
    duration = (datetime.datetime.utcnow() - exc.request_date).days
    
    # Call Gemini API logic
    narrative = generate_risk_narrative(
        policy_name=exc.policy.name,
        exception_type=exc.exception_type,
        justification=exc.justification,
        duration_days=duration,
        risk_level=exc.risk_level,
        system_impacted=exc.system_impacted
    )
    
    # Update exception with AI output
    exc.ai_risk_narrative = narrative.get("risk_narrative")
    exc.ai_business_impact = narrative.get("business_impact")
    exc.ai_compliance_impact = narrative.get("compliance_impact")
    exc.ai_recommended_action = narrative.get("recommended_action")
    db.commit()
    
    return narrative

@app.get("/api/analytics/financial-exposure")
def get_financial_exposure(db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    from sqlalchemy import func
    total_exposure = db.query(func.sum(models.ExceptionRequest.financial_exposure)).filter(models.ExceptionRequest.status == "Active").scalar() or 0
    total_penalty = db.query(func.sum(models.ExceptionRequest.compliance_penalty_exposure)).filter(models.ExceptionRequest.status == "Active").scalar() or 0
    return {
        "total_financial_exposure": total_exposure,
        "total_compliance_penalty": total_penalty,
        "operational_impact": "High",
        "value_at_risk": total_exposure + total_penalty
    }

@app.get("/api/analytics/root-cause")
def get_root_cause_distribution(db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    from sqlalchemy import func
    results = db.query(models.ExceptionRequest.root_cause, func.count(models.ExceptionRequest.id)).filter(models.ExceptionRequest.status == "Active").group_by(models.ExceptionRequest.root_cause).all()
    distribution = [{"name": r[0] or "Unknown", "value": r[1]} for r in results]
    return {"distribution": distribution}

@app.post("/api/analytics/simulate-decision")
def simulate_decision(request: dict, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    exc_id = request.get("exc_id")
    action = request.get("action") # Approve, Reject, Renew, Revoke
    
    exc = db.query(models.ExceptionRequest).filter(models.ExceptionRequest.id == exc_id).first()
    if not exc:
        raise HTTPException(status_code=404, detail="Not found")
        
    current_risk = exc.risk_score
    projected_risk = current_risk
    recommendation = "Proceed with caution."
    
    if action == "Approve":
        projected_risk = min(current_risk * 1.15, 100)
        recommendation = "Approval will increase attack surface by 15%."
    elif action == "Renew":
        projected_risk = min(current_risk * 1.30, 100)
        recommendation = "Renewal increases Exception Debt. Implement compensating controls."
    elif action in ["Reject", "Revoke"]:
        projected_risk = max(current_risk * 0.40, 10)
        recommendation = "Revocation significantly reduces enterprise risk exposure."
        
    return {
        "current_risk": current_risk,
        "projected_risk": projected_risk,
        "risk_delta": projected_risk - current_risk,
        "recommendation": recommendation
    }

@app.get("/api/analytics/remediation-roadmap")
def get_remediation_roadmap(db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    # Mocking remediation backlog based on real DB metrics
    return [
        {
            "priority": 1,
            "action": "Revoke Legacy System Access Waivers",
            "owner": "CISO",
            "due_date": "2026-06-30",
            "risk_reduction_potential": "22%",
            "business_impact": "Medium",
            "compliance_impact": "High (NIST AC-2)"
        },
        {
            "priority": 2,
            "action": "Enforce MFA on 14 Privileged Users",
            "owner": "IAM Team",
            "due_date": "2026-07-15",
            "risk_reduction_potential": "15%",
            "business_impact": "Low",
            "compliance_impact": "High (GDPR Art 32)"
        },
        {
            "priority": 3,
            "action": "Review Expired Firewall Exceptions in Retail Banking",
            "owner": "Network Security",
            "due_date": "2026-06-25",
            "risk_reduction_potential": "11%",
            "business_impact": "Medium",
            "compliance_impact": "Medium (CIS 1.1)"
        }
    ]

@app.post("/api/analytics/control-simulator")
def simulate_control(request: dict, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    control = request.get("control")
    current_governance_score = 42
    
    projected = current_governance_score
    if control == "Quarterly Reviews":
        projected = 68
    elif control == "Mandatory MFA":
        projected = 89
    elif control == "Automated Revocation":
        projected = 94
        
    return {
        "current_score": current_governance_score,
        "projected_score": projected,
        "delta": projected - current_governance_score
    }

@app.post("/api/analytics/intelligence-lab")
async def analyze_custom_dataset(file: UploadFile = File(...)):
    contents = await file.read()
    decoded = contents.decode('utf-8')
    csv_reader = csv.DictReader(io.StringIO(decoded))
    
    total_records = 0
    critical_exceptions = 0
    expired_active = 0
    missing_justifications = 0
    financial_exposure = 0
    
    results = []
    
    import random
    for row in csv_reader:
        total_records += 1
        
        # Safe get from dict
        risk_level = row.get("risk_level", "LOW").upper()
        status = row.get("status", "Active")
        justification = row.get("justification", "")
        system = row.get("system_impacted", "Unknown")
        department = row.get("department", "IT")
        
        if risk_level == "CRITICAL":
            critical_exceptions += 1
            financial_exposure += 150000
        elif risk_level == "HIGH":
            financial_exposure += 50000
            
        if status == "Expired":
            expired_active += 1
            
        if len(justification) < 10:
            missing_justifications += 1
            
        # Append mock AI calculations for each row
        results.append({
            "id": row.get("exception_id", total_records),
            "system_impacted": system,
            "department": department,
            "risk_level": risk_level,
            "status": status,
            "ml_anomaly_prob": round(random.uniform(0.7, 0.99), 2) if risk_level in ["HIGH", "CRITICAL"] else round(random.uniform(0.01, 0.3), 2),
            "justification_quality": "Poor" if len(justification) < 20 else "Strong"
        })
            
    # Calculate synthetic metrics based on the data
    governance_score = max(0, 100 - (critical_exceptions * 2) - (expired_active * 3))
    audit_readiness = max(0, 100 - (missing_justifications * 2) - (expired_active * 2))
    
    exception_debt = "Low"
    if critical_exceptions > total_records * 0.1 or expired_active > 5:
        exception_debt = "High"
    elif critical_exceptions > 0 or expired_active > 0:
        exception_debt = "Medium"
        
    return {
        "summary": {
            "dataset_records": total_records,
            "critical_exceptions": critical_exceptions,
            "expired_active_exceptions": expired_active,
            "exception_debt": exception_debt,
            "governance_score": governance_score,
            "estimated_financial_exposure": financial_exposure,
            "top_recommendation": "Review privileged access exceptions immediately." if critical_exceptions > 0 else "Maintain current review cadence."
        },
        "audit_readiness": {
            "current_score": audit_readiness,
            "issues_found": [
                f"{expired_active} Expired Exceptions",
                f"{missing_justifications} Missing Justifications",
                f"{critical_exceptions} Critical Access Exceptions"
            ]
        },
        "processed_rows": results[:100] # Send back first 100
    }

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
