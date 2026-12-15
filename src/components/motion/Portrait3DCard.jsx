import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";

/**
 * Centered Floating 3D Cutout Portrait:
 * - Uses genuine transparent PNG (/images/portrait-cutout.png) with no rectangular frame
 * - Restrained editorial presentation: faint geometric rings, soft radial silver light,
 *   ground shadow, gentle vertical float, and smooth pointer-responsive 3D perspective
 * - Disables cursor tracking on touch devices and respects prefers-reduced-motion
 */
export default function Portrait3DCard({ entranceDelay = 0.18 }) {
  const reduceMotion = useReducedMotion();
  const stageRef = useRef(null);
  const [isCoarse, setIsCoarse] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 110, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 110, damping: 22 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-7, 7]);
  const bgShiftX = useTransform(springX, [-0.5, 0.5], [14, -14]);
  const bgShiftY = useTransform(springY, [-0.5, 0.5], [12, -12]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setIsCoarse(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  const enable3D = !reduceMotion && !isCoarse;

  const handleMouseMove = (e) => {
    if (!enable3D || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px - 0.5);
    mouseY.set(py - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => enable3D && setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[520px] mx-auto flex items-center justify-center select-none perspective-[1300px]"
    >
      {/* Subtle Monochrome Radial Lighting */}
      <motion.div
        style={enable3D ? { x: bgShiftX, y: bgShiftY } : undefined}
        initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
        animate={{ opacity: isHovered ? 0.8 : 0.55, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="pointer-events-none absolute inset-6 rounded-full blur-[70px] -z-20"
        aria-hidden="true"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              "radial-gradient(circle at 50% 42%, rgba(var(--brand-primary-rgb), 0.2), rgba(var(--brand-accent-rgb), 0.1) 52%, transparent 76%)",
          }}
        />
      </motion.div>

      {/* Faint Geometric Rings */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: entranceDelay * 0.5 }}
        style={enable3D ? { x: bgShiftX, y: bgShiftY } : undefined}
        className="pointer-events-none absolute inset-0 flex items-center justify-center -z-10"
        aria-hidden="true"
      >
        <motion.svg
          viewBox="0 0 460 460"
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 75, repeat: Infinity, ease: "linear" }}
          className="w-[280px] h-[280px] sm:w-[370px] sm:h-[370px] lg:w-[430px] lg:h-[430px] opacity-30"
        >
          <circle
            cx="230"
            cy="230"
            r="214"
            fill="none"
            stroke="var(--brand-primary)"
            strokeOpacity="0.22"
            strokeWidth="0.9"
            strokeDasharray="4 10"
          />
          <circle
            cx="230"
            cy="230"
            r="176"
            fill="none"
            stroke="var(--brand-accent)"
            strokeOpacity="0.28"
            strokeWidth="0.9"
          />
        </motion.svg>
      </motion.div>

      {/* Centered Floating Cutout Portrait */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 0.75,
          delay: entranceDelay,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={
          enable3D
            ? { rotateX, rotateY, transformStyle: "preserve-3d" }
            : undefined
        }
        className="relative flex items-center justify-center"
      >
        <motion.div
          animate={reduceMotion ? undefined : { y: [-5, 5, -5] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="relative flex items-center justify-center"
        >
          {!imgError ? (
            <img
              src="/images/portrait-cutout.png"
              alt="Tristan Jorge Cuartero — IT Educator, Software Developer & Technology Professional"
              onError={() => setImgError(true)}
              className="relative z-10 w-auto h-[290px] sm:h-[360px] lg:h-[420px] object-contain object-top transition-all duration-500"
              style={{
                filter: isHovered
                  ? "drop-shadow(0 22px 32px rgba(0,0,0,0.42)) drop-shadow(0 0 16px rgba(var(--brand-primary-rgb),0.22))"
                  : "drop-shadow(0 18px 26px rgba(0,0,0,0.34)) drop-shadow(0 0 8px rgba(var(--brand-primary-rgb),0.12))",
              }}
            />
          ) : (
            <div className="w-56 h-72 rounded-3xl glass-elevated flex flex-col items-center justify-center text-brand-muted p-6 text-center">
              <div className="w-16 h-16 rounded-2xl glass-subtle flex items-center justify-center text-brand-primary font-mono font-bold text-xl mb-3">
                TJC
              </div>
              <span className="text-xs font-mono uppercase tracking-wider">
                Tristan Jorge Cuartero
              </span>
            </div>
          )}

          {/* Soft Ground Shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 w-40 sm:w-52 h-4 rounded-full bg-black/30 dark:bg-white/10 blur-xl -z-10"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
