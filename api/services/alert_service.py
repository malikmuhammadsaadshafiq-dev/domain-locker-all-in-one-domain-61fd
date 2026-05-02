import aiosmtplib
from email.mime.text import MIMEText
import os

SMTP_HOST = os.getenv("SMTP_HOST", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))
SMTP_USER = os.getenv("SMTP_USER", "")
SMTP_PASS = os.getenv("SMTP_PASSWORD", "")


async def send_alert_email(to_email: str, subject: str, body: str) -> bool:
    """Send an alert email via SMTP. Returns True on success."""
    if not SMTP_USER or not SMTP_PASS:
        print(f"[ALERT] SMTP not configured — skipping email to {to_email}: {subject}")
        return False
    try:
        msg = MIMEText(body, "plain")
        msg["Subject"] = subject
        msg["From"] = SMTP_USER
        msg["To"] = to_email
        await aiosmtplib.send(
            msg,
            hostname=SMTP_HOST,
            port=SMTP_PORT,
            username=SMTP_USER,
            password=SMTP_PASS,
            start_tls=True,
        )
        return True
    except Exception as e:
        print(f"[ALERT] Email send failed: {e}")
        return False
