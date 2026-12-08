import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ArrowRight, MapPin } from "lucide-react";
import { sounds } from "../utils/audio";
import { MagneticButton } from "./MotionPrimitives";
import HeroArchitecturalOrb from "./motion/HeroArchitecturalOrb";

const HERO_PLAYED_KEY = "tjc_hero_entrance_played";

const disciplines = [
  "SYSTEMS ARCHITECTURE",
  "FULL-STACK DEVELOPMENT",
  "SOFTWARE ENGINEERING",
  "TECHNOLOGY EDUCATION",
];

const nameLines = [
  { text: "TRISTAN", weight: "font-extrabold text-[#F5F4F0]" },
  { text: "JORGE", weight: "font-light text-zinc-400" },
  { text: "CUARTERO", weight: "font-black text-[#F5F4F0]", hasDot: true },
];

export default function Hero() {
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

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-24 sm:pt-28 pb-7 sm:pb-10 overflow-hidden bg-[#070709] text-[#F5F4F0]"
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
          style={{ background: "rgba(139, 92, 246, 0.13)" }}
        />
        <div
          className="absolute bottom-[-12%] right-[8%] w-[460px] h-[460px] rounded-full blur-[150px]"
          style={{ background: "rgba(59, 130, 246, 0.1)" }}
        />
      </motion.div>

      <div className="noise-overlay" />

      {/* ================= ASYMMETRICAL TWO-COLUMN HERO COMPOSITION ================= */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full my-auto py-4 sm:py-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT COLUMN: Editorial Typography & Introduction */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Small Identity Label */}
            <motion.div
              initial={animateEntrance ? { opacity: 0, y: 10 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 sm:mb-6 inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-mono tracking-[0.2em] uppercase text-zinc-400"
            >
              <span className="w-2 h-2 rounded-full bg-violet-400" />
              <span>Systems Architect | Full-Stack Engineer | IT Educator</span>
            </motion.div>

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
                      <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                        .
                      </span>
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Professional Headline & Supporting Text */}
            <motion.div
              initial={animateEntrance ? { opacity: 0, y: 16 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 sm:mt-8 max-w-xl space-y-3"
            >
              <h2 className="text-lg sm:text-xl md:text-2xl font-semibold tracking-tight text-zinc-100">
                Engineering Ideas Into Digital Experiences.
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-normal">
                I design and build intelligent digital systems, meaningful software solutions, and modern experiences through technology and creativity.
              </p>
            </motion.div>

            {/* Core Disciplines Strip */}
            <motion.div
              initial={animateEntrance ? { opacity: 0, y: 12 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] sm:text-[11px] font-mono tracking-[0.16em] text-zinc-400 uppercase"
            >
              {disciplines.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-3">
                  <span>{item}</span>
                  {idx < disciplines.length - 1 && (
                    <span className="text-zinc-700" aria-hidden="true">
                      /
                    </span>
                  )}
                </span>
              ))}
            </motion.div>

            {/* Staggered Magnetic CTA Buttons */}
            <motion.div
              initial={animateEntrance ? { opacity: 0, y: 14 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.68, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto"
            >
              <MagneticButton
                href="#projects"
                onClick={() => sounds.playClick()}
                className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full bg-[#F5F4F0] text-[#070709] hover:bg-violet-400 hover:text-white font-mono font-bold text-xs tracking-[0.14em] uppercase transition-colors duration-300 group shadow-lg"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                onClick={() => sounds.playClick()}
                className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full border border-white/15 bg-white/[0.03] hover:border-violet-400/60 hover:bg-white/[0.06] text-[#F5F4F0] font-mono font-semibold text-xs tracking-[0.14em] uppercase transition-all duration-300 group"
              >
                <span>Let&apos;s Connect</span>
                <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-violet-400 group-hover:translate-x-1 transition-all" />
              </MagneticButton>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Futuristic 3D Visual Centerpiece */}
          <div className="lg:col-span-5 flex items-center justify-center pt-2 lg:pt-0">
            <HeroArchitecturalOrb />
          </div>
        </div>
      </div>

      {/* ================= MINIMAL BOTTOM BAR ================= */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full flex items-end justify-between gap-4 pt-6 border-t border-white/[0.06]">
        {/* Bottom-Left Location / Availability */}
        <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-mono tracking-[0.16em] uppercase text-zinc-500">
          <MapPin className="w-3.5 h-3.5 text-violet-400 shrink-0" />
          <span>Lipa City, Batangas, PH • Systems &amp; Academic Engineering</span>
        </div>

        {/* Bottom-Right Minimal Scroll Indicator */}
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="hidden sm:inline-flex items-center gap-3 text-[10px] font-mono tracking-[0.24em] uppercase text-zinc-500 hover:text-zinc-200 transition group"
        >
          <span>Scroll</span>
          <span className="relative w-12 h-px bg-white/15 overflow-hidden">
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
