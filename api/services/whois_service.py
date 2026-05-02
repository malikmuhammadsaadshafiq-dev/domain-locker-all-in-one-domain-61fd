import asyncio
from typing import Any, Dict
import whois


def _sync_whois(domain_name: str) -> Dict[str, Any]:
    try:
        w = whois.whois(domain_name)
        reg_at = w.creation_date
        exp_at = w.expiration_date
        return {
            "registrar": w.registrar,
            "registered_at": reg_at[0] if isinstance(reg_at, list) else reg_at,
            "expires_at": exp_at[0] if isinstance(exp_at, list) else exp_at,
            "name_servers": list(w.name_servers or []),
            "status": w.status,
            "dnssec": str(w.dnssec) if w.dnssec else None,
        }
    except Exception as e:
        return {"error": str(e)}


async def fetch_whois(domain_name: str) -> Dict[str, Any]:
    """Fetch WHOIS data for a domain asynchronously."""
    return await asyncio.to_thread(_sync_whois, domain_name)
