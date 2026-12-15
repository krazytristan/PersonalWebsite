import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { skills } from "../../data/skills";
import { sounds } from "../../utils/audio";

const CAROUSEL_TECH_NAMES = [
  "React",
  "TypeScript",
  "JavaScript (ES6+)",
  "Tailwind CSS",
  "Vite",
  "HTML5 / CSS3",
  "PHP",
  "Node.js",
  "Laravel",
  "Python",
  "MySQL",
  "Git & GitHub",
];

const CAROUSEL_ICONS = CAROUSEL_TECH_NAMES.map((name) =>
  skills.find((s) => s.name === name)
).filter(Boolean);

/**
 * 3D Orbital Icons-Only Technology Carousel
 * Renders nodes without a wrapper stacking context so:
 * - Back-half icons (zIndex: 5) recede softly behind the Hero portrait (z-10)
 * - Front-half icons (zIndex: 15) sweep crisply in front of the portrait (z-10)
 * - Hovering a front-plane icon smoothly slows orbit speed, displays its label,
 *   and allows jumping directly to the Skills architecture section.
 */
export default function TechOrbit3DCarousel({ entranceReady = true }) {
  const reduceMotion = useReducedMotion();
  const itemRefs = useRef([]);
  const trackRef = useRef(null);
  const innerTrackRef = useRef(null);
  const hoveredIdxRef = useRef(null);
  const speedFactorRef = useRef(1);
  const revealRef = useRef(reduceMotion ? 1 : 0);

  useEffect(() => {
    if (reduceMotion) {
      revealRef.current = 1;
    } else if (!entranceReady) {
      revealRef.current = 0;
    }
  }, [entranceReady, reduceMotion]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let rafId = null;
    let angleOffset = 0.25;
    const count = CAROUSEL_ICONS.length;

    const getRadii = () => {
      const w = window.innerWidth;
      if (w < 640) return { rx: 136, ry: 30 };
      if (w < 1024) return { rx: 245, ry: 62 };
      return { rx: 350, ry: 82 };
    };

    const updatePositions = () => {
      const { rx, ry } = getRadii();
      if (trackRef.current) {
        trackRef.current.style.width = `${rx * 2}px`;
        trackRef.current.style.height = `${ry * 2}px`;
      }
      if (innerTrackRef.current) {
        innerTrackRef.current.style.width = `${rx * 1.72}px`;
        innerTrackRef.current.style.height = `${ry * 1.65}px`;
      }

      const tiltRad = -0.11; // subtle editorial diagonal orbit tilt (~ -6.3deg)
      const cosT = Math.cos(tiltRad);
      const sinT = Math.sin(tiltRad);

      for (let i = 0; i < count; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;

        const theta = angleOffset + (i / count) * Math.PI * 2;
        const rawX = Math.sin(theta) * rx;
        const rawY = Math.cos(theta) * ry;
        const depth = Math.cos(theta); // -1 (far back) .. +1 (near front)

        const x = rawX * cosT - rawY * sinT;
        const y = rawX * sinT + rawY * cosT;

        const isFrontPlane = depth >= 0.05;
        if (!isFrontPlane && hoveredIdxRef.current === i) {
          hoveredIdxRef.current = null;
        }

        const isHovered = hoveredIdxRef.current === i;
        const reveal = entranceReady || reduceMotion ? revealRef.current : 0;
        const baseScale = (0.68 + (depth + 1) * 0.22) * (0.72 + reveal * 0.28);
        const scale = isHovered ? baseScale * 1.14 : baseScale;
        const opacity = (isHovered ? 1 : 0.28 + (depth + 1) * 0.35) * reveal;
        const blurPx = depth < -0.25 ? Math.min(1.6, (-0.25 - depth) * 2.1) : 0;

        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = depth >= 0 ? "15" : "5";
        el.style.pointerEvents = isFrontPlane && reveal > 0.85 ? "auto" : "none";
        el.style.filter = blurPx > 0.05 ? `blur(${blurPx.toFixed(2)}px)` : "none";
      }
    };

    updatePositions();
    window.addEventListener("resize", updatePositions);

    if (!reduceMotion) {
      const tick = () => {
        const targetReveal = entranceReady ? 1 : 0;
        revealRef.current += (targetReveal - revealRef.current) * 0.07;
        const targetSpeed = hoveredIdxRef.current !== null ? 0.14 : 1;
        speedFactorRef.current += (targetSpeed - speedFactorRef.current) * 0.08;
        angleOffset += 0.0038 * speedFactorRef.current;
        updatePositions();
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.removeEventListener("resize", updatePositions);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reduceMotion, entranceReady]);

  const handleSelectTech = () => {
    sounds.playClick();
    const el = document.getElementById("skills");
    if (el) {
      const top = Math.max(
        0,
        el.getBoundingClientRect().top + window.scrollY - 84
      );
      window.scrollTo({
        top,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    }
  };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-12 bottom-16 overflow-hidden select-none"
    >
      {/* Primary Orbital Track Ring Behind Portrait */}
      <div
        ref={trackRef}
        style={{
          zIndex: 4,
          transform: "translate(-50%, -50%) rotate(-6.3deg)",
        }}
        className="absolute left-1/2 top-[48%] sm:top-[43%] rounded-full border border-brand-border/60 opacity-45"
      />

      {/* Secondary Inner Dashed Calibration Track */}
      <div
        ref={innerTrackRef}
        style={{
          zIndex: 4,
          transform: "translate(-50%, -50%) rotate(-6.3deg)",
        }}
        className="absolute left-1/2 top-[48%] sm:top-[43%] rounded-full border border-dashed border-brand-border/40 opacity-30"
      />

      {/* Orbiting Technology Icon Nodes (Behind z-5 & Interactive Front z-15) */}
      {CAROUSEL_ICONS.map((tech, idx) => (
        <button
          key={tech.name}
          type="button"
          tabIndex={-1}
          ref={(el) => {
            itemRefs.current[idx] = el;
          }}
          onMouseEnter={() => {
            hoveredIdxRef.current = idx;
          }}
          onMouseLeave={() => {
            if (hoveredIdxRef.current === idx) {
              hoveredIdxRef.current = null;
            }
          }}
          onClick={handleSelectTech}
          title={`${tech.name} — ${tech.level}`}
          style={{ left: "50%", top: "48%" }}
          className="group/node sm:!top-[43%] absolute w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/90 dark:bg-[#141414]/90 border border-black/10 dark:border-white/15 hover:border-brand-primary dark:hover:border-white/50 flex items-center justify-center p-1.5 sm:p-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.12)] dark:shadow-[0_14px_32px_rgba(0,0,0,0.55)] transition-[border-color,box-shadow] duration-200 will-change-transform cursor-pointer focus:outline-none"
        >
          <img
            src={tech.icon}
            alt=""
            loading="lazy"
            className="w-full h-full object-contain grayscale contrast-125 dark:brightness-110 group-hover/node:grayscale-0 transition-all duration-300"
          />

          {/* Subtle Hover Label Pill */}
          <span className="pointer-events-none opacity-0 translate-y-1 group-hover/node:opacity-100 group-hover/node:translate-y-0 transition-all duration-200 absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-brand-primary text-brand-onPrimary text-[9px] font-mono font-semibold tracking-wider uppercase whitespace-nowrap shadow-md">
            {tech.name.replace(" (ES6+)", "").replace(" / CSS3", "")}
          </span>
        </button>
      ))}
    </div>
  );
}
