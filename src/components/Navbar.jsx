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
  Menu,
  X,
  Command,
  Lock,
  ArrowUpRight,
  FileText,
} from "lucide-react";
import { sounds } from "../utils/audio";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "simulator", label: "Digital Lab" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "achievements", label: "Achievements" },
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" },
];

const NAVBAR_OFFSET_PX = 84;

export default function Navbar({ onResume, onOpenPalette, entranceReady = true }) {
  const navigate = useNavigate();
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  const [active, setActive] = useState("home");
  const [hoveredId, setHoveredId] = useState(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeBtnRef = useRef(null);
  const toggleBtnRef = useRef(null);

  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest >= 24);
  });

  /* ================= BODY SCROLL LOCK & FOCUS MANAGEMENT ================= */
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (open) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      window.setTimeout(() => closeBtnRef.current?.focus(), 40);
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [open]);

  /* ================= ACTIVE SECTION OBSERVER ================= */
  useEffect(() => {
    if (location.pathname.startsWith("/projects")) {
      setActive("projects");
      return;
    }
    if (location.pathname.startsWith("/blog") || location.pathname.startsWith("/post")) {
      setActive("blog");
      return;
    }
    if (location.pathname !== "/") {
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
        rootMargin: "-35% 0px -55% 0px",
      }
    );

    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  /* ================= SMOOTH ANCHOR NAVIGATION ================= */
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
      const top =
        id === "home"
          ? 0
          : Math.max(0, el.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET_PX);
      window.scrollTo({
        top,
        behavior: reduceMotion ? "auto" : "smooth",
      });
      window.history.replaceState(null, "", id === "home" ? "/" : `/#${id}`);
    } else {
      navigate(id === "home" ? "/" : `/#${id}`);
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

  const handleResume = () => {
    sounds.playClick();
    if (onResume) {
      onResume();
    } else {
      window.open("/resume.pdf", "_blank");
    }
  };

  /* ================= KEYBOARD SHORTCUTS (CMD/CTRL+K & ESCAPE) ================= */
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        handleOpenPalette();
      } else if (e.key === "Escape" && open) {
        setOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onOpenPalette, open]);

  return (
    <>
      {/* Top Scroll Progress Hairline */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] z-[999]"
        style={{ scaleX }}
        aria-hidden="true"
      />

      <motion.header
        initial={reduceMotion ? false : { y: -18, opacity: 0 }}
        animate={entranceReady || reduceMotion ? { y: 0, opacity: 1 } : { y: -18, opacity: 0 }}
        transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 px-3 sm:px-6 transition-all duration-300 ${
          scrolled ? "pt-2 sm:pt-2.5" : "pt-3 sm:pt-4"
        }`}
      >
        <div
          className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 flex items-center justify-between gap-3 px-3.5 sm:px-5 ${
            scrolled
              ? "py-2 bg-white/[0.86] dark:bg-[#111111]/[0.82] backdrop-blur-xl border border-black/10 dark:border-white/[0.12] shadow-[0_12px_32px_rgba(0,0,0,0.12)] dark:shadow-[0_14px_38px_rgba(0,0,0,0.55)]"
              : "py-2.5 bg-white/[0.68] dark:bg-[#111111]/[0.64] backdrop-blur-md border border-black/[0.08] dark:border-white/[0.08] shadow-[0_6px_20px_rgba(0,0,0,0.06)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.35)]"
          }`}
        >
          {/* LEFT: Monogram & Editorial Brand Identity */}
          <motion.a
            href="/#home"
            onClick={(e) => {
              e.preventDefault();
              go("home");
            }}
            whileHover={reduceMotion ? undefined : { x: 1.5 }}
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary rounded-xl pr-1.5 shrink-0"
          >
            <motion.span
              whileHover={reduceMotion ? undefined : { scale: 1.08, rotate: -4 }}
              whileTap={reduceMotion ? undefined : { scale: 0.94 }}
              transition={{ type: "spring", stiffness: 420, damping: 22 }}
              className="w-8 h-8 rounded-lg bg-brand-primary text-brand-onPrimary font-mono font-black text-xs tracking-tighter flex items-center justify-center shadow-sm"
            >
              TC
            </motion.span>
            <span className="flex flex-col leading-none">
              <span className="text-[11px] font-mono font-bold tracking-[0.16em] uppercase text-brand-text group-hover:text-brand-secondaryText transition-colors">
                Tristan Cuartero
              </span>
              <span className="text-[9px] font-mono tracking-[0.2em] uppercase text-brand-muted mt-0.5">
                Portfolio 2026
              </span>
            </span>
          </motion.a>

          {/* CENTER: Refined Editorial Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            onMouseLeave={() => setHoveredId(null)}
            className="hidden lg:flex items-center gap-0.5 xl:gap-1"
          >
            {NAV_LINKS.map(({ id, label }, idx) => {
              const isActive = active === id;
              const isHovered = hoveredId === id;
              return (
                <motion.button
                  key={id}
                  type="button"
                  initial={reduceMotion ? false : { opacity: 0, y: -6 }}
                  animate={
                    entranceReady || reduceMotion
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: -6 }
                  }
                  transition={{
                    duration: 0.36,
                    delay: 0.14 + idx * 0.028,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={() => go(id)}
                  onMouseEnter={() => setHoveredId(id)}
                  className={`relative px-2 xl:px-2.5 py-1.5 text-[11px] xl:text-xs font-mono tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary rounded-md whitespace-nowrap ${
                    isActive
                      ? "text-brand-text font-semibold"
                      : "text-brand-secondaryText hover:text-brand-text"
                  }`}
                >
                  <span className="relative z-10">{label}</span>

                  {/* Subtle Hover Underline */}
                  {isHovered && !isActive && (
                    <motion.span
                      layoutId="navbar-hover-line"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute left-2 right-2 bottom-0.5 h-[1px] bg-brand-muted/60"
                    />
                  )}

                  {/* Active Underline Indicator */}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute left-2 right-2 bottom-0.5 h-[2px] rounded-full bg-brand-primary"
                    />
                  )}
                </motion.button>
              );
            })}
          </nav>

          {/* RIGHT: Compact Utilities & CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Command Palette Shortcut */}
            <motion.button
              type="button"
              onClick={handleOpenPalette}
              aria-label="Open Command Palette"
              title="Command Palette (Ctrl+K)"
              whileHover={reduceMotion ? undefined : { y: -1.5, scale: 1.03 }}
              whileTap={reduceMotion ? undefined : { scale: 0.96 }}
              transition={{ type: "spring", stiffness: 380, damping: 24 }}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg glass-subtle hover:border-brand-primary/50 text-[11px] font-mono text-brand-secondaryText hover:text-brand-text transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            >
              <Command className="w-3.5 h-3.5 text-brand-primary" />
              <span className="hidden xl:inline">Ctrl+K</span>
            </motion.button>

            {/* Resume Modal Trigger */}
            <motion.button
              type="button"
              onClick={handleResume}
              aria-label="Open Resume"
              title="View Resume"
              whileHover={reduceMotion ? undefined : { y: -1.5, scale: 1.04 }}
              whileTap={reduceMotion ? undefined : { scale: 0.95 }}
              transition={{ type: "spring", stiffness: 380, damping: 24 }}
              className="hidden sm:flex w-8 h-8 rounded-lg glass-subtle hover:border-brand-primary/50 items-center justify-center text-brand-secondaryText hover:text-brand-text transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            >
              <FileText className="w-3.5 h-3.5" />
            </motion.button>

            {/* Admin Console Link */}
            <Link
              to="/admin"
              aria-label="Admin Console"
              title="Admin Console"
              className="hidden md:flex w-8 h-8 rounded-lg glass-subtle hover:border-brand-primary/50 items-center justify-center text-brand-secondaryText hover:text-brand-text hover:-translate-y-0.5 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            >
              <Lock className="w-3.5 h-3.5" />
            </Link>

            {/* Primary CTA: Let's Talk */}
            <motion.button
              type="button"
              onClick={() => go("contact")}
              whileHover={reduceMotion ? undefined : { y: -1.5, scale: 1.03 }}
              whileTap={reduceMotion ? undefined : { scale: 0.96 }}
              transition={{ type: "spring", stiffness: 380, damping: 24 }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full btn-mono-primary font-mono font-bold text-[10px] xl:text-[11px] uppercase tracking-[0.12em] group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </motion.button>

            {/* Mobile Menu Trigger (< lg) */}
            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => {
                sounds.playClick();
                setOpen((v) => !v);
              }}
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              aria-controls="mobile-navigation-drawer"
              className="lg:hidden w-9 h-9 rounded-lg glass-subtle flex items-center justify-center text-brand-text hover:border-brand-primary transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            >
              {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* ================= FULLSCREEN MOBILE NAVIGATION MENU (< lg) ================= */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: "-100%" }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: "-100%" }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] lg:hidden bg-brand-bg/95 backdrop-blur-2xl flex flex-col justify-between px-6 py-5 overflow-y-auto"
          >
            {/* Mobile Drawer Top Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-brand-border">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-brand-primary text-brand-onPrimary font-mono font-black text-xs flex items-center justify-center">
                  TC
                </span>
                <div className="flex flex-col leading-none">
                  <span className="text-xs font-mono font-bold tracking-[0.14em] uppercase text-brand-text">
                    Tristan Cuartero
                  </span>
                  <span className="text-[9px] font-mono tracking-[0.18em] uppercase text-brand-muted mt-0.5">
                    Portfolio 2026
                  </span>
                </div>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => {
                  sounds.playClick();
                  setOpen(false);
                  toggleBtnRef.current?.focus();
                }}
                aria-label="Close navigation menu"
                className="w-9 h-9 rounded-lg glass-subtle flex items-center justify-center text-brand-text hover:border-brand-primary transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Navigation Links */}
            <nav className="py-5 space-y-1.5" aria-label="Mobile Links">
              {NAV_LINKS.map(({ id, label }, idx) => {
                const isActive = active === id;
                return (
                  <motion.button
                    key={id}
                    type="button"
                    initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.24, delay: idx * 0.03 }}
                    onClick={() => go(id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition border focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ${
                      isActive
                        ? "bg-brand-primary/12 border-brand-primary/40 text-brand-text font-semibold"
                        : "border-transparent text-brand-secondaryText hover:bg-brand-subtle hover:text-brand-text"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-[11px] font-mono text-brand-muted">
                        0{idx + 1}
                      </span>
                      <span>{label}</span>
                    </span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-brand-primary" />
                    )}
                  </motion.button>
                );
              })}
            </nav>

            {/* Mobile Drawer Bottom Actions */}
            <div className="pt-4 border-t border-brand-border space-y-3">
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => go("contact")}
                  className="btn-mono-primary inline-flex items-center justify-center gap-1.5 py-3 rounded-xl font-mono font-bold text-xs uppercase tracking-wider"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    handleResume();
                  }}
                  className="inline-flex items-center justify-center gap-1.5 py-3 rounded-xl glass-subtle text-brand-text font-mono text-xs hover:border-brand-primary/50 transition"
                >
                  <FileText className="w-3.5 h-3.5 text-brand-primary" />
                  <span>Resume</span>
                </button>
              </div>

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    handleOpenPalette();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl glass-subtle text-xs font-mono text-brand-text hover:border-brand-primary/50 transition"
                >
                  <Command className="w-3.5 h-3.5 text-brand-primary" />
                  <span>Search ⌘K</span>
                </button>
                <Link
                  to="/admin"
                  onClick={() => setOpen(false)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl glass-subtle text-xs font-mono text-brand-text hover:border-brand-primary/50 transition"
                >
                  <Lock className="w-3.5 h-3.5 text-brand-primary" />
                  <span>Admin</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
