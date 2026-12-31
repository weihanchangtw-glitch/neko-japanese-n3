# 🤖 雙 Antigravity 帳號協作守則（AGENTS.md）

本專案 `neko-japanese-n3` 由使用者的 **兩個 Antigravity 帳號（Account A / Account B）** 透過 GitHub 接力共同開發。
**無論你是哪一個帳號打開此專案，開始任何工作前請務必嚴格遵守以下 5 條流程：**

---

## 1. 開工必做：先同步並向使用者回報另一邊最新進度
開始寫任何程式碼前，先執行：
```bash
git fetch origin
gh pr list --state open --json number,title,headRefName,updatedAt,isDraft,url
git log origin/main -n 5 --oneline
```
接著閱讀 [`COLLAB.md`](COLLAB.md)，用 3～5 行簡潔向使用者回報：
- 另一個帳號最後一次更新／合併到哪一課？
- 目前有沒有尚未合併的 Open / Draft PR（避免重複開發同一課）？
- 建議本輪認領哪一個 `⬜ 待認領` 任務？

---

## 2. 絕不直推 `main`，一律開獨立分支＋PR
- 開始新課或新功能時，務必從最新 `origin/main` 切出語意清楚的分支：
  - 新增課次：`feat/L14-katakana-a`、`feat/L15-katakana-ka`
  - 功能優化：`feat/dojo-speed-mode`、`fix/mobile-layout`
- 若任務較大（例如需生圖或多課開發），可先開一個 **Draft PR** 佔位，讓另一個帳號執行 `gh pr list` 時一眼就知道這課正在施工中！

---

## 3. 零衝突檔案分工原則
- **每課完全獨立成檔**：新增第 14 課時，只需新增 `data/lessons/L14.js`、`assets/lessons/L14/scene{1,2,3}.jpg`，並在 `index.html` 最下方加上 1 行 `<script src="data/lessons/L14.js"></script>`。
- **盡量避免兩個帳號同時修改** `js/app.js`、`js/dojo.js`、`css/styles.css` 等共用引擎檔案；若要改共用引擎，請先確認沒有其他 Open PR 也在改同一支檔案。

---

## 4. 不可妥協的教學與品質標準
1. **Track A 純已學假名鐵律**：每課 `decodableWords` 中的所有日文單字，**100% 只能使用截至該課（含之前）已學過的假名**！
2. **Track B 純聽說劇場**：每課配 **3 張吉卜力水彩分鏡圖**（風格與貓咪老師角色請參考 `assets/common/avatar.jpg`，壓縮為 `960x540` JPEG quality 82，約 100–160 KB）。
3. **三段式脫拐**：測驗與拼讀預設不顯示羅馬拼音。
4. **離線 CSS 同步（重要！）**：本專案採全離線 `css/utilities.css`（不連外部 Tailwind CDN）。只要新增或修改任何 HTML／JS 內的 Tailwind utility class，**務必執行**：
   ```bash
   python3 scripts/build_utilities_css.py
   ```
   即可一鍵補齊所有新用到的樣式（CI 也會自動攔截漏掉的 class）。
5. **送出 PR 前必跑自動驗收腳本**：
   ```bash
   python3 scripts/verify_lessons.py --markdown
   ```
   必須 100% 通過（exit code 0）才可提交 PR！

---

## 5. 完工必做：更新交接紀錄（`COLLAB.md`）
發 PR 前，務必更新 `COLLAB.md` 的：
1. **最新交接日誌**（寫明完成日期、分支／PR、完成項目、給下一棒的接手建議）
2. **任務認領總表**（將完成的課次從 `⬜` 或 `🚧` 更新為 `✅`）
