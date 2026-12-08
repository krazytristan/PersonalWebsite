import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp, Mail, MapPin, Activity, Sparkles } from "lucide-react";
import {
  FaGithub,
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaTiktok,
} from "react-icons/fa";
import { MagneticButton } from "./MotionPrimitives";
import { sounds } from "../utils/audio";

export default function Footer() {
  const reduceMotion = useReducedMotion();
  const scrollToTop = () => {
    sounds.playPop();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-brand-border bg-brand-bg/95 text-brand-text overflow-hidden">
      {/* Subtle Top Specular Highlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/40 to-transparent" />

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-10 border-b border-brand-border/60">
          {/* Brand & Live Telemetry */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[var(--brand-primary)] to-[var(--brand-accent)] flex items-center justify-center text-white font-mono font-bold text-xs shadow-md shadow-brand-primary/25">
                TJC
              </div>
              <div>
                <div className="font-extrabold text-base text-brand-text tracking-tight">
                  Tristan Jorge Cuartero
                </div>
                <div className="text-xs font-mono text-brand-muted">
                  Systems Architect • Full-Stack Engineer • IT Educator
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-brand-muted leading-relaxed max-w-md">
              Designing fault-tolerant cloud platforms, civic GovTech systems, and applied IoT telemetry networks from Batangas, Philippines.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel border border-brand-border text-[11px] font-mono text-brand-muted">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <Activity className="w-3.5 h-3.5 text-brand-primary" />
              <span>Cluster Operational • 99.98% SLA</span>
            </div>
          </div>

          {/* Quick Route Links */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-brand-muted font-bold">
              Navigation
            </div>
            <ul className="space-y-2 text-xs sm:text-sm font-medium text-brand-muted">
              <li>
                <Link to="/" className="hover:text-brand-primary transition">
                  Home Cockpit
                </Link>
              </li>
              <li>
                <Link to="/#about" className="hover:text-brand-primary transition">
                  About & Philosophy
                </Link>
              </li>
              <li>
                <Link to="/#projects" className="hover:text-brand-primary transition">
                  Selected Systems
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-brand-primary transition">
                  Field Notes & Insights
                </Link>
              </li>
              <li>
                <Link to="/#contact" className="hover:text-brand-primary transition">
                  Transmission Center
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social Shortcuts */}
          <div className="md:col-span-4 space-y-4">
            <div className="text-xs font-mono uppercase tracking-wider text-brand-muted font-bold">
              Direct Channels
            </div>

            <div className="space-y-2 text-xs font-mono text-brand-muted">
              <a
                href="mailto:trstnjorge@gmail.com"
                className="flex items-center gap-2 text-brand-text hover:text-brand-primary transition"
              >
                <Mail className="w-3.5 h-3.5 text-brand-primary" />
                <span>trstnjorge@gmail.com</span>
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-brand-accent" />
                <span>Batangas, Philippines (GMT+8)</span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              {[
                { icon: <FaGithub />, href: "https://github.com/krazytristan", label: "GitHub" },
                { icon: <FaLinkedinIn />, href: "https://www.linkedin.com/in/tristan-jorge-cuartero/", label: "LinkedIn" },
                { icon: <FaFacebookF />, href: "https://www.facebook.com/profile.php?id=61580976757488", label: "Facebook" },
                { icon: <FaInstagram />, href: "https://www.instagram.com/_trstnjrgcrtr_officialoppa/", label: "Instagram" },
                { icon: <FaTiktok />, href: "https://www.tiktok.com/@_trstnjrgcrtr", label: "TikTok" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  onClick={() => sounds.playClick()}
                  className="w-9 h-9 rounded-xl glass-panel border border-brand-border flex items-center justify-center text-brand-muted hover:text-brand-primary hover:border-brand-primary/50 hover:scale-105 transition"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Magnetic Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-brand-muted">
          <div>
            © {new Date().getFullYear()} Tristan Jorge Cuartero. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden md:inline-flex items-center gap-1.5 text-[11px]">
              <Sparkles className="w-3 h-3 text-brand-primary" />
              React 18 • Tailwind CSS • Framer Motion
            </span>

            <MagneticButton
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass-panel border border-brand-border text-xs font-semibold text-brand-text hover:border-brand-primary hover:text-brand-primary transition"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-brand-primary" />
            </MagneticButton>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
