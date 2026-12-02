"""Drives the prototype with FAKE data, saves screenshots and a screen recording."""
import os, shutil, glob
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS, VID = f"{ROOT}/screenshots", f"{ROOT}/video"
os.makedirs(SHOTS, exist_ok=True); os.makedirs(VID, exist_ok=True)
n = [0]
def shot(pg, name):
    n[0] += 1; pg.wait_for_timeout(700); pg.screenshot(path=f"{SHOTS}/{n[0]:02d}_{name}.png")
def ans(pg, v, name):
    pg.fill("#inp", v); pg.wait_for_timeout(500); pg.click("text=/Next|आगे/"); pg.wait_for_timeout(400)
with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 1100, "height": 760}, record_video_dir=f"{VID}/raw", record_video_size={"width": 1100, "height": 760})
    pg = ctx.new_page(); pg.goto(f"file://{ROOT}/index.html"); pg.wait_for_timeout(1200)
    shot(pg, "home_english")
    pg.click("text=Income Certificate"); shot(pg, "question_name")
    ans(pg, "Asha Rao", "name"); ans(pg, "Ravi Rao", "father")
    pg.fill("#inp", "1990-01-15"); pg.wait_for_timeout(500); pg.click("text=Next"); pg.wait_for_timeout(400)
    ans(pg, "2 3 4 5 6 7 8 9 0 1 2 3", "aadhaar")
    pg.fill("#inp", "5551234"); pg.click("text=Next"); shot(pg, "error_caught_mobile")
    ans(pg, "98765 43210", "mobile"); ans(pg, "12 MG Road, Vijayapura", "addr"); ans(pg, "586101", "pin")
    ans(pg, "1,20,000", "income"); shot(pg, "documents_checklist")
    pg.check("input[type=checkbox] >> nth=0"); pg.wait_for_timeout(500)
    pg.click("text=Next"); shot(pg, "review_missing_documents")
    pg.click("text=Send to office"); shot(pg, "office_view_pending")
    pg.click("text=Start a new application"); pg.click("text=हिन्दी"); shot(pg, "home_hindi")
    pg.click("text=निवास प्रमाण पत्र"); shot(pg, "question_hindi")
    ctx.close(); b.close()
vids = glob.glob(f"{VID}/raw/*.webm"); shutil.move(vids[0], f"{VID}/demo.webm"); shutil.rmtree(f"{VID}/raw")
print(sorted(os.listdir(SHOTS)))
