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
      outputClass: "mind-output-mint"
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
      outputClass: "mind-output-yellow"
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
      outputClass: "mind-output-blue"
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
    { x: .18, y: .25 },
    { x: .5, y: .15 },
    { x: .82, y: .25 },
    { x: .82, y: .75 },
    { x: .5, y: .85 },
    { x: .18, y: .75 }
  ];
  const edges = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]];
  const paper = "#F9F8F6";
  const ink = "#141414";
  const scatteredShapes = [
    { kind: "circle", x: .12, y: .2, w: .08, h: .08, fill: "#F9A8D4" },
    { kind: "rect", x: .76, y: .15, w: .17, h: .09, fill: "#FDE047" },
    { kind: "line", x: .47, y: .17, w: .24, h: .025, fill: ink },
    { kind: "rect", x: .22, y: .56, w: .2, h: .16, fill: "#93C5FD" },
    { kind: "circle", x: .55, y: .39, w: .11, h: .11, fill: "#86EFAC" },
    { kind: "line", x: .62, y: .56, w: .28, h: .035, fill: "#F9A8D4" },
    { kind: "rect", x: .78, y: .71, w: .14, h: .13, fill: "#93C5FD" },
    { kind: "circle", x: .29, y: .32, w: .06, h: .06, fill: "#FDE047" },
    { kind: "line", x: .37, y: .82, w: .3, h: .025, fill: "#86EFAC" },
    { kind: "rect", x: .45, y: .68, w: .13, h: .12, fill: "#F9A8D4" },
    { kind: "circle", x: .85, y: .42, w: .075, h: .075, fill: "#FDE047" },
    { kind: "line", x: .16, y: .4, w: .19, h: .03, fill: "#93C5FD" }
  ];
  const uiElements = [
    { kind: "circle", x: .225, y: .19, w: .018, h: .018, fill: "#F9A8D4" },
    { kind: "circle", x: .255, y: .19, w: .018, h: .018, fill: "#FDE047" },
    { kind: "circle", x: .285, y: .19, w: .018, h: .018, fill: "#86EFAC" },
    { kind: "rect", x: .34, y: .48, w: .2, h: .28, fill: "#93C5FD" },
    { kind: "circle", x: .34, y: .48, w: .055, h: .055, fill: "#F9A8D4" },
    { kind: "line", x: .63, y: .38, w: .24, h: .024, fill: ink },
    { kind: "line", x: .61, y: .45, w: .19, h: .012, fill: "#77736E" },
    { kind: "line", x: .60, y: .5, w: .17, h: .012, fill: "#77736E" },
    { kind: "line", x: .59, y: .55, w: .15, h: .012, fill: "#77736E" },
    { kind: "line", x: .45, y: .69, w: .4, h: .012, fill: "#77736E" },
    { kind: "rect", x: .7, y: .78, w: .16, h: .072, fill: "#FDE047" },
    { kind: "line", x: .7, y: .78, w: .09, h: .009, fill: ink }
  ];
  const clusterCenters = [
    { x: .3, y: .33 },
    { x: .7, y: .33 },
    { x: .3, y: .68 },
    { x: .7, y: .68 }
  ];
  const clusterOffsets = [
    { x: -.045, y: -.035 },
    { x: .045, y: -.035 },
    { x: 0, y: .045 }
  ];
  const chapterDuration = 5600;
  const loopDuration = chapterDuration * chapters.length;
  let destroyActiveInstance = () => {};

  function initMindCompiler(root) {
    destroyActiveInstance();
    if (!root) return;

    const canvas = root.querySelector("[data-mind-canvas]");
    const context = canvas && canvas.getContext("2d");
    const transitionCanvas = root.querySelector("[data-mind-transition]");
    const transitionContext = transitionCanvas && transitionCanvas.getContext("2d");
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
    let transitionFrameId = 0;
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

    function drawBadge(text, x, y, fill, alpha = 1) {
      context.save();
      context.globalAlpha = alpha;
      context.font = "9px 'DM Mono', monospace";
      const width = Math.ceil(context.measureText(text).width) + 14;
      const height = 19;
      drawRoundedRect(x - width / 2, y - height / 2, width, height, 3);
      context.fillStyle = fill;
      context.strokeStyle = ink;
      context.lineWidth = 1;
      context.fill();
      context.stroke();
      context.fillStyle = ink;
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(text, x, y + .5);
      context.restore();
    }

    function drawSmallText(text, x, y, color = ink, align = "left") {
      context.fillStyle = color;
      context.font = "8px 'DM Mono', monospace";
      context.textAlign = align;
      context.textBaseline = "middle";
      context.fillText(text, x, y);
    }

    function drawShape(shape, x, y, width, height, alpha = 1, rotation = 0) {
      if (alpha <= .005 || width <= 0 || height <= 0) return;
      context.save();
      context.globalAlpha *= alpha;
      context.translate(x, y);
      context.rotate(rotation);
      context.fillStyle = shape.fill || paper;
      context.strokeStyle = shape.stroke || ink;
      context.lineWidth = 1;
      if (shape.kind === "circle") {
        context.beginPath();
        context.ellipse(0, 0, width / 2, height / 2, 0, 0, Math.PI * 2);
        context.fill();
        context.stroke();
      } else if (shape.kind === "line") {
        context.fillRect(-width / 2, -height / 2, width, Math.max(height, 1));
      } else {
        drawRoundedRect(-width / 2, -height / 2, width, height, Math.min(4, height / 2));
        context.fill();
        if (shape.stroke !== false) context.stroke();
      }
      context.restore();
    }

    function drawBackground() {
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
    }

    function drawEmpathy(progress, elapsedTime) {
      const left = canvasWidth * .07;
      const right = canvasWidth * .93;
      const centerY = canvasHeight * .53;
      const amplitude = canvasHeight * .16;
      const localTime = elapsedTime % chapterDuration;
      const jitterFade = 1 - smoothstep((progress - .1) / .64);
      const adaptation = smoothstep((progress - .22) / .48);
      const synchronization = smoothstep((progress - .55) / .3);
      const laneOffset = canvasHeight * .12 * (1 - synchronization);
      const waveCount = Math.max(64, Math.round(canvasWidth / 3));

      const waveValue = (x, isHuman) => {
        const cycle = ((x - left) / (right - left)) * Math.PI * 5 + localTime * .0035;
        const calm = Math.sin(cycle);
        if (isHuman) {
          const jitter = Math.sin(x * .21 + localTime * .012) * .34 + Math.sin(x * .47 - localTime * .018) * .18;
          return calm + jitter * jitterFade;
        }
        const square = Math.sin(cycle) >= 0 ? 1 : -1;
        return square * (1 - adaptation) + calm * adaptation;
      };

      const drawWave = (isHuman, stroke, alpha, glow = 0) => {
        const lane = (isHuman ? -1 : 1) * laneOffset;
        context.save();
        context.globalAlpha = alpha;
        context.beginPath();
        for (let index = 0; index <= waveCount; index += 1) {
          const x = left + (right - left) * index / waveCount;
          const y = centerY + lane - waveValue(x, isHuman) * amplitude;
          if (index === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.strokeStyle = stroke;
        context.lineWidth = 2;
        context.lineCap = "round";
        context.lineJoin = "round";
        context.shadowColor = "#86EFAC";
        context.shadowBlur = glow;
        context.stroke();
        context.restore();
      };

      drawSmallText("USER / FEELING", left, canvasHeight * .16, "#4E4A45");
      drawSmallText("SYSTEM / LOGIC", right, canvasHeight * .16, "#4E4A45", "right");
      drawWave(true, ink, 1 - synchronization);
      drawWave(false, "#627A8A", 1 - synchronization);
      drawWave(true, "#86EFAC", synchronization, 12 * synchronization);
      if (synchronization > .7) {
        drawBadge("SYNCED", canvasWidth * .5, centerY - amplitude * .93, "#86EFAC", synchronization);
      }
    }

    function drawPerception(progress, elapsedTime) {
      const localTime = elapsedTime % chapterDuration;
      const gather = springEase(smoothstep(progress / .52));
      const arrange = springEase(smoothstep((progress - .38) / .56));
      const frameAlpha = smoothstep((progress - .45) / .4);
      const frame = {
        x: canvasWidth * .16,
        y: canvasHeight * .11,
        w: canvasWidth * .68,
        h: canvasHeight * .78
      };

      if (frameAlpha > 0) {
        drawShape({ kind: "rect", fill: "#FFFEFA" }, frame.x + frame.w / 2, frame.y + frame.h / 2, frame.w, frame.h, frameAlpha);
        drawShape({ kind: "rect", fill: paper, stroke: false }, frame.x + frame.w / 2, frame.y + canvasHeight * .07, frame.w - 2, canvasHeight * .14, frameAlpha);
        context.save();
        context.globalAlpha = frameAlpha;
        context.strokeStyle = ink;
        context.lineWidth = 1;
        context.beginPath();
        context.moveTo(frame.x, frame.y + canvasHeight * .14);
        context.lineTo(frame.x + frame.w, frame.y + canvasHeight * .14);
        context.stroke();
        context.restore();
      }

      scatteredShapes.forEach((shape, index) => {
        const target = uiElements[index];
        const group = clusterCenters[Math.floor(index / 3)];
        const offset = clusterOffsets[index % clusterOffsets.length];
        const clusterX = (group.x + offset.x) * canvasWidth;
        const clusterY = (group.y + offset.y) * canvasHeight;
        const floatX = Math.sin(localTime * .0015 + index * 2.1) * canvasWidth * .025 * (1 - gather);
        const floatY = Math.cos(localTime * .0012 + index * 1.7) * canvasHeight * .035 * (1 - gather);
        const groupedX = mix(shape.x * canvasWidth + floatX, clusterX, gather);
        const groupedY = mix(shape.y * canvasHeight + floatY, clusterY, gather);
        const targetX = mix(groupedX, target.x * canvasWidth, arrange);
        const targetY = mix(groupedY, target.y * canvasHeight, arrange);
        const width = mix(shape.w * canvasWidth, target.w * canvasWidth, arrange);
        const height = mix(shape.h * canvasHeight, target.h * canvasHeight, arrange);
        const rotation = (1 - arrange) * (Math.sin(localTime * .001 + index) * .12 + (index % 2 ? .14 : -.14));

        drawShape(shape, targetX, targetY, width, height, 1 - arrange, rotation);
        drawShape(target, targetX, targetY, width, height, arrange);
      });

      if (frameAlpha > .7) {
        drawSmallText("YOUR NEXT IDEA", frame.x + frame.w * .58, frame.y + canvasHeight * .07, "#4E4A45");
      }
    }

    function drawCuriosity(progress, elapsedTime) {
      const localTime = elapsedTime % chapterDuration;
      const morph = smoothstep((progress - .3) / .45);
      const chipProgress = smoothstep((progress - .61) / .28);
      const insetX = canvasWidth * .035;
      const insetY = canvasHeight * .06;
      const center = { x: canvasWidth * .5, y: canvasHeight * .51 };
      const points = organicNodes.map((organic, index) => {
        const driftX = Math.sin(localTime * .0011 + index * 1.7) * .012;
        const driftY = Math.cos(localTime * .001 + index * 1.3) * .018;
        const source = {
          x: insetX + (organic.x + driftX) * (canvasWidth - insetX * 2),
          y: insetY + (organic.y + driftY) * (canvasHeight - insetY * 2)
        };
        const target = {
          x: insetX + circuitNodes[index].x * (canvasWidth - insetX * 2),
          y: insetY + circuitNodes[index].y * (canvasHeight - insetY * 2)
        };
        return { x: mix(source.x, target.x, morph), y: mix(source.y, target.y, morph) };
      });

      const paths = edges.map(([fromIndex, toIndex], index) => {
        const from = points[fromIndex];
        const to = points[toIndex];
        const dx = to.x - from.x;
        const dy = to.y - from.y;
        const distance = Math.max(1, Math.hypot(dx, dy));
        const bend = Math.sin(localTime * .001 + index * 1.6) * canvasHeight * .07 + (index % 2 ? 1 : -1) * canvasHeight * .09;
        const control1 = { x: from.x + dx * .32 - dy / distance * bend, y: from.y + dy * .32 + dx / distance * bend };
        const control2 = { x: from.x + dx * .68 - dy / distance * bend, y: from.y + dy * .68 + dx / distance * bend };
        const side = from.x < center.x ? -1 : 1;
        const laneX = center.x + side * Math.min(22, canvasWidth * .055);
        const laneY = center.y + (from.y < center.y ? -1 : 1) * Math.min(15, canvasHeight * .07);
        const trace = [from, { x: laneX, y: from.y }, { x: laneX, y: laneY }, { x: center.x, y: laneY }, center];

        context.save();
        context.lineWidth = 1.6;
        context.lineCap = "round";
        context.lineJoin = "round";
        context.strokeStyle = ink;
        context.globalAlpha = .82 * (1 - morph);
        context.beginPath();
        context.moveTo(from.x, from.y);
        context.bezierCurveTo(control1.x, control1.y, control2.x, control2.y, to.x, to.y);
        context.stroke();
        context.globalAlpha = .9 * morph;
        context.beginPath();
        context.moveTo(trace[0].x, trace[0].y);
        for (let pointIndex = 1; pointIndex < trace.length; pointIndex += 1) {
          context.lineTo(trace[pointIndex].x, trace[pointIndex].y);
        }
        context.stroke();
        context.restore();

        return { from, to, control1, control2, trace };
      });

      paths.forEach((path, index) => {
        const pulse = (localTime / 1700 + index * .19) % 1;
        const convergingPulse = mix(pulse, .98, chipProgress);
        const curved = bezierPoint(path.from, path.control1, path.control2, path.to, pulse);
        const traced = circuitPoint(path.trace, convergingPulse);
        const x = mix(curved.x, traced.x, morph);
        const y = mix(curved.y, traced.y, morph);
        context.beginPath();
        context.arc(x, y, 3.2, 0, Math.PI * 2);
        context.fillStyle = index % 2 ? "#86EFAC" : "#93C5FD";
        context.fill();
        context.lineWidth = 1.2;
        context.strokeStyle = "#FFFEFA";
        context.stroke();
      });

      points.forEach((point, index) => {
        const size = 7.5;
        drawRoundedRect(point.x - size, point.y - size, size * 2, size * 2, 8 - morph * 6);
        context.fillStyle = mixColor(ink, paper, morph);
        context.strokeStyle = ink;
        context.lineWidth = 1.4;
        context.fill();
        context.stroke();
        context.beginPath();
        context.arc(point.x, point.y, 2.2, 0, Math.PI * 2);
        context.fillStyle = index % 2 ? "#86EFAC" : "#93C5FD";
        context.fill();
      });

      if (chipProgress > 0) {
        for (let index = 0; index < 2; index += 1) {
          const ripple = (localTime / 1500 + index * .5) % 1;
          context.save();
          context.globalAlpha = chipProgress * (1 - ripple) * .42;
          context.beginPath();
          context.arc(center.x, center.y, 12 + ripple * Math.min(30, canvasHeight * .13), 0, Math.PI * 2);
          context.strokeStyle = "#93C5FD";
          context.lineWidth = 1.4;
          context.stroke();
          context.restore();
        }

        const chipSize = 8 + chipProgress * Math.min(17, canvasHeight * .075);
        context.save();
        context.translate(center.x, center.y);
        context.rotate(Math.PI / 4);
        context.shadowColor = "#93C5FD";
        context.shadowBlur = chipProgress * 12;
        context.fillStyle = "#93C5FD";
        context.strokeStyle = ink;
        context.lineWidth = 1.5;
        context.fillRect(-chipSize / 2, -chipSize / 2, chipSize, chipSize);
        context.strokeRect(-chipSize / 2, -chipSize / 2, chipSize, chipSize);
        context.shadowBlur = 0;
        context.strokeStyle = ink;
        context.strokeRect(-chipSize * .2, -chipSize * .2, chipSize * .4, chipSize * .4);
        context.restore();
      }

      drawBadge("IDEA", canvasWidth * .16, canvasHeight * .18, "#F9A8D4", 1 - morph * .35);
      if (chipProgress > .75) drawBadge("COMPILED", canvasWidth * .5, canvasHeight * .91, "#93C5FD", chipProgress);
    }

    function draw(chapterIndex, progress, elapsedTime) {
      if (!canvasWidth || !canvasHeight) return;
      drawBackground();
      if (chapterIndex === 0) drawEmpathy(progress, elapsedTime);
      else if (chapterIndex === 1) drawPerception(progress, elapsedTime);
      else drawCuriosity(progress, elapsedTime);
    }

    function clearChapterTransition() {
      if (transitionFrameId) cancelAnimationFrame(transitionFrameId);
      transitionFrameId = 0;
      if (transitionCanvas) transitionCanvas.classList.remove("is-visible");
    }

    function beginChapterTransition() {
      if (!transitionCanvas || !transitionContext || reducedMotion || !canvas.width || document.hidden) return;
      clearChapterTransition();
      transitionCanvas.width = canvas.width;
      transitionCanvas.height = canvas.height;
      transitionContext.drawImage(canvas, 0, 0);
      transitionCanvas.style.transition = "none";
      transitionCanvas.classList.add("is-visible");
      void transitionCanvas.offsetWidth;
      transitionCanvas.style.transition = "";
      transitionFrameId = requestAnimationFrame(() => {
        transitionCanvas.classList.remove("is-visible");
        transitionFrameId = 0;
      });
    }

    function render(time) {
      const loopTime = ((time % loopDuration) + loopDuration) % loopDuration;
      const chapterIndex = Math.floor(loopTime / chapterDuration);
      const progress = (loopTime % chapterDuration) / chapterDuration;
      const chapter = chapters[chapterIndex];

      if (currentChapter !== -1 && currentChapter !== chapterIndex) beginChapterTransition();
      updateChapter(chapterIndex);
      if (chapterIndex === 0) phase.textContent = progress < .28 ? "OUT OF SYNC" : progress < .82 ? "FINDING RHYTHM" : "HARMONIZED SIGNAL";
      else if (chapterIndex === 1) phase.textContent = progress < .3 ? "VISUAL OVERLOAD" : progress < .78 ? "APPLYING GESTALT" : "UI / WIREFRAME";
      else phase.textContent = progress < .32 ? "ORGANIC SYNAPSE" : progress < .84 ? "ROUTING INWARD" : "CIRCUIT CORE";
      const visibleCodeLength = Math.floor(Math.max(0, Math.min(1, (progress - .11) / .58)) * chapter.code.length);
      if (visibleCodeLength !== currentCodeLength) {
        currentCodeLength = visibleCodeLength;
        code.textContent = chapter.code.slice(0, visibleCodeLength);
      }
      root.querySelector(".mind-caret").style.visibility = visibleCodeLength < chapter.code.length ? "visible" : "hidden";
      output.hidden = progress < .74;
      if (progressBar) progressBar.style.width = `${progress * 100}%`;
      if (progressLabel) progressLabel.textContent = `0${chapterIndex + 1} / 0${chapters.length} · ${Math.floor(progress * 100)}%`;
      draw(chapterIndex, progress, time);
    }

    function mix(from, to, amount) {
      return from + (to - from) * amount;
    }

    function smoothstep(value) {
      const amount = Math.max(0, Math.min(1, value));
      return amount * amount * (3 - 2 * amount);
    }

    function springEase(value) {
      const amount = Math.max(0, Math.min(1, value));
      const overshoot = 1.12;
      return 1 + (overshoot + 1) * Math.pow(amount - 1, 3) + overshoot * Math.pow(amount - 1, 2);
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
      if (transitionCanvas) {
        clearChapterTransition();
        transitionCanvas.width = canvas.width;
        transitionCanvas.height = canvas.height;
      }
      render(elapsed);
    }

    function onToggle() {
      userPaused = frameId !== 0;
      if (userPaused) stop();
      else start();
    }

    function onVisibilityChange() {
      if (document.hidden) {
        clearChapterTransition();
        stop();
      }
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
      clearChapterTransition();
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
