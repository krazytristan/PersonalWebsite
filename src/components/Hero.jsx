import { useEffect, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Download, Mail, MessageSquare } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaFacebookF } from "react-icons/fa";
import { sounds } from "../utils/audio";
import { MagneticButton } from "./MotionPrimitives";
import Portrait3DCard from "./motion/Portrait3DCard";
import TechOrbit3DCarousel from "./motion/TechOrbit3DCarousel";

const HERO_PLAYED_KEY = "tjc_hero_entrance_played";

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
  const portraitParallaxY = useTransform(scrollY, [0, 600], [0, -32]);
  const textParallaxY = useTransform(scrollY, [0, 600], [0, 20]);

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
      className="relative h-screen min-h-[640px] max-h-[1080px] flex flex-col justify-end pt-16 sm:pt-20 pb-5 sm:pb-7 overflow-hidden bg-transparent text-brand-text transition-colors"
    >
      {/* Editorial Studio Radial Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(var(--brand-primary-rgb), 0.12) 0%, rgba(var(--brand-accent-rgb), 0.05) 38%, transparent 74%)",
        }}
      />

      {/* Subtle Film Grain Texture */}
      <div className="noise-overlay opacity-[0.045]" />

      {/* ================= LAYER 0.5: 3D TECH ICONS CAROUSEL BEHIND PORTRAIT ================= */}
      <div className="absolute inset-x-0 top-12 bottom-16 z-[5] pointer-events-none">
        <TechOrbit3DCarousel />
      </div>

      {/* ================= LAYER 1: FULL-HEIGHT CENTERED PORTRAIT ================= */}
      <motion.div
        style={reduceMotion ? undefined : { y: portraitParallaxY }}
        className="absolute inset-x-0 top-10 sm:top-12 bottom-0 z-10 flex items-end justify-center pointer-events-auto"
      >
        <Portrait3DCard entranceDelay={animateEntrance ? 0.12 : 0} />
      </motion.div>

      {/* ================= LAYER 2: FOREGROUND OVERLAPPING TYPOGRAPHY & CTAs ================= */}
      <div className="relative z-20 max-w-6xl mx-auto px-5 sm:px-8 w-full flex flex-col items-center text-center pointer-events-none">
        {/* Oversized Display Wordmark Overlapping Chest */}
        <motion.div
          style={reduceMotion ? undefined : { y: textParallaxY }}
          initial={animateEntrance ? { opacity: 0, y: 18 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.25,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative text-center select-none"
        >
          <div className="relative inline-block">
            <h1
              aria-label="Tristan Jorge Cuartero"
              className="text-[clamp(3.35rem,12vw,10.5rem)] font-black leading-[0.84] tracking-[-0.045em] uppercase text-brand-text drop-shadow-[0_14px_34px_rgba(0,0,0,0.55)]"
            >
              TRISTAN
              <span className="text-brand-text">,</span>
            </h1>

            {/* Editorial Script/Serif Signature Tucked Below Right */}
            <motion.span
              initial={animateEntrance ? { opacity: 0, x: -10 } : false}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
              className="block sm:absolute sm:right-6 md:right-10 sm:-bottom-6 md:-bottom-8 text-[clamp(1.75rem,4vw,3.35rem)] italic font-semibold tracking-normal text-brand-text/95 drop-shadow-[0_6px_18px_rgba(0,0,0,0.6)]"
            >
              Jorge Cuartero
            </motion.span>
          </div>
        </motion.div>

        {/* Centered Role Caption */}
        <motion.div
          initial={animateEntrance ? { opacity: 0, y: 10 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 sm:mt-10 text-center space-y-1"
        >
          <div className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.22em] uppercase text-brand-text">
            IT EDUCATOR
          </div>
          <div className="text-[11px] sm:text-xs font-mono tracking-[0.22em] uppercase text-brand-secondaryText">
            &amp; SOFTWARE DEVELOPER
          </div>
        </motion.div>

        {/* Clean Bottom Action Cluster */}
        <motion.div
          initial={animateEntrance ? { opacity: 0, y: 12 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto mt-5 sm:mt-6 mb-5 flex flex-wrap items-center justify-center gap-3"
        >
          <MagneticButton
            href="#projects"
            onClick={() => sounds.playClick()}
            className="btn-mono-primary inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-mono font-bold text-[11px] tracking-[0.14em] uppercase shadow-lg group"
          >
            <span>Explore My Work</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </MagneticButton>

          <MagneticButton
            href="#contact"
            onClick={() => sounds.playClick()}
            className="btn-mono-outline inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full glass-subtle font-mono font-semibold text-[11px] tracking-[0.14em] uppercase group"
          >
            <MessageSquare className="w-3.5 h-3.5 text-brand-primary" />
            <span>Get In Touch</span>
          </MagneticButton>

          <button
            type="button"
            onClick={handleResume}
            className="btn-mono-ghost inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-[11px] font-mono font-semibold"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>
        </motion.div>
      </div>

      {/* ================= MINIMAL BOTTOM BAR ================= */}
      <div className="relative z-20 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full flex items-center justify-between gap-4 pt-4 border-t border-brand-border">
        <div className="flex items-center gap-2">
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
                className="w-8 h-8 rounded-full glass-subtle hover:border-brand-primary/60 text-brand-muted hover:text-brand-text flex items-center justify-center transition-colors"
              >
                <Icon className="w-3.5 h-3.5" />
              </a>
            );
          })}
        </div>

        <a
          href="#about"
          aria-label="Scroll to About section"
          className="inline-flex items-center gap-3 text-[10px] font-mono tracking-[0.24em] uppercase text-brand-muted hover:text-brand-text transition group"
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
