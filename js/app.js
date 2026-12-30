/**
 * 🐾 貓咪老師的日文小屋 — Main Modular Application Engine
 * Handles:
 *  - Home view (Stage 0 Hiragana L01–L13 strict-unlock map + Zero-to-N3 roadmap)
 *  - Multi-member switching (全家共學 / 爸爸 / 媽媽 / 女兒) & Parent Preview mode
 *  - 5-step Lesson flow (Cross-lesson SRS Warmup, Kana + Kanji Origin + AnimCJK Strokes,
 *    Track A 100% Decodable Words with hidden-Romaji peek, Track B Watercolor Story Theater
 *    with learned-kana highlighting, Strict 80% Unlock Quiz + Red Hanko Stamp)
 *  - Special labs for L06 (Confusables), L11 (Dakuten Lab), L12 (Rhythm Lab), L13 (6-page pure Hiragana storybook)
 */
(function () {
  let currentView = "home"; // home | lesson | dojo
  let activeLessonId = 1;
  let lessonStep = "warmup"; // warmup | kana | decode | story | quiz

  // Sub-states inside a lesson
  let warmupSlideIdx = 0;
  let srsWarmupItems = [];
  let srsWarmupIdx = 0;
  let srsWarmupDone = false;
  let srsWarmupFeedback = null;

  let selectedKanaIdx = 0;
  let peekedWords = {}; // { wordIdx: true }
  let storySceneIdx = 0;
  let storyChoicePicked = {}; // { sceneIdx: choiceIdx }
  let storybookPageIdx = 0;
  let storybookShowHint = false;

  // Quiz state
  let quizIdx = 0;
  let quizAnswers = [];
  let quizPeekedThisQ = false;
  let quizFeedback = null;
  let quizFinished = false;

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatCat(text) {
    const name = window.NekoStorage.getState().catName || "にゃん先生";
    return String(text || "")
      .replace(/\{CAT\}/g, name)
      .replace(/\{CAT_JP\}/g, name);
  }

  function getLessons() {
    return (window.NEKO_LESSONS || []).slice().sort((a, b) => a.id - b.id);
  }

  function getLesson(id) {
    return getLessons().find(l => l.id === id) || getLessons()[0];
  }

  function renderPitchHTML(moras, pitch) {
    if (!Array.isArray(moras) || !Array.isArray(pitch)) return "";
    return `<span class="pitch-wrap font-jp">${moras.map((m, i) => {
      if (m === " " || m === "・" || m === "、") return `<span class="px-1 text-[#9e8c76]">${esc(m)}</span>`;
      const cur = pitch[i] || 0;
      const next = i + 1 < pitch.length ? pitch[i + 1] : cur;
      const cls = cur === 1 ? (next === 0 && i + 1 < moras.length ? "high drop-right" : "high") : "low";
      return `<span class="pitch-mora ${cls}">${esc(m)}</span>`;
    }).join("")}</span>`;
  }

  /**
   * Highlight Hiragana already learned up to lessonId vs gently dim unlearned future kana.
   */
  function renderDualTrackJP(text, lessonId) {
    const known = window.KANA_MASTER.getCumulativeKanaUpTo(lessonId);
    let out = "";
    for (const ch of String(text || "")) {
      const code = ch.charCodeAt(0);
      const isHiragana = code >= 0x3041 && code <= 0x3096;
      if (!isHiragana) {
        out += esc(ch);
      } else if (known.has(ch)) {
        out += `<span class="kana-known" title="已學過的假名">${esc(ch)}</span>`;
      } else {
        out += `<span class="kana-future" title="未來課次會學到，今天先聽音跟讀！">${esc(ch)}</span>`;
      }
    }
    return out;
  }

  function renderParticles(type) {
    if (type === "petal") {
      return Array.from({ length: 9 }, (_, i) => {
        const left = 6 + i * 10.5;
        const dur = 7.5 + (i % 4) * 1.4;
        const delay = -(i * 1.1);
        return `<span class="petal" style="left:${left}%;--dur:${dur}s;--delay:${delay}s;"></span>`;
      }).join("");
    }
    if (type === "firefly") {
      return Array.from({ length: 10 }, (_, i) => {
        const left = 10 + i * 8.5;
        const top = 25 + (i % 4) * 16;
        const dur = 3.2 + (i % 3) * 1.1;
        const delay = -(i * 0.7);
        return `<span class="firefly" style="left:${left}%;top:${top}%;--dur:${dur}s;--delay:${delay}s;"></span>`;
      }).join("");
    }
    return Array.from({ length: 8 }, (_, i) => {
      const left = 10 + i * 11;
      const bottom = 8 + (i % 3) * 14;
      const size = 10 + (i % 3) * 6;
      const dur = 6 + (i % 3) * 1.8;
      const delay = -(i * 0.9);
      return `<span class="sun-mote" style="left:${left}%;bottom:${bottom}%;width:${size}px;height:${size}px;--dur:${dur}s;--delay:${delay}s;"></span>`;
    }).join("");
  }

  function showToast(msg) {
    const el = document.getElementById("app-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.add("hidden"), 3400);
  }

  // ==================== HEADER & GLOBAL UI ====================
  function renderHeader() {
    const st = window.NekoStorage.getState();
    const summary = window.NekoStorage.getMasterySummary();
    const activeMeta = window.NekoStorage.getActiveProfileMeta();

    const nameEl = document.getElementById("header-cat-name");
    if (nameEl) nameEl.textContent = st.catName;

    const stampPill = document.getElementById("header-stamp-count");
    if (stampPill) stampPill.textContent = `${summary.stampCount}/13 印章`;

    const previewBadge = document.getElementById("header-preview-badge");
    if (previewBadge) {
      if (st.parentPreview) previewBadge.classList.remove("hidden");
      else previewBadge.classList.add("hidden");
    }

    const speedBtn = document.getElementById("btn-speed");
    if (speedBtn) {
      speedBtn.textContent = st.slowMode ? "🐢 0.7x 慢速" : "🐇 1.0x 原速";
      speedBtn.className = st.slowMode
        ? "text-xs font-extrabold px-2.5 py-1.5 rounded-xl bg-amber-500 text-white shadow-sm transition"
        : "text-xs font-bold px-2.5 py-1.5 rounded-xl bg-[#f6eedc] text-[#2e241b] border border-[#decba8] hover:bg-amber-100 transition";
    }

    const profileBar = document.getElementById("profile-switcher");
    if (profileBar) {
      profileBar.innerHTML = window.NekoStorage.PROFILES.map(p => `
        <button onclick="window.NekoApp.switchProfile('${p.id}')"
          class="text-xs font-bold px-2.5 py-1 rounded-full transition whitespace-nowrap ${p.id === activeMeta.id
            ? "bg-[#c44d34] text-white shadow-sm"
            : "bg-white/80 text-[#5c4a38] hover:bg-amber-100 border border-[#e4d4b4]"}">
          ${p.emoji} ${p.label}
        </button>
      `).join("");
    }

    // Highlight active top nav button
    ["home", "extras", "dojo"].forEach(v => {
      const btn = document.getElementById(`nav-${v}`);
      if (!btn) return;
      if (currentView === v) {
        btn.classList.add("bg-[#2e241b]", "text-white");
        btn.classList.remove("bg-[#f6eedc]", "text-[#2e241b]");
      } else {
        btn.classList.remove("bg-[#2e241b]", "text-white");
        btn.classList.add("bg-[#f6eedc]", "text-[#2e241b]");
      }
    });
  }

  // ==================== HOME VIEW ====================
  function renderHome() {
    const main = document.getElementById("main-stage");
    const lessons = getLessons();
    const summary = window.NekoStorage.getMasterySummary();
    const member = window.NekoStorage.getMember();
    const profileMeta = window.NekoStorage.getActiveProfileMeta();
    const st = window.NekoStorage.getState();
    const nextLesson = getLesson(Math.min(13, member.unlockedLesson));
    const weakCount = window.NekoStorage.getWeakKanaList(10).length;

    main.innerHTML = `
      <div class="space-y-7 fade-in-up">
        <!-- Ghibli Veranda Hero -->
        <div class="relative rounded-3xl overflow-hidden border-2 border-[#decba8] ghibli-shadow">
          <div class="relative h-64 sm:h-72 overflow-hidden">
            <img src="assets/common/veranda.jpg" alt="貓咪老師的緣廊教室" class="w-full h-full object-cover animate-kenburns" />
            <div class="absolute inset-0 bg-gradient-to-t from-[#241910]/85 via-[#241910]/35 to-transparent"></div>
            <div class="absolute inset-0 pointer-events-none">${renderParticles("sun")}</div>
            <div class="absolute bottom-0 inset-x-0 p-5 sm:p-7 text-white">
              <div class="inline-flex items-center gap-2 text-xs font-extrabold px-3 py-1 rounded-full bg-amber-400/90 text-[#2e241b] mb-2">
                <span>🐾 貓咪五十音專精版</span>
                <span>｜</span>
                <span>雙軌學習・字源記憶・三段脫拐</span>
              </div>
              <h1 class="text-2xl sm:text-3xl font-extrabold leading-snug drop-shadow">
                歡迎 ${esc(profileMeta.emoji)} ${esc(profileMeta.label)}！和 ${esc(st.catName)} 把平假名練到一眼秒讀
              </h1>
              <p class="text-xs sm:text-sm text-amber-100 mt-1 max-w-2xl">
                認字拼讀只用已學假名、不靠硬背；生活劇場全彩水彩分鏡純聽說跟讀。每課測驗達 80% 蓋合格印章解鎖下一關！
              </p>
            </div>
          </div>

          <!-- Daily Mission Strip -->
          <div class="bg-[#fffcf5] p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div class="flex flex-wrap items-center gap-3">
              <div class="px-3.5 py-2 rounded-2xl bg-emerald-50 border border-emerald-200">
                <div class="text-[11px] font-bold text-emerald-800">今日建議進度</div>
                <div class="text-sm font-extrabold text-[#2e241b]">${esc(nextLesson.title)}</div>
              </div>
              <div class="px-3.5 py-2 rounded-2xl bg-amber-50 border border-amber-200">
                <div class="text-[11px] font-bold text-amber-800">無拼音認證進度</div>
                <div class="text-sm font-extrabold text-[#2e241b]">🏅 ${summary.certified} / ${summary.totalSeion} 清音</div>
              </div>
              ${weakCount > 0 ? `
                <div class="px-3.5 py-2 rounded-2xl bg-rose-50 border border-rose-200">
                  <div class="text-[11px] font-bold text-rose-700">道場錯題提醒</div>
                  <div class="text-sm font-extrabold text-rose-800">🔥 ${weakCount} 個假名待複習</div>
                </div>
              ` : ""}
            </div>
            <div class="flex flex-wrap gap-2.5 w-full md:w-auto">
              <button onclick="window.NekoApp.openLesson(${nextLesson.id})"
                class="flex-1 md:flex-none px-5 py-3 rounded-2xl bg-[#c44d34] text-white font-extrabold text-sm shadow hover:bg-[#ad3f27] transition">
                ▶️ 開始 ${nextLesson.code} 課程
              </button>
              <button onclick="window.NekoApp.openDojo()"
                class="flex-1 md:flex-none px-5 py-3 rounded-2xl bg-[#2e241b] text-amber-100 font-extrabold text-sm shadow hover:bg-[#463628] transition">
                🥋 進入五十音道場
              </button>
            </div>
          </div>
        </div>

        <!-- Zero-Kana Extra Episode Spotlight (Always Unlocked!) -->
        <section class="ghibli-paper rounded-3xl p-4 sm:p-5 ghibli-shadow flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div class="flex items-start gap-3">
            <img src="assets/extras/travel_transit.jpg" alt="貓咪旅行番外篇" class="w-28 rounded-2xl object-cover border-2 border-[#decba8] shrink-0" style="height:5rem;" />
            <div class="space-y-1">
              <div class="inline-flex items-center gap-1.5 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-amber-400 text-[#2e241b]">
                <span>🎬 免五十音番外篇</span>
                <span>・</span>
                <span>完全免解鎖直接看</span>
              </div>
              <h2 class="text-base sm:text-lg font-extrabold text-[#2e241b]">
                黑木太太風・家庭日常對話 × 日本親子旅行溝通大全（42 句）
              </h2>
              <p class="text-xs text-[#6e5c49]">
                還沒學完 50 音也能立刻開口！收錄居家餐桌吐槽、帶娃出門，加上日本點餐、買東西、問廁所＆「📱 給店員看大字卡」。
              </p>
            </div>
          </div>
          <div class="flex flex-wrap gap-2 w-full md:w-auto shrink-0">
            <button onclick="window.NekoApp.openExtras('daily')"
              class="flex-1 md:flex-none px-4 py-2.5 rounded-xl bg-[#c44d34] text-white text-xs font-extrabold shadow hover:bg-[#ad3f27] transition">
              🏡 居家日常（18 句）
            </button>
            <button onclick="window.NekoApp.openExtras('travel')"
              class="flex-1 md:flex-none px-4 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-extrabold shadow hover:bg-emerald-800 transition">
              ✈️ 日本旅行（24 句）
            </button>
          </div>
        </section>

        <!-- Stage 0 Hiragana L01-L13 Grid -->
        <section>
          <div class="flex flex-wrap items-end justify-between gap-2 mb-4">
            <div>
              <h2 class="text-xl sm:text-2xl font-extrabold text-[#2e241b]">🗺️ Stage 0 平假名全制霸破關地圖（第 1–13 課）</h2>
              <p class="text-xs sm:text-sm text-[#6e5c49] mt-0.5">
                每位成員獨立進度，通過本課測驗 ≥ 80% 即可蓋紅印章並解鎖下一課。
                ${st.parentPreview ? `<span class="font-extrabold text-amber-800">（🔑 目前已開啟家長預覽模式，全 13 課皆可自由瀏覽）</span>` : ""}
              </p>
            </div>
            <div class="text-xs font-extrabold text-emerald-800 bg-emerald-100 px-3 py-1.5 rounded-full">
              已獲得 ${summary.stampCount} / 13 枚合格印章
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            ${lessons.map(lesson => {
              const unlocked = window.NekoStorage.isLessonUnlocked(lesson.id);
              const stamp = member.stamps[String(lesson.id)];
              const isCurrent = lesson.id === member.unlockedLesson;
              const isPreviewOnly = st.parentPreview && lesson.id > member.unlockedLesson;
              return `
                <div class="ghibli-card rounded-3xl overflow-hidden flex flex-col transition ${unlocked ? "hover:-translate-y-0.5 hover:shadow-lg" : "opacity-80"} ${isCurrent ? "ring-2 ring-[#c44d34]" : ""}">
                  <div class="relative h-36 overflow-hidden bg-[#ede3cc]">
                    <img src="${esc(lesson.coverImg)}" alt="${esc(lesson.title)}" loading="lazy"
                      class="w-full h-full object-cover ${unlocked ? "" : "grayscale-[55%] brightness-75"}" />
                    <div class="absolute top-2.5 left-2.5 flex gap-1.5">
                      <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-[#2e241b]/85 text-amber-100">${lesson.code}</span>
                      <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-white/90 text-[#2e241b] font-jp">${esc(lesson.badge)}</span>
                    </div>
                    ${stamp ? `
                      <div class="absolute top-2 right-2 hanko-stamp w-14 h-14 text-[11px] font-extrabold leading-tight">
                        <span>合格</span>
                        <span>${stamp.bestScore}%</span>
                      </div>
                    ` : !unlocked ? `
                      <div class="absolute inset-0 bg-[#241910]/45 flex flex-col items-center justify-center text-white">
                        <div class="text-3xl">🔒</div>
                        <div class="text-xs font-bold mt-1 bg-black/50 px-2.5 py-0.5 rounded-full">完成第 ${lesson.id - 1} 課解鎖</div>
                      </div>
                    ` : isPreviewOnly ? `
                      <div class="absolute bottom-2 right-2 text-[11px] font-extrabold bg-amber-400 text-[#2e241b] px-2.5 py-0.5 rounded-full shadow">
                        🔑 家長預覽
                      </div>
                    ` : isCurrent ? `
                      <div class="absolute bottom-2 right-2 text-[11px] font-extrabold bg-[#c44d34] text-white px-2.5 py-0.5 rounded-full shadow">
                        ⭐ 當前關卡
                      </div>
                    ` : ""}
                  </div>
                  <div class="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <h3 class="font-extrabold text-base text-[#2e241b]">${esc(lesson.title)}</h3>
                      <p class="text-xs text-[#6e5c49] mt-1 line-clamp-2">${esc(lesson.subtitle)}</p>
                    </div>
                    ${unlocked ? `
                      <button onclick="window.NekoApp.openLesson(${lesson.id})"
                        class="w-full py-2.5 rounded-2xl font-extrabold text-sm transition ${stamp
                          ? "bg-emerald-50 text-emerald-900 border border-emerald-300 hover:bg-emerald-100"
                          : "bg-[#c44d34] text-white hover:bg-[#ad3f27]"}">
                        ${stamp ? "🔄 複習本課" : "🐾 進入上課"}
                      </button>
                    ` : `
                      <button disabled class="w-full py-2.5 rounded-2xl font-bold text-xs bg-[#efe8d8] text-[#8d7d69] cursor-not-allowed">
                        🔒 通過第 ${lesson.id - 1} 課測驗達 80% 即可解鎖
                      </button>
                    `}
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </section>

        <!-- Zero-to-N3 Long-Term Vision Map -->
        <section class="ghibli-paper rounded-3xl p-5 sm:p-6">
          <h2 class="text-lg sm:text-xl font-extrabold text-[#2e241b] mb-3">🌱 從零到 JLPT N3 完整冒險藍圖</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            ${(window.STAGES_DATA || []).map(s => `
              <div class="rounded-2xl p-3.5 border ${s.status === "live" ? "bg-emerald-50/90 border-emerald-300" : "bg-white/70 border-[#e4d4b4]"}">
                <div class="flex items-center justify-between text-xs font-extrabold">
                  <span class="${s.status === "live" ? "text-emerald-800" : "text-[#6e5c49]"}">${s.icon} ${esc(s.badge)}</span>
                  ${s.status === "live" ? `<span class="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px]">開放中</span>` : `<span class="text-[10px] text-[#8d7d69]">規劃中</span>`}
                </div>
                <div class="font-extrabold text-sm text-[#2e241b] mt-1">${esc(s.title)}</div>
                <p class="text-[11px] text-[#6e5c49] mt-1 leading-relaxed">${esc(s.goal)}</p>
              </div>
            `).join("")}
          </div>
        </section>
      </div>
    `;
  }

  // ==================== LESSON VIEW ====================
  function openLesson(id) {
    if (!window.NekoStorage.isLessonUnlocked(id)) {
      showToast(`🔒 請先通過第 ${id - 1} 課測驗達 80% 解鎖喔！`);
      return;
    }
    window.NekoAudio.stopAll();
    activeLessonId = id;
    currentView = "lesson";
    lessonStep = "warmup";
    warmupSlideIdx = 0;
    selectedKanaIdx = 0;
    peekedWords = {};
    storySceneIdx = 0;
    storyChoicePicked = {};
    storybookPageIdx = 0;
    storybookShowHint = false;
    resetQuizState();
    buildSrsWarmup(id);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function buildSrsWarmup(lessonId) {
    srsWarmupIdx = 0;
    srsWarmupDone = false;
    srsWarmupFeedback = null;
    if (lessonId <= 1) {
      srsWarmupItems = [];
      return;
    }
    // Pull 4 prior kana weighted heavily toward missed/weak ones!
    const priorSet = window.KANA_MASTER.getCumulativeKanaUpTo(lessonId - 1);
    const pool = Array.from(priorSet).filter(ch => window.KANA_MASTER.map[ch]);
    const picked = window.NekoStorage.pickWeightedKana(pool, Math.min(4, pool.length));
    srsWarmupItems = picked.map(ch => {
      const distractors = pool.filter(x => x !== ch).sort(() => Math.random() - 0.5).slice(0, 3);
      const options = [ch].concat(distractors).sort(() => Math.random() - 0.5);
      return { ch, options, answer: options.indexOf(ch) };
    });
  }

  function resetQuizState() {
    quizIdx = 0;
    quizAnswers = [];
    quizPeekedThisQ = false;
    quizFeedback = null;
    quizFinished = false;
  }

  function renderLesson() {
    const main = document.getElementById("main-stage");
    const lesson = getLesson(activeLessonId);
    const member = window.NekoStorage.getMember();
    const stamp = member.stamps[String(lesson.id)];

    const kanaTabTitle =
      lesson.type === "review" ? "⚔️ 易混淆特訓" :
      lesson.type === "dakuten" ? "🥁 清濁音樂室" :
      lesson.type === "combo" ? "🎵 節奏實驗室" :
      lesson.type === "graduation" ? "📖 純平假名繪本" :
      "✍️ 字源＋描紅";

    const steps = [
      { id: "warmup", label: lesson.id === 1 ? "1. 緣廊暖身" : "1. 錯題暖身" },
      { id: "kana", label: `2. ${kanaTabTitle}` },
      { id: "decode", label: "3. 純假名拼讀" },
      { id: "story", label: "4. 生活小劇場" },
      { id: "quiz", label: "5. 通關測驗" }
    ];

    main.innerHTML = `
      <div class="space-y-5 fade-in-up">
        <!-- Lesson Top Bar -->
        <div class="ghibli-paper rounded-3xl p-4 sm:p-5">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <button onclick="window.NekoApp.openHome()" class="px-3 py-2 rounded-xl bg-white border border-[#decba8] text-xs font-extrabold text-[#2e241b] hover:bg-amber-50">
                ← 回地圖
              </button>
              <div>
                <div class="flex items-center gap-2">
                  <span class="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#c44d34] text-white">${lesson.code}</span>
                  <h2 class="text-lg sm:text-xl font-extrabold text-[#2e241b]">${esc(lesson.title)}</h2>
                </div>
                <p class="text-xs text-[#6e5c49] mt-0.5">${esc(lesson.subtitle)}</p>
              </div>
            </div>
            ${stamp ? `<span class="text-xs font-extrabold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">💮 已通關（最高 ${stamp.bestScore}%）</span>` : `<span class="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-900">🎯 測驗 ≥ 80% 解鎖下一課</span>`}
          </div>

          <!-- 5-Step Navigation Strip -->
          <div class="mt-4 flex gap-2 overflow-x-auto no-scrollbar pb-1">
            ${steps.map(s => `
              <button onclick="window.NekoApp.setLessonStep('${s.id}')"
                class="shrink-0 px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-extrabold border-2 transition ${lessonStep === s.id
                  ? "bg-[#2e241b] text-white border-[#2e241b] shadow"
                  : "bg-white/90 text-[#5c4a38] border-[#decba8] hover:border-[#c44d34]"}">
                ${s.label}
              </button>
            `).join("")}
          </div>
        </div>

        <!-- Step Content -->
        <div id="lesson-body"></div>
      </div>
    `;

    const body = main.querySelector("#lesson-body");
    if (lessonStep === "warmup") renderStepWarmup(body, lesson);
    else if (lessonStep === "kana") renderStepKana(body, lesson);
    else if (lessonStep === "decode") renderStepDecode(body, lesson);
    else if (lessonStep === "story") renderStepStory(body, lesson);
    else renderStepQuiz(body, lesson);
  }

  // ---------- STEP 1: WARMUP ----------
  function renderStepWarmup(body, lesson) {
    // L01 keeps the beloved 3-slide Ghibli veranda intro
    if (lesson.id === 1 && Array.isArray(lesson.warmupScenes)) {
      const sc = lesson.warmupScenes[warmupSlideIdx];
      body.innerHTML = `
        <div class="ghibli-card rounded-3xl overflow-hidden ghibli-shadow">
          <div class="relative h-64 sm:h-80 overflow-hidden">
            <img src="assets/common/veranda.jpg" alt="緣廊" class="w-full h-full object-cover animate-kenburns" />
            <div class="absolute inset-0 bg-gradient-to-t from-[#241910]/80 via-[#241910]/20 to-transparent"></div>
            <div class="absolute inset-0 pointer-events-none">${renderParticles("sun")}</div>

            ${sc.overlay === "three_scripts" ? `
              <div class="absolute top-4 inset-x-4 grid grid-cols-3 gap-2 max-w-2xl mx-auto">
                <div class="bg-[#fffcf5]/95 rounded-2xl p-3 text-center border border-[#decba8] shadow">
                  <div class="font-jp text-2xl font-black text-[#c44d34]">あいう</div>
                  <div class="text-xs font-extrabold mt-0.5">平假名</div>
                  <div class="text-[10px] text-[#6e5c49]">漢字草書變來！</div>
                </div>
                <div class="bg-[#fffcf5]/95 rounded-2xl p-3 text-center border border-[#decba8] shadow">
                  <div class="font-jp text-2xl font-black text-amber-700">アイウ</div>
                  <div class="text-xs font-extrabold mt-0.5">片假名</div>
                  <div class="text-[10px] text-[#6e5c49]">甜點外來語常用</div>
                </div>
                <div class="bg-[#fffcf5]/95 rounded-2xl p-3 text-center border border-[#decba8] shadow">
                  <div class="font-jp text-2xl font-black text-emerald-700">山・花・猫</div>
                  <div class="text-xs font-extrabold mt-0.5">漢字</div>
                  <div class="text-[10px] text-[#6e5c49]">台灣人天生外掛！</div>
                </div>
              </div>
            ` : sc.overlay === "today_mission" ? `
              <div class="absolute top-4 inset-x-4 max-w-xl mx-auto bg-[#fffcf5]/95 rounded-2xl p-3.5 border border-[#decba8] shadow">
                <div class="text-xs font-extrabold text-emerald-800 mb-1">✨ 雙軌不死背學習法</div>
                <div class="grid grid-cols-2 gap-2 text-xs">
                  <div class="bg-emerald-50 rounded-xl p-2 border border-emerald-200">
                    <b>📖 認字拼讀軌</b><br>100% 只用已學假名拼真單字（あい・いえ・あお）
                  </div>
                  <div class="bg-amber-50 rounded-xl p-2 border border-amber-200">
                    <b>🎧 生活聽說軌</b><br>用耳朵跟讀問候語旋律，不強迫認未學字！
                  </div>
                </div>
              </div>
            ` : ""}

            <div class="absolute bottom-3 left-4 right-4 flex justify-between items-center">
              <div class="flex gap-1.5">
                ${lesson.warmupScenes.map((_, i) => `
                  <button onclick="window.NekoApp.setWarmupSlide(${i})" class="h-2.5 rounded-full transition ${i === warmupSlideIdx ? "w-7 bg-amber-300" : "w-2.5 bg-white/60"}"></button>
                `).join("")}
              </div>
              <button onclick="window.NekoAudio.speak('${esc(sc.jp)}')" class="px-3.5 py-1.5 rounded-full bg-white/90 text-[#2e241b] text-xs font-extrabold shadow hover:bg-amber-100">
                🔊 聽{CAT}唸這句
              </button>
            </div>
          </div>

          <div class="p-5 sm:p-6 space-y-3">
            <div class="font-jp text-lg font-extrabold text-[#2e241b]">${esc(sc.jp)}</div>
            <div class="text-xs text-[#8d7d69]">${esc(sc.romaji)}</div>
            <p class="text-sm sm:text-base text-[#2e241b] leading-relaxed bg-[#f6eedc] p-3.5 rounded-2xl border border-[#e4d4b4]">
              🐱 <b>${esc(window.NekoStorage.getState().catName)}：</b>${esc(sc.zh)}
            </p>
            <div class="flex justify-between items-center pt-2">
              <button ${warmupSlideIdx === 0 ? "disabled" : ""} onclick="window.NekoApp.setWarmupSlide(${warmupSlideIdx - 1})"
                class="px-4 py-2 rounded-xl border border-[#decba8] text-xs font-bold ${warmupSlideIdx === 0 ? "opacity-40 cursor-not-allowed" : "hover:bg-amber-50"}">
                ← 上一頁
              </button>
              ${warmupSlideIdx < lesson.warmupScenes.length - 1 ? `
                <button onclick="window.NekoApp.setWarmupSlide(${warmupSlideIdx + 1})" class="px-5 py-2.5 rounded-xl bg-[#c44d34] text-white text-sm font-extrabold hover:bg-[#ad3f27]">
                  下一頁 →
                </button>
              ` : `
                <button onclick="window.NekoApp.setLessonStep('kana')" class="px-5 py-2.5 rounded-xl bg-emerald-700 text-white text-sm font-extrabold hover:bg-emerald-800 shadow">
                  進入第 2 步：學「あ行」漢字字源 →
                </button>
              `}
            </div>
          </div>
        </div>
      `;
      body.innerHTML = formatCat(body.innerHTML);
      return;
    }

    // L02-L13: Automatic Cross-Lesson SRS Weak-Kana Warmup!
    if (srsWarmupDone || !srsWarmupItems.length) {
      body.innerHTML = `
        <div class="ghibli-card rounded-3xl p-6 sm:p-8 text-center space-y-4 max-w-2xl mx-auto">
          <img src="${esc(lesson.coverImg)}" alt="${esc(lesson.title)}" class="w-full h-48 object-cover rounded-2xl border border-[#decba8]" />
          <div class="text-3xl">🌟</div>
          <h3 class="text-xl font-extrabold text-[#2e241b]">暖身抽考完成！準備學習 ${lesson.code} 囉</h3>
          <p class="text-sm text-[#6e5c49]">${esc(formatCat(lesson.warmupIntro))}</p>
          <button onclick="window.NekoApp.setLessonStep('kana')" class="px-6 py-3 rounded-2xl bg-[#c44d34] text-white font-extrabold shadow hover:bg-[#ad3f27]">
            進入第 2 步：開始今日核心學習 →
          </button>
        </div>
      `;
      return;
    }

    const item = srsWarmupItems[srsWarmupIdx];
    const info = window.KANA_MASTER.map[item.ch];

    body.innerHTML = `
      <div class="ghibli-card rounded-3xl p-6 sm:p-7 max-w-2xl mx-auto space-y-5">
        <div class="bg-[#f6eedc] rounded-2xl p-4 border border-[#e4d4b4] flex items-start gap-3">
          <img src="assets/common/avatar.jpg" alt="貓咪老師" class="w-12 h-12 rounded-full border-2 border-[#c44d34] shrink-0 object-cover" />
          <div class="text-sm text-[#2e241b] leading-relaxed">
            <div class="text-xs font-extrabold text-[#c44d34] mb-0.5">🔥 跨課溫故知新暖身（優先抽考舊假名與易錯字）</div>
            ${esc(formatCat(lesson.warmupIntro))}
          </div>
        </div>

        <div class="flex items-center justify-between text-xs font-bold text-[#6e5c49]">
          <span>暖身抽考第 ${srsWarmupIdx + 1} / ${srsWarmupItems.length} 題（無羅馬拼音！）</span>
          <button onclick="window.NekoApp.skipSrsWarmup()" class="underline hover:text-[#c44d34]">略過暖身直接學新課 →</button>
        </div>

        <div class="rounded-3xl border-2 border-[#decba8] bg-[#fffdf8] p-5 text-center">
          <p class="text-sm font-bold text-[#6e5c49] mb-3">聽發音，從先前學過的假名裡選出正確的字！</p>
          <button onclick="window.NekoAudio.speak('${item.ch}')" class="px-5 py-3 rounded-2xl bg-[#c44d34] text-white font-extrabold shadow hover:bg-[#ad3f27]">
            🔊 播放舊假名發音
          </button>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          ${item.options.map((opt, idx) => {
            let cls = "bg-[#fffcf5] border-[#decba8] hover:border-[#c44d34] hover:bg-amber-50";
            if (srsWarmupFeedback) {
              if (idx === item.answer) cls = "bg-emerald-50 border-emerald-500 ring-2 ring-emerald-300";
              else if (idx === srsWarmupFeedback.picked) cls = "bg-rose-50 border-rose-400";
              else cls = "opacity-55 border-stone-200";
            }
            return `
              <button ${srsWarmupFeedback ? "disabled" : ""} onclick="window.NekoApp.answerSrsWarmup(${idx})"
                class="p-4 rounded-2xl border-2 text-center transition ${cls}">
                <div class="font-jp text-5xl font-black text-[#2e241b]">${opt}</div>
              </button>
            `;
          }).join("")}
        </div>

        ${srsWarmupFeedback ? `
          <div class="flex items-center justify-between gap-3 pt-2 border-t border-[#e4d4b4]">
            <div class="text-sm font-bold ${srsWarmupFeedback.right ? "text-emerald-800" : "text-rose-700"}">
              ${srsWarmupFeedback.right ? "✅ 秒殺記憶力！" : `💡 正確是「${item.ch} (${esc(info.romaji)})」${info.kanjiOrigin ? `— 來自「${info.kanjiOrigin.kanji}」` : ""}，已加入重點複習！`}
            </div>
            <button onclick="window.NekoApp.nextSrsWarmup()" class="px-4 py-2 rounded-xl bg-[#2e241b] text-white text-xs font-extrabold">
              ${srsWarmupIdx + 1 < srsWarmupItems.length ? "下一題 →" : "完成暖身 →"}
            </button>
          </div>
        ` : ""}
      </div>
    `;

    if (!srsWarmupFeedback && window.NekoStorage.getState().autoVoice) {
      setTimeout(() => window.NekoAudio.speak(item.ch), 200);
    }
  }

  // ---------- STEP 2: KANA LAB / SPECIAL LABS ----------
  function renderStepKana(body, lesson) {
    if (lesson.type === "review") {
      renderReviewConfusablesLab(body, lesson);
      return;
    }
    if (lesson.type === "dakuten") {
      renderDakutenLab(body, lesson);
      return;
    }
    if (lesson.type === "combo") {
      renderRhythmLab(body, lesson);
      return;
    }
    if (lesson.type === "graduation") {
      renderStorybookLab(body, lesson);
      return;
    }

    // Standard Kana Lab (L01-L05, L07-L10): Kanji Origin + Zhuyin + AnimCJK Strokes + Tracing
    const chars = lesson.kanaFocus || ["あ"];
    if (selectedKanaIdx >= chars.length) selectedKanaIdx = 0;
    const ch = chars[selectedKanaIdx];
    const info = window.KANA_MASTER.map[ch];
    const stat = window.NekoStorage.getKanaStat(ch);
    const traceCnt = window.NekoStorage.getTracingCount(ch);
    const relatedPairs = window.KANA_MASTER.confusables.filter(
      p => p.pair.includes(ch) && p.minLesson <= lesson.id
    );

    body.innerHTML = `
      <div class="space-y-4">
        <!-- Kana Selector Pills -->
        <div class="flex flex-wrap justify-center gap-2">
          ${chars.map((c, idx) => {
            const cInfo = window.KANA_MASTER.map[c];
            const cStat = window.NekoStorage.getKanaStat(c);
            return `
              <button onclick="window.NekoApp.selectKana(${idx})"
                class="px-4 py-2.5 rounded-2xl border-2 transition flex items-center gap-2 ${idx === selectedKanaIdx
                  ? "bg-[#c44d34] text-white border-[#a33b25] shadow-md scale-105"
                  : "bg-[#fffcf5] text-[#2e241b] border-[#decba8] hover:border-[#c44d34]"}">
                <span class="font-jp text-2xl font-black">${c}</span>
                <span class="text-xs font-bold opacity-90">${esc(cInfo.romaji)}</span>
                ${cStat.certified ? `<span class="text-xs">🏅</span>` : ""}
              </button>
            `;
          }).join("")}
        </div>

        <!-- Main Split Panel -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <!-- Left: Kanji Origin + Sound + Mnemonic -->
          <div class="lg:col-span-7 ghibli-card rounded-3xl p-5 sm:p-6 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div class="flex items-center gap-4">
                <div class="font-jp text-7xl font-black text-[#2e241b] leading-none bg-[#f6eedc] px-4 py-2 rounded-2xl border border-[#decba8]">${ch}</div>
                <div>
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="px-3 py-1 rounded-full bg-[#c44d34] text-white font-extrabold text-base">${esc(info.romaji)}</span>
                    <span class="px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs">注音：${esc(info.zhuyin)}</span>
                    ${stat.certified ? `<span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">🏅 無拼音認證</span>` : ""}
                  </div>
                  <div class="text-xs text-[#6e5c49] mt-1.5">中文近似音：${esc(info.zhSound)}</div>
                </div>
              </div>
              <button onclick="window.NekoAudio.speak('${ch}')" class="px-4 py-3 rounded-2xl bg-emerald-700 text-white font-extrabold text-sm shadow hover:bg-emerald-800 transition">
                🔊 聽標準單音
              </button>
            </div>

            <!-- Man'yōgana Kanji Origin Highlight Card -->
            ${info.kanjiOrigin ? `
              <div class="rounded-2xl bg-gradient-to-r from-amber-50 to-[#fff9ea] border-2 border-amber-300 p-4">
                <div class="flex items-center gap-3">
                  <div class="shrink-0 flex items-center gap-2 bg-white px-3.5 py-2 rounded-2xl border border-amber-200 shadow-sm">
                    <span class="font-serif-jp text-3xl font-black text-amber-900">${info.kanjiOrigin.kanji}</span>
                    <span class="text-amber-600 font-black">→</span>
                    <span class="font-jp text-3xl font-black text-[#c44d34]">${ch}</span>
                  </div>
                  <div>
                    <div class="text-xs font-extrabold text-amber-900">📜 漢字草書字源秒記（台灣人最強外掛！）</div>
                    <div class="text-xs text-[#6e5c49] mt-0.5">${esc(info.kanjiOrigin.evolution)}</div>
                  </div>
                </div>
                <p class="text-sm text-[#2e241b] mt-2.5 leading-relaxed">${esc(info.kanjiOrigin.tip)}</p>
              </div>
            ` : ""}

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="rounded-2xl bg-[#f8f2e4] border border-[#e4d4b4] p-3.5 text-sm">
                <div class="text-xs font-extrabold text-[#c44d34] mb-1">🎨 繪本圖像聯想</div>
                <p class="text-[#2e241b] leading-relaxed">${esc(info.mnemonic)}</p>
              </div>
              <div class="rounded-2xl bg-[#f0f7f2] border border-emerald-200 p-3.5 text-sm">
                <div class="text-xs font-extrabold text-emerald-800 mb-1">👄 發音口型提醒</div>
                <p class="text-[#2e241b] leading-relaxed">${esc(info.mouth)}</p>
              </div>
            </div>

            ${relatedPairs.length ? `
              <div class="rounded-2xl bg-rose-50 border border-rose-200 p-3.5 text-xs sm:text-sm space-y-1.5">
                <div class="font-extrabold text-rose-800">⚠️ 順便認清「易混淆雙胞胎」：</div>
                ${relatedPairs.map(p => `<div><b>${p.pair.join(" vs ")}</b>：${esc(p.tip)}</div>`).join("")}
              </div>
            ` : ""}
          </div>

          <!-- Right: AnimCJK Stroke Animation & Tracing Canvas -->
          <div class="lg:col-span-5 ghibli-card rounded-3xl p-5 space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <!-- Standard AnimCJK Stroke Order -->
              <div class="text-center space-y-2">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-extrabold text-[#2e241b]">✏️ 標準筆順動畫（AnimCJK）</span>
                  <button onclick="window.NekoApp.replayStroke()" class="text-xs font-extrabold px-3 py-1 rounded-xl bg-[#2e241b] text-white hover:bg-[#463628]">
                    ▶️ 重播筆順
                  </button>
                </div>
                <div class="flex justify-center">
                  <svg id="lesson-stroke-svg" viewBox="0 0 1024 1024" class="w-44 h-44 bg-[#fffcf5] border-2 border-[#decba8] rounded-2xl"></svg>
                </div>
              </div>

              <!-- Lightweight Tracing Board -->
              <div class="text-center space-y-2 pt-3 border-t border-[#e4d4b4]">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-extrabold text-[#2e241b]">🖌️ 動手描紅板 <span id="trace-cnt-badge" class="text-emerald-700">（已練 ${traceCnt} 次）</span></span>
                  <div class="flex gap-1.5">
                    <button onclick="window.NekoApp.toggleTraceGuide()" class="text-[11px] font-bold px-2 py-1 rounded-lg bg-[#f6eedc] border border-[#decba8]">底圖開關</button>
                    <button onclick="window.NekoStrokes.clearCanvas()" class="text-[11px] font-bold px-2 py-1 rounded-lg bg-[#f6eedc] border border-[#decba8]">清除</button>
                  </div>
                </div>
                <div class="relative mx-auto w-56 h-56 rounded-2xl border-2 border-[#decba8] bg-[#fffcf5] overflow-hidden select-none">
                  <svg id="trace-guide-svg" viewBox="0 0 1024 1024" class="absolute inset-0 w-full h-full pointer-events-none"></svg>
                  <canvas id="trace-canvas" class="relative z-10 w-full h-full"></canvas>
                </div>
                <div class="flex justify-center items-center gap-2">
                  ${["#2e241b", "#c44d34", "#2e6f54", "#2a5d9e"].map(col => `
                    <button onclick="window.NekoStrokes.setBrushColor('${col}')" class="w-6 h-6 rounded-full border-2 border-white shadow" style="background:${col}"></button>
                  `).join("")}
                  <button onclick="window.NekoApp.finishTracing('${ch}')" class="ml-2 px-3.5 py-1.5 rounded-xl bg-emerald-700 text-white text-xs font-extrabold hover:bg-emerald-800">
                    ✅ 寫好了！
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom Action -->
        <div class="flex justify-between items-center">
          <button ${selectedKanaIdx === 0 ? "disabled" : ""} onclick="window.NekoApp.selectKana(${selectedKanaIdx - 1})"
            class="px-4 py-2.5 rounded-xl border border-[#decba8] bg-white text-xs font-bold ${selectedKanaIdx === 0 ? "opacity-40 cursor-not-allowed" : "hover:bg-amber-50"}">
            ← 上一個假名
          </button>
          ${selectedKanaIdx < chars.length - 1 ? `
            <button onclick="window.NekoApp.selectKana(${selectedKanaIdx + 1})" class="px-5 py-2.5 rounded-xl bg-[#c44d34] text-white text-sm font-extrabold hover:bg-[#ad3f27]">
              學下一個「${chars[selectedKanaIdx + 1]}」 →
            </button>
          ` : `
            <button onclick="window.NekoApp.setLessonStep('decode')" class="px-5 py-2.5 rounded-xl bg-emerald-700 text-white text-sm font-extrabold hover:bg-emerald-800 shadow">
              進入第 3 步：100% 純假名拼讀工坊 →
            </button>
          `}
        </div>
      </div>
    `;

    // Initialize SVG stroke animation & tracing canvas
    setTimeout(() => {
      window.NekoStrokes.renderStrokeSvg(document.getElementById("lesson-stroke-svg"), ch, true);
      window.NekoStrokes.bindTracingCanvas(
        document.getElementById("trace-canvas"),
        document.getElementById("trace-guide-svg"),
        ch
      );
      if (window.NekoStorage.getState().autoVoice) window.NekoAudio.speak(ch);
    }, 50);
  }

  // Special Lab for L06 (Confusables)
  function renderReviewConfusablesLab(body, lesson) {
    const pairs = window.KANA_MASTER.confusables.filter(p => (lesson.reviewConfusables || []).includes(p.id));
    body.innerHTML = `
      <div class="space-y-4">
        <div class="ghibli-paper rounded-3xl p-5">
          <h3 class="text-lg font-extrabold text-[#2e241b]">⚔️ あ〜な行「易混淆雙胞胎」總圖鑑</h3>
          <p class="text-xs sm:text-sm text-[#6e5c49] mt-1">點任一個假名馬上聽標準發音，對照漢字字源一次把前半場最常搞混的字通通分清楚！</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${pairs.map(p => `
            <div class="ghibli-card rounded-3xl p-5 space-y-3">
              <div class="text-xs font-extrabold text-rose-800 bg-rose-50 inline-block px-3 py-1 rounded-full">${esc(p.title)}</div>
              <div class="grid grid-cols-2 gap-3">
                ${p.pair.map(ch => {
                  const info = window.KANA_MASTER.map[ch];
                  return `
                    <button onclick="window.NekoAudio.speak('${ch}')" class="p-3.5 rounded-2xl bg-[#f8f2e4] border border-[#decba8] hover:border-[#c44d34] text-center transition">
                      <div class="font-jp text-5xl font-black text-[#2e241b]">${ch}</div>
                      <div class="text-xs font-extrabold text-[#c44d34] mt-1">🔊 ${esc(info.romaji)}（${esc(info.zhuyin)}）</div>
                      <div class="text-[11px] text-[#6e5c49]">字源：${info.kanjiOrigin.kanji}</div>
                    </button>
                  `;
                }).join("")}
              </div>
              <p class="text-xs sm:text-sm text-[#2e241b] bg-amber-50 p-3 rounded-xl border border-amber-200">💡 ${esc(p.tip)}</p>
            </div>
          `).join("")}
        </div>
        <div class="flex justify-end">
          <button onclick="window.NekoApp.setLessonStep('decode')" class="px-5 py-2.5 rounded-xl bg-emerald-700 text-white text-sm font-extrabold shadow hover:bg-emerald-800">
            進入第 3 步：あ〜な行尋寶短語拼讀 →
          </button>
        </div>
      </div>
    `;
  }

  // Special Lab for L11 (Dakuten & Handakuten Sound Lab)
  function renderDakutenLab(body, lesson) {
    const groups = (lesson.specialLab && lesson.specialLab.groups) || [];
    body.innerHTML = `
      <div class="space-y-4">
        <div class="ghibli-paper rounded-3xl p-5">
          <h3 class="text-lg font-extrabold text-[#2e241b]">🥁 清音 vs 濁音「゛」・半濁音「゜」聲音實驗室</h3>
          <p class="text-xs sm:text-sm text-[#6e5c49] mt-1">點左邊清音、再點右邊濁音，把手輕放在喉嚨上感受聲音變渾厚或彈跳的神奇差別！</p>
        </div>
        ${groups.map(g => `
          <div class="ghibli-card rounded-3xl p-5 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h4 class="font-extrabold text-base text-[#c44d34]">${esc(g.title)}</h4>
              <div class="flex items-center gap-2 text-xs font-bold">
                <button onclick="window.NekoAudio.speak('${g.wordContrast.a.jp}')" class="px-3 py-1 rounded-full bg-[#f6eedc] border border-[#decba8] hover:bg-amber-100">
                  🔊 ${g.wordContrast.a.jp}（${g.wordContrast.a.zh}）
                </button>
                <span class="text-[#6e5c49]">vs</span>
                <button onclick="window.NekoAudio.speak('${g.wordContrast.b.jp}')" class="px-3 py-1 rounded-full bg-amber-100 border border-amber-300 hover:bg-amber-200">
                  🔊 ${g.wordContrast.b.jp}（${g.wordContrast.b.zh}）
                </button>
              </div>
            </div>
            <p class="text-xs text-[#6e5c49]">${esc(g.rule)}</p>
            <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              ${g.pairs.map(([a, b]) => {
                const ia = window.KANA_MASTER.map[a];
                const ib = window.KANA_MASTER.map[b];
                return `
                  <div class="rounded-2xl bg-[#fbf6ea] border border-[#e4d4b4] p-2.5 flex items-center justify-around">
                    <button onclick="window.NekoAudio.speak('${a}')" class="text-center hover:scale-110 transition">
                      <div class="font-jp text-2xl font-bold text-[#6e5c49]">${a}</div>
                      <div class="text-[10px] text-[#8d7d69]">${esc(ia.romaji)}</div>
                    </button>
                    <span class="text-amber-600 font-black">→</span>
                    <button onclick="window.NekoAudio.speak('${b}')" class="text-center hover:scale-110 transition">
                      <div class="font-jp text-3xl font-black text-[#c44d34]">${b}</div>
                      <div class="text-[10px] font-extrabold text-[#2e241b]">${esc(ib.romaji)}</div>
                    </button>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        `).join("")}
        <div class="flex justify-end">
          <button onclick="window.NekoApp.setLessonStep('decode')" class="px-5 py-2.5 rounded-xl bg-emerald-700 text-white text-sm font-extrabold shadow hover:bg-emerald-800">
            進入第 3 步：濁音真單字拼讀工坊 →
          </button>
        </div>
      </div>
    `;
  }

  // Special Lab for L12 (Sokuon / Chouon / Yoon Rhythm Lab)
  function renderRhythmLab(body, lesson) {
    const sections = (lesson.specialLab && lesson.specialLab.sections) || [];
    body.innerHTML = `
      <div class="space-y-4">
        <div class="ghibli-paper rounded-3xl p-5">
          <h3 class="text-lg font-extrabold text-[#2e241b]">🎵 日文節奏魔法實驗室：促音「っ」・長音・拗音「ゃゅょ」</h3>
          <p class="text-xs sm:text-sm text-[#6e5c49] mt-1">點擊按鈕聽聽看「多停一拍、拉長一拍、合體一拍」怎麼讓單字意思完全變身！</p>
        </div>
        ${sections.map(sec => `
          <div class="ghibli-card rounded-3xl p-5 space-y-3">
            <h4 class="font-extrabold text-base text-[#c44d34]">${esc(sec.title)}</h4>
            <p class="text-xs sm:text-sm text-[#6e5c49]">${esc(sec.rule)}</p>
            ${sec.pairs ? `
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                ${sec.pairs.map(p => `
                  <div class="rounded-2xl bg-[#fbf6ea] border border-[#e4d4b4] p-3.5 space-y-2">
                    <button onclick="window.NekoAudio.speak('${p.a.jp}')" class="w-full text-left p-2.5 rounded-xl bg-white border border-[#decba8] hover:border-[#c44d34]">
                      <div class="font-jp text-2xl font-black text-[#2e241b]">🔊 ${p.a.jp}</div>
                      <div class="text-[11px] text-[#6e5c49]">${esc(p.a.romaji)} ＝ <b>${esc(p.a.zh)}</b></div>
                    </button>
                    <button onclick="window.NekoAudio.speak('${p.b.jp}')" class="w-full text-left p-2.5 rounded-xl bg-amber-50 border border-amber-300 hover:border-[#c44d34]">
                      <div class="font-jp text-2xl font-black text-[#c44d34]">🔊 ${p.b.jp}</div>
                      <div class="text-[11px] text-[#6e5c49]">${esc(p.b.romaji)} ＝ <b>${esc(p.b.zh)}</b></div>
                    </button>
                  </div>
                `).join("")}
              </div>
            ` : ""}
            ${sec.combos ? `
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                ${sec.combos.map(c => `
                  <button onclick="window.NekoAudio.speak('${c.res}')" class="p-3 rounded-2xl bg-[#fbf6ea] border border-[#decba8] hover:border-[#c44d34] hover:bg-amber-50 text-center transition">
                    <div class="text-xs text-[#6e5c49] font-jp">${c.a} ＋ ${c.b} ＝</div>
                    <div class="font-jp text-3xl font-black text-[#c44d34] my-0.5">🔊 ${c.res}</div>
                    <div class="text-xs font-extrabold text-[#2e241b]">${esc(c.romaji)}</div>
                  </button>
                `).join("")}
              </div>
            ` : ""}
          </div>
        `).join("")}
        <div class="flex justify-end">
          <button onclick="window.NekoApp.setLessonStep('decode')" class="px-5 py-2.5 rounded-xl bg-emerald-700 text-white text-sm font-extrabold shadow hover:bg-emerald-800">
            進入第 3 步：促音與拗音真單字拼讀 →
          </button>
        </div>
      </div>
    `;
  }

  // Special Lab for L13 (6-page 100% Pure Hiragana Storybook!)
  function renderStorybookLab(body, lesson) {
    const book = lesson.specialLab;
    const p = book.pages[storybookPageIdx];

    body.innerHTML = `
      <div class="ghibli-card rounded-3xl overflow-hidden ghibli-shadow max-w-3xl mx-auto">
        <div class="bg-[#2e241b] text-amber-100 px-5 py-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="text-[11px] text-amber-300 font-bold">📖 全家第一本 100% 純平假名吉卜力繪本</div>
            <div class="font-jp font-extrabold text-base">${esc(book.bookTitle)}（${esc(book.bookTitleZh)}）</div>
          </div>
          <span class="text-xs font-extrabold bg-amber-400 text-[#2e241b] px-3 py-1 rounded-full">第 ${p.page} / ${book.pages.length} 頁</span>
        </div>

        <div class="relative h-64 sm:h-80 overflow-hidden">
          <img src="${esc(p.img)}" alt="繪本第 ${p.page} 頁" class="w-full h-full object-cover animate-kenburns" />
          <div class="absolute inset-0 pointer-events-none">${renderParticles(p.page >= 5 ? "petal" : "sun")}</div>
        </div>

        <div class="p-6 space-y-4">
          <div class="text-center">
            <div class="text-xs font-bold text-emerald-800 mb-2">✨ 試著不看中文翻譯，先讓小朋友大聲把這頁純平假名唸出來！</div>
            <div class="font-jp text-2xl sm:text-3xl font-black text-[#2e241b] leading-relaxed tracking-wide bg-[#fbf6ea] p-4 rounded-2xl border border-[#e4d4b4]">
              ${esc(p.jp)}
            </div>
          </div>

          <div class="flex flex-wrap justify-center gap-2.5">
            <button onclick="window.NekoAudio.speak('${esc(p.jp)}')" class="px-5 py-2.5 rounded-2xl bg-[#c44d34] text-white font-extrabold text-sm shadow hover:bg-[#ad3f27]">
              🔊 聽貓咪老師朗讀這頁
            </button>
            <button onclick="window.NekoApp.toggleStorybookHint()" class="px-4 py-2.5 rounded-2xl bg-amber-100 text-amber-900 font-bold text-sm hover:bg-amber-200">
              ${storybookShowHint ? "🙈 藏起中文翻譯" : "👀 翻開中文翻譯核對"}
            </button>
          </div>

          ${storybookShowHint ? `
            <div class="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-center space-y-1 fade-in-up">
              <div class="text-base font-extrabold text-emerald-900">${esc(p.zh)}</div>
              <div class="text-xs text-[#6e5c49]">${esc(p.romaji)}</div>
            </div>
          ` : ""}

          <div class="flex justify-between items-center pt-3 border-t border-[#e4d4b4]">
            <button ${storybookPageIdx === 0 ? "disabled" : ""} onclick="window.NekoApp.stepStorybook(-1)"
              class="px-4 py-2 rounded-xl border border-[#decba8] text-xs font-bold ${storybookPageIdx === 0 ? "opacity-40 cursor-not-allowed" : "hover:bg-amber-50"}">
              ← 上一頁
            </button>
            ${storybookPageIdx < book.pages.length - 1 ? `
              <button onclick="window.NekoApp.stepStorybook(1)" class="px-5 py-2.5 rounded-xl bg-[#2e241b] text-white text-sm font-extrabold">
                翻下一頁 →
              </button>
            ` : `
              <button onclick="window.NekoApp.setLessonStep('decode')" class="px-5 py-2.5 rounded-xl bg-emerald-700 text-white text-sm font-extrabold shadow">
                太棒了讀完繪本！前往畢業單字總覽 →
              </button>
            `}
          </div>
        </div>
      </div>
    `;
  }

  // ---------- STEP 3: TRACK A 100% DECODABLE WORDS ----------
  function renderStepDecode(body, lesson) {
    const words = lesson.decodableWords || [];
    body.innerHTML = `
      <div class="space-y-4">
        <div class="rounded-3xl bg-emerald-50 border-2 border-emerald-300 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div class="inline-flex items-center gap-1.5 text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-700 text-white mb-1">
              ✅ Track A｜100% 純已學假名拼讀工坊
            </div>
            <h3 class="text-lg font-extrabold text-emerald-950">下面每一個字你都學過了！試著不靠羅馬拼音直接唸出來</h3>
            <p class="text-xs sm:text-sm text-emerald-900/80 mt-0.5">
              預設藏起羅馬拼音與注音（第二段脫拐練習），先自己拼唸、再點「🔊 聽發音」核對，真的卡住才點「👀 偷看拼音」！
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          ${words.map((w, idx) => {
            const peeked = !!peekedWords[idx];
            return `
              <div class="ghibli-card rounded-3xl p-5 flex flex-col justify-between gap-3">
                <div>
                  <div class="flex items-start justify-between gap-2">
                    <span class="text-3xl">${w.emoji || "✨"}</span>
                    <button onclick="window.NekoAudio.speak('${esc(w.jp)}')"
                      class="px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-900 text-xs font-extrabold hover:bg-emerald-200 transition">
                      🔊 聽發音
                    </button>
                  </div>
                  <div class="my-3 text-center">
                    <div class="text-3xl sm:text-4xl text-[#2e241b]">${renderPitchHTML(w.moras, w.pitch)}</div>
                    <div class="text-base font-extrabold text-[#c44d34] mt-2">${esc(w.zh)}</div>
                  </div>
                  <p class="text-xs text-[#6e5c49] bg-[#f8f2e4] rounded-xl p-2.5 leading-relaxed">${esc(w.note)}</p>
                </div>

                <div class="pt-2 border-t border-[#e4d4b4] text-center">
                  ${peeked ? `
                    <div class="text-xs font-extrabold text-amber-900 bg-amber-50 rounded-xl py-1.5 px-2 border border-amber-200">
                      ${esc(w.romaji)} ｜ 注音：${esc(w.zhuyin)}
                    </div>
                  ` : `
                    <button onclick="window.NekoApp.peekWord(${idx})"
                      class="text-xs font-bold text-[#6e5c49] hover:text-[#c44d34] underline">
                      👀 偷看拼音提示
                    </button>
                  `}
                </div>
              </div>
            `;
          }).join("")}
        </div>

        <div class="flex justify-between items-center pt-2">
          <button onclick="window.NekoApp.setLessonStep('kana')" class="px-4 py-2.5 rounded-xl border border-[#decba8] bg-white text-xs font-bold hover:bg-amber-50">
            ← 回假名練習
          </button>
          <button onclick="window.NekoApp.setLessonStep('story')" class="px-5 py-2.5 rounded-xl bg-[#c44d34] text-white text-sm font-extrabold shadow hover:bg-[#ad3f27]">
            進入第 4 步：全彩生活聽說小劇場 →
          </button>
        </div>
      </div>
    `;
  }

  // ---------- STEP 4: TRACK B WATERCOLOR STORY THEATER ----------
  function renderStepStory(body, lesson) {
    const scenes = lesson.storyScenes || [];
    if (storySceneIdx >= scenes.length) storySceneIdx = 0;
    const sc = scenes[storySceneIdx];
    const pickedIdx = storyChoicePicked[storySceneIdx];
    const answeredRight = pickedIdx === sc.correctIdx;

    body.innerHTML = `
      <div class="space-y-4">
        <!-- Track B Clarity Banner -->
        <div class="rounded-2xl bg-amber-50 border border-amber-300 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div class="text-amber-950">
            <span class="font-extrabold px-2 py-0.5 rounded-full bg-amber-500 text-white mr-1.5">🎧 Track B｜純聽說跟讀軌</span>
            這裡用耳朵記日常對話旋律、不強迫認未學假名！對話中 <span class="kana-known">綠底粗體</span> 是你已經學過的字、<span class="kana-future">淺灰色</span> 是未來會學的字。
          </div>
        </div>

        <!-- 3 Scene Switcher Tabs -->
        <div class="flex gap-2 overflow-x-auto no-scrollbar">
          ${scenes.map((s, idx) => `
            <button onclick="window.NekoApp.selectStoryScene(${idx})"
              class="shrink-0 px-4 py-2 rounded-2xl text-xs sm:text-sm font-extrabold border-2 transition ${idx === storySceneIdx
                ? "bg-[#c44d34] text-white border-[#a33b25] shadow"
                : "bg-[#fffcf5] text-[#5c4a38] border-[#decba8] hover:border-[#c44d34]"}">
              ${esc(s.tabLabel)} ${storyChoicePicked[idx] === s.correctIdx ? "✅" : ""}
            </button>
          `).join("")}
        </div>

        <!-- Living Ghibli Watercolor Scene -->
        <div class="ghibli-card rounded-3xl overflow-hidden ghibli-shadow">
          <div class="relative h-64 sm:h-96 overflow-hidden bg-[#ede3cc]">
            <img src="${esc(sc.img)}" alt="${esc(sc.tabLabel)}" loading="lazy" class="w-full h-full object-cover animate-kenburns" />
            <div class="absolute inset-0 bg-gradient-to-t from-[#241910]/70 via-transparent to-black/15"></div>
            <div class="absolute inset-0 pointer-events-none">${renderParticles(sc.particleType)}</div>

            <div class="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#241910]/70 text-amber-100 text-xs font-bold backdrop-blur-sm">
              ${esc(sc.timeBadge)}
            </div>

            ${answeredRight ? `
              <div class="absolute bottom-4 inset-x-4 sm:inset-x-8 bg-[#fffcf5]/95 rounded-2xl p-3.5 border-2 border-amber-300 shadow-lg flex items-center justify-between gap-3 fade-in-up">
                <div>
                  <div class="font-jp text-xl sm:text-2xl font-black text-[#c44d34]">${renderDualTrackJP(sc.mainPhrase.jp, lesson.id)}</div>
                  <div class="text-xs font-bold text-[#2e241b]">${esc(sc.mainPhrase.floatZh)}</div>
                </div>
                <button onclick="window.NekoAudio.speak('${esc(sc.mainPhrase.jp)}')" class="shrink-0 px-4 py-2 rounded-xl bg-[#c44d34] text-white text-xs font-extrabold hover:bg-[#ad3f27]">
                  🔊 跟著唸
                </button>
              </div>
            ` : ""}
          </div>

          <div class="p-5 sm:p-6 space-y-5">
            <p class="text-sm sm:text-base text-[#2e241b] leading-relaxed">${esc(formatCat(sc.narration))}</p>

            <!-- Interactive Story Choice -->
            <div class="rounded-2xl bg-[#fbf6ea] border border-[#e4d4b4] p-4 space-y-3">
              <div class="font-extrabold text-sm text-[#2e241b]">❓ ${esc(formatCat(sc.question))}</div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                ${sc.choices.map((c, cIdx) => {
                  let cls = "bg-white border-[#decba8] hover:border-[#c44d34] hover:bg-amber-50";
                  if (pickedIdx !== undefined) {
                    if (cIdx === sc.correctIdx && answeredRight) cls = "bg-emerald-50 border-emerald-500 ring-2 ring-emerald-200";
                    else if (cIdx === pickedIdx && !answeredRight) cls = "bg-rose-50 border-rose-400";
                  }
                  return `
                    <button onclick="window.NekoApp.pickStoryChoice(${cIdx})"
                      class="p-3 rounded-2xl border-2 text-left transition ${cls}">
                      <div class="font-jp font-extrabold text-base text-[#2e241b]">${esc(c.label)}</div>
                      <div class="text-[11px] text-[#6e5c49] mt-0.5">🎧 ${esc(c.romaji)}</div>
                    </button>
                  `;
                }).join("")}
              </div>
              ${pickedIdx !== undefined && !answeredRight ? `
                <div class="text-xs font-bold text-rose-700 bg-rose-50 p-2.5 rounded-xl border border-rose-200">
                  🐱 ${esc(formatCat(sc.wrongHint))}
                </div>
              ` : ""}
            </div>

            <!-- Revealed Phrase Card + Pitch + Family Dialogue -->
            ${answeredRight ? `
              <div class="space-y-4 fade-in-up">
                <div class="rounded-2xl bg-gradient-to-r from-[#fffaf0] to-amber-50 border-2 border-amber-300 p-4 space-y-2">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div class="text-xs font-bold text-amber-800">🎵 高低音調旋律（像唱歌一樣模仿起伏！）</div>
                      <div class="text-2xl sm:text-3xl mt-1">${renderPitchHTML(sc.mainPhrase.moras, sc.mainPhrase.pitch)}</div>
                      <div class="text-xs text-[#6e5c49] mt-1">${esc(sc.mainPhrase.romaji)} ｜ <b class="text-[#2e241b]">${esc(sc.mainPhrase.zh)}</b></div>
                    </div>
                    <button onclick="window.NekoAudio.speak('${esc(sc.mainPhrase.jp)}')" class="px-4 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-extrabold hover:bg-emerald-800">
                      🔊 聽標準旋律
                    </button>
                  </div>
                  <div class="text-xs text-[#2e241b] bg-white/80 rounded-xl p-3 border border-amber-200 leading-relaxed">${sc.tip}</div>
                </div>

                <!-- Family Roleplay Dialogue -->
                <div class="space-y-2">
                  <div class="text-xs font-extrabold text-[#6e5c49]">👨‍👩‍👧 全家角色扮演跟讀（點每句都能聽發音）：</div>
                  ${sc.dialogue.map(line => {
                    const jpText = formatCat(line.jp);
                    const zhText = formatCat(line.zh);
                    const romText = formatCat(line.romaji);
                    return `
                      <button onclick="window.NekoAudio.speak('${esc(jpText).replace(/'/g, "\\'")}')"
                        class="w-full text-left p-3.5 rounded-2xl bg-[#fffcf5] border border-[#e4d4b4] hover:border-[#c44d34] hover:bg-amber-50/50 transition flex items-start justify-between gap-3">
                        <div>
                          <div class="text-xs font-extrabold text-[#c44d34]">${esc(formatCat(line.speaker))}</div>
                          <div class="font-jp text-base sm:text-lg mt-0.5">${renderDualTrackJP(jpText, lesson.id)}</div>
                          <div class="text-[11px] text-[#8d7d69]">${esc(romText)}</div>
                          <div class="text-xs text-[#2e241b] font-semibold mt-0.5">${esc(zhText)}</div>
                        </div>
                        <span class="shrink-0 text-base">🔊</span>
                      </button>
                    `;
                  }).join("")}
                </div>
              </div>
            ` : ""}

            <div class="flex justify-between items-center pt-3 border-t border-[#e4d4b4]">
              <button ${storySceneIdx === 0 ? "disabled" : ""} onclick="window.NekoApp.selectStoryScene(${storySceneIdx - 1})"
                class="px-4 py-2 rounded-xl border border-[#decba8] text-xs font-bold ${storySceneIdx === 0 ? "opacity-40 cursor-not-allowed" : "hover:bg-amber-50"}">
                ← 上一幕
              </button>
              ${storySceneIdx < scenes.length - 1 ? `
                <button onclick="window.NekoApp.selectStoryScene(${storySceneIdx + 1})" class="px-5 py-2.5 rounded-xl bg-[#2e241b] text-white text-sm font-extrabold">
                  看下一幕（${esc(scenes[storySceneIdx + 1].tabLabel)}）→
                </button>
              ` : `
                <button onclick="window.NekoApp.setLessonStep('quiz')" class="px-5 py-2.5 rounded-xl bg-[#c44d34] text-white text-sm font-extrabold shadow hover:bg-[#ad3f27]">
                  進入第 5 步：通關測驗拿印章 🏆 →
                </button>
              `}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ---------- STEP 5: STRICT 80% UNLOCK QUIZ ----------
  function renderStepQuiz(body, lesson) {
    const qs = lesson.quiz || [];
    if (quizFinished) {
      const rightCount = quizAnswers.filter(a => a.right).length;
      const pct = Math.round((rightCount / Math.max(1, qs.length)) * 100);
      const passed = pct >= 80;
      const nextId = lesson.id < 13 ? lesson.id + 1 : null;

      body.innerHTML = `
        <div class="ghibli-card rounded-3xl p-7 sm:p-10 max-w-xl mx-auto text-center space-y-5 fade-in-up">
          ${passed ? `
            <div class="flex justify-center">
              <div class="hanko-stamp w-28 h-28">
                <span class="text-xs font-extrabold">合格認證</span>
                <span class="text-2xl font-black">${pct}%</span>
                <span class="text-[10px] font-bold">${lesson.code} 通關</span>
              </div>
            </div>
            <h3 class="text-2xl font-extrabold text-emerald-800">🎉 恭喜獲得「${esc(lesson.stampTitle)}」印章！</h3>
            <p class="text-sm text-[#2e241b]">答對 <b>${rightCount} / ${qs.length}</b> 題！${nextId ? `已正式解鎖 <b>第 ${nextId} 課</b> 囉！` : "🏆 你已經完成全 13 課平假名大滿貫畢業！"}</p>
          ` : `
            <div class="text-5xl">🐾</div>
            <h3 class="text-2xl font-extrabold text-[#c44d34]">差一點就過關了！（目前 ${pct}%）</h3>
            <p class="text-sm text-[#6e5c49]">答對 ${rightCount} / ${qs.length} 題，需要達 <b>80%</b> 才能蓋合格印章並解鎖下一課喔！答錯的假名已自動記進道場弱點本，再挑戰一次一定行！</p>
          `}

          <div class="flex flex-wrap justify-center gap-3 pt-2">
            <button onclick="window.NekoApp.retryQuiz()" class="px-5 py-3 rounded-2xl border-2 border-[#decba8] bg-white text-sm font-extrabold hover:bg-amber-50">
              🔄 再考一次
            </button>
            ${passed && nextId ? `
              <button onclick="window.NekoApp.openLesson(${nextId})" class="px-6 py-3 rounded-2xl bg-[#c44d34] text-white text-sm font-extrabold shadow hover:bg-[#ad3f27]">
                前往第 ${nextId} 課冒險 →
              </button>
            ` : `
              <button onclick="window.NekoApp.openDojo()" class="px-6 py-3 rounded-2xl bg-[#2e241b] text-amber-100 text-sm font-extrabold shadow">
                🥋 去道場特訓弱點
              </button>
            `}
          </div>
        </div>
      `;
      return;
    }

    const q = qs[quizIdx];
    body.innerHTML = `
      <div class="ghibli-card rounded-3xl p-6 sm:p-8 max-w-2xl mx-auto space-y-5">
        <div class="flex items-center justify-between text-xs font-extrabold text-[#6e5c49]">
          <span>🏆 第 ${quizIdx + 1} / ${qs.length} 題（達 80% 解鎖下一課）</span>
          <span class="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900">預設無羅馬拼音</span>
        </div>

        <div class="rounded-3xl border-2 border-[#decba8] bg-[#fffdf8] p-5 text-center space-y-3">
          <div class="text-base font-extrabold text-[#2e241b]">${esc(q.prompt)}</div>
          ${q.display ? `<div class="font-jp text-5xl sm:text-6xl font-black text-[#c44d34] tracking-wider my-2">${esc(q.display)}</div>` : ""}
          ${q.audio ? `
            <div>
              <button onclick="window.NekoAudio.speak('${esc(q.audio)}')" class="px-5 py-2.5 rounded-2xl bg-[#c44d34] text-white font-extrabold text-sm shadow hover:bg-[#ad3f27]">
                🔊 播放題目發音
              </button>
            </div>
          ` : ""}
          ${!quizPeekedThisQ && !quizFeedback && q.options[0] && q.options[0].hint ? `
            <div>
              <button onclick="window.NekoApp.peekQuizHint()" class="text-xs text-[#6e5c49] underline hover:text-[#c44d34]">
                👀 偷看一下字源／拼音提示（不計無拼音連對）
              </button>
            </div>
          ` : ""}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          ${q.options.map((opt, idx) => {
            let cls = "bg-[#fffcf5] border-[#decba8] hover:border-[#c44d34] hover:bg-amber-50";
            if (quizFeedback) {
              if (idx === q.answer) cls = "bg-emerald-50 border-emerald-500 ring-2 ring-emerald-200";
              else if (idx === quizFeedback.picked) cls = "bg-rose-50 border-rose-400";
              else cls = "opacity-55 border-stone-200";
            }
            return `
              <button ${quizFeedback ? "disabled" : ""} onclick="window.NekoApp.answerQuiz(${idx})"
                class="p-4 rounded-2xl border-2 text-center transition ${cls}">
                ${opt.jp ? `<div class="font-jp text-5xl font-black text-[#2e241b]">${esc(opt.jp)}</div>` : `<div class="text-base font-extrabold text-[#2e241b]">${esc(opt.label)}</div>`}
                ${(quizPeekedThisQ || quizFeedback) && opt.hint ? `<div class="text-xs font-bold text-[#6e5c49] mt-1">${esc(opt.hint)}</div>` : ""}
              </button>
            `;
          }).join("")}
        </div>

        ${quizFeedback ? `
          <div class="rounded-2xl p-4 border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 fade-in-up ${quizFeedback.right ? "bg-emerald-50 border-emerald-300" : "bg-rose-50 border-rose-300"}">
            <div class="text-sm font-bold ${quizFeedback.right ? "text-emerald-900" : "text-rose-900"}">
              ${quizFeedback.right ? "✅ 答對了！" : "💡 下次一定會！"} ${esc(q.explain)}
            </div>
            <button onclick="window.NekoApp.nextQuiz()" class="shrink-0 px-5 py-2.5 rounded-xl bg-[#2e241b] text-white text-xs font-extrabold">
              ${quizIdx + 1 < qs.length ? "下一題 →" : "看成績＆領印章 🏆"}
            </button>
          </div>
        ` : ""}
      </div>
    `;

    if (!quizFeedback && q.type === "audio_to_kana" && window.NekoStorage.getState().autoVoice) {
      setTimeout(() => window.NekoAudio.speak(q.audio), 200);
    }
  }

  // ==================== SETTINGS & BACKUP MODAL ====================
  function openSettings() {
    const st = window.NekoStorage.getState();
    const modal = document.getElementById("settings-modal");
    const body = document.getElementById("settings-body");
    if (!modal || !body) return;

    const code = window.NekoStorage.exportBackupCode();
    const member = window.NekoStorage.getActiveProfileMeta();

    body.innerHTML = `
      <div class="space-y-4">
        <div class="rounded-2xl bg-[#fbf6ea] border border-[#e4d4b4] p-4 space-y-3">
          <div class="flex items-center justify-between gap-3">
            <div>
              <div class="font-extrabold text-sm text-[#2e241b]">🐾 自訂貓咪老師名字</div>
              <div class="text-xs text-[#6e5c49]">改成家裡真實貓咪的名字更有親切感！</div>
            </div>
            <div class="flex gap-1.5">
              <input id="input-cat-name" type="text" value="${esc(st.catName)}" maxlength="16"
                class="w-32 px-2.5 py-1.5 rounded-xl border border-[#decba8] bg-white text-sm font-bold" />
              <button onclick="window.NekoApp.saveCatName()" class="px-3 py-1.5 rounded-xl bg-[#c44d34] text-white text-xs font-extrabold">儲存</button>
            </div>
          </div>

          <div class="flex items-center justify-between gap-3 pt-3 border-t border-[#e4d4b4]">
            <div>
              <div class="font-extrabold text-sm text-[#2e241b]">🔊 換頁自動唸出日文語音</div>
              <div class="text-xs text-[#6e5c49]">切換假名或進聽力題時自動播發音</div>
            </div>
            <button onclick="window.NekoApp.toggleAutoVoice()" class="px-3.5 py-1.5 rounded-full text-xs font-extrabold ${st.autoVoice ? "bg-emerald-600 text-white" : "bg-stone-200 text-stone-700"}">
              ${st.autoVoice ? "開啟中" : "已關閉"}
            </button>
          </div>

          <div class="flex items-center justify-between gap-3 pt-3 border-t border-[#e4d4b4]">
            <div>
              <div class="font-extrabold text-sm text-amber-900">🔑 家長預覽開關（暫時解鎖全部 13 課）</div>
              <div class="text-xs text-[#6e5c49]">方便爸媽提前備課檢視，不會覆蓋小朋友原本的破關與印章紀錄。</div>
            </div>
            <button onclick="window.NekoApp.toggleParentPreview()" class="px-3.5 py-1.5 rounded-full text-xs font-extrabold ${st.parentPreview ? "bg-amber-500 text-white" : "bg-stone-200 text-stone-700"}">
              ${st.parentPreview ? "🔑 已開啟" : "關閉"}
            </button>
          </div>
        </div>

        <!-- Backup Export / Import -->
        <div class="rounded-2xl bg-white border border-[#decba8] p-4 space-y-2.5">
          <div class="font-extrabold text-sm text-[#2e241b]">💾 全家進度備份碼（換平板／手機搬家專用）</div>
          <p class="text-xs text-[#6e5c49]">複製這串備份碼傳給自己，在另一台裝置貼上即可還原全部 4 位成員的印章與錯題本！</p>
          <textarea id="backup-code-box" rows="2" class="w-full text-[11px] font-mono p-2 rounded-xl border border-[#decba8] bg-[#faf6ec]">${esc(code)}</textarea>
          <div class="flex flex-wrap gap-2">
            <button onclick="window.NekoApp.copyBackupCode()" class="px-3.5 py-1.5 rounded-xl bg-[#2e241b] text-white text-xs font-extrabold">📋 複製備份碼</button>
            <button onclick="window.NekoApp.importBackupCode()" class="px-3.5 py-1.5 rounded-xl bg-emerald-700 text-white text-xs font-extrabold">📥 貼上並還原</button>
          </div>
        </div>

        <div class="flex items-center justify-between pt-2 border-t border-[#e4d4b4] text-xs">
          <button onclick="window.NekoApp.resetMemberProgress()" class="text-rose-700 underline font-bold">
            🗑️ 重設「${esc(member.label)}」的破關與錯題紀錄
          </button>
          <button onclick="window.NekoApp.closeSettings()" class="px-4 py-2 rounded-xl bg-[#f6eedc] font-extrabold text-[#2e241b]">關閉</button>
        </div>
      </div>
    `;
    modal.classList.remove("hidden");
  }

  function closeSettings() {
    const modal = document.getElementById("settings-modal");
    if (modal) modal.classList.add("hidden");
  }

  // ==================== MAIN RENDER ====================
  function render() {
    renderHeader();
    const main = document.getElementById("main-stage");
    if (currentView === "home") renderHome();
    else if (currentView === "dojo") window.NekoDojo.render(main);
    else if (currentView === "extras" && window.NekoExtras) window.NekoExtras.render(main);
    else renderLesson();
  }

  // Public API
  window.NekoApp = {
    init() {
      render();
    },
    openHome() {
      if (window.NekoExtras) window.NekoExtras.stopSkitAutoplay();
      window.NekoAudio.stopAll();
      currentView = "home";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    openExtras(section) {
      window.NekoAudio.stopAll();
      currentView = "extras";
      if (section && window.NekoExtras) {
        window.NekoExtras.setSection(section);
      }
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    openDojo() {
      if (window.NekoExtras) window.NekoExtras.stopSkitAutoplay();
      window.NekoAudio.stopAll();
      currentView = "dojo";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    refreshDojo() {
      renderHeader();
      if (currentView === "dojo") window.NekoDojo.render(document.getElementById("main-stage"));
    },
    openLesson,
    switchProfile(id) {
      window.NekoStorage.setActiveProfile(id);
      const meta = window.NekoStorage.getActiveProfileMeta();
      showToast(`已切換為 ${meta.emoji} ${meta.label} 的獨立進度與錯題本`);
      if (currentView === "lesson" && !window.NekoStorage.isLessonUnlocked(activeLessonId)) {
        currentView = "home";
      }
      render();
    },
    toggleSpeed() {
      const st = window.NekoStorage.getState();
      st.slowMode = !st.slowMode;
      window.NekoStorage.save();
      renderHeader();
      showToast(st.slowMode ? "🐢 已切換 0.7x 慢速清晰發音" : "🐇 已切換 1.0x 原速自然發音");
    },
    setLessonStep(step) {
      window.NekoAudio.stopAll();
      lessonStep = step;
      if (step === "quiz") resetQuizState();
      renderLesson();
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    setWarmupSlide(i) {
      warmupSlideIdx = i;
      renderLesson();
    },
    answerSrsWarmup(idx) {
      if (srsWarmupFeedback) return;
      const item = srsWarmupItems[srsWarmupIdx];
      const right = idx === item.answer;
      srsWarmupFeedback = { right, picked: idx };
      const res = window.NekoStorage.recordKanaAttempt(item.ch, right ? "correct" : "wrong", false);
      window.NekoAudio.playChime(right ? (res && res.justCertified ? "stamp" : "correct") : "wrong");
      if (res && res.justCertified) showToast(`🏅 暖身連對 3 次！「${item.ch}」解鎖無拼音認證！`);
      renderLesson();
    },
    nextSrsWarmup() {
      srsWarmupFeedback = null;
      if (srsWarmupIdx + 1 < srsWarmupItems.length) srsWarmupIdx += 1;
      else srsWarmupDone = true;
      renderLesson();
    },
    skipSrsWarmup() {
      srsWarmupDone = true;
      lessonStep = "kana";
      renderLesson();
    },
    selectKana(idx) {
      selectedKanaIdx = idx;
      renderLesson();
    },
    replayStroke() {
      const lesson = getLesson(activeLessonId);
      const ch = (lesson.kanaFocus || ["あ"])[selectedKanaIdx];
      window.NekoStrokes.renderStrokeSvg(document.getElementById("lesson-stroke-svg"), ch, true);
    },
    toggleTraceGuide() {
      const vis = window.NekoStrokes.toggleGuide(document.getElementById("trace-guide-svg"));
      showToast(vis ? "已開啟描紅底圖" : "已關閉底圖！挑戰盲寫看看 ✍️");
    },
    finishTracing(ch) {
      if (!window.NekoStrokes.hasUserDrawn()) {
        showToast("先在描紅板上動手寫一筆再按完成喔 🖌️");
        return;
      }
      const cnt = window.NekoStorage.incrementTracing(ch);
      window.NekoAudio.playChime("correct");
      window.NekoAudio.speak(ch);
      const badge = document.getElementById("trace-cnt-badge");
      if (badge) badge.textContent = `（已練 ${cnt} 次）`;
      showToast(`✨ 寫得好棒！「${ch}」已完成第 ${cnt} 次描紅！`);
      setTimeout(() => window.NekoStrokes.clearCanvas(), 700);
    },
    peekWord(idx) {
      peekedWords[idx] = true;
      renderLesson();
    },
    selectStoryScene(idx) {
      window.NekoAudio.stopAll();
      storySceneIdx = idx;
      renderLesson();
    },
    pickStoryChoice(cIdx) {
      const lesson = getLesson(activeLessonId);
      const sc = lesson.storyScenes[storySceneIdx];
      storyChoicePicked[storySceneIdx] = cIdx;
      if (cIdx === sc.correctIdx) {
        window.NekoAudio.playChime("correct");
        setTimeout(() => window.NekoAudio.speak(sc.mainPhrase.jp), 260);
      } else {
        window.NekoAudio.playChime("wrong");
      }
      renderLesson();
    },
    stepStorybook(delta) {
      const lesson = getLesson(activeLessonId);
      const max = lesson.specialLab.pages.length - 1;
      storybookPageIdx = Math.max(0, Math.min(max, storybookPageIdx + delta));
      storybookShowHint = false;
      renderLesson();
    },
    toggleStorybookHint() {
      storybookShowHint = !storybookShowHint;
      renderLesson();
    },
    peekQuizHint() {
      quizPeekedThisQ = true;
      renderLesson();
    },
    answerQuiz(idx) {
      if (quizFeedback) return;
      const lesson = getLesson(activeLessonId);
      const q = lesson.quiz[quizIdx];
      const right = idx === q.answer;
      quizFeedback = { right, picked: idx };
      quizAnswers.push({ right });

      if (q.targetKana) {
        const res = window.NekoStorage.recordKanaAttempt(q.targetKana, right ? "correct" : "wrong", quizPeekedThisQ);
        if (right && res && res.justCertified) showToast(`🏅 恭喜！「${q.targetKana}」解鎖無拼音認證！`);
      }
      window.NekoAudio.playChime(right ? "correct" : "wrong");
      renderLesson();
    },
    nextQuiz() {
      const lesson = getLesson(activeLessonId);
      quizFeedback = null;
      quizPeekedThisQ = false;
      if (quizIdx + 1 < lesson.quiz.length) {
        quizIdx += 1;
      } else {
        quizFinished = true;
        const rightCount = quizAnswers.filter(a => a.right).length;
        const pct = Math.round((rightCount / Math.max(1, lesson.quiz.length)) * 100);
        const result = window.NekoStorage.recordLessonResult(lesson.id, pct);
        if (result.passed) {
          window.NekoAudio.playChime("stamp");
          if (result.newlyUnlocked) showToast(`🎉 蓋印章成功！已解鎖第 ${result.newlyUnlocked} 課！`);
        }
        renderHeader();
      }
      renderLesson();
    },
    retryQuiz() {
      resetQuizState();
      renderLesson();
    },
    openSettings,
    closeSettings,
    saveCatName() {
      const inp = document.getElementById("input-cat-name");
      const val = (inp && inp.value || "").trim() || "にゃん先生";
      window.NekoStorage.getState().catName = val;
      window.NekoStorage.save();
      showToast(`已將貓咪老師改名為「${val}」🐾`);
      closeSettings();
      render();
    },
    toggleAutoVoice() {
      const st = window.NekoStorage.getState();
      st.autoVoice = !st.autoVoice;
      window.NekoStorage.save();
      openSettings();
    },
    toggleParentPreview() {
      const st = window.NekoStorage.getState();
      st.parentPreview = !st.parentPreview;
      window.NekoStorage.save();
      showToast(st.parentPreview ? "🔑 已開啟家長預覽模式（全 13 課自由檢視）" : "已關閉家長預覽模式，恢復成員正常解鎖進度");
      openSettings();
      render();
    },
    copyBackupCode() {
      const box = document.getElementById("backup-code-box");
      if (!box) return;
      box.select();
      if (navigator.clipboard) navigator.clipboard.writeText(box.value).catch(() => {});
      showToast("📋 已複製全家進度備份碼！");
    },
    importBackupCode() {
      const box = document.getElementById("backup-code-box");
      try {
        window.NekoStorage.importBackupCode(box ? box.value : "");
        showToast("📥 進度備份碼還原成功！");
        closeSettings();
        render();
      } catch (e) {
        showToast("❌ " + e.message);
      }
    },
    resetMemberProgress() {
      const meta = window.NekoStorage.getActiveProfileMeta();
      if (!window.confirm(`確定要清空「${meta.label}」的破關印章與錯題紀錄嗎？`)) return;
      window.NekoStorage.resetCurrentMember();
      showToast(`已重設「${meta.label}」的學習進度`);
      closeSettings();
      currentView = "home";
      render();
    },
    showToast
  };

  document.addEventListener("DOMContentLoaded", () => window.NekoApp.init());
})();
