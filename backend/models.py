from sqlalchemy import Boolean, Column, ForeignKey, Integer, String, DateTime, Float, Text
from sqlalchemy.orm import relationship
from database import Base
import datetime

class Department(Base):
    __tablename__ = "departments"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True)
    business_unit = Column(String)

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    full_name = Column(String)
    role = Column(String) # Employee, Manager, Risk Officer, Compliance Officer, Auditor, Administrator
    department_id = Column(Integer, ForeignKey("departments.id"))
    
    # Security fields
    mfa_enabled = Column(Boolean, default=False)
    mfa_secret = Column(String, nullable=True)
    failed_logins = Column(Integer, default=0)
    is_locked = Column(Boolean, default=False)
    locked_until = Column(DateTime, nullable=True)

    department = relationship("Department")

class Policy(Base):
    __tablename__ = "policies"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    category = Column(String) # Access Control, Network Security, Data Protection, etc.
    criticality = Column(Integer) # 1-5
    description = Column(Text)

class ExceptionRequest(Base):
    __tablename__ = "exceptions"
    id = Column(Integer, primary_key=True, index=True)
    
    policy_id = Column(Integer, ForeignKey("policies.id"))
    requester_id = Column(Integer, ForeignKey("users.id"))
    department_id = Column(Integer, ForeignKey("departments.id"))
    risk_owner_id = Column(Integer, ForeignKey("users.id"))
    approver_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    
    exception_type = Column(String)
    justification = Column(Text) # Encrypted at rest simulation
    risk_level = Column(String) # LOW, MEDIUM, HIGH, CRITICAL
    system_impacted = Column(String)
    
    request_date = Column(DateTime, default=datetime.datetime.utcnow)
    approval_date = Column(DateTime, nullable=True)
    expiry_date = Column(DateTime, nullable=True)
    status = Column(String) # Requested, Active, Rejected, Revoked, Expired
    
    renewal_count = Column(Integer, default=0)
    review_date = Column(DateTime, nullable=True)
    business_criticality = Column(Integer) # 1-5
    compensating_controls = Column(Text)
    audit_flag = Column(Boolean, default=False)
    
    # Advanced engine outputs
    risk_score = Column(Float, nullable=True)
    ml_anomaly_prob = Column(Float, nullable=True)
    ml_risk_category = Column(String, nullable=True)
    
    # AI Governance Copilot outputs
    ai_risk_narrative = Column(Text, nullable=True)
    ai_business_impact = Column(Text, nullable=True)
    ai_compliance_impact = Column(Text, nullable=True)
    ai_recommended_action = Column(Text, nullable=True)
    
    # Advanced Intelligence Fields (Phase 8)
    root_cause = Column(String, nullable=True) # Legacy Systems, Vendor, etc.
    financial_exposure = Column(Float, default=0.0) # Value in USD
    compliance_penalty_exposure = Column(Float, default=0.0)

    policy = relationship("Policy")
    requester = relationship("User", foreign_keys=[requester_id])
    department = relationship("Department")
    risk_owner = relationship("User", foreign_keys=[risk_owner_id])
    approver = relationship("User", foreign_keys=[approver_id])

class AuditLog(Base):
    __tablename__ = "audit_logs"
    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    action = Column(String)
    affected_object = Column(String)
    ip_address = Column(String)
    result = Column(String) # Success, Failure
    
    user = relationship("User")
