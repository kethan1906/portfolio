"""Re-renders the block pictures into public/images. Needs `npm run dev` running and `pip install playwright pillow`."""
import base64, io, sys
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

OUT = Path(__file__).resolve().parent.parent / "public" / "images"
BUILDS = ["edupilot", "fraudlens", "ems", "tripzy", "press", "arcade"]
JOBS = {f"builds/{b}": f"renderBuild('{b}')" for b in BUILDS}
JOBS |= {
    "achievements/hackfiniti-stage-blocks": "renderStage()",
    "achievements/hackfiniti-stage-framed": "renderFramed('/images/achievements/hackfiniti-stage-blocks.webp')",
    "achievements/hackfiniti-framed": "renderFramed('/studio/source/hackfiniti-certificate.webp')",
    "achievements/oracle-framed": "renderFramed('/studio/source/oracle-ai-foundations.webp')",
    "achievements/tableau-framed": "renderFramed('/studio/source/tableau-training.webp')",
    "builds/crew": "renderCrew()",
    "builds/explorer": "renderAvatar()",
    "world-day": "renderWorld(1600, 900, false)",
    "world-night": "renderWorld(1600, 900, true)",
}

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox"])
    page = b.new_page(viewport={"width": 1600, "height": 900})
    page.on("console", lambda m: m.type == "error" and print(m.text))
    page.on("pageerror", lambda e: print("page error", e))
    page.goto("http://localhost:5173/studio/index.html")
    page.wait_for_function("window.ready")
    for name, call in JOBS.items():
        if len(sys.argv) > 1 and not any(a in name for a in sys.argv[1:]):
            continue
        url = page.evaluate(call)
        img = Image.open(io.BytesIO(base64.b64decode(url.split(",")[1])))
        img.save(OUT / f"{name}.webp", quality=84, method=5)
        print(name, img.size)
    b.close()
