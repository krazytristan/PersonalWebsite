import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { skills } from "../../data/skills";

// Select 12 core technologies with clean SVG icons from actual portfolio skills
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
 * 3D Cylindrical Icons-Only Technology Carousel
 * Positioned behind the centered Hero portrait (z-[5]).
 * Uses true CSS 3D perspective + counter-rotation so icons always face forward.
 */
export default function TechOrbit3DCarousel() {
  const reduceMotion = useReducedMotion();
  const [radius, setRadius] = useState(300);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const updateRadius = () => {
      const w = window.innerWidth;
      if (w < 640) setRadius(135);
      else if (w < 1024) setRadius(230);
      else setRadius(320);
    };
    updateRadius();
    window.addEventListener("resize", updateRadius);
    return () => window.removeEventListener("resize", updateRadius);
  }, []);

  const count = CAROUSEL_ICONS.length;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
      style={{ perspective: "1200px" }}
    >
      {/* Subtle Horizontal Orbital Track Halo */}
      <div
        className="absolute rounded-full border border-brand-border/50 opacity-35"
        style={{
          width: radius * 2,
          height: radius * 0.42,
          transform: "rotateX(76deg) rotateZ(-6deg)",
        }}
      />

      {/* 3D Tilted Carousel Stage */}
      <div
        className="relative flex items-center justify-center"
        style={{
          width: 0,
          height: 0,
          transformStyle: "preserve-3d",
          transform: "rotateX(-10deg) rotateZ(-5deg)",
        }}
      >
        {/* Rotating 3D Ring */}
        <div
          className={reduceMotion ? "" : "animate-orbit3d-spin"}
          style={{
            transformStyle: "preserve-3d",
            width: 0,
            height: 0,
          }}
        >
          {CAROUSEL_ICONS.map((tech, idx) => {
            const angle = (360 / count) * idx;
            return (
              <div
                key={tech.name}
                style={{
                  position: "absolute",
                  left: "-24px",
                  top: "-24px",
                  transformStyle: "preserve-3d",
                  transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                }}
              >
                {/* Counter-rotate so the icon remains upright and front-facing */}
                <div
                  className={reduceMotion ? "" : "animate-orbit3d-counter"}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div
                    title={tech.name}
                    style={{ transform: `rotateY(-${angle}deg)` }}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl glass-subtle border border-brand-border/80 flex items-center justify-center p-2 sm:p-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.22)] opacity-75 dark:opacity-65"
                  >
                    <img
                      src={tech.icon}
                      alt=""
                      loading="lazy"
                      className="w-full h-full object-contain grayscale contrast-125"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
