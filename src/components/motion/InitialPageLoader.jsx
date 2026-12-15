import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ENTRANCE_HOLD_MS = 1480;

/**
 * Editorial Monochrome Studio Welcome Entrance Curtain:
 * - Plays smoothly on initial visit, reload/refresh, and Command Palette replay
 * - Typography hierarchy: crisp uppercase "WELCOME", italicized serif "to my", bold architectural "Portfolio"
 * - Parts smoothly via upper/lower split shutters directly into Hero choreography (no fake loading bars)
 * - Strictly honors prefers-reduced-motion and supports instant skip via button or keyboard
 */
export default function InitialPageLoader({ onComplete }) {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !reduceMotion);
  const completedRef = useRef(false);

  const finishEntrance = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setVisible(false);
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    if (reduceMotion || !visible) {
      if (!completedRef.current) {
        completedRef.current = true;
        setVisible(false);
        onComplete?.();
      }
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const exitTimer = window.setTimeout(finishEntrance, ENTRANCE_HOLD_MS);

    const onKeyDown = (e) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        finishEntrance();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(exitTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [visible, reduceMotion, finishEntrance, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="editorial-welcome-curtain"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 1,
            transition: { duration: 0.76, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[9999] pointer-events-auto select-none overflow-hidden text-brand-text"
          aria-live="polite"
          aria-label="Welcome to Tristan Jorge Cuartero Portfolio"
        >
          {/* Upper Split Curtain */}
          <motion.div
            initial={{ y: 0 }}
            exit={{
              y: "-100%",
              transition: { duration: 0.74, ease: [0.22, 1, 0.36, 1] },
            }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[var(--brand-bg)] border-b border-brand-border"
          />

          {/* Lower Split Curtain */}
          <motion.div
            initial={{ y: 0 }}
            exit={{
              y: "100%",
              transition: { duration: 0.74, ease: [0.22, 1, 0.36, 1] },
            }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[var(--brand-bg)] border-t border-brand-border"
          />

          {/* Optical Center Horizon Beam on Curtain Split */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{
              scaleX: 0.28,
              opacity: 0.25,
              transition: { duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] },
            }}
            exit={{
              scaleX: 1,
              opacity: [0.75, 0],
              transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
            }}
            className="pointer-events-none absolute top-1/2 left-0 right-0 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[var(--brand-primary)] to-transparent z-20"
          />

          {/* Editorial Atmospheric Stage (dissolves cleanly as shutters part) */}
          <motion.div
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              scale: 0.97,
              transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
            }}
            className="relative z-10 w-full h-full flex flex-col justify-between px-6 sm:px-10 py-6 sm:py-8"
          >
            {/* Subtle Architectural Grid & Centered Spotlight */}
            <div className="pointer-events-none absolute inset-0 bg-grid-pattern mask-radial opacity-20 dark:opacity-30" />
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full blur-[150px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(var(--brand-primary-rgb), 0.14) 0%, transparent 70%)",
              }}
            />

            {/* Architectural Corner Registration Marks */}
            <div aria-hidden="true" className="pointer-events-none absolute top-5 left-5 w-4 h-4 border-t border-l border-brand-border" />
            <div aria-hidden="true" className="pointer-events-none absolute top-5 right-5 w-4 h-4 border-t border-r border-brand-border" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-5 left-5 w-4 h-4 border-b border-l border-brand-border" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-5 right-5 w-4 h-4 border-b border-r border-brand-border" />

            {/* Top Editorial Rail */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 max-w-6xl mx-auto w-full flex items-center justify-between"
            >
              <div className="inline-flex items-center gap-2.5 text-[10px] sm:text-[11px] font-mono tracking-[0.22em] uppercase text-brand-muted">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-brand-primary text-brand-onPrimary font-black text-[10px] tracking-tighter">
                  TC
                </span>
                <span>Tristan Jorge Cuartero</span>
              </div>

              <button
                type="button"
                onClick={finishEntrance}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full glass-subtle hover:border-brand-primary/50 text-[10px] font-mono tracking-[0.16em] uppercase text-brand-text transition"
              >
                <span>Enter</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </motion.div>

            {/* Centerpiece Typographic Entrance: WELCOME · to my (italics) · Portfolio */}
            <div className="relative z-10 my-auto flex flex-col items-center text-center max-w-4xl mx-auto w-full px-2">
              {/* Quiet Background Monogram Watermark */}
              <motion.span
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-[clamp(5rem,18vw,13rem)] font-black uppercase tracking-[-0.06em] leading-none whitespace-nowrap text-center"
                style={{
                  color: "rgba(var(--brand-primary-rgb), 0.025)",
                  WebkitTextStroke: "1px rgba(var(--brand-primary-rgb), 0.075)",
                }}
              >
                TJC
              </motion.span>

              {/* Micro Eyebrow */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="mb-3 sm:mb-4 text-[10px] sm:text-[11px] font-mono tracking-[0.3em] uppercase text-brand-muted"
              >
                Personal Website &amp; Digital Works
              </motion.div>

              {/* 1. WELCOME */}
              <div className="overflow-hidden">
                <motion.h2
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.62,
                    delay: 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="text-[clamp(2.85rem,9.5vw,6.75rem)] font-black uppercase tracking-[-0.04em] leading-[0.9] text-brand-text"
                >
                  WELCOME
                </motion.h2>
              </div>

              {/* 2. to my (Editorial Italics with Flanking Hairlines) */}
              <div className="my-2 sm:my-3 flex items-center justify-center gap-3 sm:gap-5 w-full max-w-sm">
                <motion.span
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.28,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-px flex-1 origin-right bg-gradient-to-l from-[var(--brand-border)] to-transparent"
                />
                <div className="overflow-hidden px-1">
                  <motion.span
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.58,
                      delay: 0.26,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                      fontFamily: '"Cormorant Garamond", Georgia, serif',
                    }}
                    className="block italic font-semibold text-[clamp(1.65rem,4.2vw,3rem)] leading-[1.08] tracking-[0.02em] text-brand-secondaryText"
                  >
                    to my
                  </motion.span>
                </div>
                <motion.span
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.28,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-px flex-1 origin-left bg-gradient-to-r from-[var(--brand-border)] to-transparent"
                />
              </div>

              {/* 3. Portfolio */}
              <div className="overflow-hidden pb-1">
                <motion.div
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.68,
                    delay: 0.38,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="text-[clamp(2.75rem,9vw,6.25rem)] font-extrabold tracking-[-0.035em] leading-[0.94] text-brand-text"
                >
                  Portfolio
                </motion.div>
              </div>

              {/* Precision Hairline Sweep Underneath */}
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{
                  duration: 0.85,
                  delay: 0.48,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-5 sm:mt-6 h-[1.5px] w-36 sm:w-48 origin-center bg-gradient-to-r from-transparent via-[var(--brand-primary)] to-transparent opacity-60"
              />
            </div>

            {/* Bottom Hint & Role Caption */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 max-w-6xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] font-mono tracking-[0.2em] uppercase text-brand-muted"
            >
              <span>Systems Architecture • IT Education</span>
              <span>
                Press <span className="text-brand-text">Esc</span> or click Enter
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
