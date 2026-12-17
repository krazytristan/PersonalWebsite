import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { Compass, GraduationCap, Sparkles } from "lucide-react";
import { ImageReveal, SpotlightCard } from "../MotionPrimitives";
import CancerConstellation from "./CancerConstellation";
import { sounds } from "../../utils/audio";

/**
 * Watch `(pointer: coarse)` reactively so 3D hover tilt disables cleanly on
 * touch devices and hybrids without stale mount-time state.
 */
function useCoarsePointer() {
  const [isCoarse, setIsCoarse] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(pointer: coarse)").matches
      : false
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(pointer: coarse)");
    const update = () => setIsCoarse(mq.matches);
    update();
    if (mq.addEventListener) {
      mq.addEventListener("change", update);
      return () => mq.removeEventListener("change", update);
    }
    mq.addListener(update);
    return () => mq.removeListener(update);
  }, []);

  return isCoarse;
}

const LENS_BADGE = {
  all: "BSCS • Systems & IT",
  architect: "Systems Architect",
  educator: "IT Instructor • AMACC",
};

/**
 * Multi-plane 3D studio portrait stage with Z-separated architectural brackets,
 * glass-framed photography, cursor specular sheen, and floating HUD telemetry plates.
 * Note: `overflow-hidden` is scoped inside the `translateZ(0)` frame so sibling
 * `translateZ` layers retain true `preserve-3d` depth across Chrome, Safari, and Firefox.
 */
export function AboutPortrait3DVault({
  portraitTone = "mono",
  onToggleTone,
  activeLens = "all",
}) {
  const reduceMotion = useReducedMotion();
  const isCoarse = useCoarsePointer();
  const stageRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(40);

  const springX = useSpring(mouseX, { stiffness: 140, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 140, damping: 22 });
  const smoothGlareX = useSpring(glareX, { stiffness: 150, damping: 24 });
  const smoothGlareY = useSpring(glareY, { stiffness: 150, damping: 24 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-7, 7]);
  const glareBg = useMotionTemplate`radial-gradient(320px circle at ${smoothGlareX}% ${smoothGlareY}%, rgba(255,255,255,0.16), transparent 72%)`;

  const enable3D = !reduceMotion && !isCoarse;

  const handlePointerMove = (e) => {
    if (!enable3D || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    mouseX.set(px - 0.5);
    mouseY.set(py - 0.5);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    mouseX.set(0);
    mouseY.set(0);
    glareX.set(50);
    glareY.set(40);
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => enable3D && setHovered(true)}
      onPointerLeave={handlePointerLeave}
      className="relative perspective-stage select-none"
    >
      <motion.div
        style={
          enable3D
            ? {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        className="relative preserve-3d"
      >
        {/* Back Plane (Z -18px): Architectural Blueprint Brackets & Studio Rim Glow */}
        <div
          aria-hidden="true"
          style={enable3D ? { transform: "translateZ(-18px)" } : undefined}
          className="pointer-events-none absolute -inset-3 rounded-3xl backface-hidden"
        >
          <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-brand-primary/50 rounded-tl-2xl" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-brand-border/80 rounded-tr-2xl" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-brand-border/80 rounded-bl-2xl" />
          <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-brand-accent/50 rounded-br-2xl" />
          <div
            className="w-full h-full rounded-3xl opacity-70"
            style={{
              background:
                "radial-gradient(circle at 50% 45%, rgba(var(--brand-primary-rgb), 0.14) 0%, transparent 70%)",
            }}
          />
        </div>

        {/* Core Plane (Z 0px): Glass-Framed Studio Portrait */}
        <ImageReveal className="relative aspect-[4/5] rounded-2xl overflow-hidden glass-elevated border border-brand-border group shadow-2xl">
          <img
            src="/images/BSU_6102.jpg"
            alt="Tristan Jorge Cuartero — Systems Architect and IT Educator"
            loading="lazy"
            className={`w-full h-full object-cover object-top transition-all duration-700 group-hover:scale-[1.03] ${
              portraitTone === "mono"
                ? "grayscale contrast-[1.08] group-hover:grayscale-0"
                : "grayscale-0"
            }`}
          />

          {/* Scrim for crisp floating HUD legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#090909]/90 via-[#090909]/20 to-transparent pointer-events-none"
          />

          {/* Dynamic 3D Specular Sheen */}
          {enable3D && (
            <motion.div
              aria-hidden="true"
              style={{ background: glareBg, opacity: hovered ? 1 : 0.35 }}
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            />
          )}
        </ImageReveal>

        {/* Mid-Foreground Plane (Z +28px): Top Studio Grading & Role Badges */}
        <div
          style={enable3D ? { transform: "translateZ(28px)" } : undefined}
          className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-20"
        >
          <button
            type="button"
            onClick={onToggleTone}
            aria-pressed={portraitTone === "color"}
            title="Toggle portrait color grading"
            className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#090909]/75 hover:bg-[#090909]/95 backdrop-blur-md border border-white/20 text-[10px] font-mono uppercase tracking-wider text-white transition cursor-pointer shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                portraitTone === "color" ? "bg-emerald-400" : "bg-zinc-300"
              }`}
            />
            <span>{portraitTone === "mono" ? "Mono" : "Natural"}</span>
          </button>

          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#090909]/75 backdrop-blur-md border border-white/20 text-[10px] font-mono text-white shadow-lg">
            <GraduationCap className="w-3 h-3 text-[#D4D4D4]" />
            <span>{LENS_BADGE[activeLens] || LENS_BADGE.all}</span>
          </div>
        </div>

        {/* Near-Foreground Plane (Z +40px): Floating Identity Dossier Plate */}
        <div
          style={enable3D ? { transform: "translateZ(40px)" } : undefined}
          className="pointer-events-none absolute bottom-4 left-4 right-4 z-20"
        >
          <div className="p-3.5 rounded-2xl bg-[#090909]/82 backdrop-blur-xl border border-white/20 text-white flex items-center justify-between gap-3 shadow-2xl">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <span className="text-xs sm:text-sm font-bold tracking-tight truncate">
                  Tristan Jorge Cuartero
                </span>
              </div>
              <div className="text-[10px] font-mono text-[#B3B3B3] mt-0.5 truncate">
                BSCS • IT Instructor • Systems Builder
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 border border-white/25 text-[10px] font-mono text-white shrink-0">
              <Sparkles className="w-3 h-3 text-[#D4D4D4]" />
              <span>PH</span>
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Interactive 3D Astronomical Star-Chart Gimbal for the Cancer (♋) Constellation.
 * Pairs the vector celestial chart with subtle pointer gimbal depth and selectable Bayer stars.
 */
export function CancerCelestialGimbal3D({
  stars,
  activeStar,
  activeStarId,
  onSelectStar,
  showLines,
  onToggleLines,
}) {
  const reduceMotion = useReducedMotion();
  const isCoarse = useCoarsePointer();
  const gimbalRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 22 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [4.5, -4.5]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-5.5, 5.5]);
  const enable3D = !reduceMotion && !isCoarse;

  const handlePointerMove = (e) => {
    if (!enable3D || !gimbalRef.current) return;
    const rect = gimbalRef.current.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    mouseX.set(px - 0.5);
    mouseY.set(py - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={gimbalRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="perspective-stage"
    >
      <motion.div
        style={
          enable3D
            ? {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        className="relative preserve-3d"
      >
        {/* Subtle Celestial Coordinate Reticle Behind Card (Z -16px) */}
        <div
          aria-hidden="true"
          style={enable3D ? { transform: "translateZ(-16px)" } : undefined}
          className="pointer-events-none absolute -inset-2 rounded-3xl border border-dashed border-brand-border/55 backface-hidden"
        />

        {/* Core Glass Star-Chart Panel (clipped cleanly to rounded-2xl) */}
        <SpotlightCard className="p-5 rounded-2xl glass-card space-y-3.5">
          {/* Header Telemetry */}
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-brand-primary font-semibold">
                <Compass className="w-3 h-3" />
                <span>♋ CELESTIAL SIGNATURE</span>
              </div>
              <div className="text-sm font-bold text-brand-text mt-0.5">
                Cancer Constellation • Praesepe (M44)
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                sounds.playClick();
                onToggleLines();
              }}
              aria-pressed={showLines}
              className="px-2.5 py-1 rounded-full glass-subtle hover:border-brand-primary/50 text-[10px] font-mono uppercase tracking-wider text-brand-secondaryText hover:text-brand-text transition cursor-pointer shrink-0"
            >
              {showLines ? "Lines On" : "Lines Off"}
            </button>
          </div>

          {/* Chart Canvas */}
          <div className="relative rounded-xl bg-brand-bg/60 border border-brand-border p-3">
            <div className="flex items-center justify-between text-[9px] font-mono text-brand-muted uppercase tracking-widest mb-1 px-1">
              <span>RA 08h 38m</span>
              <span>DEC +19° 40&apos;</span>
            </div>
            <CancerConstellation
              variant="interactive"
              showLines={showLines}
              activeStarId={activeStarId}
              onSelectStar={onSelectStar}
              className="max-w-[280px] mx-auto"
            />
          </div>

          {/* Interactive Star Chips */}
          <div className="flex flex-wrap gap-1.5">
            {stars.map((star) => {
              const selected = activeStarId === star.id;
              return (
                <button
                  key={star.id}
                  type="button"
                  onClick={() => {
                    sounds.playPop();
                    onSelectStar(star.id);
                  }}
                  aria-pressed={selected}
                  className={`px-2 py-0.5 rounded-md text-[10px] font-mono transition cursor-pointer ${
                    selected
                      ? "btn-mono-primary font-bold"
                      : "glass-subtle text-brand-muted hover:text-brand-text"
                  }`}
                >
                  {star.bayer}
                </button>
              );
            })}
          </div>

          {/* Active Star Readout */}
          <div className="p-3 rounded-xl glass-subtle space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className="font-bold text-brand-text">
                {activeStar.name} ({activeStar.bayer})
              </span>
              <span className="text-[10px] text-brand-primary tabular-nums">
                mag {activeStar.mag} • {activeStar.distance}
              </span>
            </div>
            <p className="text-[11px] text-brand-secondaryText leading-relaxed">
              {activeStar.note}
            </p>
          </div>
        </SpotlightCard>

        {/* Floating Foreground Active Star Badge (Z +26px outside clip container) */}
        <div
          aria-hidden="true"
          style={enable3D ? { transform: "translateZ(26px)" } : undefined}
          className="pointer-events-none hidden sm:flex items-center gap-1.5 absolute -bottom-3 right-5 px-3 py-1 rounded-full glass-elevated text-[10px] font-mono text-brand-text shadow-xl backface-hidden"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
          <span>{activeStar.bayer} Locked</span>
        </div>
      </motion.div>
    </div>
  );
}
