(() => {
  const chapters = [
    {
      label: "01. EMPATHY",
      note: "Understanding how people feel before building.",
      code: [
        "const user = observe(behavior, emotion);",
        "if (user.feelsUnderstood) {",
        "  return design.build({ friction: 0, trust: \"high\" });",
        "}"
      ].join("\n"),
      output: "✓ Human-Centered Solution",
      outputClass: "mind-output-mint",
      labels: ["notice", "listen", "respond"],
      accents: ["#86EFAC", "#FDE047", "#F9A8D4"]
    },
    {
      label: "02. PERCEPTION",
      note: "Turning cognitive chaos into visual clarity.",
      code: [
        "while (stimulus.isComplex) {",
        "  mind.applyGestalt(proximity, hierarchy);",
        "  interface.simplify();",
        "}"
      ].join("\n"),
      output: "✓ Intuitive Experience",
      outputClass: "mind-output-yellow",
      labels: ["stimulus", "pattern", "clarity"],
      accents: ["#FDE047", "#93C5FD", "#86EFAC"]
    },
    {
      label: "03. CURIOSITY",
      note: "Where human imagination meets structured logic.",
      code: [
        "function create(idea) {",
        "  const spark = psychology.explore(idea);",
        "  return code.compile(spark);",
        "}"
      ].join("\n"),
      output: "✓ Meaningful Tech",
      outputClass: "mind-output-blue",
      labels: ["imagine", "explore", "build"],
      accents: ["#F9A8D4", "#86EFAC", "#93C5FD"]
    }
  ];

  const organicNodes = [
    { x: .14, y: .48 },
    { x: .33, y: .2 },
    { x: .7, y: .26 },
    { x: .85, y: .52 },
    { x: .64, y: .78 },
    { x: .27, y: .75 }
  ];
  const circuitNodes = [
    { x: .15, y: .28 },
    { x: .5, y: .28 },
    { x: .85, y: .28 },
    { x: .85, y: .72 },
    { x: .5, y: .72 },
    { x: .15, y: .72 }
  ];
  const edges = [[0, 1], [1, 2], [2, 3], [0, 5], [5, 4], [4, 3], [1, 4]];
  const chapterDuration = 5600;
  const loopDuration = chapterDuration * chapters.length;
  const paper = "#F9F8F6";
  const ink = "#141414";
  let destroyActiveInstance = () => {};

  function initMindCompiler(root) {
    destroyActiveInstance();
    if (!root) return;

    const canvas = root.querySelector("[data-mind-canvas]");
    const context = canvas && canvas.getContext("2d");
    const note = root.querySelector("[data-mind-note]");
    const code = root.querySelector("[data-mind-code]");
    const output = root.querySelector("[data-mind-output]");
    const phase = root.querySelector("[data-mind-phase]");
    const chapterIndexLabel = root.querySelector("[data-mind-index]");
    const progressBar = root.querySelector("[data-mind-progress]");
    const progressLabel = root.querySelector("[data-mind-progress-label]");
    const toggle = root.querySelector("[data-mind-toggle]");
    const tabs = Array.from(root.querySelectorAll("[data-mind-tab]"));

    if (!canvas || !context || !note || !code || !output || !phase || !toggle) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let elapsed = 0;
    let previousFrame = 0;
    let frameId = 0;
    let isVisible = false;
    let userPaused = false;
    let currentChapter = -1;
    let currentCodeLength = -1;
    let canvasWidth = 0;
    let canvasHeight = 0;
    let disposed = false;

    function updateToggle() {
      const playing = frameId !== 0;
      toggle.innerHTML = `${playing ? "Pause" : "Play"} <span aria-hidden="true">${playing ? "Ⅱ" : "▶"}</span>`;
      toggle.setAttribute("aria-label", playing ? "Pause animation" : "Play animation");
      toggle.setAttribute("aria-pressed", String(playing));
      root.classList.toggle("is-playing", playing);
    }

    function updateChapter(index) {
      if (currentChapter === index) return;
      currentChapter = index;
      const chapter = chapters[index];
      note.textContent = chapter.note;
      code.textContent = "";
      currentCodeLength = 0;
      output.textContent = chapter.output;
      output.className = `mind-output ${chapter.outputClass}`;
      output.hidden = true;
      if (chapterIndexLabel) chapterIndexLabel.textContent = `0${index + 1} / 0${chapters.length}`;
      tabs.forEach((tab, tabIndex) => {
        const selected = tabIndex === index;
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
      });
    }

    function drawRoundedRect(x, y, width, height, radius) {
      const r = Math.min(radius, width / 2, height / 2);
      context.beginPath();
      context.moveTo(x + r, y);
      context.lineTo(x + width - r, y);
      context.quadraticCurveTo(x + width, y, x + width, y + r);
      context.lineTo(x + width, y + height - r);
      context.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
      context.lineTo(x + r, y + height);
      context.quadraticCurveTo(x, y + height, x, y + height - r);
      context.lineTo(x, y + r);
      context.quadraticCurveTo(x, y, x + r, y);
      context.closePath();
    }

    function mixColor(from, to, amount) {
      const a = from.match(/[0-9a-f]{2}/gi).map(value => parseInt(value, 16));
      const b = to.match(/[0-9a-f]{2}/gi).map(value => parseInt(value, 16));
      return `rgb(${a.map((value, index) => Math.round(value + (b[index] - value) * amount)).join(",")})`;
    }

    function bezierPoint(from, control1, control2, to, amount) {
      const inverse = 1 - amount;
      return {
        x: inverse ** 3 * from.x + 3 * inverse ** 2 * amount * control1.x + 3 * inverse * amount ** 2 * control2.x + amount ** 3 * to.x,
        y: inverse ** 3 * from.y + 3 * inverse ** 2 * amount * control1.y + 3 * inverse * amount ** 2 * control2.y + amount ** 3 * to.y
      };
    }

    function circuitPoint(points, amount) {
      const lengths = [];
      let totalLength = 0;
      for (let index = 0; index < points.length - 1; index += 1) {
        const length = Math.hypot(points[index + 1].x - points[index].x, points[index + 1].y - points[index].y);
        lengths.push(length);
        totalLength += length;
      }

      let remaining = amount * totalLength;
      for (let index = 0; index < lengths.length; index += 1) {
        if (remaining <= lengths[index] || index === lengths.length - 1) {
          const ratio = lengths[index] ? remaining / lengths[index] : 0;
          return {
            x: points[index].x + (points[index + 1].x - points[index].x) * ratio,
            y: points[index].y + (points[index + 1].y - points[index].y) * ratio
          };
        }
        remaining -= lengths[index];
      }
      return points[points.length - 1];
    }

    function drawLabel(text, point, fill) {
      context.font = "9px 'DM Mono', monospace";
      const width = Math.ceil(context.measureText(text).width) + 12;
      const height = 18;
      const left = Math.max(5, Math.min(canvasWidth - width - 5, point.x - width / 2));
      const top = point.y < canvasHeight * .42 ? point.y + 15 : point.y - height - 14;
      context.fillStyle = fill;
      context.strokeStyle = ink;
      context.lineWidth = 1;
      drawRoundedRect(left, top, width, height, 2);
      context.fill();
      context.stroke();
      context.fillStyle = ink;
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(text, left + width / 2, top + height / 2 + .5);
    }

    function draw(elapsedTime, chapter, morph) {
      if (!canvasWidth || !canvasHeight) return;
      context.clearRect(0, 0, canvasWidth, canvasHeight);
      context.fillStyle = "#FFFEFA";
      context.fillRect(0, 0, canvasWidth, canvasHeight);

      context.strokeStyle = "rgba(20, 20, 20, .045)";
      context.lineWidth = 1;
      for (let y = 27; y < canvasHeight; y += 27) {
        context.beginPath();
        context.moveTo(0, y);
        context.lineTo(canvasWidth, y);
        context.stroke();
      }

      const insetX = Math.min(20, canvasWidth * .06);
      const insetY = Math.min(20, canvasHeight * .08);
      const points = organicNodes.map((organic, index) => {
        const driftX = Math.sin(elapsedTime * .0009 + index * 1.7) * .012;
        const driftY = Math.cos(elapsedTime * .0008 + index * 1.3) * .014;
        const organicPoint = {
          x: insetX + (organic.x + driftX) * (canvasWidth - insetX * 2),
          y: insetY + (organic.y + driftY) * (canvasHeight - insetY * 2)
        };
        const circuit = circuitNodes[index];
        const circuitPointPosition = {
          x: insetX + circuit.x * (canvasWidth - insetX * 2),
          y: insetY + circuit.y * (canvasHeight - insetY * 2)
        };
        return {
          x: organicPoint.x + (circuitPointPosition.x - organicPoint.x) * morph,
          y: organicPoint.y + (circuitPointPosition.y - organicPoint.y) * morph
        };
      });

      const edgePaths = edges.map(([fromIndex, toIndex], index) => {
        const from = points[fromIndex];
        const to = points[toIndex];
        const dx = to.x - from.x;
        const dy = to.y - from.y;
        const bend = Math.sin(elapsedTime * .001 + index * 1.6) * canvasHeight * .06 + (index % 2 ? 1 : -1) * canvasHeight * .08;
        const control1 = { x: from.x + dx * .32 - dy / Math.max(1, Math.hypot(dx, dy)) * bend, y: from.y + dy * .32 + dx / Math.max(1, Math.hypot(dx, dy)) * bend };
        const control2 = { x: from.x + dx * .68 - dy / Math.max(1, Math.hypot(dx, dy)) * bend, y: from.y + dy * .68 + dx / Math.max(1, Math.hypot(dx, dy)) * bend };
        const middleX = (from.x + to.x) / 2;
        const circuit = [from, { x: middleX, y: from.y }, { x: middleX, y: to.y }, to];

        context.lineWidth = 1.45;
        context.strokeStyle = ink;
        context.globalAlpha = .68 * (1 - morph);
        context.beginPath();
        context.moveTo(from.x, from.y);
        context.bezierCurveTo(control1.x, control1.y, control2.x, control2.y, to.x, to.y);
        context.stroke();

        context.globalAlpha = .86 * morph;
        context.beginPath();
        context.moveTo(circuit[0].x, circuit[0].y);
        for (let pointIndex = 1; pointIndex < circuit.length; pointIndex += 1) {
          context.lineTo(circuit[pointIndex].x, circuit[pointIndex].y);
        }
        context.stroke();
        context.globalAlpha = 1;

        return { from, to, control1, control2, circuit };
      });

      edgePaths.forEach((path, index) => {
        const pulse = (elapsedTime / 1900 + index * .173) % 1;
        const curved = bezierPoint(path.from, path.control1, path.control2, path.to, pulse);
        const squared = circuitPoint(path.circuit, pulse);
        const x = curved.x + (squared.x - curved.x) * morph;
        const y = curved.y + (squared.y - curved.y) * morph;
        context.beginPath();
        context.arc(x, y, 4, 0, Math.PI * 2);
        context.fillStyle = chapter.accents[index % chapter.accents.length];
        context.fill();
        context.lineWidth = 1.5;
        context.strokeStyle = "#FFFEFA";
        context.stroke();
      });

      points.forEach((point, index) => {
        const size = 8;
        drawRoundedRect(point.x - size, point.y - size, size * 2, size * 2, 8 - morph * 6);
        context.fillStyle = mixColor(ink, paper, morph);
        context.strokeStyle = ink;
        context.lineWidth = 1.5;
        context.fill();
        context.stroke();
        context.beginPath();
        context.arc(point.x, point.y, 2.4, 0, Math.PI * 2);
        context.fillStyle = chapter.accents[index % chapter.accents.length];
        context.fill();
      });

      [0, 2, 4].forEach((nodeIndex, labelIndex) => {
        drawLabel(chapter.labels[labelIndex], points[nodeIndex], chapter.accents[labelIndex]);
      });
    }

    function render(time) {
      const loopTime = ((time % loopDuration) + loopDuration) % loopDuration;
      const chapterIndex = Math.floor(loopTime / chapterDuration);
      const progress = (loopTime % chapterDuration) / chapterDuration;
      const morph = smoothstep((progress - .38) / .3);
      const chapter = chapters[chapterIndex];

      updateChapter(chapterIndex);
      phase.textContent = morph < .34 ? "ORGANIC SIGNAL" : morph > .8 ? "CIRCUIT / FLOW STATE" : "MORPHING TO LOGIC";
      const visibleCodeLength = Math.floor(Math.max(0, Math.min(1, (progress - .11) / .58)) * chapter.code.length);
      if (visibleCodeLength !== currentCodeLength) {
        currentCodeLength = visibleCodeLength;
        code.textContent = chapter.code.slice(0, visibleCodeLength);
      }
      root.querySelector(".mind-caret").style.visibility = visibleCodeLength < chapter.code.length ? "visible" : "hidden";
      output.hidden = progress < .74;
      if (progressBar) progressBar.style.width = `${progress * 100}%`;
      if (progressLabel) progressLabel.textContent = `0${chapterIndex + 1} / 0${chapters.length} · ${Math.floor(progress * 100)}%`;
      draw(time, chapter, morph);
    }

    function smoothstep(value) {
      const amount = Math.max(0, Math.min(1, value));
      return amount * amount * (3 - 2 * amount);
    }

    function start() {
      if (disposed || frameId || !isVisible || userPaused || document.hidden) return;
      previousFrame = performance.now();
      frameId = requestAnimationFrame(tick);
      updateToggle();
    }

    function stop() {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = 0;
      previousFrame = 0;
      updateToggle();
    }

    function tick(now) {
      frameId = 0;
      if (disposed || !isVisible || userPaused || document.hidden) {
        updateToggle();
        return;
      }
      elapsed = (elapsed + Math.min(64, now - previousFrame)) % loopDuration;
      previousFrame = now;
      render(elapsed);
      frameId = requestAnimationFrame(tick);
    }

    function resizeCanvas() {
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvasWidth = bounds.width;
      canvasHeight = bounds.height;
      canvas.width = Math.round(canvasWidth * pixelRatio);
      canvas.height = Math.round(canvasHeight * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      render(elapsed);
    }

    function onToggle() {
      userPaused = frameId !== 0;
      if (userPaused) stop();
      else start();
    }

    function onVisibilityChange() {
      if (document.hidden) stop();
      else if (isVisible && !userPaused) start();
    }

    toggle.addEventListener("click", onToggle);
    document.addEventListener("visibilitychange", onVisibilityChange);
    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        elapsed = index * chapterDuration;
        render(elapsed);
        if (isVisible && !userPaused && !reducedMotion) start();
      });
      tab.addEventListener("keydown", event => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        const direction = event.key === "ArrowRight" ? 1 : -1;
        const nextIndex = (index + direction + chapters.length) % chapters.length;
        tabs[nextIndex].focus();
        tabs[nextIndex].click();
      });
    });

    const resizeObserver = "ResizeObserver" in window ? new ResizeObserver(resizeCanvas) : null;
    if (resizeObserver) resizeObserver.observe(canvas);
    else window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    render(elapsed);

    const observer = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        isVisible = entry.isIntersecting && entry.intersectionRatio >= .12;
        if (isVisible && !reducedMotion && !userPaused) start();
        else stop();
      });
    }, { threshold: [.12] }) : null;

    if (observer) observer.observe(root);
    else {
      isVisible = true;
      if (!reducedMotion) start();
    }

    destroyActiveInstance = () => {
      disposed = true;
      stop();
      if (observer) observer.disconnect();
      if (resizeObserver) resizeObserver.disconnect();
      else window.removeEventListener("resize", resizeCanvas);
      toggle.removeEventListener("click", onToggle);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      destroyActiveInstance = () => {};
    };
  }

  window.initMindCompiler = initMindCompiler;
  window.destroyMindCompiler = () => destroyActiveInstance();
})();
