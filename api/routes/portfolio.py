from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from datetime import datetime, timedelta
from api.core.database import get_db
from api.core.auth import get_current_user
from api.models import Domain, Registrar, AlertRule
from api.schemas import PortfolioStats

router = APIRouter(prefix="/portfolio", tags=["portfolio"])


@router.get("/stats", response_model=PortfolioStats)
async def get_portfolio_stats(
    user=Depends(get_current_user), db: AsyncSession = Depends(get_db)
):
    now = datetime.utcnow()
    expiry_threshold = now + timedelta(days=30)

    # Domain aggregates
    domains_result = await db.execute(
        select(Domain).where(Domain.user_id == user.id)
    )
    domains = domains_result.scalars().all()
    total = len(domains)
    expiring_30d = sum(
        1 for d in domains if d.expires_at and d.expires_at <= expiry_threshold
    )
    avg_health = round(sum(d.health_score for d in domains) / total, 1) if total else 0.0

    # Registrar count
    reg_count = await db.execute(
        select(func.count()).select_from(Registrar).where(Registrar.user_id == user.id)
    )
    total_registrars = reg_count.scalar() or 0

    # Alert rule count
    alert_count = await db.execute(
        select(func.count()).select_from(AlertRule).where(AlertRule.user_id == user.id)
    )
    total_alerts = alert_count.scalar() or 0

    return PortfolioStats(
        total_domains=total,
        expiring_30d=expiring_30d,
        avg_health_score=avg_health,
        total_registrars=total_registrars,
        total_alerts=total_alerts,
    )
