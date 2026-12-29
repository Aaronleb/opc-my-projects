#!/usr/bin/env python3
"""Capture academic AI demo screenshots and optional masked ad-platform screenshots.

Ad credentials are read ONLY from environment variables MKT_USER / MKT_PASSWORD and are never
written to disk or committed. Raw screenshots go to git-ignored .asset-work/.
"""

import os
import pathlib
import shutil
import subprocess
import time
import urllib.request
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
WORK = ROOT / ".asset-work"
WORK.mkdir(exist_ok=True)
(WORK / "rendered").mkdir(exist_ok=True)
AI_DIR = pathlib.Path(
    os.environ.get("ACADEMIC_AI_DIR", pathlib.Path.home() / "Documents/project/academic/academic-ai")
)


def ensure_ai_server() -> None:
    try:
        urllib.request.urlopen("http://127.0.0.1:3080/index.html", timeout=2)
        return
    except Exception:
        pass
    with open("/tmp/academic-ai-server.log", "a") as log:
        subprocess.Popen(
            ["node", "apps/web-server/src/server.mjs"],
            cwd=str(AI_DIR),
            stdout=log,
            stderr=subprocess.STDOUT,
            start_new_session=True,
        )
    time.sleep(3)


def login_demo(page) -> None:
    resp = page.request.post(
        "http://127.0.0.1:3080/api/login",
        data={"mode": "demo", "user_id": "E-edu-1", "token": "tok-edu-1"},
    )
    token = resp.json()["identity"]["session_token"]
    page.goto("http://127.0.0.1:3080/index.html")
    page.evaluate("(t) => localStorage.setItem('edu_agent_token', t)", token)
    page.reload(wait_until="networkidle")
    page.wait_for_timeout(1500)


def frame_answer(page) -> None:
    page.evaluate("""() => {
      const els = Array.from(document.querySelectorAll('div, section, main'));
      const sc = els.filter(e => e.scrollHeight > e.clientHeight + 80 && e.clientHeight > 400).sort((a,b)=>b.scrollHeight-a.scrollHeight)[0];
      const marker = Array.from(document.querySelectorAll('*')).filter(e => e.children.length === 0 && (e.innerText || '').includes('已为「')).pop();
      if (marker && sc) {
        const top = marker.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop;
        sc.scrollTop = Math.max(0, top - 70);
      } else if (sc) { sc.scrollTop = 0; }
    }""")
    page.wait_for_timeout(500)


def capture_ai(browser) -> None:
    ctx = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=2)
    page = ctx.new_page()
    login_demo(page)
    page.locator("#newChatBtn").click()
    page.wait_for_timeout(800)
    ta = page.locator("textarea:visible").first
    ta.fill("给张同学排下周3节一对一英语，周三晚上不排")
    page.keyboard.press("Enter")
    try:
        page.get_by_role("button", name="确认排课", exact=True).first.wait_for(timeout=20000)
        print("AI pending card rendered")
    except Exception:
        print("AI first prompt did not yield card, retrying proven prompt")
        ta2 = page.locator("textarea:visible").first
        ta2.fill("给学员张同学排下周3节一对一英语")
        page.keyboard.press("Enter")
        try:
            page.get_by_role("button", name="确认排课", exact=True).first.wait_for(timeout=15000)
        except Exception:
            pass
    page.wait_for_timeout(2000)
    frame_answer(page)
    page.screenshot(path=str(WORK / "rendered" / "workbench.png"))
    ctx.close()

    # Video recording (real UI interaction)
    vdir = WORK / "video"
    vdir.mkdir(exist_ok=True)
    vctx = browser.new_context(
        viewport={"width": 1280, "height": 800},
        record_video_dir=str(vdir),
        record_video_size={"width": 1280, "height": 800},
    )
    vp = vctx.new_page()
    login_demo(vp)
    vp.locator("#newChatBtn").click()
    vp.wait_for_timeout(600)
    vta = vp.locator("textarea:visible").first
    vta.click()
    vta.press_sequentially("给张同学排下周3节一对一英语", delay=100)
    vp.wait_for_timeout(500)
    vp.keyboard.press("Enter")
    try:
        vp.get_by_role("button", name="确认排课", exact=True).first.wait_for(timeout=20000)
    except Exception:
        pass
    vp.wait_for_timeout(2000)
    frame_answer(vp)
    vp.wait_for_timeout(1500)
    vbtn = vp.get_by_role("button", name="确认排课", exact=True).first
    try:
        if vbtn.is_visible():
            vbtn.click()
            vp.wait_for_timeout(4000)
    except Exception:
        pass
    vpath = vp.video.path() if vp.video else None
    vctx.close()
    if vpath and pathlib.Path(vpath).exists():
        shutil.copy(vpath, WORK / "schedule-demo.webm")
        print("AI demo recording saved")

    # Nginx zero-intrusion widget host page (open chat panel)
    wctx = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=2)
    wp = wctx.new_page()
    login_demo(wp)
    wp.goto("http://127.0.0.1:3080/demo-host.html", wait_until="networkidle")
    wp.wait_for_timeout(2000)
    wp.mouse.click(1372, 847)
    wp.wait_for_timeout(3500)
    wp.screenshot(path=str(WORK / "rendered" / "widget.png"))
    wctx.close()


def capture_ad() -> None:
    user = os.environ.get("MKT_USER", "")
    pwd = os.environ.get("MKT_PASSWORD", "")
    base_url = os.environ.get("MKT_BASE_URL", "")
    if not user or not pwd or not base_url:
        print("skip ad live capture: set MKT_USER, MKT_PASSWORD and MKT_BASE_URL env vars")
        return
    with sync_playwright() as pw:
        local_browser = pw.chromium.launch(headless=True)
        try:
            ctx = local_browser.new_context(
                viewport={"width": 1440, "height": 900},
                device_scale_factor=2,
                ignore_https_errors=True,
            )
            page = ctx.new_page()
            target = base_url
            page.goto(target, wait_until="networkidle", timeout=30000)
            page.wait_for_timeout(2000)
            if "login" in page.url:
                page.locator("input[type='text'], input:not([type])").filter(visible=True).first.fill(user)
                page.locator("input[type='password']").filter(visible=True).first.fill(pwd)
                page.locator("button:has-text('Log in'), .el-button:has-text('Log in')").filter(visible=True).first.click()
                page.wait_for_timeout(8000)
                page.goto(target, wait_until="domcontentloaded", timeout=30000)
            page.wait_for_timeout(10000)
            print("ad url:", page.url)

            result = page.evaluate(r"""() => {
              const cleanNames = ['Creator Alpha', 'Studio Beta', 'UGC Studio C', 'Media Partner D', 'Creator Echo', 'KOL Partner F'];
              const rows = Array.from(document.querySelectorAll('tr, [role="row"]'));
              const cellSel = ':scope > td, :scope > th, :scope > [role="cell"], :scope > [role="gridcell"], :scope > [role="columnheader"]';
              let sens = [];
              for (const r of rows) {
                const cells = Array.from(r.querySelectorAll(cellSel));
                const texts = cells.map(c => (c.innerText || '').replace(/\\s+/g, ' '));
                if (texts.some(t => t.includes('Influencer Name') || t.includes('Post Url'))) {
                  sens = texts.map((h, i) => ({i, h})).filter(x => /Influencer Name|Post Url|Post ID|Media Post ID|Influencer ID|Authorization Code|SKU|Boost|Site/.test(x.h));
                  break;
                }
              }
              let rowNum = 0;
              for (const r of rows) {
                if (r.querySelector('th, [role="columnheader"]')) continue;
                const cells = Array.from(r.querySelectorAll(cellSel));
                const first = (cells[0]?.innerText || '').trim();
                if (!first || first === 'Summary' || first.startsWith('Post ID')) continue;
                rowNum++;
                cells.forEach((c, ci) => {
                  const item = sens.find(s => s.i === ci);
                  if (!item) return;
                  const h = item.h;
                  if (h.includes('Influencer Name')) c.innerText = cleanNames[rowNum % cleanNames.length];
                  else if (h.includes('Url')) c.innerText = 'View post';
                  else if (h.includes('Site')) c.innerText = 'DE';
                  else if (h.includes('Boost')) c.innerText = 'Team A';
                  else c.innerText = h.includes('ID') ? 'DEMO-' + (10010 + rowNum) : '-';
                });
              }
              const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
              const nodes = [];
              while (walker.nextNode()) nodes.push(walker.currentNode);
              nodes.forEach(n => {
                n.nodeValue = n.nodeValue
                  .replace(/influencer_\\d+/g, 'creator_demo')
                  .replace(/(adcode|fbadcode)-[A-Za-z0-9_-]+/g, 'code-***')
                  .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}/g, 'demo@example.com')
                  .replace(/\\b[A-Za-z]{3,}\\.\\d{2,4}\\b/g, 'team.user')

                  .replace(/\\b\\d{16,19}\\b/g, 'DEMO-ID');
              });
              const text = document.body.innerText;
              const markers = ['adcode-', 'fbadcode-', 'influencer_'];
              const invalidCells = [];
              for (const r of rows) {
                if (r.querySelector('th, [role="columnheader"]')) continue;
                const cells = Array.from(r.querySelectorAll(cellSel));
                const first = (cells[0]?.innerText || '').trim();
                if (!first.startsWith('DEMO-')) continue;
                cells.forEach((c, ci) => {
                  const item = sens.find(s => s.i === ci);
                  if (!item) return;
                  const v = (c.innerText || '').trim();
                  const h = item.h;
                  const ok = h.includes('Influencer Name') ? /^(Creator|Studio|UGC|Media|KOL) /.test(v)
                    : h.includes('Url') ? v === 'View post'
                    : h.includes('Boost') ? v === 'Team A'
                    : true;
                  if (!ok) invalidCells.push({ h, v });
                });
              }
              return { sensCount: sens.length, dataRowsMasked: rowNum, leftoverMarkers: markers.filter(m => text.toLowerCase().includes(m.toLowerCase())), invalidCells: invalidCells.slice(0, 5), hasLongDigits: /\b\d{16,19}\b/.test(text) };
            }""")
            print("ad masking audit:", result)
            page.wait_for_timeout(600)
            page.screenshot(path=str(WORK / "rendered" / "posts-masked.png"))
            ctx.close()
        finally:
            local_browser.close()


if __name__ == "__main__":
    try:
        with sync_playwright() as p:
            b = p.chromium.launch(headless=True)
            try:
                ensure_ai_server()
                capture_ai(b)
            finally:
                b.close()
    except Exception as e:
        print("capture_ai error:", repr(e))
    try:
        capture_ad()
    except Exception as e:
        print("capture_ad error:", repr(e))
