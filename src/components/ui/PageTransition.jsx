import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

/**
 * Scroll-Interactive Section Choreographer (scroll UP & scroll DOWN):
 * - Strictly preserves position: sticky inside child sections (never leaves active transform on the outer wrapper)
 * - Drives a bidirectional scroll-scrubbed opacity settle, expanding architectural horizon beam,
 *   and a gliding specular prism node across each section boundary
 */
export default function PageTransition({ children, delay = 0 }) {
  const reduceMotion = useReducedMotion();
  const wrapperRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.4,
  });

  const beamScaleX = useTransform(
    smoothProgress,
    [0, 0.16, 0.84, 1],
    [0.08, 1, 1, 0.12]
  );
  const beamOpacity = useTransform(
    smoothProgress,
    [0, 0.14, 0.86, 1],
    [0.12, 0.6, 0.6, 0.15]
  );
  const prismLeft = useTransform(
    smoothProgress,
    [0.04, 0.96],
    ["8%", "92%"]
  );
  const prismOpacity = useTransform(
    smoothProgress,
    [0.02, 0.16, 0.84, 0.98],
    [0, 0.9, 0.9, 0]
  );
  const contentOpacity = useTransform(
    smoothProgress,
    [0, 0.08, 0.92, 1],
    [0.68, 1, 1, 0.82]
  );

  if (reduceMotion) {
    return <div ref={wrapperRef}>{children}</div>;
  }

  return (
    <div ref={wrapperRef} className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-1.5 inset-x-0 h-3 z-20 overflow-x-clip"
      >
        <motion.div
          style={{ scaleX: beamScaleX, opacity: beamOpacity }}
          transition={delay ? { delay } : undefined}
          className="absolute top-1.5 inset-x-0 h-px origin-center bg-gradient-to-r from-transparent via-[var(--brand-primary)] to-transparent will-change-transform"
        />
        <motion.span
          style={{ left: prismLeft, opacity: prismOpacity }}
          className="absolute top-[3px] -translate-x-1/2 w-12 h-[3px] rounded-full bg-gradient-to-r from-transparent via-[var(--brand-primary)] to-transparent blur-[0.5px]"
        />
      </div>
      <motion.div style={{ opacity: contentOpacity }}>{children}</motion.div>
    </div>
  );
}
