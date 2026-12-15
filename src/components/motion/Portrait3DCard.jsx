import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";

/**
 * Editorial Monochrome Studio Portrait:
 * - Centered background-removed cutout (/images/portrait-cutout.png)
 * - Studio rim backlight, architectural calibration rings, and subtle parallax depth
 * - High-contrast monochrome grading with smooth bottom dissolve into foreground scrim
 * - Disables cursor tracking on touch devices and respects prefers-reduced-motion
 */
export default function Portrait3DCard({
  entranceDelay = 0.1,
  entranceReady = true,
}) {
  const reduceMotion = useReducedMotion();
  const stageRef = useRef(null);
  const [isCoarse, setIsCoarse] = useState(false);
  const [imgError, setImgError] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 90, damping: 24 });
  const springY = useSpring(mouseY, { stiffness: 90, damping: 24 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [4.5, -4.5]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-5.5, 5.5]);
  const parallaxX = useTransform(springX, [-0.5, 0.5], [-10, 10]);
  const parallaxY = useTransform(springY, [-0.5, 0.5], [-8, 8]);
  const haloShiftX = useTransform(springX, [-0.5, 0.5], [16, -16]);
  const haloShiftY = useTransform(springY, [-0.5, 0.5], [12, -12]);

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
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-full flex items-end justify-center select-none perspective-[1400px]"
    >
      {/* Backlit Studio Rim Halo & Architectural Aperture Rings */}
      <motion.div
        aria-hidden="true"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.86 }}
        animate={
          entranceReady || reduceMotion
            ? { opacity: 1, scale: 1 }
            : { opacity: 0, scale: 0.86 }
        }
        transition={{
          duration: 1.0,
          delay: entranceDelay + 0.05,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={enable3D ? { x: haloShiftX, y: haloShiftY } : undefined}
        className="pointer-events-none absolute inset-x-0 top-[8%] sm:top-[10%] flex items-center justify-center"
      >
        {/* Studio Backlight */}
        <div
          className="w-[300px] h-[300px] sm:w-[430px] sm:h-[430px] lg:w-[520px] lg:h-[520px] rounded-full blur-[90px] opacity-60 dark:opacity-55"
          style={{
            background:
              "radial-gradient(circle at 50% 42%, rgba(var(--brand-primary-rgb), 0.22) 0%, rgba(var(--brand-accent-rgb), 0.10) 44%, transparent 72%)",
          }}
        />

        {/* Outer Architectural Reticle Ring */}
        <motion.div
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 72, repeat: Infinity, ease: "linear" }}
          className="absolute w-[280px] h-[280px] sm:w-[390px] sm:h-[390px] lg:w-[460px] lg:h-[460px] rounded-full border border-brand-border/40 opacity-55"
        >
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-brand-primary/50" />
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-brand-muted/50" />
        </motion.div>

        {/* Inner Dashed Calibration Ring */}
        <motion.div
          animate={reduceMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 54, repeat: Infinity, ease: "linear" }}
          className="absolute w-[220px] h-[220px] sm:w-[310px] sm:h-[310px] lg:w-[365px] lg:h-[365px] rounded-full border border-dashed border-brand-border/35 opacity-45"
        />
      </motion.div>

      {/* 3D Perspective Portrait Stage */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.94 }}
        animate={
          entranceReady || reduceMotion
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: 28, scale: 0.94 }
        }
        transition={{
          duration: 0.85,
          delay: entranceDelay,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={
          enable3D
            ? {
                rotateX,
                rotateY,
                x: parallaxX,
                y: parallaxY,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        className="relative flex items-end justify-center"
      >
        <motion.div
          animate={reduceMotion ? undefined : { y: [-4, 4, -4] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="relative flex items-end justify-center"
        >
          {!imgError ? (
            <img
              src="/images/portrait-cutout.png"
              alt="Tristan Jorge Cuartero — IT Educator & Software Developer"
              decoding="async"
              onError={() => setImgError(true)}
              className="w-auto h-[72svh] sm:h-[82vh] lg:h-[88vh] min-h-[420px] max-h-[880px] object-contain object-bottom grayscale contrast-[1.12] brightness-[0.98] dark:brightness-[0.92] drop-shadow-[0_22px_38px_rgba(0,0,0,0.28)] dark:drop-shadow-[0_28px_46px_rgba(0,0,0,0.65)]"
              style={{
                maskImage:
                  "linear-gradient(to bottom, black 64%, rgba(0,0,0,0.72) 82%, rgba(0,0,0,0.22) 94%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 64%, rgba(0,0,0,0.72) 82%, rgba(0,0,0,0.22) 94%, transparent 100%)",
              }}
            />
          ) : (
            <div className="w-60 h-80 rounded-3xl glass-elevated flex flex-col items-center justify-center text-brand-muted p-6 text-center">
              <div className="w-16 h-16 rounded-2xl glass-subtle flex items-center justify-center text-brand-primary font-mono font-bold text-xl mb-3">
                TJC
              </div>
              <span className="text-xs font-mono uppercase tracking-wider">
                Tristan Jorge Cuartero
              </span>
            </div>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
