from fastapi import HTTPException
from backend.schemas.website import Profile
from backend.models import Site, Order


def mine(s, uid, site_id):
    site = s.query(Site).filter_by(id=site_id, owner=uid).first()
    if not site:
        raise HTTPException(404, "Website not found")
    return site


def websites(uid, s):
    rows = (
        s.query(Site, Order.tier)
        .outerjoin(Order)
        .filter(Site.owner == uid)
        .order_by(Site.id.desc())
    )
    return [
        dict(
            id=x.id,
            company=x.data["company"],
            industry=x.data["industry"],
            slug=x.slug,
            tier=t,
        )
        for x, t in rows
    ]


def read(site_id: int, uid, s):
    site = mine(s, uid, site_id)
    order = s.query(Order).filter_by(site=site.id).first()
    return dict(id=site.id, data=site.data, slug=site.slug, tier=order and order.tier)


def create(body: Profile, uid, s):
    site = Site(owner=uid, data=body.model_dump(mode="json"))
    s.add(site)
    s.commit()
    return read(site.id, uid, s)


def save(site_id: int, body: Profile, uid, s):
    site = mine(s, uid, site_id)
    site.data = body.model_dump(mode="json")
    s.commit()
    return read(site_id, uid, s)


def delete_draft(site_id: int, uid, s):
    mine(s, uid, site_id)
    if not s.query(Site).filter_by(id=site_id, owner=uid, slug=None).delete():
        raise HTTPException(409, "Only drafts can be deleted")
    s.commit()
    return {"deleted": True}
