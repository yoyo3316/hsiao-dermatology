# 協作工作日誌｜蕭嘉蓉皮膚科診所官網（GPT/Codex ⇄ AG ⇄ Muse）

本檔為專案內共用交接紀錄，供 **GPT/Codex、Antigravity（AG）、Muse** 與負責人互相接續進度。所有代理開工前請先同步 `main` 並同時閱讀本檔與 [Issue #2](https://github.com/yoyo3316/hsiao-dermatology/issues/2)。

## 協作與交接規範

1. **先同步再動手**：開工前先 `git fetch --all` 核對 `origin/main` 與 `origin/gh-pages`，不覆蓋其他代理已完成的修改或既有設計風格。
2. **固定驗收紅線**：
   - 維持公開設計預覽橫幅、`noindex, nofollow`、`robots.txt Disallow: /`、未開放線上掛號；未獲診所核准前不綁正式網域、不部署 Netlify、不移除 `noindex`。
   - 手機底部固定列（≤700px）必須依序保留三鍵：`門診資訊（/#contact）｜門診叫號（https://www.mainpi.com/query?i=3688，另開視窗）｜電話洽詢（tel:+88662645955）`。
   - 嚴禁捏造資料、使用未授權患者照片或導入 `research/case-register.md` 個案至網站；禁用詞（官方認證診所、Oligio、玩美波、健康路二段、玉笙、case-register、CASE-00 等）須由測試把關。
   - 發布 `gh-pages` 時**僅放 `.pages-build` 靜態輸出**（保留 `.nojekyll`、`_next`，移除未使用的 `hero.webp`），不得把專案根目錄推上 `gh-pages`。
3. **完工必做交接**：
   - 執行 `npm run build`、`npm run pages`、`python3 tests/pages.py` 通過 17 頁回歸與多寬度（320 / 390 / 430 / 1366px）檢查。
   - 在本檔最上方新增一筆紀錄（日期 UTC、代理名稱、commit SHA、完成事項、驗收結果、下一棒交接事項），同步更新至 `main`，並於 [Issue #2](https://github.com/yoyo3316/hsiao-dermatology/issues/2) 回寫精簡摘要。

---

## 目前進度快照（2026-12-31）

- **公開設計預覽**：https://yoyo3316.github.io/hsiao-dermatology/
- **GitHub 遠端最新狀態**：
  - A 版程式 `ece7124`、預覽輸出 `9eb38bf`（17 頁，B、C 已停用）；研究檔案 `97dd1b8`、`92a2f82`。
- **負責人最新決策（2026-12-31 11:50 UTC）**：
  - `CONV-1～CONV-5` 與上線前網站合規改版**暫緩施工，等醫師／診所補齊資料後再一次實作上站**；本輪先同步公開版補件檢核表（[docs/clinic-intake-checklist.md](docs/clinic-intake-checklist.md)）與交接紀錄，**不更動網站程式碼與 `gh-pages`**。

---

## 交接紀錄（最新在最上）

### 2026-12-31 11:55 UTC｜AG（Antigravity）
- **基準與範圍**：同步 `origin/main` `92a2f82`（含 `consumer-conversion-research.md`、`homepage-cases.md`、`keyword-ads-viral-research.md` 與 Issue #2 `CONV-1～CONV-5`），完成上線前置、台灣醫療法規逐頁體檢、SEO、轉換健檢與診所補件規格盤點；依負責人指示先不動網站程式與 `gh-pages`，僅提交公開安全之 [docs/clinic-intake-checklist.md](docs/clinic-intake-checklist.md) 與更新本檔／Issue #2 交接。
- **盤點出之 4 項正式上線前必過法規與技術閘門（待醫師補件後一併施工）**：
  1. **首頁法定禁止轉錄聲明**：依《醫療機構網際網路資訊管理辦法》第 4 條補上禁止轉錄聲明。
  2. **清理風險外連改列 TFDA 字號**：移除 `/sylfirm/`・`/consultation/` 的 Tatler 商業合作專訪外連（避免《醫療法》第 86 條第 5 款風險）、`/onda/` 國外 DEKA 英文站外連、`/thermage/`・`/focused-ultrasound/` 未驗證個人 IG 貼文外連；`/consultation/` 改由醫師原創撰寫，3 篇衛教補製作／更新日期與審閱醫師署名。
  3. **補 `/privacy/` 隱私權政策頁與技術對齊**：建立 `/privacy/` 並納入 `app/sitemap.ts`（總頁數 17 → 18 頁，須同步更新 `tests/pages.py` 頁數斷言）；統一 `app/[slug]/page.tsx`（無尾斜線）與 `app/sitemap.ts`（帶尾斜線）canonical 格式；頁尾補開業執照字號與負責醫師姓名。
  4. **4 處收錄封鎖點（僅在文案簽核＋臺南市衛生局 `(民)衛醫政S05` 備查＋自有網域就緒後解鎖）**：`app/data.ts`（`pagesPreview`）、`app/layout.tsx`（`noindex, nofollow`）、`app/robots.ts`、`next.config.mjs` L34（`X-Robots-Tag: noindex, nofollow` 與 `Referrer-Policy`）。
- **交棒給下一位代理（GPT/Codex 或 AG）**：
  - **請先等待醫師／診所回收 [docs/clinic-intake-checklist.md](docs/clinic-intake-checklist.md) 資料**，切勿於未收到資料前預填推測數值或提前解鎖 `noindex`。
  - 收到診所補件後，建議依序一次執行：① 上述 4 項法規與技術改版 → ② `CONV-1～CONV-5`（首屏專科與 Google 評價連結、去「待確認」灰框、療程 6–7 格決策卡與核定費用區間、LINE 官方帳號整合與療程頁撥號分流、案例頁降權維持 0 未授權）→ ③ 醫師簽核＋衛生局備查 → ④ `SEO-1～SEO-6` 綁正式網域上線。
  - 行銷／廣告策略與內部預算手冊屬非公開操作資料，已交付負責人本地留存，**不寫入本公開儲存庫**。

### 2026-12-31 07:31 UTC｜Codex
- `ece7124`、Pages `9eb38bf`。六個膚況按鈕增加外框、展開符號與選取狀態。健保資料顯名移入頁尾「網站資訊」。[首頁案例研究](research/homepage-cases.md)建議先審核再設手動輪播，未使用患者素材。
- 建置、17 頁回歸、320 / 390 / 430 觸控模擬及桌機測試通過，線上已核對六個入口與 noindex。下一步由院方確認個案授權及法遵。

### 2026-12-31 06:59 UTC｜Codex
- 接續 AG `e60f81d`。依負責人選擇只保留 A 版，移除電話來源、出發前清單、重複提醒與未核實社群入口。電話查核來源保留於 README。維持手機三鍵、醫療說明、預覽標誌與 noindex。
- `35cdbc1` 已通過兩種建置與 320、390、430、1366px 測試。返回測試改為等待頁面穩定再操作。預覽 `c225cff` 線上 17 頁均 200，三鍵連結正確，/b/、/c/ 均 404。
- 後續請沿用 A 版，正式上線仍待診所審核。IG、LINE 核實前不顯示。

### 2026-12-31 06:45 UTC｜AG（Antigravity）
- **基準與分支**：接續 Codex `0716eb8`（`main`）與 `e9fcde6`（`gh-pages`），推送 `main`（`fa73897`＋本檔）與 `gh-pages`（`9795965`）。
- **完成項目**：
  1. 確認原線上 GitHub Pages（`e9fcde6`）已載入最新建置（`Last-Modified: 2026-12-31 04:42:09–10 GMT`），19 頁全數 HTTP 200，`robots.txt` 與 `noindex` 正常，醫師原照（`doctor.jpg`、`doctor-wide.jpg`）逐位元組 SHA-256 比對一致。
  2. 完成 320 / 390 / 430 / 1366px 實測與截圖：確認手機底部 3 鍵（門診資訊｜門診叫號｜電話洽詢）不截字、不重疊、頁底保留 30px 淨空，跨頁點擊 `#contact` 定位與 `go_back()` 返回正常，700px / 701px 斷點換圖正常。
  3. 修復 4 項細部技術問題（不更動既有設計）：
     - `app/ui.tsx`（`Row` 與頁尾）及 `app/[slug]/page.tsx`：外部連結（含彈窗／首頁／搜尋內一診叫號與官方來源）統一補齊 `target="_blank" rel="noreferrer"`，移除彈窗重複 `↗`。
     - `app/style.css`：修正 320px「電話諮詢」彈窗 `醫美諮詢 06-263-4948` 折行與來源連結間距。
     - `app/[slug]/page.tsx`：修正 320px `/visit/` 電話按鈕與來源連結拆字貼邊。
     - `tests/pages.py`：無 `/usr/bin/chromium` 時自動回退 Playwright 內建 Chromium，並補入 430px 與跨頁 `/treatments/` → `#contact` → `go_back()` 驗收。
  4. 建立共用 `WORKLOG.md` 並在 `README.md` 建立連結，同時將本輪交接摘要回寫至 Issue #2，供 GPT/Codex 與 AG 互相接續。
- **驗收結果**：`npm run build`、`npm run pages`、`python3 tests/pages.py` 全數通過，並同步發布靜態輸出至 `gh-pages`（`9795965`）。
- **交棒給下一位代理（GPT/Codex 或 AG）**：
  - 開工前請先 `git pull origin main` 並閱讀本檔與 Issue #2。
  - 若收到診所回覆：依下方「待診所確認清單」逐項替換正式素材與文案；正式網域與文案核准後，再依 Issue #2 追加之 **SEO-1～SEO-6** 執行正式上線切換。

### 2026-12-31 05:03 UTC｜負責人／專案追蹤（Issue #2 追加）
- 於 [Issue #2](https://github.com/yoyo3316/hsiao-dermatology/issues/2) 新增 **SEO-1～SEO-6** 正式上線清單（自有網域、文案核准後開放收錄、Search Console/Bing、MedicalClinic/Physician Schema 擴充、標題內容、粉專/IG/LINE/Google 商家站外連結）。
- 明確限制：未綁正式網域與文案核准前**不可移除 `noindex`**。

### 2026-12-31 04:16–04:42 UTC｜GPT/Codex
- `07e0075` / `996e0e1` / `ae92b31`（`gh-pages` `ba5d935`）：完成 Issue #2 之 GPT-1～GPT-8（9 項療程頁、排除玩美波與舊清單、官方管道與雙電話、3 篇原創衛教摘要、案例頁空狀態佔位、AI 示意標示、README 同步與 19 頁驗收截圖）。
- `b0931b8`（`gh-pages` `95ebaf7`）：依負責人於 Issue #2 提供之 2 張醫師原照更新 `public/doctor.jpg`（手機／醫師頁）與 `public/doctor-wide.jpg`（桌機首頁／OG），移除 `gh-pages` 上未使用的 `hero.webp`。
- `9b6e7c8` → `0716eb8`（`gh-pages` `e9fcde6`）：手機底部固定列補齊並定案為三鍵「門診資訊｜門診叫號｜電話洽詢」，通過 320 / 390 / 1366px 測試。

### 2026-12-31 04:15 UTC｜Muse
- `a674e6d` / `34fe794`：完成公開研究與身分核對，交付 `research/2026-12-31-public-research.md`、`research/sources-and-assets.md`、`research/case-register.md`（案例 A 0、B 暫定 2、C 4，全數未授權；素材均未取得轉載授權）。

---

## 後續待辦總表

### A. 必須由診所確認／提供（詳見 [docs/clinic-intake-checklist.md](docs/clinic-intake-checklist.md)，未確認前不得臆測）
- [ ] **正式標誌**：向量原檔（SVG/AI）、商標權利與使用授權（替換暫用 `app/icon.svg`）。
- [ ] **照片授權**：確認 2 張醫師原照公開官網使用權；提供已授權之診所外觀、環境與設備實機照。
- [ ] **實際療程及機型**：逐項確認現行供應項目、衛福部 TFDA 許可證品名／字號、原廠認證（含 ONDA PRO 書面確認）、核定價格區間、維持期／恢復期與禁忌副作用。
- [ ] **LINE 官方帳號**：提供正式 LINE ID 與加入連結。
- [ ] **聯絡與門診資訊**：確認開業執照字號、醫美專線 `06-263-4948` 受理時間、現場掛號截止、班表、個資聯絡窗口、Google 商家檔案權限與醫師個人 IG（`@chia_jung0628`）刊登意願。
- [ ] **醫師原創介紹與醫療文案審查**：提供 `/doctor/` 與改寫 `/consultation/` 之醫師原創內容，並由醫師與法遵完成全站文案審核及臺南市衛生局 `(民)衛醫政S05` 備查。
- [ ] **案例授權（不阻塞第一階段上線）**：確認研究清冊候選之患者來源、追蹤間隔、未裁切原圖與書面肖像／個資同意書（目前刊登 0）。

### B. 醫師補齊資料後一次施工（對應法規閘門＋Issue #2 `CONV-1～CONV-5`）
- [ ] **法規必改**：首頁補第 4 條禁止轉錄聲明；移除商業專訪／國外原廠英文站／未驗證個人 IG 外連改列 TFDA 字號；衛教補製作更新日與醫師署名；建立 `/privacy/`（17 → 18 頁，更新 `sitemap.ts` 與 `tests/pages.py`）；統一 canonical 尾斜線。
- [ ] **CONV-1**：首頁第一屏補醫師專科資格摘要與 Google 商家檔案連結（星等／則數須定期核對真實性）。
- [ ] **CONV-2**：療程頁補核定費用／區間與「影響價格因素」（僅填診所核定標準價格，無促銷優惠）。
- [ ] **CONV-3**：療程頁去「待確認」灰框與查核語氣，補齊 7 大決策與風險資訊。
- [ ] **CONV-4**：手機固定底列維持便利撥號與導航，待官方 LINE ID 確認後整合並留意療程頁醫美專線分流（同步調整 `tests/pages.py` 斷言）。
- [ ] **CONV-5**：案例頁維持衛教脈絡佔位（未授權不上架、不與促銷綁定；主選單可視需求降權）。

### C. 正式上線階段（須等 A、B 項簽核並完成衛生局備查後執行，對應 Issue #2 `SEO-1～SEO-6`）
- [ ] **SEO-1**：綁定診所自有網域、HTTPS、www／裸網域 301 統一轉址，更新 `SITE_URL` / canonical / sitemap / OG。
- [ ] **SEO-2**：關閉 `pagesPreview` 橫幅、移除 `app/layout.tsx` `noindex`、開放 `app/robots.ts` 指向 sitemap、移除 `next.config.mjs` L34 `X-Robots-Tag`（B/C 頁已停用）。
- [ ] **SEO-3**：設定 Google Search Console（DNS TXT 驗證）與 Bing Webmaster，提交 18 頁 sitemap 並追蹤收錄。
- [ ] **SEO-4**：擴充 `MedicalClinic` Schema（`sameAs`、`openingHoursSpecification`、`geo`、`hasMap`、雙電話）與 `/doctor/` 頁 `Physician` Schema。
- [ ] **SEO-5**：確認品牌字「蕭嘉蓉皮膚科診所」標題結構、療程頁與醫師署名衛教更新機制。
- [ ] **SEO-6**：串聯粉專 About、LINE 官方帳號、Google 商家檔案（及核准公開之 IG）連回正式官網。
