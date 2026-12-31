# 🤝 雙帳號交接看板與任務認領表（COLLAB.md）

> 💡 **快速接棒口令**：切換到另一個 Antigravity 帳號後，只要對它說：
> **「幫我看 `neko-japanese-n3` 最新進度，準備接棒下一課」**
> Agent 就會自動依 [`AGENTS.md`](AGENTS.md) 檢查 `git fetch`、`gh pr list` 與本表，立刻回報最新進度！

---

## 📌 最新交接紀錄（Latest Handoff）

| 日期（台北時間） | 分支 / PR | 執行摘要 | 給下一棒的接手建議 |
| :--- | :--- | :--- | :--- |
| **2026-12-31** | `fix/extras-css-and-ci-check` | 新增全離線 CSS 編譯工具 `scripts/build_utilities_css.py`，補齊番外篇 `js/extras.js` 漏掉的 8 個離線 Tailwind class（`bg-[#241910]`、`sm:h-56`、`sm:p-4`、`gap-3.5`、`space-y-3.5`、`space-y-0.5`、`pt-1`、`items-stretch`）並加上 `?v=6` 快取更新；同時將「離線 CSS 100% 覆蓋率檢查、番外篇圖檔檢查與禁殘留 `**` 星號檢查」正式納入 `scripts/verify_lessons.py` CI 門檻。 | **下一棒建議**：新增任何 UI class 時直接跑 `python3 scripts/build_utilities_css.py` 即可自動補齊；課次方面可直接認領 **Stage 0 下半場片假名（`L14`～`L20`）**！ |
| **2026-12-30** | `fix/simplify-extras-phrases` | 依使用者回饋大幅精簡「🎬 免五十音番外篇」：移除爸媽／女兒多角色劇本、創作者名稱與長段說明，改為輕鬆清爽的 **42 句日常＆日本旅行常用句**（每句僅留大字中文、日文點讀、可開關羅馬拼音／諧音與 1 行精簡提示）＋ 2 句秒懂問答範例，並加上 `?v=5` 快取更新。 | **下一棒建議**：可依下方認領表推進 **Stage 0 下半場片假名（`L14`～`L20`）**。 |
| **2026-12-30** | `feat/extra-daily-travel-talk` | 新增「🎬 免五十音番外篇」（`data/extras.js`、`js/extras.js`、`assets/extras/*.jpg`）：完全免解鎖、零五十音門檻即可直接開口，包含 **生活口語日常（3 集 18 句）**＋**日本親子旅行溝通大全（4 場景 24 句）**，共 42 句、即時中文快搜、羅馬拼音／諧音救急開關、⭐ 口袋收藏、⚡ 一秒救命點讀列與「📱 給日本店員看大字卡」視窗。 | **下一棒建議**：可持續依下方認領表推進 **Stage 0 下半場片假名（`L14`～`L20`）**，或依全家試玩回饋擴充番外篇新情境（例如：藥妝指定購物、動物園／遊樂園、看醫生等）。 |
| **2026-12-29** | `feat/kana-dojo-hiragana-13` | 完成模組化引擎重構、多成員切換（全家／爸／媽／女兒）、嚴格 80% 闖關解鎖＋家長預覽、104 個 MIT 平假名單音 MP3、80 字 AnimCJK 標準筆順、36 張 L02–L13 吉卜力水彩分鏡、L01–L13 完整平假名課程與「🥋 貓咪五十音道場」、CI 自動驗收與看板。 | **下一棒建議**：合併此 PR 後，從 `L14` 開始展開 **Stage 0 下半場「片假名（ア〜ン，第 14–24 課）」**！需同步在 `data/kana-master.js` 補入片假名字源資料與音檔對應（片假名單音可共用現有 104 個 MP3！）。 |

---

## 🗺️ Stage 0 任務認領總表

### 上半場：平假名全制霸（L01–L13）— ✅ 全部完成
| 課次 | 主題 | 資料檔 | 3 張水彩圖 | 狀態 |
| :---: | :--- | :--- | :---: | :---: |
| **L01** | あ行（あいうえお）＋貓咪的一天 | `data/lessons/L01.js` | `assets/lessons/L01/` | ✅ 已完成 |
| **L02** | か行（かきくけこ）＋早晚道安禮貌 | `data/lessons/L02.js` | `assets/lessons/L02/` | ✅ 已完成 |
| **L03** | さ行（さしすせそ）＋餐桌禮儀 | `data/lessons/L03.js` | `assets/lessons/L03/` | ✅ 已完成 |
| **L04** | た行（たちつてと）＋出門回家儀式 | `data/lessons/L04.js` | `assets/lessons/L04/` | ✅ 已完成 |
| **L05** | な行（なにぬねの）＋認識家人與貓咪 | `data/lessons/L05.js` | `assets/lessons/L05/` | ✅ 已完成 |
| **L06** | 綜合複習 ①（あ〜な行繪本尋寶＋易混淆） | `data/lessons/L06.js` | `assets/lessons/L06/` | ✅ 已完成 |
| **L07** | は行（はひふへほ）＋回應與小幫忙 | `data/lessons/L07.js` | `assets/lessons/L07/` | ✅ 已完成 |
| **L08** | ま行（まみむめも）＋道歉與沒關係 | `data/lessons/L08.js` | `assets/lessons/L08/` | ✅ 已完成 |
| **L09** | や・ら行＋心情與讚美 | `data/lessons/L09.js` | `assets/lessons/L09/` | ✅ 已完成 |
| **L10** | わ・を・ん（46清音集結）＋告別約定 | `data/lessons/L10.js` | `assets/lessons/L10/` | ✅ 已完成 |
| **L11** | 濁音＆半濁音（がざだばぱ音樂室） | `data/lessons/L11.js` | `assets/lessons/L11/` | ✅ 已完成 |
| **L12** | 長音・促音・拗音（っ・ゃゅょ節奏室） | `data/lessons/L12.js` | `assets/lessons/L12/` | ✅ 已完成 |
| **L13** | 平假名總通關劇場（6 頁純平假名繪本） | `data/lessons/L13.js` | `assets/lessons/L13/` | ✅ 已完成 |

---

### 下半場：片假名大冒險（L14–L24）— ⬜ 開放雙帳號平行認領！
> 提示：片假名發音與平假名完全相同，可直接重用 `assets/audio/*.mp3`；`animCJK` 也有完整片假名筆順！

| 課次 | 建議主題 | 建議分支名 | 狀態 |
| :---: | :--- | :--- | :---: |
| **L14** | 片假名 ア行・カ行（ア〜コ）＋甜點店點餐 | `feat/L14-katakana-a-ka` | ⬜ 待認領 |
| **L15** | 片假名 サ行・タ行（サ〜ト）＋水果與飲料 | `feat/L15-katakana-sa-ta` | ⬜ 待認領 |
| **L16** | 片假名 ナ行・ハ行（ナ〜ホ）＋公園與玩具 | `feat/L16-katakana-na-ha` | ⬜ 待認領 |
| **L17** | 片假名 マ行・ヤ行（マ〜ヨ）＋家中電器小物 | `feat/L17-katakana-ma-ya` | ⬜ 待認領 |
| **L18** | 片假名 ラ行・ワ行・ン＋超混淆 `シ/ツ` `ソ/ン` 特訓 | `feat/L18-katakana-ra-n` | ⬜ 待認領 |
| **L19** | 片假名濁音・半濁音・長音「ー」＋日本便利商店尋寶 | `feat/L19-katakana-long` | ⬜ 待認領 |
| **L20** | Stage 0 畢業大挑戰（平＋片假名混讀測驗） | `feat/L20-stage0-grad` | ⬜ 待認領 |

---

## 🧩 新增單課資料檔標準範本（`data/lessons/LXX.js`）

```js
window.NEKO_LESSONS = window.NEKO_LESSONS || [];
window.NEKO_LESSONS.push({
  id: 14,
  code: "L14",
  title: "第 14 課｜...",
  subtitle: "...",
  badge: "アイウエオ",
  type: "kana",
  kanaFocus: ["ア", "イ", "ウ", "エ", "オ"],
  coverImg: "assets/lessons/L14/scene1.jpg",
  stampTitle: "...",
  warmupIntro: "...",
  decodableWords: [
    // Track A: 100% 僅使用截至本課已學假名！
    { jp: "...", moras: [...], pitch: [...], romaji: "...", zhuyin: "...", zh: "...", emoji: "🍰", note: "..." }
  ],
  storyScenes: [
    // Track B: 3 張吉卜力水彩分鏡 (assets/lessons/L14/scene1.jpg ~ scene3.jpg)
  ],
  quiz: [
    // 至少 5 題，達 80% 過關解鎖下一課
  ]
});
```
