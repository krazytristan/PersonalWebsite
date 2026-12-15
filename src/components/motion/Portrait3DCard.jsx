import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Code2, GraduationCap, Layers, Terminal } from "lucide-react";

const FLOATING_PARTICLES = [
  { top: "10%", left: "14%", size: 4, delay: 0, duration: 5.5 },
  { top: "22%", right: "12%", size: 5, delay: 1.0, duration: 6.4 },
  { bottom: "26%", left: "10%", size: 5, delay: 0.5, duration: 6.8 },
  { bottom: "16%", right: "14%", size: 4, delay: 1.6, duration: 5.8 },
];

/**
 * Centered Floating 3D Portrait Cutout Centerpiece:
 * - Uses background-removed transparent PNG (/images/portrait-cutout.png) with no rectangular card
 * - Preserves full upper body, face, hair, and proportions without cropping
 * - Continuous gentle vertical floating + pointer-responsive 3D perspective tilt & silver rim glow
 * - Independent rotating monochrome metallic rings, translucent depth planes, and floating glass info panels
 * - Disables cursor-tracking tilt on touch devices and respects prefers-reduced-motion
 */
export default function Portrait3DCard({ entranceDelay = 0.2 }) {
  const reduceMotion = useReducedMotion();
  const stageRef = useRef(null);
  const [isCoarse, setIsCoarse] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [lightPos, setLightPos] = useState({ x: 50, y: 35 });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  // Restrained 3D perspective tilt so the face stays natural and undistorted
  const rotateX = useTransform(springY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-8, 8]);

  // Differential parallax across background rings, portrait, and floating glass panels
  const bgShiftX = useTransform(springX, [-0.5, 0.5], [16, -16]);
  const bgShiftY = useTransform(springY, [-0.5, 0.5], [14, -14]);
  const panelLeftX = useTransform(springX, [-0.5, 0.5], [-18, 18]);
  const panelLeftY = useTransform(springY, [-0.5, 0.5], [-12, 12]);
  const panelRightX = useTransform(springX, [-0.5, 0.5], [-22, 22]);
  const panelRightY = useTransform(springY, [-0.5, 0.5], [-15, 15]);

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
    setLightPos({ x: Math.round(px * 100), y: Math.round(py * 100) });
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
    setLightPos({ x: 50, y: 35 });
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => enable3D && setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[680px] mx-auto flex flex-col items-center justify-center select-none perspective-[1300px]"
    >
      {/* 1. Monochrome Radial Ambient Glow & Depth Plane Behind Portrait */}
      <motion.div
        style={enable3D ? { x: bgShiftX, y: bgShiftY } : undefined}
        initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
        animate={
          reduceMotion
            ? { opacity: 0.55 }
            : {
                opacity: isHovered ? 0.85 : [0.48, 0.72, 0.48],
                scale: isHovered ? 1.06 : [1, 1.04, 1],
              }
        }
        transition={{
          opacity: { duration: 6, repeat: Infinity, ease: "easeInOut" },
          scale: { duration: 6, repeat: Infinity, ease: "easeInOut" },
        }}
        className="pointer-events-none absolute inset-x-10 top-6 bottom-6 rounded-full blur-[75px] -z-20"
        aria-hidden="true"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background: `radial-gradient(circle at ${lightPos.x}% ${lightPos.y}%, rgba(var(--brand-primary-rgb), 0.24), rgba(var(--brand-accent-rgb), 0.12) 52%, transparent 76%)`,
          }}
        />
      </motion.div>

      {/* 2. Rotating Monochrome Metallic Rings & Geometric Halo */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: entranceDelay * 0.6 }}
        style={enable3D ? { x: bgShiftX, y: bgShiftY } : undefined}
        className="pointer-events-none absolute inset-0 flex items-center justify-center -z-10"
        aria-hidden="true"
      >
        <motion.svg
          viewBox="0 0 500 500"
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="w-[300px] h-[300px] sm:w-[410px] sm:h-[410px] lg:w-[470px] lg:h-[470px] opacity-40"
        >
          <circle
            cx="250"
            cy="250"
            r="232"
            fill="none"
            stroke="var(--brand-primary)"
            strokeOpacity="0.28"
            strokeWidth="1"
            strokeDasharray="6 10"
          />
          <circle
            cx="250"
            cy="250"
            r="196"
            fill="none"
            stroke="var(--brand-accent)"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          <circle
            cx="250"
            cy="250"
            r="160"
            fill="none"
            stroke="var(--brand-primary)"
            strokeOpacity="0.18"
            strokeWidth="0.75"
            strokeDasharray="2 12"
          />
        </motion.svg>
      </motion.div>

      {/* 3. Subtle Floating Monochrome Particles */}
      {!reduceMotion &&
        FLOATING_PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            aria-hidden="true"
            animate={{ y: [-6, 6, -6], opacity: [0.25, 0.7, 0.25] }}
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
            className="hidden sm:block pointer-events-none absolute rounded-full bg-brand-primary/60 shadow-[0_0_10px_rgba(var(--brand-primary-rgb),0.45)] -z-10"
          />
        ))}

      {/* 4. Centered Floating 3D Cutout Portrait + Surrounding Glass Info Panels */}
      <div className="relative w-full flex items-center justify-center py-2">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 0.8,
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
          {/* Continuous Gentle Vertical Floating */}
          <motion.div
            animate={reduceMotion ? undefined : { y: [-6, 6, -6] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative flex items-center justify-center"
          >
            {!imgError ? (
              <img
                src="/images/portrait-cutout.png"
                alt="Tristan Jorge Cuartero — Systems Architect, Full-Stack Engineer & IT Educator"
                onError={() => setImgError(true)}
                className="relative z-10 w-auto h-[320px] sm:h-[400px] lg:h-[455px] object-contain object-top transition-transform duration-500"
                style={{
                  filter: isHovered
                    ? "drop-shadow(0 22px 34px rgba(0,0,0,0.45)) drop-shadow(0 0 18px rgba(var(--brand-primary-rgb),0.26))"
                    : "drop-shadow(0 18px 28px rgba(0,0,0,0.38)) drop-shadow(0 0 10px rgba(var(--brand-primary-rgb),0.14))",
                }}
              />
            ) : (
              <div className="w-60 h-72 rounded-3xl glass-elevated flex flex-col items-center justify-center text-brand-muted p-6 text-center">
                <div className="w-16 h-16 rounded-2xl glass-subtle flex items-center justify-center text-brand-primary font-mono font-bold text-xl mb-3">
                  TJC
                </div>
                <span className="text-xs font-mono uppercase tracking-wider">
                  Tristan Jorge Cuartero
                </span>
              </div>
            )}

            {/* Soft Ground Shadow Beneath Floating Cutout */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 w-44 sm:w-56 h-5 rounded-full bg-black/35 dark:bg-white/10 blur-xl -z-10"
            />
          </motion.div>

          {/* 5. Floating Glass Info Panel — Left (Software & Stack) */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -20 }}
            animate={
              reduceMotion
                ? { opacity: 1 }
                : { opacity: 1, y: [-3, 3, -3] }
            }
            transition={{
              opacity: { duration: 0.5, delay: entranceDelay + 0.3 },
              y: { duration: 5.0, repeat: Infinity, ease: "easeInOut", delay: 0.2 },
            }}
            style={
              enable3D
                ? { x: panelLeftX, y: panelLeftY, transform: "translateZ(42px)" }
                : undefined
            }
            className="hidden md:flex absolute -left-24 lg:-left-32 top-[22%] items-center gap-2.5 px-3.5 py-2.5 rounded-2xl glass-elevated z-20"
          >
            <div className="w-8 h-8 rounded-xl bg-brand-primary/12 border border-brand-border flex items-center justify-center text-brand-primary shrink-0">
              <Code2 className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-[9px] font-mono uppercase tracking-wider text-brand-muted">
                Software Developer
              </div>
              <div className="text-[11px] font-mono font-semibold text-brand-text whitespace-nowrap">
                React • TS • Tailwind • MySQL
              </div>
            </div>
          </motion.div>

          {/* 6. Floating Glass Info Panel — Right (Academic & Systems) */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 20 }}
            animate={
              reduceMotion
                ? { opacity: 1 }
                : { opacity: 1, y: [3, -3, 3] }
            }
            transition={{
              opacity: { duration: 0.5, delay: entranceDelay + 0.42 },
              y: { duration: 5.6, repeat: Infinity, ease: "easeInOut", delay: 0.6 },
            }}
            style={
              enable3D
                ? { x: panelRightX, y: panelRightY, transform: "translateZ(50px)" }
                : undefined
            }
            className="hidden md:flex absolute -right-24 lg:-right-32 bottom-[22%] items-center gap-2.5 px-3.5 py-2.5 rounded-2xl glass-elevated z-20"
          >
            <div className="w-8 h-8 rounded-xl bg-brand-primary/12 border border-brand-border flex items-center justify-center text-brand-primary shrink-0">
              <GraduationCap className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-[9px] font-mono uppercase tracking-wider text-brand-muted">
                IT Educator • Systems
              </div>
              <div className="text-[11px] font-mono font-semibold text-brand-text whitespace-nowrap flex items-center gap-1.5">
                <span>AMACC Lipa • BSCS</span>
                <Terminal className="w-3 h-3 text-brand-muted" />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Mobile & Small-Tablet Compact Info Pills (Zero Overlap) */}
      <div className="mt-3 flex md:hidden flex-wrap items-center justify-center gap-2">
        <span className="px-3 py-1.5 rounded-xl glass-subtle text-[10px] font-mono text-brand-text flex items-center gap-1.5">
          <Code2 className="w-3 h-3 text-brand-primary" />
          <span>React • TS • Tailwind • MySQL</span>
        </span>
        <span className="px-3 py-1.5 rounded-xl glass-subtle text-[10px] font-mono text-brand-text flex items-center gap-1.5">
          <Layers className="w-3 h-3 text-brand-primary" />
          <span>IT Educator • Systems</span>
        </span>
      </div>
    </div>
  );
}
