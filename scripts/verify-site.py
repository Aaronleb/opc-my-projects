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

SLUGS = ["brand-mall", "academic-admin", "academic-ai", "ad-platform"]


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(OUT), **kwargs)

    def translate_path(self, path):
        prefix = "/opc-my-projects"
        if path.startswith(prefix + "/"):
            path = path[len(prefix):]
        elif path == prefix:
            path = "/"
        return super().translate_path(path)

    def log_message(self, fmt, *args):
        pass


class ReusableTCPServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True


def scroll_and_settle(page) -> None:
    page.evaluate("""async () => {
      const sleep = (ms) => new Promise(r => setTimeout(r, ms));
      const h = document.documentElement.scrollHeight;
      for (let y = 0; y < h; y += 650) { window.scrollTo(0, y); await sleep(50); }
      window.scrollTo(0, 0);
      await sleep(300);
    }""")
    page.wait_for_load_state("networkidle")
    page.wait_for_timeout(900)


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

        # Desktop home interactions
        ctx = browser.new_context(viewport={"width": 1440, "height": 1240}, device_scale_factor=1.5)
        page = ctx.new_page()
        errors: list[str] = []
        page.set_default_timeout(10000)
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(f"{base_url}/", wait_until="networkidle")
        check(
            "李朝阳" in page.locator("h1").inner_text() and "把模糊的需求" not in page.content(),
            "work-first identity heading renders and old hero tagline is removed",
        )
        gallery_slugs = page.locator(".work-card").evaluate_all(
            "els => els.map(el => new URL(el.href).pathname.split('/').filter(Boolean).pop())"
        )
        check(
            gallery_slugs == ["academic-admin", "academic-ai", "ad-platform", "brand-mall"],
            f"home showcase puts brand mall last ({gallery_slugs})",
        )
        gallery_frames = page.locator(".work-card-media").evaluate_all(
            "els => els.map(el => { const r = el.getBoundingClientRect(); return { w: r.width, h: r.height }; })"
        )
        same_frame_size = (
            len(gallery_frames) == 4
            and max(f["w"] for f in gallery_frames) - min(f["w"] for f in gallery_frames) < 1
            and max(f["h"] for f in gallery_frames) - min(f["h"] for f in gallery_frames) < 1
        )
        check(same_frame_size, f"home showcase uses four equal media frames ({gallery_frames})")
        contact_text = page.locator("#contact").inner_text()
        check(
            page.locator('#contact a[href="mailto:baoer.lee@foxmail.com"]').count() == 1,
            "configured email contact link is present",
        )
        check(
            page.locator('#contact a[href="tel:18514254573"]').count() == 1,
            "configured phone contact link is present",
        )
        check(
            "baoer.lee@foxmail.com" in contact_text and "185 1425 4573" in contact_text,
            "configured email and phone are visible",
        )
        email_link_text = page.locator('#contact a[href="mailto:baoer.lee@foxmail.com"]').inner_text()
        phone_link_text = page.locator('#contact a[href="tel:18514254573"]').inner_text()
        check(
            "发邮件" not in email_link_text and "拨打电话" not in phone_link_text,
            "contact rows render without extra action buttons",
        )
        check(
            page.locator('#contact a[href="https://github.com/Aaronleb"]').count() == 0,
            "contact card does not link to the GitHub profile",
        )
        check(
            page.get_by_test_id("contact-placeholder").count() == 0,
            "contact placeholder hidden once channels are configured",
        )

        page.get_by_test_id("bus-confirm").wait_for(state="visible", timeout=12000)
        page.screenshot(path=str(SHOT_DIR / "hero-bus-awaiting.png"))
        page.get_by_test_id("bus-confirm").click()
        page.get_by_test_id("bus-committed").wait_for(state="visible", timeout=3000)
        check(True, "schedule agent commits only after clicking confirm")

        # Motion & expressiveness checks
        page.wait_for_timeout(1200)
        check(page.locator('a[href="#contact"][data-magnetic]').first.count() == 1, "hero primary CTA is magnetic-enabled")
        page.evaluate("window.scrollTo(0, 1800)")
        page.wait_for_timeout(350)
        progress_transform = page.get_by_test_id("scroll-progress").evaluate("el => getComputedStyle(el).transform")
        check(progress_transform not in ("none", "matrix(1, 0, 0, 1, 0, 0)") and "matrix(" in progress_transform, f"scroll progress bar advances ({progress_transform})")
        page.evaluate("window.scrollTo(0, 0)")
        page.wait_for_timeout(300)

        showcase = page.get_by_test_id("phone-showcase")
        showcase.scroll_into_view_if_needed()
        showcase.get_by_role("button", name="好友礼赠", exact=True).click()
        page.wait_for_timeout(500)
        cap_text = page.get_by_test_id("phone-caption").inner_text()
        check("送礼人支付留祝福" in cap_text, "interactive phone showcase switches caption on tab click")
        detail_card = showcase.get_by_role("button", name="查看风土详情界面")
        detail_card.click()
        page.wait_for_timeout(500)
        check("pos-center" in (detail_card.get_attribute("class") or ""), "clicking side phone brings it to center position")
        page.evaluate("window.scrollTo(0, 0)")
        page.wait_for_timeout(200)

        page.get_by_role("tab", name="跨媒体广告报表").click()
        check(page.get_by_role("tab", selected=True).inner_text() == "跨媒体广告报表", "ad report pipeline selected")
        page.get_by_role("tab", name="商城私域转化").click()
        page.wait_for_timeout(1100)
        check(page.get_by_role("tab", selected=True).inner_text() == "商城私域转化", "rapid pipeline switching keeps latest selected tab")

        page.goto(f"{base_url}/", wait_until="networkidle")
        page.locator('img[src*="ad-board-showcase"]').first.scroll_into_view_if_needed()
        page.wait_for_load_state("networkidle")
        page.wait_for_timeout(800)
        page.screenshot(path=str(SHOT_DIR / "home-ad-section.png"))
        scroll_and_settle(page)
        page.screenshot(path=str(SHOT_DIR / "home-desktop-full.png"), full_page=True)
        unloaded = page.evaluate("Array.from(document.images).filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src)")
        check(len(unloaded) == 0, f"all homepage images loaded (unloaded={unloaded})")
        check(page.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1"), "desktop 1440 has no horizontal overflow")
        check(len(errors) == 0, f"desktop runtime JS errors == 0 (got {errors})")
        ctx.close()

        # Four widths horizontal overflow check on home and detail page
        for width in [375, 768, 1280, 1440]:
            wctx = browser.new_context(viewport={"width": width, "height": 900})
            wp = wctx.new_page()
            for path in ["/", "/projects/academic-admin/"]:
                wp.set_default_timeout(10000)
                wp.goto(f"{base_url}{path}", wait_until="networkidle")
                no_overflow = wp.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1")
                check(no_overflow, f"width {width}px {path} has no page-level horizontal overflow")
            wctx.close()

        # Mobile home accordion flow
        mctx = browser.new_context(viewport={"width": 375, "height": 812}, is_mobile=True, has_touch=True, device_scale_factor=2)
        mp = mctx.new_page()
        mp.set_default_timeout(10000)
        mp.goto(f"{base_url}/", wait_until="networkidle")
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
        rp.wait_for_timeout(1500)
        check(rp.get_by_test_id("bus-step").is_visible(), "reduced motion pauses auto-timer and offers manual step")
        media_transform = rp.locator(".work-card-media img").first.evaluate("el => getComputedStyle(el).transform")
        check(media_transform == "none", f"reduced motion keeps work gallery media in final state ({media_transform})")
        rctx.close()

        # Detail pages deep interactions
        dctx = browser.new_context(viewport={"width": 1440, "height": 1050}, device_scale_factor=1.5)
        dp = dctx.new_page()
        detail_errors: list[str] = []
        dp.set_default_timeout(10000)
        dp.on("pageerror", lambda e: detail_errors.append(str(e)))
        forbidden = [
            "mkt-beta",
            "Admin123",
            "李二豹",
            "芋道",
            "明睿",
            "Mingrui",
            "杯间酒里",
            "ATELIER",
            "小睿",
            "Joywin",
            "蓝色海盐",
            "Sea Salt",
            "mr-harness",
            "mingrui-edu",
            "atelier-mall",
        ]

        for slug in SLUGS:
            resp = dp.goto(f"{base_url}/projects/{slug}/", wait_until="networkidle")
            check(resp is not None and resp.status == 200, f"/projects/{slug}/ HTTP 200")
            html = dp.content()
            leaked = [w for w in forbidden if w in html]
            check(len(leaked) == 0, f"{slug} HTML has no sensitive words (found {leaked})")
            check(dp.locator("h1").count() == 1 and len(dp.locator("h1").inner_text()) > 4, f"{slug} has single H1")
            check(dp.locator('meta[property="og:image"]').count() >= 1, f"{slug} has OG image meta")

            # Lightbox keyboard + focus return
            first_thumb = dp.locator('section[aria-labelledby="evidence-heading"] button').first
            first_thumb.click()
            dp.get_by_test_id("lightbox-dialog").wait_for(state="visible", timeout=3000)
            dp.keyboard.press("ArrowRight")
            dp.wait_for_timeout(150)
            counter = dp.get_by_test_id("lightbox-dialog").locator("span").first.inner_text()
            check(counter.strip().startswith("2 /"), f"{slug} lightbox ArrowRight advances slide ({counter.strip()})")
            dp.keyboard.press("Escape")
            dp.get_by_test_id("lightbox-dialog").wait_for(state="detached", timeout=3000)
            focus_back = dp.evaluate("() => document.activeElement && document.activeElement.tagName === 'BUTTON'")
            check(bool(focus_back), f"{slug} lightbox Escape closes and restores button focus")

            if slug == "ad-platform":
                demo = dp.get_by_test_id("ad-metrics-demo")
                check(demo.is_visible(), "ad platform interactive metrics demo visible")
                first_cost_before = demo.locator("tbody tr").first.inner_text()
                demo.get_by_role("button", name="Meta", exact=True).click()
                demo.get_by_role("button", name="全部渠道", exact=True).click()
                demo.get_by_role("button", name="Google", exact=True).first.click()
                dp.wait_for_timeout(200)
                cost_after = demo.locator("tbody tr").first.inner_text()
                check(cost_after != first_cost_before, "ad metrics Summary updates on channel filter change")

            if slug == "brand-mall":
                sim = dp.get_by_test_id("segment-simulator")
                check(sim.is_visible(), "mall segment simulator visible")
                before_txt = dp.get_by_test_id("segment-result").inner_text()
                sim.get_by_role("button", name="30天内已领券").click()
                after_txt = dp.get_by_test_id("segment-result").inner_text()
                check("未命中" in after_txt and before_txt != after_txt, "segment simulator applies exclusion rule live")

            dp.screenshot(path=str(SHOT_DIR / f"detail-{slug}-hero.png"))
            scroll_and_settle(dp)
            dp.screenshot(path=str(SHOT_DIR / f"detail-{slug}-full.png"), full_page=True)

        check(len(detail_errors) == 0, f"detail pages JS errors == 0 (got {detail_errors})")
        dctx.close()
        browser.close()

    return failures


if __name__ == "__main__":
    with ReusableTCPServer(("127.0.0.1", 0), QuietHandler) as httpd:
        base_url = f"http://127.0.0.1:{httpd.server_address[1]}/opc-my-projects"
        thread = threading.Thread(target=httpd.serve_forever, daemon=True)
        thread.start()
        try:
            failed = run_checks(base_url)
        finally:
            httpd.shutdown()
    if failed:
        raise SystemExit(f"{len(failed)} check(s) failed")
    print("ALL E2E CHECKS PASSED")
