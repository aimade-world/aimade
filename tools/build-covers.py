"""Photograph tools/covers.html into play/<slug>/cover.jpg and og.jpg (1200 x 630).

Needs Microsoft Edge or Chrome and Pillow. Run from anywhere:
    python tools/build-covers.py [slug ...]
"""
import pathlib
import subprocess
import sys
import tempfile

from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
SLUGS = [
    "tram", "fishball", "drip", "neon", "colour", "doors",
    "slipper", "dimsum", "change", "oddone", "squid", "jianzi", "waffle", "dragon", "typhoon", "queue", "headcount", "ferry",
    "milktea", "minibus", "wish", "lion", "fireworks", "mahjong",
    "order", "claw", "buns", "cross", "plane", "tray", "boat", "light", "lift", "kite", "puddle", "mop",
    "cans", "junction", "pinwheel", "alley", "scaffold", "boba", "rps", "mirror", "hopscotch", "goldfish",
    "site",
]
BROWSERS = [
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
]

browser = next(p for p in BROWSERS if pathlib.Path(p).exists())
page = (ROOT / "tools" / "covers.html").as_uri()
# Temporary files stay on the project's own drive.
with tempfile.TemporaryDirectory(dir=ROOT.parent, ignore_cleanup_errors=True) as tmp:
    for slug in sys.argv[1:] or SLUGS:
        shot = pathlib.Path(tmp) / f"{slug}.png"
        subprocess.run(
            [browser, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", "--force-device-scale-factor=1",
             f"--user-data-dir={tmp}/profile", "--window-size=1200,760", "--virtual-time-budget=9000",
             f"--screenshot={shot}", f"{page}?g={slug}"],
            check=True, capture_output=True, timeout=90,
        )
        out = ROOT / "og.jpg" if slug == "site" else ROOT / "play" / slug / "cover.jpg"
        Image.open(shot).convert("RGB").crop((0, 0, 1200, 630)).save(out, quality=86, optimize=True, progressive=True)
        print(slug, out.stat().st_size // 1024, "KB")
