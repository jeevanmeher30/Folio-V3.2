from fastapi import HTTPException
from backend.schemas.enquiry import RequestDetails
from datetime import datetime, timezone
from .websites import mine
from backend.models import Enquiry, Site, Order


def enquire(slug: str, body: RequestDetails, s):
    site = (
        s.query(Site)
        .join(Order)
        .filter(Site.slug == slug, Order.status == "paid")
        .first()
    )
    if not site:
        raise HTTPException(404, "Not published")
    s.add(
        Enquiry(
            site=site.id,
            details={
                **body.model_dump(),
                "created": datetime.now(timezone.utc).isoformat(),
            },
        )
    )
    s.commit()
    return {"received": True}


def requests(site_id: int, uid, s):
    mine(s, uid, site_id)
    rows = (
        s.query(Enquiry)
        .join(Site)
        .filter(Site.id == site_id, Site.owner == uid)
        .order_by(Enquiry.id.desc())
    )
    return [dict(id=r.id, status=r.status, **r.details) for r in rows]


def handle(site_id: int, key: int, uid, s):
    row = (
        s.query(Enquiry)
        .join(Site)
        .filter(Site.id == site_id, Site.owner == uid, Enquiry.id == key)
        .first()
    )
    if not row:
        raise HTTPException(404, "Unknown request")
    row.status = "Handled" if row.status == "New" else "New"
    s.commit()
    return {"status": row.status}
