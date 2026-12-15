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
 * - High-contrast monochrome editorial grading with soft bottom fade
 * - Subtle pointer-responsive 3D perspective & gentle floating motion
 * - Disables cursor tracking on touch devices and respects prefers-reduced-motion
 */
export default function Portrait3DCard({ entranceDelay = 0.12 }) {
  const reduceMotion = useReducedMotion();
  const stageRef = useRef(null);
  const [isCoarse, setIsCoarse] = useState(false);
  const [imgError, setImgError] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 95, damping: 24 });
  const springY = useSpring(mouseY, { stiffness: 95, damping: 24 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-5, 5]);
  const parallaxX = useTransform(springX, [-0.5, 0.5], [-10, 10]);
  const parallaxY = useTransform(springY, [-0.5, 0.5], [-8, 8]);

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
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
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
        className="relative flex items-center justify-center"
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
              onError={() => setImgError(true)}
              className="w-auto h-[78vh] sm:h-[86vh] lg:h-[90vh] min-h-[440px] max-h-[920px] object-contain object-bottom grayscale contrast-[1.12] brightness-[0.94] dark:brightness-[0.9]"
              style={{
                maskImage:
                  "linear-gradient(to bottom, black 72%, rgba(0,0,0,0.65) 88%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 72%, rgba(0,0,0,0.65) 88%, transparent 100%)",
                filter:
                  "grayscale(100%) contrast(1.14) drop-shadow(0 28px 44px rgba(0,0,0,0.48))",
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
