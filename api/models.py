from datetime import datetime
from sqlalchemy import (
    Column, String, Integer, Boolean, Float,
    DateTime, ForeignKey, Text,
)
from sqlalchemy.orm import relationship
from api.core.database import Base
import uuid


def _id() -> str:
    return str(uuid.uuid4())


class User(Base):
    __tablename__ = "users"
    id = Column(String, primary_key=True, default=_id)
    email = Column(String, unique=True, nullable=False, index=True)
    hashed_password = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    domains = relationship("Domain", back_populates="user", cascade="all, delete-orphan")
    registrars = relationship("Registrar", back_populates="user", cascade="all, delete-orphan")
    alert_rules = relationship("AlertRule", back_populates="user", cascade="all, delete-orphan")


class Domain(Base):
    __tablename__ = "domains"
    id = Column(String, primary_key=True, default=_id)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    name = Column(String, nullable=False, index=True)
    registrar = Column(String)
    registered_at = Column(DateTime)
    expires_at = Column(DateTime)
    auto_renew = Column(Boolean, default=False)
    health_score = Column(Float, default=0.0)
    last_checked = Column(DateTime)
    user = relationship("User", back_populates="domains")
    dns_records = relationship("DNSRecord", back_populates="domain", cascade="all, delete-orphan")
    ssl_certs = relationship("SSLCert", back_populates="domain", cascade="all, delete-orphan")


class DNSRecord(Base):
    __tablename__ = "dns_records"
    id = Column(String, primary_key=True, default=_id)
    domain_id = Column(String, ForeignKey("domains.id"), nullable=False)
    record_type = Column(String, nullable=False)
    name = Column(String)
    value = Column(Text)
    ttl = Column(Integer)
    domain = relationship("Domain", back_populates="dns_records")


class SSLCert(Base):
    __tablename__ = "ssl_certs"
    id = Column(String, primary_key=True, default=_id)
    domain_id = Column(String, ForeignKey("domains.id"), nullable=False)
    issuer = Column(String)
    valid_from = Column(DateTime)
    valid_to = Column(DateTime)
    is_valid = Column(Boolean, default=False)
    domain = relationship("Domain", back_populates="ssl_certs")


class Registrar(Base):
    __tablename__ = "registrars"
    id = Column(String, primary_key=True, default=_id)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    name = Column(String, nullable=False)
    url = Column(String)
    account_email = Column(String)
    user = relationship("User", back_populates="registrars")


class AlertRule(Base):
    __tablename__ = "alert_rules"
    id = Column(String, primary_key=True, default=_id)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    domain_id = Column(String, ForeignKey("domains.id"), nullable=True)
    alert_type = Column(String, nullable=False)
    threshold_days = Column(Integer, default=30)
    notify_email = Column(String)
    user = relationship("User", back_populates="alert_rules")
    events = relationship("AlertEvent", back_populates="rule", cascade="all, delete-orphan")


class AlertEvent(Base):
    __tablename__ = "alert_events"
    id = Column(String, primary_key=True, default=_id)
    alert_rule_id = Column(String, ForeignKey("alert_rules.id"), nullable=False)
    triggered_at = Column(DateTime, default=datetime.utcnow)
    message = Column(Text)
    rule = relationship("AlertRule", back_populates="events")
