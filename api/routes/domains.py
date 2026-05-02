from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List
from api.core.database import get_db
from api.core.auth import get_current_user
from api.models import Domain
from api.schemas import DomainCreate, DomainUpdate, DomainOut
import uuid

router = APIRouter(prefix="/domains", tags=["domains"])


@router.get("", response_model=List[DomainOut])
async def list_domains(
    user=Depends(get_current_user), db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(Domain).where(Domain.user_id == user.id))
    return result.scalars().all()


@router.post("", response_model=DomainOut, status_code=201)
async def create_domain(
    data: DomainCreate,
    user=Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    domain = Domain(id=str(uuid.uuid4()), user_id=user.id, **data.model_dump())
    db.add(domain)
    await db.commit()
    await db.refresh(domain)
    return domain


@router.get("/{domain_id}", response_model=DomainOut)
async def get_domain(
    domain_id: str, user=Depends(get_current_user), db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(Domain).where(Domain.id == domain_id, Domain.user_id == user.id)
    )
    domain = result.scalar_one_or_none()
    if not domain:
        raise HTTPException(status_code=404, detail="Domain not found")
    return domain


@router.patch("/{domain_id}", response_model=DomainOut)
async def update_domain(
    domain_id: str,
    data: DomainUpdate,
    user=Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Domain).where(Domain.id == domain_id, Domain.user_id == user.id)
    )
    domain = result.scalar_one_or_none()
    if not domain:
        raise HTTPException(status_code=404, detail="Domain not found")
    for k, v in data.model_dump(exclude_none=True).items():
        setattr(domain, k, v)
    await db.commit()
    await db.refresh(domain)
    return domain


@router.delete("/{domain_id}", status_code=204)
async def delete_domain(
    domain_id: str, user=Depends(get_current_user), db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(Domain).where(Domain.id == domain_id, Domain.user_id == user.id)
    )
    domain = result.scalar_one_or_none()
    if not domain:
        raise HTTPException(status_code=404, detail="Domain not found")
    await db.delete(domain)
    await db.commit()
