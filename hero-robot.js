/* =========================================================================
   HeroRobot — Vanilla ES-module Spline runtime + cursor spotlight
   Scene: https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode
   ========================================================================= */
(() => {
  const SCENE_URL = "https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode";
  const RUNTIME_URLS = [
    "https://unpkg.com/@splinetool/runtime/build/runtime.js",
    "https://esm.sh/@splinetool/runtime"
  ];

  let runtimePromise = null;
  let destroyActive = () => {};

  function hasWebGL() {
    try {
      const probe = document.createElement("canvas");
      return Boolean(
        window.WebGLRenderingContext &&
        (probe.getContext("webgl2") || probe.getContext("webgl") || probe.getContext("experimental-webgl"))
      );
    } catch {
      return false;
    }
  }

  async function loadSplineRuntime() {
    if (!runtimePromise) {
      runtimePromise = (async () => {
        let lastError = null;
        for (const url of RUNTIME_URLS) {
          try {
            const mod = await import(url);
            if (mod && mod.Application) return mod.Application;
          } catch (err) {
            lastError = err;
          }
        }
        runtimePromise = null;
        throw lastError || new Error("Unable to load Spline runtime");
      })();
    }
    return runtimePromise;
  }

  function initHeroRobot(heroRoot) {
    destroyActive();
    if (!heroRoot) return;

    const grid = heroRoot.querySelector("[data-hero-grid]");
    const spotlight = heroRoot.querySelector("[data-hero-spotlight]");
    const stage = heroRoot.querySelector("[data-robot-stage]");
    const canvas = heroRoot.querySelector("[data-spline-canvas]");
    const loader = heroRoot.querySelector("[data-robot-loader]");
    const fallback = heroRoot.querySelector("[data-robot-fallback]");

    if (!stage || !canvas) return;

    const disposers = [];
    let disposed = false;
    let splineApp = null;

    /* -------------------------------------------------------------------
       1. Subtle cursor-following spotlight (behind the robot, z-index: 0)
       ------------------------------------------------------------------- */
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canHover = window.matchMedia("(hover: hover)").matches;

    if (grid && spotlight && canHover && !reduceMotion) {
      let targetX = grid.clientWidth * 0.5;
      let targetY = grid.clientHeight * 0.5;
      let currentX = targetX;
      let currentY = targetY;
      let rafId = 0;

      const stepSpotlight = () => {
        rafId = 0;
        if (disposed) return;
        currentX += (targetX - currentX) * 0.1;
        currentY += (targetY - currentY) * 0.1;
        spotlight.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;
        if (Math.abs(targetX - currentX) > 0.2 || Math.abs(targetY - currentY) > 0.2) {
          rafId = requestAnimationFrame(stepSpotlight);
        }
      };

      const onHeroPointerMove = event => {
        const rect = grid.getBoundingClientRect();
        targetX = event.clientX - rect.left;
        targetY = event.clientY - rect.top;
        spotlight.classList.add("is-active");
        if (!rafId) rafId = requestAnimationFrame(stepSpotlight);

        // Mirror cursor position to the canvas (non-bubbling) so the robot tracks
        // smoothly even while hovering the side bio or metrics columns.
        if (event.isTrusted && event.target !== canvas) {
          canvas.dispatchEvent(new PointerEvent("pointermove", {
            clientX: event.clientX,
            clientY: event.clientY,
            pointerId: event.pointerId,
            pointerType: event.pointerType,
            bubbles: false
          }));
        }
      };

      const onHeroPointerLeave = () => {
        spotlight.classList.remove("is-active");
      };

      heroRoot.addEventListener("pointermove", onHeroPointerMove, { passive: true });
      heroRoot.addEventListener("pointerleave", onHeroPointerLeave, { passive: true });
      disposers.push(() => {
        heroRoot.removeEventListener("pointermove", onHeroPointerMove);
        heroRoot.removeEventListener("pointerleave", onHeroPointerLeave);
        if (rafId) cancelAnimationFrame(rafId);
      });
    }

    /* -------------------------------------------------------------------
       2. Prevent wheel zoom hijacking so vertical page scroll stays smooth
       ------------------------------------------------------------------- */
    const blockCanvasWheel = event => {
      event.stopPropagation();
    };
    stage.addEventListener("wheel", blockCanvasWheel, { capture: true, passive: true });
    disposers.push(() => stage.removeEventListener("wheel", blockCanvasWheel, { capture: true }));

    /* -------------------------------------------------------------------
       3. Load Spline scene with WebGL guard + clean fade-in
       ------------------------------------------------------------------- */
    const showFallback = () => {
      if (loader) loader.hidden = true;
      stage.hidden = true;
      if (fallback) fallback.hidden = false;
    };

    const revealStage = () => {
      if (disposed) return;
      stage.classList.add("is-ready");
      if (loader) {
        loader.classList.add("is-hidden");
        const hideTimer = window.setTimeout(() => {
          if (!disposed && loader) loader.hidden = true;
        }, 550);
        disposers.push(() => window.clearTimeout(hideTimer));
      }
    };

    if (!hasWebGL()) {
      showFallback();
    } else {
      (async () => {
        try {
          const Application = await loadSplineRuntime();
          if (disposed) return;

          splineApp = new Application(canvas);
          // Cap pixel ratio at 2 for crisp rendering without excessive GPU load
          if (splineApp._renderer && typeof splineApp._renderer.setPixelRatio === "function") {
            splineApp._renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
          }

          await splineApp.load(SCENE_URL);
          if (disposed) {
            if (typeof splineApp.dispose === "function") splineApp.dispose();
            return;
          }
          // Keep the robot commanding on desktop while gently zooming out on narrow mobile viewports
          const applyCameraZoom = () => {
            const isMobile = window.innerWidth <= 980;
            const targetZoom = isMobile ? 1.52 : 1.92;
            if (splineApp._camera && typeof splineApp._camera.updateProjectionMatrix === "function") {
              splineApp._camera.zoom = targetZoom;
              splineApp._camera.updateProjectionMatrix();
            } else if (typeof splineApp.setZoom === "function") {
              splineApp.setZoom(isMobile ? 1.0 : 1.15);
            }
          };
          applyCameraZoom();
          window.addEventListener("resize", applyCameraZoom);
          disposers.push(() => window.removeEventListener("resize", applyCameraZoom));
          if (splineApp._renderer && typeof splineApp._renderer.setPixelRatio === "function") {
            splineApp._renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
          }

          revealStage();
        } catch {
          if (!disposed) showFallback();
        }
      })();
    }

    destroyActive = () => {
      disposed = true;
      disposers.forEach(fn => fn());
      if (splineApp && typeof splineApp.dispose === "function") {
        try { splineApp.dispose(); } catch { /* ignore cleanup errors */ }
      }
      splineApp = null;
      destroyActive = () => {};
    };
  }

  window.initHeroRobot = initHeroRobot;
  window.destroyHeroRobot = () => destroyActive();
})();
