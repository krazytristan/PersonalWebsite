import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { skills } from "../../data/skills";

const CAROUSEL_ICONS = skills
  .filter((s) =>
    [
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
    ].includes(s.name)
  )
  .slice(0, 12);

/**
 * 3D Orbital Icons-Only Technology Carousel
 * Renders icons without a wrapper stacking context so:
 * - Back-half icons (zIndex: 5) pass behind the Hero portrait (z-10)
 * - Front-half icons (zIndex: 15) pass in front of the Hero portrait (z-10)
 * - Foreground wordmark & CTAs (z-20) always remain cleanly above all icons
 */
export default function TechOrbit3DCarousel() {
  const reduceMotion = useReducedMotion();
  const itemRefs = useRef([]);
  const trackRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let rafId = null;
    let angleOffset = 0;
    const count = CAROUSEL_ICONS.length;

    const getRadii = () => {
      const w = window.innerWidth;
      if (w < 640) return { rx: 145, ry: 44 };
      if (w < 1024) return { rx: 245, ry: 68 };
      return { rx: 335, ry: 88 };
    };

    const updatePositions = () => {
      const { rx, ry } = getRadii();
      if (trackRef.current) {
        trackRef.current.style.width = `${rx * 2}px`;
        trackRef.current.style.height = `${ry * 2}px`;
      }

      const tiltRad = -0.11; // subtle editorial diagonal orbit tilt
      const cosT = Math.cos(tiltRad);
      const sinT = Math.sin(tiltRad);

      for (let i = 0; i < count; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;

        const theta = angleOffset + (i / count) * Math.PI * 2;
        const rawX = Math.sin(theta) * rx;
        const rawY = Math.cos(theta) * ry;
        const depth = Math.cos(theta); // -1 (far back) .. +1 (near front)

        // Apply subtle diagonal tilt in 2D screen plane
        const x = rawX * cosT - rawY * sinT;
        const y = rawX * sinT + rawY * cosT;

        const scale = 0.76 + (depth + 1) * 0.18; // 0.76 (back) -> 1.12 (front)
        const opacity = 0.42 + (depth + 1) * 0.26; // 0.42 (back) -> 0.94 (front)

        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = depth >= 0 ? "15" : "5";
      }
    };

    updatePositions();
    window.addEventListener("resize", updatePositions);

    if (!reduceMotion) {
      const tick = () => {
        angleOffset += 0.0042;
        updatePositions();
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.removeEventListener("resize", updatePositions);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-12 bottom-16 overflow-hidden select-none"
    >
      {/* Subtle Tilted Orbital Track Ring Behind Portrait */}
      <div
        ref={trackRef}
        style={{
          zIndex: 4,
          transform: "translate(-50%, -50%) rotate(-6.3deg)",
        }}
        className="absolute left-1/2 top-[48%] rounded-full border border-brand-border/50 opacity-35"
      />

      {/* Orbiting Technology Icon Nodes (Interleaved Behind z-5 & Front z-15) */}
      {CAROUSEL_ICONS.map((tech, idx) => (
        <div
          key={tech.name}
          ref={(el) => {
            itemRefs.current[idx] = el;
          }}
          title={tech.name}
          style={{ left: "50%", top: "48%" }}
          className="absolute w-10 h-10 sm:w-12 sm:h-12 rounded-2xl glass-subtle border border-brand-border/80 flex items-center justify-center p-2 sm:p-2.5 shadow-[0_10px_28px_rgba(0,0,0,0.24)] will-change-transform"
        >
          <img
            src={tech.icon}
            alt=""
            loading="lazy"
            className="w-full h-full object-contain grayscale contrast-125"
          />
        </div>
      ))}
    </div>
  );
}
