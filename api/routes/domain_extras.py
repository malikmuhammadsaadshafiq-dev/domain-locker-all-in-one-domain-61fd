from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List
import uuid, csv, io
from api.core.database import get_db
from api.core.auth import get_current_user
from api.models import Domain, DNSRecord, SSLCert
from api.schemas import DomainOut, DNSRecordOut, SSLCertOut
from api.services.refresh_service import refresh_domain
from api.services.whois_service import fetch_whois

router = APIRouter(prefix="/domains", tags=["domain-data"])


async def _require_domain(domain_id: str, user_id: str, db: AsyncSession) -> Domain:
    result = await db.execute(
        select(Domain).where(Domain.id == domain_id, Domain.user_id == user_id)
    )
    domain = result.scalar_one_or_none()
    if not domain:
        raise HTTPException(status_code=404, detail="Domain not found")
    return domain


@router.post("/bulk-import", response_model=List[DomainOut], status_code=201)
async def bulk_import(
    file: UploadFile = File(...),
    user=Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Import domains from a CSV file with a 'name' (or 'domain') column."""
    content = await file.read()
    reader = csv.DictReader(io.StringIO(content.decode()))
    added: List[Domain] = []
    for row in reader:
        name = (row.get("name") or row.get("domain") or "").strip()
        if not name:
            continue
        d = Domain(id=str(uuid.uuid4()), user_id=user.id, name=name,
                   registrar=row.get("registrar"))
        db.add(d)
        added.append(d)
    await db.commit()
    for d in added:
        await db.refresh(d)
    return added


@router.post("/{domain_id}/refresh", response_model=DomainOut)
async def trigger_refresh(
    domain_id: str, user=Depends(get_current_user), db: AsyncSession = Depends(get_db)
):
    domain = await _require_domain(domain_id, user.id, db)
    return await refresh_domain(domain, db)


@router.get("/{domain_id}/dns", response_model=List[DNSRecordOut])
async def get_dns_records(
    domain_id: str, user=Depends(get_current_user), db: AsyncSession = Depends(get_db)
):
    await _require_domain(domain_id, user.id, db)
    result = await db.execute(select(DNSRecord).where(DNSRecord.domain_id == domain_id))
    return result.scalars().all()


@router.get("/{domain_id}/ssl", response_model=List[SSLCertOut])
async def get_ssl_certs(
    domain_id: str, user=Depends(get_current_user), db: AsyncSession = Depends(get_db)
):
    await _require_domain(domain_id, user.id, db)
    result = await db.execute(select(SSLCert).where(SSLCert.domain_id == domain_id))
    return result.scalars().all()


@router.get("/{domain_id}/whois")
async def get_whois(
    domain_id: str, user=Depends(get_current_user), db: AsyncSession = Depends(get_db)
):
    domain = await _require_domain(domain_id, user.id, db)
    return await fetch_whois(domain.name)
