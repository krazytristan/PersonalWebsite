import { useEffect, useId, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  CANCER_LINES,
  CANCER_STARS,
  PRAESEPE_CLUSTER,
} from "../../data/cancerConstellation";
import { sounds } from "../../utils/audio";

const STAR_MAP = Object.fromEntries(CANCER_STARS.map((s) => [s.id, s]));

/**
 * Enhanced Cancer (♋) Constellation Visualizer:
 * - variant="ambient": Scroll-linked & pointer-reactive celestial chart with M44 Praesepe nebula glow,
 *   ecliptic astrolabe arcs, diffraction star spikes, and scroll-responsive rotation
 * - variant="interactive": Inspectable astronomical star-chart card inside About
 */
export default function CancerConstellation({
  variant = "ambient",
  showLines = true,
  activeStarId,
  onSelectStar,
  className = "",
}) {
  const uid = useId();
  const reduceMotion = useReducedMotion();
  const [isCoarse, setIsCoarse] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 55, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 55, damping: 20 });
  const driftX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const driftY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  const { scrollYProgress } = useScroll();
  const scrollFloatY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const scrollRotate = useTransform(scrollYProgress, [0, 1], [-3, 9]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    setIsCoarse(coarse);
    if (variant !== "ambient" || coarse || reduceMotion) return;

    const onMove = (e) => {
      mouseX.set(e.clientX / window.innerWidth - 0.5);
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [variant, reduceMotion, mouseX, mouseY]);

  const isAmbient = variant === "ambient";
  const enableDrift = isAmbient && !isCoarse && !reduceMotion;
  const nebulaGradId = `cancer-nebula-${uid}`;
  const altarfGradId = `cancer-altarf-${uid}`;

  return (
    <motion.div
      style={
        isAmbient && !reduceMotion
          ? {
              x: enableDrift ? driftX : 0,
              y: scrollFloatY,
              rotate: scrollRotate,
            }
          : undefined
      }
      className={`relative select-none ${className}`}
      aria-hidden={isAmbient ? "true" : undefined}
    >
      <motion.div style={enableDrift ? { y: driftY } : undefined}>
        <svg
          viewBox="0 0 320 260"
          className="w-full h-auto overflow-visible"
          role={isAmbient ? undefined : "img"}
          aria-label={isAmbient ? undefined : "Cancer constellation star chart"}
        >
          <defs>
            <radialGradient id={nebulaGradId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.28" />
              <stop offset="55%" stopColor="currentColor" stopOpacity="0.08" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={altarfGradId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.4" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* M44 Praesepe Subtle Nebula Halo */}
          <motion.circle
            cx="198"
            cy="121"
            r={isAmbient ? 52 : 34}
            fill={`url(#${nebulaGradId})`}
            className="text-brand-primary dark:text-white"
            animate={
              reduceMotion
                ? undefined
                : { opacity: [0.35, 0.75, 0.35], scale: [0.95, 1.08, 0.95] }
            }
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Astronomical Astrolabe Coordinate Rings (translated groups ensure identical SVG rotation in Safari/Firefox/Chrome) */}
          <g className="text-brand-border dark:text-white/20">
            <g transform="translate(176 132)">
              <motion.circle
                cx="0"
                cy="0"
                r={isAmbient ? 132 : 116}
                fill="none"
                stroke="currentColor"
                strokeWidth="0.75"
                strokeDasharray="3 7"
                opacity={isAmbient ? 0.35 : 0.45}
                animate={reduceMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 96, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "0px 0px" }}
              />
            </g>
            <g transform="translate(198 121)">
              <motion.circle
                cx="0"
                cy="0"
                r={isAmbient ? 24 : 18}
                fill="none"
                stroke="currentColor"
                strokeWidth="0.7"
                strokeDasharray="2 3"
                opacity={isAmbient ? 0.45 : 0.55}
                animate={reduceMotion ? undefined : { rotate: -360 }}
                transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "0px 0px" }}
              />
            </g>
            {isAmbient && (
              <path
                d="M 40 210 Q 170 72 302 98"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.6"
                strokeDasharray="2 6"
                opacity="0.28"
              />
            )}
          </g>

          {/* Constellation Connecting Lines */}
          {showLines &&
            CANCER_LINES.map((edge, idx) => {
              const a = STAR_MAP[edge.from];
              const b = STAR_MAP[edge.to];
              if (!a || !b) return null;
              const isHighlighted =
                !isAmbient &&
                (activeStarId === edge.from || activeStarId === edge.to);

              return (
                <motion.line
                  key={edge.id}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke="currentColor"
                  strokeWidth={
                    isHighlighted ? 1.6 : edge.secondary ? 0.9 : 1.15
                  }
                  strokeDasharray={edge.secondary ? "3 4" : undefined}
                  className={
                    isHighlighted
                      ? "text-brand-primary transition-colors"
                      : "text-brand-primary/55 dark:text-white/45"
                  }
                  initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                  animate={{
                    pathLength: 1,
                    opacity: isAmbient
                      ? edge.secondary
                        ? 0.42
                        : 0.68
                      : isHighlighted
                      ? 0.95
                      : 0.6,
                  }}
                  transition={{
                    duration: 0.95,
                    delay: 0.1 + idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              );
            })}

          {/* M44 Praesepe / Beehive Open Cluster */}
          <g>
            {PRAESEPE_CLUSTER.map((dot, idx) => (
              <motion.circle
                key={`m44-${idx}`}
                cx={dot.x}
                cy={dot.y}
                r={dot.r}
                fill="currentColor"
                className="text-brand-primary/80 dark:text-white/85"
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        opacity: [0.25, 0.95, 0.25],
                        scale: [0.85, 1.3, 0.85],
                      }
                }
                transition={{
                  duration: 3.2 + (idx % 3),
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: dot.delay,
                }}
              />
            ))}
            {!isAmbient && (
              <text
                x="216"
                y="113"
                className="fill-brand-muted text-[8px] font-mono tracking-widest uppercase"
              >
                M44
              </text>
            )}
          </g>

          {/* Primary & Secondary Stars of Cancer */}
          {CANCER_STARS.map((star, idx) => {
            const isSelected = !isAmbient && activeStarId === star.id;
            const isBright = star.id === "beta" || star.id === "alpha" || star.id === "delta";

            return (
              <g
                key={star.id}
                onClick={
                  !isAmbient && onSelectStar
                    ? () => {
                        sounds.playPop();
                        onSelectStar(star.id);
                      }
                    : undefined
                }
                onMouseEnter={
                  !isAmbient && onSelectStar
                    ? () => onSelectStar(star.id)
                    : undefined
                }
                className={isAmbient ? undefined : "cursor-pointer group"}
              >
                {!isAmbient && (
                  <circle
                    cx={star.x}
                    cy={star.y}
                    r="14"
                    fill="transparent"
                  />
                )}

                {/* Expanded Soft Star Radiance */}
                <circle
                  cx={star.x}
                  cy={star.y}
                  r={star.radius * 4.5}
                  fill={`url(#${altarfGradId})`}
                  className="text-brand-primary dark:text-white"
                  opacity={star.id === "beta" ? 0.7 : 0.35}
                />

                {/* Pulsing Halo */}
                <motion.circle
                  cx={star.x}
                  cy={star.y}
                  r={isSelected ? star.radius * 3.1 : star.radius * 2.25}
                  fill="currentColor"
                  style={{ transformBox: "fill-box", transformOrigin: "center" }}
                  className={
                    isSelected
                      ? "text-brand-primary/30"
                      : "text-brand-primary/18 dark:text-white/20"
                  }
                  animate={
                    reduceMotion
                      ? undefined
                      : {
                          opacity: isSelected
                            ? [0.5, 0.9, 0.5]
                            : [0.24, 0.65, 0.24],
                          scale: [0.94, 1.18, 0.94],
                        }
                  }
                  transition={{
                    duration: 3.4 + idx * 0.45,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                {/* Diffraction Spikes on Key Luminous Stars */}
                {(isBright || isSelected) && (
                  <g
                    stroke="currentColor"
                    strokeWidth={isSelected || star.id === "beta" ? "0.75" : "0.5"}
                    className="text-brand-primary/70 dark:text-white/80"
                  >
                    <line
                      x1={star.x - star.radius * 2.8}
                      y1={star.y}
                      x2={star.x + star.radius * 2.8}
                      y2={star.y}
                    />
                    <line
                      x1={star.x}
                      y1={star.y - star.radius * 2.8}
                      x2={star.x}
                      y2={star.y + star.radius * 2.8}
                    />
                  </g>
                )}

                {/* Star Core Point */}
                <motion.circle
                  cx={star.x}
                  cy={star.y}
                  r={isSelected ? star.radius + 1.2 : star.radius}
                  fill="currentColor"
                  style={{ transformBox: "fill-box", transformOrigin: "center" }}
                  className={
                    isSelected
                      ? "text-brand-primary"
                      : "text-brand-text dark:text-white"
                  }
                  initial={reduceMotion ? false : { scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.08 + idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />

                {/* Interactive Bayer Label */}
                {!isAmbient && (
                  <text
                    x={star.id === "alpha" ? star.x - 8 : star.x + 8}
                    y={star.y + 3}
                    textAnchor={star.id === "alpha" ? "end" : "start"}
                    className={`text-[9px] font-mono transition-colors ${
                      isSelected
                        ? "fill-brand-primary font-bold"
                        : "fill-brand-muted group-hover:fill-brand-text"
                    }`}
                  >
                    {star.bayer}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {/* Subtle Astronomical Observatory Stamp */}
        {isAmbient && (
          <div className="mt-1.5 flex items-center gap-2 text-[9px] font-mono tracking-[0.22em] uppercase text-brand-muted/75">
            <span>♋ Cancer</span>
            <span>•</span>
            <span>M44 Praesepe</span>
            <span className="hidden sm:inline">• 08h 38m +19°</span>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
