import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ENTRANCE_HOLD_MS = 1620;
const HANDOFF_DELAY_MS = 140;
const SMOOTH_EASE = [0.16, 1, 0.3, 1];
const WELCOME_CHARS = "WELCOME".split("");
const PORTFOLIO_CHARS = "Portfolio".split("");

/**
 * Editorial Monochrome Studio Welcome Entrance Curtain:
 * - Renders stably on initial visit, reload/refresh, and Command Palette replay
 * - Staggered optical typography reveal: "WELCOME" -> italicized "to my" -> "Portfolio"
 * - Smoothly coordinates horizon aperture split with Hero entrance handoff
 * - Uses GPU-composited properties without heavy offscreen blur filters or re-render timer churn
 */
export default function InitialPageLoader({ onComplete }) {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !reduceMotion);
  const completedRef = useRef(false);
  const exitedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  const handoffTimerRef = useRef(null);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const notifyHeroReady = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onCompleteRef.current?.();
  }, []);

  const triggerExit = useCallback(
    (immediate = false) => {
      if (exitedRef.current) return;
      exitedRef.current = true;
      setVisible(false);

      if (immediate) {
        notifyHeroReady();
      } else {
        // Trigger Hero reveal slightly into the split-curtain aperture so both motions bridge seamlessly
        handoffTimerRef.current = window.setTimeout(
          notifyHeroReady,
          HANDOFF_DELAY_MS
        );
      }
    },
    [notifyHeroReady]
  );

  useEffect(() => {
    if (reduceMotion) {
      triggerExit(true);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const holdTimer = window.setTimeout(() => {
      triggerExit(false);
    }, ENTRANCE_HOLD_MS);

    const onKeyDown = (e) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerExit(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(holdTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [reduceMotion, triggerExit]);

  useEffect(() => {
    return () => {
      if (handoffTimerRef.current) {
        window.clearTimeout(handoffTimerRef.current);
      }
    };
  }, []);

  // Restore scroll lock immediately once curtain begins parting
  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = "";
    }
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="editorial-welcome-curtain"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 1,
            transition: { duration: 0.78, ease: SMOOTH_EASE },
          }}
          className="fixed inset-0 z-[9999] pointer-events-auto select-none overflow-hidden text-brand-text"
          aria-live="polite"
          aria-label="Welcome to Tristan Jorge Cuartero Portfolio"
        >
          {/* Upper Split Curtain */}
          <motion.div
            initial={{ y: "0%" }}
            exit={{
              y: "-100%",
              transition: { duration: 0.76, ease: SMOOTH_EASE },
            }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[var(--brand-bg)] border-b border-brand-border will-change-transform"
          />

          {/* Lower Split Curtain */}
          <motion.div
            initial={{ y: "0%" }}
            exit={{
              y: "100%",
              transition: { duration: 0.76, ease: SMOOTH_EASE },
            }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[var(--brand-bg)] border-t border-brand-border will-change-transform"
          />

          {/* Center Horizon Optical Split Beam */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{
              scaleX: 0.24,
              opacity: 0.22,
              transition: { duration: 0.8, delay: 0.45, ease: SMOOTH_EASE },
            }}
            exit={{
              scaleX: 1,
              opacity: [0.85, 0],
              transition: { duration: 0.56, ease: SMOOTH_EASE },
            }}
            className="pointer-events-none absolute top-1/2 left-0 right-0 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[var(--brand-primary)] to-transparent z-20 will-change-transform"
          />

          {/* Editorial Atmospheric Stage */}
          <motion.div
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              scale: 0.985,
              y: -10,
              transition: { duration: 0.36, ease: SMOOTH_EASE },
            }}
            className="relative z-10 w-full h-full flex flex-col justify-between px-6 sm:px-10 py-6 sm:py-8 will-change-transform"
          >
            {/* Lightweight Architectural Grid & Radial Halo (no heavy CSS filter blur jitter) */}
            <div className="pointer-events-none absolute inset-0 bg-grid-pattern mask-radial opacity-20 dark:opacity-30" />
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, ease: SMOOTH_EASE }}
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 48%, rgba(var(--brand-primary-rgb), 0.11) 0%, rgba(var(--brand-primary-rgb), 0.03) 34%, transparent 66%)",
              }}
            />

            {/* Corner Calibration Brackets */}
            <div aria-hidden="true" className="pointer-events-none absolute top-5 left-5 w-4 h-4 border-t border-l border-brand-border" />
            <div aria-hidden="true" className="pointer-events-none absolute top-5 right-5 w-4 h-4 border-t border-r border-brand-border" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-5 left-5 w-4 h-4 border-b border-l border-brand-border" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-5 right-5 w-4 h-4 border-b border-r border-brand-border" />

            {/* Top Editorial Rail */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.04, ease: SMOOTH_EASE }}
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
                onClick={() => triggerExit(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full glass-subtle hover:border-brand-primary/50 text-[10px] font-mono tracking-[0.16em] uppercase text-brand-text transition"
              >
                <span>Enter</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </motion.div>

            {/* Centerpiece Kinetic Typography: WELCOME -> to my (italics) -> Portfolio */}
            <div className="relative z-10 my-auto flex flex-col items-center text-center max-w-4xl mx-auto w-full px-2 perspective-[1000px]">
              {/* Soft Translucent Monogram Echo */}
              <motion.span
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.0, ease: SMOOTH_EASE }}
                className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-[clamp(5.5rem,18vw,13.5rem)] font-black uppercase tracking-[-0.06em] leading-none whitespace-nowrap text-center"
                style={{
                  color: "rgba(var(--brand-primary-rgb), 0.025)",
                  WebkitTextStroke: "1px rgba(var(--brand-primary-rgb), 0.075)",
                }}
              >
                TJC
              </motion.span>

              {/* Micro Eyebrow */}
              <motion.div
                initial={{ opacity: 0, letterSpacing: "0.42em", y: 6 }}
                animate={{ opacity: 1, letterSpacing: "0.3em", y: 0 }}
                transition={{ duration: 0.65, delay: 0.05, ease: SMOOTH_EASE }}
                className="mb-3 sm:mb-4 text-[10px] sm:text-[11px] font-mono uppercase text-brand-muted"
              >
                Personal Website &amp; Digital Works
              </motion.div>

              {/* 1. WELCOME — Staggered Optical Character Wave */}
              <h2
                aria-label="WELCOME"
                className="flex items-center justify-center overflow-hidden py-1"
              >
                {WELCOME_CHARS.map((char, idx) => (
                  <motion.span
                    key={`${char}-${idx}`}
                    initial={{
                      y: "110%",
                      opacity: 0,
                      rotateX: 35,
                      filter: "blur(6px)",
                    }}
                    animate={{
                      y: "0%",
                      opacity: 1,
                      rotateX: 0,
                      filter: "blur(0px)",
                    }}
                    transition={{
                      duration: 0.6,
                      delay: 0.06 + idx * 0.038,
                      ease: SMOOTH_EASE,
                    }}
                    className="inline-block text-[clamp(2.85rem,9.5vw,6.75rem)] font-black uppercase tracking-[-0.04em] leading-[0.9] text-brand-text will-change-transform"
                  >
                    {char}
                  </motion.span>
                ))}
              </h2>

              {/* 2. to my — Sequential Italicized Word Ink Reveal + Hairlines */}
              <div className="my-2 sm:my-3 flex items-center justify-center gap-3 sm:gap-5 w-full max-w-sm">
                <motion.span
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.28,
                    ease: SMOOTH_EASE,
                  }}
                  className="h-px flex-1 origin-right bg-gradient-to-l from-[var(--brand-border)] to-transparent"
                />

                <div
                  style={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                  }}
                  className="flex items-baseline gap-2.5 overflow-hidden px-1.5 italic font-semibold text-[clamp(1.7rem,4.3vw,3.1rem)] leading-[1.1] tracking-[0.02em] text-brand-secondaryText"
                >
                  {["to", "my"].map((word, idx) => (
                    <motion.span
                      key={word}
                      initial={{
                        y: "95%",
                        x: -6,
                        opacity: 0,
                        filter: "blur(4px)",
                      }}
                      animate={{
                        y: "0%",
                        x: 0,
                        opacity: 1,
                        filter: "blur(0px)",
                      }}
                      transition={{
                        duration: 0.62,
                        delay: 0.3 + idx * 0.1,
                        ease: SMOOTH_EASE,
                      }}
                      className="inline-block will-change-transform"
                    >
                      {word}
                    </motion.span>
                  ))}
                </div>

                <motion.span
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.28,
                    ease: SMOOTH_EASE,
                  }}
                  className="h-px flex-1 origin-left bg-gradient-to-r from-[var(--brand-border)] to-transparent"
                />
              </div>

              {/* 3. Portfolio — Kinetic Glyph Cascade + Tracking Settle */}
              <div
                aria-label="Portfolio"
                className="flex items-center justify-center overflow-hidden pb-1.5 tracking-[-0.035em]"
              >
                {PORTFOLIO_CHARS.map((char, idx) => (
                  <motion.span
                    key={`${char}-${idx}`}
                    initial={{
                      y: "115%",
                      x: (idx - 4) * 4,
                      opacity: 0,
                      scale: 0.92,
                      filter: "blur(5px)",
                    }}
                    animate={{
                      y: "0%",
                      x: 0,
                      opacity: 1,
                      scale: 1,
                      filter: "blur(0px)",
                    }}
                    transition={{
                      duration: 0.66,
                      delay: 0.44 + idx * 0.03,
                      ease: SMOOTH_EASE,
                    }}
                    className="inline-block text-[clamp(2.75rem,9vw,6.25rem)] font-extrabold leading-[0.94] text-brand-text will-change-transform"
                  >
                    {char}
                  </motion.span>
                ))}
              </div>

              {/* Specular Horizon Hairline + Gliding Light Glint Under Portfolio */}
              <div className="relative mt-5 sm:mt-6 h-[1.5px] w-40 sm:w-52 overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 0.55 }}
                  transition={{
                    duration: 0.78,
                    delay: 0.56,
                    ease: SMOOTH_EASE,
                  }}
                  className="h-full w-full origin-center bg-gradient-to-r from-transparent via-[var(--brand-primary)] to-transparent"
                />
                <motion.div
                  initial={{ x: "-100%", opacity: 0 }}
                  animate={{ x: "220%", opacity: [0, 1, 0] }}
                  transition={{
                    duration: 0.85,
                    delay: 0.78,
                    ease: SMOOTH_EASE,
                  }}
                  className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white to-transparent"
                />
              </div>
            </div>

            {/* Bottom Editorial Footer */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.34, ease: SMOOTH_EASE }}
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
