import asyncio
import ssl
import socket
from datetime import datetime
from typing import Any, Dict


def _sync_ssl(domain_name: str) -> Dict[str, Any]:
    try:
        ctx = ssl.create_default_context()
        with socket.create_connection((domain_name, 443), timeout=10) as sock:
            with ctx.wrap_socket(sock, server_hostname=domain_name) as ssock:
                cert = ssock.getpeercert()

        issuer_dict = dict(x[0] for x in cert.get("issuer", []))
        valid_from = datetime.strptime(cert["notBefore"], "%b %d %H:%M:%S %Y %Z")
        valid_to = datetime.strptime(cert["notAfter"], "%b %d %H:%M:%S %Y %Z")
        return {
            "issuer": issuer_dict.get("organizationName") or issuer_dict.get("commonName"),
            "valid_from": valid_from,
            "valid_to": valid_to,
            "is_valid": datetime.utcnow() < valid_to,
        }
    except Exception as e:
        return {"error": str(e), "is_valid": False}


async def fetch_ssl(domain_name: str) -> Dict[str, Any]:
    """Retrieve SSL certificate info for a domain asynchronously."""
    return await asyncio.to_thread(_sync_ssl, domain_name)
