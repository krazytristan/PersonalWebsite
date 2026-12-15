import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Cpu, Code2, Layers, Sparkles } from "lucide-react";

/**
 * Interactive 3D Layered Portrait Centerpiece:
 * - Preserves actual portrait (/images/portratit.png) without distorting the face
 * - Multi-layer Z-depth (orbital glow, portrait frame, floating tech badges & glass telemetry)
 * - Smooth spring tilt on desktop pointer move, returning cleanly on mouse leave
 * - Disables intensive 3D tilt on touch/coarse-pointer devices and reduced-motion
 */
export default function Portrait3DCard() {
  const reduceMotion = useReducedMotion();
  const cardRef = useRef(null);
  const [isCoarse, setIsCoarse] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 140, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 140, damping: 22 });

  // Subtle capped rotation so the portrait remains clear and undistorted
  const rotateX = useTransform(springY, [-0.5, 0.5], [9, -9]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-10, 10]);

  // Parallax shifts for foreground & background layers
  const badgeShiftX = useTransform(springX, [-0.5, 0.5], [-14, 14]);
  const badgeShiftY = useTransform(springY, [-0.5, 0.5], [-12, 12]);
  const bgShiftX = useTransform(springX, [-0.5, 0.5], [10, -10]);
  const bgShiftY = useTransform(springY, [-0.5, 0.5], [10, -10]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setIsCoarse(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  const enable3D = !reduceMotion && !isCoarse;

  const handleMouseMove = (e) => {
    if (!enable3D || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-[290px] sm:w-[340px] lg:w-[390px] mx-auto select-none perspective-[1200px]"
    >
      {/* Background Animated Ambient Glow */}
      <motion.div
        style={enable3D ? { x: bgShiftX, y: bgShiftY } : undefined}
        animate={reduceMotion ? undefined : { scale: [1, 1.06, 1], opacity: [0.45, 0.7, 0.45] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -inset-6 rounded-full blur-[70px] -z-10"
        aria-hidden="true"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              "radial-gradient(circle at 40% 35%, rgba(var(--brand-primary-rgb), 0.35), rgba(var(--brand-accent-rgb), 0.18) 55%, transparent 78%)",
          }}
        />
      </motion.div>

      {/* Outer Rotating Geometric Orbital Ring */}
      <motion.svg
        viewBox="0 0 400 400"
        aria-hidden="true"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 46, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -inset-7 w-[calc(100%+3.5rem)] h-[calc(100%+3.5rem)] opacity-35 -z-10"
      >
        <circle
          cx="200"
          cy="200"
          r="188"
          fill="none"
          stroke="url(#portraitRingGrad)"
          strokeWidth="1"
          strokeDasharray="5 9"
        />
        <defs>
          <linearGradient id="portraitRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--brand-primary)" />
            <stop offset="100%" stopColor="var(--brand-accent)" />
          </linearGradient>
        </defs>
      </motion.svg>

      {/* 3D Interactive Stage */}
      <motion.div
        style={
          enable3D
            ? { rotateX, rotateY, transformStyle: "preserve-3d" }
            : undefined
        }
        animate={reduceMotion ? undefined : { y: [-4, 4, -4] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative group"
      >
        {/* Animated Gradient Outline Frame */}
        <div className="p-[1.5px] rounded-3xl bg-gradient-to-br from-violet-500/60 via-brand-border to-blue-500/50 shadow-[0_25px_70px_-20px_rgba(0,0,0,0.65)]">
          <div className="relative rounded-[22px] overflow-hidden bg-brand-card border border-brand-border aspect-[4/5]">
            <img
              src="/images/portratit.png"
              alt="Tristan Jorge Cuartero — Systems Architect & IT Educator"
              className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
            />

            {/* Subtle Bottom Vignette for Foreground Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />

            {/* Subtle Top Glass Header Pill */}
            <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
              <span className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[10px] font-mono text-white tracking-wider uppercase flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-violet-400" />
                <span>TJC // 3D PROFILE</span>
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
            </div>

            {/* Bottom Glass Identity Caption */}
            <div className="absolute bottom-3.5 left-3.5 right-3.5 p-3 rounded-xl bg-black/55 backdrop-blur-md border border-white/15 text-white">
              <div className="text-xs font-bold tracking-tight">
                Tristan Jorge Cuartero
              </div>
              <div className="text-[10px] font-mono text-zinc-300 mt-0.5">
                Systems Architect • Full-Stack • IT Educator
              </div>
            </div>
          </div>
        </div>

        {/* Floating Tech Badge Top-Right (Foreground Z-Layer Parallax) */}
        <motion.div
          style={
            enable3D
              ? { x: badgeShiftX, y: badgeShiftY, transform: "translateZ(36px)" }
              : undefined
          }
          className="hidden sm:flex absolute -top-4 -right-5 items-center gap-2 px-3 py-2 rounded-xl bg-brand-surface/90 backdrop-blur-xl border border-brand-border shadow-xl"
        >
          <Code2 className="w-3.5 h-3.5 text-brand-primary" />
          <span className="text-[11px] font-mono font-semibold text-brand-text">
            React • PHP • Node
          </span>
        </motion.div>

        {/* Floating Tech Badge Bottom-Left (Foreground Z-Layer Parallax) */}
        <motion.div
          style={
            enable3D
              ? { x: badgeShiftX, y: badgeShiftY, transform: "translateZ(42px)" }
              : undefined
          }
          className="hidden sm:flex absolute -bottom-4 -left-5 items-center gap-2 px-3 py-2 rounded-xl bg-brand-surface/90 backdrop-blur-xl border border-brand-border shadow-xl"
        >
          <Layers className="w-3.5 h-3.5 text-brand-accent" />
          <span className="text-[11px] font-mono font-semibold text-brand-text">
            Systems &amp; IoT
          </span>
          <Cpu className="w-3.5 h-3.5 text-emerald-500" />
        </motion.div>
      </motion.div>
    </div>
  );
}
