from apscheduler.schedulers.asyncio import AsyncIOScheduler
from apscheduler.triggers.cron import CronTrigger
from sqlalchemy import select
from datetime import datetime
from api.core.database import AsyncSessionLocal
from api.models import Domain, AlertRule, AlertEvent
from api.services.refresh_service import refresh_domain
from api.services.alert_service import send_alert_email
import uuid

scheduler = AsyncIOScheduler()


async def _daily_refresh() -> None:
    """Nightly job: refresh all domains and fire expiry alerts."""
    async with AsyncSessionLocal() as db:
        result = await db.execute(select(Domain))
        domains = result.scalars().all()
        for domain in domains:
            try:
                await refresh_domain(domain, db)
                # Evaluate alert rules for this domain
                rules_q = await db.execute(
                    select(AlertRule).where(
                        AlertRule.user_id == domain.user_id,
                        (AlertRule.domain_id == domain.id)
                        | (AlertRule.domain_id.is_(None)),
                    )
                )
                for rule in rules_q.scalars():
                    if rule.alert_type == "expiry" and domain.expires_at:
                        days_left = (domain.expires_at - datetime.utcnow()).days
                        if days_left <= rule.threshold_days:
                            msg = f"{domain.name} expires in {days_left} day(s)."
                            db.add(AlertEvent(
                                id=str(uuid.uuid4()),
                                alert_rule_id=rule.id,
                                message=msg,
                            ))
                            if rule.notify_email:
                                await send_alert_email(
                                    rule.notify_email,
                                    f"Domain Expiry Alert: {domain.name}",
                                    msg,
                                )
            except Exception as e:
                print(f"[SCHEDULER] Error on {domain.name}: {e}")
        await db.commit()


def start_scheduler() -> None:
    scheduler.add_job(
        _daily_refresh,
        CronTrigger(hour=2, minute=0),
        id="daily_refresh",
        replace_existing=True,
    )
    if not scheduler.running:
        scheduler.start()
