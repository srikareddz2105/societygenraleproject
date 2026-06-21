from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None
    role: Optional[str] = None

class UserBase(BaseModel):
    email: EmailStr
    full_name: str
    role: str

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    department_id: Optional[int]
    mfa_enabled: bool
    is_locked: bool

    class Config:
        orm_mode = True

class PolicyBase(BaseModel):
    name: str
    category: str
    criticality: int
    description: str

class Policy(PolicyBase):
    id: int

    class Config:
        orm_mode = True

class ExceptionRequestBase(BaseModel):
    policy_id: int
    requester_id: int
    department_id: int
    risk_owner_id: int
    exception_type: str
    justification: str
    risk_level: str
    system_impacted: str
    expiry_date: Optional[datetime] = None
    business_criticality: int
    compensating_controls: str

class ExceptionRequestCreate(ExceptionRequestBase):
    pass

class ExceptionRequest(ExceptionRequestBase):
    id: int
    approver_id: Optional[int]
    request_date: datetime
    approval_date: Optional[datetime]
    status: str
    renewal_count: int
    review_date: Optional[datetime]
    audit_flag: bool
    risk_score: Optional[float]
    ml_anomaly_prob: Optional[float]
    ml_risk_category: Optional[str]
    ai_risk_narrative: Optional[str]
    ai_business_impact: Optional[str]
    ai_compliance_impact: Optional[str]
    ai_recommended_action: Optional[str]
    
    root_cause: Optional[str]
    financial_exposure: Optional[float]
    compliance_penalty_exposure: Optional[float]

    class Config:
        orm_mode = True

class AuditLogBase(BaseModel):
    action: str
    affected_object: str
    ip_address: str
    result: str

class AuditLog(AuditLogBase):
    id: int
    timestamp: datetime
    user_id: Optional[int]

    class Config:
        orm_mode = True

class RiskSummary(BaseModel):
    total_exceptions: int
    high_risk_exceptions: int
    expired_exceptions: int
    exception_debt_score: int
    average_risk_score: float
