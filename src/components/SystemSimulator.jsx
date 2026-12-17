import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Palette,
  Sliders,
  Keyboard,
  Terminal,
  Network,
  Code2,
} from "lucide-react";
import { sounds } from "../utils/audio";
import { KineticRule } from "./MotionPrimitives";
import ColorStudioLab from "./lab/ColorStudioLab";
import CssPlaygroundLab from "./lab/CssPlaygroundLab";
import TypingTestLab from "./lab/TypingTestLab";
import InteractiveTerminalLab from "./lab/InteractiveTerminalLab";
import ArchitectureExplorerLab from "./lab/ArchitectureExplorerLab";
import JsPlaygroundLab from "./lab/JsPlaygroundLab";
import SectionWatermark from "./motion/SectionWatermark";

const EXPERIMENTS = [
  {
    id: "color",
    label: "Color Studio",
    code: "EXP-01",
    subtitle: "HEX / RGB / HSL & Gradient Studio",
    icon: Palette,
    component: ColorStudioLab,
  },
  {
    id: "css",
    label: "CSS Playground",
    code: "EXP-02",
    subtitle: "Live Surface & Shadow Inspector",
    icon: Sliders,
    component: CssPlaygroundLab,
  },
  {
    id: "typing",
    label: "Typing Test",
    code: "EXP-03",
    subtitle: "Real-Time WPM & Accuracy Benchmark",
    icon: Keyboard,
    component: TypingTestLab,
  },
  {
    id: "terminal",
    label: "Terminal",
    code: "EXP-04",
    subtitle: "Simulated Portfolio Shell",
    icon: Terminal,
    component: InteractiveTerminalLab,
  },
  {
    id: "architecture",
    label: "Architecture Explorer",
    code: "EXP-05",
    subtitle: "Interactive Node & Flow Diagram",
    icon: Network,
    component: ArchitectureExplorerLab,
  },
  {
    id: "javascript",
    label: "JavaScript Playground",
    code: "EXP-06",
    subtitle: "Safe Isolated Code Demonstrations",
    icon: Code2,
    component: JsPlaygroundLab,
  },
];

export default function SystemSimulator() {
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState("color");

  const activeExperiment =
    EXPERIMENTS.find((e) => e.id === activeId) || EXPERIMENTS[0];
  const ActiveComponent = activeExperiment.component;

  return (
    <section
      id="simulator"
      className="relative py-24 sm:py-32 bg-transparent text-brand-text overflow-hidden border-t border-brand-border"
    >
      <SectionWatermark
        index="02"
        label="DIGITAL LAB"
        sublabel="INTERACTIVE SANDBOX"
        direction="rtl"
      />

      {/* Subtle Ambient Lab Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/4 h-[520px]"
        style={{
          background:
            "radial-gradient(ellipse 62% 52% at 50% 45%, rgba(var(--brand-primary-rgb), 0.065) 0%, rgba(var(--brand-accent-rgb), 0.02) 46%, transparent 76%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* ================= SECTION INTRODUCTION ================= */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-3xl space-y-4">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0.15, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.08 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 text-xs font-mono tracking-[0.22em] uppercase text-brand-primary"
            >
              <KineticRule className="w-8 bg-brand-muted" />
              <span>02 / INTERACTIVE LAB</span>
            </motion.div>

            <motion.h2
              initial={reduceMotion ? false : { opacity: 0.15, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.08 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="text-[clamp(2.25rem,5vw,4.25rem)] font-black tracking-[-0.035em] leading-[0.98] text-brand-text"
            >
              Curiosity Meets{" "}
              <span className="gradient-brand editorial-cursive">
                Creation.
              </span>
            </motion.h2>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0.15, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.08 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-brand-muted leading-relaxed max-w-2xl"
            >
              A space where ideas become experiments. Explore interactive experiences, discover how things work, and experience technology beyond the{" "}
              <span className="editorial-cursive text-brand-text">screen.</span>
            </motion.p>
          </div>

          {/* Animated Status Indicator */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0.15, y: 12, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.08 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduceMotion ? undefined : { y: -2 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-subtle text-xs font-mono tracking-widest uppercase text-brand-text w-fit shrink-0"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span>DIGITAL LAB — ONLINE</span>
          </motion.div>
        </div>

        {/* ================= CENTRAL SANDBOX WORKSPACE ================= */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0.18, y: 20, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.06 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl glass-card shadow-2xl overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--brand-primary)]/40 to-transparent z-10"
          />
          {/* Top Lab Toolbar */}
          <div className="px-5 py-3.5 bg-brand-surface border-b border-brand-border flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-mono text-brand-muted">
              <span className="text-brand-primary font-bold">THE DIGITAL LAB</span>
              <span className="text-brand-border">/</span>
              <span>EXPERIMENT. INTERACT. CREATE.</span>
            </div>
            <div className="text-[11px] font-mono text-brand-muted">
              {activeExperiment.code} • {activeExperiment.subtitle}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 min-w-0 w-full">
            {/* Left Experiment Navigation Panel (Responsive Grid on Mobile/Tablet, Vertical Stack on Desktop) */}
            <aside className="lg:col-span-3 min-w-0 w-full border-b lg:border-b-0 lg:border-r border-brand-border bg-brand-surface p-3 sm:p-4">
              <div className="hidden lg:block px-3 pb-2 text-[10px] font-mono uppercase tracking-widest text-brand-muted">
                Experiments ({EXPERIMENTS.length})
              </div>

              <nav
                aria-label="Digital Lab Experiments"
                className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-col gap-1.5 w-full"
              >
                {EXPERIMENTS.map((exp, idx) => {
                  const Icon = exp.icon;
                  const isActive = activeId === exp.id;
                  return (
                    <motion.button
                      key={exp.id}
                      type="button"
                      initial={reduceMotion ? false : { opacity: 0.25, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: false, amount: 0.1 }}
                      transition={{ duration: 0.32, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={reduceMotion ? undefined : { x: 2 }}
                      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                      onClick={() => {
                        sounds.playClick();
                        setActiveId(exp.id);
                      }}
                      className={`relative flex items-center gap-2 sm:gap-3 px-2.5 sm:px-3.5 py-2 sm:py-2.5 rounded-xl text-left text-[11px] sm:text-xs font-medium transition-colors min-w-0 w-full ${
                        isActive
                          ? "text-brand-text"
                          : "text-brand-muted hover:text-brand-text hover:bg-brand-subtle"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="digital-lab-tab"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-xl bg-brand-primary/12 border border-brand-primary/35 -z-0"
                        />
                      )}
                      <Icon
                        className={`relative z-10 w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${
                          isActive ? "text-brand-primary" : "text-brand-muted"
                        }`}
                      />
                      <div className="relative z-10 min-w-0">
                        <div className="truncate font-semibold">{exp.label}</div>
                        <div className="hidden lg:block text-[10px] font-mono text-brand-muted truncate">
                          {exp.code}
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </nav>
            </aside>

            {/* Main Interaction & Output Area */}
            <div className="lg:col-span-9 min-w-0 w-full p-4 sm:p-7 lg:p-8 min-h-[380px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeId}
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="min-w-0 w-full"
                >
                  <ActiveComponent />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
