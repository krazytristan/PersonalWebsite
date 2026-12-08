import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Layers,
  Cpu,
  ShieldCheck,
  Zap,
  GraduationCap,
  Sparkles,
  ArrowRight,
  Database,
  Globe,
  Terminal,
  Code2,
  Users,
  Award,
  BookOpen,
  MapPin,
  Radio,
} from "lucide-react";
import Timeline from "./ui/Timeline";
import { sounds } from "../utils/audio";
import { ScrollReveal, SpotlightCard } from "./MotionPrimitives";

function AnimatedCounter({ target, suffix = "+" }) {
  const reduceMotion = useReducedMotion();
  const [val, setVal] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    if (reduceMotion) {
      setVal(target);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const start = performance.now();
        const duration = 1400;
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setVal(Math.round(eased * target));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        obs.disconnect();
      },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target, reduceMotion]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

const principles = [
  {
    icon: Zap,
    title: "Clarity Over Complexity",
    tag: "Design Axiom",
    desc: "A system shouldn't demand cognitive strain. When domain logic is decoupled cleanly, interfaces naturally feel obvious, fast, and frictionless.",
  },
  {
    icon: ShieldCheck,
    title: "Fault-Tolerant by Default",
    tag: "Resilience Axiom",
    desc: "Hardware disconnects, concurrent race conditions, and network packet loss are assumed baseline realities. Systems must self-heal gracefully.",
  },
  {
    icon: GraduationCap,
    title: "Human-First Technology",
    tag: "Purpose Axiom",
    desc: "Engineering exists to elevate human capability — whether replacing tedious paper forms for civic barangay workers or giving students instant lab access.",
  },
];

const pipelineStages = [
  {
    step: "01",
    title: "Edge & Input Layer",
    tech: "ESP32 • Barcode • UI Forms",
    desc: "Capturing real-world sensor streams and citizen requests cleanly at the physical edge.",
    icon: Cpu,
  },
  {
    step: "02",
    title: "API & Business Logic",
    tech: "PHP / Node.js • REST • Middleware",
    desc: "Sanitizing, validating, and applying strict transactional business invariants.",
    icon: Terminal,
  },
  {
    step: "03",
    title: "Data & Storage Core",
    tech: "MySQL • Firebase • ACID Locks",
    desc: "Ensuring persistence, normalized relational integrity, and zero collision records.",
    icon: Database,
  },
  {
    step: "04",
    title: "Reactive Client Layer",
    tech: "React 18 • Tailwind • WebSockets",
    desc: "Delivering real-time feedback, accessibility compliant telemetry, and fluid UX.",
    icon: Globe,
  },
];

const pedagogyStats = [
  { value: "500+", label: "University Students Instructed", icon: Users },
  { value: "10+", label: "Capstone Platforms Mentored", icon: Award },
  { value: "100%", label: "Curriculum Pass Rate", icon: CheckCircle2 },
  { value: "3", label: "Research Publications", icon: BookOpen },
];

function CheckCircle2(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export default function About() {
  const reduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState("architecture"); // "architecture" | "pedagogy"

  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 bg-brand-bg text-brand-text overflow-hidden"
    >
      {/* Background ambient accents */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-brand-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ================= SECTION HEADER ================= */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.span
            initial={!reduceMotion ? { opacity: 0, y: 10 } : false}
            whileInView={!reduceMotion ? { opacity: 1, y: 0 } : false}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold tracking-wider uppercase bg-brand-primary/10 text-brand-primary border border-brand-primary/20 mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Background & Engineering Philosophy
          </motion.span>

          <motion.h2
            initial={!reduceMotion ? { opacity: 0, y: 14 } : false}
            whileInView={!reduceMotion ? { opacity: 1, y: 0 } : false}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-text leading-tight"
          >
            Bridging Architectural Rigor with{" "}
            <span className="gradient-brand">Real-World Usability</span>
          </motion.h2>

          <motion.p
            initial={!reduceMotion ? { opacity: 0, y: 14 } : false}
            whileInView={!reduceMotion ? { opacity: 1, y: 0 } : false}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-5 text-base sm:text-lg text-brand-muted leading-relaxed"
          >
            Operating across higher education and production software engineering — turning complex requirements into dependable platforms built for longevity.
          </motion.p>

          {/* Perspective Switcher with layoutId */}
          <div className="mt-8 inline-flex p-1.5 rounded-full glass-panel border border-brand-border gap-1">
            {[
              { id: "architecture", label: "Systems Architecture View" },
              { id: "pedagogy", label: "Academic & Teaching Impact" },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    sounds.playClick();
                  }}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                    isActive ? "text-white" : "text-brand-muted hover:text-brand-text"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="aboutTabPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] shadow-md shadow-brand-primary/25 -z-10"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ================= ASYMMETRIC BENTO GRID ================= */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Bio & Principles (7 Cols) */}
          <div className="lg:col-span-7 space-y-8">
            <AnimatePresence mode="wait">
              {activeTab === "architecture" ? (
                <motion.div
                  key="architecture-tab"
                  initial={!reduceMotion ? { opacity: 0, y: 12 } : false}
                  animate={{ opacity: 1, y: 0 }}
                  exit={!reduceMotion ? { opacity: 0, y: -12 } : false}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-8"
                >
                  {/* Story Card + Radar Location Widget */}
                  <div className="grid sm:grid-cols-12 gap-4">
                    <SpotlightCard className="sm:col-span-8 p-6 sm:p-7">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl sm:text-2xl font-bold text-brand-text">
                          The Architect’s Mindset
                        </h3>
                        <span className="text-xs font-mono text-brand-primary font-bold">
                          PHILOSOPHY
                        </span>
                      </div>

                      <div className="space-y-4 text-sm sm:text-base text-brand-muted leading-relaxed font-normal max-w-prose">
                        <p>
                          As a Computer Science graduate, IT Educator at AMA Computer College Lipa, and Founder of NEXGEN Technology IT Solutions, my work sits at the intersection of Systems Architecture, Full-Stack Engineering, Academic Technology, and Digital Solutions.
                        </p>
                        <p>
                          In the classroom, I distill complex algorithms and software engineering principles for aspiring developers. In production—whether building civic platforms like the <span className="text-brand-text font-semibold">Barangay Cloud ERP</span> or high-concurrency academic systems like <span className="text-brand-text font-semibold">iLab</span> and <span className="text-brand-text font-semibold">AMATrack</span>—I apply the same standard: software should be clear, resilient, and built for real people.
                        </p>
                      </div>

                      <div className="mt-6 pt-5 border-t border-brand-border flex flex-wrap gap-2">
                        {[
                          "Civic GovTech",
                          "Academic ERPs",
                          "IoT Telemetry",
                          "MySQL ACID",
                          "Curriculum",
                        ].map((item, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium glass-panel border border-brand-border text-brand-text"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </SpotlightCard>

                    {/* Interactive Location & Availability Radar Widget */}
                    <SpotlightCard className="sm:col-span-4 p-5 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[10px] font-mono uppercase tracking-widest text-brand-muted">
                            NODE RADAR
                          </span>
                          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-emerald-400">
                            <Radio className="w-3 h-3 animate-pulse" />
                            ONLINE
                          </span>
                        </div>

                        {/* Editorial Portrait Frame */}
                        <div className="relative h-36 rounded-2xl overflow-hidden border border-brand-border mb-4 group">
                          <img
                            src="/images/BSU_6102.jpg"
                            alt="Tristan Jorge Cuartero — Batangas State University"
                            loading="lazy"
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                          <span className="absolute bottom-2 left-2.5 text-[10px] font-mono text-white/90 uppercase tracking-wider">
                            Lipa / Batangas, PH
                          </span>
                        </div>

                        <div className="text-sm font-bold text-brand-text">
                          Batangas, PH
                        </div>
                        <div className="text-[11px] font-mono text-brand-muted mt-0.5">
                          GMT+8 • Asia/Manila
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-brand-border space-y-2">
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span className="text-brand-muted">Students</span>
                          <span className="font-bold text-brand-primary">
                            <AnimatedCounter target={500} />
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span className="text-brand-muted">Systems</span>
                          <span className="font-bold text-brand-text">
                            <AnimatedCounter target={15} />
                          </span>
                        </div>
                      </div>
                    </SpotlightCard>
                  </div>

                  {/* Architectural Principles (3 Asymmetric Cards) */}
                  <div className="grid sm:grid-cols-3 gap-4">
                    {principles.map((p, i) => {
                      const Icon = p.icon;
                      return (
                        <ScrollReveal key={i} delay={i * 0.08}>
                          <SpotlightCard className="p-5 rounded-2xl h-full flex flex-col justify-between">
                            <div>
                              <div className="w-9 h-9 rounded-xl bg-brand-primary/15 text-brand-primary flex items-center justify-center mb-3 border border-brand-primary/20">
                                <Icon className="w-4 h-4" />
                              </div>
                              <span className="text-[10px] font-mono text-brand-muted uppercase">
                                {p.tag}
                              </span>
                              <h4 className="font-bold text-sm text-brand-text mb-2 mt-1">
                                {p.title}
                              </h4>
                              <p className="text-xs text-brand-muted leading-relaxed">
                                {p.desc}
                              </p>
                            </div>
                          </SpotlightCard>
                        </ScrollReveal>
                      );
                    })}
                  </div>

                  {/* System Pipeline Dataflow Visual */}
                  <SpotlightCard className="p-6 sm:p-8">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h4 className="text-base sm:text-lg font-bold text-brand-text">
                          End-to-End System Pipeline
                        </h4>
                        <p className="text-xs text-brand-muted">
                          How signals transition from physical edge devices to reactive interfaces
                        </p>
                      </div>
                      <span className="hidden sm:inline-flex px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        STANDARD PIPELINE
                      </span>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      {pipelineStages.map((stage, idx) => {
                        const Icon = stage.icon;
                        return (
                          <div
                            key={idx}
                            className="p-4 rounded-xl glass-panel border border-brand-border hover:border-brand-primary/40 transition"
                          >
                            <div className="flex items-center gap-2.5 mb-2">
                              <span className="font-mono text-xs font-bold text-brand-primary">
                                {stage.step}
                              </span>
                              <Icon className="w-4 h-4 text-brand-text" />
                              <h5 className="font-bold text-xs text-brand-text">
                                {stage.title}
                              </h5>
                            </div>
                            <div className="text-[11px] font-mono text-brand-primary mb-1">
                              {stage.tech}
                            </div>
                            <p className="text-xs text-brand-muted">
                              {stage.desc}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </SpotlightCard>
                </motion.div>
              ) : (
                /* Pedagogy Tab */
                <motion.div
                  key="pedagogy-tab"
                  initial={!reduceMotion ? { opacity: 0, y: 12 } : false}
                  animate={{ opacity: 1, y: 0 }}
                  exit={!reduceMotion ? { opacity: 0, y: -12 } : false}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-6"
                >
                  <SpotlightCard className="p-6 sm:p-8">
                    <h3 className="text-xl sm:text-2xl font-bold text-brand-text mb-4">
                      Pedagogy: Empowering Future Engineers
                    </h3>

                    <p className="text-sm sm:text-base text-brand-muted leading-relaxed mb-6 font-normal max-w-prose">
                      Teaching computer science at university level requires moving beyond passive coding tutorials. I emphasize system architecture, defensive edge-case handling, and delivering software for real community stakeholders.
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {pedagogyStats.map((stat, i) => (
                        <div
                          key={i}
                          className="p-4 rounded-2xl glass-panel border border-brand-border text-center hover:border-brand-primary/40 transition"
                        >
                          <div className="text-2xl sm:text-3xl font-extrabold font-mono text-brand-primary mb-1">
                            {stat.value}
                          </div>
                          <div className="text-[11px] font-medium text-brand-muted">
                            {stat.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </SpotlightCard>

                  <SpotlightCard className="p-6 sm:p-8">
                    <h4 className="text-base font-bold text-brand-text mb-3">
                      Coursework & Workshops Delivered
                    </h4>
                    <div className="space-y-3">
                      {[
                        { course: "Web Systems & Development", focus: "React, PHP, RESTful APIs, Session Security" },
                        { course: "Database Management & Modeling", focus: "MySQL, Relational Normalization, Index Tuning" },
                        { course: "Embedded Systems & IoT Networks", focus: "ESP32 C++, Ultrasonic Depth, Firebase Telemetry" },
                        { course: "Campus Journalism Research", focus: "Digital Publishing Rubrics & Action Research" },
                      ].map((item, i) => (
                        <div
                          key={i}
                          className="p-3.5 rounded-xl glass-panel border border-brand-border flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs"
                        >
                          <span className="font-bold text-brand-text">{item.course}</span>
                          <span className="font-mono text-brand-muted">{item.focus}</span>
                        </div>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* RIGHT: Experience & Journey (5 Cols) */}
          <div className="lg:col-span-5">
            <SpotlightCard className="p-6 sm:p-8 sticky top-28">
              <div className="mb-6">
                <span className="text-xs font-mono tracking-widest text-brand-primary uppercase">
                  Career Progression
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-brand-text mt-1">
                  Milestones & Roles
                </h3>
              </div>

              <Timeline />
            </SpotlightCard>
          </div>

        </div>
      </div>
    </section>
  );
}
