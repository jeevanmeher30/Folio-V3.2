from fastapi import HTTPException
from backend.schemas.order import Checkout
import re, secrets
from backend.core.catalog import config
from backend.models import Site, Order
from .websites import read, mine
from sqlalchemy.exc import IntegrityError


def checkout(site_id: int, body: Checkout, uid, s):
    # Mock approval. Slug and paid order must commit together.
    for n in range(1, 101):
        site = mine(s, uid, site_id)
        if not site:
            raise HTTPException(400, "Save your business first")
        if site.slug:
            return read(site_id, uid, s)
        base = (
            re.sub("[^a-z0-9]+", "-", site.data["company"].lower()).strip("-")
            or "business"
        )
        site.slug = base if n == 1 else f"{base}-{n}"
        s.add(
            Order(
                ref=secrets.token_hex(12),
                site=site.id,
                tier=body.tier,
                amount=config()["prices"][body.tier],
                status="paid",
            )
        )
        try:
            s.commit()
            return read(site_id, uid, s)
        except IntegrityError:
            s.rollback()
    raise HTTPException(409, "Choose another business name")


def public(slug: str, s):
    row = (
        s.query(Site, Order)
        .join(Order)
        .filter(Site.slug == slug, Order.status == "paid")
        .first()
    )
    if not row:
        raise HTTPException(404, "Not published")
    site, order = row
    data = site.data.copy()
    if order.tier < 3:
        data.pop("faq", None)
    if order.tier < 2:
        data.pop("doctors", None)
        data["services"] = [
            {k: v for k, v in item.items() if k != "plan"}
            for item in data.get("services", [])
        ]
        for key in ("gallery", "projects", "reviews"):
            data.pop(key, None)
    if order.tier < 1:
        for key in ("founder", "bio", "photo", "clients", "completed", "location"):
            data.pop(key, None)
    return dict(data=data, tier=order.tier)
