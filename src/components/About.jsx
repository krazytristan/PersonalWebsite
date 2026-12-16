import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Code2,
  Copy,
  Cpu,
  FileText,
  Globe,
  GraduationCap,
  Layers,
  MapPin,
  Sparkles,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import {
  ImageReveal,
  MagneticButton,
  SpotlightCard,
  TiltCard,
} from "./MotionPrimitives";
import { getStoredProjects } from "../data/projects";
import { CANCER_STARS } from "../data/cancerConstellation";
import CancerConstellation from "./motion/CancerConstellation";
import SectionWatermark from "./motion/SectionWatermark";
import { sounds } from "../utils/audio";

const EMAIL_ADDRESS = "trstnjorge@gmail.com";

const BIO_PILLARS = [
  {
    index: "01",
    label: "Who I Am",
    accentClass: "text-brand-primary",
    tags: ["Batangas State University", "BS Computer Science", "Systems Builder"],
    body: (
      <>
        I hold a Bachelor of Science in Computer Science from{" "}
        <span className="text-brand-text font-medium">
          Batangas State University – Alangilan
        </span>
        . My work sits at the intersection of software engineering, systems
        architecture, and technical education.
      </>
    ),
  },
  {
    index: "02",
    label: "What I Do",
    accentClass: "text-brand-accent",
    tags: ["AMA Computer College – Lipa", "Full-Stack Web", "Civic GovTech"],
    body: (
      <>
        As a software developer, I design and build web applications, academic
        management platforms, and civic systems. In parallel, I serve as an{" "}
        <span className="text-brand-text font-medium">
          IT Instructor at AMA Computer College – Lipa Campus
        </span>
        , guiding students through programming fundamentals, database modeling,
        and real-world software development.
      </>
    ),
  },
  {
    index: "03",
    label: "What Drives Me",
    accentClass: "text-brand-primary",
    tags: ["Human-Centered Craft", "Maintainable Architecture", "Practical Impact"],
    body: (
      <>
        I believe great technology should do more than run—it should simplify
        workflows, improve learning experiences, and solve practical problems
        for the people who rely on it every day.
      </>
    ),
  },
];

const PROFESSIONAL_HIGHLIGHTS = [
  {
    num: "01",
    domain: "Engineering",
    title: "Software Development",
    desc: "Building functional, maintainable full-stack applications with clean architecture and defensive engineering.",
    stack: ["React", "PHP MVC", "Node.js"],
    icon: Code2,
  },
  {
    num: "02",
    domain: "Pedagogy",
    title: "IT Education",
    desc: "Teaching computer science and software engineering at AMA Computer College – Lipa Campus.",
    stack: ["CS Fundamentals", "Mentorship", "Capstone"],
    icon: GraduationCap,
  },
  {
    num: "03",
    domain: "Academic Tech",
    title: "Academic Technology",
    desc: "Developing campus portals, class scheduling systems, and optical attendance platforms for institutions.",
    stack: ["iLab", "AMATrack", "LibrarySys"],
    icon: BookOpen,
  },
  {
    num: "04",
    domain: "Architecture",
    title: "System Design",
    desc: "Designing structured, scalable, and interconnected digital workflows with normalized relational databases.",
    stack: ["MySQL", "RBAC", "Locking"],
    icon: Layers,
  },
  {
    num: "05",
    domain: "Frontend UX",
    title: "Web Application Development",
    desc: "Crafting responsive React, TypeScript, and Tailwind CSS interfaces backed by reliable APIs.",
    stack: ["TypeScript", "Tailwind", "Framer Motion"],
    icon: Globe,
  },
  {
    num: "06",
    domain: "Hardware & IoT",
    title: "Digital Innovation",
    desc: "Connecting IoT hardware telemetry, QR verification, and paperless civic platforms to solve real problems.",
    stack: ["ESP32", "Firebase", "QR Auth"],
    icon: Cpu,
  },
];

const JOURNEY_MILESTONES = [
  {
    date: "September 2024 – Present",
    category: "Career",
    current: true,
    title: "IT Instructor",
    institution: "AMA Computer College – Lipa Campus",
    desc: "Teaching computer science and IT subjects, guiding students through practical software engineering, and connecting classroom concepts with real-world systems.",
    tags: ["Higher Education", "Software Engineering", "Capstone Mentorship"],
  },
  {
    date: "2024 – Present",
    category: "Engineering",
    current: true,
    title: "Systems Architect & Software Developer",
    institution: "NEXGEN Technology IT Solutions / Civic & Academic Systems",
    desc: "Designing and deploying production platforms including Barangay Cloud ERP, QR-verified document workflows, and laboratory reservation systems.",
    tags: ["Barangay ERP", "iLab Platform", "Production Systems"],
  },
  {
    date: "2023 – 2024",
    category: "Engineering",
    current: false,
    title: "IoT & Hardware Integration Lead",
    institution: "Applied Systems & Telemetry Research",
    desc: "Developed ESP32 microcontroller sensor nodes connected to real-time cloud dashboards for environmental and capacity monitoring.",
    tags: ["ESP32", "IoT Telemetry", "Firebase Sync"],
  },
  {
    date: "2021 – 2023",
    category: "Engineering",
    current: false,
    title: "Full-Stack Software Engineer",
    institution: "Academic & Enterprise Solutions",
    desc: "Built custom attendance engines, class schedule conflict detectors, and normalized MySQL database systems for institutional operations.",
    tags: ["PHP", "MySQL", "REST APIs"],
  },
  {
    date: "BS Computer Science",
    category: "Education",
    current: false,
    title: "Bachelor of Science in Computer Science",
    institution: "Batangas State University – Alangilan",
    desc: "Completed undergraduate Computer Science studies with a focus on software engineering, database architecture, and applied systems.",
    tags: ["Computer Science", "Algorithms", "Database Architecture"],
  },
];

const TIMELINE_FILTERS = ["All", "Career", "Engineering", "Education"];

const WORK_PHILOSOPHY = [
  {
    title: "Continuous Learning",
    note: "Staying curious across evolving frameworks, systems, and pedagogy.",
  },
  {
    title: "Technology with Purpose",
    note: "Building tools that address concrete human and institutional needs.",
  },
  {
    title: "Practical Problem Solving",
    note: "Choosing clarity, reliability, and maintainability over unnecessary complexity.",
  },
  {
    title: "Collaboration",
    note: "Partnering with educators, teams, and communities to ship meaningful work.",
  },
  {
    title: "Knowledge Sharing",
    note: "Mentoring students to bridge theory and real-world software craft.",
  },
  {
    title: "Thoughtful Innovation",
    note: "Refining interfaces and systems until every interaction feels intentional.",
  },
];

export default function About({ onResume }) {
  const reduceMotion = useReducedMotion();
  const timelineRef = useRef(null);
  const copyTimerRef = useRef(null);

  const [allProjects, setAllProjects] = useState(() => getStoredProjects());
  const [portraitTone, setPortraitTone] = useState("mono"); // "mono" | "color"
  const [timelineFilter, setTimelineFilter] = useState("All");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeStarId, setActiveStarId] = useState("beta");
  const [showConstellationLines, setShowConstellationLines] = useState(true);

  const activeStar = useMemo(
    () => CANCER_STARS.find((s) => s.id === activeStarId) || CANCER_STARS[0],
    [activeStarId]
  );

  useEffect(() => {
    const syncProjects = () => setAllProjects(getStoredProjects());
    window.addEventListener("projects-updated", syncProjects);
    return () => {
      window.removeEventListener("projects-updated", syncProjects);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const featuredPreview = useMemo(() => allProjects.slice(0, 3), [allProjects]);

  const filteredMilestones = useMemo(() => {
    if (timelineFilter === "All") return JOURNEY_MILESTONES;
    return JOURNEY_MILESTONES.filter((m) => m.category === timelineFilter);
  }, [timelineFilter]);

  const impactMetrics = useMemo(
    () => [
      {
        value: "5+ Yrs",
        label: "Technical Instruction",
        detail: "University & Faculty Workshops",
      },
      {
        value: `${allProjects.length}`,
        label: "Flagship Systems",
        detail: "Academic, GovTech & IoT",
      },
      {
        value: "300+",
        label: "Active End Users",
        detail: "Students & Civic Staff",
      },
      {
        value: "BSCS",
        label: "Batangas State U.",
        detail: "Alangilan Campus",
      },
    ],
    [allProjects.length]
  );

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 65%"],
  });
  const timelineLineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const handleCopyEmail = async () => {
    sounds.playPop();
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopiedEmail(true);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL_ADDRESS}`;
    }
  };

  const handleResume = () => {
    sounds.playClick();
    if (onResume) {
      onResume();
    } else {
      window.open("/resume.pdf", "_blank", "noopener,noreferrer");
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
      id="about"
      className="relative py-20 sm:py-24 lg:py-28 bg-transparent text-brand-text overflow-x-clip border-t border-brand-border"
    >
      <SectionWatermark
        index="01"
        label="ABOUT"
        sublabel="PROFILE & PHILOSOPHY"
        direction="ltr"
      />

      {/* Subtle Atmospheric Studio Glows (radial gradients avoid heavy offscreen blur passes) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle 420px at 92% 16%, rgba(var(--brand-primary-rgb), 0.065) 0%, rgba(var(--brand-primary-rgb), 0.02) 45%, transparent 75%), radial-gradient(circle 400px at 6% 84%, rgba(var(--brand-accent-rgb), 0.055) 0%, rgba(var(--brand-accent-rgb), 0.015) 45%, transparent 75%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-16 sm:space-y-20">
        {/* ================= 1. EDITORIAL HEADER & IMPACT METRICS ================= */}
        <div className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-4xl space-y-4">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0.15, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.06 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="text-xs font-mono tracking-[0.22em] uppercase text-brand-primary"
              >
                01 / ABOUT ME
              </motion.div>

              <motion.h2
                initial={reduceMotion ? false : { opacity: 0.15, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.06 }}
                transition={{ duration: 0.55, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="text-[clamp(2.2rem,4.8vw,4.15rem)] font-black tracking-[-0.035em] leading-[0.98] text-brand-text"
              >
                Building Technology.{" "}
                <span className="gradient-brand">Empowering People.</span>{" "}
                Creating Meaningful Digital{" "}
                <span className="editorial-cursive">Experiences.</span>
              </motion.h2>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0.15, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.06 }}
                transition={{
                  duration: 0.5,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-base sm:text-lg text-brand-secondaryText font-light leading-relaxed max-w-3xl"
              >
                I&apos;m{" "}
                <strong className="font-semibold text-brand-text">
                  Tristan Jorge Cuartero
                </strong>{" "}
                — a Computer Science graduate, IT Educator, and software
                developer focused on turning complex operational needs into
                clear, dependable digital{" "}
                <span className="editorial-cursive text-brand-text">
                  systems.
                </span>
              </motion.p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleResume}
                className="btn-mono-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono font-bold text-[11px] tracking-[0.14em] uppercase"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View Resume</span>
              </button>
              <a
                href="#about-timeline"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("about-timeline");
                }}
                className="btn-mono-outline inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full glass-subtle font-mono font-semibold text-[11px] tracking-[0.14em] uppercase"
              >
                <span>Journey</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Editorial Metrics Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {impactMetrics.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={reduceMotion ? false : { opacity: 0.15, y: 16, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.08 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="p-4 sm:p-5 rounded-2xl glass-card flex flex-col justify-between gap-1.5"
              >
                <div className="text-2xl sm:text-3xl font-black tracking-tight text-brand-text tabular-nums">
                  {metric.value}
                </div>
                <div>
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-brand-primary">
                    {metric.label}
                  </div>
                  <div className="text-[11px] text-brand-muted mt-0.5">
                    {metric.detail}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ================= 2. INTERACTIVE 3D PORTRAIT & EDITORIAL DOSSIER ================= */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT: Studio 3D Portrait Composition & Celestial Card (5 Cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="relative">
              {/* Decorative Corner Blueprint Accents */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 -left-3 w-12 h-12 border-t-2 border-l-2 border-brand-primary/50 rounded-tl-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 -right-3 w-12 h-12 border-b-2 border-r-2 border-brand-accent/50 rounded-br-2xl"
              />

              <TiltCard maxTilt={6}>
                <ImageReveal className="relative aspect-[4/5] rounded-2xl overflow-hidden glass-elevated group">
                  <img
                    src="/images/BSU_6102.jpg"
                    alt="Tristan Jorge Cuartero — Systems Architect and IT Educator"
                    loading="lazy"
                    className={`w-full h-full object-cover object-top transition-all duration-700 group-hover:scale-[1.03] ${
                      portraitTone === "mono"
                        ? "grayscale contrast-[1.08] group-hover:grayscale-0"
                        : "grayscale-0"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/90 via-[#090909]/20 to-transparent pointer-events-none" />

                  {/* Top-Left Studio Tone Switcher */}
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      setPortraitTone((t) => (t === "mono" ? "color" : "mono"));
                    }}
                    aria-pressed={portraitTone === "color"}
                    title="Toggle portrait color grading"
                    className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#090909]/70 hover:bg-[#090909]/90 backdrop-blur-md border border-white/15 text-[10px] font-mono uppercase tracking-wider text-white transition cursor-pointer"
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        portraitTone === "color"
                          ? "bg-emerald-400"
                          : "bg-zinc-300"
                      }`}
                    />
                    <span>{portraitTone === "mono" ? "Mono" : "Natural"}</span>
                  </button>

                  {/* Top-Right Role Tag */}
                  <div className="hidden sm:flex absolute top-4 right-4 items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#090909]/70 backdrop-blur-md border border-white/15 text-[10px] font-mono text-white">
                    <GraduationCap className="w-3 h-3 text-[#D4D4D4]" />
                    <span>BSCS • IT Educator</span>
                  </div>

                  {/* Floating Identity Card inside Portrait Frame */}
                  <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-[#090909]/78 backdrop-blur-xl border border-white/15 text-white flex items-center justify-between gap-3">
                    <div>
                      <div className="text-xs sm:text-sm font-bold tracking-tight">
                        Tristan Jorge Cuartero
                      </div>
                      <div className="text-[10px] font-mono text-[#B3B3B3] mt-0.5">
                        BSCS • IT Instructor • Software Developer
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 border border-white/25 text-[10px] font-mono text-white shrink-0">
                      <Sparkles className="w-3 h-3 text-[#D4D4D4]" />
                      <span>PH</span>
                    </span>
                  </div>
                </ImageReveal>
              </TiltCard>
            </div>

            {/* Portrait Caption & Quick Copy Email */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-brand-muted px-1">
              <span>BSCS — BSU ALANGILAN</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 text-brand-secondaryText hover:text-brand-text transition-colors"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-500" />
                    <span className="text-emerald-500">Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3 text-brand-primary" />
                    <span>{EMAIL_ADDRESS}</span>
                  </>
                )}
              </button>
            </div>

            {/* Interactive Cancer (♋) Constellation Star-Chart Dossier */}
            <SpotlightCard className="p-5 rounded-2xl glass-card space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-brand-primary font-semibold">
                    ♋ CELESTIAL SIGNATURE
                  </div>
                  <div className="text-sm font-bold text-brand-text mt-0.5">
                    Cancer Constellation • Praesepe (M44)
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    sounds.playClick();
                    setShowConstellationLines((v) => !v);
                  }}
                  aria-pressed={showConstellationLines}
                  className="px-2.5 py-1 rounded-full glass-subtle hover:border-brand-primary/50 text-[10px] font-mono uppercase tracking-wider text-brand-secondaryText hover:text-brand-text transition"
                >
                  {showConstellationLines ? "Lines On" : "Lines Off"}
                </button>
              </div>

              <div className="rounded-xl bg-brand-bg/60 border border-brand-border p-3">
                <CancerConstellation
                  variant="interactive"
                  showLines={showConstellationLines}
                  activeStarId={activeStarId}
                  onSelectStar={setActiveStarId}
                  className="max-w-[290px] mx-auto"
                />
              </div>

              {/* Star Selector Strip */}
              <div className="flex flex-wrap gap-1.5">
                {CANCER_STARS.map((star) => {
                  const selected = activeStarId === star.id;
                  return (
                    <button
                      key={star.id}
                      type="button"
                      onClick={() => {
                        sounds.playPop();
                        setActiveStarId(star.id);
                      }}
                      className={`px-2 py-0.5 rounded-md text-[10px] font-mono transition ${
                        selected
                          ? "btn-mono-primary font-bold"
                          : "glass-subtle text-brand-muted hover:text-brand-text"
                      }`}
                    >
                      {star.bayer}
                    </button>
                  );
                })}
              </div>

              {/* Selected Star Astronomical Readout */}
              <div className="p-3 rounded-xl glass-subtle space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="font-bold text-brand-text">
                    {activeStar.name} ({activeStar.bayer})
                  </span>
                  <span className="text-[10px] text-brand-primary tabular-nums">
                    mag {activeStar.mag} • {activeStar.distance}
                  </span>
                </div>
                <p className="text-[11px] text-brand-secondaryText leading-relaxed">
                  {activeStar.note}
                </p>
              </div>
            </SpotlightCard>
          </div>

          {/* RIGHT: Structured Editorial Biography & Specs (7 Cols) */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-5"
          >
            {BIO_PILLARS.map((pillar) => (
              <SpotlightCard
                key={pillar.index}
                className="p-6 rounded-2xl glass-card space-y-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div
                    className={`text-[11px] font-mono uppercase tracking-[0.2em] font-semibold ${pillar.accentClass}`}
                  >
                    {pillar.index} // {pillar.label}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {pillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md glass-subtle text-[10px] font-mono text-brand-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-sm sm:text-base text-brand-secondaryText leading-relaxed">
                  {pillar.body}
                </p>
              </SpotlightCard>
            ))}

            {/* Structured Quick Specs Grid */}
            <div className="pt-2 grid sm:grid-cols-2 gap-3.5 text-sm">
              <div className="p-4 rounded-2xl glass-subtle space-y-1">
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-brand-muted">
                  Education
                </div>
                <div className="text-brand-text font-semibold">
                  BS Computer Science
                </div>
                <div className="text-xs text-brand-muted">
                  Batangas State University – Alangilan
                </div>
              </div>

              <div className="p-4 rounded-2xl glass-subtle space-y-1">
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-brand-muted">
                  Current Academic Role
                </div>
                <div className="text-brand-text font-semibold">
                  IT Instructor
                </div>
                <div className="text-xs text-brand-muted">
                  AMA Computer College – Lipa Campus
                </div>
              </div>

              <div className="p-4 rounded-2xl glass-subtle space-y-1">
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-brand-muted">
                  Location
                </div>
                <div className="inline-flex items-center gap-1.5 text-brand-text font-medium text-xs sm:text-sm">
                  <MapPin className="w-3.5 h-3.5 text-brand-primary shrink-0" />
                  <span>Lipa City, Batangas, Philippines</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl glass-subtle space-y-2">
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-brand-muted">
                  Profiles
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="https://github.com/krazytristan"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sounds.playClick()}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-brand-text hover:text-brand-primary transition"
                  >
                    <FaGithub className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/tristan-jorge-cuartero/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sounds.playClick()}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-brand-text hover:text-brand-primary transition"
                  >
                    <FaLinkedinIn className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ================= 3. PROFESSIONAL HIGHLIGHTS GRID ================= */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-brand-border">
            <div>
              <div className="text-xs font-mono tracking-[0.2em] uppercase text-brand-primary mb-2">
                PROFESSIONAL HIGHLIGHTS
              </div>
              <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-brand-text">
                Core Areas of <span className="editorial-cursive">Focus</span>
              </h3>
            </div>
            <p className="text-xs font-mono text-brand-muted uppercase tracking-wider">
              Architecture • Engineering • Education
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROFESSIONAL_HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.num}
                  initial={reduceMotion ? false : { opacity: 0.15, y: 18, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.06 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <TiltCard maxTilt={5} className="h-full">
                    <SpotlightCard className="h-full p-6 rounded-2xl glass-card flex flex-col justify-between gap-5">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono font-bold text-brand-primary">
                              {item.num}
                            </span>
                            <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-brand-muted">
                              / {item.domain}
                            </span>
                          </div>
                          <div className="w-9 h-9 rounded-xl bg-brand-subtle border border-brand-border text-brand-primary flex items-center justify-center">
                            <Icon className="w-4 h-4" />
                          </div>
                        </div>

                        <h4 className="text-lg font-bold text-brand-text">
                          {item.title}
                        </h4>

                        <p className="text-sm text-brand-secondaryText leading-relaxed">
                          {item.desc}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-brand-border/70 flex flex-wrap gap-1.5">
                        {item.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-md glass-subtle text-[10px] font-mono text-brand-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </SpotlightCard>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ================= 4. PERSONAL JOURNEY / FILTERABLE TIMELINE ================= */}
        <div
          id="about-timeline"
          className="grid lg:grid-cols-12 gap-12 items-start scroll-mt-24"
        >
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            <div className="space-y-3">
              <div className="text-xs font-mono tracking-[0.2em] uppercase text-brand-primary">
                PERSONAL JOURNEY
              </div>
              <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-brand-text">
                Academic &amp; Career{" "}
                <span className="editorial-cursive">Path</span>
              </h3>
              <p className="text-sm text-brand-secondaryText leading-relaxed max-w-sm">
                Key milestones across university studies, higher education
                instruction, and production systems{" "}
                <span className="editorial-cursive text-brand-text">
                  engineering.
                </span>
              </p>
            </div>

            {/* Interactive Milestone Category Filter */}
            <div
              role="group"
              aria-label="Filter career milestones"
              className="flex flex-wrap gap-1.5"
            >
              {TIMELINE_FILTERS.map((cat) => {
                const active = timelineFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      setTimelineFilter(cat);
                    }}
                    aria-pressed={active}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-wider transition ${
                      active
                        ? "btn-mono-primary font-bold"
                        : "glass-subtle text-brand-secondaryText hover:text-brand-text hover:border-brand-primary/50"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-brand-muted border-t border-brand-border max-w-sm">
              <span>
                Showing {filteredMilestones.length} of{" "}
                {JOURNEY_MILESTONES.length} milestones
              </span>
              <a
                href="#achievements"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("achievements");
                }}
                className="inline-flex items-center gap-1 text-brand-primary hover:underline"
              >
                <span>Certificates</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div
            ref={timelineRef}
            className="lg:col-span-8 relative pl-7 sm:pl-10 flex flex-col gap-6"
          >
            {/* Static Vertical Hairline */}
            <div className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-brand-border" />

            {/* Scroll-Linked Animated Indicator */}
            {!reduceMotion && (
              <motion.div
                style={{ scaleY: timelineLineScaleY, originY: 0 }}
                className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-[var(--brand-primary)] via-[var(--brand-accent)] to-transparent"
              />
            )}

            <AnimatePresence mode="popLayout">
              {filteredMilestones.map((item, idx) => (
                <motion.div
                  key={item.date + item.title}
                  layout={!reduceMotion}
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative group"
                >
                  <span
                    className={`absolute -left-[25px] sm:-left-[34px] top-6 w-2.5 h-2.5 rounded-full bg-brand-bg border-2 transition-all group-hover:scale-125 ${
                      item.current
                        ? "border-emerald-500 group-hover:bg-emerald-500"
                        : "border-brand-primary group-hover:bg-brand-primary"
                    }`}
                  />

                  <div className="p-5 sm:p-6 rounded-2xl glass-card hover:-translate-y-0.5 transition-all space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-xs font-mono uppercase tracking-wider text-brand-primary">
                        {item.date}
                      </div>
                      <div className="flex items-center gap-2">
                        {item.current && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full glass-subtle text-[10px] font-mono uppercase tracking-wider text-brand-text">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span>Active</span>
                          </span>
                        )}
                        <span className="px-2.5 py-0.5 rounded-full glass-subtle text-[10px] font-mono uppercase tracking-wider text-brand-muted">
                          {item.category}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-lg sm:text-xl font-bold text-brand-text">
                        {item.title}
                      </h4>
                      <div className="text-xs sm:text-sm font-medium text-brand-muted mt-0.5">
                        {item.institution}
                      </div>
                    </div>

                    <p className="text-sm text-brand-secondaryText leading-relaxed">
                      {item.desc}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md glass-subtle text-[10px] font-mono text-brand-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* ================= 5. WORK PHILOSOPHY ================= */}
        <div className="pt-10 border-t border-brand-border space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <div className="text-xs font-mono tracking-[0.2em] uppercase text-brand-primary">
                WORK PHILOSOPHY
              </div>
              <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-brand-text">
                Principles That Guide My{" "}
                <span className="editorial-cursive">Craft.</span>
              </h3>
            </div>

            <blockquote className="lg:max-w-md pl-4 border-l-2 border-brand-primary/45 text-xs sm:text-sm font-mono text-brand-secondaryText italic leading-relaxed">
              &ldquo;Good systems respect both the engineers who maintain them
              and the communities who depend on them.&rdquo;
            </blockquote>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {WORK_PHILOSOPHY.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={reduceMotion ? false : { opacity: 0.15, y: 14, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.06 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={reduceMotion ? undefined : { y: -3 }}
                className="group relative overflow-hidden p-5 rounded-2xl glass-subtle hover:border-brand-primary/45 transition-all space-y-2"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--brand-primary)]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                />
                <div className="flex items-center gap-2.5">
                  <span className="text-[11px] font-mono font-bold text-brand-primary">
                    0{idx + 1}
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-brand-text">
                    {item.title}
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-brand-secondaryText leading-relaxed">
                  {item.note}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ================= 6. CONNECT ABOUT TO MY PROJECTS ================= */}
        {featuredPreview.length > 0 && (
          <div className="pt-10 border-t border-brand-border space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="text-xs font-mono tracking-[0.2em] uppercase text-brand-primary mb-2">
                  SELECTED SYSTEMS PREVIEW
                </div>
                <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-brand-text">
                  From Ideas to Working{" "}
                  <span className="editorial-cursive">Software.</span>
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <MagneticButton
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("projects");
                  }}
                  className="btn-mono-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono font-bold text-xs uppercase tracking-wider shadow-lg"
                >
                  <span>Explore My Projects</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </MagneticButton>
                <MagneticButton
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("contact");
                  }}
                  className="btn-mono-outline inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-subtle font-mono font-semibold text-xs uppercase tracking-wider"
                >
                  <span>Contact Me</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-brand-primary" />
                </MagneticButton>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {featuredPreview.map((project, idx) => {
                const extraStackCount = Math.max(
                  0,
                  (project.stack?.length || 0) - 3
                );
                return (
                  <motion.div
                    key={project.id || project.slug}
                    initial={reduceMotion ? false : { opacity: 0.15, y: 18, scale: 0.97 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: false, amount: 0.06 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                  >
                    <TiltCard maxTilt={5} className="h-full">
                      <Link
                        to={`/projects/${project.slug || project.id}`}
                        onClick={() => sounds.playClick()}
                        className="group h-full rounded-2xl glass-card overflow-hidden flex flex-col justify-between hover:border-brand-primary/50 transition-all"
                      >
                        <div>
                          <div className="relative aspect-[16/10] overflow-hidden bg-brand-surface border-b border-brand-border">
                            {project.image ? (
                              <img
                                src={project.image}
                                alt={project.title}
                                loading="lazy"
                                className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-[1.04] transition-all duration-500"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-xs font-mono text-brand-muted">
                                {project.category || "System"}
                              </div>
                            )}

                            {(project.badge || project.year) && (
                              <div className="absolute top-3 left-3 flex items-center gap-1.5">
                                {project.badge && (
                                  <span className="px-2.5 py-0.5 rounded-full bg-[#090909]/75 backdrop-blur-md border border-white/15 text-[10px] font-mono text-white">
                                    {project.badge}
                                  </span>
                                )}
                                {project.year && (
                                  <span className="px-2 py-0.5 rounded-full bg-[#090909]/75 backdrop-blur-md border border-white/15 text-[10px] font-mono text-[#D4D4D4]">
                                    {project.year}
                                  </span>
                                )}
                              </div>
                            )}
                          </div>

                          <div className="p-5 space-y-2.5">
                            <h4 className="text-base sm:text-lg font-bold text-brand-text group-hover:text-brand-primary transition-colors flex items-center justify-between gap-2">
                              <span className="truncate">{project.title}</span>
                              <ArrowUpRight className="w-4 h-4 shrink-0 opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </h4>
                            <p className="text-xs sm:text-sm text-brand-secondaryText line-clamp-2 leading-relaxed">
                              {project.desc}
                            </p>
                          </div>
                        </div>

                        <div className="px-5 pb-5 flex flex-wrap gap-1.5">
                          {(project.stack || []).slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded-md glass-subtle text-[10px] font-mono text-brand-muted"
                            >
                              {tech}
                            </span>
                          ))}
                          {extraStackCount > 0 && (
                            <span className="px-2 py-0.5 rounded-md glass-subtle text-[10px] font-mono text-brand-primary">
                              +{extraStackCount}
                            </span>
                          )}
                        </div>
                      </Link>
                    </TiltCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
