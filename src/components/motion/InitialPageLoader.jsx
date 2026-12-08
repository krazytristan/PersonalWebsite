import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const SESSION_BOOT_KEY = "tj_boot_curtain_seen";

/**
 * Lightweight, non-blocking initial brand boot curtain (once per session via sessionStorage).
 * Displays a minimal TC / NEXGEN monogram and a fast 600ms-800ms progress bar on #09090B,
 * then exits with a smooth upward curtain wipe (y: "-100%").
 */
export default function InitialPageLoader({ forceShow = false, onComplete }) {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (forceShow) return true;
    if (typeof window === "undefined") return false;
    try {
      return !window.sessionStorage.getItem(SESSION_BOOT_KEY);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    if (reduceMotion) {
      try {
        window.sessionStorage.setItem(SESSION_BOOT_KEY, "1");
      } catch {
        // ignore storage errors
      }
      setVisible(false);
      onComplete?.();
      return;
    }

    const timer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(SESSION_BOOT_KEY, "1");
      } catch {
        // ignore storage errors
      }
      setVisible(false);
      onComplete?.();
    }, 760);

    return () => window.clearTimeout(timer);
  }, [visible, reduceMotion, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="initial-boot-curtain"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[9999] bg-[#09090B] text-zinc-100 flex flex-col items-center justify-center px-6 select-none overflow-hidden"
          aria-live="polite"
          aria-label="Initializing portfolio"
        >
          {/* Subtle Obsidian Emerald/Amber Radial Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full bg-emerald-500/10 blur-[120px] pointer-events-none" />
          <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center gap-5 w-full max-w-xs">
            {/* Minimal Monogram */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3"
            >
              <div className="w-11 h-11 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center shadow-lg shadow-emerald-500/10">
                <span className="font-mono font-black text-xs tracking-tight text-emerald-400">
                  TJC
                </span>
              </div>
              <div className="flex flex-col text-left">
                <span className="text-sm font-bold tracking-tight text-zinc-100">
                  TRISTAN CUARTERO
                </span>
                <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  NEXGEN // AMACC LIPA
                </span>
              </div>
            </motion.div>

            {/* Fast 0% -> 100% Progress Bar */}
            <div className="w-full space-y-2">
              <div className="w-full h-[2px] rounded-full bg-zinc-800/90 overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full origin-left bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400"
                />
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                <span>Booting Systems</span>
                <span>Ready</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
