# 蕭嘉蓉皮膚科診所 · 網站設計預覽

[首頁](https://yoyo3316.github.io/hsiao-dermatology/) · [日光靜物](https://yoyo3316.github.io/hsiao-dermatology/b/) · [墨綠肖像](https://yoyo3316.github.io/hsiao-dermatology/c/) · [門診資訊](https://yoyo3316.github.io/hsiao-dermatology/visit/) · [療程設備](https://yoyo3316.github.io/hsiao-dermatology/treatments/) · [衛教專欄](https://yoyo3316.github.io/hsiao-dermatology/#journal) · [療程案例](https://yoyo3316.github.io/hsiao-dermatology/cases/)

## 資料與公開範圍

依 [Issue #2](https://github.com/yoyo3316/hsiao-dermatology/issues/2) 及 [Muse 查核摘要](research/2026-12-31-public-research.md) 製作。依負責人決定，公開貼文原始網址可列入 research 研究清冊。這是公開儲存庫，清冊不可視為私密空間。只記必要的公開線索，不上傳患者姓名、照片、截圖、病歷或授權文件。公開發文不等於同意再利用。網站不得從個案清冊產生連結或內容。6 組候選均未授權，官網案例頁只有整理中說明及諮詢入口。

[健保署](https://data.gov.tw/dataset/39283) 登記名稱為蕭嘉蓉皮膚科專科診所，3505330239，臺南市南區健康路一段 415、417 號，依政府資料開放授權條款第 1 版使用。[一診](https://www.mainpi.com/query?i=3688) 提供報到時間與叫號。門診總機 06-264-5955，醫美諮詢 06-263-4948，對照診所公開資料與[市府電話資料](https://medicaltour-tainan.tncghb.gov.tw/medical/zh/hospital/43/)，不沿用舊療程清單。

網站為公開設計預覽，禁止索引，未開放線上掛號。九個療程主題只整理公開介紹，不宣稱設備認證或即時供應。三篇衛教為編輯摘要，附來源日期及連結。[醫師形象照](https://github.com/yoyo3316/hsiao-dermatology/issues/2#issuecomment-8244170225) 由負責人提供，保留原始影像。保養靜物為 AI 示意，花瓣線標為本案暫用設計。經授權的直式醫師照使用 public/doctor.jpg，供手機首頁、醫師介紹及門診區使用。橫照用 public/doctor-wide.jpg，供桌機首頁首張與分享圖使用。支援 jpg、jpeg、png 及 webp。只有一張時自動共用，重新建置並部署後生效。不得把未授權檔案放入 public。

## 待診所確認

- 正式標誌、診所環境與設備照片及用途授權。
- 現行服務、機型、耗材、原廠認證、核准用途、時間、費用及風險。ONDA 名錄查核結果不一致。
- LINE 官方 ID、醫師個人 IG 驗證、醫美電話受理時間與實際門診異動。
- 個案歸屬、拍攝日期及使用範圍，患者授權、醫師及法遵核准。正式上線前另審衛教、標語與醫療文字。

## 開發與驗收

Node 24，npm ci，npm run dev。npm run pages 產生 .pages-build。執行 python tests/pages.py 需 Python Playwright（有 /usr/bin/chromium 優先使用，否則自動使用 Playwright 內建 Chromium）。測試涵蓋 19 個路徑、桌機與手機互動、資料排除及[截圖](qa/)。僅發布靜態輸出至 gh-pages 根目錄，保留 .nojekyll 和 _next。不要發布專案根目錄。跨代理接續進度與驗收交接請同步更新 [WORKLOG.md](WORKLOG.md) 與 [Issue #2](https://github.com/yoyo3316/hsiao-dermatology/issues/2)。
