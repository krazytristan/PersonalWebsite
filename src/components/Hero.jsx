import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaFacebookF } from "react-icons/fa";
import { sounds } from "../utils/audio";
import { MagneticButton } from "./MotionPrimitives";
import HeroArchitecturalOrb from "./motion/HeroArchitecturalOrb";

const HERO_PLAYED_KEY = "tjc_hero_entrance_played";

const nameLines = [
  { text: "TRISTAN", weight: "font-extrabold text-brand-text" },
  { text: "JORGE", weight: "font-light text-brand-muted" },
  { text: "CUARTERO", weight: "font-black text-brand-text", hasDot: true },
];

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/krazytristan",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/tristan-jorge-cuartero/",
    icon: FaLinkedinIn,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61580976757488",
    icon: FaFacebookF,
  },
  {
    label: "Email",
    href: "mailto:trstnjorge@gmail.com",
    icon: Mail,
  },
];

export default function Hero({ onResume }) {
  const reduceMotion = useReducedMotion();
  const [shouldAnimateEntrance] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return !window.sessionStorage.getItem(HERO_PLAYED_KEY);
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.sessionStorage.setItem(HERO_PLAYED_KEY, "1");
    } catch {
      // ignore storage errors
    }
  }, []);

  const { scrollY } = useScroll();
  const bgParallaxY = useTransform(scrollY, [0, 600], [0, 60]);

  const animateEntrance = shouldAnimateEntrance && !reduceMotion;

  const handleResume = () => {
    sounds.playClick();
    if (onResume) {
      onResume();
    } else {
      window.open("/resume.pdf", "_blank");
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-24 sm:pt-28 pb-7 sm:pb-10 overflow-hidden bg-brand-bg text-brand-text transition-colors"
    >
      {/* Fine Technical Blueprint Grid */}
      <div className="absolute inset-0 bg-grid-pattern mask-radial pointer-events-none opacity-45" />

      {/* Subtle Atmospheric Radial Lighting */}
      <motion.div
        style={reduceMotion ? undefined : { y: bgParallaxY }}
        initial={animateEntrance ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute -top-32 left-[12%] w-[520px] h-[520px] rounded-full blur-[150px]"
          style={{ background: "rgba(var(--brand-primary-rgb), 0.14)" }}
        />
        <div
          className="absolute bottom-[-12%] right-[8%] w-[460px] h-[460px] rounded-full blur-[150px]"
          style={{ background: "rgba(var(--brand-accent-rgb), 0.11)" }}
        />
      </motion.div>

      <div className="noise-overlay" />

      {/* ================= ASYMMETRICAL TWO-COLUMN HERO COMPOSITION ================= */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full my-auto py-4 sm:py-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT COLUMN: Editorial Typography & Introduction */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Availability & Role Status Indicator */}
            <motion.div
              initial={animateEntrance ? { opacity: 0, y: 10 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 sm:mb-6 inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-brand-card border border-brand-border text-[11px] sm:text-xs font-mono tracking-[0.14em] uppercase text-brand-muted"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Available for Systems &amp; Academic Collaboration</span>
            </motion.div>

            {/* Portrait + Personal Intro Row */}
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden border border-brand-border bg-brand-card shrink-0 shadow-md">
                <img
                  src="/images/portratit.png"
                  alt="Tristan Jorge Cuartero"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="text-xs sm:text-sm font-mono tracking-[0.14em] uppercase text-brand-primary font-semibold">
                Computer Science Professional | Software Developer | IT Educator
              </div>
            </div>

            {/* Oversized Editorial Name Composition */}
            <h1
              aria-label="Tristan Jorge Cuartero"
              className="w-full text-[clamp(2.75rem,7vw,6.15rem)] leading-[0.9] tracking-[-0.04em] uppercase select-none"
            >
              {nameLines.map((line, idx) => (
                <span key={line.text} className="block overflow-hidden pb-1">
                  <motion.span
                    initial={animateEntrance ? { y: "105%", opacity: 0 } : false}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.15 + idx * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`inline-block ${line.weight}`}
                  >
                    {line.text}
                    {line.hasDot && (
                      <span className="gradient-brand">.</span>
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Supporting Description */}
            <motion.p
              initial={animateEntrance ? { opacity: 0, y: 16 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-sm sm:text-base md:text-lg text-brand-muted leading-relaxed font-normal"
            >
              Designing and engineering resilient digital platforms, academic technology systems, and human-centered software solutions—while mentoring future developers in higher education.
            </motion.p>

            {/* Staggered Magnetic CTA Buttons */}
            <motion.div
              initial={animateEntrance ? { opacity: 0, y: 14 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto"
            >
              <MagneticButton
                href="#projects"
                onClick={() => sounds.playClick()}
                className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full bg-brand-text text-brand-bg hover:bg-brand-primary hover:text-white font-mono font-bold text-xs tracking-[0.14em] uppercase transition-colors duration-300 group shadow-lg"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </MagneticButton>

              <MagneticButton
                type="button"
                onClick={handleResume}
                className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full border border-brand-border bg-brand-card hover:border-brand-primary text-brand-text font-mono font-semibold text-xs tracking-[0.14em] uppercase transition-all duration-300 group"
              >
                <Download className="w-4 h-4 text-brand-primary" />
                <span>Download Resume</span>
              </MagneticButton>
            </motion.div>

            {/* Social Links (GitHub, LinkedIn, Facebook, Email) */}
            <motion.div
              initial={animateEntrance ? { opacity: 0, y: 10 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.72 }}
              className="mt-7 flex items-center gap-2.5"
            >
              {SOCIAL_LINKS.map((item) => {
                const Icon = item.icon;
                const isMail = item.href.startsWith("mailto:");
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={isMail ? undefined : "_blank"}
                    rel={isMail ? undefined : "noopener noreferrer"}
                    aria-label={item.label}
                    title={item.label}
                    onClick={() => sounds.playClick()}
                    className="w-9 h-9 rounded-full border border-brand-border bg-brand-card hover:border-brand-primary text-brand-muted hover:text-brand-primary flex items-center justify-center transition"
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </a>
                );
              })}
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Futuristic 3D Visual Centerpiece */}
          <div className="lg:col-span-5 flex items-center justify-center pt-2 lg:pt-0">
            <HeroArchitecturalOrb />
          </div>
        </div>
      </div>

      {/* ================= MINIMAL BOTTOM BAR ================= */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full flex items-end justify-between gap-4 pt-6 border-t border-brand-border">
        <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-mono tracking-[0.16em] uppercase text-brand-muted">
          <MapPin className="w-3.5 h-3.5 text-brand-primary shrink-0" />
          <span>Lipa City, Batangas, PH • Systems &amp; Academic Engineering</span>
        </div>

        <a
          href="#about"
          aria-label="Scroll to About section"
          className="hidden sm:inline-flex items-center gap-3 text-[10px] font-mono tracking-[0.24em] uppercase text-brand-muted hover:text-brand-text transition group"
        >
          <span>Scroll</span>
          <span className="relative w-12 h-px bg-brand-border overflow-hidden">
            <motion.span
              animate={reduceMotion ? undefined : { x: ["-100%", "100%"] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-violet-400 to-transparent"
            />
          </span>
        </a>
      </div>
    </section>
  );
}
