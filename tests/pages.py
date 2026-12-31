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
        assert not any(token in data for token in ("待醫師審閱","日常防曬，從用量","muse-review","localhost:3000","chatgpt.site")), f

with TemporaryDirectory() as temp, sync_playwright() as p:
    Path(temp,project).symlink_to(root)
    server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=temp))
    Thread(target=server.serve_forever,daemon=True).start()
    base=f"http://127.0.0.1:{server.server_port}/{project}/"
    b=p.chromium.launch(executable_path="/usr/bin/chromium",args=["--no-sandbox"])
    errors=[]
    page=b.new_page()
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.on("response",lambda r:errors.append(r.url) if r.status>=400 else None)
    for w in (390,1366):
        page.set_viewport_size({"width":w,"height":860})
        for route in ("","b/","c/","visit/","onda/","doctor/"):
            page.goto(base+route,wait_until="networkidle")
            assert page.evaluate("document.documentElement.scrollWidth") == w
            assert "noindex" in page.locator("meta[name=robots]").first.get_attribute("content")
            for url in page.locator("a").evaluate_all("(links)=>links.map(a=>a.href)"):
                if url.startswith("http://127.0.0.1"):
                    assert url.startswith(base), url
                    assert (root / url[len(base):].split("#")[0] / "index.html").exists(),url
            if route=="visit/":
                page.locator("input[type=checkbox]").first.check()
                page.get_by_text("已準備 1 / 3").wait_for(timeout=2000)
                page.get_by_text("清除勾選").click()
                assert not page.locator("input[type=checkbox]").first.is_checked()
            if not route:
                for i in range(6):
                    page.locator(".needs button").nth(i).click()
                    assert page.locator(".selection h3").inner_text()==page.locator(".needs button").nth(i).inner_text()
                page.locator(".selection a").first.click()
                page.wait_for_url("**/#photo-guide")
                for i in (1,2,0):
                    step=page.locator(".steps button").nth(i)
                    step.click()
                    assert step.get_attribute("aria-pressed")=="true"
                page.goto(base,wait_until="networkidle")
                page.locator(".actions button").click()
                assert "mainpi" in page.locator("dialog a.row").first.get_attribute("href")
                page.keyboard.press("Escape")
                page.get_by_role("button",name="搜尋",exact=True).click()
                page.locator("dialog input").fill("ONDA")
                page.locator("dialog a").first.click()
                page.wait_for_url("**/onda/",timeout=3000)
    assert not errors,errors
    server.shutdown()
    print("Pages paths, privacy and interactive checks passed.")
