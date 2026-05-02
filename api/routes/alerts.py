from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List
from api.core.database import get_db
from api.core.auth import get_current_user
from api.models import AlertRule, AlertEvent
from api.schemas import AlertRuleCreate, AlertRuleOut, AlertEventOut
import uuid

router = APIRouter(prefix="/alerts", tags=["alerts"])


@router.get("", response_model=List[AlertRuleOut])
async def list_alert_rules(
    user=Depends(get_current_user), db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(AlertRule).where(AlertRule.user_id == user.id))
    return result.scalars().all()


@router.post("", response_model=AlertRuleOut, status_code=201)
async def create_alert_rule(
    data: AlertRuleCreate,
    user=Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    rule = AlertRule(id=str(uuid.uuid4()), user_id=user.id, **data.model_dump())
    db.add(rule)
    await db.commit()
    await db.refresh(rule)
    return rule


@router.delete("/{rule_id}", status_code=204)
async def delete_alert_rule(
    rule_id: str, user=Depends(get_current_user), db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(AlertRule).where(AlertRule.id == rule_id, AlertRule.user_id == user.id)
    )
    rule = result.scalar_one_or_none()
    if not rule:
        raise HTTPException(status_code=404, detail="Alert rule not found")
    await db.delete(rule)
    await db.commit()


@router.get("/events", response_model=List[AlertEventOut])
async def list_alert_events(
    user=Depends(get_current_user), db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(AlertEvent)
        .join(AlertRule, AlertEvent.alert_rule_id == AlertRule.id)
        .where(AlertRule.user_id == user.id)
        .order_by(AlertEvent.triggered_at.desc())
    )
    return result.scalars().all()
