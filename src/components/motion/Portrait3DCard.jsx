import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";

export const HERO_PORTRAITS = [
  {
    id: "dev",
    src: "/images/portrait-cutout.png",
    label: "Software Developer",
    shortCode: "01",
    alt: "Tristan Jorge Cuartero — Software Developer & Systems Architect",
  },
  {
    id: "educator",
    src: "/images/portrait-formal-cutout.png",
    label: "IT Educator — AMACC Lipa",
    shortCode: "02",
    alt: "Tristan Jorge Cuartero — IT Instructor at AMA Computer College Lipa",
  },
];

/**
 * Editorial Monochrome Studio Portrait Stage:
 * - Cycles between transparent background-removed cutouts with smooth crossfade + studio flash strobe
 * - Pointer-responsive 3D perspective, backlit rim halo, and architectural reticle rings
 * - Supports pause-on-hover, manual switching, and prefers-reduced-motion
 */
export default function Portrait3DCard({
  entranceDelay = 0.1,
  entranceReady = true,
  activeIndex = 0,
  flashNonce = 0,
  onHoverChange,
}) {
  const reduceMotion = useReducedMotion();
  const stageRef = useRef(null);
  const [isCoarse, setIsCoarse] = useState(false);
  const [failedSrcs, setFailedSrcs] = useState({});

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
  const currentPortrait =
    HERO_PORTRAITS[activeIndex % HERO_PORTRAITS.length] || HERO_PORTRAITS[0];
  const imgFailed = Boolean(failedSrcs[currentPortrait.src]);

  const handleMouseMove = (e) => {
    if (!enable3D || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px - 0.5);
    mouseY.set(py - 0.5);
  };

  const handleMouseEnter = () => {
    onHoverChange?.(true);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    onHoverChange?.(false);
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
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
        {/* Studio Backlight (pure radial gradient for GPU-composited smoothness) */}
        <div
          className="w-[340px] h-[340px] sm:w-[490px] sm:h-[490px] lg:w-[600px] lg:h-[600px] rounded-full opacity-75 dark:opacity-70"
          style={{
            background:
              "radial-gradient(circle at 50% 42%, rgba(var(--brand-primary-rgb), 0.16) 0%, rgba(var(--brand-accent-rgb), 0.075) 34%, rgba(var(--brand-primary-rgb), 0.02) 56%, transparent 74%)",
          }}
        />

        {/* Outer Architectural Reticle Ring (pulses softly on flash swap) */}
        <motion.div
          key={`ring-pulse-${flashNonce}`}
          initial={
            !reduceMotion && flashNonce > 0 ? { scale: 1.04, opacity: 0.9 } : false
          }
          animate={
            reduceMotion
              ? undefined
              : { rotate: 360, scale: 1, opacity: 0.55 }
          }
          transition={{
            rotate: { duration: 72, repeat: Infinity, ease: "linear" },
            scale: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
            opacity: { duration: 0.75, ease: "easeOut" },
          }}
          className="absolute w-[280px] h-[280px] sm:w-[390px] sm:h-[390px] lg:w-[460px] lg:h-[460px] rounded-full border border-brand-border/40"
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

      {/* Studio Camera Flash Strobe & Anamorphic Optical Streak on Portrait Change */}
      {!reduceMotion && flashNonce > 0 && (
        <div
          key={`studio-flash-${flashNonce}`}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[12] flex items-center justify-center overflow-hidden"
        >
          {/* Soft Radial Studio Softbox Flash */}
          <motion.div
            initial={{ opacity: 0, scale: 0.78 }}
            animate={{ opacity: [0, 0.78, 0.28, 0], scale: [0.78, 1.06, 1.15, 1.24] }}
            transition={{
              duration: 0.78,
              times: [0, 0.14, 0.42, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            className="w-[380px] h-[380px] sm:w-[600px] sm:h-[600px] lg:w-[740px] lg:h-[740px] -translate-y-[8%] rounded-full"
            style={{
              background:
                "radial-gradient(circle at 50% 45%, rgba(255,255,255,0.58) 0%, rgba(255,255,255,0.22) 30%, rgba(255,255,255,0.06) 54%, transparent 74%)",
            }}
          />

          {/* Horizontal Optical Lens-Flare Beam */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.15 }}
            animate={{ opacity: [0, 0.9, 0], scaleX: [0.15, 1.05, 0.45] }}
            transition={{
              duration: 0.62,
              times: [0, 0.18, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute top-[42%] left-1/2 -translate-x-1/2 w-[300px] sm:w-[560px] lg:w-[760px] h-[2px] bg-gradient-to-r from-transparent via-white to-transparent blur-[1px]"
          />
        </div>
      )}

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
        className="relative w-full flex items-end justify-center"
      >
        <motion.div
          animate={reduceMotion ? undefined : { y: [-4, 4, -4] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-full h-[72svh] sm:h-[82vh] lg:h-[88vh] min-h-[420px] max-h-[880px] flex items-end justify-center"
        >
          <AnimatePresence mode="sync" initial={false}>
            {!imgFailed ? (
              <motion.div
                key={currentPortrait.id}
                initial={
                  reduceMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        scale: 1.04,
                        filter: "blur(7px) brightness(1.42)",
                      }
                }
                animate={
                  reduceMotion
                    ? { opacity: 1 }
                    : {
                        opacity: 1,
                        scale: 1,
                        filter: "blur(0px) brightness(1)",
                      }
                }
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        scale: 0.975,
                        filter: "blur(7px) brightness(1.25)",
                      }
                }
                transition={{
                  duration: reduceMotion ? 0.25 : 0.78,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute inset-0 flex items-end justify-center"
              >
                <img
                  src={currentPortrait.src}
                  alt={currentPortrait.alt}
                  decoding="async"
                  onError={() =>
                    setFailedSrcs((prev) => ({
                      ...prev,
                      [currentPortrait.src]: true,
                    }))
                  }
                  className="w-auto h-full max-w-full object-contain object-bottom grayscale contrast-[1.12] brightness-[0.98] dark:brightness-[0.92] drop-shadow-[0_22px_38px_rgba(0,0,0,0.28)] dark:drop-shadow-[0_28px_46px_rgba(0,0,0,0.65)]"
                  style={{
                    maskImage:
                      "linear-gradient(to bottom, black 64%, rgba(0,0,0,0.72) 82%, rgba(0,0,0,0.22) 94%, transparent 100%)",
                    WebkitMaskImage:
                      "linear-gradient(to bottom, black 64%, rgba(0,0,0,0.72) 82%, rgba(0,0,0,0.22) 94%, transparent 100%)",
                  }}
                />
              </motion.div>
            ) : (
              <motion.div
                key={`fallback-${currentPortrait.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-60 h-80 rounded-3xl glass-elevated flex flex-col items-center justify-center text-brand-muted p-6 text-center"
              >
                <div className="w-16 h-16 rounded-2xl glass-subtle flex items-center justify-center text-brand-primary font-mono font-bold text-xl mb-3">
                  TJC
                </div>
                <span className="text-xs font-mono uppercase tracking-wider">
                  Tristan Jorge Cuartero
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  );
}
