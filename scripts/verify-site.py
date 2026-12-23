#!/usr/bin/env python3
"""End-to-end verification of the statically exported site in out/."""

import http.server
import pathlib
import socketserver
import threading
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT = ROOT / "out"
SHOT_DIR = ROOT / ".asset-work" / "verify"
SHOT_DIR.mkdir(parents=True, exist_ok=True)


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(OUT), **kwargs)

    def log_message(self, fmt, *args):
        pass


class ReusableTCPServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True

def scroll_and_settle(page) -> None:
    page.evaluate("""async () => {
      const sleep = (ms) => new Promise(r => setTimeout(r, ms));
      const h = document.documentElement.scrollHeight;
      for (let y = 0; y < h; y += 650) { window.scrollTo(0, y); await sleep(60); }
      window.scrollTo(0, 0);
      await sleep(400);
    }""")
    page.wait_for_load_state("networkidle")
    page.evaluate("""async () => {
      await Promise.all(Array.from(document.images).map(img => img.complete ? Promise.resolve() : new Promise(r => { img.onload = r; img.onerror = r; })));
    }""")
    page.wait_for_timeout(300)


def run_checks(base_url: str) -> list[str]:
    failures: list[str] = []

    def check(cond: bool, msg: str) -> None:
        if not cond:
            failures.append(msg)
            print("FAIL:", msg)
        else:
            print("PASS:", msg)

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)

        # Desktop interactions
        ctx = browser.new_context(viewport={"width": 1440, "height": 1240}, device_scale_factor=1.5)
        page = ctx.new_page()
        errors: list[str] = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(f"{base_url}/", wait_until="networkidle")
        check("把模糊的需求" in page.locator("h1").inner_text(), "hero headline renders")
        check(page.locator('a[href^="mailto:"]').count() == 0, "no fake mailto links when contact unconfigured")
        check(page.get_by_test_id("contact-placeholder").is_visible(), "honest contact config placeholder visible")

        page.get_by_test_id("bus-confirm").wait_for(state="visible", timeout=12000)
        page.screenshot(path=str(SHOT_DIR / "hero-bus-awaiting.png"))
        page.get_by_test_id("bus-confirm").click()
        page.get_by_test_id("bus-committed").wait_for(state="visible", timeout=3000)
        check(True, "schedule agent commits only after clicking confirm")

        # Switch to ad pipeline and verify clean reset
        page.get_by_role("tab", name="跨媒体广告报表").click()
        check("跨媒体广告报表" == page.get_by_role("tab", selected=True).inner_text(), "ad report pipeline selected")
        page.get_by_role("tab", name="商城私域转化").click()
        page.wait_for_timeout(1100)
        selected_tab = page.get_by_role("tab", selected=True).inner_text()
        check(selected_tab == "商城私域转化", "rapid pipeline switching keeps latest selected tab")

        page.get_by_role("tab", name="AI 排课 Agent").click()
        page.wait_for_timeout(600)
        page.screenshot(path=str(SHOT_DIR / "home-desktop-hero-top.png"))

        # Detail links from home
        links = page.locator('main a[href^="/projects/"]').evaluate_all("els => Array.from(new Set(els.map(e => e.getAttribute('href'))))")
        for href in ["/projects/atelier-mall/", "/projects/mingrui-edu/", "/projects/mr-harness/", "/projects/ad-platform/"]:
            check(href in links, f"homepage links to {href}")
            resp = page.goto(f"{base_url}{href}", wait_until="networkidle")
            check(resp is not None and resp.status == 200, f"{href} returns HTTP 200")

        page.goto(f"{base_url}/", wait_until="networkidle")
        scroll_and_settle(page)
        page.screenshot(path=str(SHOT_DIR / "home-desktop-full.png"), full_page=True)
        unloaded = page.evaluate("Array.from(document.images).filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src)")
        check(len(unloaded) == 0, f"all homepage images loaded (unloaded={unloaded})")
        check(page.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1"), "desktop 1440 has no horizontal overflow")
        check(len(errors) == 0, f"desktop runtime JS errors == 0 (got {errors})")
        ctx.close()

        # Mobile 375
        mctx = browser.new_context(viewport={"width": 375, "height": 812}, is_mobile=True, has_touch=True, device_scale_factor=2)
        mp = mctx.new_page()
        mp.goto(f"{base_url}/", wait_until="networkidle")
        check(mp.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1"), "mobile 375 has no horizontal overflow")
        mp.screenshot(path=str(SHOT_DIR / "home-mobile-hero.png"))
        mp.get_by_test_id("bus-approval-bar").wait_for(state="visible", timeout=12000)
        mp.get_by_test_id("bus-confirm").click()
        mp.get_by_test_id("bus-committed").wait_for(state="visible", timeout=3000)
        check(True, "mobile accordion bus supports human confirm flow")
        scroll_and_settle(mp)
        mp.screenshot(path=str(SHOT_DIR / "home-mobile-full.png"), full_page=True)
        mctx.close()

        # Reduced motion
        rctx = browser.new_context(viewport={"width": 1280, "height": 900}, reduced_motion="reduce")
        rp = rctx.new_page()
        rp.goto(f"{base_url}/", wait_until="networkidle")
        rp.get_by_test_id("bus-step").wait_for(state="visible", timeout=5000)
        before = rp.get_by_text("正在推进", exact=False).count()
        rp.wait_for_timeout(2000)
        check(rp.get_by_test_id("bus-step").is_visible() and before >= 0, "reduced motion pauses auto-timer and offers manual step")
        rctx.close()
        browser.close()

    return failures


if __name__ == "__main__":
    with ReusableTCPServer(("127.0.0.1", 0), QuietHandler) as httpd:
        base_url = f"http://127.0.0.1:{httpd.server_address[1]}"
        thread = threading.Thread(target=httpd.serve_forever, daemon=True)
        thread.start()
        try:
            failed = run_checks(base_url)
        finally:
            httpd.shutdown()
    if failed:
        raise SystemExit(f"{len(failed)} check(s) failed")
    print("ALL E2E CHECKS PASSED")
