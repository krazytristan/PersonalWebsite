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
  { id: "simulator", label: "Sandbox" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "achievements", label: "Milestones" },
  { id: "blog", label: "Blogs" },
  { id: "contact", label: "Contact" },
];

const NAVBAR_OFFSET_PX = 80;

export default function Navbar({ onResume, onOpenPalette }) {
  const navigate = useNavigate();
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  const [active, setActive] = useState("home");
  const [hoveredId, setHoveredId] = useState(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState("dark");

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
      {/* Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-violet-500 to-blue-500 z-[999]"
        style={{ scaleX }}
        aria-hidden="true"
      />

      <motion.header
        initial={reduceMotion ? false : { y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#070709]/80 backdrop-blur-xl border-b border-white/[0.08] py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
            : "bg-transparent border-b border-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* LEFT: Typographic Brand Identity */}
          <a
            href="/#home"
            onClick={(e) => {
              e.preventDefault();
              go("home");
            }}
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-lg px-1 py-0.5 shrink-0"
          >
            <span className="font-mono font-black text-base sm:text-lg tracking-tight text-[#F5F4F0] group-hover:text-violet-400 transition-colors">
              TJC<span className="text-violet-400">.</span>
            </span>
            <span className="hidden xl:inline-block text-[11px] font-mono tracking-[0.18em] uppercase text-zinc-400 border-l border-white/15 pl-2.5">
              Tristan Cuartero
            </span>
          </a>

          {/* CENTER: Desktop Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            onMouseLeave={() => setHoveredId(null)}
            className="hidden lg:flex items-center gap-1 xl:gap-1.5"
          >
            {NAV_LINKS.map(({ id, label }) => {
              const isActive = active === id;
              const isHovered = hoveredId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => go(id)}
                  onMouseEnter={() => setHoveredId(id)}
                  className={`relative px-2.5 xl:px-3 py-1.5 text-xs font-mono tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-md whitespace-nowrap ${
                    isActive
                      ? "text-[#F5F4F0] font-semibold"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  <span className="relative z-10">{label}</span>

                  {/* Subtle Hover Highlight */}
                  {isHovered && !isActive && (
                    <motion.span
                      layoutId="navbar-hover-bg"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-white/[0.05] -z-10"
                    />
                  )}

                  {/* Animated Active Underline */}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute left-2.5 right-2.5 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-violet-400 to-blue-400"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* RIGHT: Availability, Utilities & "Let's Talk" CTA */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Subtle Availability Indicator */}
            <span
              className="hidden 2xl:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-[10px] font-mono uppercase tracking-wider text-zinc-300"
              title="Available for IT Systems & Academic Consulting"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available</span>
            </span>

            {/* Command Palette Shortcut */}
            <button
              type="button"
              onClick={handleOpenPalette}
              aria-label="Open Command Palette"
              title="Command Palette (Ctrl+K)"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/[0.08] bg-white/[0.02] hover:border-white/20 text-[11px] font-mono text-zinc-400 hover:text-zinc-100 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <Command className="w-3.5 h-3.5 text-violet-400" />
              <span className="hidden xl:inline">⌘K</span>
            </button>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
              className="w-8 h-8 rounded-lg border border-white/[0.08] bg-white/[0.02] hover:border-white/20 flex items-center justify-center text-zinc-400 hover:text-zinc-100 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              {theme === "dark" ? (
                <Sun className="w-3.5 h-3.5 text-amber-400" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-indigo-400" />
              )}
            </button>

            {/* Admin Console Link */}
            <Link
              to="/admin"
              aria-label="Admin Console"
              title="Admin Console"
              className="hidden sm:flex w-8 h-8 rounded-lg border border-white/[0.08] bg-white/[0.02] hover:border-violet-400/40 items-center justify-center text-zinc-400 hover:text-violet-400 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <Lock className="w-3.5 h-3.5" />
            </Link>

            {/* "Let's Talk" CTA */}
            <button
              type="button"
              onClick={() => go("contact")}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5F4F0] text-[#070709] hover:bg-violet-400 hover:text-white font-mono font-bold text-[11px] uppercase tracking-wider transition-colors group focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            {/* Mobile Menu Button (< lg) */}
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
              className="lg:hidden w-9 h-9 rounded-lg border border-white/[0.1] bg-white/[0.03] flex items-center justify-center text-zinc-100 hover:border-violet-400 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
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
            className="fixed inset-0 z-[60] lg:hidden bg-[#070709]/95 backdrop-blur-2xl flex flex-col justify-between px-6 py-5 overflow-y-auto"
          >
            {/* Mobile Drawer Top Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
              <span className="font-mono font-black text-lg text-[#F5F4F0]">
                TJC<span className="text-violet-400">.</span>
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => {
                  sounds.playClick();
                  setOpen(false);
                  toggleBtnRef.current?.focus();
                }}
                aria-label="Close navigation menu"
                className="w-9 h-9 rounded-lg border border-white/[0.1] bg-white/[0.04] flex items-center justify-center text-zinc-100 hover:border-violet-400 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Navigation Links */}
            <nav className="py-6 space-y-1.5" aria-label="Mobile Links">
              {NAV_LINKS.map(({ id, label }, idx) => {
                const isActive = active === id;
                return (
                  <motion.button
                    key={id}
                    type="button"
                    initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.24, delay: idx * 0.035 }}
                    onClick={() => go(id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition border focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                      isActive
                        ? "bg-violet-600/20 border-violet-400/50 text-white font-semibold"
                        : "border-transparent text-zinc-300 hover:bg-white/[0.04] hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-[11px] font-mono text-violet-400">
                        0{idx + 1}
                      </span>
                      <span>{label}</span>
                    </span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-violet-400" />
                    )}
                  </motion.button>
                );
              })}
            </nav>

            {/* Mobile Drawer Bottom Actions */}
            <div className="pt-4 border-t border-white/[0.08] space-y-3">
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => go("contact")}
                  className="inline-flex items-center justify-center gap-1.5 py-3 rounded-xl bg-[#F5F4F0] text-[#070709] font-mono font-bold text-xs uppercase tracking-wider"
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
                  className="inline-flex items-center justify-center gap-1.5 py-3 rounded-xl border border-white/[0.1] bg-white/[0.04] text-zinc-200 font-mono text-xs"
                >
                  <FileText className="w-3.5 h-3.5 text-violet-400" />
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
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-white/[0.08] text-xs font-mono text-zinc-400 hover:text-white"
                >
                  <Command className="w-3.5 h-3.5 text-violet-400" />
                  <span>Search ⌘K</span>
                </button>
                <Link
                  to="/admin"
                  onClick={() => setOpen(false)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-white/[0.08] text-xs font-mono text-zinc-400 hover:text-white"
                >
                  <Lock className="w-3.5 h-3.5 text-violet-400" />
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
