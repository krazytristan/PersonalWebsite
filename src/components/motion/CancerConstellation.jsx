import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  CANCER_LINES,
  CANCER_STARS,
  PRAESEPE_CLUSTER,
} from "../../data/cancerConstellation";
import { sounds } from "../../utils/audio";

const STAR_MAP = Object.fromEntries(CANCER_STARS.map((s) => [s.id, s]));

/**
 * Cancer (♋) Constellation Visualizer
 * - variant="ambient": subtle parallax night-sky star chart for global backdrop
 * - variant="interactive": inspectable star chart card with star telemetry & guide toggle
 */
export default function CancerConstellation({
  variant = "ambient",
  showLines = true,
  activeStarId,
  onSelectStar,
  className = "",
}) {
  const reduceMotion = useReducedMotion();
  const [isCoarse, setIsCoarse] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 20 });
  const driftX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const driftY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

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

  return (
    <motion.div
      style={enableDrift ? { x: driftX, y: driftY } : undefined}
      className={`relative select-none ${className}`}
      aria-hidden={isAmbient ? "true" : undefined}
    >
      <svg
        viewBox="0 0 320 260"
        className="w-full h-auto overflow-visible"
        role={isAmbient ? undefined : "img"}
        aria-label={isAmbient ? undefined : "Cancer constellation star chart"}
      >
        {/* Subtle Celestial Coordinate Ring (Interactive mode) */}
        {!isAmbient && (
          <g className="text-brand-border">
            <circle
              cx="176"
              cy="132"
              r="116"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.75"
              strokeDasharray="3 6"
              opacity="0.45"
            />
            <circle
              cx="198"
              cy="121"
              r="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.75"
              strokeDasharray="2 3"
              opacity="0.55"
            />
          </g>
        )}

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
                strokeWidth={isHighlighted ? 1.5 : edge.secondary ? 0.85 : 1.05}
                strokeDasharray={edge.secondary ? "3 4" : undefined}
                className={
                  isHighlighted
                    ? "text-brand-primary transition-colors"
                    : "text-brand-primary/45 dark:text-white/35"
                }
                initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                animate={{
                  pathLength: 1,
                  opacity: isAmbient
                    ? edge.secondary
                      ? 0.35
                      : 0.55
                    : isHighlighted
                    ? 0.95
                    : 0.55,
                }}
                transition={{
                  duration: 0.9,
                  delay: 0.12 + idx * 0.1,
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
              className="text-brand-primary/70 dark:text-white/75"
              animate={
                reduceMotion
                  ? undefined
                  : {
                      opacity: [0.25, 0.9, 0.25],
                      scale: [0.9, 1.25, 0.9],
                    }
              }
              transition={{
                duration: 3.4 + (idx % 3),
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
          const isAltarf = star.id === "beta";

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
              {/* Invisible Larger Hit Target for Easy Touch/Mouse Selection */}
              {!isAmbient && (
                <circle
                  cx={star.x}
                  cy={star.y}
                  r="14"
                  fill="transparent"
                />
              )}

              {/* Expanding Star Glow Halo */}
              <motion.circle
                cx={star.x}
                cy={star.y}
                r={isSelected ? star.radius * 3.1 : star.radius * 2.2}
                fill="currentColor"
                className={
                  isSelected
                    ? "text-brand-primary/25"
                    : "text-brand-primary/15 dark:text-white/15"
                }
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        opacity: isSelected
                          ? [0.45, 0.85, 0.45]
                          : [0.2, 0.55, 0.2],
                        scale: [0.95, 1.15, 0.95],
                      }
                }
                transition={{
                  duration: 3.6 + idx * 0.45,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Subtle 4-Point Diffraction Spikes on Brightest Stars */}
              {(isAltarf || isSelected) && (
                <g
                  stroke="currentColor"
                  strokeWidth="0.7"
                  className="text-brand-primary/70 dark:text-white/75"
                >
                  <line
                    x1={star.x - star.radius * 2.6}
                    y1={star.y}
                    x2={star.x + star.radius * 2.6}
                    y2={star.y}
                  />
                  <line
                    x1={star.x}
                    y1={star.y - star.radius * 2.6}
                    x2={star.x}
                    y2={star.y + star.radius * 2.6}
                  />
                </g>
              )}

              {/* Star Core Point */}
              <motion.circle
                cx={star.x}
                cy={star.y}
                r={isSelected ? star.radius + 1.2 : star.radius}
                fill="currentColor"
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

      {/* Subtle Astronomical Stamp in Ambient Sky Mode */}
      {isAmbient && (
        <div className="mt-1 flex items-center gap-2 text-[9px] font-mono tracking-[0.22em] uppercase text-brand-muted/60">
          <span>♋ Cancer</span>
          <span>•</span>
          <span>08h 38m +19°</span>
        </div>
      )}
    </motion.div>
  );
}
