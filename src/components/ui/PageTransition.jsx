import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";

/**
 * Editorial section scroll-reveal wrapper:
 * Smooth upward float with safe early viewport trigger for tall sections.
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
        y: isDesktop ? 24 : 14,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true, amount: 0.01 }}
      transition={{
        duration: 0.55,
        delay: Math.min(delay, 0.14),
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
