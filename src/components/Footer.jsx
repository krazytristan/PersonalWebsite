import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Mail, MapPin } from "lucide-react";
import {
  FaGithub,
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaTiktok,
} from "react-icons/fa";
import { KineticRule, MagneticButton } from "./MotionPrimitives";
import { sounds } from "../utils/audio";

const EXPLORE_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "simulator", label: "Interactive Sandbox" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "achievements", label: "Milestones" },
  { id: "blog", label: "Blogs" },
  { id: "contact", label: "Contact" },
];

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/tristan-jorge-cuartero/",
    icon: FaLinkedinIn,
  },
  {
    label: "GitHub",
    href: "https://github.com/krazytristan",
    icon: FaGithub,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61580976757488",
    icon: FaFacebookF,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/_trstnjrgcrtr_officialoppa/",
    icon: FaInstagram,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@_trstnjrgcrtr",
    icon: FaTiktok,
  },
];

export default function Footer() {
  const reduceMotion = useReducedMotion();
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToTop = () => {
    sounds.playPop();
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const handleSectionNav = (id) => {
    sounds.playClick();
    if (location.pathname !== "/") {
      navigate(id === "home" ? "/" : `/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const top =
        id === "home"
          ? 0
          : Math.max(0, el.getBoundingClientRect().top + window.scrollY - 80);
      window.scrollTo({
        top,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    } else {
      navigate(id === "home" ? "/" : `/#${id}`);
    }
  };

  return (
    <footer className="relative z-10 bg-transparent text-brand-text border-t border-brand-border overflow-hidden">
      {/* Subtle Top Specular Line & Atmospheric Glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--brand-primary)]/40 to-transparent" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72"
        style={{
          background:
            "radial-gradient(ellipse 60% 62% at 50% 0%, rgba(var(--brand-primary-rgb), 0.065) 0%, rgba(var(--brand-accent-rgb), 0.02) 46%, transparent 76%)",
        }}
      />

      <motion.div
        initial={reduceMotion ? false : { opacity: 0.15, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.06 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-20 sm:pt-28 pb-10 sm:pb-12"
      >
        {/* ================= 1. LARGE CLOSING STATEMENT ================= */}
        <div className="pb-16 sm:pb-20 border-b border-brand-border flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-mono tracking-[0.22em] uppercase text-brand-primary">
              THANK YOU FOR VISITING
            </div>

            <h2 className="text-[clamp(2.25rem,5.5vw,4.5rem)] font-black tracking-[-0.035em] leading-[0.96] text-brand-text">
              Let&apos;s Create Something That{" "}
              <span className="gradient-brand editorial-cursive">
                Matters.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-brand-secondaryText leading-relaxed max-w-2xl">
              Great ideas begin with meaningful conversations. Let&apos;s connect, exchange ideas, and turn possibilities into impactful digital{" "}
              <span className="editorial-cursive text-brand-text">
                experiences.
              </span>
            </p>
          </div>

          <div className="shrink-0">
            <MagneticButton
              sheen
              onClick={() => handleSectionNav("contact")}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-cyan)] text-brand-onPrimary font-mono font-bold text-xs uppercase tracking-[0.14em] transition-all shadow-lg shadow-brand-primary/20 hover:opacity-95 group"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </MagneticButton>
          </div>
        </div>

        {/* ================= 2 & 3. BRAND + NAVIGATION COLUMNS ================= */}
        <div className="py-14 sm:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 border-b border-brand-border">
          {/* Personal Brand Column */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0.2, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.08 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 space-y-5"
          >
            <div>
              <div className="font-mono font-black text-2xl tracking-tight text-brand-text">
                TJC<span className="text-brand-primary">.</span>
              </div>
              <div className="text-sm font-bold text-brand-text mt-1">
                Tristan Jorge Cuartero
              </div>
              <div className="text-xs font-mono text-brand-primary mt-0.5">
                Systems Architect · Full-Stack Engineer · IT Educator
              </div>
            </div>

            <p className="text-xs sm:text-sm text-brand-muted leading-relaxed max-w-sm">
              Designing resilient cloud platforms, academic technology systems, and practical digital experiences from Batangas, Philippines.
            </p>

            <div className="space-y-2 text-xs font-mono text-brand-muted">
              <a
                href="mailto:trstnjorge@gmail.com"
                className="inline-flex items-center gap-2 text-brand-text hover:text-brand-primary transition"
              >
                <Mail className="w-3.5 h-3.5 text-brand-primary" />
                <span>trstnjorge@gmail.com</span>
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-brand-accent" />
                <span>Batangas, Philippines</span>
              </div>
            </div>
          </motion.div>

          {/* EXPLORE Column */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0.2, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.08 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 space-y-4"
          >
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-brand-muted font-semibold flex items-center gap-2">
              <KineticRule className="w-4 bg-brand-muted" />
              <span>Explore</span>
            </div>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-y-2.5 gap-x-4 text-xs sm:text-sm">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleSectionNav(item.id)}
                    className="text-brand-muted hover:text-brand-text hover:translate-x-1 transition-all text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* CONNECT Column */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0.2, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.08 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-2 space-y-4"
          >
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-brand-muted font-semibold flex items-center gap-2">
              <KineticRule className="w-4 bg-brand-muted" />
              <span>Connect</span>
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sounds.playClick()}
                    className="inline-flex items-center gap-1.5 text-brand-muted hover:text-brand-primary transition group"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* RESOURCES & SOCIAL ICONS Column */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0.2, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.08 }}
            transition={{ duration: 0.45, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 space-y-5"
          >
            <div className="space-y-4">
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-brand-muted font-semibold flex items-center gap-2">
                <KineticRule className="w-4 bg-brand-muted" />
                <span>Resources</span>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                <li>
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sounds.playClick()}
                    className="inline-flex items-center gap-1.5 text-brand-muted hover:text-brand-text transition"
                  >
                    <span>Resume / CV (PDF)</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </li>
                <li>
                  <Link
                    to="/blog"
                    onClick={() => sounds.playClick()}
                    className="text-brand-muted hover:text-brand-text transition"
                  >
                    Field Notes &amp; Blogs
                  </Link>
                </li>
                <li>
                  <Link
                    to="/admin"
                    onClick={() => sounds.playClick()}
                    className="text-brand-muted hover:text-brand-text transition"
                  >
                    Admin Console
                  </Link>
                </li>
              </ul>
            </div>

            {/* Social Icon Row */}
            <div className="flex items-center gap-2 pt-1">
              {SOCIAL_LINKS.map((s) => {
                const Icon = s.icon;
                return (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    onClick={() => sounds.playClick()}
                    whileHover={reduceMotion ? undefined : { y: -2.5, scale: 1.07 }}
                    whileTap={reduceMotion ? undefined : { scale: 0.94 }}
                    transition={{ type: "spring", stiffness: 400, damping: 22 }}
                    className="w-9 h-9 rounded-xl glass-subtle hover:border-brand-primary/50 hover:text-brand-primary flex items-center justify-center text-brand-muted transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* ================= 5 & 6. COPYRIGHT + BACK TO TOP ================= */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-brand-muted">
          <div>
            © {new Date().getFullYear()} Tristan Jorge Cuartero. All rights reserved.
          </div>

          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            whileHover={reduceMotion ? undefined : { y: -2, scale: 1.03 }}
            whileTap={reduceMotion ? undefined : { scale: 0.96 }}
            transition={{ type: "spring", stiffness: 380, damping: 24 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-subtle hover:border-brand-primary/60 text-brand-text transition group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-brand-primary group-hover:-translate-y-0.5 transition-transform" />
          </motion.button>
        </div>
      </motion.div>
    </footer>
  );
}
