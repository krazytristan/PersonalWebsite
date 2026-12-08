import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useMotionValueEvent,
  useSpring,
} from "framer-motion";
import {
  Sun,
  Moon,
  FileText,
  Menu,
  X,
  Command,
  Volume2,
  VolumeX,
  Lock,
} from "lucide-react";
import { sounds } from "../utils/audio";
import { MagneticButton } from "./MotionPrimitives";

const sections = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Systems & Projects" },
  { id: "achievements", label: "Milestones" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const drawerListVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.04,
    },
  },
  exit: { opacity: 0 },
};

const drawerItemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Navbar({ onResume, onOpenPalette }) {
  const navigate = useNavigate();
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const isMobile =
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse)").matches;

  const [active, setActive] = useState("home");
  const [hoveredId, setHoveredId] = useState(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [soundEnabled, setSoundEnabled] = useState(false);

  const lastScroll = useRef(0);

  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  /* ================= SCROLL-AWARE MORPH & AUTO-HIDE ================= */
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest >= 40);

    if (!open) {
      const delta = latest - lastScroll.current;
      if (delta > 6 && latest > 150) {
        setHidden(true);
      } else if (delta < -4 || latest < 80) {
        setHidden(false);
      }
    }
    lastScroll.current = latest;
  });

  /* ================= BODY SCROLL LOCK FOR MOBILE DRAWER ================= */
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  /* ================= THEME STATE ================= */
  useEffect(() => {
    if (typeof window !== "undefined" && window.__theme) {
      setTheme(window.__theme.getResolved());
    }

    const onThemeChange = (e) => {
      setTheme(e.detail?.resolved || window.__theme?.getResolved());
    };

    window.addEventListener("themechange", onThemeChange);
    return () => window.removeEventListener("themechange", onThemeChange);
  }, []);

  const toggleTheme = () => {
    if (typeof window !== "undefined" && window.__theme) {
      window.__theme.toggle();
      setTheme(window.__theme.getResolved());
      sounds.playPop();
    }
  };

  const toggleSound = () => {
    const isNowOn = sounds.toggle();
    setSoundEnabled(isNowOn);
  };

  /* ================= ACTIVE SECTION OBSERVER ================= */
  useEffect(() => {
    if (location.pathname.startsWith("/projects")) {
      setActive("projects");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: isMobile ? "-30% 0px -60% 0px" : "-40% 0px -50% 0px",
      }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isMobile, location.pathname]);

  /* ================= NAVIGATION ================= */
  const go = (id) => {
    sounds.playClick();
    setOpen(false);
    setActive(id);

    if (location.pathname !== "/") {
      navigate(id === "home" ? "/" : `/#${id}`);
      return;
    }

    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: reduceMotion || isMobile ? "auto" : "smooth",
      });
      window.location.hash = id;
    } else {
      navigate(`/#${id}`);
    }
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

  /* ================= KEYBOARD PALETTE & ESCAPE SHORTCUT ================= */
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        handleOpenPalette();
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onOpenPalette, open]);

  return (
    <>
      {/* Continuous GPU Reading-Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400 z-[999]"
        style={{ scaleX }}
        aria-hidden
      />

      <motion.header
        initial={false}
        animate={{ y: hidden && !reduceMotion && !open ? -110 : 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 32 }}
        className={`fixed inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? "top-3 sm:top-4 px-3 sm:px-6" : "top-0 px-4 sm:px-6 pt-3"
        }`}
      >
        <motion.div
          layout={!reduceMotion}
          transition={{ type: "spring", stiffness: 320, damping: 30 }}
          className={`mx-auto transition-colors duration-300 ${
            scrolled
              ? "max-w-5xl rounded-full backdrop-blur-xl bg-white/85 dark:bg-zinc-950/75 border border-black/10 dark:border-white/10 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.45)] px-3.5 sm:px-5 py-2"
              : "max-w-7xl rounded-2xl bg-transparent border border-transparent px-1 sm:px-2 py-2.5"
          }`}
        >
          <div className="relative flex items-center justify-between gap-3">
            {/* Brand Monogram & Dual-Identity Indicator */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                go("home");
              }}
              className="flex items-center gap-2.5 group cursor-pointer focus:outline-none shrink-0"
            >
              <div className="relative w-9 h-9 rounded-full bg-zinc-900 dark:bg-zinc-900 border border-white/15 flex items-center justify-center text-emerald-400 font-mono font-black text-[11px] shadow-md group-hover:scale-105 transition">
                TJC
                <span
                  className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-zinc-950 animate-pulse"
                  title="Available for IT Systems & Academic Consulting"
                />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-bold tracking-tight text-sm text-brand-text group-hover:text-emerald-400 transition">
                  TJC <span className="text-brand-muted font-normal">/</span> NEXGEN
                </span>
                <span className="text-[10px] font-mono tracking-widest text-brand-muted hidden sm:block">
                  SYSTEMS ARCHITECT • IT EDUCATOR
                </span>
              </div>
            </a>

            {/* ================= DESKTOP NAV (layoutId="public-nav-pill") ================= */}
            <nav
              className="relative hidden md:flex items-center gap-0.5 lg:gap-1 text-xs font-medium"
              aria-label="Primary"
              onMouseLeave={() => setHoveredId(null)}
            >
              {sections.map(({ id, label }) => {
                const isActive = active === id;
                const isHovered = hoveredId === id && !isActive;
                return (
                  <button
                    key={id}
                    onClick={() => go(id)}
                    onMouseEnter={() => setHoveredId(id)}
                    className={`relative px-3 lg:px-3.5 py-1.5 rounded-full transition-colors duration-200 whitespace-nowrap ${
                      isActive
                        ? "text-white font-semibold"
                        : "text-brand-muted hover:text-brand-text"
                    }`}
                  >
                    {isHovered && (
                      <motion.span
                        layoutId="public-nav-hover"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-white/[0.06] border border-white/[0.08] -z-20"
                      />
                    )}
                    {isActive && (
                      <motion.span
                        layoutId="public-nav-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] shadow-md shadow-brand-primary/25 -z-10"
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Right Quick-Action Cluster */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Command Palette Trigger */}
              <button
                onClick={handleOpenPalette}
                title="Search commands (Ctrl+K)"
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-brand-border text-brand-muted hover:text-brand-text hover:border-brand-primary/40 text-xs font-mono transition"
              >
                <Command className="w-3.5 h-3.5 text-brand-primary" />
                <span className="hidden lg:inline">Search</span>
                <span className="text-[10px] text-brand-muted border border-brand-border px-1 rounded">
                  ⌘K
                </span>
              </button>

              {/* Audio Sound FX Toggle */}
              <button
                onClick={toggleSound}
                aria-label="Toggle subtle interface sounds"
                title={soundEnabled ? "Mute interface sounds" : "Enable interface sounds"}
                className={`hidden sm:flex w-8 h-8 rounded-full items-center justify-center border transition-all ${
                  soundEnabled
                    ? "border-brand-primary text-brand-primary bg-brand-primary/10"
                    : "border-brand-border text-brand-muted hover:text-brand-text hover:bg-black/5 dark:hover:bg-white/5"
                }`}
              >
                {soundEnabled ? (
                  <Volume2 className="w-3.5 h-3.5" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5" />
                )}
              </button>

              {/* Theme Toggle with Icon Morphing */}
              <button
                onClick={toggleTheme}
                aria-label="Toggle color theme"
                title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
                className="w-8 h-8 rounded-full flex items-center justify-center text-brand-muted hover:text-brand-text hover:bg-black/5 dark:hover:bg-white/5 border border-brand-border transition-all overflow-hidden"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={theme}
                    initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 45, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.18 }}
                    className="flex items-center justify-center"
                  >
                    {theme === "dark" ? (
                      <Sun className="w-3.5 h-3.5 text-amber-400" />
                    ) : (
                      <Moon className="w-3.5 h-3.5 text-indigo-500" />
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>

              {/* Subtle Admin Access Button */}
              <Link
                to="/admin"
                title="Admin CMS Console"
                aria-label="Admin CMS Console"
                className="w-8 h-8 rounded-full flex items-center justify-center border border-brand-border text-brand-muted hover:text-emerald-400 hover:border-emerald-500/40 hover:bg-emerald-500/10 transition"
              >
                <Lock className="w-3.5 h-3.5" />
              </Link>

              {/* Magnetic Resume Trigger */}
              <MagneticButton
                onClick={handleResume}
                className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] text-white font-semibold text-xs tracking-wide shadow-md shadow-brand-primary/30 hover:shadow-brand-primary/50 transition"
              >
                <FileText className="w-3.5 h-3.5" />
                Resume
              </MagneticButton>

              {/* Mobile Menu Toggle (< md) */}
              <button
                className="md:hidden w-8 h-8 flex items-center justify-center rounded-full border border-brand-border text-brand-text hover:bg-black/5 dark:hover:bg-white/5 transition"
                onClick={() => {
                  sounds.playClick();
                  setOpen((v) => !v);
                }}
                aria-label="Toggle menu"
                aria-expanded={open}
              >
                {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </motion.div>
      </motion.header>

      {/* ================= FULL-HEIGHT MOBILE GLASSMORPHIC DRAWER (< md) ================= */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-nav-drawer"
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 md:hidden bg-zinc-950/95 backdrop-blur-2xl flex flex-col justify-between px-6 pt-24 pb-8 overflow-y-auto"
          >
            <motion.nav
              variants={drawerListVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-2"
              aria-label="Mobile Navigation"
            >
              {sections.map(({ id, label }) => {
                const isActive = active === id;
                return (
                  <motion.button
                    key={id}
                    variants={drawerItemVariants}
                    onClick={() => go(id)}
                    className={`w-full flex items-center justify-between px-5 py-3.5 rounded-2xl text-base font-semibold transition border ${
                      isActive
                        ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                        : "text-zinc-300 border-white/5 hover:bg-white/5"
                    }`}
                  >
                    <span>{label}</span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    )}
                  </motion.button>
                );
              })}
            </motion.nav>

            <motion.div
              variants={drawerItemVariants}
              initial="hidden"
              animate="visible"
              className="pt-6 border-t border-white/10 space-y-3"
            >
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={() => {
                    setOpen(false);
                    handleResume();
                  }}
                  className="inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] text-white font-semibold text-xs shadow-md"
                >
                  <FileText className="w-4 h-4" />
                  Resume
                </button>

                <button
                  onClick={() => {
                    setOpen(false);
                    handleOpenPalette();
                  }}
                  className="inline-flex items-center justify-center gap-1.5 py-3 rounded-xl border border-white/10 bg-white/5 text-xs font-mono text-zinc-200"
                >
                  <Command className="w-3.5 h-3.5 text-emerald-400" />
                  Command ⌘K
                </button>
              </div>

              <Link
                to="/admin"
                onClick={() => setOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/10 text-xs font-mono text-zinc-400 hover:text-emerald-400 transition"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Admin Console</span>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
