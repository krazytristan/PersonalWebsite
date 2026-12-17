import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.3,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 380;
    if (next !== visible) {
      setVisible(next);
    }
  });

  const scrollToTop = () =>
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });

  const radius = 17;

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          onClick={scrollToTop}
          aria-label="Scroll to top of page"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.2 }}
          whileHover={!reduceMotion ? { scale: 1.08 } : {}}
          whileTap={{ scale: 0.94 }}
          className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50 w-10 h-10 sm:w-11 sm:h-11 rounded-full glass-panel border border-brand-border flex items-center justify-center text-brand-text shadow-xl hover:text-brand-primary transition-colors focus:outline-none cursor-pointer"
        >
          {/* Progress Ring Driven Directly on Compositor */}
          <svg
            className="absolute inset-0 -rotate-90 pointer-events-none"
            width="44"
            height="44"
          >
            <circle
              cx="22"
              cy="22"
              r={radius}
              fill="none"
              stroke="currentColor"
              className="text-brand-border opacity-30"
              strokeWidth="2.5"
            />
            <motion.circle
              cx="22"
              cy="22"
              r={radius}
              fill="none"
              stroke="var(--brand-primary)"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ pathLength: smoothProgress }}
            />
          </svg>

          <ArrowUp className="w-4 h-4 text-brand-primary" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
