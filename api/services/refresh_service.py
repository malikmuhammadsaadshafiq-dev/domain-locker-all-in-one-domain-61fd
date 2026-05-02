from datetime import datetime
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import delete
from api.models import Domain, DNSRecord, SSLCert
from api.services.whois_service import fetch_whois
from api.services.dns_service import fetch_dns
from api.services.ssl_service import fetch_ssl
from api.services.health_score import compute_health_score
import uuid


def _id() -> str:
    return str(uuid.uuid4())


async def refresh_domain(domain: Domain, db: AsyncSession) -> Domain:
    """Re-fetch WHOIS, DNS, SSL data and recompute health score for a domain."""
    whois_data = await fetch_whois(domain.name)
    dns_data = await fetch_dns(domain.name)
    ssl_data = await fetch_ssl(domain.name)

    # Update domain fields from WHOIS
    if not whois_data.get("error"):
        if whois_data.get("registered_at"):
            domain.registered_at = whois_data["registered_at"]
        if whois_data.get("expires_at"):
            domain.expires_at = whois_data["expires_at"]
        if whois_data.get("registrar") and not domain.registrar:
            domain.registrar = whois_data["registrar"]

    # Replace DNS records
    await db.execute(delete(DNSRecord).where(DNSRecord.domain_id == domain.id))
    for r in dns_data:
        db.add(DNSRecord(id=_id(), domain_id=domain.id, **r))

    # Replace SSL cert
    await db.execute(delete(SSLCert).where(SSLCert.domain_id == domain.id))
    ssl_valid = ssl_data.get("is_valid", False)
    if not ssl_data.get("error"):
        db.add(SSLCert(
            id=_id(),
            domain_id=domain.id,
            issuer=ssl_data.get("issuer"),
            valid_from=ssl_data.get("valid_from"),
            valid_to=ssl_data.get("valid_to"),
            is_valid=ssl_valid,
        ))

    # Recompute health score
    domain.health_score = compute_health_score(
        expires_at=domain.expires_at,
        ssl_valid=ssl_valid,
        ssl_expires_at=ssl_data.get("valid_to"),
    )
    domain.last_checked = datetime.utcnow()
    await db.commit()
    await db.refresh(domain)
    return domain
