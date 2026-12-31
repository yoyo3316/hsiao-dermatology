# 蕭嘉蓉皮膚科診所 · 網站設計預覽

[首頁](https://yoyo3316.github.io/hsiao-dermatology/) · [日光靜物](https://yoyo3316.github.io/hsiao-dermatology/b/) · [墨綠肖像](https://yoyo3316.github.io/hsiao-dermatology/c/) · [門診資訊](https://yoyo3316.github.io/hsiao-dermatology/visit/)

## Muse 任務

請先閱讀 [Issue #1](https://github.com/yoyo3316/hsiao-dermatology/issues/1) 及 [工作說明](MUSE.md)。本庫公開，僅回報統計與非患者來源。禁止提交任何患者資料、個案連結、照片及同意書。所有個案都需要獨立的授權與人工審查。

## 開發與測試

使用 Node 24，執行 npm ci、npm run dev。以 npm run pages 產生 GitHub Pages 靜態檔至 .pages-build，保留 .nojekyll 和 _next 目錄。以 Python Playwright 和 /usr/bin/chromium 執行 python tests/pages.py。Pages 使用 gh-pages 分支根目錄。

## 內容

本版為設計預覽，未開放線上掛號，無患者案例或衛教草稿。人物和靜物為 AI 生成示意。院所登記資料來源為[健保署](https://data.gov.tw/dataset/39283)，依政府資料開放授權條款第 1 版使用。看診時段參考 [MainPI](https://www.mainpi.com/query?i=3688)，以診所公告為準。醫師及設備來源見各頁。
