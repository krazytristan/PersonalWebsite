import { motion, useReducedMotion } from "framer-motion";

/**
 * GPU-accelerated 2px top route-progress hairline.
 * Sweeps across the top edge during lazy-loaded route chunks or async transitions.
 */
export function RouteProgressBar({ active = true }) {
  const reduceMotion = useReducedMotion();
  if (!active) return null;

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[2px] z-[9998] pointer-events-none overflow-hidden bg-transparent"
      aria-hidden="true"
    >
      <motion.div
        initial={{ scaleX: 0, opacity: 0.9 }}
        animate={
          reduceMotion
            ? { scaleX: 1, opacity: 1 }
            : {
                scaleX: [0, 0.45, 0.85, 1],
                opacity: [0.95, 1, 1, 0.8],
              }
        }
        transition={{
          duration: 0.75,
          ease: [0.22, 1, 0.36, 1],
          repeat: Infinity,
          repeatDelay: 0.15,
        }}
        className="h-full w-full origin-left bg-gradient-to-r from-[var(--brand-primary)] via-[var(--brand-accent)] to-[var(--brand-primary)] shadow-[0_0_12px_rgba(var(--brand-primary-rgb),0.5)]"
      />
    </div>
  );
}

/**
 * Seamless route & admin tab transition wrapper for use inside <AnimatePresence mode="wait">.
 * Exit: opacity 0, y: -8 (0.18s)
 * Enter: opacity 0 -> 1, y: 12 -> 0 (0.32s, cubic-bezier [0.22, 1, 0.36, 1])
 */
export default function PageTransition({
  children,
  className = "",
  disableTransform = false,
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, ...(disableTransform ? {} : { y: 12 }) }}
      animate={{
        opacity: 1,
        ...(disableTransform ? {} : { y: 0 }),
        transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
      }}
      exit={{
        opacity: 0,
        ...(disableTransform ? {} : { y: -6 }),
        transition: { duration: 0.12, ease: "easeIn" },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
