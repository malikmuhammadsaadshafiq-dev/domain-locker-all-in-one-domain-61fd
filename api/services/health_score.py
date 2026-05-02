from datetime import datetime
from typing import Optional


def compute_health_score(
    expires_at: Optional[datetime],
    ssl_valid: bool,
    ssl_expires_at: Optional[datetime],
    dnssec_enabled: bool = False,
    registrar_lock: bool = False,
) -> float:
    """
    Compute a composite domain health score (0–100).
    Breakdown: expiry(40) + ssl(30) + dnssec(15) + registrar-lock(15)
    """
    score = 0.0
    now = datetime.utcnow()

    # Domain expiry — 40 pts
    if expires_at:
        days = (expires_at - now).days
        if days > 90:
            score += 40
        elif days > 30:
            score += 25
        elif days > 7:
            score += 10

    # SSL validity — 30 pts
    if ssl_valid:
        score += 20
        if ssl_expires_at:
            ssl_days = (ssl_expires_at - now).days
            if ssl_days > 30:
                score += 10
            elif ssl_days > 7:
                score += 5

    # DNSSEC — 15 pts
    if dnssec_enabled:
        score += 15

    # Registrar lock — 15 pts
    if registrar_lock:
        score += 15

    return round(min(score, 100.0), 1)
