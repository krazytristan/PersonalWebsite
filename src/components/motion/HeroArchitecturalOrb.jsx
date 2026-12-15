import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Futuristic 3D Architectural Centerpiece:
 * Brushed obsidian-metallic core sphere, tilted orbital rings, floating geometric nodes,
 * subtle particle field, and mouse-responsive 3D parallax on desktop.
 */
export default function HeroArchitecturalOrb() {
  const reduceMotion = useReducedMotion();
  const [isCoarse, setIsCoarse] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [14, -14]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const shiftX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const shiftY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    setIsCoarse(coarse);
    if (coarse || reduceMotion) return;

    const handleMove = (e) => {
      mouseX.set(e.clientX / window.innerWidth - 0.5);
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [mouseX, mouseY, reduceMotion]);

  const enableInteractive = !reduceMotion && !isCoarse;

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-[270px] h-[270px] sm:w-[340px] sm:h-[340px] lg:w-[440px] lg:h-[440px] mx-auto flex items-center justify-center select-none pointer-events-none"
      aria-hidden="true"
    >
      {/* Atmospheric Radial Halo */}
      <div
        className="absolute inset-4 rounded-full blur-[70px] opacity-50"
        style={{
          background:
            "radial-gradient(circle at 40% 35%, rgba(139, 92, 246, 0.32), rgba(59, 130, 246, 0.16) 50%, transparent 75%)",
        }}
      />

      {/* 3D Perspective Stage */}
      <motion.div
        style={enableInteractive ? { rotateX, rotateY, transformStyle: "preserve-3d" } : undefined}
        className="relative w-full h-full flex items-center justify-center perspective-[1200px]"
      >
        {/* Outer Technical Blueprint Ring */}
        <motion.svg
          viewBox="0 0 400 400"
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 w-full h-full opacity-50"
        >
          <circle
            cx="200"
            cy="200"
            r="186"
            fill="none"
            stroke="url(#orbRingGrad1)"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          <circle
            cx="200"
            cy="200"
            r="158"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="0.75"
          />
          <defs>
            <linearGradient id="orbRingGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#E4E4E7" stopOpacity="0.5" />
            </linearGradient>
          </defs>
        </motion.svg>

        {/* Tilted Orbital Ring 1 */}
        <motion.div
          animate={reduceMotion ? undefined : { rotateZ: [0, 360] }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          style={{ transform: "rotateX(68deg) rotateY(18deg)" }}
          className="absolute w-[88%] h-[88%] rounded-full border border-brand-primary/35 shadow-[0_0_20px_rgba(139,92,246,0.12)]"
        >
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-brand-primary shadow-[0_0_12px_rgba(139,92,246,0.9)]" />
        </motion.div>

        {/* Tilted Orbital Ring 2 */}
        <motion.div
          animate={reduceMotion ? undefined : { rotateZ: [360, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          style={{ transform: "rotateX(72deg) rotateY(-32deg)" }}
          className="absolute w-[74%] h-[74%] rounded-full border border-blue-400/30"
        >
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.9)]" />
        </motion.div>

        {/* Metallic Obsidian-Silver Core Sphere */}
        <motion.div
          style={enableInteractive ? { x: shiftX, y: shiftY } : undefined}
          className="relative w-[44%] h-[44%] rounded-full border border-white/20 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.9),inset_0_2px_18px_rgba(255,255,255,0.22)] overflow-hidden"
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 32% 28%, rgba(245,244,240,0.42) 0%, rgba(139,92,246,0.28) 26%, rgba(17,17,22,0.94) 64%, #050507 100%)",
            }}
          />
          {/* Subtle Specular Meridian Grid inside Sphere */}
          <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full opacity-35">
            <ellipse cx="50" cy="50" rx="44" ry="18" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="0.6" />
            <ellipse cx="50" cy="50" rx="18" ry="44" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="0.6" />
            <circle cx="50" cy="50" r="49" fill="none" stroke="rgba(139,92,246,0.45)" strokeWidth="0.8" />
          </svg>
        </motion.div>

        {/* Floating Geometric Structure A (Top Right Cube Frame) */}
        <motion.div
          animate={reduceMotion ? undefined : { y: [-6, 6, -6], rotate: [0, 8, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] right-[10%] w-9 h-9 sm:w-11 sm:h-11 rounded-xl border border-white/15 bg-white/[0.03] backdrop-blur-md flex items-center justify-center"
        >
          <div className="w-3.5 h-3.5 rotate-45 border border-brand-primary/70" />
        </motion.div>

        {/* Floating Geometric Structure B (Bottom Left Node) */}
        <motion.div
          animate={reduceMotion ? undefined : { y: [6, -6, 6], rotate: [0, -10, 0] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          className="absolute bottom-[12%] left-[8%] w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-blue-400/30 bg-blue-500/10 backdrop-blur-md flex items-center justify-center"
        >
          <div className="w-2 h-2 rounded-full bg-blue-400" />
        </motion.div>

        {/* Subtle Architectural Particles */}
        {[
          { top: "22%", left: "16%", delay: 0 },
          { top: "74%", right: "18%", delay: 1.2 },
          { top: "48%", left: "6%", delay: 2.1 },
          { top: "30%", right: "24%", delay: 0.8 },
        ].map((dot, idx) => (
          <motion.span
            key={idx}
            style={{ top: dot.top, left: dot.left, right: dot.right }}
            animate={reduceMotion ? undefined : { opacity: [0.2, 0.8, 0.2], scale: [1, 1.35, 1] }}
            transition={{ duration: 4 + idx, repeat: Infinity, ease: "easeInOut", delay: dot.delay }}
            className="absolute w-1.5 h-1.5 rounded-full bg-zinc-300/70"
          />
        ))}
      </motion.div>
    </motion.div>
  );
}
