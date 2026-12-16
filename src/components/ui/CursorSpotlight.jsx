import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const INTERACTIVE_SELECTOR =
  "a, button, [role='button'], input, textarea, select, [data-interactive='true']";

/**
 * Cross-Browser Fine-Pointer Cursor Spotlight & Precision Reticle:
 * - Zero heavy CSS filter blur (uses smooth multi-stop radial gradient at 60/120fps)
 * - Delta-time exponential smoothing for identical responsiveness on 60Hz/120Hz/144Hz displays
 * - Automatically sleeps at 0% CPU when pointer is idle and wakes cleanly on pointermove
 * - Theme-aware (dark & light) and honors both OS and in-app reduced-motion preferences
 */
export default function CursorSpotlight({
  size = 460,
  baseStrength = 0.1,
  hoverStrength = 0.16,
  forceDark = false,
}) {
  const spotlightRef = useRef(null);
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const hookReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const root = document.documentElement;
    const fineMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const checkEnabled = () => {
      const reduced =
        Boolean(hookReduceMotion) ||
        reducedMq.matches ||
        root.classList.contains("reduced-motion");
      setEnabled(fineMq.matches && !reduced);
    };

    checkEnabled();

    const observer = new MutationObserver(checkEnabled);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["class", "data-reduced-motion"],
    });

    try {
      fineMq.addEventListener?.("change", checkEnabled);
      reducedMq.addEventListener?.("change", checkEnabled);
    } catch {
      fineMq.addListener?.(checkEnabled);
      reducedMq.addListener?.(checkEnabled);
    }

    return () => {
      observer.disconnect();
      try {
        fineMq.removeEventListener?.("change", checkEnabled);
        reducedMq.removeEventListener?.("change", checkEnabled);
      } catch {
        fineMq.removeListener?.(checkEnabled);
        reducedMq.removeListener?.(checkEnabled);
      }
    };
  }, [hookReduceMotion]);

  useEffect(() => {
    if (!enabled || typeof window === "undefined") return;

    const root = document.documentElement;
    let rafId = null;
    let lastTime = 0;

    let targetX = -size;
    let targetY = -size;
    let ringX = -size;
    let ringY = -size;
    let spotX = -size;
    let spotY = -size;

    let targetScale = 1;
    let currentScale = 1;
    let targetAlpha = 0;
    let currentAlpha = 0;
    let isDark =
      forceDark ||
      root.dataset.theme === "dark" ||
      (root.dataset.theme !== "light" && root.classList.contains("dark"));
    let isHovering = false;
    let hasMoved = false;

    const updateThemeAppearance = () => {
      isDark =
        forceDark ||
        root.dataset.theme === "dark" ||
        (root.dataset.theme !== "light" && root.classList.contains("dark"));

      const spotEl = spotlightRef.current;
      if (spotEl) {
        const s = isHovering ? hoverStrength : baseStrength;
        const innerAlpha = isDark ? s : s * 0.55;
        const midAlpha = innerAlpha * 0.45;
        const outerAlpha = innerAlpha * 0.14;
        const pRgb = forceDark ? "255, 255, 255" : "var(--brand-primary-rgb)";
        const aRgb = forceDark ? "163, 163, 163" : "var(--brand-accent-rgb)";
        spotEl.style.background = `radial-gradient(circle,
          rgba(${pRgb}, ${innerAlpha}) 0%,
          rgba(${aRgb}, ${midAlpha}) 26%,
          rgba(${pRgb}, ${outerAlpha}) 52%,
          transparent 74%)`;
      }

      const ringEl = ringRef.current;
      if (ringEl) {
        ringEl.style.borderColor = isHovering
          ? forceDark
            ? "#FFFFFF"
            : "var(--brand-primary)"
          : isDark
          ? "rgba(255, 255, 255, 0.24)"
          : "rgba(23, 23, 23, 0.22)";
        ringEl.style.backgroundColor = isHovering
          ? forceDark
            ? "rgba(255, 255, 255, 0.08)"
            : "rgba(var(--brand-primary-rgb), 0.08)"
          : "transparent";
      }
    };

    const setHoverState = (nextHover) => {
      if (isHovering === nextHover) return;
      isHovering = nextHover;
      targetScale = nextHover ? 1.45 : 1;
      updateThemeAppearance();
    };

    const tick = (now) => {
      if (document.hidden) {
        rafId = null;
        return;
      }

      if (!lastTime) lastTime = now;
      const dt = Math.min(Math.max((now - lastTime) / 1000, 0.001), 0.05);
      lastTime = now;

      const ringLerp = 1 - Math.exp(-18 * dt);
      const spotLerp = 1 - Math.exp(-12 * dt);
      const alphaLerp = 1 - Math.exp(-10 * dt);

      ringX += (targetX - ringX) * ringLerp;
      ringY += (targetY - ringY) * ringLerp;
      spotX += (targetX - spotX) * spotLerp;
      spotY += (targetY - spotY) * spotLerp;
      currentScale += (targetScale - currentScale) * ringLerp;
      currentAlpha += (targetAlpha - currentAlpha) * alphaLerp;

      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${
          spotX - size / 2
        }px, ${spotY - size / 2}px, 0)`;
        spotlightRef.current.style.opacity = String(currentAlpha);
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX - 3}px, ${
          targetY - 3
        }px, 0)`;
        dotRef.current.style.opacity = String(currentAlpha);
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX - 16}px, ${
          ringY - 16
        }px, 0) scale(${currentScale})`;
        ringRef.current.style.opacity = String(currentAlpha);
      }

      const settled =
        Math.abs(targetX - ringX) < 0.08 &&
        Math.abs(targetY - ringY) < 0.08 &&
        Math.abs(targetX - spotX) < 0.08 &&
        Math.abs(targetY - spotY) < 0.08 &&
        Math.abs(targetScale - currentScale) < 0.005 &&
        Math.abs(targetAlpha - currentAlpha) < 0.005;

      if (settled) {
        rafId = null;
        lastTime = 0;
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    const wakeLoop = () => {
      if (rafId === null && !document.hidden) {
        lastTime = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (!hasMoved) {
        hasMoved = true;
        ringX = targetX;
        ringY = targetY;
        spotX = targetX;
        spotY = targetY;
      }
      targetAlpha = 1;

      const interactive = e.target?.closest?.(INTERACTIVE_SELECTOR);
      setHoverState(Boolean(interactive));
      wakeLoop();
    };

    const onPointerLeave = () => {
      targetAlpha = 0;
      setHoverState(false);
      wakeLoop();
    };

    const onThemeMutation = () => updateThemeAppearance();

    const themeObserver = new MutationObserver(onThemeMutation);
    themeObserver.observe(root, {
      attributes: true,
      attributeFilter: ["data-theme", "data-persona", "class"],
    });

    updateThemeAppearance();

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    root.addEventListener("mouseleave", onPointerLeave, { passive: true });
    window.addEventListener("blur", onPointerLeave, { passive: true });
    window.addEventListener("themechange", onThemeMutation);
    window.addEventListener("personachange", onThemeMutation);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("blur", onPointerLeave);
      window.removeEventListener("themechange", onThemeMutation);
      window.removeEventListener("personachange", onThemeMutation);
    };
  }, [enabled, size, baseStrength, hoverStrength, forceDark]);

  if (!enabled) return null;

  return (
    <>
      {/* Feathered Radial Studio Spotlight (zero blur filter overhead) */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[2] will-change-transform"
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          opacity: 0,
        }}
      />

      {/* Precision Outer Reticle Ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9990] hidden lg:block w-8 h-8 rounded-full border transition-colors duration-200 will-change-transform"
        style={{ opacity: 0 }}
      />

      {/* Precision Inner Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9991] hidden lg:block w-1.5 h-1.5 rounded-full will-change-transform ${
          forceDark ? "bg-white" : "bg-[var(--brand-primary)]"
        }`}
        style={{ opacity: 0 }}
      />
    </>
  );
}
