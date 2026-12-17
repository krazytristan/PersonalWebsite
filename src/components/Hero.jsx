import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  Command,
  Download,
  Mail,
  MapPin,
  MessageSquare,
  Pause,
  Play,
} from "lucide-react";
import { FaGithub, FaLinkedinIn, FaFacebookF } from "react-icons/fa";
import { getStoredProjects } from "../data/projects";
import { sounds } from "../utils/audio";
import { MagneticButton } from "./MotionPrimitives";
import Portrait3DCard, { HERO_PORTRAITS } from "./motion/Portrait3DCard";
import TechOrbit3DCarousel from "./motion/TechOrbit3DCarousel";

const PORTRAIT_CYCLE_MS = 5500;

const SPECIALIZATIONS = [
  "Scalable Cloud & Web Systems",
  "Academic & Civic Digital Solutions",
  "IoT Hardware & Real-Time Telemetry",
  "CS Instruction & Engineering Mentorship",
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

function formatManilaTime() {
  try {
    return new Intl.DateTimeFormat("en-PH", {
      timeZone: "Asia/Manila",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "GMT+8";
  }
}

export default function Hero({
  onResume,
  onOpenPalette,
  introReady = true,
}) {
  const reduceMotion = useReducedMotion();
  const [specIndex, setSpecIndex] = useState(0);
  const [manilaTime, setManilaTime] = useState(() => formatManilaTime());
  const [portraitIndex, setPortraitIndex] = useState(0);
  const [flashNonce, setFlashNonce] = useState(0);
  const [portraitHovered, setPortraitHovered] = useState(false);
  const [portraitPinned, setPortraitPinned] = useState(false);
  const [deployedCount, setDeployedCount] = useState(
    () => getStoredProjects().length
  );
  const [isCoarse, setIsCoarse] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(pointer: coarse)").matches
      : false
  );

  const portraitMountedRef = useRef(false);
  const pointerRef = useRef({ x: 0, y: 0 });

  const heroMouseX = useMotionValue(0);
  const heroMouseY = useMotionValue(0);
  const smoothHeroX = useSpring(heroMouseX, { stiffness: 110, damping: 24 });
  const smoothHeroY = useSpring(heroMouseY, { stiffness: 110, damping: 24 });

  // Counter-parallax on foreground headline relative to Portrait3DCard
  const fgShiftX = useTransform(smoothHeroX, [-0.5, 0.5], [7, -7]);
  const fgShiftY = useTransform(smoothHeroY, [-0.5, 0.5], [5, -5]);
  const fgRotateX = useTransform(smoothHeroY, [-0.5, 0.5], [-1.8, 1.8]);
  const fgRotateY = useTransform(smoothHeroX, [-0.5, 0.5], [2.2, -2.2]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(pointer: coarse)");
    const update = () => setIsCoarse(mq.matches);
    update();
    if (mq.addEventListener) {
      mq.addEventListener("change", update);
      return () => mq.removeEventListener("change", update);
    }
    mq.addListener(update);
    return () => mq.removeListener(update);
  }, []);

  useEffect(() => {
    const syncProjects = () => setDeployedCount(getStoredProjects().length);
    window.addEventListener("projects-updated", syncProjects);
    return () => window.removeEventListener("projects-updated", syncProjects);
  }, []);

  useEffect(() => {
    if (!portraitMountedRef.current) {
      portraitMountedRef.current = true;
      return;
    }
    setFlashNonce((n) => n + 1);
  }, [portraitIndex]);

  useEffect(() => {
    if (reduceMotion || portraitHovered || portraitPinned || !introReady) return;
    const cycleTimer = window.setInterval(() => {
      setPortraitIndex((prev) => (prev + 1) % HERO_PORTRAITS.length);
    }, PORTRAIT_CYCLE_MS);
    return () => window.clearInterval(cycleTimer);
  }, [reduceMotion, portraitHovered, portraitPinned, introReady]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setManilaTime(formatManilaTime());
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const interval = window.setInterval(() => {
      setSpecIndex((prev) => (prev + 1) % SPECIALIZATIONS.length);
    }, 3400);
    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  const { scrollY } = useScroll();
  const portraitParallaxY = useTransform(scrollY, [0, 600], [0, -34]);
  const portraitParallaxScale = useTransform(scrollY, [0, 700], [1, 0.96]);
  const textParallaxY = useTransform(scrollY, [0, 600], [0, 18]);
  const statusParallaxY = useTransform(scrollY, [0, 320], [0, -14]);
  const statusOpacity = useTransform(scrollY, [0, 260], [1, 0.25]);
  const watermarkTopX = useTransform(scrollY, [0, 700], [0, 26]);
  const watermarkBottomX = useTransform(scrollY, [0, 700], [0, -26]);

  const showContent = introReady || reduceMotion;
  const enable3D = !reduceMotion && !isCoarse;
  const activePortrait =
    HERO_PORTRAITS[portraitIndex % HERO_PORTRAITS.length] || HERO_PORTRAITS[0];

  const handleHeroPointerMove = (e) => {
    if (!enable3D) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = Math.min(0.5, Math.max(-0.5, (e.clientX - rect.left) / rect.width - 0.5));
    const ny = Math.min(0.5, Math.max(-0.5, (e.clientY - rect.top) / rect.height - 0.5));
    heroMouseX.set(nx);
    heroMouseY.set(ny);
    pointerRef.current = { x: nx, y: ny };
  };

  const handleHeroPointerLeave = () => {
    heroMouseX.set(0);
    heroMouseY.set(0);
    pointerRef.current = { x: 0, y: 0 };
  };

  const handleNextPortrait = () => {
    sounds.playClick();
    setPortraitIndex((prev) => (prev + 1) % HERO_PORTRAITS.length);
  };

  const handleResume = () => {
    sounds.playClick();
    if (onResume) {
      onResume();
    } else {
      window.open("/resume.pdf", "_blank");
    }
  };

  const handleOpenPalette = () => {
    sounds.playPop();
    if (onOpenPalette) {
      onOpenPalette();
    } else {
      window.dispatchEvent(new CustomEvent("open-command-palette"));
    }
  };

  const scrollToSection = (id) => {
    sounds.playClick();
    const el = document.getElementById(id);
    if (el) {
      const top = Math.max(
        0,
        el.getBoundingClientRect().top + window.scrollY - 84
      );
      window.scrollTo({
        top,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      className="relative min-h-[100svh] lg:h-[100svh] lg:min-h-[660px] lg:max-h-[1060px] flex flex-col justify-between pt-20 sm:pt-24 pb-4 sm:pb-6 overflow-hidden bg-transparent text-brand-text transition-colors"
    >
      {/* ================= LAYER 0: FOCUSED HERO KEY LIGHT ================= */}
      <motion.div
        aria-hidden="true"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
        animate={
          showContent ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }
        }
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 38%, rgba(var(--brand-primary-rgb), 0.12) 0%, rgba(var(--brand-accent-rgb), 0.05) 38%, transparent 72%)",
        }}
      />

      {/* ================= LAYER 0.25: KINETIC EDITORIAL WATERMARK ================= */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[56%] z-[2] overflow-hidden select-none flex flex-col justify-center gap-2 sm:gap-3 pt-16 sm:pt-20"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent 0%, black 12%, black 88%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, black 12%, black 88%, transparent 100%)",
        }}
      >
        {[
          {
            label: "TRISTAN JORGE",
            separator: "01",
            direction: "ltr",
            enterFromX: "-16%",
            enterDelay: 0.04,
            duration: 42,
            repeats: 3,
            textClass:
              "text-[clamp(3.6rem,11.2vw,9.75rem)] tracking-[-0.04em]",
            textStyle: {
              color: "rgba(var(--brand-primary-rgb), 0.055)",
            },
          },
          {
            label: "CUARTERO",
            separator: "—",
            direction: "rtl",
            enterFromX: "16%",
            enterDelay: 0.14,
            duration: 36,
            repeats: 4,
            textClass:
              "text-[clamp(3.75rem,12vw,10.25rem)] tracking-[0.06em]",
            textStyle: {
              color: "rgba(var(--brand-primary-rgb), 0.025)",
              WebkitTextStroke: "1.25px rgba(var(--brand-primary-rgb), 0.15)",
            },
          },
        ].map((band) => {
          const wordNode = (
            <span
              className={`font-black uppercase leading-[0.88] whitespace-nowrap ${band.textClass}`}
              style={band.textStyle}
            >
              {band.label}
            </span>
          );

          return (
            <motion.div
              key={band.label}
              style={
                reduceMotion
                  ? undefined
                  : {
                      x:
                        band.direction === "ltr"
                          ? watermarkTopX
                          : watermarkBottomX,
                    }
              }
            >
              <motion.div
                initial={
                  reduceMotion ? false : { opacity: 0, x: band.enterFromX }
                }
                animate={
                  showContent
                    ? { opacity: 1, x: "0%" }
                    : { opacity: 0, x: band.enterFromX }
                }
                transition={{
                  duration: 1.05,
                  delay: band.enterDelay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-full overflow-hidden"
              >
                {reduceMotion ? (
                  <div className="flex items-center justify-center">
                    {wordNode}
                  </div>
                ) : (
                  <motion.div
                    className="flex w-max items-center will-change-transform"
                    initial={{ x: band.direction === "ltr" ? "-50%" : "0%" }}
                    animate={
                      showContent
                        ? {
                            x:
                              band.direction === "ltr"
                                ? ["-50%", "0%"]
                                : ["0%", "-50%"],
                          }
                        : undefined
                    }
                    transition={{
                      duration: band.duration,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    {[0, 1].map((half) => (
                      <div key={half} className="flex shrink-0 items-center">
                        {Array.from({ length: band.repeats }).map((_, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-6 sm:gap-10 pr-6 sm:pr-10"
                          >
                            {wordNode}
                            <span className="text-[11px] sm:text-xs font-mono tracking-[0.3em] uppercase text-brand-text/[0.14] dark:text-white/[0.14]">
                              {band.separator}
                            </span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </motion.div>
                )}
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* ================= LAYER 0.5 / 1.5: CURSOR-REACTIVE 3D TECH ORBIT ================= */}
      <TechOrbit3DCarousel
        entranceReady={showContent}
        pointerRef={pointerRef}
      />

      {/* ================= LAYER 1: FULL-HEIGHT CENTERED 3D PORTRAIT ================= */}
      <motion.div
        style={
          reduceMotion
            ? undefined
            : { y: portraitParallaxY, scale: portraitParallaxScale }
        }
        className="absolute inset-x-0 top-10 sm:top-12 bottom-0 z-10 flex items-end justify-center pointer-events-none"
      >
        <Portrait3DCard
          entranceReady={showContent}
          entranceDelay={0.08}
          activeIndex={portraitIndex}
          flashNonce={flashNonce}
          onHoverChange={setPortraitHovered}
          onSelectNext={handleNextPortrait}
          pointerX={heroMouseX}
          pointerY={heroMouseY}
        />
      </motion.div>

      {/* ================= LAYER 1.8: LIGHTER TRANSPARENT EDITORIAL SCRIM ================= */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] z-[16]"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 50% 68%, rgba(var(--brand-bg-rgb), 0.78) 0%, rgba(var(--brand-bg-rgb), 0.42) 56%, transparent 100%), linear-gradient(to top, rgba(var(--brand-bg-rgb), 0.72) 0%, rgba(var(--brand-bg-rgb), 0.34) 38%, rgba(var(--brand-bg-rgb), 0.10) 68%, transparent 100%)",
        }}
      />

      {/* ================= TOP EDITORIAL STATUS & TELEMETRY ROW ================= */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: -12 }}
        animate={showContent ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
        transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        style={reduceMotion ? undefined : { y: statusParallaxY, opacity: statusOpacity }}
        className="relative z-20 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full flex items-center justify-center md:justify-between gap-3 pointer-events-none"
      >
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("contact");
          }}
          className="pointer-events-auto inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-subtle hover:border-brand-primary/50 text-[10px] sm:text-[11px] font-mono tracking-[0.14em] uppercase text-brand-secondaryText hover:text-brand-text transition-colors"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span>Available for Systems &amp; Academic Collaboration</span>
        </a>

        <div className="hidden md:inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-subtle text-[10px] font-mono tracking-[0.16em] uppercase text-brand-muted">
          <MapPin className="w-3 h-3 text-brand-primary" />
          <span>Batangas, PH</span>
          <span className="text-brand-border">•</span>
          <span className="text-brand-text font-semibold tabular-nums">
            {manilaTime} PHT
          </span>
        </div>
      </motion.div>

      {/* ================= WIDE-SCREEN PERSONA-SYNCED HUD PERIMETER RAILS ================= */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, x: -16 }}
        animate={showContent ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
        transition={{ duration: 0.55, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
        className="hidden xl:flex pointer-events-auto absolute left-10 top-[44%] -translate-y-1/2 z-20"
      >
        <div
          className={`flex flex-col gap-2.5 pl-3.5 border-l border-brand-border ${
            !reduceMotion && showContent ? "ambient-float-subtle" : ""
          }`}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={activePortrait.eyebrow}
              initial={reduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="text-[10px] font-mono tracking-[0.22em] uppercase text-brand-primary font-semibold"
            >
              {activePortrait.eyebrow}
            </motion.span>
          </AnimatePresence>
          <div className="space-y-1 text-[10px] font-mono tracking-[0.16em] uppercase">
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("about");
              }}
              className="block text-brand-secondaryText hover:text-brand-text transition-colors"
            >
              IT Instructor — AMACC Lipa
            </a>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("projects");
              }}
              className="block text-brand-muted hover:text-brand-primary transition-colors tabular-nums"
            >
              {deployedCount} Deployed Systems ↗
            </a>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, x: 16 }}
        animate={showContent ? { opacity: 1, x: 0 } : { opacity: 0, x: 16 }}
        transition={{ duration: 0.55, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
        className="hidden xl:flex pointer-events-auto absolute right-10 top-[44%] -translate-y-1/2 z-20 text-right"
      >
        <div
          style={reduceMotion ? undefined : { animationDelay: "1.6s" }}
          className={`flex flex-col items-end gap-2.5 pr-3.5 border-r border-brand-border ${
            !reduceMotion && showContent ? "ambient-float-subtle" : ""
          }`}
        >
          <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-brand-muted">
            BSCS • BSU ALANGILAN
          </span>
          <AnimatePresence mode="wait">
            <motion.div
              key={activePortrait.focusNote}
              initial={reduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="space-y-1 text-[10px] font-mono tracking-[0.16em] uppercase"
            >
              <div className="text-brand-secondaryText">
                {activePortrait.focusNote}
              </div>
              <a
                href="#skills"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("skills");
                }}
                className="block text-brand-muted hover:text-brand-primary transition-colors"
              >
                13.94° N, 121.16° E • 3D Stack ↗
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      {/* ================= LAYER 2: FOREGROUND 3D TYPOGRAPHY, CTAs & CONTROLS ================= */}
      <div className="relative z-20 w-full flex flex-col items-center pointer-events-none">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 w-full flex flex-col items-center text-center perspective-stage">
          {/* Oversized Editorial Wordmark + Signature with Harmonized Counter-Parallax */}
          <motion.div
            style={
              reduceMotion
                ? undefined
                : enable3D
                ? {
                    y: textParallaxY,
                    x: fgShiftX,
                    rotateX: fgRotateX,
                    rotateY: fgRotateY,
                    transformStyle: "preserve-3d",
                  }
                : { y: textParallaxY }
            }
            className="relative text-center select-none preserve-3d"
          >
            <motion.div
              style={enable3D ? { y: fgShiftY } : undefined}
              className="relative inline-flex flex-col items-center sm:items-end preserve-3d"
            >
              <motion.h1
                aria-label="Tristan Jorge Cuartero"
                initial={
                  reduceMotion
                    ? false
                    : { y: 28, opacity: 0, scale: 0.96, filter: "blur(6px)" }
                }
                animate={
                  showContent
                    ? { y: 0, opacity: 1, scale: 1, filter: "blur(0px)" }
                    : { y: 28, opacity: 0, scale: 0.96, filter: "blur(6px)" }
                }
                transition={{
                  duration: 0.78,
                  delay: 0.16,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={enable3D ? { transform: "translateZ(26px)" } : undefined}
                className="text-[clamp(3.1rem,11.2vw,9.5rem)] font-black leading-[0.9] tracking-[-0.045em] uppercase text-brand-text drop-shadow-[0_6px_20px_rgba(255,255,255,0.55)] dark:drop-shadow-[0_12px_30px_rgba(0,0,0,0.65)]"
              >
                TRISTAN
                <span className="text-brand-text">,</span>
              </motion.h1>

              {/* Editorial Serif Signature Tucked Cleanly Below Right */}
              <motion.span
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, x: -12, y: 8, filter: "blur(4px)" }
                }
                animate={
                  showContent
                    ? { opacity: 1, x: 0, y: 0, filter: "blur(0px)" }
                    : { opacity: 0, x: -12, y: 8, filter: "blur(4px)" }
                }
                transition={{
                  duration: 0.72,
                  delay: 0.32,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{
                  fontFamily: '"Cormorant Garamond", Georgia, serif',
                  ...(enable3D ? { transform: "translateZ(36px)" } : {}),
                }}
                className="block mt-1 sm:mt-1.5 sm:pr-5 md:pr-8 text-[clamp(1.65rem,3.8vw,3.15rem)] italic font-semibold leading-none tracking-normal text-brand-text/95 drop-shadow-[0_4px_14px_rgba(255,255,255,0.6)] dark:drop-shadow-[0_6px_18px_rgba(0,0,0,0.75)]"
              >
                Jorge Cuartero
              </motion.span>
            </motion.div>
          </motion.div>

          {/* Centered Persona-Synced Role & Dynamic Specialization Caption */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={showContent ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.5, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 sm:mt-5 text-center space-y-1.5"
          >
            <div className="inline-flex flex-wrap items-center justify-center gap-2">
              <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.22em] uppercase text-brand-text">
                IT EDUCATOR &amp; SOFTWARE DEVELOPER
              </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={activePortrait.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full glass-subtle text-[10px] font-mono tracking-wider uppercase text-brand-primary"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                  <span>{activePortrait.roleTag}</span>
                </motion.span>
              </AnimatePresence>
            </div>

            <div className="h-5 overflow-hidden flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={SPECIALIZATIONS[specIndex]}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="text-[11px] sm:text-xs font-mono tracking-[0.14em] uppercase text-brand-secondaryText"
                >
                  {SPECIALIZATIONS[specIndex]}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Clean Action Cluster */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={showContent ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.5, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto mt-4 sm:mt-6 mb-4 sm:mb-5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          >
            <MagneticButton
              href="#projects"
              sheen
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("projects");
              }}
              className="btn-mono-primary inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-mono font-bold text-[11px] tracking-[0.14em] uppercase shadow-lg group"
            >
              <span>Explore My Work</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </MagneticButton>

            <MagneticButton
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("contact");
              }}
              className="btn-mono-outline inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full glass-subtle font-mono font-semibold text-[11px] tracking-[0.14em] uppercase group"
            >
              <MessageSquare className="w-3.5 h-3.5 text-brand-primary" />
              <span>Get In Touch</span>
            </MagneticButton>

            <button
              type="button"
              onClick={handleResume}
              className="btn-mono-ghost inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-[11px] font-mono font-semibold border border-transparent hover:border-brand-border cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>
          </motion.div>
        </div>

        {/* ================= MINIMAL BOTTOM BAR ================= */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={showContent ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.5, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 w-full flex items-center justify-between gap-2 sm:gap-4 pt-3.5 border-t border-brand-border"
        >
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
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
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full glass-subtle hover:border-brand-primary/60 text-brand-muted hover:text-brand-text flex items-center justify-center transition-colors"
                >
                  <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Upgraded Persona-Labeled Portrait Frame Switcher + Auto-Cycle Toggle */}
            <div
              role="group"
              aria-label="Switch Hero studio portrait frame"
              className="inline-flex items-center gap-1 p-1 rounded-full glass-subtle"
            >
              {HERO_PORTRAITS.map((item, idx) => {
                const isSelected = portraitIndex === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      setPortraitIndex(idx);
                    }}
                    aria-pressed={isSelected}
                    title={`Frame ${item.shortCode}: ${item.label}`}
                    className={`relative px-2 sm:px-2.5 py-0.5 rounded-full text-[9px] font-mono tracking-wider uppercase transition-all cursor-pointer ${
                      isSelected
                        ? "btn-mono-primary font-bold"
                        : "text-brand-muted hover:text-brand-text"
                    }`}
                  >
                    <span>{item.shortCode}</span>
                    <span className="hidden sm:inline"> • {item.shortLabel}</span>
                  </button>
                );
              })}

              {!reduceMotion && (
                <button
                  type="button"
                  onClick={() => {
                    sounds.playPop();
                    setPortraitPinned((p) => !p);
                  }}
                  aria-pressed={portraitPinned}
                  title={
                    portraitPinned
                      ? "Resume auto-cycling portrait frames"
                      : "Pause portrait auto-cycle"
                  }
                  aria-label={
                    portraitPinned
                      ? "Resume auto-cycling portrait frames"
                      : "Pause portrait auto-cycle"
                  }
                  className="w-5 h-5 rounded-full flex items-center justify-center text-brand-muted hover:text-brand-text hover:bg-brand-subtle transition cursor-pointer ml-0.5"
                >
                  {portraitPinned ? (
                    <Play className="w-2.5 h-2.5" />
                  ) : (
                    <Pause className="w-2.5 h-2.5" />
                  )}
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handleOpenPalette}
              aria-label="Open Command Palette"
              className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full glass-subtle hover:border-brand-primary/50 text-[10px] font-mono tracking-[0.16em] uppercase text-brand-muted hover:text-brand-text transition-colors cursor-pointer"
            >
              <Command className="w-3 h-3 text-brand-primary" />
              <span>Quick Jump</span>
              <kbd className="text-[9px] px-1.5 py-0.5 rounded bg-brand-card border border-brand-border">
                Ctrl+K
              </kbd>
            </button>
          </div>

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("about");
            }}
            aria-label="Scroll to About section"
            className="inline-flex items-center gap-1.5 sm:gap-3 text-[10px] font-mono tracking-[0.14em] sm:tracking-[0.24em] uppercase text-brand-muted hover:text-brand-text transition group shrink-0"
          >
            <span>Scroll</span>
            <span className="relative w-6 sm:w-12 h-px bg-brand-border overflow-hidden">
              <motion.span
                animate={reduceMotion ? undefined : { x: ["-100%", "100%"] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[var(--brand-primary)] to-transparent"
              />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
