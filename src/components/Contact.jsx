import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  Mail,
  Copy,
  Check,
  Send,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  RotateCcw,
} from "lucide-react";
import {
  FaGithub,
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaTiktok,
} from "react-icons/fa";
import { sounds } from "../utils/audio";
import { KineticRule, MagneticButton, TiltCard } from "./MotionPrimitives";
import SectionWatermark from "./motion/SectionWatermark";

/* ================= EMAILJS PUBLIC CLIENT CONFIG ================= */
const EMAILJS_SERVICE_ID = "service_u6uxs3o";
const EMAILJS_TEMPLATE_ID = "template_3pvxbd6";
const EMAILJS_PUBLIC_KEY = "QqMzu1L0vi8mE7GeF";

const INQUIRY_TYPES = [
  "Collaboration",
  "Project Inquiry",
  "Career Opportunity",
  "Academic/Professional Inquiry",
  "Other",
];

const SOCIAL_PROFILES = [
  {
    name: "GitHub",
    handle: "@krazytristan",
    href: "https://github.com/krazytristan",
    icon: FaGithub,
  },
  {
    name: "LinkedIn",
    handle: "tristan-jorge-cuartero",
    href: "https://www.linkedin.com/in/tristan-jorge-cuartero/",
    icon: FaLinkedinIn,
  },
  {
    name: "Facebook",
    handle: "Tristan Jorge Cuartero",
    href: "https://www.facebook.com/profile.php?id=61580976757488",
    icon: FaFacebookF,
  },
  {
    name: "Instagram",
    handle: "@_trstnjrgcrtr_officialoppa",
    href: "https://www.instagram.com/_trstnjrgcrtr_officialoppa/",
    icon: FaInstagram,
  },
  {
    name: "TikTok",
    handle: "@_trstnjrgcrtr",
    href: "https://www.tiktok.com/@_trstnjrgcrtr",
    icon: FaTiktok,
  },
];

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  inquiryType: INQUIRY_TYPES[0],
  message: "",
};

export default function Contact() {
  const reduceMotion = useReducedMotion();
  const emailAddress = "trstnjorge@gmail.com";

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // "idle" | "sending" | "success" | "error"
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setLocalTime(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Manila",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = window.setInterval(updateTime, 30000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const handlePrefill = (e) => {
      const detail = e?.detail || {};
      setStatus("idle");
      setErrors({});
      setForm((prev) => ({
        ...prev,
        subject: detail.subject || prev.subject,
        inquiryType:
          detail.inquiryType && INQUIRY_TYPES.includes(detail.inquiryType)
            ? detail.inquiryType
            : prev.inquiryType,
        message: detail.message || prev.message,
      }));
    };
    window.addEventListener("portfolio-contact-prefill", handlePrefill);
    return () =>
      window.removeEventListener("portfolio-contact-prefill", handlePrefill);
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    sounds.playSuccess();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim()) {
      nextErrors.subject = "Please enter a subject.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = "Please enter a message of at least 10 characters.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    if (!validate()) return;

    setStatus("sending");
    sounds.playClick();

    // Persist to local Admin Inbox
    try {
      const existing = JSON.parse(
        localStorage.getItem("admin_portfolio_messages") || "[]"
      );
      const record = {
        id: "msg_" + Date.now(),
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        inquiryType: form.inquiryType,
        message: `[${form.inquiryType}] ${form.subject.trim()} — ${form.message.trim()}`,
        date: new Date().toISOString(),
        read: false,
      };
      localStorage.setItem(
        "admin_portfolio_messages",
        JSON.stringify([record, ...existing])
      );
      window.dispatchEvent(new CustomEvent("admin-new-message"));
    } catch {
      // ignore storage errors
    }

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          subject: `[${form.inquiryType}] ${form.subject.trim()}`,
          message: form.message.trim(),
        },
        EMAILJS_PUBLIC_KEY
      );

      setStatus("success");
      sounds.playSuccess();
      setForm(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      console.error("Email delivery failed:", err);
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 lg:py-36 bg-transparent text-brand-text overflow-hidden border-t border-brand-border"
    >
      <SectionWatermark
        index="08"
        label="CONTACT"
        sublabel="TRANSMISSION CENTER"
        direction="rtl"
      />

      {/* Subtle Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[440px]"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 50% 88%, rgba(var(--brand-primary-rgb), 0.065) 0%, rgba(var(--brand-accent-rgb), 0.02) 45%, transparent 76%)",
        }}
      />

      {/* Copy Toast */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-6 right-6 z-[999] px-4 py-3 rounded-xl bg-zinc-950/95 border border-emerald-500/40 text-emerald-400 shadow-2xl flex items-center gap-2 text-xs font-mono"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Copied {emailAddress}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* ================= SECTION HEADER ================= */}
        <div className="max-w-3xl space-y-4 mb-14 sm:mb-20">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0.15, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.06 }}
            className="inline-flex items-center gap-3 text-xs font-mono tracking-[0.22em] uppercase text-brand-primary"
          >
            <KineticRule className="w-8 bg-brand-muted" />
            <span>08 / LET&apos;S CONNECT</span>
          </motion.div>

          <motion.h2
            initial={reduceMotion ? false : { opacity: 0.15, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.06 }}
            transition={{ delay: 0.05 }}
            className="text-[clamp(2.25rem,5.2vw,4.35rem)] font-black tracking-[-0.035em] leading-[0.98] text-brand-text"
          >
            Have an Idea? Let&apos;s Build Something{" "}
            <span className="gradient-brand editorial-cursive">
              Meaningful.
            </span>
          </motion.h2>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0.15, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.06 }}
            transition={{ delay: 0.12 }}
            className="text-base sm:text-lg text-brand-muted leading-relaxed max-w-2xl"
          >
            Whether you&apos;re interested in collaborating on a project, discussing technology, exploring opportunities, or simply connecting, I&apos;d be glad to hear from{" "}
            <span className="editorial-cursive text-brand-text">you.</span>
          </motion.p>
        </div>

        {/* ================= TWO-COLUMN CONTACT LAYOUT ================= */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT COLUMN — CONTACT INFORMATION */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0.15, y: 18, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.06 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-8"
          >
            {/* Availability & Location Card */}
            <TiltCard maxTilt={4}>
              <div className="p-6 rounded-2xl bg-brand-card border border-brand-border space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-mono text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Open for Systems &amp; Academic Collaboration</span>
                </div>

                <div className="space-y-3">
                  <div className="text-[11px] font-mono uppercase tracking-widest text-brand-muted">
                    Direct Email
                  </div>
                  <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-brand-bg border border-brand-border">
                    <a
                      href={`mailto:${emailAddress}`}
                      className="flex items-center gap-2.5 text-xs sm:text-sm font-mono text-brand-text hover:text-brand-primary transition truncate"
                    >
                      <Mail className="w-4 h-4 text-brand-primary shrink-0" />
                      <span className="truncate">{emailAddress}</span>
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-brand-border text-[11px] font-mono text-brand-text transition shrink-0 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="pt-4 border-t border-brand-border grid grid-cols-2 gap-4 text-xs">
                  <div className="space-y-1">
                    <div className="text-[10px] font-mono uppercase text-brand-muted flex items-center gap-1.5">
                      <MapPin className="w-3 h-3 text-brand-primary" />
                      <span>Location</span>
                    </div>
                    <div className="text-brand-text font-medium">
                      Batangas, Philippines
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-[10px] font-mono uppercase text-brand-muted flex items-center gap-1.5">
                      <Clock className="w-3 h-3 text-brand-accent" />
                      <span>Local Time</span>
                    </div>
                    <div className="text-brand-text font-mono">
                      {localTime || "GMT+8"} (PHT)
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard>

            {/* Social & Professional Profiles */}
            <div className="space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-widest text-brand-muted">
                Social &amp; Professional Profiles
              </div>
              <div className="divide-y divide-white/[0.06] border-y border-brand-border">
                {SOCIAL_PROFILES.map((item, sIdx) => {
                  const Icon = item.icon;
                  return (
                    <motion.a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => sounds.playClick()}
                      initial={reduceMotion ? false : { opacity: 0.25, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: false, amount: 0.08 }}
                      transition={{ duration: 0.32, delay: sIdx * 0.05 }}
                      whileHover={reduceMotion ? undefined : { x: 4 }}
                      className="group py-3.5 flex items-center justify-between gap-4 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon className="w-4 h-4 text-brand-muted group-hover:text-brand-primary transition-colors shrink-0" />
                        <span className="text-sm font-medium text-brand-text group-hover:text-brand-primary transition-colors">
                          {item.name}
                        </span>
                        <span className="text-xs font-mono text-brand-muted truncate hidden sm:inline">
                          {item.handle}
                        </span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-brand-muted group-hover:text-brand-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN — CONTACT FORM */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0.15, y: 18, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.06 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7 p-6 sm:p-8 rounded-3xl glass-elevated"
          >
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="contact-success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="py-12 text-center space-y-5"
                >
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-brand-text">
                      Message Sent Successfully
                    </h3>
                    <p className="text-sm text-brand-muted max-w-md mx-auto leading-relaxed">
                      Thank you for reaching out. Your inquiry has been dispatched and logged. I&apos;ll get back to you as soon as possible.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      setStatus("idle");
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-subtle hover:border-brand-primary text-xs font-mono font-semibold text-brand-text transition"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Send Another Message</span>
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  onSubmit={onSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-5"
                >
                  {status === "error" && (
                    <div
                      role="alert"
                      className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-xs sm:text-sm flex items-start gap-2.5"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>
                        Unable to send message via email delivery right now. Please try again or email{" "}
                        <a href={`mailto:${emailAddress}`} className="underline font-semibold">
                          {emailAddress}
                        </a>{" "}
                        directly.
                      </span>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] font-mono uppercase tracking-wider text-brand-muted mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => handleFieldChange("name", e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        placeholder="Tristan Jorge Cuartero"
                        className={`w-full px-4 py-3 rounded-xl glass-subtle text-sm text-brand-text placeholder-brand-muted focus:outline-none transition ${
                          errors.name
                            ? "border-rose-500/70 focus:border-rose-400"
                            : "border-brand-border focus:border-brand-primary"
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] font-mono uppercase tracking-wider text-brand-muted mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => handleFieldChange("email", e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        placeholder="you@example.com"
                        className={`w-full px-4 py-3 rounded-xl glass-subtle text-sm text-brand-text placeholder-brand-muted focus:outline-none transition ${
                          errors.email
                            ? "border-rose-500/70 focus:border-rose-400"
                            : "border-brand-border focus:border-brand-primary"
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-[11px] font-mono uppercase tracking-wider text-brand-muted mb-1.5"
                      >
                        Subject *
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={form.subject}
                        onChange={(e) => handleFieldChange("subject", e.target.value)}
                        aria-invalid={Boolean(errors.subject)}
                        placeholder="System Architecture Inquiry"
                        className={`w-full px-4 py-3 rounded-xl glass-subtle text-sm text-brand-text placeholder-brand-muted focus:outline-none transition ${
                          errors.subject
                            ? "border-rose-500/70 focus:border-rose-400"
                            : "border-brand-border focus:border-brand-primary"
                        }`}
                      />
                      {errors.subject && (
                        <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
                      )}
                    </div>

                    <div>
                      <span
                        id="contact-inquiry-label"
                        className="block text-[11px] font-mono uppercase tracking-wider text-brand-muted mb-2"
                      >
                        Inquiry Type
                      </span>
                      <div
                        role="radiogroup"
                        aria-labelledby="contact-inquiry-label"
                        className="flex flex-wrap gap-2"
                      >
                        {INQUIRY_TYPES.map((type) => {
                          const isSelected = form.inquiryType === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              role="radio"
                              aria-checked={isSelected}
                              onClick={() => {
                                sounds.playClick();
                                handleFieldChange("inquiryType", type);
                              }}
                              className={`relative px-3.5 py-1.5 rounded-full text-[11px] font-mono border transition-colors cursor-pointer ${
                                isSelected
                                  ? "text-brand-onPrimary font-bold border-transparent"
                                  : "glass-subtle text-brand-secondaryText hover:text-brand-text border-brand-border hover:border-brand-primary/40"
                              }`}
                            >
                              {isSelected && (
                                <motion.span
                                  layoutId="contact-inquiry-pill"
                                  transition={{
                                    type: "spring",
                                    stiffness: 380,
                                    damping: 30,
                                  }}
                                  className="absolute inset-0 rounded-full bg-brand-primary -z-0"
                                />
                              )}
                              <span className="relative z-10">{type}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-mono uppercase tracking-wider text-brand-muted mb-1.5"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => handleFieldChange("message", e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      placeholder="Share details about your project, collaboration idea, or inquiry..."
                      className={`w-full px-4 py-3 rounded-xl glass-subtle text-sm text-brand-text placeholder-brand-muted focus:outline-none transition resize-y ${
                        errors.message
                          ? "border-rose-500/70 focus:border-rose-400"
                          : "border-brand-border focus:border-brand-primary"
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                    )}
                  </div>

                  <div className="pt-2">
                    <MagneticButton
                      type="submit"
                      sheen
                      disabled={status === "sending"}
                      className="btn-mono-primary w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full font-mono font-bold text-xs uppercase tracking-[0.14em] shadow-lg"
                    >
                      {status === "sending" ? (
                        <>
                          <span className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Submit Message</span>
                        </>
                      )}
                    </MagneticButton>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
