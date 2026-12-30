/**
 * 🎬 番外篇互動引擎（輕鬆、無複雜角色分工、點一下就能馬上用）
 * - 分類：🏡 日常輕鬆講（18 句） / ✈️ 日本旅行必用（24 句） / ⭐ 口袋筆記
 * - 特色：一鍵聽發音、0.7x 慢速、羅馬拼音／諧音救急開關、即時中文快搜、
 *         2 句實境快問快答、⚡ 旅行一秒點讀列、以及「📱 大字卡」給店員看！
 */
(function () {
  const FAV_KEY = "neko_extras_favorites_v1";

  let activeSection = "daily"; // daily | travel | favorites
  let activeEpId = "ep1";
  let showRomaji = true;
  let showHint = true;
  let searchQuery = "";
  let pairPlayingIdx = -1;
  let pairTimers = [];

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loadFavorites() {
    try {
      const raw = localStorage.getItem(FAV_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (e) {
      return new Set();
    }
  }

  function saveFavorites(set) {
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify(Array.from(set)));
    } catch (e) {}
  }

  function getAllPhrases() {
    const data = window.NEKO_EXTRAS;
    if (!data) return [];
    const out = [];
    data.episodes.forEach(ep => {
      ep.phrases.forEach(p => {
        out.push(Object.assign({}, p, { epId: ep.id, epBadge: ep.badge, section: ep.section }));
      });
    });
    return out;
  }

  function stopSkitAutoplay() {
    pairTimers.forEach(t => clearTimeout(t));
    pairTimers = [];
    pairPlayingIdx = -1;
    if (window.NekoAudio) window.NekoAudio.stopAll();
  }

  function renderParticles(type) {
    if (type === "petal") {
      return Array.from({ length: 7 }, (_, i) => {
        const left = 8 + i * 12.5;
        const dur = 7.5 + (i % 4) * 1.3;
        const delay = -(i * 1.1);
        return `<span class="petal" style="left:${left}%;--dur:${dur}s;--delay:${delay}s;"></span>`;
      }).join("");
    }
    return Array.from({ length: 7 }, (_, i) => {
      const left = 10 + i * 12.5;
      const bottom = 10 + (i % 3) * 14;
      const size = 10 + (i % 3) * 5;
      const dur = 6 + (i % 3) * 1.7;
      const delay = -(i * 0.9);
      return `<span class="sun-mote" style="left:${left}%;bottom:${bottom}%;width:${size}px;height:${size}px;--dur:${dur}s;--delay:${delay}s;"></span>`;
    }).join("");
  }

  function renderPhraseCard(p, favSet, showSectionTag) {
    const isFav = favSet.has(p.id);
    const safeJp = esc(p.jp).replace(/'/g, "");
    const safeZh = esc(p.zh).replace(/'/g, "");
    const safeRomaji = esc(p.romaji).replace(/'/g, "");
    return `
      <div class="ghibli-card rounded-2xl p-4 flex flex-col justify-between gap-2.5">
        <div class="space-y-2">
          <!-- Compact Tag & Favorite -->
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${p.section === "travel" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900"}">
                ${esc(p.tag)}
              </span>
              ${showSectionTag ? `<span class="text-[11px] font-bold text-[#8d7d69]">${esc(p.epBadge)}</span>` : ""}
            </div>
            <button onclick="window.NekoExtras.toggleFav('${esc(p.id)}')" title="${isFav ? "移出口袋筆記" : "加入口袋筆記"}"
              class="text-xs font-extrabold px-2.5 py-0.5 rounded-full border transition ${isFav ? "bg-amber-400 text-[#2e241b] border-amber-500" : "bg-white text-[#6e5c49] border-[#e4d4b4] hover:bg-amber-50"}">
              ${isFav ? "⭐ 已收藏" : "☆ 收藏"}
            </button>
          </div>

          <!-- Big Clear Chinese Meaning -->
          <div class="text-base sm:text-lg font-extrabold text-[#2e241b] leading-snug">
            ${esc(p.zh)}
          </div>

          <!-- Tappable Japanese Box -->
          <button onclick="window.NekoAudio.speak('${safeJp}')" class="w-full text-left p-3 rounded-xl bg-[#faf6ec] border border-[#e4d4b4] hover:border-[#c44d34] transition space-y-1">
            <div class="font-jp text-lg sm:text-xl font-extrabold text-[#c44d34] leading-snug">
              ${esc(p.jp)}
            </div>
            ${showRomaji ? `<div class="text-xs font-mono font-bold text-[#6e5c49]">${esc(p.romaji)}</div>` : ""}
            ${showHint ? `<div class="text-xs font-bold text-emerald-800">🗣️ ${esc(p.hint)}</div>` : ""}
          </button>

          <!-- Concise 1-Line Tip -->
          <div class="text-xs text-[#6e5c49] leading-relaxed">
            💡 ${esc(p.tip)}
          </div>
        </div>

        <!-- Compact Action Row -->
        <div class="flex items-center gap-2 pt-2 border-t border-[#ece0c6]">
          <button onclick="window.NekoAudio.speak('${safeJp}', { slow: false })"
            class="flex-1 px-3 py-2 rounded-xl bg-[#c44d34] text-white text-xs font-extrabold hover:bg-[#ad3f27] transition">
            🔊 聽發音
          </button>
          <button onclick="window.NekoAudio.speak('${safeJp}', { slow: true })"
            class="px-3 py-2 rounded-xl bg-[#f6eedc] border border-[#decba8] text-[#2e241b] text-xs font-extrabold hover:bg-amber-100 transition">
            🐢 0.7x
          </button>
          <button onclick="window.NekoExtras.openShowCard('${safeJp}', '${safeZh}', '${safeRomaji}')"
            class="px-3 py-2 rounded-xl bg-[#2e241b] text-amber-100 text-xs font-extrabold hover:bg-[#463628] transition" title="放大給對方看">
            📱 大字卡
          </button>
        </div>
      </div>
    `;
  }

  function render(container) {
    if (!container || !window.NEKO_EXTRAS) return;
    const data = window.NEKO_EXTRAS;
    const favSet = loadFavorites();
    const q = searchQuery.trim().toLowerCase();

    const sectionEps = data.episodes.filter(e => e.section === activeSection);
    if (activeSection !== "favorites" && !sectionEps.some(e => e.id === activeEpId)) {
      activeEpId = sectionEps[0] ? sectionEps[0].id : data.episodes[0].id;
    }
    const activeEp = data.episodes.find(e => e.id === activeEpId) || data.episodes[0];

    let searchMatches = [];
    if (q) {
      searchMatches = getAllPhrases().filter(p =>
        p.zh.toLowerCase().includes(q) ||
        p.jp.toLowerCase().includes(q) ||
        p.romaji.toLowerCase().includes(q) ||
        p.tag.toLowerCase().includes(q) ||
        p.tip.toLowerCase().includes(q)
      );
    }

    const favPhrases = getAllPhrases().filter(p => favSet.has(p.id));

    container.innerHTML = `
      <div class="space-y-5 fade-in-up">
        <!-- Clean Breezy Header -->
        <div class="ghibli-paper rounded-3xl p-4 sm:p-5 ghibli-shadow space-y-3.5">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div class="space-y-1">
              <div class="inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-0.5 rounded-full bg-amber-400 text-[#2e241b]">
                <span>🎬 免五十音番外篇</span>
                <span>・</span>
                <span>點一下馬上開口</span>
              </div>
              <h1 class="text-xl sm:text-2xl font-extrabold text-[#2e241b]">
                輕鬆開口常用句：日常聊天 × 日本旅行
              </h1>
              <p class="text-xs sm:text-sm text-[#6e5c49]">
                不用背五十音、沒有複雜劇本！精選 <b>42 句</b> 輕鬆自然、今天就能直接脫口而出的超常用日文。
              </p>
            </div>
            <div class="flex flex-wrap items-center gap-2 shrink-0">
              <button onclick="window.NekoExtras.toggleRomaji()"
                class="text-xs font-extrabold px-3 py-1.5 rounded-xl border transition ${showRomaji ? "bg-emerald-700 text-white border-emerald-800" : "bg-white text-[#6e5c49] border-[#decba8]"}">
                🔤 羅馬拼音：${showRomaji ? "開" : "關"}
              </button>
              <button onclick="window.NekoExtras.toggleHint()"
                class="text-xs font-extrabold px-3 py-1.5 rounded-xl border transition ${showHint ? "bg-[#c44d34] text-white border-[#a33b25]" : "bg-white text-[#6e5c49] border-[#decba8]"}">
                🗣️ 諧音輔助：${showHint ? "開" : "關"}
              </button>
            </div>
          </div>

          <!-- Category Tabs + Quick Search -->
          <div class="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 pt-3 border-t border-[#e4d4b4]">
            <div class="flex items-center gap-2 flex-wrap">
              <button onclick="window.NekoExtras.setSection('daily')"
                class="text-xs sm:text-sm font-extrabold px-4 py-2 rounded-xl border transition ${activeSection === "daily" && !q ? "bg-[#2e241b] text-white border-[#2e241b]" : "bg-white text-[#2e241b] border-[#decba8] hover:bg-amber-50"}">
                🏡 日常輕鬆講（18 句）
              </button>
              <button onclick="window.NekoExtras.setSection('travel')"
                class="text-xs sm:text-sm font-extrabold px-4 py-2 rounded-xl border transition ${activeSection === "travel" && !q ? "bg-[#2e241b] text-white border-[#2e241b]" : "bg-white text-[#2e241b] border-[#decba8] hover:bg-amber-50"}">
                ✈️ 日本旅行必用（24 句）
              </button>
              <button onclick="window.NekoExtras.setSection('favorites')"
                class="text-xs sm:text-sm font-extrabold px-4 py-2 rounded-xl border transition ${activeSection === "favorites" && !q ? "bg-amber-500 text-white border-amber-500" : "bg-white text-[#2e241b] border-[#decba8] hover:bg-amber-50"}">
                ⭐ 口袋筆記 (${favSet.size})
              </button>
            </div>

            <div class="relative flex-1 max-w-md">
              <input id="extras-search-input" type="text" value="${esc(searchQuery)}"
                oninput="window.NekoExtras.setSearch(this.value)"
                placeholder="🔍 快搜：廁所、點餐、刷卡、免稅、好吃..."
                class="extras-search w-full px-4 py-2 pr-10 rounded-xl bg-white border border-[#decba8] text-xs sm:text-sm text-[#2e241b]" />
              ${q ? `<button onclick="window.NekoExtras.clearSearch()" class="absolute right-2 top-2 w-6 h-6 rounded-full bg-[#f6eedc] text-xs font-extrabold text-[#6e5c49]">✕</button>` : ""}
            </div>
          </div>
        </div>

        ${q ? `
          <!-- Instant Search Results -->
          <section class="space-y-3">
            <div class="flex items-center justify-between">
              <h2 class="text-base sm:text-lg font-extrabold text-[#2e241b]">🔍 搜尋「${esc(searchQuery)}」找到 ${searchMatches.length} 句</h2>
              <button onclick="window.NekoExtras.clearSearch()" class="text-xs font-bold text-[#c44d34] underline">清除搜尋</button>
            </div>
            ${searchMatches.length === 0
              ? `<div class="ghibli-card rounded-2xl p-6 text-center text-sm text-[#6e5c49]">找不到相關句子，試試搜「點餐」「廁所」「刷卡」「好吃」或「謝謝」喔！</div>`
              : `<div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">${searchMatches.map(p => renderPhraseCard(p, favSet, true)).join("")}</div>`}
          </section>
        ` : activeSection === "favorites" ? `
          <!-- Personal Favorites Pocketbook -->
          <section class="space-y-3">
            <div>
              <h2 class="text-lg font-extrabold text-[#2e241b]">⭐ 我的口袋常用句（${favPhrases.length} 句）</h2>
              <p class="text-xs text-[#6e5c49]">把最常用或出國要用的句子按「☆ 收藏」，需要時打開這頁一鍵發音或秀大字卡！</p>
            </div>
            ${favPhrases.length === 0
              ? `<div class="ghibli-card rounded-2xl p-7 text-center space-y-2.5">
                   <div class="text-2xl">🐾</div>
                   <div class="text-sm font-bold text-[#2e241b]">還沒有收藏的句子喔！</div>
                   <div class="text-xs text-[#6e5c49]">逛逛「日常輕鬆講」或「日本旅行必用」，喜歡的句子按「☆ 收藏」就會收進這裡。</div>
                   <div class="flex justify-center gap-2 pt-1">
                     <button onclick="window.NekoExtras.setSection('daily')" class="px-4 py-2 rounded-xl bg-[#c44d34] text-white text-xs font-extrabold">逛日常輕鬆講</button>
                     <button onclick="window.NekoExtras.setSection('travel')" class="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-extrabold">逛日本旅行必用</button>
                   </div>
                 </div>`
              : `<div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">${favPhrases.map(p => renderPhraseCard(p, favSet, true)).join("")}</div>`}
          </section>
        ` : `
          ${activeSection === "travel" ? `
            <!-- 1-Tap Travel Emergency Soundboard -->
            <section class="ghibli-card rounded-2xl p-3.5 space-y-2">
              <div class="text-xs font-extrabold text-emerald-900">⚡ 旅行一秒救急點讀列（點下去直接發音！）</div>
              <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                ${data.quickTravelChips.map(c => `
                  <button onclick="window.NekoAudio.speak('${esc(c.jp)}')"
                    class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-left transition space-y-0.5">
                    <div class="text-xs font-extrabold text-emerald-950">${c.emoji} ${esc(c.zh)}</div>
                    <div class="font-jp text-xs font-bold text-[#c44d34]">${esc(c.jp)}</div>
                    ${showHint ? `<div class="text-[10px] text-[#6e5c49]">${esc(c.hint)}</div>` : ""}
                  </button>
                `).join("")}
              </div>
            </section>
          ` : ""}

          <!-- Topic Selector Pills -->
          <div class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            ${sectionEps.map(ep => `
              <button onclick="window.NekoExtras.selectEpisode('${ep.id}')"
                class="shrink-0 px-4 py-2 rounded-2xl border-2 text-left transition ${ep.id === activeEp.id
                  ? "bg-[#c44d34] text-white border-[#a33b25] shadow-md"
                  : "bg-[#fffcf5] text-[#2e241b] border-[#decba8] hover:bg-amber-50"}">
                <div class="text-[11px] font-extrabold opacity-90">${esc(ep.badge)}</div>
                <div class="text-xs sm:text-sm font-extrabold">${esc(ep.title)}</div>
              </button>
            `).join("")}
          </div>

          <!-- Compact Ghibli Scene Banner + 2-Line Quick Exchange -->
          <section class="rounded-3xl overflow-hidden border-2 border-[#decba8] ghibli-shadow bg-[#fffcf5]">
            <div class="relative h-48 sm:h-56 overflow-hidden bg-[#241910]">
              <img src="${esc(activeEp.img)}" alt="${esc(activeEp.title)}" class="w-full h-full object-cover animate-kenburns" />
              <div class="absolute inset-0 bg-gradient-to-t from-[#241910]/85 via-[#241910]/20 to-transparent"></div>
              <div class="absolute inset-0 pointer-events-none">${renderParticles(activeEp.particles)}</div>
              <div class="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-white space-y-1">
                <span class="inline-block text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-amber-400 text-[#2e241b]">${esc(activeEp.badge)}</span>
                <h2 class="text-lg sm:text-xl font-extrabold drop-shadow">${esc(activeEp.title)}</h2>
                <p class="text-xs text-amber-100">${esc(activeEp.subtitle)}</p>
              </div>
            </div>

            <!-- Simple 2-Line Quick Example (No role complexity!) -->
            <div class="p-3.5 sm:p-4 bg-[#faf6ec] border-t border-[#e4d4b4] space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-extrabold text-[#5c4a38]">💬 2 秒情境對話範例（點一下聽怎麼接話）</span>
                <button onclick="window.NekoExtras.playPair('${activeEp.id}')"
                  class="px-3 py-1 rounded-xl text-white text-xs font-extrabold shadow transition" style="background:#346b4c">
                  ${pairPlayingIdx >= 0 ? "⏹ 停止" : "▶️ 連播 2 句"}
                </button>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
                ${activeEp.quickPair.map((line, idx) => {
                  const safeLineJp = esc(line.jp).replace(/'/g, "");
                  const isActive = pairPlayingIdx === idx;
                  return `
                    <button onclick="window.NekoAudio.speak('${safeLineJp}')"
                      class="w-full text-left p-2.5 rounded-xl border transition flex items-start justify-between gap-2 ${isActive ? "bg-amber-100 border-[#c44d34] ring-2" : "bg-white border-[#e4d4b4] hover:border-[#c44d34]"}">
                      <div class="space-y-0.5">
                        <div class="flex items-center gap-1.5 flex-wrap">
                          <span class="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-[#f6eedc] text-[#2e241b]">${esc(line.role)}</span>
                          <span class="font-jp text-sm font-extrabold text-[#2e241b]">${esc(line.jp)}</span>
                        </div>
                        ${showRomaji ? `<div class="text-[11px] font-mono text-[#8d7d69]">${esc(line.romaji)}</div>` : ""}
                        ${showHint ? `<div class="text-[11px] font-bold text-emerald-800">🗣️ ${esc(line.hint)}</div>` : ""}
                        <div class="text-xs text-[#5c4a38]">${esc(line.zh)}</div>
                      </div>
                      <span class="text-sm shrink-0">🔊</span>
                    </button>
                  `;
                }).join("")}
              </div>
            </div>
          </section>

          <!-- Clean Phrase Cards Grid -->
          <section class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            ${activeEp.phrases.map(p => renderPhraseCard(p, favSet, false)).join("")}
          </section>
        `}
      </div>
    `;
  }

  function refresh() {
    const main = document.getElementById("main-stage");
    if (main) render(main);
  }

  window.NekoExtras = {
    render,
    stopSkitAutoplay,
    setSection(sec) {
      stopSkitAutoplay();
      activeSection = sec;
      searchQuery = "";
      refresh();
    },
    selectEpisode(id) {
      stopSkitAutoplay();
      activeEpId = id;
      refresh();
    },
    toggleRomaji() {
      showRomaji = !showRomaji;
      refresh();
    },
    toggleHint() {
      showHint = !showHint;
      refresh();
    },
    setSearch(val) {
      stopSkitAutoplay();
      searchQuery = val || "";
      refresh();
      const inp = document.getElementById("extras-search-input");
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    },
    clearSearch() {
      searchQuery = "";
      refresh();
    },
    toggleFav(id) {
      const set = loadFavorites();
      if (set.has(id)) {
        set.delete(id);
        if (window.NekoApp) window.NekoApp.showToast("已從口袋筆記移除");
      } else {
        set.add(id);
        if (window.NekoAudio) window.NekoAudio.playChime("correct");
        if (window.NekoApp) window.NekoApp.showToast("⭐ 已加入口袋常用句！");
      }
      saveFavorites(set);
      refresh();
    },
    playPair(epId) {
      if (pairPlayingIdx >= 0) {
        stopSkitAutoplay();
        refresh();
        return;
      }
      const ep = window.NEKO_EXTRAS.episodes.find(e => e.id === epId);
      if (!ep || !ep.quickPair.length) return;
      let delay = 0;
      ep.quickPair.forEach((line, idx) => {
        const t = setTimeout(() => {
          pairPlayingIdx = idx;
          refresh();
          if (window.NekoAudio) window.NekoAudio.speak(line.jp);
        }, delay);
        pairTimers.push(t);
        delay += Math.max(2800, line.jp.length * 180);
      });
      const endT = setTimeout(() => {
        pairPlayingIdx = -1;
        refresh();
      }, delay + 700);
      pairTimers.push(endT);
    },
    openShowCard(jp, zh, romaji) {
      const modal = document.getElementById("travel-show-modal");
      const body = document.getElementById("travel-show-body");
      if (!modal || !body) return;
      const safeJp = esc(jp).replace(/'/g, "");
      body.innerHTML = `
        <div class="text-center space-y-4 py-2">
          <div class="text-xs font-extrabold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 inline-block">
            📱 指指通大字卡｜直接拿給店員或對方看
          </div>
          <div class="p-5 rounded-2xl bg-[#faf6ec] border-2 border-[#c44d34] space-y-2">
            <div class="font-jp show-card-jp font-extrabold text-[#2e241b] leading-snug">${esc(jp)}</div>
            ${romaji ? `<div class="text-xs font-mono text-[#8d7d69]">${esc(romaji)}</div>` : ""}
          </div>
          <div class="text-sm sm:text-base font-bold text-[#5c4a38]">${esc(zh)}</div>
          <div class="flex justify-center gap-2.5 pt-2">
            <button onclick="window.NekoAudio.speak('${safeJp}', { slow: false })"
              class="px-5 py-2.5 rounded-xl bg-[#c44d34] text-white text-sm font-extrabold shadow hover:bg-[#ad3f27]">
              🔊 播放語音
            </button>
            <button onclick="window.NekoAudio.speak('${safeJp}', { slow: true })"
              class="px-4 py-2.5 rounded-xl bg-[#f6eedc] border border-[#decba8] text-[#2e241b] text-sm font-extrabold">
              🐢 慢速播放
            </button>
          </div>
        </div>
      `;
      modal.classList.remove("hidden");
      if (window.NekoAudio) window.NekoAudio.speak(jp);
    },
    closeShowCard() {
      const modal = document.getElementById("travel-show-modal");
      if (modal) modal.classList.add("hidden");
    }
  };
})();
