import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Code2, GraduationCap, Sparkles, Terminal } from "lucide-react";

const FLOATING_PARTICLES = [
  { top: "8%", left: "10%", size: 5, delay: 0, duration: 5.5 },
  { top: "18%", right: "6%", size: 4, delay: 1.1, duration: 6.2 },
  { bottom: "24%", left: "4%", size: 6, delay: 0.6, duration: 7.0 },
  { bottom: "12%", right: "12%", size: 4, delay: 1.8, duration: 5.8 },
];

/**
 * Interactive 3D Floating Portrait Centerpiece:
 * - Preserves actual portrait (/images/portratit.png) without distorting facial features
 * - Continuous gentle suspension float + scroll-friendly GPU transforms
 * - Multi-layer Z-depth: ambient glow, orbital rings, portrait frame, pointer-responsive lighting,
 *   and 3 independent floating glass panels (Profile, Technology, Professional Highlight)
 * - Disables cursor-tracking tilt on touch devices and respects prefers-reduced-motion
 */
export default function Portrait3DCard({ entranceDelay = 0.25 }) {
  const reduceMotion = useReducedMotion();
  const cardRef = useRef(null);
  const [isCoarse, setIsCoarse] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [lightPos, setLightPos] = useState({ x: 50, y: 35 });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 135, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 135, damping: 20 });

  // Controlled perspective tilt so portrait stays crisp and undistorted
  const rotateX = useTransform(springY, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-9, 9]);

  // Differential parallax across Z-layers
  const bgShiftX = useTransform(springX, [-0.5, 0.5], [14, -14]);
  const bgShiftY = useTransform(springY, [-0.5, 0.5], [14, -14]);
  const techShiftX = useTransform(springX, [-0.5, 0.5], [-16, 16]);
  const techShiftY = useTransform(springY, [-0.5, 0.5], [-12, 12]);
  const highlightShiftX = useTransform(springX, [-0.5, 0.5], [-20, 20]);
  const highlightShiftY = useTransform(springY, [-0.5, 0.5], [-16, 16]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setIsCoarse(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  const enable3D = !reduceMotion && !isCoarse;

  const handleMouseMove = (e) => {
    if (!enable3D || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px - 0.5);
    mouseY.set(py - 0.5);
    setLightPos({ x: Math.round(px * 100), y: Math.round(py * 100) });
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
    setLightPos({ x: 50, y: 35 });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => enable3D && setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.75, delay: entranceDelay, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-[280px] sm:w-[340px] lg:w-[395px] mx-auto select-none perspective-[1200px]"
    >
      {/* 1. Ambient Violet & Blue Radial Glow Behind Portrait */}
      <motion.div
        style={enable3D ? { x: bgShiftX, y: bgShiftY } : undefined}
        animate={
          reduceMotion
            ? undefined
            : { scale: isHovered ? 1.08 : [1, 1.05, 1], opacity: isHovered ? 0.8 : [0.45, 0.68, 0.45] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -inset-8 rounded-full blur-[75px] -z-10"
        aria-hidden="true"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              "radial-gradient(circle at 42% 35%, rgba(var(--brand-primary-rgb), 0.38), rgba(var(--brand-accent-rgb), 0.22) 55%, transparent 78%)",
          }}
        />
      </motion.div>

      {/* 2. Dual Rotating Geometric Orbital Rings */}
      <motion.svg
        viewBox="0 0 420 420"
        aria-hidden="true"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 52, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -inset-8 w-[calc(100%+4rem)] h-[calc(100%+4rem)] opacity-35 -z-10"
      >
        <circle
          cx="210"
          cy="210"
          r="198"
          fill="none"
          stroke="url(#heroPortraitRing1)"
          strokeWidth="1"
          strokeDasharray="4 10"
        />
        <circle
          cx="210"
          cy="210"
          r="174"
          fill="none"
          stroke="url(#heroPortraitRing2)"
          strokeWidth="0.75"
          strokeDasharray="2 14"
        />
        <defs>
          <linearGradient id="heroPortraitRing1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--brand-primary)" />
            <stop offset="100%" stopColor="var(--brand-accent)" />
          </linearGradient>
          <linearGradient id="heroPortraitRing2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--brand-cyan)" />
            <stop offset="100%" stopColor="var(--brand-primary)" />
          </linearGradient>
        </defs>
      </motion.svg>

      {/* 3. Subtle Floating Decorative Particles */}
      {!reduceMotion &&
        FLOATING_PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            aria-hidden="true"
            animate={{ y: [-6, 6, -6], opacity: [0.35, 0.85, 0.35] }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              top: p.top,
              left: p.left,
              right: p.right,
              bottom: p.bottom,
              width: p.size,
              height: p.size,
            }}
            className="pointer-events-none absolute rounded-full bg-brand-primary/70 shadow-[0_0_10px_rgba(var(--brand-primary-rgb),0.7)] -z-10"
          />
        ))}

      {/* 4. Suspended 3D Interactive Stage */}
      <motion.div
        style={
          enable3D
            ? { rotateX, rotateY, transformStyle: "preserve-3d" }
            : undefined
        }
        animate={reduceMotion ? undefined : { y: [-5, 5, -5] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="relative group"
      >
        {/* Illuminated Glass Portrait Frame */}
        <div
          className={`p-[1.5px] rounded-3xl bg-gradient-to-br from-[var(--brand-primary)]/70 via-brand-border to-[var(--brand-accent)]/60 transition-shadow duration-500 ${
            isHovered
              ? "shadow-[0_32px_80px_-18px_rgba(var(--brand-primary-rgb),0.42)]"
              : "shadow-[0_24px_65px_-20px_rgba(0,0,0,0.55)]"
          }`}
        >
          <div className="relative rounded-[22px] overflow-hidden glass-elevated aspect-[4/5]">
            {!imgError ? (
              <img
                src="/images/portratit.png"
                alt="Tristan Jorge Cuartero — Systems Architect, Full-Stack Engineer & IT Educator"
                className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-brand-surface text-brand-muted p-6 text-center">
                <div className="w-16 h-16 rounded-2xl glass-subtle flex items-center justify-center text-brand-primary font-mono font-bold text-xl mb-3">
                  TJC
                </div>
                <span className="text-xs font-mono uppercase tracking-wider">
                  Tristan Jorge Cuartero
                </span>
              </div>
            )}

            {/* Pointer-Responsive Specular Lighting Overlay */}
            {enable3D && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: isHovered ? 0.55 : 0.2,
                  background: `radial-gradient(circle at ${lightPos.x}% ${lightPos.y}%, rgba(var(--brand-accent-rgb), 0.26), transparent 58%)`,
                }}
              />
            )}

            {/* Subtle Bottom Vignette for Profile Card Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#090B14]/85 via-[#090B14]/15 to-transparent pointer-events-none" />

            {/* Top Glass Status Pill */}
            <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
              <span className="px-2.5 py-1 rounded-full bg-[#090B14]/65 backdrop-blur-md border border-white/15 text-[10px] font-mono text-[#F5F6FC] tracking-wider uppercase flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-[#8B7CFF]" />
                <span>TJC // 3D PROFILE</span>
              </span>
              <span
                className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.95)]"
                title="Active"
              />
            </div>

            {/* Floating Profile Card (Inner Foreground Layer) */}
            <div className="absolute bottom-3.5 left-3.5 right-3.5 p-3.5 rounded-2xl bg-[#090B14]/70 backdrop-blur-xl border border-white/15 text-[#F5F6FC] shadow-lg">
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs sm:text-sm font-bold tracking-tight">
                  Tristan Jorge Cuartero
                </div>
                <span className="text-[9px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-full bg-[#7567F8]/25 border border-[#8B7CFF]/40 text-[#F5F6FC]">
                  TJC
                </span>
              </div>
              <div className="text-[10px] font-mono text-[#A5ADC2] mt-1">
                BSCS • IT Educator • Systems Architect
              </div>
            </div>
          </div>
        </div>

        {/* 5. Floating Technology Card (Top-Right, Z-Depth Layer 1) */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: 16, y: -10 }}
          animate={
            reduceMotion
              ? { opacity: 1 }
              : { opacity: 1, y: [-3, 3, -3] }
          }
          transition={{
            opacity: { duration: 0.5, delay: entranceDelay + 0.25 },
            y: { duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.3 },
          }}
          style={
            enable3D
              ? { x: techShiftX, y: techShiftY, transform: "translateZ(42px)" }
              : undefined
          }
          whileHover={enable3D ? { scale: 1.04 } : undefined}
          className="hidden sm:flex absolute -top-5 -right-6 items-center gap-2.5 px-3.5 py-2.5 rounded-2xl glass-elevated cursor-default"
        >
          <div className="w-7 h-7 rounded-xl bg-brand-primary/15 border border-brand-primary/30 flex items-center justify-center text-brand-primary shrink-0">
            <Code2 className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="text-[9px] font-mono uppercase tracking-wider text-brand-muted">
              Core Stack
            </div>
            <div className="text-[11px] font-mono font-semibold text-brand-text whitespace-nowrap">
              React • TS • Tailwind • MySQL
            </div>
          </div>
        </motion.div>

        {/* 6. Floating Professional Highlight Card (Bottom-Left, Z-Depth Layer 2) */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -16, y: 10 }}
          animate={
            reduceMotion
              ? { opacity: 1 }
              : { opacity: 1, y: [3, -3, 3] }
          }
          transition={{
            opacity: { duration: 0.5, delay: entranceDelay + 0.38 },
            y: { duration: 5.4, repeat: Infinity, ease: "easeInOut", delay: 0.7 },
          }}
          style={
            enable3D
              ? { x: highlightShiftX, y: highlightShiftY, transform: "translateZ(52px)" }
              : undefined
          }
          whileHover={enable3D ? { scale: 1.04 } : undefined}
          className="hidden sm:flex absolute -bottom-5 -left-6 items-center gap-2.5 px-3.5 py-2.5 rounded-2xl glass-elevated cursor-default"
        >
          <div className="w-7 h-7 rounded-xl bg-brand-accent/15 border border-brand-accent/30 flex items-center justify-center text-brand-accent shrink-0">
            <GraduationCap className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="text-[9px] font-mono uppercase tracking-wider text-brand-muted">
              Focus Areas
            </div>
            <div className="text-[11px] font-mono font-semibold text-brand-text whitespace-nowrap flex items-center gap-1.5">
              <span>Software Dev • EdTech</span>
              <Terminal className="w-3 h-3 text-brand-primary" />
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Mobile-only compact floating info strip (below portrait, zero overlap) */}
      <div className="mt-4 flex sm:hidden flex-wrap items-center justify-center gap-2">
        <span className="px-3 py-1.5 rounded-xl glass-subtle text-[10px] font-mono text-brand-text flex items-center gap-1.5">
          <Code2 className="w-3 h-3 text-brand-primary" />
          <span>React • TS • Tailwind</span>
        </span>
        <span className="px-3 py-1.5 rounded-xl glass-subtle text-[10px] font-mono text-brand-text flex items-center gap-1.5">
          <GraduationCap className="w-3 h-3 text-brand-accent" />
          <span>Software Dev • IT Education</span>
        </span>
      </div>
    </motion.div>
  );
}
