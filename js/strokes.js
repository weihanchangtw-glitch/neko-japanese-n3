/**
 * AnimCJK authentic Hiragana stroke-order SVG animator & lightweight touch/mouse tracing board.
 */
(function () {
  let strokeTimers = [];
  let canvasCtx = null;
  let canvasEl = null;
  let drawing = false;
  let hasDrawn = false;
  let brushColor = "#2e241b";
  let showGuide = true;
  let currentChar = "あ";

  function clearTimers() {
    strokeTimers.forEach(t => clearTimeout(t));
    strokeTimers = [];
  }

  function medianToPath(pts) {
    if (!pts || pts.length === 0) return "";
    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) {
      d += ` L ${pts[i][0]} ${pts[i][1]}`;
    }
    return d;
  }

  /**
   * Render stroke SVG (into a target <svg viewBox="0 0 1024 1024">) and optionally animate.
   */
  function renderStrokeSvg(svgEl, ch, animate) {
    if (!svgEl) return 0;
    clearTimers();
    const data = window.KANA_STROKES && window.KANA_STROKES[ch];
    if (!data) {
      svgEl.innerHTML = `<text x="512" y="640" text-anchor="middle" font-size="680" fill="#2e241b" class="font-jp">${ch}</text>`;
      return 0;
    }

    const ns = "http://www.w3.org/2000/svg";
    svgEl.innerHTML = "";

    // Subtle Japanese writing grid crosshairs
    const grid = document.createElementNS(ns, "g");
    grid.innerHTML = `
      <line x1="512" y1="36" x2="512" y2="988" stroke="#e4d6bb" stroke-width="6" stroke-dasharray="18,18" />
      <line x1="36" y1="512" x2="988" y2="512" stroke="#e4d6bb" stroke-width="6" stroke-dasharray="18,18" />
      <rect x="36" y="36" width="952" height="952" rx="48" fill="none" stroke="#e4d6bb" stroke-width="6" />
    `;
    svgEl.appendChild(grid);

    // Authentic AnimCJK brush contour outline (flipped Y: y_svg = 900 - y_raw)
    const outlineGroup = document.createElementNS(ns, "g");
    outlineGroup.setAttribute("transform", "scale(1,-1) translate(0,-900)");
    data.strokes.forEach(d => {
      const p = document.createElementNS(ns, "path");
      p.setAttribute("d", d);
      p.setAttribute("fill", "#e8ddc6");
      outlineGroup.appendChild(p);
    });
    svgEl.appendChild(outlineGroup);

    // Animated stroke layer along upright medians
    const animGroup = document.createElementNS(ns, "g");
    const badgeGroup = document.createElementNS(ns, "g");
    svgEl.appendChild(animGroup);
    svgEl.appendChild(badgeGroup);

    const strokeColors = ["#c44d34", "#2e6f54", "#c97a16", "#3d6b99", "#8c4a78", "#5b6d2e"];

    data.medians.forEach((pts, idx) => {
      const d = medianToPath(pts);
      const path = document.createElementNS(ns, "path");
      path.setAttribute("d", d);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", strokeColors[idx % strokeColors.length]);
      path.setAttribute("stroke-width", "66");
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("stroke-linejoin", "round");
      path.setAttribute("opacity", animate ? "0.0" : "0.88");
      animGroup.appendChild(path);

      // Starting-point numbered badge
      const start = pts[0] || [512, 512];
      const bg = document.createElementNS(ns, "g");
      bg.setAttribute("opacity", animate ? "0.25" : "1");
      bg.innerHTML = `
        <circle cx="${start[0]}" cy="${start[1]}" r="44" fill="${strokeColors[idx % strokeColors.length]}" stroke="#fffcf5" stroke-width="8" />
        <text x="${start[0]}" y="${start[1] + 15}" text-anchor="middle" font-size="42" font-weight="800" fill="#ffffff">${idx + 1}</text>
      `;
      badgeGroup.appendChild(bg);

      if (animate) {
        const len = Math.max(200, path.getTotalLength ? path.getTotalLength() : 900);
        path.style.strokeDasharray = `${len}`;
        path.style.strokeDashoffset = `${len}`;
        const delay = idx * 650 + 120;
        const t = setTimeout(() => {
          path.setAttribute("opacity", "0.9");
          path.style.transition = "stroke-dashoffset 0.58s ease-out";
          path.style.strokeDashoffset = "0";
          bg.setAttribute("opacity", "1");
        }, delay);
        strokeTimers.push(t);
      }
    });

    return data.medians.length;
  }

  function renderTraceGuide(svgEl, ch) {
    if (!svgEl) return;
    currentChar = ch;
    const data = window.KANA_STROKES && window.KANA_STROKES[ch];
    svgEl.innerHTML = `
      <line x1="512" y1="36" x2="512" y2="988" stroke="#e4d6bb" stroke-width="6" stroke-dasharray="18,18" />
      <line x1="36" y1="512" x2="988" y2="512" stroke="#e4d6bb" stroke-width="6" stroke-dasharray="18,18" />
    `;
    if (!showGuide) return;
    if (!data) {
      svgEl.innerHTML += `<text x="512" y="640" text-anchor="middle" font-size="680" fill="#e7dac0" class="font-jp">${ch}</text>`;
      return;
    }
    let pathsHtml = `<g transform="scale(1,-1) translate(0,-900)">`;
    data.strokes.forEach(d => {
      pathsHtml += `<path d="${d}" fill="#e6d8bd" opacity="0.72" />`;
    });
    pathsHtml += `</g>`;
    data.medians.forEach((pts, idx) => {
      const s = pts[0] || [512, 512];
      pathsHtml += `
        <circle cx="${s[0]}" cy="${s[1]}" r="34" fill="#c44d34" opacity="0.6" />
        <text x="${s[0]}" y="${s[1] + 12}" text-anchor="middle" font-size="34" font-weight="800" fill="#ffffff">${idx + 1}</text>
      `;
    });
    svgEl.innerHTML += pathsHtml;
  }

  function bindTracingCanvas(canvas, guideSvg, ch) {
    canvasEl = canvas;
    currentChar = ch;
    hasDrawn = false;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(220, Math.round(rect.width || 240));
    const h = Math.max(220, Math.round(rect.height || 240));
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvasCtx = canvas.getContext("2d");
    canvasCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    canvasCtx.lineCap = "round";
    canvasCtx.lineJoin = "round";
    canvasCtx.lineWidth = 11;
    canvasCtx.strokeStyle = brushColor;

    renderTraceGuide(guideSvg, ch);

    function getPos(e) {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }

    canvas.onpointerdown = e => {
      e.preventDefault();
      canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
      drawing = true;
      hasDrawn = true;
      const p = getPos(e);
      canvasCtx.strokeStyle = brushColor;
      canvasCtx.beginPath();
      canvasCtx.moveTo(p.x, p.y);
      canvasCtx.lineTo(p.x + 0.1, p.y + 0.1);
      canvasCtx.stroke();
    };
    canvas.onpointermove = e => {
      if (!drawing) return;
      e.preventDefault();
      const p = getPos(e);
      canvasCtx.lineTo(p.x, p.y);
      canvasCtx.stroke();
    };
    canvas.onpointerup = () => { drawing = false; };
    canvas.onpointercancel = () => { drawing = false; };
  }

  function clearCanvas() {
    if (!canvasEl || !canvasCtx) return;
    canvasCtx.clearRect(0, 0, canvasEl.width, canvasEl.height);
    hasDrawn = false;
  }

  function setBrushColor(c) {
    brushColor = c;
    if (canvasCtx) canvasCtx.strokeStyle = c;
  }

  function toggleGuide(guideSvg) {
    showGuide = !showGuide;
    renderTraceGuide(guideSvg, currentChar);
    return showGuide;
  }

  function isGuideVisible() { return showGuide; }
  function hasUserDrawn() { return hasDrawn; }

  window.NekoStrokes = {
    renderStrokeSvg,
    renderTraceGuide,
    bindTracingCanvas,
    clearCanvas,
    setBrushColor,
    toggleGuide,
    isGuideVisible,
    hasUserDrawn
  };
})();
