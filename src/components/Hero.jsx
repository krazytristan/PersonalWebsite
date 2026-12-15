import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Download, Mail, MapPin, MessageSquare } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaFacebookF } from "react-icons/fa";
import { sounds } from "../utils/audio";
import { MagneticButton } from "./MotionPrimitives";
import Portrait3DCard from "./motion/Portrait3DCard";

const HERO_PLAYED_KEY = "tjc_hero_entrance_played";

const NAME_LINES = [
  { text: "TRISTAN", weight: "font-extrabold text-brand-text" },
  { text: "JORGE", weight: "font-light text-brand-secondaryText" },
  { text: "CUARTERO", weight: "font-black text-brand-text", hasDot: true },
];

const ROTATING_ROLES = [
  "Systems Architect",
  "Full-Stack Engineer",
  "IT Educator — AMACC Lipa",
  "Software Developer",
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
  const [roleIndex, setRoleIndex] = useState(0);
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

  useEffect(() => {
    if (reduceMotion) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  const { scrollY } = useScroll();
  const bgParallaxY = useTransform(scrollY, [0, 600], [0, 65]);
  const portraitParallaxY = useTransform(scrollY, [0, 600], [0, -28]);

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
      className="relative min-h-screen flex flex-col justify-between pt-24 sm:pt-28 pb-7 sm:pb-10 overflow-hidden bg-transparent text-brand-text transition-colors"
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
          className="absolute -top-32 left-[10%] w-[540px] h-[540px] rounded-full blur-[160px]"
          style={{ background: "rgba(var(--brand-primary-rgb), 0.16)" }}
        />
        <div
          className="absolute bottom-[-12%] right-[6%] w-[480px] h-[480px] rounded-full blur-[155px]"
          style={{ background: "rgba(var(--brand-accent-rgb), 0.13)" }}
        />
      </motion.div>

      <div className="noise-overlay" />

      {/* ================= ASYMMETRICAL TWO-COLUMN HERO COMPOSITION ================= */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full my-auto py-4 sm:py-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT COLUMN: Professional Introduction */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Availability Status Indicator */}
            <motion.div
              initial={animateEntrance ? { opacity: 0, y: 10 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-subtle text-[11px] sm:text-xs font-mono tracking-[0.14em] uppercase text-brand-secondaryText"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Available for Systems &amp; Academic Collaboration</span>
            </motion.div>

            {/* Professional Greeting + Rotating Role Title */}
            <motion.div
              initial={animateEntrance ? { opacity: 0, y: 10 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mb-3 flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-mono tracking-[0.12em] uppercase"
            >
              <span className="text-brand-muted">Hello, I&apos;m</span>
              <span className="text-brand-border">/</span>
              <span className="relative inline-flex items-center min-h-[1.35rem] text-brand-primary font-semibold">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ROTATING_ROLES[roleIndex]}
                    initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {ROTATING_ROLES[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.div>

            {/* Oversized Editorial Name Typography */}
            <h1
              aria-label="Tristan Jorge Cuartero"
              className="w-full text-[clamp(2.7rem,6.9vw,6rem)] leading-[0.9] tracking-[-0.04em] uppercase select-none"
            >
              {NAME_LINES.map((line, idx) => (
                <span key={line.text} className="block overflow-hidden pb-1">
                  <motion.span
                    initial={animateEntrance ? { y: "105%", opacity: 0 } : false}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.16 + idx * 0.09,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`inline-block ${line.weight}`}
                  >
                    {line.text}
                    {line.hasDot && <span className="gradient-brand">.</span>}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Supporting Introduction */}
            <motion.p
              initial={animateEntrance ? { opacity: 0, y: 14 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-sm sm:text-base md:text-lg text-brand-secondaryText leading-relaxed font-normal"
            >
              Computer Science graduate, IT Educator at AMA Computer College – Lipa, and software developer crafting resilient digital platforms, academic systems, and human-centered web applications.
            </motion.p>

            {/* Staggered Primary & Secondary CTA Buttons */}
            <motion.div
              initial={animateEntrance ? { opacity: 0, y: 14 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5 w-full sm:w-auto"
            >
              <MagneticButton
                href="#projects"
                onClick={() => sounds.playClick()}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-cyan)] text-brand-onPrimary font-mono font-bold text-xs tracking-[0.14em] uppercase shadow-[0_12px_32px_-8px_rgba(var(--brand-primary-rgb),0.35)] hover:shadow-[0_16px_38px_-6px_rgba(var(--brand-primary-rgb),0.45)] hover:-translate-y-0.5 transition-all duration-300 group"
              >
                <span>View My Projects</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                onClick={() => sounds.playClick()}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full glass-subtle hover:border-brand-primary/60 text-brand-text font-mono font-semibold text-xs tracking-[0.14em] uppercase transition-all duration-300 group"
              >
                <MessageSquare className="w-3.5 h-3.5 text-brand-primary" />
                <span>Contact Me</span>
              </MagneticButton>

              <button
                type="button"
                onClick={handleResume}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono font-semibold text-brand-muted hover:text-brand-primary transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary rounded-lg"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Resume</span>
              </button>
            </motion.div>

            {/* Social Media Links */}
            <motion.div
              initial={animateEntrance ? { opacity: 0, y: 10 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.66 }}
              className="mt-7 flex items-center gap-2.5"
            >
              {SOCIAL_LINKS.map((item) => {
                const Icon = item.icon;
                const isMail = item.href.startsWith("mailto:");
                return (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    target={isMail ? undefined : "_blank"}
                    rel={isMail ? undefined : "noopener noreferrer"}
                    aria-label={item.label}
                    title={item.label}
                    onClick={() => sounds.playClick()}
                    whileHover={reduceMotion ? undefined : { y: -3, scale: 1.06 }}
                    className="w-9 h-9 rounded-full glass-subtle hover:border-brand-primary/60 text-brand-muted hover:text-brand-primary flex items-center justify-center transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </motion.a>
                );
              })}
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Interactive 3D Floating Portrait Centerpiece */}
          <motion.div
            style={reduceMotion ? undefined : { y: portraitParallaxY }}
            className="lg:col-span-5 flex items-center justify-center pt-4 lg:pt-0"
          >
            <Portrait3DCard entranceDelay={animateEntrance ? 0.25 : 0} />
          </motion.div>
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
              className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[var(--brand-primary)] to-transparent"
            />
          </span>
        </a>
      </div>
    </section>
  );
}
