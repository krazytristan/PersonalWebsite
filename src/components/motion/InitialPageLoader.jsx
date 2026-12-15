import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export const SESSION_BOOT_KEY = "tjc_studio_intro_v2";

const BOOT_SEQUENCE = [
  { id: "01", label: "MONOCHROME STUDIO STAGE", threshold: 25 },
  { id: "02", label: "3D ORBITAL MATRIX", threshold: 60 },
  { id: "03", label: "PORTFOLIO SYSTEMS READY", threshold: 92 },
];

/**
 * Monochrome Studio Split-Shutter Entrance Curtain:
 * - Runs once per browser session (or whenever replayed via Command Palette)
 * - Displays monogram TJC, masked name reveal, telemetry progress ticks, and skip control
 * - Signals onComplete right as the split shutters open so Hero reveals seamlessly underneath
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
  const [progress, setProgress] = useState(0);
  const completedRef = useRef(false);

  const finishCurtain = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    try {
      window.sessionStorage.setItem(SESSION_BOOT_KEY, "1");
    } catch {
      // ignore storage errors
    }
    setVisible(false);
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    if (!visible) {
      if (!completedRef.current) {
        completedRef.current = true;
        onComplete?.();
      }
      return;
    }

    if (reduceMotion) {
      finishCurtain();
      return;
    }

    const startTime = performance.now();
    const duration = 1150;
    let rafId = null;

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Ease-out cubic curve for smooth 0 -> 100 ramp
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    rafId = window.requestAnimationFrame(tick);

    const doneTimer = window.setTimeout(finishCurtain, duration + 160);

    const onKeyDown = (e) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        finishCurtain();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(doneTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [visible, reduceMotion, finishCurtain, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="initial-boot-curtain"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 1,
            transition: { duration: 0.68, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[9999] pointer-events-auto select-none overflow-hidden text-zinc-100"
          aria-live="polite"
          aria-label="Initializing portfolio"
        >
          {/* Upper Split Shutter */}
          <motion.div
            initial={{ y: 0 }}
            exit={{
              y: "-100%",
              transition: { duration: 0.66, ease: [0.22, 1, 0.36, 1] },
            }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[#090909] border-b border-white/[0.08]"
          />

          {/* Lower Split Shutter */}
          <motion.div
            initial={{ y: 0 }}
            exit={{
              y: "100%",
              transition: { duration: 0.66, ease: [0.22, 1, 0.36, 1] },
            }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#090909] border-t border-white/[0.08]"
          />

          {/* Optical Center Split Horizon Beam */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 0.25, opacity: 0.35 }}
            exit={{
              scaleX: 1,
              opacity: [0.9, 0],
              transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
            }}
            className="pointer-events-none absolute top-1/2 left-0 right-0 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-white to-transparent z-20"
          />

          {/* Studio Atmospheric Grid & Radial Halo (fades right as shutters split) */}
          <motion.div
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              scale: 0.96,
              transition: { duration: 0.28, ease: "easeOut" },
            }}
            className="relative z-10 w-full h-full flex flex-col justify-between px-6 sm:px-10 py-6 sm:py-8"
          >
            <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-20" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-white/[0.045] blur-[130px]"
            />

            {/* Corner Studio Calibration Brackets */}
            <div aria-hidden="true" className="pointer-events-none absolute top-5 left-5 w-5 h-5 border-t border-l border-white/20" />
            <div aria-hidden="true" className="pointer-events-none absolute top-5 right-5 w-5 h-5 border-t border-r border-white/20" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-5 left-5 w-5 h-5 border-b border-l border-white/20" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-5 right-5 w-5 h-5 border-b border-r border-white/20" />

            {/* Top Bar */}
            <div className="relative z-10 max-w-6xl mx-auto w-full flex items-center justify-between">
              <div className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-mono tracking-[0.22em] uppercase text-zinc-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>TJC // STUDIO EDITION</span>
              </div>

              <button
                type="button"
                onClick={finishCurtain}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/15 text-[10px] font-mono tracking-[0.16em] uppercase text-zinc-200 transition"
              >
                <span>Enter</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {/* Center Editorial Reveal */}
            <div className="relative z-10 flex flex-col items-center text-center gap-6 my-auto max-w-md mx-auto w-full">
              {/* Monogram Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex items-center justify-center"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-2.5 rounded-full border border-dashed border-white/20"
                />
                <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-white/20 flex items-center justify-center shadow-[0_14px_40px_rgba(0,0,0,0.65)]">
                  <span className="font-mono font-black text-sm tracking-tight text-white">
                    TJC
                  </span>
                </div>
              </motion.div>

              {/* Masked Title Reveal */}
              <div className="space-y-1.5">
                <div className="overflow-hidden">
                  <motion.div
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="text-lg sm:text-xl font-black tracking-[0.14em] uppercase text-white"
                  >
                    TRISTAN CUARTERO
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.45, delay: 0.24 }}
                  className="text-[10px] sm:text-[11px] font-mono tracking-[0.22em] uppercase text-zinc-400"
                >
                  IT EDUCATOR • SYSTEMS ARCHITECT
                </motion.div>
              </div>

              {/* Boot Telemetry Sequence & Progress Bar */}
              <div className="w-full max-w-xs space-y-3 pt-1">
                <div className="space-y-1.5 text-left">
                  {BOOT_SEQUENCE.map((step) => {
                    const active = progress >= step.threshold;
                    return (
                      <div
                        key={step.id}
                        className={`flex items-center justify-between text-[10px] font-mono tracking-[0.14em] transition-colors duration-200 ${
                          active ? "text-zinc-200" : "text-zinc-600"
                        }`}
                      >
                        <span>
                          [{step.id}] {step.label}
                        </span>
                        <span>{active ? "OK" : "..."}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="w-full h-[2px] rounded-full bg-zinc-800/90 overflow-hidden">
                  <div
                    style={{ width: `${progress}%` }}
                    className="h-full bg-gradient-to-r from-zinc-500 via-zinc-200 to-white transition-[width] duration-75"
                  />
                </div>

                <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 uppercase tracking-widest tabular-nums">
                  <span>{progress < 100 ? "Initializing" : "Opening Stage"}</span>
                  <span>{String(progress).padStart(2, "0")}%</span>
                </div>
              </div>
            </div>

            {/* Bottom Hint */}
            <div className="relative z-10 text-center text-[10px] font-mono tracking-[0.2em] uppercase text-zinc-500">
              Press <span className="text-zinc-300">Esc</span> or click Enter to skip
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
