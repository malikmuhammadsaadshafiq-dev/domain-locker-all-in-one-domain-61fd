from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List
from api.core.database import get_db
from api.core.auth import get_current_user
from api.models import Registrar
from api.schemas import RegistrarCreate, RegistrarOut
import uuid

router = APIRouter(prefix="/registrars", tags=["registrars"])


@router.get("", response_model=List[RegistrarOut])
async def list_registrars(
    user=Depends(get_current_user), db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(Registrar).where(Registrar.user_id == user.id))
    return result.scalars().all()


@router.post("", response_model=RegistrarOut, status_code=201)
async def create_registrar(
    data: RegistrarCreate,
    user=Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    reg = Registrar(id=str(uuid.uuid4()), user_id=user.id, **data.model_dump())
    db.add(reg)
    await db.commit()
    await db.refresh(reg)
    return reg


@router.delete("/{registrar_id}", status_code=204)
async def delete_registrar(
    registrar_id: str,
    user=Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Registrar).where(
            Registrar.id == registrar_id, Registrar.user_id == user.id
        )
    )
    reg = result.scalar_one_or_none()
    if not reg:
        raise HTTPException(status_code=404, detail="Registrar not found")
    await db.delete(reg)
    await db.commit()
