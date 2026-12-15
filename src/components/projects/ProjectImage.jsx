import { useRef, useState, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Layers } from "lucide-react";

/**
 * Interactive 3D Project Image Container:
 * - Physical placement reveal: scaled down + subtle rotation -> unmasked final orientation
 * - Mouse-tracking 3D perspective tilt & cursor-following gradient reflection
 * - Differential parallax decorative corner badge
 * - Designed browser-mockup fallback if image fails to load
 */
export default function ProjectImage({
  src,
  alt,
  slug,
  numberLabel,
  aspectClass = "aspect-[16/10]",
  delay = 0,
}) {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef(null);
  const [isCoarse, setIsCoarse] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50, active: false });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 160, damping: 22 });
  const sy = useSpring(my, { stiffness: 160, damping: 22 });

  const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-8, 8]);
  const badgeX = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const badgeY = useTransform(sy, [-0.5, 0.5], [-8, 8]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setIsCoarse(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  const enable3D = !reduceMotion && !isCoarse;

  const handleMouseMove = (e) => {
    if (!enable3D || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mx.set(px - 0.5);
    my.set(py - 0.5);
    setGlowPos({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
    setGlowPos((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="perspective-[1100px] w-full"
    >
      <motion.div
        initial={
          reduceMotion
            ? false
            : {
                opacity: 0,
                scale: 0.93,
                rotateZ: -1.5,
                clipPath: "inset(12% 0% 0% 0%)",
              }
        }
        whileInView={{
          opacity: 1,
          scale: 1,
          rotateZ: 0,
          clipPath: "inset(0% 0% 0% 0%)",
        }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
        style={
          enable3D
            ? { rotateX, rotateY, transformStyle: "preserve-3d" }
            : undefined
        }
        className="relative rounded-2xl overflow-hidden bg-brand-surface border border-brand-border shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)] group/img transition-shadow duration-300 hover:border-brand-primary/50"
      >
        {/* Browser Mockup Frame Header */}
        <div className="px-4 py-2.5 bg-brand-card border-b border-brand-border flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="text-[10px] font-mono text-brand-muted truncate">
            app://{slug || "system"}
          </span>
          <span className="text-[10px] font-mono font-bold text-brand-primary">
            {numberLabel}
          </span>
        </div>

        {/* Image / Designed Fallback Container */}
        <div className={`relative ${aspectClass} overflow-hidden bg-[#101016]`}>
          {!imgError && src ? (
            <img
              src={src}
              alt={alt}
              loading="lazy"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-center group-hover/img:scale-[1.04] transition-transform duration-700"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[var(--brand-primary)]/60 via-zinc-900 to-[var(--brand-accent)]/50 p-6 text-center">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-primary">
                <Layers className="w-6 h-6" />
              </div>
              <div className="text-xs font-mono text-zinc-300">{alt}</div>
            </div>
          )}

          {/* Cursor-Following Gradient Reflection */}
          {enable3D && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: glowPos.active ? 1 : 0,
                background: `radial-gradient(320px circle at ${glowPos.x}% ${glowPos.y}%, rgba(139, 92, 246, 0.22), transparent 65%)`,
              }}
            />
          )}

          {/* Subtle Bottom Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent pointer-events-none" />

          {/* Floating Parallax Number Badge */}
          <motion.div
            style={enable3D ? { x: badgeX, y: badgeY } : undefined}
            className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[10px] font-mono text-brand-primary tracking-wider uppercase pointer-events-none"
          >
            {numberLabel} — CASE STUDY
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
