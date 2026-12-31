from playwright.sync_api import sync_playwright
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from tempfile import TemporaryDirectory
from threading import Thread
from functools import partial
import os

project = os.getenv("GITHUB_REPOSITORY","yoyo3316/hsiao-dermatology").split("/")[-1]
root = Path(".pages-build").resolve()
assert (root / ".nojekyll").exists()
for f in root.rglob("*"):
    if f.is_file() and f.suffix in (".html",".js",".txt"):
        data=f.read_text()
        assert not any(token in data for token in ("官方認證診所","Oligio","玩美波","健康路二段","玉笙","case-register","CASE-00","muse-review","localhost:3000","chatgpt.site")), f

with TemporaryDirectory() as temp, sync_playwright() as p:
    Path(temp,project).symlink_to(root)
    server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=temp))
    Thread(target=server.serve_forever,daemon=True).start()
    base=f"http://127.0.0.1:{server.server_port}/{project}/"
    chrome = "/usr/bin/chromium"
    b=p.chromium.launch(**({"executable_path":chrome} if Path(chrome).exists() else {}),args=["--no-sandbox"])
    errors=[]
    page=b.new_page()
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.on("response",lambda r:errors.append(r.url) if r.status>=400 else None)
    for w in (390,1366):
        page.set_viewport_size({"width":w,"height":860})
        routes=[""]+[f.parent.name+"/" for f in root.glob("*/index.html") if f.parent.name not in ("404","_not-found")]
        assert len(routes)==17 and not {"b/","c/"}.intersection(routes),routes
        for route in routes:
            page.goto(base+route,wait_until="load")
            page.evaluate("document.fonts.ready")
            page.wait_for_timeout(160)
            assert page.locator('footer [href="tel:+88662634948"]').count()
            assert page.locator('footer [href="tel:+88662645955"]').count()
            assert not any(t in page.content() for t in ("電話來源","出發前清單","就診準備清單","LINE 官方帳號待確認","臺南觀光醫療網"))
            actions=page.locator(".dock" if w==390 else ".contact-actions")
            if w==390:
                info, queue, phone=actions.locator("a").all()
                assert info.inner_text().strip()=="門診資訊"
                assert info.get_attribute("href")==f"/{project}/#contact"
                assert page.locator("footer#contact").count()==1
                assert info.bounding_box()["x"]==0
                assert info.bounding_box()["y"]==queue.bounding_box()["y"]
            else:
                queue, phone=actions.locator("a").all()
            assert queue.inner_text().strip()=="門診叫號"
            assert queue.get_attribute("href")=="https://www.mainpi.com/query?i=3688"
            assert queue.get_attribute("target")=="_blank"
            assert phone.get_attribute("href")=="tel:+88662645955"
            left,right=queue.bounding_box(),phone.bounding_box()
            assert left["y"]==right["y"] and left["x"]<right["x"] and right["x"]+right["width"]<=w
            if w==390:
                assert left["y"]+left["height"]==860
            if not route and w==1366:
                page.locator("footer").screenshot(path="qa/footer-1366.jpg",quality=85)
                page.evaluate("window.scrollTo({top:0,behavior:'instant'})")
            if route in ("","treatments/","cases/","consultation/","doctor/","visit/"):
                page.wait_for_timeout(660)
                Path("qa").mkdir(exist_ok=True)
                page.screenshot(path="qa/"+(route.strip("/") or "home")+"-"+str(w)+".jpg",quality=85)
            assert page.locator("meta[property='og:image']").get_attribute("content").endswith("/doctor-wide.jpg")
            if route=="doctor/":
                assert page.locator("img.portrait").get_attribute("src").endswith("/doctor.jpg")
            if route=="cases/":
                assert page.locator("article img").count()==0
                assert page.locator(".case-note").count()==1
            if route=="treatments/":
                assert page.locator(".directory .list a").count()==9
                page.get_by_role("button",name="音波",exact=True).click()
                assert page.locator(".directory .list a").count()==2
                page.get_by_role("button",name="全部",exact=True).click()
            if route in ("consultation/","pigment/","scar-guide/"):
                assert page.locator("article time").count()==1
                assert page.locator("article .reference a").count()==1
            if not route:
                assert page.locator("#journal .list a").count()==3
                expected="doctor.jpg" if w<=700 else "doctor-wide.jpg"
                assert page.locator(".visual img.on").evaluate("img=>img.currentSrc").endswith("/"+expected)
                assert page.locator(".art-note").count()==0
            assert page.evaluate("document.documentElement.scrollWidth") == w
            assert "noindex" in page.locator("meta[name=robots]").first.get_attribute("content")
            for url in page.locator("a").evaluate_all("(links)=>links.map(a=>a.href)"):
                if url.startswith("http://127.0.0.1"):
                    assert url.startswith(base), url
                    assert (root / url[len(base):].split("#")[0] / "index.html").exists(),url
            if route=="visit/":
                assert page.locator("input[type=checkbox]").count()==0
                assert page.locator("#hours tbody tr").count()==3
                assert page.locator("#hours a[href*=mainpi]").count()==1
            if not route:
                assert not page.locator("footer a[href*=data]").count()
                page.locator(".site-info summary").click()
                assert page.locator(".site-info a").first.is_visible()
                page.locator(".site-info summary").click()
                page.evaluate("document.querySelector('#needs').scrollIntoView({behavior:'instant'})")
                page.screenshot(path=f"qa/needs-{w}.jpg",quality=88)
                for i in range(6):
                    btn=page.locator(".needs button").nth(i)
                    btn.click()
                    assert btn.get_attribute("aria-expanded")=="true"
                    assert page.locator(".needs button[aria-expanded=true]").count()==1
                    assert page.locator(".selection h3").inner_text()==page.locator(".needs button").nth(i).inner_text()
                btn.click()
                assert not page.locator(".selection").count()
                btn.click()
                page.locator(".selection a").first.click()
                page.wait_for_url("**/#photo-guide")
                for i in (1,2,0):
                    step=page.locator(".steps button").nth(i)
                    step.click()
                    assert step.get_attribute("aria-pressed")=="true"
                page.goto(base,wait_until="networkidle")
                page.locator(".actions button").click()
                assert "電話來源" not in page.locator("dialog").inner_text()
                assert "清單" not in page.locator("dialog").inner_text()
                page.screenshot(path=f"qa/phone-{w}.jpg",quality=85)
                queue_row=page.locator("dialog a.row").first
                assert "mainpi" in queue_row.get_attribute("href")
                assert queue_row.get_attribute("target")=="_blank"
                page.keyboard.press("Escape")
                page.get_by_role("button",name="搜尋",exact=True).click()
                page.locator("dialog input").fill("ONDA")
                page.locator("dialog a").first.click()
                page.wait_for_url("**/onda/",timeout=3000)
    for mw, mh in ((320,640),(430,932)):
        page.set_viewport_size({"width":mw,"height":mh})
        page.goto(base+"treatments/",wait_until="load")
        page.evaluate("document.fonts.ready")
        for link in page.locator(".dock a").all():
            assert link.evaluate("a => a.scrollWidth <= a.clientWidth && a.offsetHeight === 55")
        page.locator(".dock a").first.click()
        page.wait_for_url(base+"#contact")
        page.wait_for_load_state("networkidle")
        page.locator("footer#contact").wait_for(state="visible")
        page.go_back(wait_until="load")
        page.wait_for_url(base+"treatments/",timeout=5000)
        assert page.url.endswith("/treatments/"), page.url
    assert not errors,errors
    server.shutdown()
    print("Pages paths, privacy and interactive checks passed.")
