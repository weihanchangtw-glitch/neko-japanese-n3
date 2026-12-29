/**
 * Hybrid Japanese Audio Engine:
 *  - All 104 single Hiragana syllables (seion + dakuten/handakuten + yoon) play bundled MIT MP3s in assets/audio/
 *  - Words & sentences use browser Japanese Web Speech API (ja-JP) with graceful slow-mode (0.7x)
 *  - Pleasant gentle chime SFX synthesized with Web Audio API
 */
(function () {
  let activeAudioEl = null;
  let jaVoice = null;
  let audioCtx = null;

  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    const voices = window.speechSynthesis.getVoices() || [];
    jaVoice =
      voices.find(v => /ja[-_]JP/i.test(v.lang) && /Kyoko|Haruka|Nanami|O-Ren|Google 日本語/i.test(v.name)) ||
      voices.find(v => /ja/i.test(v.lang)) ||
      null;
  }

  if ("speechSynthesis" in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function setSpeakingUI(isSpeaking) {
    const badge = document.getElementById("speaking-badge");
    if (!badge) return;
    if (isSpeaking) badge.classList.remove("hidden");
    else badge.classList.add("hidden");
  }

  function stopAll() {
    if (activeAudioEl) {
      try {
        activeAudioEl.pause();
        activeAudioEl.currentTime = 0;
      } catch (e) {}
      activeAudioEl = null;
    }
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    setSpeakingUI(false);
  }

  function getSlowFlag(overrideSlow) {
    if (typeof overrideSlow === "boolean") return overrideSlow;
    return !!(window.NekoStorage && window.NekoStorage.getState().slowMode);
  }

  function speakViaTTS(text, slow) {
    if (!("speechSynthesis" in window)) return;
    loadVoices();
    const clean = (text || "").replace(/[・]/g, " ");
    if (!clean.trim()) return;
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = "ja-JP";
    if (jaVoice) u.voice = jaVoice;
    u.rate = slow ? 0.68 : 0.94;
    u.pitch = 1.05;
    u.onstart = () => setSpeakingUI(true);
    u.onend = () => setSpeakingUI(false);
    u.onerror = () => setSpeakingUI(false);
    window.speechSynthesis.speak(u);
  }

  /**
   * Play Japanese kana, word, or sentence.
   * Uses bundled MIT MP3 automatically if exact match in KANA_MASTER!
   */
  function speak(text, opts) {
    const options = opts || {};
    const slow = getSlowFlag(options.slow);
    const trimmed = (text || "").trim();
    if (!trimmed) return;

    stopAll();

    const kanaEntry = window.KANA_MASTER && window.KANA_MASTER.map[trimmed];
    if (kanaEntry && kanaEntry.audio) {
      const url = "assets/audio/" + kanaEntry.audio + ".mp3";
      const audio = new Audio(url);
      audio.playbackRate = slow ? 0.72 : 1.0;
      try { audio.preservesPitch = true; } catch (e) {}
      activeAudioEl = audio;
      setSpeakingUI(true);
      audio.onended = () => {
        if (activeAudioEl === audio) activeAudioEl = null;
        setSpeakingUI(false);
      };
      audio.onerror = () => {
        if (activeAudioEl === audio) activeAudioEl = null;
        speakViaTTS(trimmed, slow);
      };
      audio.play().catch(() => {
        if (activeAudioEl === audio) activeAudioEl = null;
        speakViaTTS(trimmed, slow);
      });
      return;
    }

    speakViaTTS(trimmed, slow);
  }

  function playChime(kind) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      let notes = [523.25, 659.25];
      if (kind === "correct") notes = [523.25, 659.25, 783.99];
      else if (kind === "stamp") notes = [523.25, 659.25, 783.99, 1046.5];
      else if (kind === "wrong") notes = [310, 260];
      else if (kind === "flip") notes = [440, 554.37];

      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = kind === "wrong" ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.085);
        gain.gain.setValueAtTime(0.001, now + idx * 0.085);
        gain.gain.exponentialRampToValueAtTime(0.11, now + idx * 0.085 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.085 + 0.28);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.085);
        osc.stop(now + idx * 0.085 + 0.3);
      });
    } catch (e) {}
  }

  window.NekoAudio = {
    speak,
    stopAll,
    playChime
  };
})();
