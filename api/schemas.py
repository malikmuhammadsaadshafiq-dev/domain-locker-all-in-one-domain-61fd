from datetime import datetime
from typing import Optional
from pydantic import BaseModel, EmailStr

# ── Auth ──────────────────────────────────────────────────────────────────────

class SignupIn(BaseModel):
    email: EmailStr
    password: str

class LoginIn(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"

class UserOut(BaseModel):
    id: str
    email: str
    created_at: datetime
    model_config = {"from_attributes": True}

# ── Domains ───────────────────────────────────────────────────────────────────

class DomainCreate(BaseModel):
    name: str
    registrar: Optional[str] = None
    registered_at: Optional[datetime] = None
    expires_at: Optional[datetime] = None
    auto_renew: bool = False

class DomainUpdate(BaseModel):
    registrar: Optional[str] = None
    expires_at: Optional[datetime] = None
    auto_renew: Optional[bool] = None

class DomainOut(BaseModel):
    id: str
    user_id: str
    name: str
    registrar: Optional[str]
    registered_at: Optional[datetime]
    expires_at: Optional[datetime]
    auto_renew: bool
    health_score: float
    last_checked: Optional[datetime]
    model_config = {"from_attributes": True}

class DNSRecordOut(BaseModel):
    id: str
    domain_id: str
    record_type: str
    name: Optional[str]
    value: Optional[str]
    ttl: Optional[int]
    model_config = {"from_attributes": True}

class SSLCertOut(BaseModel):
    id: str
    domain_id: str
    issuer: Optional[str]
    valid_from: Optional[datetime]
    valid_to: Optional[datetime]
    is_valid: bool
    model_config = {"from_attributes": True}

# ── Registrars ────────────────────────────────────────────────────────────────

class RegistrarCreate(BaseModel):
    name: str
    url: Optional[str] = None
    account_email: Optional[str] = None

class RegistrarOut(BaseModel):
    id: str
    user_id: str
    name: str
    url: Optional[str]
    account_email: Optional[str]
    model_config = {"from_attributes": True}

# ── Alerts ────────────────────────────────────────────────────────────────────

class AlertRuleCreate(BaseModel):
    domain_id: Optional[str] = None
    alert_type: str
    threshold_days: int = 30
    notify_email: Optional[str] = None

class AlertRuleOut(BaseModel):
    id: str
    user_id: str
    domain_id: Optional[str]
    alert_type: str
    threshold_days: int
    notify_email: Optional[str]
    model_config = {"from_attributes": True}

class AlertEventOut(BaseModel):
    id: str
    alert_rule_id: str
    triggered_at: datetime
    message: Optional[str]
    model_config = {"from_attributes": True}

# ── Portfolio ─────────────────────────────────────────────────────────────────

class PortfolioStats(BaseModel):
    total_domains: int
    expiring_30d: int
    avg_health_score: float
    total_registrars: int
    total_alerts: int
