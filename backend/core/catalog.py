themes = {
    "Hospital": {"color": "#096968", "font": "Arial", "icon": "HeartPulse"},
    "Restaurant": {"color": "#a83c20", "font": "Georgia", "icon": "Utensils"},
    "IT & Software": {"color": "#4532af", "font": "monospace", "icon": "CodeXml"},
    "Real Estate": {"color": "#28452e", "font": "Georgia", "icon": "House"},
}
plans = ["Basic", "Standard", "Professional", "Premium"]


def config():
    return dict(themes=themes, plans=plans, prices=[999, 1999, 2999, 3999])
