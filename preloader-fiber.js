/* =========================================================================
   Fiber-Optic Light Ignition Preloader — High-FPS Vanilla HTML5 2D Canvas
   Palette: #06141B · #11212D · #253745 · #4A5C6A · #9BA8AB · #CCD0CF · #FFFFFF
   ========================================================================= */
(() => {
  const ALWAYS_SHOW_PRELOADER = false; // set true while testing
  const TOTAL_DURATION = 8.2; // seconds

  const SESSION_KEY = "portfolio-booted";
  const EXIT_DURATION_MS = 950; // velvet dissolve duration matching style.css

  // 4-Stage calming choreography scaled proportionally to TOTAL_DURATION (8.2s default)
  const S = TOTAL_DURATION / 8.2;
  const T_STAGE1_END = 1.5 * S; // 0.0s - 1.5s: Calm emergence & breathing brush
  const T_STAGE2_END = 3.6 * S; // 1.5s - 3.6s: Slow-motion silk fan-out (2.1s)
  const T_STAGE3_END = 6.4 * S; // 3.6s - 6.4s: Silky light surge & bottom-to-top ignition (2.8s)
  const T_EXIT_START = TOTAL_DURATION; // 6.4s - 8.2s: Tagline reveal & serene 1.8s hold

  let activeCleanup = null;
  let preloaderRunning = false;

  function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }

  function easeOutQuart(t) {
    const u = 1 - clamp(t, 0, 1);
    return 1 - u * u * u * u;
  }

  function easeInOutCubic(t) {
    const x = clamp(t, 0, 1);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }

  // Underwater-silk unfurl curve: gentle ease-in, long fluid glide, ultra-soft quartic settle
  function easeSilkUnfurl(t) {
    const x = clamp(t, 0, 1);
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    // Blend smooth cubic start with long quartic tail so fibers decelerate weightlessly
    const smoothStart = x * x * (3 - 2 * x);
    const softSettle = 1 - Math.pow(1 - x, 3.6);
    return smoothStart * (1 - x) + softSettle * x;
  }

  function bezierPoint(p0, p1, p2, p3, t) {
    const u = 1 - t;
    const uu = u * u;
    const tt = t * t;
    return uu * u * p0 + 3 * uu * t * p1 + 3 * u * tt * p2 + tt * t * p3;
  }

  function createGlowSprite(size, stops) {
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const gctx = c.getContext("2d");
    const half = size * 0.5;
    const grad = gctx.createRadialGradient(half, half, 0, half, half, half);
    for (let i = 0; i < stops.length; i++) {
      grad.addColorStop(stops[i][0], stops[i][1]);
    }
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, size, size);
    return c;
  }

  /**
   * Draws a crisp geometric 'R' glyph at (ox, oy) onto an offscreen sampling canvas
   * so dot-matrix coordinates are instant and deterministic without font-loading stalls.
   */
  function drawGeometricR(ctx, ox, oy, w, h) {
    const stem = w * 0.235;
    const barH = h * 0.175;
    const bowlMidY = oy + h * 0.295;
    const bowlOuterR = h * 0.295;
    const bowlInnerR = Math.max(4, bowlOuterR - barH);
    const flatRight = ox + w - bowlOuterR;

    ctx.save();
    ctx.fillStyle = "#FFFFFF";

    // Left vertical stem
    ctx.fillRect(ox, oy, stem, h);

    // Upper bowl outer contour
    ctx.beginPath();
    ctx.moveTo(ox + stem * 0.5, oy);
    ctx.lineTo(flatRight, oy);
    ctx.arc(flatRight, bowlMidY, bowlOuterR, -Math.PI / 2, Math.PI / 2, false);
    ctx.lineTo(ox + stem * 0.5, oy + bowlOuterR * 2);
    ctx.closePath();
    ctx.fill();

    // Inner counter cutout
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.moveTo(ox + stem, oy + barH);
    ctx.lineTo(flatRight - stem * 0.08, oy + barH);
    ctx.arc(flatRight - stem * 0.08, bowlMidY, bowlInnerR, -Math.PI / 2, Math.PI / 2, false);
    ctx.lineTo(ox + stem, oy + bowlOuterR * 2 - barH);
    ctx.closePath();
    ctx.fill();

    // Angled diagonal leg
    ctx.globalCompositeOperation = "source-over";
    const legTopY = oy + bowlOuterR * 2 - barH * 0.45;
    const legStartLeft = ox + w * 0.43;
    const legStartRight = legStartLeft + stem * 1.08;
    const legEndRight = ox + w * 1.01;
    const legEndLeft = legEndRight - stem * 1.12;

    ctx.beginPath();
    ctx.moveTo(legStartLeft, legTopY);
    ctx.lineTo(legStartRight, legTopY);
    ctx.lineTo(legEndRight, oy + h);
    ctx.lineTo(legEndLeft, oy + h);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  /**
   * Samples ~285-335 uniform dot-matrix coordinates forming the 'RR' monogram.
   */
  function sampleRRMonogram(viewW, viewH) {
    const isCompact = viewW < 640;
    const monoW = clamp(viewW * (isCompact ? 0.64 : 0.235), 204, 332);
    const glyphGap = monoW * 0.085;
    const glyphW = (monoW - glyphGap) / 2;
    const monoH = glyphW * 1.24;

    const pad = 16;
    const offW = Math.ceil(monoW + pad * 2);
    const offH = Math.ceil(monoH + pad * 2);
    const off = document.createElement("canvas");
    off.width = offW;
    off.height = offH;
    const octx = off.getContext("2d", { willReadFrequently: true });

    drawGeometricR(octx, pad, pad, glyphW, monoH);
    drawGeometricR(octx, pad + glyphW + glyphGap, pad, glyphW, monoH);

    const img = octx.getImageData(0, 0, offW, offH).data;
    const centerX = viewW * 0.5;
    const centerY = viewH * (isCompact ? 0.41 : 0.42);
    const screenLeft = centerX - monoW * 0.5 - pad;
    const screenTop = centerY - monoH * 0.5 - pad;

    // Pick uniform grid spacing targeting ~305 dots (strictly within ~280-340 range)
    let step = monoW / 35.6;
    let points = [];

    for (let attempt = 0; attempt < 4; attempt++) {
      points = [];
      for (let y = pad; y <= offH - pad; y += step) {
        const py = Math.round(y);
        for (let x = pad; x <= offW - pad; x += step) {
          const px = Math.round(x);
          if (img[(py * offW + px) * 4 + 3] > 135) {
            const sx = screenLeft + x;
            const sy = screenTop + y;
            points.push({ x: sx, y: sy, normX: (sx - centerX) / (monoW * 0.5) });
          }
        }
      }
      if (points.length >= 280 && points.length <= 340) break;
      step *= Math.sqrt(points.length / 310);
    }

    let minY = Infinity;
    let maxY = -Infinity;
    for (let i = 0; i < points.length; i++) {
      if (points[i].y < minY) minY = points[i].y;
      if (points[i].y > maxY) maxY = points[i].y;
    }

    const spanY = Math.max(1, maxY - minY);
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      p.fromBottom = 1 - (p.y - minY) / spanY; // 0 at bottom -> 1 at top
    }

    return {
      points,
      centerX,
      centerY,
      topY: Number.isFinite(minY) ? minY : centerY - monoH * 0.5,
      bottomY: Number.isFinite(maxY) ? maxY : centerY + monoH * 0.5,
      monoW,
      monoH,
      dotRadius: clamp(step * 0.23, 1.35, 2.05)
    };
  }

  function ensureLoaderMarkup() {
    let loader = document.getElementById("loader");
    if (!loader) {
      loader = document.createElement("div");
      loader.className = "loader";
      loader.id = "loader";
      loader.setAttribute("role", "status");
      loader.setAttribute("aria-label", "Loading portfolio");
      loader.innerHTML = `
        <canvas class="fiber-canvas" data-fiber-canvas aria-hidden="true"></canvas>
        <span class="visually-hidden" id="loaderStatus">Bringing ideas to light</span>
        <button class="loader-skip" id="loaderSkip" type="button">Skip <span class="action-badge sm" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M6 3.5 10.5 8 6 12.5"/></svg></span></button>
      `;
      document.body.prepend(loader);
    }
    loader.classList.remove("loader-exit", "loader-done");
    return loader;
  }

  function shouldShowFiberPreloader() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion && !ALWAYS_SHOW_PRELOADER) return false;
    if (ALWAYS_SHOW_PRELOADER) return true;
    try {
      return sessionStorage.getItem(SESSION_KEY) !== "yes";
    } catch {
      return true;
    }
  }

  function markSessionBooted() {
    if (ALWAYS_SHOW_PRELOADER) return;
    try {
      sessionStorage.setItem(SESSION_KEY, "yes");
    } catch {
      // Ignore storage failures in restricted browsing modes
    }
  }

  function isFiberPreloaderActive() {
    return preloaderRunning;
  }

  function runFiberPreloader(options = {}) {
    const { onRevealStart, onComplete, force = false } = options;

    if (activeCleanup) {
      activeCleanup(true);
      activeCleanup = null;
    }

    if (!force && !shouldShowFiberPreloader()) {
      preloaderRunning = false;
      const existing = document.getElementById("loader");
      if (existing) existing.remove();
      document.body.classList.remove("is-booting");
      if (typeof onRevealStart === "function") onRevealStart();
      if (typeof onComplete === "function") onComplete();
      return;
    }

    markSessionBooted();
    preloaderRunning = true;

    const loader = ensureLoaderMarkup();
    const canvas = loader.querySelector("[data-fiber-canvas]");
    const skipBtn = loader.querySelector("#loaderSkip");
    if (!canvas) {
      preloaderRunning = false;
      loader.remove();
      document.body.classList.remove("is-booting");
      if (typeof onRevealStart === "function") onRevealStart();
      if (typeof onComplete === "function") onComplete();
      return;
    }

    const ctx = canvas.getContext("2d", { alpha: false });

    // Pre-rendered compact glow sprites (ZERO shadowBlur inside the render loop)
    const haloSprite = createGlowSprite(48, [
      [0.0, "rgba(137, 180, 212, 0.78)"],
      [0.34, "rgba(107, 158, 196, 0.30)"],
      [0.70, "rgba(74, 92, 106, 0.08)"],
      [1.0, "rgba(6, 20, 27, 0)"]
    ]);

    const sparkSprite = createGlowSprite(32, [
      [0.0, "rgba(255, 255, 255, 1)"],
      [0.22, "rgba(255, 255, 255, 0.90)"],
      [0.48, "rgba(204, 208, 207, 0.48)"],
      [0.76, "rgba(107, 158, 196, 0.14)"],
      [1.0, "rgba(6, 20, 27, 0)"]
    ]);

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nozzleX = 0;
    let nozzleBaseY = 0;
    let conduitRadius = 11;
    let monogram = null;
    let matrixStrands = [];
    let outerStrands = [];

    // Offscreen caches so we never re-rasterize static gradients or settled Bezier curves
    let bgCacheCanvas = null;
    let settledCacheCanvas = null;
    let isSettledCached = false;

    function seeded(index, salt) {
      const s = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453123;
      return s - Math.floor(s);
    }

    function drawConduitBody(targetCtx, nozzleY) {
      const r = conduitRadius;
      const bottomY = height + 24;
      const collarW = r + 2.4;

      const cylGrad = targetCtx.createLinearGradient(nozzleX - r, 0, nozzleX + r, 0);
      cylGrad.addColorStop(0.0, "#040D12");
      cylGrad.addColorStop(0.18, "#132533");
      cylGrad.addColorStop(0.36, "#394E5E");
      cylGrad.addColorStop(0.54, "#1A2D3B");
      cylGrad.addColorStop(0.78, "#0D1B25");
      cylGrad.addColorStop(0.91, "#273A48");
      cylGrad.addColorStop(1.0, "#040D12");

      targetCtx.fillStyle = cylGrad;
      targetCtx.fillRect(nozzleX - r, nozzleY + 13, r * 2, bottomY - (nozzleY + 13));

      // Tapered upper nozzle crown
      targetCtx.beginPath();
      targetCtx.moveTo(nozzleX - collarW, nozzleY + 15);
      targetCtx.lineTo(nozzleX - r * 0.84, nozzleY);
      targetCtx.lineTo(nozzleX + r * 0.84, nozzleY);
      targetCtx.lineTo(nozzleX + collarW, nozzleY + 15);
      targetCtx.closePath();
      targetCtx.fillStyle = cylGrad;
      targetCtx.fill();

      // Machined anodized collar band
      const bandGrad = targetCtx.createLinearGradient(nozzleX - collarW, 0, nozzleX + collarW, 0);
      bandGrad.addColorStop(0.0, "#08151E");
      bandGrad.addColorStop(0.35, "#5A6F7E");
      bandGrad.addColorStop(0.65, "#233645");
      bandGrad.addColorStop(1.0, "#07131B");
      targetCtx.fillStyle = bandGrad;
      targetCtx.fillRect(nozzleX - collarW, nozzleY + 14, collarW * 2, 4.5);

      // Subtle bevel hairlines
      targetCtx.strokeStyle = "rgba(155, 168, 171, 0.34)";
      targetCtx.lineWidth = 1;
      targetCtx.beginPath();
      targetCtx.moveTo(nozzleX - collarW, nozzleY + 14.5);
      targetCtx.lineTo(nozzleX + collarW, nozzleY + 14.5);
      targetCtx.moveTo(nozzleX - r * 0.84, nozzleY + 0.5);
      targetCtx.lineTo(nozzleX + r * 0.84, nozzleY + 0.5);
      targetCtx.stroke();
    }

    function drawNozzleFlare(targetCtx, nozzleY, ignitionLevel, elapsed) {
      const r = conduitRadius;
      const calmBreath = 0.20 + 0.08 * Math.sin(elapsed * 2.1);
      const flare = clamp(calmBreath + ignitionLevel * 0.86, 0, 1.12);

      targetCtx.save();
      targetCtx.globalCompositeOperation = "lighter";

      const haloSize = r * (3.8 + ignitionLevel * 5.4);
      targetCtx.globalAlpha = clamp(0.24 + ignitionLevel * 0.64, 0, 1);
      targetCtx.drawImage(
        haloSprite,
        nozzleX - haloSize,
        nozzleY - haloSize * 0.72,
        haloSize * 2,
        haloSize * 1.44
      );

      if (ignitionLevel > 0.015) {
        const coreW = r * (1.9 + flare * 1.6);
        const coreH = r * (1.1 + flare * 1.05);
        targetCtx.globalAlpha = clamp(ignitionLevel * 0.92, 0, 1);
        targetCtx.drawImage(sparkSprite, nozzleX - coreW, nozzleY - coreH, coreW * 2, coreH * 2);
      }

      targetCtx.restore();
    }

    function buildScene() {
      width = Math.max(320, window.innerWidth);
      height = Math.max(460, window.innerHeight);
      // Cap resolution scaling at 1.5 for crisp lines without heavy fill-rate overhead
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      const pixelW = Math.round(width * dpr);
      const pixelH = Math.round(height * dpr);

      canvas.width = pixelW;
      canvas.height = pixelH;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isCompact = width < 640;
      nozzleX = width * 0.5;
      nozzleBaseY = height * 0.785;
      conduitRadius = isCompact ? 9 : 11.5;

      // 1. Pre-render background radial spotlight cache once per resize
      bgCacheCanvas = document.createElement("canvas");
      bgCacheCanvas.width = pixelW;
      bgCacheCanvas.height = pixelH;
      const bctx = bgCacheCanvas.getContext("2d", { alpha: false });
      bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const spotRadius = Math.max(width, height) * 0.62;
      const bgGrad = bctx.createRadialGradient(
        nozzleX,
        height * 0.48,
        0,
        nozzleX,
        height * 0.5,
        spotRadius
      );
      bgGrad.addColorStop(0.0, "#122432");
      bgGrad.addColorStop(0.42, "#0B1B25");
      bgGrad.addColorStop(1.0, "#06141B");
      bctx.fillStyle = bgGrad;
      bctx.fillRect(0, 0, width, height);

      settledCacheCanvas = null;
      isSettledCached = false;

      // 2. Sample ~285-335 RR dot-matrix targets
      monogram = sampleRRMonogram(width, height);
      const pts = monogram.points;

      const brushSpread = isCompact ? 11 : 14;
      const brushBaseLift = isCompact ? 52 : 64;
      const brushVarLift = isCompact ? 38 : 50;

      matrixStrands = new Array(pts.length);
      for (let i = 0; i < pts.length; i++) {
        const pt = pts[i];
        const r1 = seeded(i, 1);
        const r2 = seeded(i, 2);
        const r3 = seeded(i, 3);
        const lane = pt.normX * 0.65 + (r1 - 0.5) * 0.35;

        const startX = nozzleX + clamp(lane, -1, 1) * (conduitRadius * 0.62);
        const startY = nozzleBaseY;
        const endX = pt.x;
        const endY = pt.y;
        const spanY = Math.max(24, startY - endY);
        const dx = endX - startX;

        matrixStrands[i] = {
          targetX: endX,
          targetY: endY,
          normX: pt.normX,
          fromBottom: pt.fromBottom,
          anchorOffset: startX - nozzleX,
          brushOffsetX: lane * brushSpread + (r2 - 0.5) * 5,
          brushLift: brushBaseLift + (1 - pt.fromBottom) * brushVarLift * 0.45 + r1 * brushVarLift * 0.55,
          // Gentle staggered delay across the 2.1s Stage 2 window
          fanDelay: (Math.abs(pt.normX) * 0.22 + r2 * 0.16) * S,
          waveJitter: (r3 - 0.5) * 0.08,
          phase: r1 * Math.PI * 2,
          isCarrier: i % 4 === 0, // ~75 silky carrier pulses gliding into RR
          pulseDelay: (r3 * 0.85) * S,
          pulseDuration: (1.28 + r2 * 0.34) * S,
          // Precomputed settled Bezier geometry for post-fanout cache & pulse sampling
          sx0: startX,
          sy0: startY,
          sx1: startX + dx * 0.08,
          sy1: startY - spanY * 0.44,
          sx2: endX - dx * 0.16,
          sy2: endY + spanY * 0.30,
          sx3: endX,
          sy3: endY,
          cx3: endX,
          cy3: endY,
          lit: 0,
          crest: 0
        };
      }

      // 3. Ambient Outer Wing Filaments (~60 graceful curved wings)
      const wingCount = isCompact ? 50 : 60;
      outerStrands = new Array(wingCount);
      const minWingX = monogram.monoW * (isCompact ? 0.50 : 0.56);
      const maxWingX = Math.max(minWingX + 36, width * (isCompact ? 0.41 : 0.44));
      const wingJitterX = isCompact ? 11 : 22;

      for (let i = 0; i < wingCount; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        const idxInWing = Math.floor(i / 2);
        const halfTotal = wingCount / 2;
        const frac = idxInWing / Math.max(1, halfTotal - 1);
        const r1 = seeded(i + 700, 4);
        const r2 = seeded(i + 700, 5);
        const r3 = seeded(i + 700, 6);

        const reachX = minWingX + Math.pow(frac, 0.86) * (maxWingX - minWingX) + (r1 - 0.5) * wingJitterX;
        const archY =
          nozzleBaseY -
          height * (0.20 + Math.sin(frac * Math.PI * 0.82) * 0.38) +
          frac * height * 0.12 +
          (r2 - 0.5) * 42;

        const startX = nozzleX + side * (0.18 + frac * 0.56) * conduitRadius;
        const startY = nozzleBaseY;
        const endX = nozzleX + side * reachX;
        const endY = clamp(archY, height * 0.16, nozzleBaseY - 38);
        const bendOut = 0.18 + frac * 0.32 + r3 * 0.1;
        const spanY = Math.max(30, startY - endY);
        const dx = endX - startX;

        outerStrands[i] = {
          side,
          frac,
          anchorOffset: startX - nozzleX,
          brushOffsetX: side * (3 + frac * (isCompact ? 11 : 14)) + (r1 - 0.5) * 3,
          brushLift: brushBaseLift + 12 + (1 - frac) * 44 + r2 * 20,
          targetX: endX,
          targetY: endY,
          bendOut,
          fanDelay: (0.06 + frac * 0.34 + r1 * 0.08) * S,
          // Unhurried ~1.4s pulse travel time from base to tip
          pulseDelay: (0.08 + frac * 0.62 + r2 * 0.28) * S,
          pulseDuration: (1.34 + frac * 0.24 + r3 * 0.14) * S,
          hasEchoPulse: i % 2 === 0, // Secondary gentle flowing light layer
          tipScale: 0.72 + r1 * 0.58,
          phase: r3 * Math.PI * 2,
          // Precomputed settled Bezier geometry
          sx0: startX,
          sy0: startY,
          sx1: startX + dx * 0.06,
          sy1: startY - spanY * (0.48 + bendOut * 0.35),
          sx2: endX - dx * 0.34,
          sy2: endY + spanY * 0.18,
          sx3: endX,
          sy3: endY,
          cx3: endX,
          cy3: endY
        };
      }
    }

    /**
     * Bakes the static settled fibers, dim base grid dots, and background onto an
     * offscreen canvas once Stage 2 fan-out completes so Stages 3 & 4 draw ZERO Bezier paths per frame.
     */
    function bakeSettledCache() {
      const pixelW = canvas.width;
      const pixelH = canvas.height;
      settledCacheCanvas = document.createElement("canvas");
      settledCacheCanvas.width = pixelW;
      settledCacheCanvas.height = pixelH;
      const sctx = settledCacheCanvas.getContext("2d", { alpha: false });
      sctx.setTransform(1, 0, 0, 1, 0, 0);
      sctx.drawImage(bgCacheCanvas, 0, 0);
      sctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // 1. Settled outer wing filaments
      sctx.lineWidth = 1;
      sctx.strokeStyle = "rgba(104, 134, 156, 0.27)";
      sctx.beginPath();
      for (let i = 0; i < outerStrands.length; i++) {
        const s = outerStrands[i];
        sctx.moveTo(s.sx0, s.sy0);
        sctx.bezierCurveTo(s.sx1, s.sy1, s.sx2, s.sy2, s.sx3, s.sy3);
      }
      sctx.stroke();

      // 2. Settled inner matrix fibers
      sctx.lineWidth = 0.9;
      sctx.strokeStyle = "rgba(96, 124, 145, 0.16)";
      sctx.beginPath();
      for (let i = 0; i < matrixStrands.length; i++) {
        const m = matrixStrands[i];
        sctx.moveTo(m.sx0, m.sy0);
        sctx.bezierCurveTo(m.sx1, m.sy1, m.sx2, m.sy2, m.sx3, m.sy3);
      }
      sctx.stroke();

      // 3. Base dim unlit RR dots & outer filament tips (#253745 / #4A5C6A)
      const dotR = monogram ? monogram.dotRadius : 1.6;
      sctx.fillStyle = "rgba(74, 96, 112, 0.36)";
      sctx.beginPath();
      for (let i = 0; i < matrixStrands.length; i++) {
        const m = matrixStrands[i];
        sctx.moveTo(m.sx3 + dotR, m.sy3);
        sctx.arc(m.sx3, m.sy3, dotR, 0, Math.PI * 2);
      }
      sctx.fill();

      sctx.fillStyle = "rgba(155, 168, 171, 0.26)";
      sctx.beginPath();
      for (let i = 0; i < outerStrands.length; i++) {
        const s = outerStrands[i];
        sctx.moveTo(s.sx3 + 1.3, s.sy3);
        sctx.arc(s.sx3, s.sy3, 1.3, 0, Math.PI * 2);
      }
      sctx.fill();

      // 4. Settled cable conduit body
      drawConduitBody(sctx, nozzleBaseY);

      isSettledCached = true;
    }

    function drawTagline(elapsed) {
      const revealStart = T_STAGE3_END - 0.15 * S;
      if (elapsed < revealStart || !monogram) return;
      const progress = easeOutQuart((elapsed - revealStart) / (0.95 * S));
      const lift = (1 - progress) * 7;
      const captionY = Math.max(46, monogram.topY - (width < 640 ? 30 : 38)) + lift;

      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";

      ctx.globalAlpha = progress * 0.72;
      ctx.font = `500 ${width < 640 ? 10 : 11}px "IBM Plex Mono", monospace`;
      ctx.fillStyle = "#9BA8AB";
      ctx.fillText("MUHAMMAD RAFFI  ·  PORTFOLIO", nozzleX, captionY - (width < 640 ? 20 : 23));

      ctx.globalAlpha = progress * 0.95;
      ctx.font = `400 ${width < 640 ? 14 : 16}px "Manrope", system-ui, sans-serif`;
      ctx.fillStyle = "#CCD0CF";
      ctx.fillText("Bringing ideas to light", nozzleX, captionY);

      ctx.restore();
    }

    function renderFrame(elapsed) {
      const fanFinishedAt = T_STAGE2_END + 0.08 * S;
      const useSettledCache = elapsed >= fanFinishedAt;

      if (useSettledCache && !isSettledCached) {
        bakeSettledCache();
      }

      // Stage 1 calm conduit rise (0.0s - 1.5s)
      const p1 = easeOutQuart(elapsed / T_STAGE1_END);
      const conduitSlide = useSettledCache ? 0 : (1 - p1) * 46;
      const nozzleY = nozzleBaseY + conduitSlide;
      const brushEmerge = easeOutQuart(clamp((elapsed - 0.08 * S) / (1.25 * S), 0, 1));

      // Stage 3 gradual nozzle ignition (builds smoothly over ~1.1s, no harsh flash)
      const rawSurge = clamp((elapsed - T_STAGE2_END) / (1.15 * S), 0, 1);
      const sereneBreath =
        elapsed > T_STAGE3_END
          ? 0.91 + 0.09 * Math.sin((elapsed - T_STAGE3_END) * 2.2)
          : 1;
      const ignitionLevel = easeInOutCubic(rawSurge) * sereneBreath;

      // Calm bottom-to-top light wave sweeping RR across 3.75s -> 6.28s (~2.53s sweep)
      const waveStart = T_STAGE2_END + 0.15 * S;
      const waveDuration = 2.52 * S;
      const waveFront =
        elapsed < waveStart
          ? -0.35
          : -0.14 + easeInOutCubic(clamp((elapsed - waveStart) / waveDuration, 0, 1)) * 1.48;

      if (useSettledCache) {
        // Fast single-blit background + settled strands + dim dots + conduit!
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = 1;
        ctx.drawImage(settledCacheCanvas, 0, 0);
        ctx.restore();

        // Update wave states on settled coordinates without any Bezier math
        for (let i = 0; i < matrixStrands.length; i++) {
          const m = matrixStrands[i];
          m.cx3 = m.sx3;
          m.cy3 = m.sy3;
          const threshold = m.fromBottom + Math.abs(m.normX) * 0.10 + m.waveJitter;
          const litRaw = clamp((waveFront - threshold) / 0.27, 0, 1);
          m.lit = litRaw * litRaw * (3 - 2 * litRaw);
          m.crest = litRaw > 0 && litRaw < 1 ? Math.sin(litRaw * Math.PI) : 0;
        }
      } else {
        // Stages 1 & 2: fast blit of pre-rendered radial spotlight background
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = 1;
        ctx.drawImage(bgCacheCanvas, 0, 0);
        ctx.restore();

        const fanSpan = T_STAGE2_END - T_STAGE1_END; // 2.1s slow-motion silk unfurl

        // 1. Dynamic Outer Wing Filaments (batched single stroke)
        ctx.lineWidth = 1;
        ctx.strokeStyle = "rgba(84, 108, 126, 0.25)";
        ctx.beginPath();
        for (let i = 0; i < outerStrands.length; i++) {
          const s = outerStrands[i];
          const avail = Math.max(0.4, fanSpan - s.fanDelay);
          const fanT = clamp((elapsed - (T_STAGE1_END + s.fanDelay)) / avail, 0, 1);
          const fan = elapsed <= T_STAGE1_END ? 0 : easeSilkUnfurl(fanT);

          const startX = nozzleX + s.anchorOffset;
          const startY = nozzleY;
          const gentleSway = Math.sin(elapsed * 1.9 + s.phase) * 1.8 * (1 - fan * 0.65);
          const brushX = nozzleX + s.brushOffsetX + gentleSway;
          const brushY = nozzleY - s.brushLift * brushEmerge;

          const endX = brushX + (s.targetX - brushX) * fan;
          const endY = brushY + (s.targetY - brushY) * fan;
          const spanY = Math.max(30, startY - endY);
          const dx = endX - startX;

          const cp1x = startX + dx * (0.06 * fan);
          const cp1y = startY - spanY * (0.48 + s.bendOut * 0.35);
          const cp2x = endX - dx * (0.34 * fan);
          const cp2y = endY + spanY * 0.18;

          s.cx3 = endX;
          s.cy3 = endY;

          ctx.moveTo(startX, startY);
          ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, endX, endY);
        }
        ctx.stroke();

        // 2. Dynamic Inner Matrix Fibers (batched single stroke)
        ctx.lineWidth = 0.9;
        ctx.strokeStyle = "rgba(82, 106, 124, 0.16)";
        ctx.beginPath();
        for (let i = 0; i < matrixStrands.length; i++) {
          const m = matrixStrands[i];
          const avail = Math.max(0.4, fanSpan - m.fanDelay);
          const fanT = clamp((elapsed - (T_STAGE1_END + m.fanDelay)) / avail, 0, 1);
          const fan = elapsed <= T_STAGE1_END ? 0 : easeSilkUnfurl(fanT);

          const startX = nozzleX + m.anchorOffset;
          const startY = nozzleY;
          const brushBreath = Math.sin(elapsed * 2.1 + m.phase) * 1.6 * (1 - fan);
          const brushX = nozzleX + m.brushOffsetX + brushBreath;
          const brushY = nozzleY - m.brushLift * brushEmerge;

          const endX = brushX + (m.targetX - brushX) * fan;
          const endY = brushY + (m.targetY - brushY) * fan;
          const spanY = Math.max(24, startY - endY);
          const dx = endX - startX;

          const cp1x = startX + dx * 0.08;
          const cp1y = startY - spanY * 0.44;
          const cp2x = endX - dx * 0.16;
          const cp2y = endY + spanY * 0.30;

          m.cx3 = endX;
          m.cy3 = endY;
          m.lit = 0;
          m.crest = 0;

          ctx.moveTo(startX, startY);
          ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, endX, endY);
        }
        ctx.stroke();

        // 3. Dim unlit base dots during Stage 1 & Stage 2
        const dotR = monogram ? monogram.dotRadius : 1.6;
        ctx.fillStyle = "rgba(74, 96, 112, 0.36)";
        ctx.beginPath();
        for (let i = 0; i < matrixStrands.length; i++) {
          const m = matrixStrands[i];
          ctx.moveTo(m.cx3 + dotR, m.cy3);
          ctx.arc(m.cx3, m.cy3, dotR, 0, Math.PI * 2);
        }
        ctx.fill();

        ctx.fillStyle = "rgba(155, 168, 171, 0.26)";
        ctx.beginPath();
        for (let i = 0; i < outerStrands.length; i++) {
          const s = outerStrands[i];
          ctx.moveTo(s.cx3 + 1.3, s.cy3);
          ctx.arc(s.cx3, s.cy3, 1.3, 0, Math.PI * 2);
        }
        ctx.fill();

        // Calm breathing shimmer on the tight upright fiber bundle in Stage 1 -> early Stage 2
        const bundleFade = 1 - easeInOutCubic(clamp((elapsed - (T_STAGE1_END + 0.2 * S)) / (1.25 * S), 0, 1));
        if (bundleFade > 0.01) {
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          const globalBreath = 0.72 + 0.28 * Math.sin(elapsed * 2.6);
          for (let i = 0; i < matrixStrands.length; i += 3) {
            const m = matrixStrands[i];
            const tw = 0.45 + 0.55 * Math.sin(elapsed * 3.4 + m.phase);
            ctx.globalAlpha = bundleFade * globalBreath * tw * 0.44 * brushEmerge;
            ctx.drawImage(sparkSprite, m.cx3 - 5.5, m.cy3 - 5.5, 11, 11);
          }
          ctx.restore();
        }

        // Conduit body during dynamic emergence
        drawConduitBody(ctx, nozzleY);
      }

      // -------------------------------------------------------------------
      // Stage 3 & Stage 4 Additive Illumination (Sprites Only — Locked 60fps)
      // -------------------------------------------------------------------
      if (elapsed >= T_STAGE2_END - 0.05 * S) {
        const dotR = monogram ? monogram.dotRadius : 1.6;

        ctx.save();
        ctx.globalCompositeOperation = "lighter";

        // Soft ambient optical aura above nozzle (single scaled halo sprite stamp!)
        if (ignitionLevel > 0.02) {
          const auraW = Math.max(monogram ? monogram.monoW * 0.78 : 210, 190);
          const auraH = height * 0.28;
          ctx.globalAlpha = 0.20 * ignitionLevel;
          ctx.drawImage(haloSprite, nozzleX - auraW, nozzleY - auraH * 1.15, auraW * 2, auraH * 1.5);
        }

        // Continuous multi-layered light pulses gliding smoothly (~1.4s) along outer wings
        for (let i = 0; i < outerStrands.length; i++) {
          const s = outerStrands[i];
          const pElapsed = elapsed - (T_STAGE2_END + s.pulseDelay);
          if (pElapsed <= 0) continue;

          // Primary ignition wave packet (~1.4s travel from nozzle to tip)
          const pT = pElapsed / s.pulseDuration;
          if (pT < 1) {
            const bt = easeInOutCubic(pT);
            const px = bezierPoint(s.sx0, s.sx1, s.sx2, s.sx3, bt);
            const py = bezierPoint(s.sy0, s.sy1, s.sy2, s.sy3, bt);
            const pr = 7.2 * s.tipScale;
            const env = Math.sin(pT * Math.PI);

            // Soft trailing aura + bright photon core
            const tailBt = Math.max(0, bt - 0.055);
            const tx = bezierPoint(s.sx0, s.sx1, s.sx2, s.sx3, tailBt);
            const ty = bezierPoint(s.sy0, s.sy1, s.sy2, s.sy3, tailBt);
            ctx.globalAlpha = env * 0.36;
            ctx.drawImage(haloSprite, tx - pr * 1.35, ty - pr * 1.35, pr * 2.7, pr * 2.7);

            ctx.globalAlpha = env * 0.86;
            ctx.drawImage(sparkSprite, px - pr, py - pr, pr * 2, pr * 2);
          }

          // Secondary calm flowing current layer so electricity keeps gliding gently
          if (s.hasEchoPulse && pElapsed > s.pulseDuration * 0.72) {
            const cycleDur = 2.35 * S;
            const echoT = ((pElapsed - s.pulseDuration * 0.72) % cycleDur) / cycleDur;
            const bt2 = easeInOutCubic(echoT);
            const ex = bezierPoint(s.sx0, s.sx1, s.sx2, s.sx3, bt2);
            const ey = bezierPoint(s.sy0, s.sy1, s.sy2, s.sy3, bt2);
            const er = 5.4 * s.tipScale;
            ctx.globalAlpha = Math.sin(echoT * Math.PI) * 0.42 * sereneBreath;
            ctx.drawImage(sparkSprite, ex - er, ey - er, er * 2, er * 2);
          }

          // Luminous floating tip ignites smoothly as primary pulse arrives
          if (pT >= 0.76) {
            const tipLit = easeOutQuart(clamp((pT - 0.76) / 0.42, 0, 1));
            const shimmer = 0.76 + 0.24 * Math.sin(elapsed * 2.4 + s.phase);
            const swayX = Math.sin(elapsed * 1.35 + s.phase) * 1.6 * tipLit;
            const swayY = Math.cos(elapsed * 1.15 + s.phase) * 1.2 * tipLit;
            const tx = s.sx3 + swayX;
            const ty = s.sy3 + swayY;

            const haloR = (8.2 + s.tipScale * 5.2) * (1 + (1 - tipLit) * 0.25);
            const coreR = 3.4 + s.tipScale * 2.0;

            ctx.globalAlpha = tipLit * shimmer * 0.56;
            ctx.drawImage(haloSprite, tx - haloR, ty - haloR, haloR * 2, haloR * 2);

            ctx.globalAlpha = tipLit * (0.78 + 0.22 * shimmer);
            ctx.drawImage(sparkSprite, tx - coreR, ty - coreR, coreR * 2, coreR * 2);
          }
        }

        // Silky carrier pulses flowing from nozzle into the RR matrix during Stage 3
        if (elapsed < T_STAGE3_END + 0.3 * S) {
          for (let i = 0; i < matrixStrands.length; i++) {
            const m = matrixStrands[i];
            if (!m.isCarrier) continue;
            const cElapsed = elapsed - (T_STAGE2_END + m.pulseDelay);
            if (cElapsed <= 0) continue;
            const cT = cElapsed / m.pulseDuration;
            if (cT >= 1) continue;
            const bt = easeInOutCubic(cT);
            const px = bezierPoint(m.sx0, m.sx1, m.sx2, m.sx3, bt);
            const py = bezierPoint(m.sy0, m.sy1, m.sy2, m.sy3, bt);
            ctx.globalAlpha = Math.sin(cT * Math.PI) * 0.44;
            ctx.drawImage(sparkSprite, px - 5.2, py - 5.2, 10.4, 10.4);
          }
        }

        // Illuminated RR dot-matrix halos & mid blooms
        const litCores = [];
        for (let i = 0; i < matrixStrands.length; i++) {
          const m = matrixStrands[i];
          if (m.lit <= 0.01) continue;

          const shimmer = 0.87 + 0.13 * Math.sin(elapsed * 2.7 + m.phase);
          const haloR = dotR * (4.2 + m.crest * 2.8);
          const sparkR = dotR * (2.15 + m.crest * 1.35);

          ctx.globalAlpha = m.lit * (0.25 + m.crest * 0.34) * shimmer;
          ctx.drawImage(haloSprite, m.cx3 - haloR, m.cy3 - haloR, haloR * 2, haloR * 2);

          ctx.globalAlpha = m.lit * (0.70 + m.crest * 0.26) * shimmer;
          ctx.drawImage(sparkSprite, m.cx3 - sparkR, m.cy3 - sparkR, sparkR * 2, sparkR * 2);

          if (m.lit > 0.32) litCores.push(m);
        }

        ctx.restore();

        // Crisp silver-white dot cores (#F4F7F7) batched into one fill call
        if (litCores.length > 0) {
          ctx.fillStyle = "#F4F7F7";
          ctx.beginPath();
          const coreDotR = dotR * 0.90;
          for (let i = 0; i < litCores.length; i++) {
            const m = litCores[i];
            ctx.moveTo(m.cx3 + coreDotR, m.cy3);
            ctx.arc(m.cx3, m.cy3, coreDotR, 0, Math.PI * 2);
          }
          ctx.fill();
        }
      }

      // Nozzle emitter glow & core flare
      drawNozzleFlare(ctx, nozzleY, ignitionLevel, elapsed);

      // Stage 4 caption above glowing RR
      drawTagline(elapsed);
    }

    buildScene();

    let rafId = 0;
    let exitTimer = 0;
    let isExiting = false;
    let isDisposed = false;
    let lastTime = 0;
    let elapsed = 0;

    function cleanup(silent = false) {
      if (isDisposed) return;
      isDisposed = true;
      preloaderRunning = false;
      cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
      window.removeEventListener("resize", onResize);
      if (skipBtn) skipBtn.removeEventListener("click", triggerExit);
      bgCacheCanvas = null;
      settledCacheCanvas = null;
      if (!silent && loader.parentNode) loader.remove();
      document.body.classList.remove("is-booting");
      if (activeCleanup === cleanup) activeCleanup = null;
      if (!silent && typeof onComplete === "function") onComplete();
    }

    function triggerExit() {
      if (isExiting || isDisposed) return;
      isExiting = true;
      loader.classList.add("loader-exit");
      document.body.classList.remove("is-booting");
      if (typeof onRevealStart === "function") onRevealStart();
      exitTimer = window.setTimeout(() => cleanup(false), EXIT_DURATION_MS + 40);
    }

    function onResize() {
      if (isDisposed) return;
      buildScene();
    }

    window.addEventListener("resize", onResize);
    if (skipBtn) skipBtn.addEventListener("click", triggerExit);

    function tick(now) {
      if (isDisposed) return;
      // Clamped delta-time accumulator prevents frame skipping on initial page load hiccups
      const dt = lastTime === 0 ? 0.016 : Math.min(Math.max((now - lastTime) / 1000, 0), 0.033);
      lastTime = now;
      elapsed += dt;

      renderFrame(elapsed);

      if (!isExiting && elapsed >= T_EXIT_START) {
        triggerExit();
      }
      rafId = requestAnimationFrame(tick);
    }

    activeCleanup = cleanup;
    rafId = requestAnimationFrame(tick);
  }

  window.ALWAYS_SHOW_PRELOADER = ALWAYS_SHOW_PRELOADER;
  window.TOTAL_DURATION = TOTAL_DURATION;
  window.isFiberPreloaderActive = isFiberPreloaderActive;
  window.shouldShowFiberPreloader = shouldShowFiberPreloader;
  window.runFiberPreloader = runFiberPreloader;
})();
