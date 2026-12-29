/**
 * Multi-member localStorage persistence, strict progression unlocking,
 * SRS error weighting, 3-streak no-peek certification, parent preview toggle,
 * and portable export/import backup codes.
 */
(function () {
  const STORAGE_KEY = "neko_japanese_n3_v2";

  const PROFILES = [
    { id: "family", label: "全家共學", emoji: "👨‍👩‍👧" },
    { id: "dad", label: "爸爸", emoji: "👨" },
    { id: "mom", label: "媽媽", emoji: "👩" },
    { id: "daughter", label: "女兒", emoji: "👧" }
  ];

  function createEmptyMember() {
    return {
      unlockedLesson: 1,
      stamps: {},          // { "1": { bestScore: 100, passedAt: ISO } }
      kanaStats: {},       // { "あ": { correct, wrong, streakNoPeek, certified, weight, lastSeen } }
      tracingCount: {},    // { "あ": 3 }
      dojoSessions: 0
    };
  }

  function createDefaultState() {
    const members = {};
    PROFILES.forEach(p => { members[p.id] = createEmptyMember(); });
    return {
      version: 2,
      activeProfile: "family",
      catName: "にゃん先生",
      slowMode: false,
      autoVoice: true,
      parentPreview: false,
      members: members
    };
  }

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const base = createDefaultState();
      const merged = Object.assign({}, base, parsed);
      merged.members = Object.assign({}, base.members, parsed.members || {});
      PROFILES.forEach(p => {
        merged.members[p.id] = Object.assign(createEmptyMember(), merged.members[p.id] || {});
      });
      return merged;
    } catch (e) {
      return createDefaultState();
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota errors in private browsing
    }
  }

  function getMember(profileId) {
    const id = profileId || state.activeProfile;
    if (!state.members[id]) state.members[id] = createEmptyMember();
    return state.members[id];
  }

  function setActiveProfile(id) {
    if (!PROFILES.some(p => p.id === id)) return;
    state.activeProfile = id;
    save();
  }

  function getActiveProfileMeta() {
    return PROFILES.find(p => p.id === state.activeProfile) || PROFILES[0];
  }

  function isLessonUnlocked(lessonId) {
    if (state.parentPreview) return true;
    return lessonId <= getMember().unlockedLesson;
  }

  function getEffectiveUnlockedLesson() {
    return state.parentPreview ? 13 : getMember().unlockedLesson;
  }

  function recordLessonResult(lessonId, scorePct) {
    const m = getMember();
    const key = String(lessonId);
    const prev = m.stamps[key];
    const passed = scorePct >= 80;
    let newlyUnlocked = null;

    if (passed) {
      m.stamps[key] = {
        bestScore: prev ? Math.max(prev.bestScore, scorePct) : scorePct,
        passedAt: new Date().toISOString()
      };
      if (lessonId >= m.unlockedLesson && lessonId < 13) {
        m.unlockedLesson = lessonId + 1;
        newlyUnlocked = lessonId + 1;
      }
    }
    save();
    return { passed, newlyUnlocked };
  }

  function getKanaStat(ch) {
    const m = getMember();
    if (!m.kanaStats[ch]) {
      m.kanaStats[ch] = {
        correct: 0,
        wrong: 0,
        streakNoPeek: 0,
        certified: false,
        weight: 1.0,
        lastSeen: 0
      };
    }
    return m.kanaStats[ch];
  }

  /**
   * Record kana practice outcome for SRS weighting and 3-streak Romaji-free certification.
   * outcome: "correct" | "hesitate" | "wrong"
   * peeked: boolean (true if learner clicked "偷看提示")
   */
  function recordKanaAttempt(ch, outcome, peeked) {
    if (!ch) return null;
    const st = getKanaStat(ch);
    st.lastSeen = Date.now();
    let justCertified = false;

    if (outcome === "correct") {
      st.correct += 1;
      if (!peeked) {
        st.streakNoPeek += 1;
        st.weight = Math.max(0.45, +(st.weight * 0.72).toFixed(2));
        if (st.streakNoPeek >= 3 && !st.certified) {
          st.certified = true;
          justCertified = true;
        }
      } else {
        st.streakNoPeek = 0;
        st.weight = Math.min(5.0, +(st.weight * 1.15).toFixed(2));
      }
    } else if (outcome === "hesitate") {
      st.streakNoPeek = 0;
      st.weight = Math.min(5.5, +(st.weight * 1.3 + 0.3).toFixed(2));
    } else {
      st.wrong += 1;
      st.streakNoPeek = 0;
      st.weight = Math.min(8.0, +(st.weight * 1.75 + 1.2).toFixed(2));
    }

    save();
    return { stat: st, justCertified };
  }

  function incrementTracing(ch) {
    const m = getMember();
    m.tracingCount[ch] = (m.tracingCount[ch] || 0) + 1;
    save();
    return m.tracingCount[ch];
  }

  function getTracingCount(ch) {
    return getMember().tracingCount[ch] || 0;
  }

  /**
   * Weighted random pick from a pool of kana characters, prioritizing weak/unseen items.
   */
  function pickWeightedKana(pool, count) {
    const items = pool.slice();
    const chosen = [];
    while (chosen.length < count && items.length > 0) {
      let total = 0;
      const weights = items.map(ch => {
        const st = getMember().kanaStats[ch];
        // Unseen gets slight boost; high-weight weak items dominate!
        const w = st ? st.weight : 1.4;
        total += w;
        return w;
      });
      let r = Math.random() * total;
      let idx = 0;
      for (let i = 0; i < weights.length; i++) {
        r -= weights[i];
        if (r <= 0) { idx = i; break; }
      }
      chosen.push(items.splice(idx, 1)[0]);
    }
    return chosen;
  }

  function getWeakKanaList(limit) {
    const m = getMember();
    const unlockedSet = window.KANA_MASTER.getCumulativeKanaUpTo(getEffectiveUnlockedLesson());
    const entries = [];
    unlockedSet.forEach(ch => {
      if (!window.KANA_MASTER.map[ch]) return;
      const st = m.kanaStats[ch];
      if (st && (st.wrong > 0 || st.weight >= 1.6) && !st.certified) {
        entries.push({ ch, weight: st.weight, wrong: st.wrong });
      }
    });
    entries.sort((a, b) => b.weight - a.weight || b.wrong - a.wrong);
    return entries.slice(0, limit || 10);
  }

  function getMasterySummary() {
    const m = getMember();
    const seion = window.KANA_MASTER.seion;
    let certified = 0;
    let weak = 0;
    seion.forEach(k => {
      const st = m.kanaStats[k.char];
      if (!st) return;
      if (st.certified) certified += 1;
      else if (st.wrong > 0 || st.weight >= 1.6) weak += 1;
    });
    const stampCount = Object.keys(m.stamps).length;
    return { certified, weak, totalSeion: seion.length, stampCount, unlockedLesson: m.unlockedLesson };
  }

  function exportBackupCode() {
    const json = JSON.stringify(state);
    const bytes = new TextEncoder().encode(json);
    let bin = "";
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    return "NEKO2:" + btoa(bin);
  }

  function importBackupCode(code) {
    const trimmed = (code || "").trim();
    if (!trimmed.startsWith("NEKO2:")) {
      throw new Error("備份碼格式不正確（需以 NEKO2: 開頭）");
    }
    const bin = atob(trimmed.slice(6));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const parsed = JSON.parse(new TextDecoder().decode(bytes));
    if (!parsed || !parsed.members) throw new Error("備份資料不完整");
    const base = createDefaultState();
    state = Object.assign({}, base, parsed);
    PROFILES.forEach(p => {
      state.members[p.id] = Object.assign(createEmptyMember(), (parsed.members && parsed.members[p.id]) || {});
    });
    save();
    return true;
  }

  function resetCurrentMember() {
    state.members[state.activeProfile] = createEmptyMember();
    save();
  }

  window.NekoStorage = {
    PROFILES,
    getState: () => state,
    save,
    getMember,
    setActiveProfile,
    getActiveProfileMeta,
    isLessonUnlocked,
    getEffectiveUnlockedLesson,
    recordLessonResult,
    getKanaStat,
    recordKanaAttempt,
    incrementTracing,
    getTracingCount,
    pickWeightedKana,
    getWeakKanaList,
    getMasterySummary,
    exportBackupCode,
    importBackupCode,
    resetCurrentMember
  };
})();
