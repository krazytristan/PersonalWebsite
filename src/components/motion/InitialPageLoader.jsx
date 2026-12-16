import { useCallback, useEffect, useId, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  CANCER_LINES,
  CANCER_STARS,
  PRAESEPE_CLUSTER,
} from "../../data/cancerConstellation";

const STEP_TO_MY_MS = 1080;
const STEP_PORTFOLIO_MS = 2340;
const STEP_CANCER_MS = 3850;
const ENTRANCE_HOLD_MS = 5950;
const HANDOFF_DELAY_MS = 160;

const SMOOTH_EASE = [0.16, 1, 0.3, 1];
const EXIT_EASE = [0.4, 0, 0.2, 1];
const CINEMATIC_EASE = [0.22, 1, 0.36, 1];

const WELCOME_CHARS = "WELCOME".split("");
const PORTFOLIO_CHARS = "PORTFOLIO".split("");

const STAR_MAP = Object.fromEntries(CANCER_STARS.map((s) => [s.id, s]));

const SEQUENCE_STEPS = [
  { id: "welcome", label: "01" },
  { id: "to-my", label: "02" },
  { id: "portfolio", label: "03" },
  { id: "cancer", label: "04" },
];

/**
 * Editorial Monochrome Studio Welcome Entrance Curtain:
 * Four solo sequential scenes with full enter + exit transitions:
 * - Scene 1 ("welcome"): "WELCOME" rises center-stage with specular sheen, then exits upward
 * - Scene 2 ("to-my"): Hairline wings + italic "to my" glide in with ink underline, then dissolve
 * - Scene 3 ("portfolio"): Optical burst + laser flash reveal uppercase "PORTFOLIO" with shimmer, then exit
 * - Scene 4 ("cancer"): Authentic Cancer (♋) constellation ignites star-by-star, traces lines,
 *   sparkles M44 Praesepe cluster, and triggers a shooting star before parting the curtain into Hero
 */
export default function InitialPageLoader({ onComplete }) {
  const uid = useId();
  const hookReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (
      typeof document !== "undefined" &&
      document.documentElement.classList.contains("reduced-motion")
    ) {
      return false;
    }
    return !hookReduceMotion;
  });
  const [step, setStep] = useState("welcome");

  const completedRef = useRef(false);
  const exitedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  const handoffTimerRef = useRef(null);
  const sequenceTimersRef = useRef([]);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const clearSequenceTimers = useCallback(() => {
    sequenceTimersRef.current.forEach((id) => window.clearTimeout(id));
    sequenceTimersRef.current = [];
  }, []);

  const notifyHeroReady = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onCompleteRef.current?.();
  }, []);

  const triggerExit = useCallback(
    (immediate = false) => {
      if (exitedRef.current) return;
      exitedRef.current = true;
      clearSequenceTimers();
      setVisible(false);

      if (immediate) {
        notifyHeroReady();
      } else {
        handoffTimerRef.current = window.setTimeout(
          notifyHeroReady,
          HANDOFF_DELAY_MS
        );
      }
    },
    [clearSequenceTimers, notifyHeroReady]
  );

  useEffect(() => {
    const isReduced =
      Boolean(hookReduceMotion) ||
      (typeof document !== "undefined" &&
        document.documentElement.classList.contains("reduced-motion"));

    if (isReduced) {
      triggerExit(true);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const t1 = window.setTimeout(() => setStep("to-my"), STEP_TO_MY_MS);
    const t2 = window.setTimeout(() => setStep("portfolio"), STEP_PORTFOLIO_MS);
    const t3 = window.setTimeout(() => setStep("cancer"), STEP_CANCER_MS);
    const t4 = window.setTimeout(() => triggerExit(false), ENTRANCE_HOLD_MS);
    sequenceTimersRef.current = [t1, t2, t3, t4];

    const onKeyDown = (e) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerExit(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      clearSequenceTimers();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [hookReduceMotion, triggerExit, clearSequenceTimers]);

  useEffect(() => {
    return () => {
      if (handoffTimerRef.current) {
        window.clearTimeout(handoffTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!visible && typeof document !== "undefined") {
      document.body.style.overflow = "";
    }
  }, [visible]);

  const activeStepIndex = SEQUENCE_STEPS.findIndex((s) => s.id === step);
  const nebulaGradId = `intro-cancer-nebula-${uid}`;
  const starGlowGradId = `intro-cancer-glow-${uid}`;
  const meteorGradId = `intro-cancer-meteor-${uid}`;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="editorial-welcome-curtain"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 1,
            transition: { duration: 0.82, ease: SMOOTH_EASE },
          }}
          className="fixed inset-0 z-[9999] pointer-events-auto select-none overflow-hidden text-brand-text"
          aria-live="polite"
          aria-label="Welcome to my Portfolio"
        >
          {/* Upper Split Curtain */}
          <motion.div
            initial={{ y: "0%" }}
            exit={{
              y: "-100%",
              transition: { duration: 0.8, ease: SMOOTH_EASE },
            }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[var(--brand-bg)] border-b border-brand-border will-change-transform"
          />

          {/* Lower Split Curtain */}
          <motion.div
            initial={{ y: "0%" }}
            exit={{
              y: "100%",
              transition: { duration: 0.8, ease: SMOOTH_EASE },
            }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[var(--brand-bg)] border-t border-brand-border will-change-transform"
          />

          {/* Center Horizon Optical Split Beam on Curtain Exit */}
          <div className="pointer-events-none absolute top-1/2 left-0 right-0 -translate-y-1/2 z-20">
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{
                scaleX:
                  step === "cancer" ? 0.34 : step === "portfolio" ? 0.24 : 0.12,
                opacity:
                  step === "cancer" ? 0.2 : step === "portfolio" ? 0.16 : 0.08,
                transition: { duration: 0.7, ease: SMOOTH_EASE },
              }}
              exit={{
                scaleX: 1,
                opacity: [0.95, 0],
                transition: { duration: 0.62, ease: SMOOTH_EASE },
              }}
              className="h-px w-full bg-gradient-to-r from-transparent via-[var(--brand-primary)] to-transparent will-change-transform"
            />
          </div>

          {/* Editorial Atmospheric Stage */}
          <motion.div
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              scale: 0.98,
              y: -14,
              transition: { duration: 0.38, ease: SMOOTH_EASE },
            }}
            className="relative z-10 w-full h-full flex flex-col justify-between px-6 sm:px-10 py-6 sm:py-8 will-change-transform"
          >
            {/* Architectural Drafting Matrix & Studio Key Light */}
            <div className="pointer-events-none absolute inset-0 bg-grid-architectural mask-architectural opacity-55 dark:opacity-75" />
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.82 }}
              animate={{
                opacity: step === "cancer" || step === "portfolio" ? 1 : 0.78,
                scale: step === "cancer" ? 1.1 : step === "portfolio" ? 1.04 : 0.95,
              }}
              transition={{ duration: 0.9, ease: CINEMATIC_EASE }}
              className="pointer-events-none absolute inset-0 will-change-transform"
              style={{
                background:
                  "radial-gradient(circle at 50% 48%, rgba(var(--brand-primary-rgb), 0.13) 0%, rgba(var(--brand-accent-rgb), 0.04) 36%, transparent 68%)",
              }}
            />

            {/* Corner Calibration Brackets */}
            {[
              "top-5 left-5 border-t border-l origin-top-left",
              "top-5 right-5 border-t border-r origin-top-right",
              "bottom-5 left-5 border-b border-l origin-bottom-left",
              "bottom-5 right-5 border-b border-r origin-bottom-right",
            ].map((cornerClass, idx) => (
              <motion.div
                key={idx}
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: 0.85, scale: 1 }}
                transition={{
                  duration: 0.5,
                  delay: 0.03 + idx * 0.025,
                  ease: SMOOTH_EASE,
                }}
                className={`pointer-events-none absolute w-4 h-4 border-brand-border ${cornerClass}`}
              />
            ))}

            {/* Top Editorial Rail */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.04, ease: SMOOTH_EASE }}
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

            {/* ================= CENTER STAGE: SOLO SEQUENTIAL SCENES ================= */}
            <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center max-w-5xl mx-auto w-full min-h-[260px] sm:min-h-[320px] px-2 perspective-[1200px]">
              {/* Soft Translucent Monogram Watermark */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <motion.span
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{
                    opacity: step === "cancer" ? 0.35 : 1,
                    scale: step === "cancer" ? 1.06 : 1,
                  }}
                  transition={{ duration: 1.0, ease: CINEMATIC_EASE }}
                  className="text-[clamp(5.5rem,18vw,13.5rem)] font-black uppercase tracking-[-0.06em] leading-none whitespace-nowrap text-center will-change-transform"
                  style={{
                    color: "rgba(var(--brand-primary-rgb), 0.025)",
                    WebkitTextStroke: "1px rgba(var(--brand-primary-rgb), 0.07)",
                  }}
                >
                  TJC
                </motion.span>
              </div>

              <AnimatePresence mode="wait">
                {/* ---------------- SCENE 1: WELCOME ---------------- */}
                {step === "welcome" && (
                  <motion.div
                    key="step-welcome"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{
                      opacity: 0,
                      scale: 0.96,
                      transition: { duration: 0.34, ease: EXIT_EASE },
                    }}
                    className="relative flex flex-col items-center will-change-transform"
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8, transition: { duration: 0.22 } }}
                      transition={{ duration: 0.45, ease: SMOOTH_EASE }}
                      className="mb-3 sm:mb-4 text-[10px] sm:text-[11px] font-mono tracking-[0.28em] uppercase text-brand-muted"
                    >
                      01 // Arrival
                    </motion.div>

                    <div className="relative overflow-hidden py-1.5 px-6">
                      <h2
                        aria-label="WELCOME"
                        className="flex items-center justify-center tracking-[-0.04em]"
                      >
                        {WELCOME_CHARS.map((char, idx) => (
                          <motion.span
                            key={`w-${char}-${idx}`}
                            initial={{
                              y: "115%",
                              x: (idx - 3) * 7,
                              opacity: 0,
                              rotateX: 28,
                              scale: 0.88,
                            }}
                            animate={{
                              y: "0%",
                              x: 0,
                              opacity: 1,
                              rotateX: 0,
                              scale: 1,
                              transition: {
                                duration: 0.52,
                                delay: 0.04 + idx * 0.038,
                                ease: SMOOTH_EASE,
                              },
                            }}
                            exit={{
                              y: "-95%",
                              opacity: 0,
                              scale: 0.92,
                              transition: {
                                duration: 0.24,
                                delay: idx * 0.015,
                                ease: EXIT_EASE,
                              },
                            }}
                            className="inline-block text-[clamp(2.35rem,9.5vw,7.25rem)] font-black uppercase leading-[0.9] text-brand-text will-change-transform"
                          >
                            {char}
                          </motion.span>
                        ))}
                      </h2>

                      {/* Specular Light Sheen Across WELCOME */}
                      <motion.div
                        aria-hidden="true"
                        initial={{ x: "-130%", opacity: 0 }}
                        animate={{ x: "180%", opacity: [0, 0.9, 0] }}
                        transition={{
                          duration: 0.62,
                          delay: 0.36,
                          ease: CINEMATIC_EASE,
                        }}
                        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/40 dark:via-white/25 to-transparent will-change-transform"
                      />
                    </div>

                    {/* Subtle Precision Underline */}
                    <motion.div
                      aria-hidden="true"
                      initial={{ scaleX: 0, opacity: 0 }}
                      animate={{
                        scaleX: 1,
                        opacity: 0.55,
                        transition: {
                          duration: 0.5,
                          delay: 0.25,
                          ease: SMOOTH_EASE,
                        },
                      }}
                      exit={{
                        scaleX: 0,
                        opacity: 0,
                        transition: { duration: 0.24, ease: EXIT_EASE },
                      }}
                      className="mt-4 h-px w-36 sm:w-48 origin-center bg-gradient-to-r from-transparent via-[var(--brand-primary)] to-transparent"
                    />
                  </motion.div>
                )}

                {/* ---------------- SCENE 2: to my ---------------- */}
                {step === "to-my" && (
                  <motion.div
                    key="step-to-my"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{
                      opacity: 0,
                      scale: 0.96,
                      transition: { duration: 0.34, ease: EXIT_EASE },
                    }}
                    className="relative flex flex-col items-center w-full will-change-transform"
                  >
                    {/* Soft Transition Aperture Pulse on Arrival */}
                    <motion.div
                      aria-hidden="true"
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{
                        opacity: [0, 0.38, 0],
                        scale: [0.5, 1.15, 1.35],
                      }}
                      transition={{
                        duration: 0.8,
                        times: [0, 0.35, 1],
                        ease: CINEMATIC_EASE,
                      }}
                      className="pointer-events-none absolute inset-0 m-auto w-48 h-48 sm:w-64 sm:h-64 rounded-full border border-[var(--brand-primary)]/35 will-change-transform"
                    />

                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
                      transition={{ duration: 0.4, ease: SMOOTH_EASE }}
                      className="mb-3 text-[10px] sm:text-[11px] font-mono tracking-[0.28em] uppercase text-brand-muted"
                    >
                      02 // Invitation
                    </motion.div>

                    <div className="flex items-center justify-center gap-4 sm:gap-7 w-full max-w-lg">
                      {/* Left Expanding Hairline + Anchor Node */}
                      <div className="flex-1 flex items-center justify-end">
                        <motion.span
                          initial={{ scaleX: 0, opacity: 0 }}
                          animate={{
                            scaleX: 1,
                            opacity: 1,
                            transition: { duration: 0.48, ease: SMOOTH_EASE },
                          }}
                          exit={{
                            scaleX: 0,
                            opacity: 0,
                            transition: { duration: 0.26, ease: EXIT_EASE },
                          }}
                          className="h-px w-full origin-right bg-gradient-to-l from-[var(--brand-primary)]/50 via-[var(--brand-border)] to-transparent"
                        />
                        <motion.span
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{
                            scale: [0, 1.35, 1],
                            opacity: [0, 1, 0.8],
                            transition: {
                              duration: 0.4,
                              delay: 0.14,
                              ease: SMOOTH_EASE,
                            },
                          }}
                          exit={{
                            scale: 0,
                            opacity: 0,
                            transition: { duration: 0.2 },
                          }}
                          className="w-1.5 h-1.5 rounded-full bg-brand-primary/80 shrink-0 ml-1.5"
                        />
                      </div>

                      {/* Italic Editorial "to my" */}
                      <div className="relative flex flex-col items-center shrink-0">
                        <div
                          style={{
                            fontFamily: '"Cormorant Garamond", Georgia, serif',
                          }}
                          className="flex items-baseline gap-3 sm:gap-4 overflow-hidden px-3 py-1 italic font-semibold text-[clamp(2.35rem,6.8vw,4.75rem)] leading-[1.08] tracking-[0.02em] text-brand-secondaryText"
                        >
                          <motion.span
                            initial={{ y: "110%", x: -12, opacity: 0, scale: 0.9 }}
                            animate={{
                              y: "0%",
                              x: 0,
                              opacity: 1,
                              scale: 1,
                              transition: {
                                duration: 0.46,
                                delay: 0.06,
                                ease: SMOOTH_EASE,
                              },
                            }}
                            exit={{
                              y: "-95%",
                              x: 6,
                              opacity: 0,
                              transition: { duration: 0.24, ease: EXIT_EASE },
                            }}
                            className="inline-block will-change-transform"
                          >
                            to
                          </motion.span>

                          <motion.span
                            initial={{ y: "110%", x: -10, opacity: 0, scale: 0.9 }}
                            animate={{
                              y: "0%",
                              x: 0,
                              opacity: 1,
                              scale: 1,
                              transition: {
                                duration: 0.48,
                                delay: 0.18,
                                ease: SMOOTH_EASE,
                              },
                            }}
                            exit={{
                              y: "-95%",
                              x: 8,
                              opacity: 0,
                              transition: {
                                duration: 0.24,
                                delay: 0.05,
                                ease: EXIT_EASE,
                              },
                            }}
                            className="inline-block text-brand-text will-change-transform"
                          >
                            my
                          </motion.span>
                        </div>

                        {/* Ink Underline Sweep */}
                        <motion.div
                          aria-hidden="true"
                          initial={{ scaleX: 0, opacity: 0 }}
                          animate={{
                            scaleX: 1,
                            opacity: 0.65,
                            transition: {
                              duration: 0.48,
                              delay: 0.24,
                              ease: SMOOTH_EASE,
                            },
                          }}
                          exit={{
                            scaleX: 0,
                            opacity: 0,
                            transition: { duration: 0.22, ease: EXIT_EASE },
                          }}
                          className="mt-1 h-px w-full origin-left bg-gradient-to-r from-transparent via-[var(--brand-primary)]/70 to-transparent"
                        />
                      </div>

                      {/* Right Expanding Hairline + Anchor Node */}
                      <div className="flex-1 flex items-center justify-start">
                        <motion.span
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{
                            scale: [0, 1.35, 1],
                            opacity: [0, 1, 0.8],
                            transition: {
                              duration: 0.4,
                              delay: 0.14,
                              ease: SMOOTH_EASE,
                            },
                          }}
                          exit={{
                            scale: 0,
                            opacity: 0,
                            transition: { duration: 0.2 },
                          }}
                          className="w-1.5 h-1.5 rounded-full bg-brand-primary/80 shrink-0 mr-1.5"
                        />
                        <motion.span
                          initial={{ scaleX: 0, opacity: 0 }}
                          animate={{
                            scaleX: 1,
                            opacity: 1,
                            transition: { duration: 0.48, ease: SMOOTH_EASE },
                          }}
                          exit={{
                            scaleX: 0,
                            opacity: 0,
                            transition: { duration: 0.26, ease: EXIT_EASE },
                          }}
                          className="h-px w-full origin-left bg-gradient-to-r from-[var(--brand-primary)]/50 via-[var(--brand-border)] to-transparent"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* ---------------- SCENE 3: PORTFOLIO ---------------- */}
                {step === "portfolio" && (
                  <motion.div
                    key="step-portfolio"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{
                      opacity: 0,
                      scale: 0.94,
                      y: -14,
                      transition: { duration: 0.34, ease: EXIT_EASE },
                    }}
                    className="relative flex flex-col items-center will-change-transform"
                  >
                    {/* Transition Optical Burst: Concentric Calibration Ring + Laser Flash */}
                    <motion.div
                      aria-hidden="true"
                      initial={{ opacity: 0, scale: 0.45 }}
                      animate={{
                        opacity: [0, 0.52, 0],
                        scale: [0.45, 1.25, 1.55],
                      }}
                      transition={{
                        duration: 0.95,
                        times: [0, 0.32, 1],
                        ease: CINEMATIC_EASE,
                      }}
                      className="pointer-events-none absolute inset-0 m-auto w-[260px] h-[260px] sm:w-[400px] sm:h-[400px] rounded-full border border-[var(--brand-primary)]/40 will-change-transform"
                    />

                    <motion.div
                      aria-hidden="true"
                      initial={{ scaleX: 0, opacity: 0 }}
                      animate={{
                        scaleX: [0, 1.15, 0.4],
                        opacity: [0, 0.95, 0],
                      }}
                      transition={{
                        duration: 0.65,
                        times: [0, 0.4, 1],
                        ease: CINEMATIC_EASE,
                      }}
                      className="pointer-events-none absolute inset-0 m-auto w-full max-w-2xl h-px bg-gradient-to-r from-transparent via-[var(--brand-primary)] to-transparent will-change-transform"
                    />

                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
                      transition={{ duration: 0.42, delay: 0.04, ease: SMOOTH_EASE }}
                      className="mb-3 sm:mb-4 text-[10px] sm:text-[11px] font-mono tracking-[0.28em] uppercase text-brand-muted"
                    >
                      03 // Showcase
                    </motion.div>

                    {/* PORTFOLIO Display Cascade */}
                    <div className="relative overflow-hidden py-1.5 px-6">
                      <h2
                        aria-label="PORTFOLIO"
                        className="flex items-center justify-center tracking-[-0.03em]"
                      >
                        {PORTFOLIO_CHARS.map((char, idx) => (
                          <motion.span
                            key={`p-${char}-${idx}`}
                            initial={{
                              y: "120%",
                              x: (idx - 4) * 8,
                              opacity: 0,
                              scale: 0.85,
                              rotateX: -24,
                            }}
                            animate={{
                              y: "0%",
                              x: 0,
                              opacity: 1,
                              scale: 1,
                              rotateX: 0,
                              transition: {
                                duration: 0.56,
                                delay: 0.06 + idx * 0.034,
                                ease: SMOOTH_EASE,
                              },
                            }}
                            exit={{
                              y: "-95%",
                              opacity: 0,
                              scale: 0.92,
                              transition: {
                                duration: 0.24,
                                delay: idx * 0.012,
                                ease: EXIT_EASE,
                              },
                            }}
                            className="inline-block text-[clamp(1.95rem,8.5vw,6.75rem)] font-black uppercase leading-[0.92] text-brand-text will-change-transform"
                          >
                            {char}
                          </motion.span>
                        ))}
                      </h2>

                      {/* Metallic Diagonal Light Shimmer Across PORTFOLIO */}
                      <motion.div
                        aria-hidden="true"
                        initial={{ x: "-130%", opacity: 0 }}
                        animate={{ x: "190%", opacity: [0, 0.95, 0] }}
                        transition={{
                          duration: 0.68,
                          delay: 0.48,
                          ease: CINEMATIC_EASE,
                        }}
                        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 skew-x-[-22deg] bg-gradient-to-r from-transparent via-white/45 dark:via-white/30 to-transparent will-change-transform"
                      />
                    </div>

                    {/* Specular Horizon Line + Traveling Spark */}
                    <div className="relative mt-4 sm:mt-5 h-[1.5px] w-48 sm:w-64 overflow-hidden">
                      <motion.div
                        initial={{ scaleX: 0, opacity: 0 }}
                        animate={{ scaleX: 1, opacity: 0.68 }}
                        exit={{ scaleX: 0, opacity: 0, transition: { duration: 0.22 } }}
                        transition={{
                          duration: 0.54,
                          delay: 0.34,
                          ease: SMOOTH_EASE,
                        }}
                        className="h-full w-full origin-center bg-gradient-to-r from-transparent via-[var(--brand-primary)] to-transparent"
                      />
                      <motion.div
                        initial={{ x: "-100%", opacity: 0 }}
                        animate={{ x: "230%", opacity: [0, 1, 0] }}
                        transition={{
                          duration: 0.62,
                          delay: 0.58,
                          ease: CINEMATIC_EASE,
                        }}
                        className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white to-transparent"
                      />
                    </div>

                    {/* Subtitle Settling Under PORTFOLIO */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6, transition: { duration: 0.2 } }}
                      transition={{ duration: 0.45, delay: 0.48, ease: SMOOTH_EASE }}
                      className="mt-3 text-[10px] sm:text-[11px] font-mono tracking-[0.26em] uppercase text-brand-muted"
                    >
                      Systems Architecture · Full-Stack Engineering
                    </motion.div>
                  </motion.div>
                )}

                {/* ---------------- SCENE 4: CANCER CONSTELLATION SIGNATURE ---------------- */}
                {step === "cancer" && (
                  <motion.div
                    key="step-cancer"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{
                      opacity: 0,
                      scale: 1.05,
                      transition: { duration: 0.32, ease: EXIT_EASE },
                    }}
                    transition={{ duration: 0.5, ease: SMOOTH_EASE }}
                    className="relative flex flex-col items-center w-full will-change-transform"
                  >
                    {/* Celestial Transition Star-Burst Halo */}
                    <motion.div
                      aria-hidden="true"
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{
                        opacity: [0, 0.46, 0],
                        scale: [0.5, 1.25, 1.55],
                      }}
                      transition={{
                        duration: 1.05,
                        times: [0, 0.35, 1],
                        ease: CINEMATIC_EASE,
                      }}
                      className="pointer-events-none absolute inset-0 m-auto w-[280px] h-[280px] sm:w-[390px] sm:h-[390px] rounded-full border border-[var(--brand-primary)]/35 will-change-transform"
                    />

                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.42, delay: 0.04, ease: SMOOTH_EASE }}
                      className="mb-2 text-[10px] sm:text-[11px] font-mono tracking-[0.28em] uppercase text-brand-muted"
                    >
                      04 // Zodiac Signature · ♋ Cancer
                    </motion.div>

                    {/* Animated Cancer Constellation Observatory Chart */}
                    <div className="relative w-[250px] sm:w-[330px] lg:w-[360px]">
                      <svg
                        viewBox="0 0 320 260"
                        className="w-full h-auto overflow-visible"
                        role="img"
                        aria-label="Cancer constellation starlight transition"
                      >
                        <defs>
                          <radialGradient id={nebulaGradId} cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="currentColor" stopOpacity="0.28" />
                            <stop offset="55%" stopColor="currentColor" stopOpacity="0.08" />
                            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                          </radialGradient>
                          <radialGradient id={starGlowGradId} cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="currentColor" stopOpacity="0.55" />
                            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                          </radialGradient>
                          <linearGradient
                            id={meteorGradId}
                            gradientUnits="userSpaceOnUse"
                            x1="286"
                            y1="26"
                            x2="232"
                            y2="62"
                          >
                            <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
                            <stop offset="65%" stopColor="currentColor" stopOpacity="0.45" />
                            <stop offset="100%" stopColor="currentColor" stopOpacity="1" />
                          </linearGradient>
                        </defs>

                        {/* M44 Praesepe Subtle Nebula Halo */}
                        <motion.circle
                          cx="198"
                          cy="121"
                          r="54"
                          fill={`url(#${nebulaGradId})`}
                          className="text-brand-primary dark:text-white"
                          style={{ transformBox: "fill-box", transformOrigin: "center" }}
                          initial={{ opacity: 0, scale: 0.45 }}
                          animate={{ opacity: [0, 0.8, 0.65], scale: [0.45, 1.08, 1] }}
                          transition={{ duration: 1.05, delay: 0.12, ease: CINEMATIC_EASE }}
                        />

                        {/* Rotating Celestial Astrolabe Coordinate Rings */}
                        <g className="text-brand-border dark:text-white/25">
                          <g transform="translate(176 132)">
                            <motion.circle
                              cx="0"
                              cy="0"
                              r="122"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="0.8"
                              strokeDasharray="3 7"
                              initial={{ opacity: 0, scale: 0.72, rotate: -24 }}
                              animate={{ opacity: 0.5, scale: 1, rotate: 42 }}
                              transition={{ duration: 1.7, ease: SMOOTH_EASE }}
                              style={{ transformOrigin: "0px 0px" }}
                            />
                          </g>
                          <g transform="translate(198 121)">
                            <motion.circle
                              cx="0"
                              cy="0"
                              r="23"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="0.75"
                              strokeDasharray="2 3"
                              initial={{ opacity: 0, scale: 0.6, rotate: 20 }}
                              animate={{ opacity: 0.65, scale: 1, rotate: -65 }}
                              transition={{ duration: 1.6, delay: 0.15, ease: SMOOTH_EASE }}
                              style={{ transformOrigin: "0px 0px" }}
                            />
                          </g>
                          <motion.path
                            d="M 42 212 Q 170 74 300 98"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="0.65"
                            strokeDasharray="2 6"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 0.36 }}
                            transition={{ duration: 0.9, delay: 0.2, ease: CINEMATIC_EASE }}
                          />
                        </g>

                        {/* Constellation Connecting Lines Tracing Star-to-Star */}
                        {CANCER_LINES.map((edge, idx) => {
                          const a = STAR_MAP[edge.from];
                          const b = STAR_MAP[edge.to];
                          if (!a || !b) return null;
                          return (
                            <motion.line
                              key={edge.id}
                              x1={a.x}
                              y1={a.y}
                              x2={b.x}
                              y2={b.y}
                              stroke="currentColor"
                              strokeWidth={edge.secondary ? 1.0 : 1.35}
                              strokeDasharray={edge.secondary ? "3 4" : undefined}
                              className="text-brand-primary/80 dark:text-white/75"
                              initial={{ pathLength: 0, opacity: 0 }}
                              animate={{
                                pathLength: 1,
                                opacity: edge.secondary ? 0.52 : 0.88,
                              }}
                              transition={{
                                duration: 0.46,
                                delay: 0.26 + idx * 0.11,
                                ease: CINEMATIC_EASE,
                              }}
                            />
                          );
                        })}

                        {/* Luminous Starlight Pulse Traveling Along Cancer Spine (ι -> γ -> δ -> β) */}
                        <motion.circle
                          cx="0"
                          cy="0"
                          r="2.5"
                          fill="currentColor"
                          className="text-brand-primary dark:text-white"
                          initial={{ x: 168, y: 34, opacity: 0 }}
                          animate={{
                            x: [168, 176, 172, 264],
                            y: [34, 98, 142, 222],
                            opacity: [0, 1, 1, 0],
                          }}
                          transition={{
                            duration: 0.95,
                            delay: 0.58,
                            times: [0, 0.28, 0.52, 1],
                            ease: CINEMATIC_EASE,
                          }}
                        />

                        {/* M44 Praesepe (Beehive Cluster) Twinkling Stars */}
                        <g>
                          {PRAESEPE_CLUSTER.map((dot, idx) => (
                            <motion.circle
                              key={`intro-m44-${idx}`}
                              cx={dot.x}
                              cy={dot.y}
                              r={dot.r * 1.05}
                              fill="currentColor"
                              className="text-brand-primary/85 dark:text-white/90"
                              style={{ transformBox: "fill-box", transformOrigin: "center" }}
                              initial={{ opacity: 0, scale: 0 }}
                              animate={{
                                opacity: [0, 1, 0.65],
                                scale: [0, 1.35, 1],
                              }}
                              transition={{
                                duration: 0.48,
                                delay: 0.55 + idx * 0.038,
                                ease: SMOOTH_EASE,
                              }}
                            />
                          ))}
                        </g>

                        {/* Primary Cancer Stars Igniting Sequentially with Diffraction Spikes */}
                        {CANCER_STARS.map((star, idx) => {
                          const isBright =
                            star.id === "beta" ||
                            star.id === "delta" ||
                            star.id === "iota" ||
                            star.id === "alpha";
                          const starDelay = 0.08 + idx * 0.07;

                          return (
                            <g key={star.id}>
                              {/* Soft Radiance Aura */}
                              <motion.circle
                                cx={star.x}
                                cy={star.y}
                                r={star.radius * 4.4}
                                fill={`url(#${starGlowGradId})`}
                                className="text-brand-primary dark:text-white"
                                style={{ transformBox: "fill-box", transformOrigin: "center" }}
                                initial={{ opacity: 0, scale: 0.3 }}
                                animate={{
                                  opacity: star.id === "beta" ? 0.85 : 0.48,
                                  scale: 1,
                                }}
                                transition={{
                                  duration: 0.5,
                                  delay: starDelay,
                                  ease: SMOOTH_EASE,
                                }}
                              />

                              {/* Expanding Star Ignition Ripple */}
                              <motion.circle
                                cx={star.x}
                                cy={star.y}
                                r={star.radius * 3.8}
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="0.7"
                                className="text-brand-primary/65 dark:text-white/60"
                                style={{ transformBox: "fill-box", transformOrigin: "center" }}
                                initial={{ opacity: 0, scale: 0.4 }}
                                animate={{
                                  opacity: [0, 0.75, 0],
                                  scale: [0.4, 1.55, 1.9],
                                }}
                                transition={{
                                  duration: 0.72,
                                  delay: starDelay + 0.04,
                                  ease: CINEMATIC_EASE,
                                }}
                              />

                              {/* 4-Point Diffraction Spikes */}
                              {isBright && (
                                <motion.g
                                  stroke="currentColor"
                                  strokeWidth={star.id === "beta" ? "0.85" : "0.6"}
                                  className="text-brand-primary/80 dark:text-white/85"
                                  style={{ transformBox: "fill-box", transformOrigin: "center" }}
                                  initial={{ opacity: 0, scale: 0 }}
                                  animate={{
                                    opacity: [0, 0.95, 0.75],
                                    scale: [0, 1.25, 1],
                                  }}
                                  transition={{
                                    duration: 0.48,
                                    delay: starDelay + 0.05,
                                    ease: SMOOTH_EASE,
                                  }}
                                >
                                  <line
                                    x1={star.x - star.radius * 3.0}
                                    y1={star.y}
                                    x2={star.x + star.radius * 3.0}
                                    y2={star.y}
                                  />
                                  <line
                                    x1={star.x}
                                    y1={star.y - star.radius * 3.0}
                                    x2={star.x}
                                    y2={star.y + star.radius * 3.0}
                                  />
                                </motion.g>
                              )}

                              {/* Star Core Ignition */}
                              <motion.circle
                                cx={star.x}
                                cy={star.y}
                                r={star.radius * 0.92}
                                fill="currentColor"
                                className="text-brand-primary dark:text-white"
                                style={{ transformBox: "fill-box", transformOrigin: "center" }}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{
                                  opacity: 1,
                                  scale: [0, 1.45, 1],
                                }}
                                transition={{
                                  duration: 0.42,
                                  delay: starDelay,
                                  ease: SMOOTH_EASE,
                                }}
                              />

                              {/* Bayer Designation Label */}
                              <motion.text
                                x={star.id === "alpha" ? star.x - 9 : star.x + 9}
                                y={star.y + 3}
                                textAnchor={star.id === "alpha" ? "end" : "start"}
                                className="fill-brand-muted text-[8.5px] font-mono"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 0.85 }}
                                transition={{
                                  duration: 0.38,
                                  delay: starDelay + 0.38,
                                }}
                              >
                                {star.bayer}
                              </motion.text>
                            </g>
                          );
                        })}

                        {/* Shooting Star Gliding Across Upper Constellation Sky */}
                        <motion.line
                          x1="286"
                          y1="26"
                          x2="232"
                          y2="62"
                          stroke={`url(#${meteorGradId})`}
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          className="text-brand-primary dark:text-white"
                          initial={{ x: 45, y: -30, opacity: 0 }}
                          animate={{
                            x: [45, -90],
                            y: [-30, 60],
                            opacity: [0, 0.95, 0],
                          }}
                          transition={{
                            duration: 0.72,
                            delay: 0.96,
                            ease: CINEMATIC_EASE,
                          }}
                        />
                      </svg>
                    </div>

                    {/* Astronomical Observatory Stamp & Specular Divider */}
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.72, ease: SMOOTH_EASE }}
                      className="mt-1 flex flex-wrap items-center justify-center gap-2 text-[10px] sm:text-[11px] font-mono tracking-[0.22em] uppercase text-brand-secondaryText"
                    >
                      <span className="text-brand-text font-semibold">♋ Cancer</span>
                      <span className="text-brand-muted">•</span>
                      <span>M44 Praesepe</span>
                      <span className="hidden sm:inline text-brand-muted">• 08h 38m +19°</span>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Editorial Footer + Synchronized Progress + 4-Act Step Dots */}
            <div className="relative z-10 max-w-6xl mx-auto w-full space-y-3">
              {/* Minimal Sequence Step Dots */}
              <div className="flex items-center justify-center gap-2">
                {SEQUENCE_STEPS.map((item, idx) => {
                  const isActive = idx === activeStepIndex;
                  const isPast = idx < activeStepIndex;
                  return (
                    <span
                      key={item.id}
                      className={`h-1 rounded-full transition-all duration-300 ${
                        isActive
                          ? "w-6 bg-brand-primary"
                          : isPast
                          ? "w-2 bg-brand-primary/55"
                          : "w-1.5 bg-brand-border"
                      }`}
                    />
                  );
                })}
              </div>

              <div className="h-px w-full bg-brand-border/60 overflow-hidden rounded-full">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: ENTRANCE_HOLD_MS / 1000,
                    ease: "linear",
                  }}
                  className="h-full w-full origin-left bg-gradient-to-r from-[var(--brand-accent)] via-[var(--brand-primary)] to-[var(--brand-primary)] opacity-75"
                />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.15, ease: SMOOTH_EASE }}
                className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] font-mono tracking-[0.2em] uppercase text-brand-muted"
              >
                <span>Systems Architecture • IT Education</span>
                <span>
                  Press <span className="text-brand-text">Esc</span> or click Enter
                </span>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
