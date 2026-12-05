/* =========================================================================
   GlassFolder — Vanilla JS port of components/ui/glass-folder-cards.tsx
   Procedural domain-warped FBM liquid artwork, SVG clip-paths, pointer
   parallax, hover hinge-tilt, and click-to-open spring sheet fan-out.
   ========================================================================= */
(() => {
  const SVG_NS = "http://www.w3.org/2000/svg";

  const W = 340;
  const H = 272;
  const HEADROOM = 54;
  const FRONT_TOP = 74;
  const FRONT_H = H - FRONT_TOP;
  const SHEET_W = 272;
  const SHEET_H = 184;
  const MAX_VISIBLE = 4;

  const BACK_PATH =
    "M0 56A22 22 0 0 1 22 34L146 34C170 34 172 0 198 0L318 0A22 22 0 0 1 340 22L340 250A22 22 0 0 1 318 272L22 272A22 22 0 0 1 0 250Z";
  const FRONT_PATH =
    "M0 22A22 22 0 0 1 22 0L118 0C144 0 146 32 172 32L318 32A22 22 0 0 1 340 54L340 " +
    (FRONT_H - 22) +
    "A22 22 0 0 1 318 " +
    FRONT_H +
    "L22 " +
    FRONT_H +
    "A22 22 0 0 1 0 " +
    (FRONT_H - 22) +
    "Z";

  /* Strict slate-blue monochrome presets (#06141B → #CCD0CF) */
  const SLATE_PRESETS = {
    psychology: {
      style: "marble",
      colors: ["#06141B", "#11212D", "#253745", "#4A5C6A", "#9BA8AB", "#CCD0CF"],
      scale: 0.68,
      warp: 3.2,
      angle: -0.45,
      gloss: 0.42,
      veins: 0.45
    },
    web: {
      style: "streak",
      colors: ["#06141B", "#11212D", "#253745", "#4A5C6A", "#9BA8AB", "#253745", "#CCD0CF"],
      scale: 0.72,
      warp: 1.65,
      angle: -0.58,
      gloss: 0.30,
      veins: 0
    },
    photography: {
      style: "marble",
      colors: ["#06141B", "#253745", "#11212D", "#4A5C6A", "#CCD0CF", "#9BA8AB"],
      scale: 0.62,
      warp: 3.5,
      angle: 0.78,
      gloss: 0.48,
      veins: 0.35
    },
    writing: {
      style: "streak",
      colors: ["#11212D", "#06141B", "#253745", "#4A5C6A", "#9BA8AB", "#CCD0CF"],
      scale: 0.66,
      warp: 1.9,
      angle: 0.42,
      gloss: 0.28,
      veins: 0.15
    }
  };

  function hexToRgb(hex) {
    let h = String(hex).trim().replace(/^#/, "");
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    const n = /^[0-9a-f]{6}$/i.test(h) ? parseInt(h, 16) : 0x4A5C6A;
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function rng(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashString(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
    return h >>> 0;
  }

  function makeFbm(seed) {
    const r = rng(seed);
    const perm = new Uint8Array(512);
    const grad = new Float32Array(512);
    const p = [];
    for (let i = 0; i < 256; i++) p.push(i);
    for (let i = 255; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      const t = p[i];
      p[i] = p[j];
      p[j] = t;
    }
    for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
    for (let i = 0; i < 256; i++) {
      const a = r() * Math.PI * 2;
      grad[i * 2] = Math.cos(a);
      grad[i * 2 + 1] = Math.sin(a);
    }
    const noise = (x, y) => {
      const xi = Math.floor(x);
      const yi = Math.floor(y);
      const xf = x - xi;
      const yf = y - yi;
      const X = xi & 255;
      const Y = yi & 255;
      const h00 = perm[X + perm[Y]] * 2;
      const h10 = perm[X + 1 + perm[Y]] * 2;
      const h01 = perm[X + perm[Y + 1]] * 2;
      const h11 = perm[X + 1 + perm[Y + 1]] * 2;
      const d00 = grad[h00] * xf + grad[h00 + 1] * yf;
      const d10 = grad[h10] * (xf - 1) + grad[h10 + 1] * yf;
      const d01 = grad[h01] * xf + grad[h01 + 1] * (yf - 1);
      const d11 = grad[h11] * (xf - 1) + grad[h11 + 1] * (yf - 1);
      const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10);
      const v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);
      return d00 + u * (d10 - d00) + v * (d01 - d00 + u * (d11 - d01 - d10 + d00));
    };
    return (x, y, octaves) => {
      let sum = 0;
      let amp = 0.5;
      for (let i = 0; i < octaves; i++) {
        sum += amp * noise(x, y);
        const nx = 1.6 * x + 1.2 * y + 7.1;
        y = -1.2 * x + 1.6 * y + 3.3;
        x = nx;
        amp *= 0.5;
      }
      return sum;
    };
  }

  function createArtJob(width, height, recipe, seed) {
    const w = Math.max(1, Math.round(width));
    const h = Math.max(1, Math.round(height));
    const colors = recipe.colors && recipe.colors.length >= 2 ? recipe.colors : ["#06141B", "#CCD0CF"];
    const stops = colors.map((c, i) => ({ t: i / (colors.length - 1), c: hexToRgb(c) }));
    const scale = recipe.scale ?? 0.7;
    const warp = recipe.warp ?? 3;
    const gloss = recipe.gloss ?? 0.4;
    const veins = recipe.veins ?? 0;
    const streak = recipe.style === "streak";
    const fbm = makeFbm(seed * 977 + 13);
    const r = rng(seed + 1);
    const ox = r() * 50;
    const oy = r() * 50;
    const angle = (recipe.angle ?? 0) + (r() - 0.5) * 0.5;
    const ca = Math.cos(angle);
    const sa = Math.sin(angle);
    const m = Math.min(w, h);
    const gw = Math.ceil(w / 2) + 3;
    const gh = Math.ceil(h / 2) + 3;
    const G = new Float32Array(gw * gh);
    const GQ = new Float32Array(gw * gh);
    const F = new Float32Array(w * h);
    const Q = new Float32Array(w * h);
    const pixels = new Uint8ClampedArray(w * h * 4);
    let row = 0;

    const field = gy => {
      for (let gx = 0; gx < gw; gx++) {
        const u = ((gx - 1) * 2 - w / 2) / m;
        const v = ((gy - 1) * 2 - h / 2) / m;
        let px = (u * ca - v * sa) * scale;
        let py = (u * sa + v * ca) * scale;
        if (streak) {
          px *= 0.14;
          py *= 2.2;
        }
        px += ox;
        py += oy;
        const qx = fbm(px, py, 3);
        const qy = fbm(px + 5.2, py + 1.3, 3);
        const rx = fbm(px + warp * qx + 1.7, py + warp * qy + 9.2, 3);
        const ry = fbm(px + warp * qx + 8.3, py + warp * qy + 2.8, 3);
        G[gy * gw + gx] = fbm(px + warp * rx, py + warp * ry, 4);
        GQ[gy * gw + gx] = Math.sqrt(qx * qx + qy * qy);
      }
    };

    const upsample = () => {
      const cr = (a, b, c, d) => (-a + 9 * b + 9 * c - d) / 16;
      const T = new Float32Array(w * gh);
      for (let gy = 0; gy < gh; gy++) {
        const rowOffset = gy * gw;
        for (let x = 0; x < w; x++) {
          const c = (x >> 1) + 1;
          T[gy * w + x] = x & 1 ? cr(G[rowOffset + c - 1], G[rowOffset + c], G[rowOffset + c + 1], G[rowOffset + c + 2]) : G[rowOffset + c];
        }
      }
      for (let y = 0; y < h; y++) {
        const c = (y >> 1) + 1;
        for (let x = 0; x < w; x++) {
          F[y * w + x] =
            y & 1 ? cr(T[(c - 1) * w + x], T[c * w + x], T[(c + 1) * w + x], T[(c + 2) * w + x]) : T[c * w + x];
          const gx = (x >> 1) + 1;
          const q0 = GQ[c * gw + gx];
          const qx = x & 1 ? (q0 + GQ[c * gw + gx + 1]) / 2 : q0;
          const q1 = y & 1 ? (x & 1 ? (GQ[(c + 1) * gw + gx] + GQ[(c + 1) * gw + gx + 1]) / 2 : GQ[(c + 1) * gw + gx]) : qx;
          Q[y * w + x] = (qx + q1) / 2;
        }
      }
    };

    const colorize = () => {
      const sample = [];
      const stride = Math.max(1, Math.floor(F.length / 4096));
      for (let i = 0; i < F.length; i += stride) sample.push(F[i]);
      sample.sort((a, b) => a - b);
      const lo = sample[Math.floor(sample.length * 0.02)];
      const hi = sample[Math.floor(sample.length * 0.98)];
      const k = 1 / (hi - lo || 1);
      const lx = -0.55;
      const ly = -0.65;
      const lz = 0.52;
      const slope = k * m * 0.012;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = y * w + x;
          let t = (F[i] - lo) * k;
          t = t < 0 ? 0 : t > 1 ? 1 : t;
          let j = 1;
          while (j < stops.length - 1 && stops[j].t < t) j++;
          const a = stops[j - 1];
          const b = stops[j];
          let f = (t - a.t) / (b.t - a.t || 1);
          f = f < 0 ? 0 : f > 1 ? 1 : f;
          f = f * f * (3 - 2 * f);
          const gx = (F[x < w - 1 ? i + 1 : i] - F[x > 0 ? i - 1 : i]) * slope;
          const gy = (F[y < h - 1 ? i + w : i] - F[y > 0 ? i - w : i]) * slope;
          const nd = (-gx * lx - gy * ly + lz) / Math.sqrt(gx * gx + gy * gy + 1);
          const spec = Math.pow(nd > 0 ? nd : 0, 24) * gloss * 255;
          const silk = 1 + 0.035 * Math.sin(t * 150 + Q[i] * 24);
          const vein = veins * Math.max(0, 1 - Math.abs(Q[i] - 0.42) * 14) * 0.6;
          const lit = (0.82 + 0.28 * nd) * silk * (1 - vein);
          pixels[i * 4] = (a.c[0] + (b.c[0] - a.c[0]) * f) * lit + spec;
          pixels[i * 4 + 1] = (a.c[1] + (b.c[1] - a.c[1]) * f) * lit + spec;
          pixels[i * 4 + 2] = (a.c[2] + (b.c[2] - a.c[2]) * f) * lit + spec;
          pixels[i * 4 + 3] = 255;
        }
      }
    };

    const step = rows => {
      if (row >= gh) return true;
      const end = Math.min(gh, row + Math.max(1, rows));
      while (row < end) field(row++);
      if (row < gh) return false;
      upsample();
      colorize();
      return true;
    };

    return { width: w, height: h, pixels, step };
  }

  function fanSlot(index, count) {
    return count <= 1 ? 0 : (index / (count - 1)) * 2 - 1;
  }

  const recipeOf = art => (typeof art === "string" ? (SLATE_PRESETS[art] || SLATE_PRESETS.psychology) : art);

  const artCache = new Map();
  const queue = [];
  let pumping = false;

  function pump() {
    if (pumping) return;
    pumping = true;
    const tick = () => {
      const until = performance.now() + 7;
      while (queue.length && performance.now() < until) {
        const head = queue[0];
        if (head.job.step(4)) {
          queue.shift();
          const c = document.createElement("canvas");
          c.width = head.job.width;
          c.height = head.job.height;
          const ctx = c.getContext("2d");
          if (ctx) ctx.putImageData(new ImageData(head.job.pixels, c.width, c.height), 0, 0);
          head.done(c);
        }
      }
      if (queue.length) requestAnimationFrame(tick);
      else pumping = false;
    };
    requestAnimationFrame(tick);
  }

  function paint(recipe, seed, w, h, priority) {
    const key = JSON.stringify([recipe, seed, w, h]);
    let p = artCache.get(key);
    if (!p) {
      p = new Promise(done => {
        let at = queue.length;
        while (at > 1 && queue[at - 1].priority > priority) at--;
        queue.splice(at, 0, { job: createArtJob(w, h, recipe, seed), priority, done });
        pump();
      });
      artCache.set(key, p);
    }
    return p;
  }

  const GF_CSS = `
.gf-root {
  --gf-px: 0;
  --gf-py: 0;
  --gf-ease: cubic-bezier(.2, .8, .2, 1);
  --gf-spring: cubic-bezier(.34, 1.36, .5, 1);
  --gf-hinge: 0deg;
  --gf-lift: 42px;
  --gf-spread: 0px;
  --gf-fan: 0deg;
  --gf-stack: 15px;
  --gf-ink: #141416;
  --gf-ink-soft: rgba(20, 20, 22, .55);
  position: relative;
  display: inline-block;
  flex: none;
  vertical-align: top;
  font-family: var(--font-sans, 'Manrope', ui-sans-serif, system-ui, sans-serif);
  -webkit-font-smoothing: antialiased;
  -webkit-tap-highlight-color: transparent;
  isolation: isolate;
}
.gf-root[data-tone="dark"] { --gf-ink: #CCD0CF; --gf-ink-soft: #9BA8AB; }
.gf-root:hover, .gf-root:focus-within { --gf-hinge: -11deg; --gf-lift: -34px; --gf-spread: 8px; --gf-fan: 1.4deg; --gf-stack: 10px; }
.gf-root[data-open] { --gf-hinge: -24deg; --gf-lift: -96px; --gf-spread: 40px; --gf-fan: 5deg; --gf-stack: 30px; z-index: 5; }

.gf-stage {
  position: absolute;
  left: 0;
  top: 0;
  width: 340px;
  height: 272px;
  transform-origin: 0 0;
}
.gf-tilt {
  position: absolute;
  inset: 0;
  transform: perspective(1400px) rotateX(calc(var(--gf-py) * -3deg)) rotateY(calc(var(--gf-px) * 4deg));
  transition: transform .9s var(--gf-ease);
}

.gf-shadow {
  position: absolute;
  left: 18px;
  right: 18px;
  bottom: -6px;
  height: 60px;
  border-radius: 40px;
  background: rgba(16, 18, 24, .34);
  filter: blur(22px);
  transform: translateX(calc(var(--gf-px) * -8px));
  transition: transform .9s var(--gf-ease), opacity .9s var(--gf-ease);
}
.gf-root[data-tone="dark"] .gf-shadow { background: rgba(0, 0, 0, .62); }

.gf-back {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: linear-gradient(180deg, #f3f3f4 0%, #e3e3e6 100%);
}
.gf-root[data-tone="dark"] .gf-back { background: linear-gradient(180deg, #253745 0%, #06141B 100%); }
.gf-art {
  position: absolute;
  left: -12px;
  top: -12px;
  max-width: none;
  object-fit: cover;
  transform: translate(calc(var(--gf-px) * -7px), calc(var(--gf-py) * -6px)) scale(1.02);
  transition: transform 1.1s var(--gf-ease), opacity 1.2s var(--gf-ease), filter 1.2s var(--gf-ease);
}
canvas.gf-art { opacity: 0; filter: blur(14px) saturate(.6); }
canvas.gf-art[data-ready] { opacity: 1; filter: none; }
.gf-back-sheen {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(204, 208, 207, .18) 0%, rgba(204, 208, 207, 0) 24%),
    radial-gradient(120% 80% at 80% 0%, rgba(204, 208, 207, .14), rgba(204, 208, 207, 0) 60%);
  pointer-events: none;
}

.gf-rim {
  position: absolute;
  left: 0;
  top: 0;
  max-width: none;
  overflow: visible;
  pointer-events: none;
  fill: none;
}
.gf-back-rim { width: 340px; height: 272px; }
.gf-back-rim path { stroke: rgba(255, 255, 255, .45); stroke-width: 1; }
.gf-root[data-tone="dark"] .gf-back-rim path { stroke: rgba(204, 208, 207, .22); }

.gf-files {
  position: absolute;
  inset: 0;
  z-index: 5;
  pointer-events: none;
  clip-path: inset(-400px -400px 10px -400px);
}
.gf-sheet-slot { display: contents; }
.gf-sheet {
  all: unset;
  box-sizing: border-box;
  position: absolute;
  left: 34px;
  top: 96px;
  width: 272px;
  height: 184px;
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  pointer-events: auto;
  background: linear-gradient(180deg, #ffffff 0%, #f2f2f0 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .9),
    0 0 0 .5px rgba(0, 0, 0, .1),
    0 10px 26px -8px rgba(10, 12, 20, .28);
  transform-origin: 50% 100%;
  transform:
    translate(calc(var(--gf-jx) + var(--gf-slot) * var(--gf-spread)), calc(var(--gf-lift) + var(--gf-depth) * var(--gf-stack) * -1))
    rotate(calc(var(--gf-jr) + var(--gf-slot) * var(--gf-fan)));
  transition:
    transform .75s var(--gf-spring) calc(var(--gf-depth) * 40ms),
    box-shadow .4s var(--gf-ease),
    translate .9s var(--gf-ease),
    opacity .9s var(--gf-ease);
}
.gf-root:not([data-open]) .gf-sheet { pointer-events: none; }
.gf-root[data-tone="dark"] .gf-sheet {
  background: linear-gradient(180deg, #253745 0%, #11212D 100%);
  box-shadow: inset 0 1px 0 rgba(204, 208, 207, .18), 0 0 0 .5px rgba(204, 208, 207, .12), 0 12px 28px -8px rgba(0, 0, 0, .72);
}
.gf-sheet--art { background: #11212D; }
.gf-root[data-open] .gf-sheet:hover,
.gf-root[data-open] .gf-sheet:focus-visible {
  transform:
    translate(calc(var(--gf-jx) + var(--gf-slot) * var(--gf-spread)), calc(var(--gf-lift) + var(--gf-depth) * var(--gf-stack) * -1 - 18px))
    rotate(calc(var(--gf-slot) * var(--gf-fan) * .6));
  box-shadow: inset 0 1px 0 rgba(204, 208, 207, .28), 0 0 0 .5px rgba(204, 208, 207, .2), 0 22px 40px -12px rgba(6, 20, 27, .82);
  transition-delay: 0s;
}
.gf-sheet:focus-visible { outline: 1.5px solid #CCD0CF; outline-offset: 2px; }
.gf-sheet-art {
  position: absolute;
  left: 0;
  top: 0;
  width: 272px;
  height: 184px;
  max-width: none;
  object-fit: cover;
  transition: opacity .9s var(--gf-ease), filter .9s var(--gf-ease);
}
canvas.gf-sheet-art { opacity: 0; filter: blur(10px); }
canvas.gf-sheet-art[data-ready] { opacity: 1; filter: none; }
.gf-sheet--art::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(180deg, rgba(6, 20, 27, .54) 0%, rgba(6, 20, 27, 0) 38%);
  box-shadow: inset 0 0 0 1px rgba(204, 208, 207, .2);
  pointer-events: none;
}
.gf-sheet-head {
  position: absolute;
  left: 14px;
  right: 14px;
  top: 12px;
  z-index: 1;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  white-space: nowrap;
}
.gf-sheet-name {
  overflow: hidden;
  text-overflow: ellipsis;
  font-family: var(--font-sans, 'Manrope', sans-serif);
  font-size: 12.5px;
  font-weight: 500;
  letter-spacing: -.01em;
  color: #18181b;
}
.gf-sheet-meta {
  flex: none;
  font-family: var(--font-mono, 'IBM Plex Mono', monospace);
  font-size: 10px;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: rgba(24, 24, 27, .5);
}
.gf-root[data-tone="dark"] .gf-sheet-name, .gf-sheet--art .gf-sheet-name { color: #CCD0CF; }
.gf-root[data-tone="dark"] .gf-sheet-meta, .gf-sheet--art .gf-sheet-meta { color: #9BA8AB; }
.gf-lines {
  position: absolute;
  left: 14px;
  right: 14px;
  top: 42px;
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.gf-lines i {
  display: block;
  height: 5px;
  border-radius: 3px;
  background: rgba(24, 24, 27, .08);
}
.gf-lines i:first-child { height: 9px; margin-bottom: 4px; background: rgba(24, 24, 27, .14); }
.gf-root[data-tone="dark"] .gf-lines i { background: rgba(204, 208, 207, .1); }
.gf-root[data-tone="dark"] .gf-lines i:first-child { background: rgba(204, 208, 207, .2); }

.gf-front {
  position: absolute;
  left: 0;
  top: 74px;
  width: 340px;
  height: 198px;
  z-index: 10;
  -webkit-backdrop-filter: blur(22px) saturate(1.4);
  backdrop-filter: blur(22px) saturate(1.4);
  transform-origin: 50% 100%;
  transform: perspective(760px) rotateX(var(--gf-hinge));
  transition: transform .8s var(--gf-spring), translate 1s var(--gf-ease), opacity 1s var(--gf-ease);
}
.gf-tint {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(255, 255, 255, .16) 0%, rgba(255, 255, 255, .5) 42%, rgba(252, 252, 252, .93) 100%);
}
.gf-root[data-tone="dark"] .gf-tint {
  background: linear-gradient(180deg, rgba(37, 55, 69, .26) 0%, rgba(17, 33, 45, .7) 46%, rgba(6, 20, 27, .95) 100%);
}
.gf-spec {
  position: absolute;
  inset: 0;
  background: radial-gradient(260px 200px at calc(50% + var(--gf-px) * 46%) calc(30% + var(--gf-py) * 40%), rgba(204, 208, 207, .45), rgba(204, 208, 207, 0) 70%);
  mix-blend-mode: soft-light;
  opacity: .9;
  transition: background-position .6s var(--gf-ease);
  pointer-events: none;
}
.gf-root[data-tone="dark"] .gf-spec { mix-blend-mode: screen; opacity: .16; }
.gf-front-rim { width: 340px; height: 198px; }
.gf-front-rim path { stroke-width: 2.2; transition: stroke-width .3s var(--gf-ease); }
.gf-root[data-tone="dark"] .gf-front-rim { opacity: .52; }

.gf-hit {
  all: unset;
  position: absolute;
  inset: 0;
  z-index: 1;
  cursor: pointer;
}
.gf-hit:focus-visible ~ .gf-label .gf-title { text-decoration: underline; text-decoration-thickness: 1.5px; text-underline-offset: 4px; }
.gf-front:has(.gf-hit:focus-visible) .gf-front-rim path { stroke-width: 4.5; }

.gf-label {
  position: absolute;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-width: 260px;
  pointer-events: none;
  color: var(--gf-ink);
}
.gf-root[data-action="none"] .gf-label { max-width: 292px; }
.gf-root[data-place="bottom-left"] .gf-label { left: 26px; bottom: 26px; }
.gf-root[data-place="top-left"] .gf-label { left: 26px; top: 34px; }
.gf-root[data-place="top-right"] .gf-label { right: 28px; top: 52px; align-items: flex-start; }
.gf-title {
  font-family: var(--font-sans, 'Manrope', sans-serif);
  font-size: 18px;
  font-weight: 500;
  line-height: 1.22;
  letter-spacing: -.015em;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.gf-meta {
  font-family: var(--font-mono, 'IBM Plex Mono', monospace);
  font-size: 11px;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: var(--gf-ink-soft);
  white-space: nowrap;
  animation: gf-roll .5s var(--gf-ease) both;
}
@keyframes gf-roll {
  from { opacity: 0; translate: 0 7px; filter: blur(3px); }
  to { opacity: 1; translate: 0 0; filter: blur(0); }
}

.gf-root:not([data-entered]) .gf-back,
.gf-root:not([data-entered]) .gf-back-rim { translate: 0 22px; opacity: 0; }
.gf-root:not([data-entered]) .gf-sheet { translate: 0 -120px; opacity: 0; }
.gf-root:not([data-entered]) .gf-front { translate: 0 46px; opacity: 0; }
.gf-root:not([data-entered]) .gf-shadow { opacity: 0; }
.gf-back, .gf-back-rim { transition: translate 1s var(--gf-ease), opacity .9s var(--gf-ease); }
.gf-root[data-entered] .gf-sheet { transition-delay: calc(var(--gf-depth) * 40ms), 0s, calc(.18s + var(--gf-depth) * 90ms), calc(.18s + var(--gf-depth) * 90ms); }
.gf-root[data-entered] .gf-front { transition-delay: 0s, .42s, .42s; }

@media (prefers-reduced-motion: reduce) {
  .gf-root *, .gf-root *::before, .gf-root *::after {
    transition-duration: 0s !important;
    transition-delay: 0s !important;
    animation: none !important;
  }
  .gf-tilt { transform: none; }
}
`;

  function ensureStyles() {
    if (document.getElementById("gf-styles")) return;
    const styleEl = document.createElement("style");
    styleEl.id = "gf-styles";
    styleEl.textContent = GF_CSS;
    document.head.appendChild(styleEl);
  }

  let uidCounter = 0;
  let activeCleanup = () => {};

  function createArtCanvas({ art, seed, w, h, density, priority, className }) {
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    if (className) canvas.className = className;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    canvas.style.maxWidth = "none";

    const recipe = recipeOf(art);
    const pw = Math.round(w * density);
    const ph = Math.round(h * density);
    let live = true;

    paint(recipe, seed, pw, ph, priority).then(src => {
      if (!live) return;
      canvas.width = src.width;
      canvas.height = src.height;
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.drawImage(src, 0, 0);
      canvas.setAttribute("data-ready", "true");
    });

    return {
      el: canvas,
      dispose: () => { live = false; }
    };
  }

  function createGlassFolder(props = {}) {
    ensureStyles();
    const {
      label = "My Files",
      meta,
      tone = "dark",
      art = SLATE_PRESETS.psychology,
      seed = 3,
      image,
      files = [],
      action = "none",
      labelPlacement = "bottom-left",
      defaultOpen = false,
      onOpenChange,
      onFileSelect,
      width: targetWidth = 400,
      appear = true,
      appearDelay = 0,
      className = ""
    } = props;

    const uid = `gf${++uidCounter}`;
    const disposers = [];
    let isOpen = Boolean(defaultOpen);
    let currentWidth = targetWidth;

    const start = Math.max(0, files.length - MAX_VISIBLE);
    const visible = files.slice(start);
    const count = files.length;
    const metaLine = meta ?? `${count} ${count === 1 ? "item" : "items"}`;

    const root = document.createElement("div");
    root.className = "gf-root" + (className ? " " + className : "");
    root.dataset.tone = tone;
    root.dataset.place = labelPlacement;
    root.dataset.action = action;
    if (!appear) root.dataset.entered = "true";

    const stage = document.createElement("div");
    stage.className = "gf-stage";

    const applySize = nextWidth => {
      currentWidth = nextWidth;
      const k = currentWidth / W;
      root.style.width = `${currentWidth}px`;
      root.style.height = `${(H + HEADROOM) * k}px`;
      stage.style.transform = `translateY(${HEADROOM * k}px) scale(${k})`;
    };
    applySize(targetWidth);

    const kInitial = targetWidth / W;
    const density = Math.min(2, Math.max(1, window.devicePixelRatio || 1)) * kInitial;

    const tilt = document.createElement("div");
    tilt.className = "gf-tilt";

    const shadow = document.createElement("div");
    shadow.className = "gf-shadow";
    shadow.setAttribute("aria-hidden", "true");
    tilt.appendChild(shadow);

    /* Back pocket + liquid artwork */
    const back = document.createElement("div");
    back.className = "gf-back";
    back.style.clipPath = `path('${BACK_PATH}')`;
    back.setAttribute("aria-hidden", "true");
    if (image) {
      const img = document.createElement("img");
      img.className = "gf-art";
      img.src = image;
      img.alt = "";
      img.width = W + 24;
      img.height = H + 24;
      img.draggable = false;
      back.appendChild(img);
    } else if (art !== "none") {
      const artCanvas = createArtCanvas({
        art,
        seed,
        w: W + 24,
        h: H + 24,
        density,
        priority: 0,
        className: "gf-art"
      });
      back.appendChild(artCanvas.el);
      disposers.push(artCanvas.dispose);
    }
    const backSheen = document.createElement("div");
    backSheen.className = "gf-back-sheen";
    back.appendChild(backSheen);
    tilt.appendChild(back);

    const backRim = document.createElementNS(SVG_NS, "svg");
    backRim.setAttribute("class", "gf-rim gf-back-rim");
    backRim.setAttribute("viewBox", `0 0 ${W} ${H}`);
    backRim.setAttribute("aria-hidden", "true");
    const backRimPath = document.createElementNS(SVG_NS, "path");
    backRimPath.setAttribute("d", BACK_PATH);
    backRim.appendChild(backRimPath);
    tilt.appendChild(backRim);

    /* Front glass pocket */
    const front = document.createElement("div");
    front.className = "gf-front";
    front.style.clipPath = `path('${FRONT_PATH}')`;

    const tint = document.createElement("div");
    tint.className = "gf-tint";
    tint.setAttribute("aria-hidden", "true");
    front.appendChild(tint);

    const spec = document.createElement("div");
    spec.className = "gf-spec";
    spec.setAttribute("aria-hidden", "true");
    front.appendChild(spec);

    const frontRim = document.createElementNS(SVG_NS, "svg");
    frontRim.setAttribute("class", "gf-rim gf-front-rim");
    frontRim.setAttribute("viewBox", `0 0 ${W} ${FRONT_H}`);
    frontRim.setAttribute("aria-hidden", "true");
    const defs = document.createElementNS(SVG_NS, "defs");
    const grad = document.createElementNS(SVG_NS, "linearGradient");
    grad.setAttribute("id", `gf-rim-${uid}`);
    grad.setAttribute("x1", "0");
    grad.setAttribute("y1", "0");
    grad.setAttribute("x2", "0");
    grad.setAttribute("y2", "1");
    [
      ["0", "0.88"],
      ["0.35", "0.34"],
      ["1", "0.12"]
    ].forEach(([offset, opacity]) => {
      const stop = document.createElementNS(SVG_NS, "stop");
      stop.setAttribute("offset", offset);
      stop.setAttribute("stop-color", "#CCD0CF");
      stop.setAttribute("stop-opacity", opacity);
      grad.appendChild(stop);
    });
    defs.appendChild(grad);
    frontRim.appendChild(defs);
    const frontRimPath = document.createElementNS(SVG_NS, "path");
    frontRimPath.setAttribute("d", FRONT_PATH);
    frontRimPath.setAttribute("stroke", `url(#gf-rim-${uid})`);
    frontRim.appendChild(frontRimPath);
    front.appendChild(frontRim);

    const hit = document.createElement("button");
    hit.type = "button";
    hit.className = "gf-hit";
    front.appendChild(hit);

    const labelBox = document.createElement("div");
    labelBox.className = "gf-label";
    const titleEl = document.createElement("span");
    titleEl.className = "gf-title";
    titleEl.textContent = label;
    const metaEl = document.createElement("span");
    metaEl.className = "gf-meta";
    metaEl.textContent = metaLine;
    labelBox.appendChild(titleEl);
    labelBox.appendChild(metaEl);
    front.appendChild(labelBox);
    tilt.appendChild(front);

    /* Inner skill sheets */
    const filesEl = document.createElement("div");
    filesEl.className = "gf-files";
    filesEl.setAttribute("role", "list");
    filesEl.setAttribute("aria-label", `${label} contents`);

    visible.forEach((file, v) => {
      const id = start + v;
      const slot = fanSlot(v, visible.length);
      const jitter = rng(hashString(file.name) + id);
      const picture = Boolean(file.art || file.image);

      const slotWrap = document.createElement("div");
      slotWrap.className = "gf-sheet-slot";
      slotWrap.setAttribute("role", "listitem");

      const sheet = document.createElement(file.href ? "a" : "button");
      if (file.href) sheet.href = file.href;
      else sheet.type = "button";
      sheet.className = "gf-sheet" + (picture ? " gf-sheet--art" : "");
      sheet.style.setProperty("--gf-slot", String(slot));
      sheet.style.setProperty("--gf-depth", String(visible.length - 1 - v));
      sheet.style.setProperty("--gf-jx", `${((jitter() - 0.5) * 10).toFixed(2)}px`);
      sheet.style.setProperty("--gf-jr", `${((jitter() - 0.5) * 3.2).toFixed(2)}deg`);
      sheet.style.zIndex = String(v + 1);

      if (picture) {
        if (file.image) {
          const sImg = document.createElement("img");
          sImg.className = "gf-sheet-art";
          sImg.src = file.image;
          sImg.alt = "";
          sImg.width = SHEET_W;
          sImg.height = SHEET_H;
          sImg.draggable = false;
          sheet.appendChild(sImg);
        } else {
          const sheetCanvas = createArtCanvas({
            art: file.art,
            seed: hashString(file.name) % 997,
            w: SHEET_W,
            h: SHEET_H,
            density: Math.min(density, 1.25),
            priority: 1,
            className: "gf-sheet-art"
          });
          sheet.appendChild(sheetCanvas.el);
          disposers.push(sheetCanvas.dispose);
        }
      } else {
        const lines = document.createElement("span");
        lines.className = "gf-lines";
        lines.setAttribute("aria-hidden", "true");
        ["86%", "92%", "64%", "88%", "42%"].forEach(widthPct => {
          const bar = document.createElement("i");
          bar.style.width = widthPct;
          lines.appendChild(bar);
        });
        sheet.appendChild(lines);
      }

      const sheetHead = document.createElement("span");
      sheetHead.className = "gf-sheet-head";
      const sheetName = document.createElement("span");
      sheetName.className = "gf-sheet-name";
      sheetName.textContent = file.name;
      sheetHead.appendChild(sheetName);
      if (file.meta) {
        const sheetMeta = document.createElement("span");
        sheetMeta.className = "gf-sheet-meta";
        sheetMeta.textContent = file.meta;
        sheetHead.appendChild(sheetMeta);
      }
      sheet.appendChild(sheetHead);

      sheet.addEventListener("click", () => {
        if (onFileSelect) onFileSelect(file, id);
      });

      slotWrap.appendChild(sheet);
      filesEl.appendChild(slotWrap);
    });

    tilt.appendChild(filesEl);
    stage.appendChild(tilt);
    root.appendChild(stage);

    /* Open / close state */
    const syncOpenAttrs = () => {
      if (isOpen) root.setAttribute("data-open", "true");
      else root.removeAttribute("data-open");
      filesEl.toggleAttribute("inert", !isOpen);
      hit.setAttribute("aria-expanded", String(isOpen));
      hit.setAttribute("aria-label", `${isOpen ? "Close" : "Open"} ${label}, ${count} ${count === 1 ? "skill" : "skills"}`);
    };

    const onDocKey = event => {
      if (event.key === "Escape" && isOpen) {
        setOpen(false);
        hit.focus();
      }
    };
    const onDocPointerDown = event => {
      if (isOpen && !root.contains(event.target)) setOpen(false);
    };

    function setOpen(next) {
      const val = Boolean(next);
      if (val === isOpen) return;
      isOpen = val;
      syncOpenAttrs();
      if (isOpen) {
        document.addEventListener("keydown", onDocKey);
        document.addEventListener("pointerdown", onDocPointerDown);
      } else {
        document.removeEventListener("keydown", onDocKey);
        document.removeEventListener("pointerdown", onDocPointerDown);
      }
      if (onOpenChange) onOpenChange(isOpen);
    }

    syncOpenAttrs();
    if (isOpen) {
      document.addEventListener("keydown", onDocKey);
      document.addEventListener("pointerdown", onDocPointerDown);
    }
    disposers.push(() => {
      document.removeEventListener("keydown", onDocKey);
      document.removeEventListener("pointerdown", onDocPointerDown);
    });

    hit.addEventListener("click", () => setOpen(!isOpen));

    /* Pointer parallax */
    let raf = 0;
    let px = 0;
    let py = 0;
    const writePointer = () => {
      raf = 0;
      root.style.setProperty("--gf-px", px.toFixed(3));
      root.style.setProperty("--gf-py", py.toFixed(3));
    };
    const onPointerMove = event => {
      if (event.pointerType === "touch") return;
      const rect = root.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      px = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      py = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(writePointer);
    };
    const onPointerLeave = () => {
      px = 0;
      py = 0;
      if (!raf) raf = requestAnimationFrame(writePointer);
    };
    root.addEventListener("pointermove", onPointerMove);
    root.addEventListener("pointerleave", onPointerLeave);
    disposers.push(() => {
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerleave", onPointerLeave);
      if (raf) cancelAnimationFrame(raf);
    });

    /* Staggered scroll entrance */
    if (appear) {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion || !("IntersectionObserver" in window)) {
        root.dataset.entered = "true";
      } else {
        let enterTimer = 0;
        const io = new IntersectionObserver(entries => {
          if (!entries.some(entry => entry.isIntersecting)) return;
          io.disconnect();
          enterTimer = window.setTimeout(() => { root.dataset.entered = "true"; }, appearDelay);
        }, { threshold: 0.2 });
        io.observe(root);
        disposers.push(() => {
          io.disconnect();
          window.clearTimeout(enterTimer);
        });
      }
    }

    return {
      el: root,
      resizeToCell(cellWidth) {
        if (!cellWidth) return;
        const vw = window.innerWidth || cellWidth;
        const bpMax = vw >= 1024 ? targetWidth : vw >= 780 ? Math.min(targetWidth, 340) : Math.min(320, vw - 48);
        const gutter = vw < 780 ? 28 : 40;
        const safeWidth = Math.max(232, Math.floor(Math.min(bpMax, cellWidth - gutter)));
        if (safeWidth !== currentWidth) applySize(safeWidth);
      },
      dispose() {
        disposers.forEach(fn => fn());
      }
    };
  }

  function mountGlassFolders(container, configs = []) {
    activeCleanup();
    if (!container) return;
    container.innerHTML = "";

    const instances = configs.map((cfg, index) => {
      const cell = document.createElement("div");
      cell.className = "toolkit-cell";
      const instance = createGlassFolder({
        tone: "dark",
        action: "none",
        width: 400,
        appear: true,
        appearDelay: index * 90,
        ...cfg
      });
      cell.appendChild(instance.el);
      container.appendChild(cell);
      return { cell, instance };
    });

    const syncWidths = () => {
      instances.forEach(({ cell, instance }) => instance.resizeToCell(cell.clientWidth));
    };
    syncWidths();

    const ro = "ResizeObserver" in window ? new ResizeObserver(syncWidths) : null;
    if (ro) instances.forEach(({ cell }) => ro.observe(cell));
    else window.addEventListener("resize", syncWidths);

    activeCleanup = () => {
      if (ro) ro.disconnect();
      else window.removeEventListener("resize", syncWidths);
      instances.forEach(({ instance }) => instance.dispose());
      activeCleanup = () => {};
    };
  }

  window.SLATE_FOLDER_PRESETS = SLATE_PRESETS;
  window.mountGlassFolders = mountGlassFolders;
  window.destroyGlassFolders = () => activeCleanup();
})();
