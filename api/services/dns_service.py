from typing import Any, Dict, List
import dns.asyncresolver
import dns.exception

RECORD_TYPES = ["A", "AAAA", "MX", "NS", "TXT", "CNAME"]


async def fetch_dns(domain_name: str) -> List[Dict[str, Any]]:
    """Fetch DNS records (A/AAAA/MX/NS/TXT/CNAME) for a domain."""
    records: List[Dict[str, Any]] = []
    for rtype in RECORD_TYPES:
        try:
            answers = await dns.asyncresolver.resolve(domain_name, rtype)
            ttl = answers.rrset.ttl if answers.rrset else None
            for rdata in answers:
                records.append(
                    {
                        "record_type": rtype,
                        "name": domain_name,
                        "value": rdata.to_text(),
                        "ttl": ttl,
                    }
                )
        except (dns.exception.DNSException, Exception):
            pass  # record type simply doesn't exist — skip
    return records
