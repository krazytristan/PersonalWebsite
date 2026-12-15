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
 * - Preserves position: sticky inside child sections (never leaves active transform on the outer wrapper)
 * - Drives a bidirectional scroll-scrubbed opacity settle & architectural top horizon beam in both scroll directions
 */
export default function PageTransition({ children }) {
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
    [0.12, 0.55, 0.55, 0.15]
  );
  const contentOpacity = useTransform(
    smoothProgress,
    [0, 0.08, 0.92, 1],
    [0.72, 1, 1, 0.84]
  );

  if (reduceMotion) {
    return <div ref={wrapperRef}>{children}</div>;
  }

  return (
    <div ref={wrapperRef} className="relative">
      <motion.div
        aria-hidden="true"
        style={{ scaleX: beamScaleX, opacity: beamOpacity }}
        className="pointer-events-none absolute top-0 inset-x-0 h-px z-20 origin-center bg-gradient-to-r from-transparent via-[var(--brand-primary)] to-transparent will-change-transform"
      />
      <motion.div style={{ opacity: contentOpacity }}>{children}</motion.div>
    </div>
  );
}
