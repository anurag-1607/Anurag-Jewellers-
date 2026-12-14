from flask import Flask, render_template

app = Flask(__name__)

# Update these with your actual contact details
CONTACT = {
    "brand": "Soni Jewellers",
    "phone_display": "+91 98000 00000",
    "phone_href": "+919800000000",
    "email": "studio@sonijewellers.com",
    "instagram_handle": "@sonijewellers",
    "instagram_url": "https://instagram.com/",
    "linkedin_label": "Soni Jewellers Studio",
    "linkedin_url": "https://linkedin.com/",
    "location": "Handcrafted in India · Direct from the Makers",
}

# Silver hand-art catalog (add "image": "filename.jpg" inside static/images/ when ready)
PIECES = [
    {
        "id": "sovereign-cuff",
        "title": "The Sovereign Cuff",
        "category": "cuffs",
        "category_label": "Sculptural Cuffs",
        "is_featured": True,
        "tagline": "Hand-forged solid 925 sterling silver with architectural ridgework and satin-brushed interior.",
        "description": (
            "Shaped directly at the anvil without casting molds, The Sovereign Cuff balances bold "
            "architectural volume with quiet wearability. Each light-catching ridge is hand-planished "
            "so the silver responds naturally to shadow and movement."
        ),
        "purity": "925 Sterling Silver",
        "finish": "Mirror-edged / Brushed satin core",
        "dimensions": "62 mm inner diameter · 28 mm band height",
        "edition": "Signature Hand-Art Piece",
        "maker_note": "Forged from a single bar of silver over 18 hours of handwork. Available as shown or tailored to custom wrist geometry.",
        "image": "Img1.jpeg",
    },
    {
        "id": "lunar-crest-ring",
        "title": "Lunar Crest Signet",
        "category": "rings",
        "category_label": "Rings & Forms",
        "is_featured": False,
        "tagline": "Deeply oxidized hollow-form silver ring crowned with a hand-burnished crescent plane.",
        "description": (
            "A study in high contrast. The recessed chambers are darkened through controlled liver-of-sulfur "
            "oxidation, while the upper plane is hand-burnished to a bright liquid-silver sheen."
        ),
        "purity": "925 Sterling Silver",
        "finish": "Oxidized recess / High-polish plane",
        "dimensions": "19 mm face width · Custom sizing",
        "edition": "Studio Edition",
        "maker_note": "Each crescent bevel is filed by hand, giving every piece an unrepeatable light line.",
        "image": None,
    },
    {
        "id": "meridian-collar",
        "title": "Meridian Torque Collar",
        "category": "neckpieces",
        "category_label": "Neckpieces",
        "is_featured": False,
        "tagline": "Fluid tapered silver neckpiece forged for weightless balance along the collarbone.",
        "description": (
            "Drawn and hammered from heavy-gauge sterling silver, the Meridian Collar narrows gracefully "
            "toward its terminals. The subtle hammer texture softens reflections into a quiet moonlight glow."
        ),
        "purity": "925 Sterling Silver",
        "finish": "Fine hand-hammered matte",
        "dimensions": "138 mm span · Tapered 9 mm to 3 mm",
        "edition": "Limited Hand-Forged Series",
        "maker_note": "Balanced on the workbench so the weight rests evenly without pressure points.",
        "image": None,
    },
    {
        "id": "vesper-ear-sculptures",
        "title": "Vesper Drop Sculptures",
        "category": "studies",
        "category_label": "Statement Studies",
        "is_featured": False,
        "tagline": "Articulated silver ribbons suspended from minimalist hand-soldered posts.",
        "description": (
            "Two asymmetrical silver folds that catch ambient light with the slightest turn. Engineered "
            "to remain featherlight despite their sculptural silhouette."
        ),
        "purity": "925 Sterling Silver",
        "finish": "Soft brushed / Bright edge relief",
        "dimensions": "54 mm drop · 14 mm max width",
        "edition": "One-of-a-Kind Study",
        "maker_note": "Individually hand-formed and tension-balanced as a mirror-free sculptural pair.",
        "image": None,
    },
    {
        "id": "monolith-band",
        "title": "Monolith Textured Band",
        "category": "rings",
        "category_label": "Rings & Forms",
        "is_featured": False,
        "tagline": "Raw chisel-carved silver ring inspired by weathered stone and architectural relief.",
        "description": (
            "Carved directly into solid metal using traditional gravers and cold chisels. The exterior "
            "carries tactile depth while the inner court profile is polished smooth for daily comfort."
        ),
        "purity": "925 Sterling Silver",
        "finish": "Chiseled raw texture / Comfort-fit interior",
        "dimensions": "10 mm band width · Custom sizing",
        "edition": "Maker Series",
        "maker_note": "Can be commissioned in narrower or wider proportions with personalized interior engraving.",
        "image": None,
    },
    {
        "id": "eclipse-pendant",
        "title": "Eclipse Architectural Pendant",
        "category": "neckpieces",
        "category_label": "Neckpieces",
        "is_featured": False,
        "tagline": "Layered concave silver discs creating a shadow-ring halo on a hand-linked chain.",
        "description": (
            "Two hand-dapped silver discs are offset by concealed risers, allowing ambient light to pool "
            "in the dark space between them. Paired with an artisan-soldered sterling box chain."
        ),
        "purity": "925 Sterling Silver",
        "finish": "Darkened backdrop / Satin foreground disc",
        "dimensions": "38 mm pendant · 55 cm hand-linked chain",
        "edition": "Signature Hand-Art Piece",
        "maker_note": "Every link and clasp is fabricated in-house without commercial findings.",
        "image": None,
    },
]

CATEGORIES = [
    {"slug": "all", "label": "All Works"},
    {"slug": "cuffs", "label": "Sculptural Cuffs"},
    {"slug": "rings", "label": "Rings & Forms"},
    {"slug": "neckpieces", "label": "Neckpieces"},
    {"slug": "studies", "label": "Statement Studies"},
]


@app.context_processor
def inject_globals():
    return {
        "contact": CONTACT,
        "all_pieces": PIECES,
    }


@app.route("/")
def home():
    featured = next((p for p in PIECES if p["is_featured"]), PIECES[0])
    return render_template("index.html", featured=featured, active_page="home")


@app.route("/gallery")
def gallery():
    return render_template(
        "gallery.html",
        pieces=PIECES,
        categories=CATEGORIES,
        active_page="gallery",
    )


if __name__ == "__main__":
    app.run(debug=True, port=5000)