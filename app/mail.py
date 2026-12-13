"""Outgoing email (password reset links) through Resend's HTTP API. Standard library only.

With no RESEND_API_KEY / MAIL_FROM set (local development, tests) nothing is sent: the email is logged instead.
"""
from __future__ import annotations

import json
import logging
import urllib.error
import urllib.request

log = logging.getLogger("scent-atlas.mail")

RESEND_URL = "https://api.resend.com/emails"
TIMEOUT = 10  # seconds

# Tests swap this for a list collector; production leaves it None.
outbox: list | None = None


def enabled(settings) -> bool:
    """True when emails can go out (or are collected by a test)."""
    if outbox is not None:
        return True
    return bool(getattr(settings, "resend_api_key", None) and getattr(settings, "mail_from", None))


def send(settings, to: str, subject: str, text: str, html: str | None = None) -> bool:
    """Send one email. Returns True when Resend accepted it. Never raises: a failure is logged."""
    msg = {"to": to, "subject": subject, "text": text, "html": html}
    if outbox is not None:
        outbox.append(msg)
        return True
    if not enabled(settings):
        log.info("email not sent (RESEND_API_KEY / MAIL_FROM not set): subject=%r", subject)
        return False
    body = {"from": settings.mail_from, "to": [to], "subject": subject, "text": text}
    if html:
        body["html"] = html
    req = urllib.request.Request(
        RESEND_URL, data=json.dumps(body).encode("utf-8"), method="POST",
        headers={"Authorization": f"Bearer {settings.resend_api_key}", "Content-Type": "application/json",
                 "User-Agent": "scent-atlas"})
    try:
        with urllib.request.urlopen(req, timeout=TIMEOUT) as r:
            ok = 200 <= r.status < 300
    except urllib.error.HTTPError as e:
        log.warning("email failed: HTTP %s", e.code)
        return False
    except (urllib.error.URLError, TimeoutError, OSError) as e:
        log.warning("email failed: %s", e.__class__.__name__)
        return False
    if not ok:
        log.warning("email failed")
    return ok
