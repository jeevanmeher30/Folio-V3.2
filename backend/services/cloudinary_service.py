import io
from PIL import Image, ImageOps
from fastapi import HTTPException
from backend.core.config import CLOUDINARY_URL


def prepare_image(raw):
    if len(raw) > 5000000:
        raise HTTPException(413, "Max 5 MB")
    try:
        im = Image.open(io.BytesIO(raw), formats=["JPEG", "PNG", "WEBP"])
        if im.width * im.height > 18000000:
            raise ValueError()
        im = ImageOps.exif_transpose(im)
        im.thumbnail((1800, 1800))
        buf = io.BytesIO()
        im.save(buf, "WEBP")
    except Exception:
        raise HTTPException(400, "Use a JPG, PNG or WebP under 18 MP")

    return buf.getvalue()


def store_image(raw):
    image = prepare_image(raw)
    if not CLOUDINARY_URL:
        raise HTTPException(503, "Image storage disabled in test mode")
    import cloudinary.uploader

    try:
        return cloudinary.uploader.upload(image, resource_type="image")["secure_url"]
    except Exception:
        raise HTTPException(
            502, "Cloudinary upload failed. Check storage settings."
        ) from None
