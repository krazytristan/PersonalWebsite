import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import ArchitecturalCanvas3D from "./ArchitecturalCanvas3D";
import CancerConstellation from "./CancerConstellation";
import CursorSpotlight from "../ui/CursorSpotlight";
import { CELESTIAL_FIELD_STARS } from "../../data/cancerConstellation";

/**
 * Global Ambient Celestial Backdrop rendered once across all routes:
 * - Multi-depth Cancer (♋) celestial starfield & scroll-linked parallax constellation chart
 * - Breathing monochrome observatory nebula halos & periodic silver meteor beam
 * - Interactive 3D wireframe lattice + cursor spotlight
 */
export default function AmbientBackdrop() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const starfieldY = useTransform(scrollYProgress, [0, 1], [0, -64]);
  const horizonArcY = useTransform(scrollYProgress, [0, 1], [24, -44]);
  const arcRotate = useTransform(scrollYProgress, [0, 1], [0, 14]);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] overflow-hidden select-none"
      >
        {/* Architectural Blueprint Grid */}
        <div className="absolute inset-0 bg-grid-pattern mask-radial opacity-25 dark:opacity-35" />

        {/* Atmospheric Monochrome Studio Halos */}
        <motion.div
          animate={
            reduceMotion
              ? undefined
              : { scale: [1, 1.07, 1], opacity: [0.8, 1, 0.8] }
          }
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 left-[-8%] w-[320px] h-[320px] sm:w-[540px] sm:h-[540px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(var(--brand-primary-rgb), 0.10) 0%, rgba(var(--brand-primary-rgb), 0.03) 42%, transparent 72%)",
          }}
        />

        <motion.div
          animate={
            reduceMotion
              ? undefined
              : { scale: [1.05, 0.98, 1.05], opacity: [0.7, 0.95, 0.7] }
          }
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-18%] right-[-8%] w-[320px] h-[320px] sm:w-[520px] sm:h-[520px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(var(--brand-accent-rgb), 0.09) 0%, rgba(var(--brand-accent-rgb), 0.025) 45%, transparent 72%)",
          }}
        />

        {/* Panoramic Deep-Space Starfield (scroll-parallax across up/down) */}
        <motion.div
          style={reduceMotion ? undefined : { y: starfieldY }}
          className="absolute -inset-y-16 inset-x-0"
        >
          {CELESTIAL_FIELD_STARS.map((star, idx) => (
            <motion.span
              key={idx}
              style={{
                left: star.x,
                top: star.y,
                width: `${star.size}px`,
                height: `${star.size}px`,
              }}
              animate={
                reduceMotion
                  ? undefined
                  : {
                      opacity: [0.18, 0.85, 0.18],
                      scale: [0.85, 1.35, 0.85],
                    }
              }
              transition={{
                duration: star.duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: star.delay,
              }}
              className="absolute rounded-full bg-brand-primary dark:bg-white shadow-[0_0_6px_rgba(var(--brand-primary-rgb),0.45)]"
            />
          ))}
        </motion.div>

        {/* Primary Cancer (♋) Celestial Observatory Chart (Upper Left Sky) */}
        <div className="absolute top-14 left-2 sm:top-20 sm:left-8 lg:left-14 w-[210px] sm:w-[320px] lg:w-[410px] opacity-45 dark:opacity-55">
          <CancerConstellation variant="ambient" />
        </div>

        {/* Lower-Right Counter-Rotating Celestial Meridian Arc & Zodiac Stamp */}
        <motion.div
          style={
            reduceMotion
              ? undefined
              : { y: horizonArcY, rotate: arcRotate }
          }
          className="hidden sm:flex flex-col items-end absolute bottom-10 right-6 lg:right-14 w-[220px] lg:w-[300px] opacity-30 dark:opacity-35"
        >
          <svg viewBox="0 0 240 160" className="w-full h-auto overflow-visible">
            <circle
              cx="190"
              cy="130"
              r="112"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.7"
              strokeDasharray="3 6"
              className="text-brand-border dark:text-white/30"
            />
            <circle
              cx="190"
              cy="130"
              r="76"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              strokeDasharray="2 5"
              className="text-brand-border dark:text-white/25"
            />
            <circle
              cx="124"
              cy="64"
              r="2.2"
              fill="currentColor"
              className="text-brand-primary dark:text-white"
            />
            <circle
              cx="162"
              cy="28"
              r="1.6"
              fill="currentColor"
              className="text-brand-primary dark:text-white"
            />
            <line
              x1="124"
              y1="64"
              x2="162"
              y2="28"
              stroke="currentColor"
              strokeWidth="0.6"
              strokeDasharray="2 3"
              className="text-brand-primary/40 dark:text-white/35"
            />
          </svg>
          <div className="text-[9px] font-mono tracking-[0.24em] uppercase text-brand-muted/80">
            Zodiac Epoch // J2000.0
          </div>
        </motion.div>

        {/* Subtle Periodic Silver Shooting Star Across Upper Sky */}
        {!reduceMotion && (
          <motion.div
            initial={{ x: "110vw", y: "10vh", opacity: 0 }}
            animate={{
              x: ["110vw", "20vw"],
              y: ["8vh", "42vh"],
              opacity: [0, 0.75, 0],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              repeatDelay: 11,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute top-0 left-0 w-28 sm:w-40 h-px -rotate-[22deg] bg-gradient-to-r from-[var(--brand-primary)] via-white/80 to-transparent opacity-60"
          />
        )}

        {/* Subtle Film Grain */}
        <div className="noise-overlay opacity-[0.03]" />

        {/* 3D Architectural Lattice & Telemetry Particles */}
        {!reduceMotion && (
          <ArchitecturalCanvas3D className="absolute inset-0 w-full h-full opacity-55" />
        )}
      </div>

      {/* Fine-Pointer Desktop Cursor Spotlight */}
      {!reduceMotion && <CursorSpotlight />}
    </>
  );
}
