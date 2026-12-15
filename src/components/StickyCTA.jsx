import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { MessageSquare } from "lucide-react";

/**
 * Floating Initiate Contact CTA:
 * - Appears cleanly once the user scrolls past the Hero section so Hero controls stay completely unobstructed
 */
export default function StickyCTA() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 520);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.94 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto"
        >
          <motion.a
            href="#contact"
            whileHover={!reduceMotion ? { y: -3, scale: 1.03 } : {}}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] text-brand-onPrimary font-semibold text-xs tracking-wide shadow-xl shadow-brand-primary/30 hover:shadow-brand-primary/50 border border-white/20 transition-all overflow-hidden"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
            </span>
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Initiate Contact</span>
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
