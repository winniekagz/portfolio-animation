#!/usr/bin/env python3
"""
Derive web-ready /mind assets from the existing 28 story images (Pillow only,
no new imagery is generated).

Sources : public/image/kagendo_labs_story_images/**
Output  : public/mind/*.webp  +  lib/mind/plates.generated.json (manifest)

Why crops: every scene/pose has its title + list baked into the right half and
is only ~500px wide. We keep the character side (sharp enough at <=1.3x CSS
size), and replace the baked text with live SVG/typography. Full-bleed fills
use a tiny blurred copy instead of stretching a 500px plate.

Run: python3 scripts/prep-mind-assets.py
"""
import json
from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public/image/kagendo_labs_story_images"
OUT = ROOT / "public/mind"
OUT.mkdir(parents=True, exist_ok=True)
manifest = {}


def save(im, pid, original, crop, scale, quality=84, note=""):
    path = OUT / f"{pid}.webp"
    im.save(path, "WEBP", quality=quality, method=6)
    manifest[pid] = {
        "src": f"/mind/{pid}.webp", "w": im.width, "h": im.height,
        "original": original, "crop": crop, "scale": scale, "kb": round(path.stat().st_size / 1024),
        "note": note,
    }
    print(f"{pid:18s} {im.width}x{im.height} {manifest[pid]['kb']} KB")


def plate(pid, rel, box, scale=2, quality=84, sharpen=True, note=""):
    im = Image.open(SRC / rel).convert("RGB")
    w, h = im.size
    x0, y0, x1, y1 = [int(round(v)) for v in (box[0] * w, box[1] * h, box[2] * w, box[3] * h)]
    c = im.crop((x0, y0, x1, y1))
    if scale != 1:
        c = c.resize((c.width * scale, c.height * scale), Image.LANCZOS)
        if sharpen:
            c = c.filter(ImageFilter.UnsharpMask(radius=1.3, percent=55, threshold=2))
    save(c, pid, rel, [x0, y0, x1, y1], scale, quality, note)
    return c


def tiny_bg(pid, rel, box=(0, 0, 1, 1)):
    """64px-wide blurred colour field, stretched + blurred again in CSS."""
    im = Image.open(SRC / rel).convert("RGB")
    w, h = im.size
    c = im.crop((int(box[0] * w), int(box[1] * h), int(box[2] * w), int(box[3] * h)))
    c.thumbnail((64, 64))
    c = c.filter(ImageFilter.GaussianBlur(2.2))
    save(c, pid, rel, list(box), 0, 70, "blurred colour field")


if __name__ == "__main__":
    # --- plates (character side, text removed) ---------------------------------
    plate("explore",   "character/explore.png",            (0, 0, 0.60, 1))
    plate("vision",    "scenes/the_vision.png",             (0, 0, 0.58, 1))
    plate("study",     "character/study.png",               (0, 0, 0.62, 1))
    plate("engineering", "scenes/engineering_in_mind.png",  (0, 0, 0.395, 1))
    plate("brain",     "scenes/engineering_in_mind.png",  (0.585, 0.30, 0.715, 0.97), note="glowing brain + hand only (baked list text excluded)")
    plate("decision",  "scenes/decision_making.png",        (0, 0, 0.42, 1), note="character only; the decision diagram is rebuilt live in SVG")
    plate("architecture", "scenes/architecture.png",        (0, 0.48, 1, 1))
    plate("process",   "scenes/the_process.png",            (0, 0, 0.52, 1))
    plate("lab",       "scenes/the_lab.png",                (0, 0, 0.55, 1))
    plate("idea",      "scenes/idea_to_impact.png",         (0, 0, 0.37, 1))
    plate("multi",     "scenes/multidisciplinary_thinking.png", (0, 0, 0.44, 1))
    plate("africa-map", "scenes/solving_for_africa.png",    (0.50, 0.22, 0.75, 0.98))
    plate("africa-hero", "character/create_for_africa.png", (0, 0, 0.52, 1))

    # --- the only truly hi-res assets: keep at native size ---------------------
    for pid, rel in (
        ("workspace", "originals/a_cinematic_ultra_detailed_sci_fi_creative_worksp.png"),
        ("desk", "originals/a_cinematic_highly_detailed_stylized_cgi_portrai.png"),
    ):
        plate(pid, rel, (0, 0, 1, 1), scale=1, quality=80, note="native 1672x941, safe for full-bleed")
    plate("portrait", "character/portrait.png", (0, 0, 1, 1), scale=2, quality=84)

    # --- atmosphere fields -----------------------------------------------------
    tiny_bg("bg-explore", "character/explore.png", (0, 0, 0.6, 1))
    tiny_bg("bg-study", "character/study.png", (0, 0, 0.62, 1))
    tiny_bg("bg-workspace", "originals/a_cinematic_ultra_detailed_sci_fi_creative_worksp.png")
    tiny_bg("bg-multi", "scenes/multidisciplinary_thinking.png", (0, 0, 0.5, 1))
    tiny_bg("bg-africa", "character/create_for_africa.png", (0, 0, 0.64, 1))
    tiny_bg("bg-collage", "originals/a_cinematic_collage_of_nine_richly_detailed_scene.png")

    # --- expression faces (guide badge) ---------------------------------------
    for mood in ("thinking", "wonder", "smile", "surprise", "focus", "laugh"):
        plate(f"face-{mood}", f"character/expression_{mood}.png", (0, 0, 1, 1), quality=84)

    (ROOT / "lib/mind").mkdir(parents=True, exist_ok=True)
    (ROOT / "lib/mind/plates.generated.json").write_text(json.dumps(manifest, indent=2))
    print("manifest ->", "lib/mind/plates.generated.json", "| total KB:", sum(m["kb"] for m in manifest.values()))
