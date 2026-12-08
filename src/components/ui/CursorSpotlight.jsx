import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Digital Architect Custom Desktop Cursor & Ambient Spotlight.
 * Automatically disabled on touch/coarse-pointer devices and when prefers-reduced-motion is set.
 */
export default function CursorSpotlight({
  size = 420,
  baseStrength = 0.12,
  hoverStrength = 0.24,
}) {
  const spotlightRef = useRef(null);
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const [isTouch, setIsTouch] = useState(true);
  const [strength, setStrength] = useState(baseStrength);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    setIsTouch(coarse);
  }, []);

  useEffect(() => {
    if (reduceMotion || isTouch) return;

    let raf = null;
    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;

    const tick = () => {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;

      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${targetX - size / 2}px, ${
          targetY - size / 2
        }px, 0)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX - 3}px, ${
          targetY - 3
        }px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX - 16}px, ${
          ringY - 16
        }px, 0) scale(${isHoveringInteractive ? 1.5 : 1})`;
      }

      raf = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      const interactive = e.target?.closest?.("a, button, [role='button'], input, textarea, select");
      setIsHoveringInteractive(Boolean(interactive));
    };

    const enter = () => setStrength(hoverStrength);
    const leave = () => setStrength(baseStrength);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("spotlight-enter", enter);
    document.addEventListener("spotlight-leave", leave);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("spotlight-enter", enter);
      document.removeEventListener("spotlight-leave", leave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduceMotion, isTouch, size, baseStrength, hoverStrength, isHoveringInteractive]);

  if (reduceMotion || isTouch) return null;

  return (
    <>
      {/* Ambient Radial Spotlight */}
      <div
        ref={spotlightRef}
        className="pointer-events-none fixed top-0 left-0 z-30 hidden dark:block"
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          background: `radial-gradient(circle,
            rgba(var(--brand-primary-rgb), ${strength}) 0%,
            rgba(var(--brand-accent-rgb), ${strength * 0.5}) 35%,
            rgba(var(--brand-primary-rgb), 0) 70%)`,
          filter: "blur(24px)",
          mixBlendMode: "screen",
          willChange: "transform",
        }}
      />

      {/* Precision Outer Ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9990] hidden lg:block w-8 h-8 rounded-full border transition-colors duration-200 will-change-transform ${
          isHoveringInteractive
            ? "border-[var(--brand-primary)] bg-[var(--brand-primary)]/10"
            : "border-white/25"
        }`}
      />

      {/* Precision Inner Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9991] hidden lg:block w-1.5 h-1.5 rounded-full bg-[var(--brand-primary)] will-change-transform"
      />
    </>
  );
}
