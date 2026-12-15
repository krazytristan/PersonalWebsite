import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";

/**
 * Editorial section scroll-reveal wrapper:
 * Smooth upward float, subtle depth scale, and optical blur-to-sharp settle on desktop.
 */
export default function PageTransition({ children, delay = 0 }) {
  const reduceMotion = useReducedMotion();

  /* ================= DEVICE GUARD ================= */
  const isDesktop = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(min-width: 768px)").matches;
  }, []);

  if (reduceMotion) return children;

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: isDesktop ? 28 : 16,
        scale: isDesktop ? 0.988 : 0.995,
        filter: isDesktop ? "blur(4px)" : "blur(0px)",
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
      }}
      viewport={{ once: true, amount: 0.06 }}
      transition={{
        duration: 0.62,
        delay: Math.min(delay, 0.14),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="will-change-transform"
    >
      {children}
    </motion.div>
  );
}
