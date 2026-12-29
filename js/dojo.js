/**
 * 🥋 貓咪五十音道場 (Neko Kana Dojo)
 * 4 dedicated mastery modes:
 *  1. 親子翻牌自評 (flashcard): 看純假名唸出 → 聽標準音翻開核對 → 秒答(+1)/想一下/忘了(加權)
 *  2. 自動計分特訓 (drill): 聽音選字 / 看字選音 / 純假名拼讀單字測驗 (小朋友獨立自動計分)
 *  3. 易混淆假名對決 (confusable): 雙胞胎 2 選 1 快答＋記憶口訣
 *  4. 五十音熟練度熱力表 (heatmap): 一眼看出常錯加強 vs 🏅無拼音認證，點字看字源＆筆順
 */
(function () {
  let dojoMode = "flashcard"; // flashcard | drill | confusable | heatmap
  let scopeFilter = "unlocked"; // unlocked | weak | all_seion | dakuten | yoon
  let drillSubtype = "listen_kana"; // listen_kana | kana_sound | word_decode

  // Flashcard state
  let fcDeck = [];
  let fcIndex = 0;
  let fcFlipped = false;

  // Auto-scored drill state
  let drillQ = null;
  let drillAnswered = false;
  let drillPeeked = false;
  let drillCombo = 0;
  let drillScore = { right: 0, total: 0 };

  // Confusable duel state
  let confPair = null;
  let confTarget = null;
  let confAnswered = false;
  let confCombo = 0;

  // Heatmap tab
  let heatTab = "seion"; // seion | dakuten | yoon

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getUnlockedPool() {
    const maxL = window.NekoStorage.getEffectiveUnlockedLesson();
    const set = window.KANA_MASTER.getCumulativeKanaUpTo(maxL);
    const list = [];
    set.forEach(ch => {
      if (window.KANA_MASTER.map[ch]) list.push(ch);
    });
    return list.length ? list : ["あ", "い", "う", "え", "お"];
  }

  function getScopedPool() {
    if (scopeFilter === "weak") {
      const weak = window.NekoStorage.getWeakKanaList(12).map(x => x.ch);
      return weak.length >= 2 ? weak : getUnlockedPool();
    }
    if (scopeFilter === "all_seion") {
      return window.KANA_MASTER.seion.map(k => k.char);
    }
    if (scopeFilter === "dakuten") {
      return window.KANA_MASTER.dakuten.map(k => k.char);
    }
    if (scopeFilter === "yoon") {
      return window.KANA_MASTER.yoon.map(k => k.char);
    }
    return getUnlockedPool();
  }

  function getUnlockedDecodableWords() {
    const maxL = window.NekoStorage.getEffectiveUnlockedLesson();
    const words = [];
    (window.NEKO_LESSONS || []).forEach(lesson => {
      if (lesson.id <= maxL && Array.isArray(lesson.decodableWords)) {
        lesson.decodableWords.forEach(w => words.push(Object.assign({ lessonId: lesson.id }, w)));
      }
    });
    return words;
  }

  function render(container) {
    if (!container) return;
    const summary = window.NekoStorage.getMasterySummary();
    const member = window.NekoStorage.getActiveProfileMeta();
    const weakList = window.NekoStorage.getWeakKanaList(8);

    container.innerHTML = `
      <div class="space-y-5 fade-in-up">
        <!-- Dojo Header Banner -->
        <div class="ghibli-paper rounded-3xl p-5 sm:p-6 ghibli-shadow">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div class="inline-flex items-center gap-2 text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 mb-2">
                <span>🥋 貓咪五十音道場</span>
                <span>｜</span>
                <span>${esc(member.emoji)} ${esc(member.label)} 的專屬特訓</span>
              </div>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-[#2e241b]">把五十音練到「不用想、一眼秒讀」！</h2>
              <p class="text-sm text-[#6e5c49] mt-1">
                預設隱藏羅馬拼音，同一假名「無偷看連對 3 次」即解鎖 <b class="text-emerald-800">🏅 無拼音認證</b>；答錯會自動加權反覆複習。
              </p>
            </div>
            <div class="flex flex-wrap gap-2 sm:justify-end">
              <div class="bg-white/90 border border-[#decba8] rounded-2xl px-3.5 py-2 text-center min-w-[92px]">
                <div class="text-xs text-[#6e5c49]">無拼音認證</div>
                <div class="text-xl font-extrabold text-emerald-700">${summary.certified}<span class="text-xs text-[#6e5c49]">/${summary.totalSeion}</span></div>
              </div>
              <div class="bg-white/90 border border-[#decba8] rounded-2xl px-3.5 py-2 text-center min-w-[92px]">
                <div class="text-xs text-[#6e5c49]">待加強弱點</div>
                <div class="text-xl font-extrabold ${summary.weak > 0 ? "text-rose-600" : "text-emerald-700"}">${summary.weak}</div>
              </div>
            </div>
          </div>

          <!-- Weak Kana Quick Pills -->
          ${weakList.length > 0 ? `
            <div class="mt-4 pt-3 border-t border-[#e4d4b4] flex flex-wrap items-center gap-2">
              <span class="text-xs font-bold text-rose-700">🔥 優先加強假名：</span>
              ${weakList.map(w => `
                <button onclick="window.NekoDojo.inspectKana('${w.ch}')" class="font-jp text-sm font-bold px-2.5 py-1 rounded-xl bg-rose-50 text-rose-800 border border-rose-200 hover:bg-rose-100 transition">
                  ${w.ch} <span class="text-[10px] opacity-75">(${w.wrong}錯)</span>
                </button>
              `).join("")}
            </div>
          ` : `
            <div class="mt-4 pt-3 border-t border-[#e4d4b4] text-xs text-emerald-800 font-semibold">
              ✨ 目前沒有堆積的弱點假名！繼續練習累積 🏅 無拼音認證吧。
            </div>
          `}
        </div>

        <!-- Mode Selector Tabs -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          ${[
            { id: "flashcard", icon: "🃏", title: "親子翻牌自評", sub: "看字唸音＋聽音核對" },
            { id: "drill", icon: "🎯", title: "自動計分特訓", sub: "聽音選字／看字／拼讀" },
            { id: "confusable", icon: "⚔️", title: "易混淆字對決", sub: "ぬ/め・ね/れ/わ 快答" },
            { id: "heatmap", icon: "🗺️", title: "50音熟練熱力表", sub: "一覽進度＆點字看字源" }
          ].map(tab => `
            <button onclick="window.NekoDojo.setMode('${tab.id}')"
              class="text-left p-3.5 rounded-2xl border-2 transition ${dojoMode === tab.id
                ? "bg-[#c44d34] text-white border-[#a33b25] shadow-md"
                : "bg-[#fffcf5] text-[#2e241b] border-[#decba8] hover:border-[#c44d34]/60"}">
              <div class="text-lg font-extrabold">${tab.icon} ${tab.title}</div>
              <div class="text-xs mt-0.5 ${dojoMode === tab.id ? "text-amber-100" : "text-[#6e5c49]"}">${tab.sub}</div>
            </button>
          `).join("")}
        </div>

        <!-- Scope Filter (for flashcard & drill) -->
        ${(dojoMode === "flashcard" || dojoMode === "drill") ? `
          <div class="flex flex-wrap items-center gap-2 bg-[#fffcf5] border border-[#decba8] rounded-2xl px-4 py-2.5">
            <span class="text-xs font-bold text-[#6e5c49]">出題範圍：</span>
            ${[
              { id: "unlocked", label: `已解鎖假名 (L01–L${String(window.NekoStorage.getEffectiveUnlockedLesson()).padStart(2, "0")})` },
              { id: "weak", label: "🔥 錯題弱點優先" },
              { id: "all_seion", label: "全 46 清音" },
              { id: "dakuten", label: "濁音・半濁音" },
              { id: "yoon", label: "拗音 (きゃ〜ぴょ)" }
            ].map(f => `
              <button onclick="window.NekoDojo.setScope('${f.id}')"
                class="text-xs font-bold px-3 py-1.5 rounded-full border transition ${scopeFilter === f.id
                  ? "bg-emerald-700 text-white border-emerald-800"
                  : "bg-[#f6eedc] text-[#2e241b] border-[#decba8] hover:bg-amber-100"}">
                ${f.label}
              </button>
            `).join("")}
          </div>
        ` : ""}

        <!-- Dynamic Mode Body -->
        <div id="dojo-stage"></div>
      </div>
    `;

    const stage = container.querySelector("#dojo-stage");
    if (dojoMode === "flashcard") renderFlashcardMode(stage);
    else if (dojoMode === "drill") renderDrillMode(stage);
    else if (dojoMode === "confusable") renderConfusableMode(stage);
    else renderHeatmapMode(stage);
  }

  // ==================== 1. PARENT-CHILD SELF-EVAL FLASHCARD ====================
  function buildFlashcardDeck() {
    const pool = getScopedPool();
    fcDeck = window.NekoStorage.pickWeightedKana(pool, Math.min(12, pool.length));
    fcIndex = 0;
    fcFlipped = false;
  }

  function renderFlashcardMode(stage) {
    if (!fcDeck.length) buildFlashcardDeck();
    if (fcIndex >= fcDeck.length) {
      stage.innerHTML = `
        <div class="ghibli-card rounded-3xl p-8 text-center space-y-4">
          <div class="text-5xl">🎉</div>
          <h3 class="text-2xl font-extrabold text-[#2e241b]">這一輪 ${fcDeck.length} 張親子翻牌完成！</h3>
          <p class="text-sm text-[#6e5c49]">答錯或猶豫的假名已自動提高權重，下次會優先出現幫大家複習喔。</p>
          <button onclick="window.NekoDojo.restartFlashcards()" class="px-6 py-3 rounded-2xl bg-[#c44d34] text-white font-bold shadow hover:bg-[#ad3f27] transition">
            🔄 再來一輪新抽考
          </button>
        </div>
      `;
      return;
    }

    const ch = fcDeck[fcIndex];
    const info = window.KANA_MASTER.map[ch];
    const stat = window.NekoStorage.getKanaStat(ch);

    stage.innerHTML = `
      <div class="ghibli-card rounded-3xl p-6 sm:p-8 max-w-2xl mx-auto">
        <div class="flex items-center justify-between text-xs font-bold text-[#6e5c49] mb-4">
          <span>🃏 第 ${fcIndex + 1} / ${fcDeck.length} 張（預設無拼音！）</span>
          <span class="px-2.5 py-1 rounded-full ${stat.certified ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900"}">
            ${stat.certified ? "🏅 已獲無拼音認證" : `無拼音連對：${stat.streakNoPeek}/3`}
          </span>
        </div>

        <!-- Front / Back Card -->
        <div class="rounded-3xl border-2 border-[#decba8] bg-gradient-to-b from-[#fffdf8] to-[#f8f0dc] p-8 text-center">
          <div class="font-jp text-8xl sm:text-9xl font-black text-[#2e241b] leading-none select-none my-3">${ch}</div>

          ${!fcFlipped ? `
            <p class="text-sm text-[#6e5c49] mt-4">👀 先讓小朋友（或爸媽）直接大聲唸出這個字，再點下方翻開核對標準音！</p>
            <div class="mt-6 flex flex-wrap justify-center gap-3">
              <button onclick="window.NekoDojo.flipFlashcard()" class="px-6 py-3.5 rounded-2xl bg-[#c44d34] text-white font-extrabold text-base shadow hover:bg-[#ad3f27] transition">
                🔊 聽標準音並翻開核對
              </button>
            </div>
          ` : `
            <div class="mt-4 pt-4 border-t border-[#e4d4b4] space-y-3 fade-in-up">
              <div class="flex flex-wrap justify-center items-center gap-2.5">
                <span class="px-3.5 py-1 rounded-full bg-[#c44d34] text-white font-extrabold text-lg">${esc(info.romaji)}</span>
                ${info.zhuyin ? `<span class="px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-bold text-sm">注音近似：${esc(info.zhuyin)}</span>` : ""}
                <button onclick="window.NekoAudio.speak('${ch}')" class="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-bold text-sm hover:bg-emerald-200">
                  🔊 再聽一次
                </button>
              </div>
              ${info.kanjiOrigin ? `
                <div class="inline-block text-left bg-white/90 border border-[#decba8] rounded-2xl px-4 py-2.5 text-sm">
                  <span class="font-extrabold text-[#c44d34]">漢字字源「${info.kanjiOrigin.kanji}」：</span>
                  <span class="text-[#2e241b]">${esc(info.kanjiOrigin.tip)}</span>
                </div>
              ` : (info.tip ? `<div class="text-sm text-[#6e5c49]">${esc(info.tip)}</div>` : "")}
            </div>

            <div class="mt-6">
              <div class="text-xs font-bold text-[#6e5c49] mb-2.5">剛剛唸對了嗎？誠實點選讓系統安排複習：</div>
              <div class="grid grid-cols-3 gap-2.5">
                <button onclick="window.NekoDojo.gradeFlashcard('wrong')" class="py-3 px-2 rounded-2xl bg-rose-50 border-2 border-rose-300 text-rose-800 font-extrabold text-sm hover:bg-rose-100 transition">
                  💧 忘了<div class="text-[11px] font-normal">加權重考</div>
                </button>
                <button onclick="window.NekoDojo.gradeFlashcard('hesitate')" class="py-3 px-2 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-900 font-extrabold text-sm hover:bg-amber-100 transition">
                  🤔 想一下<div class="text-[11px] font-normal">稍微複習</div>
                </button>
                <button onclick="window.NekoDojo.gradeFlashcard('correct')" class="py-3 px-2 rounded-2xl bg-emerald-50 border-2 border-emerald-400 text-emerald-900 font-extrabold text-sm hover:bg-emerald-100 transition">
                  ⚡ 秒答！<div class="text-[11px] font-normal">熟練 +1</div>
                </button>
              </div>
            </div>
          `}
        </div>
      </div>
    `;
  }

  function flipFlashcard() {
    fcFlipped = true;
    const ch = fcDeck[fcIndex];
    window.NekoAudio.playChime("flip");
    setTimeout(() => window.NekoAudio.speak(ch), 120);
    window.NekoApp.refreshDojo();
  }

  function gradeFlashcard(outcome) {
    const ch = fcDeck[fcIndex];
    const res = window.NekoStorage.recordKanaAttempt(ch, outcome, false);
    if (outcome === "correct") {
      window.NekoAudio.playChime(res && res.justCertified ? "stamp" : "correct");
      if (res && res.justCertified) window.NekoApp.showToast(`🏅 太棒了！「${ch}」達成無拼音連對 3 次認證！`);
    } else if (outcome === "wrong") {
      window.NekoAudio.playChime("wrong");
    }
    fcIndex += 1;
    fcFlipped = false;
    window.NekoApp.refreshDojo();
  }

  function restartFlashcards() {
    buildFlashcardDeck();
    window.NekoApp.refreshDojo();
  }

  // ==================== 2. AUTO-SCORED SOLO DRILL ====================
  function generateNextDrill() {
    drillAnswered = false;
    drillPeeked = false;
    const pool = getScopedPool();

    if (drillSubtype === "word_decode") {
      const words = getUnlockedDecodableWords();
      if (words.length < 4) {
        drillSubtype = "listen_kana";
      } else {
        const shuffled = words.slice().sort(() => Math.random() - 0.5);
        const target = shuffled[0];
        const distractors = shuffled.filter(w => w.zh !== target.zh).slice(0, 3);
        const options = [target].concat(distractors).sort(() => Math.random() - 0.5);
        const ansIdx = options.findIndex(o => o.jp === target.jp);
        drillQ = {
          kind: "word_decode",
          targetChar: target.moras[0],
          word: target,
          options: options.map(o => ({ label: `${o.emoji || "✨"} ${o.zh}`, sub: o.jp })),
          answer: ansIdx
        };
        return;
      }
    }

    const chosen = window.NekoStorage.pickWeightedKana(pool, 1)[0];
    const others = pool.filter(c => c !== chosen).sort(() => Math.random() - 0.5).slice(0, 3);
    // If pool has fewer than 4 items, supplement from seion
    while (others.length < 3) {
      const extra = window.KANA_MASTER.seion[Math.floor(Math.random() * 15)].char;
      if (extra !== chosen && !others.includes(extra)) others.push(extra);
    }
    const opts = [chosen].concat(others).sort(() => Math.random() - 0.5);
    const ansIdx = opts.indexOf(chosen);

    drillQ = {
      kind: drillSubtype,
      targetChar: chosen,
      options: opts.map(ch => {
        const info = window.KANA_MASTER.map[ch] || { romaji: ch, zhuyin: "" };
        return {
          ch,
          romaji: info.romaji,
          zhuyin: info.zhuyin || "",
          kanji: info.kanjiOrigin ? info.kanjiOrigin.kanji : ""
        };
      }),
      answer: ansIdx
    };
  }

  function renderDrillMode(stage) {
    if (!drillQ) generateNextDrill();
    const info = window.KANA_MASTER.map[drillQ.targetChar] || {};

    stage.innerHTML = `
      <div class="ghibli-card rounded-3xl p-6 sm:p-8 max-w-2xl mx-auto space-y-5">
        <!-- Sub-mode selector & combo -->
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap gap-1.5">
            ${[
              { id: "listen_kana", label: "👂 聽音選字" },
              { id: "kana_sound", label: "👀 看字選讀音" },
              { id: "word_decode", label: "📖 純假名拼讀" }
            ].map(s => `
              <button onclick="window.NekoDojo.setDrillSubtype('${s.id}')"
                class="text-xs font-bold px-3 py-1.5 rounded-xl border transition ${drillSubtype === s.id
                  ? "bg-[#2e241b] text-white border-[#2e241b]"
                  : "bg-[#f6eedc] text-[#2e241b] border-[#decba8] hover:bg-amber-100"}">
                ${s.label}
              </button>
            `).join("")}
          </div>
          <div class="text-xs font-extrabold text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
            🔥 連對 ${drillCombo}｜答對 ${drillScore.right}/${drillScore.total}
          </div>
        </div>

        <!-- Prompt Box -->
        <div class="rounded-3xl border-2 border-[#decba8] bg-gradient-to-b from-[#fffdf8] to-[#f8f0dc] p-6 text-center">
          ${drillQ.kind === "listen_kana" ? `
            <p class="text-sm font-bold text-[#6e5c49] mb-3">按下播放鍵聽標準日語發音，選出正確的假名！</p>
            <button onclick="window.NekoAudio.speak('${drillQ.targetChar}')" class="px-6 py-4 rounded-2xl bg-[#c44d34] text-white font-extrabold text-lg shadow hover:bg-[#ad3f27] transition">
              🔊 播放這個假名的聲音
            </button>
            ${drillPeeked ? `<div class="mt-3 text-xs font-bold text-amber-800 bg-amber-100 inline-block px-3 py-1 rounded-full">💡 偷看提示：${esc(info.romaji)}（${esc(info.zhuyin || "")}）${info.kanjiOrigin ? `｜字源「${info.kanjiOrigin.kanji}」` : ""}</div>` : ""}
          ` : drillQ.kind === "kana_sound" ? `
            <p class="text-sm font-bold text-[#6e5c49] mb-1">看到這個假名，立刻選出正確的讀音！</p>
            <div class="font-jp text-8xl font-black text-[#2e241b] my-2">${drillQ.targetChar}</div>
            ${drillPeeked && info.kanjiOrigin ? `<div class="text-xs font-bold text-amber-800 bg-amber-100 inline-block px-3 py-1 rounded-full">💡 偷看字源提示：漢字「${info.kanjiOrigin.kanji}」</div>` : ""}
          ` : `
            <p class="text-sm font-bold text-[#6e5c49] mb-1">100% 已學假名！讀讀看這個單字是什麼意思？</p>
            <div class="font-jp text-5xl sm:text-6xl font-black text-[#2e241b] my-3 tracking-wider">${esc(drillQ.word.jp)}</div>
            <div class="flex justify-center gap-2">
              <button onclick="window.NekoAudio.speak('${esc(drillQ.word.jp)}')" class="text-xs font-bold px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-900 hover:bg-emerald-200">
                🔊 聽發音提示
              </button>
              ${!drillPeeked && !drillAnswered ? `
                <button onclick="window.NekoDojo.peekDrill()" class="text-xs font-bold px-3 py-1.5 rounded-full bg-amber-100 text-amber-900 hover:bg-amber-200">
                  👀 偷看拼音
                </button>
              ` : ""}
            </div>
            ${drillPeeked ? `<div class="mt-2 text-xs font-bold text-amber-800">拼音：${esc(drillQ.word.romaji)}（${esc(drillQ.word.zhuyin)}）</div>` : ""}
          `}

          ${drillQ.kind !== "word_decode" && !drillPeeked && !drillAnswered ? `
            <div class="mt-3">
              <button onclick="window.NekoDojo.peekDrill()" class="text-xs font-semibold text-[#6e5c49] underline hover:text-[#c44d34]">
                👀 真的想不起來？點一下偷看字源／提示（不計無拼音連對）
              </button>
            </div>
          ` : ""}
        </div>

        <!-- 4 Options -->
        <div class="grid grid-cols-2 gap-3">
          ${drillQ.options.map((opt, idx) => {
            let cls = "bg-[#fffcf5] border-[#decba8] hover:border-[#c44d34] hover:bg-amber-50";
            if (drillAnswered) {
              if (idx === drillQ.answer) cls = "bg-emerald-50 border-emerald-500 text-emerald-900 ring-2 ring-emerald-300";
              else cls = "bg-stone-50 border-stone-200 opacity-60";
            }
            if (drillQ.kind === "listen_kana") {
              return `
                <button ${drillAnswered ? "disabled" : ""} onclick="window.NekoDojo.answerDrill(${idx})"
                  class="p-5 rounded-2xl border-2 text-center transition ${cls}">
                  <div class="font-jp text-5xl font-black">${opt.ch}</div>
                  ${drillAnswered ? `<div class="text-xs font-bold mt-1 text-[#6e5c49]">${esc(opt.romaji)} ${opt.kanji ? `(${opt.kanji})` : ""}</div>` : ""}
                </button>
              `;
            }
            if (drillQ.kind === "kana_sound") {
              return `
                <button ${drillAnswered ? "disabled" : ""} onclick="window.NekoDojo.answerDrill(${idx})"
                  class="p-4 rounded-2xl border-2 text-center transition ${cls}">
                  <div class="text-2xl font-extrabold">${esc(opt.romaji)}</div>
                  <div class="text-xs text-[#6e5c49] mt-0.5">${esc(opt.zhuyin)}</div>
                </button>
              `;
            }
            return `
              <button ${drillAnswered ? "disabled" : ""} onclick="window.NekoDojo.answerDrill(${idx})"
                class="p-4 rounded-2xl border-2 text-center transition ${cls}">
                <div class="text-base font-extrabold">${esc(opt.label)}</div>
                ${drillAnswered ? `<div class="font-jp text-xs text-[#6e5c49] mt-1">${esc(opt.sub)}</div>` : ""}
              </button>
            `;
          }).join("")}
        </div>

        ${drillAnswered ? `
          <div class="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-[#e4d4b4]">
            <div class="text-sm text-[#2e241b]">
              ${drillQ.kind === "word_decode"
                ? `📖 <b>${esc(drillQ.word.jp)}</b>（${esc(drillQ.word.romaji)}）＝ ${esc(drillQ.word.zh)}`
                : `✨ <b>${drillQ.targetChar}</b>（${esc(info.romaji)}）${info.kanjiOrigin ? `— 來自漢字「${info.kanjiOrigin.kanji}」：${esc(info.kanjiOrigin.evolution)}` : ""}`}
            </div>
            <button onclick="window.NekoDojo.nextDrill()" class="shrink-0 px-5 py-2.5 rounded-2xl bg-[#c44d34] text-white font-extrabold text-sm hover:bg-[#ad3f27]">
              下一題 →
            </button>
          </div>
        ` : ""}
      </div>
    `;

    if (drillQ.kind === "listen_kana" && !drillAnswered && window.NekoStorage.getState().autoVoice) {
      setTimeout(() => window.NekoAudio.speak(drillQ.targetChar), 180);
    }
  }

  function peekDrill() {
    drillPeeked = true;
    window.NekoApp.refreshDojo();
  }

  function answerDrill(idx) {
    if (drillAnswered) return;
    drillAnswered = true;
    drillScore.total += 1;
    const isRight = idx === drillQ.answer;

    if (isRight) {
      drillScore.right += 1;
      drillCombo += 1;
      const res = window.NekoStorage.recordKanaAttempt(drillQ.targetChar, "correct", drillPeeked);
      window.NekoAudio.playChime(res && res.justCertified ? "stamp" : "correct");
      if (res && res.justCertified) window.NekoApp.showToast(`🏅 恭喜！「${drillQ.targetChar}」解鎖無拼音認證！`);
    } else {
      drillCombo = 0;
      window.NekoStorage.recordKanaAttempt(drillQ.targetChar, "wrong", drillPeeked);
      window.NekoAudio.playChime("wrong");
    }

    if (drillQ.kind === "kana_sound") {
      setTimeout(() => window.NekoAudio.speak(drillQ.targetChar), 260);
    } else if (drillQ.kind === "word_decode") {
      setTimeout(() => window.NekoAudio.speak(drillQ.word.jp), 260);
    }
    window.NekoApp.refreshDojo();
  }

  function nextDrill() {
    generateNextDrill();
    window.NekoApp.refreshDojo();
  }

  // ==================== 3. CONFUSABLE KANA 2-CHOICE DUEL ====================
  function pickNextConfusable() {
    confAnswered = false;
    const maxL = window.NekoStorage.getEffectiveUnlockedLesson();
    let eligible = window.KANA_MASTER.confusables.filter(p => p.minLesson <= maxL);
    if (!eligible.length) eligible = [window.KANA_MASTER.confusables[0]];
    confPair = eligible[Math.floor(Math.random() * eligible.length)];
    confTarget = confPair.pair[Math.random() < 0.5 ? 0 : 1];
  }

  function renderConfusableMode(stage) {
    if (!confPair) pickNextConfusable();
    const maxL = window.NekoStorage.getEffectiveUnlockedLesson();
    const unlockedCount = window.KANA_MASTER.confusables.filter(p => p.minLesson <= maxL).length;
    const tInfo = window.KANA_MASTER.map[confTarget];

    stage.innerHTML = `
      <div class="ghibli-card rounded-3xl p-6 sm:p-8 max-w-2xl mx-auto space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="text-xs font-extrabold px-2.5 py-1 rounded-full bg-rose-100 text-rose-800">⚔️ ${esc(confPair.title)}</span>
            <span class="text-xs text-[#6e5c49] ml-2">已解鎖 ${unlockedCount}/${window.KANA_MASTER.confusables.length} 組大魔王</span>
          </div>
          <span class="text-xs font-extrabold text-amber-800 bg-amber-100 px-3 py-1 rounded-full">🔥 連勝 ${confCombo}</span>
        </div>

        <div class="rounded-3xl border-2 border-[#decba8] bg-gradient-to-b from-[#fffdf8] to-[#f8f0dc] p-6 text-center">
          <p class="text-sm font-bold text-[#6e5c49] mb-3">專治臉盲！聽標準發音，立刻分辨這對長超像的雙胞胎：</p>
          <button onclick="window.NekoAudio.speak('${confTarget}')" class="px-6 py-4 rounded-2xl bg-[#c44d34] text-white font-extrabold text-lg shadow hover:bg-[#ad3f27] transition">
            🔊 聽聲音：哪一個是「${confAnswered ? esc(tInfo.romaji) : "？"}」
          </button>
        </div>

        <div class="grid grid-cols-2 gap-4">
          ${confPair.pair.map(ch => {
            const kInfo = window.KANA_MASTER.map[ch];
            let cls = "bg-[#fffcf5] border-[#decba8] hover:border-[#c44d34] hover:bg-amber-50";
            if (confAnswered) {
              if (ch === confTarget) cls = "bg-emerald-50 border-emerald-500 ring-2 ring-emerald-300";
              else cls = "bg-stone-50 border-stone-200 opacity-65";
            }
            return `
              <button ${confAnswered ? "disabled" : ""} onclick="window.NekoDojo.answerConfusable('${ch}')"
                class="p-6 rounded-3xl border-2 text-center transition ${cls}">
                <div class="font-jp text-7xl font-black text-[#2e241b]">${ch}</div>
                ${confAnswered ? `
                  <div class="mt-2 text-sm font-extrabold text-[#c44d34]">${esc(kInfo.romaji)}（${esc(kInfo.zhuyin)}）</div>
                  <div class="text-xs text-[#6e5c49]">字源「${kInfo.kanjiOrigin ? kInfo.kanjiOrigin.kanji : ""}」</div>
                ` : ""}
              </button>
            `;
          }).join("")}
        </div>

        ${confAnswered ? `
          <div class="rounded-2xl bg-amber-50 border border-amber-300 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 fade-in-up">
            <div class="text-sm text-[#2e241b]">
              <b class="text-amber-900">💡 貓咪老師辨識口訣：</b>${esc(confPair.tip)}
            </div>
            <button onclick="window.NekoDojo.nextConfusable()" class="shrink-0 px-5 py-2.5 rounded-2xl bg-[#c44d34] text-white font-extrabold text-sm hover:bg-[#ad3f27]">
              下一組對決 →
            </button>
          </div>
        ` : ""}
      </div>
    `;

    if (!confAnswered && window.NekoStorage.getState().autoVoice) {
      setTimeout(() => window.NekoAudio.speak(confTarget), 180);
    }
  }

  function answerConfusable(ch) {
    if (confAnswered) return;
    confAnswered = true;
    const isRight = ch === confTarget;
    if (isRight) {
      confCombo += 1;
      const res = window.NekoStorage.recordKanaAttempt(confTarget, "correct", false);
      window.NekoAudio.playChime(res && res.justCertified ? "stamp" : "correct");
      if (res && res.justCertified) window.NekoApp.showToast(`🏅 太強了！「${confTarget}」達成無拼音認證！`);
    } else {
      confCombo = 0;
      window.NekoStorage.recordKanaAttempt(confTarget, "wrong", false);
      window.NekoStorage.recordKanaAttempt(ch, "hesitate", false);
      window.NekoAudio.playChime("wrong");
    }
    window.NekoApp.refreshDojo();
  }

  function nextConfusable() {
    pickNextConfusable();
    window.NekoApp.refreshDojo();
  }

  // ==================== 4. 50-ON MASTERY HEATMAP ====================
  function getHeatClass(ch, unlockedSet) {
    if (!unlockedSet.has(ch)) return { cls: "heat-locked", icon: "🔒", label: "未解鎖" };
    const st = window.NekoStorage.getMember().kanaStats[ch];
    if (st && st.certified) return { cls: "heat-certified", icon: "🏅", label: "無拼音認證" };
    if (st && (st.wrong > 0 || st.weight >= 1.6)) return { cls: "heat-weak", icon: "🔥", label: "常錯加強" };
    return { cls: "heat-learning", icon: "🌱", label: "學習中" };
  }

  function renderHeatmapMode(stage) {
    const unlockedSet = window.KANA_MASTER.getCumulativeKanaUpTo(window.NekoStorage.getEffectiveUnlockedLesson());

    const rowsSeion = [
      ["あ","い","う","え","お"],
      ["か","き","く","け","こ"],
      ["さ","し","す","せ","そ"],
      ["た","ち","つ","て","と"],
      ["な","に","ぬ","ね","の"],
      ["は","ひ","ふ","へ","ほ"],
      ["ま","み","む","め","も"],
      ["や","","ゆ","","よ"],
      ["ら","り","る","れ","ろ"],
      ["わ","","","","を"],
      ["ん","","","",""]
    ];
    const rowsDakuten = [
      ["が","ぎ","ぐ","げ","ご"],
      ["ざ","じ","ず","ぜ","ぞ"],
      ["だ","ぢ","づ","で","ど"],
      ["ば","び","ぶ","べ","ぼ"],
      ["ぱ","ぴ","ぷ","ぺ","ぽ"]
    ];

    stage.innerHTML = `
      <div class="ghibli-card rounded-3xl p-5 sm:p-6 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex gap-2">
            ${[
              { id: "seion", label: "46 清音表" },
              { id: "dakuten", label: "25 濁音・半濁音" },
              { id: "yoon", label: "33 拗音表" }
            ].map(t => `
              <button onclick="window.NekoDojo.setHeatTab('${t.id}')"
                class="text-xs font-extrabold px-3.5 py-2 rounded-xl border transition ${heatTab === t.id
                  ? "bg-[#2e241b] text-white border-[#2e241b]"
                  : "bg-[#f6eedc] text-[#2e241b] border-[#decba8] hover:bg-amber-100"}">
                ${t.label}
              </button>
            `).join("")}
          </div>
          <div class="flex flex-wrap gap-2 text-[11px] font-bold">
            <span class="px-2 py-0.5 rounded-full heat-certified border">🏅 無拼音認證</span>
            <span class="px-2 py-0.5 rounded-full heat-weak border">🔥 常錯加強</span>
            <span class="px-2 py-0.5 rounded-full heat-learning border">🌱 學習中</span>
            <span class="px-2 py-0.5 rounded-full heat-locked border">🔒 未解鎖</span>
          </div>
        </div>

        <p class="text-xs text-[#6e5c49]">💡 點擊任何已解鎖假名，馬上播標準音並彈出「漢字字源卡片＋筆順動畫」！（按「家長預覽」可解鎖全部檢視）</p>

        ${heatTab === "yoon" ? `
          <div class="grid grid-cols-3 sm:grid-cols-6 gap-2">
            ${window.KANA_MASTER.yoon.map(item => {
              const h = getHeatClass(item.char, unlockedSet);
              const unlocked = unlockedSet.has(item.char);
              return `
                <button ${unlocked ? `onclick="window.NekoDojo.inspectKana('${item.char}')"` : "disabled"}
                  class="p-2.5 rounded-2xl border-2 text-center transition ${h.cls} ${unlocked ? "hover:scale-[1.03] cursor-pointer" : "cursor-not-allowed opacity-70"}">
                  <div class="font-jp text-2xl font-black">${item.char}</div>
                  <div class="text-[11px] font-bold">${unlocked ? esc(item.romaji) : "L12"} ${h.icon}</div>
                </button>
              `;
            }).join("")}
          </div>
        ` : `
          <div class="space-y-2 max-w-xl mx-auto">
            ${(heatTab === "seion" ? rowsSeion : rowsDakuten).map(row => `
              <div class="grid grid-cols-5 gap-2">
                ${row.map(ch => {
                  if (!ch) return `<div></div>`;
                  const info = window.KANA_MASTER.map[ch];
                  const h = getHeatClass(ch, unlockedSet);
                  const unlocked = unlockedSet.has(ch);
                  return `
                    <button ${unlocked ? `onclick="window.NekoDojo.inspectKana('${ch}')"` : "disabled"}
                      class="p-2.5 rounded-2xl border-2 text-center transition ${h.cls} ${unlocked ? "hover:scale-[1.04] cursor-pointer" : "cursor-not-allowed opacity-70"}">
                      <div class="flex justify-between items-start text-[10px] leading-none">
                        <span class="opacity-70">${info && info.kanjiOrigin ? info.kanjiOrigin.kanji : ""}</span>
                        <span>${h.icon}</span>
                      </div>
                      <div class="font-jp text-3xl font-black leading-tight my-0.5">${ch}</div>
                      <div class="text-[11px] font-bold">${unlocked ? esc(info.romaji) : `L${String(info.lesson).padStart(2, "0")}`}</div>
                    </button>
                  `;
                }).join("")}
              </div>
            `).join("")}
          </div>
        `}
      </div>
    `;
  }

  function inspectKana(ch) {
    const info = window.KANA_MASTER.map[ch];
    if (!info) return;
    window.NekoAudio.speak(ch);
    const stat = window.NekoStorage.getKanaStat(ch);
    const modal = document.getElementById("kana-inspect-modal");
    const body = document.getElementById("kana-inspect-body");
    if (!modal || !body) return;

    const hasStrokes = !!(window.KANA_STROKES && window.KANA_STROKES[ch]);
    body.innerHTML = `
      <div class="space-y-4">
        <div class="flex items-center justify-between gap-2 pr-10">
          <div class="flex items-center gap-3">
            <span class="font-jp text-5xl font-black text-[#2e241b]">${ch}</span>
            <div>
              <div class="flex items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-full bg-[#c44d34] text-white font-extrabold text-sm">${esc(info.romaji)}</span>
                ${info.zhuyin ? `<span class="text-xs font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded-full">${esc(info.zhuyin)}</span>` : ""}
              </div>
              <div class="text-xs text-[#6e5c49] mt-1">
                ${stat.certified ? "🏅 已獲無拼音認證" : `無拼音連對 ${stat.streakNoPeek}/3`}｜答對 ${stat.correct} 次・答錯 ${stat.wrong} 次
              </div>
            </div>
          </div>
          <button onclick="window.NekoAudio.speak('${ch}')" class="px-3.5 py-2 rounded-xl bg-emerald-100 text-emerald-900 font-bold text-sm hover:bg-emerald-200">
            🔊 聽標準音
          </button>
        </div>

        ${info.kanjiOrigin ? `
          <div class="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-sm">
            <div class="font-extrabold text-amber-900">📜 漢字草書字源：${info.kanjiOrigin.kanji} → ${ch}</div>
            <div class="text-xs text-[#6e5c49] mt-0.5">${esc(info.kanjiOrigin.evolution)}</div>
            <div class="text-[#2e241b] mt-1">${esc(info.kanjiOrigin.tip)}</div>
          </div>
        ` : (info.tip ? `<div class="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-sm text-[#2e241b]">💡 ${esc(info.tip)}</div>` : "")}

        ${info.mouth ? `<div class="text-xs text-[#6e5c49] bg-[#f6eedc] rounded-xl p-3">👄 <b>發音口型：</b>${esc(info.mouth)}</div>` : ""}

        ${hasStrokes ? `
          <div class="flex flex-col items-center gap-2">
            <svg id="inspect-stroke-svg" viewBox="0 0 1024 1024" class="w-44 h-44 bg-[#fffcf5] border-2 border-[#decba8] rounded-2xl"></svg>
            <button onclick="window.NekoStrokes.renderStrokeSvg(document.getElementById('inspect-stroke-svg'), '${ch}', true)" class="text-xs font-bold px-3.5 py-1.5 rounded-xl bg-[#2e241b] text-white hover:bg-[#463628]">
              ▶️ 重播標準筆順動畫
            </button>
          </div>
        ` : ""}
      </div>
    `;
    modal.classList.remove("hidden");
    if (hasStrokes) {
      setTimeout(() => {
        window.NekoStrokes.renderStrokeSvg(document.getElementById("inspect-stroke-svg"), ch, true);
      }, 60);
    }
  }

  function closeInspect() {
    const modal = document.getElementById("kana-inspect-modal");
    if (modal) modal.classList.add("hidden");
  }

  window.NekoDojo = {
    render,
    setMode(m) {
      dojoMode = m;
      if (m === "flashcard") buildFlashcardDeck();
      if (m === "drill") { drillQ = null; }
      if (m === "confusable") { confPair = null; }
      window.NekoApp.refreshDojo();
    },
    setScope(s) {
      scopeFilter = s;
      fcDeck = [];
      drillQ = null;
      window.NekoApp.refreshDojo();
    },
    setDrillSubtype(st) {
      drillSubtype = st;
      drillQ = null;
      window.NekoApp.refreshDojo();
    },
    setHeatTab(ht) {
      heatTab = ht;
      window.NekoApp.refreshDojo();
    },
    flipFlashcard,
    gradeFlashcard,
    restartFlashcards,
    peekDrill,
    answerDrill,
    nextDrill,
    answerConfusable,
    nextConfusable,
    inspectKana,
    closeInspect
  };
})();
