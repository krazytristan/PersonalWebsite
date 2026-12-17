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
  Compass,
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
import { MagneticButton, SpotlightCard, TiltCard } from "./MotionPrimitives";
import {
  AboutPortrait3DVault,
  CancerCelestialGimbal3D,
} from "./motion/About3DStage";
import SectionWatermark from "./motion/SectionWatermark";
import { CANCER_STARS } from "../data/cancerConstellation";
import { getStoredProjects } from "../data/projects";
import { sounds } from "../utils/audio";

const EMAIL_ADDRESS = "trstnjorge@gmail.com";

const IDENTITY_LENSES = [
  { id: "all", label: "All Roles" },
  { id: "architect", label: "Systems Architect" },
  { id: "educator", label: "IT Educator" },
];

const OBSERVATORY_TABS = [
  { id: "focus", label: "Core Focus (6)" },
  { id: "philosophy", label: "Craft Principles (6)" },
];

const BIO_PILLARS = [
  {
    index: "01",
    label: "Who I Am",
    lens: "educator",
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
    lens: "both",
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
    lens: "architect",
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
    lens: "architect",
    title: "Software Development",
    desc: "Building functional, maintainable full-stack applications with clean architecture and defensive engineering.",
    stack: ["React", "PHP MVC", "Node.js"],
    icon: Code2,
  },
  {
    num: "02",
    domain: "Pedagogy",
    lens: "educator",
    title: "IT Education",
    desc: "Teaching computer science and software engineering at AMA Computer College – Lipa Campus.",
    stack: ["CS Fundamentals", "Mentorship", "Capstone"],
    icon: GraduationCap,
  },
  {
    num: "03",
    domain: "Academic Tech",
    lens: "both",
    title: "Academic Technology",
    desc: "Developing campus portals, class scheduling systems, and optical attendance platforms for institutions.",
    stack: ["iLab", "AMATrack", "LibrarySys"],
    icon: BookOpen,
  },
  {
    num: "04",
    domain: "Architecture",
    lens: "architect",
    title: "System Design",
    desc: "Designing structured, scalable, and interconnected digital workflows with normalized relational databases.",
    stack: ["MySQL", "RBAC", "Locking"],
    icon: Layers,
  },
  {
    num: "05",
    domain: "Frontend UX",
    lens: "architect",
    title: "Web Application Development",
    desc: "Crafting responsive React, TypeScript, and Tailwind CSS interfaces backed by reliable APIs.",
    stack: ["TypeScript", "Tailwind", "Framer Motion"],
    icon: Globe,
  },
  {
    num: "06",
    domain: "Hardware & IoT",
    lens: "architect",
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
    lens: "educator",
    current: true,
    title: "IT Instructor",
    institution: "AMA Computer College – Lipa Campus",
    desc: "Teaching computer science and IT subjects, guiding students through practical software engineering, and connecting classroom concepts with real-world systems.",
    tags: ["Higher Education", "Software Engineering", "Capstone Mentorship"],
  },
  {
    date: "2024 – Present",
    category: "Engineering",
    lens: "architect",
    current: true,
    title: "Systems Architect & Software Developer",
    institution: "NEXGEN Technology IT Solutions / Civic & Academic Systems",
    desc: "Designing and deploying production platforms including Barangay Cloud ERP, QR-verified document workflows, and laboratory reservation systems.",
    tags: ["Barangay ERP", "iLab Platform", "Production Systems"],
  },
  {
    date: "2023 – 2024",
    category: "Engineering",
    lens: "architect",
    current: false,
    title: "IoT & Hardware Integration Lead",
    institution: "Applied Systems & Telemetry Research",
    desc: "Developed ESP32 microcontroller sensor nodes connected to real-time cloud dashboards for environmental and capacity monitoring.",
    tags: ["ESP32", "IoT Telemetry", "Firebase Sync"],
  },
  {
    date: "2021 – 2023",
    category: "Engineering",
    lens: "architect",
    current: false,
    title: "Full-Stack Software Engineer",
    institution: "Academic & Enterprise Solutions",
    desc: "Built custom attendance engines, class schedule conflict detectors, and normalized MySQL database systems for institutional operations.",
    tags: ["PHP", "MySQL", "REST APIs"],
  },
  {
    date: "BS Computer Science",
    category: "Education",
    lens: "both",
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
    tag: "Growth",
    note: "Staying curious across evolving frameworks, systems, and pedagogy.",
  },
  {
    title: "Technology with Purpose",
    tag: "Impact",
    note: "Building tools that address concrete human and institutional needs.",
  },
  {
    title: "Practical Problem Solving",
    tag: "Clarity",
    note: "Choosing clarity, reliability, and maintainability over unnecessary complexity.",
  },
  {
    title: "Collaboration",
    tag: "Partnership",
    note: "Partnering with educators, teams, and communities to ship meaningful work.",
  },
  {
    title: "Knowledge Sharing",
    tag: "Mentorship",
    note: "Mentoring students to bridge theory and real-world software craft.",
  },
  {
    title: "Thoughtful Innovation",
    tag: "Intent",
    note: "Refining interfaces and systems until every interaction feels intentional.",
  },
];

function isLensMatch(itemLens, activeLens) {
  if (activeLens === "all" || itemLens === "both") return true;
  return itemLens === activeLens;
}

export default function About({ onResume }) {
  const reduceMotion = useReducedMotion();
  const timelineRef = useRef(null);
  const copyTimerRef = useRef(null);

  const [allProjects, setAllProjects] = useState(() => getStoredProjects());
  const [portraitTone, setPortraitTone] = useState("mono");
  const [activeLens, setActiveLens] = useState("all");
  const [activePillar, setActivePillar] = useState("01");
  const [observatoryTab, setObservatoryTab] = useState("focus");
  const [timelineFilter, setTimelineFilter] = useState("All");
  const [selectedMilestoneKey, setSelectedMilestoneKey] = useState(
    () => `${JOURNEY_MILESTONES[0].date}${JOURNEY_MILESTONES[0].title}`
  );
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
        code: "01",
        value: "5+ Yrs",
        label: "Technical Instruction",
        detail: "University & Faculty Workshops",
      },
      {
        code: "02",
        value: `${allProjects.length}`,
        label: "Flagship Systems",
        detail: "Academic, GovTech & IoT",
      },
      {
        code: "03",
        value: "300+",
        label: "Active End Users",
        detail: "Students & Civic Staff",
      },
      {
        code: "04",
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

      {/* Subtle Atmospheric Studio Glows (transparent to global 3D canvas) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle 420px at 92% 14%, rgba(var(--brand-primary-rgb), 0.065) 0%, rgba(var(--brand-primary-rgb), 0.02) 45%, transparent 75%), radial-gradient(circle 400px at 6% 84%, rgba(var(--brand-accent-rgb), 0.055) 0%, rgba(var(--brand-accent-rgb), 0.015) 45%, transparent 75%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-16 sm:space-y-20">
        {/* ================= ACT 1: EDITORIAL HEADER, IDENTITY LENS & 3D TELEMETRY ================= */}
        <div className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-4xl space-y-4">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0.15, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.06 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-2.5 text-xs font-mono tracking-[0.22em] uppercase text-brand-primary"
              >
                <span>01 / ABOUT ME</span>
                <span className="text-brand-border">•</span>
                <span className="text-brand-muted">EXECUTIVE DOSSIER</span>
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

            <div className="flex flex-col sm:flex-row lg:flex-col lg:items-end gap-3 shrink-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleResume}
                  className="btn-mono-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono font-bold text-[11px] tracking-[0.14em] uppercase cursor-pointer"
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

              {/* Dual-Role Identity Lens Filter */}
              <div
                role="group"
                aria-label="Filter dossier spotlight by role"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full glass-subtle"
              >
                {IDENTITY_LENSES.map((lens) => {
                  const selected = activeLens === lens.id;
                  return (
                    <button
                      key={lens.id}
                      type="button"
                      onClick={() => {
                        sounds.playClick();
                        setActiveLens(lens.id);
                      }}
                      aria-pressed={selected}
                      className={`px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider transition cursor-pointer ${
                        selected
                          ? "btn-mono-primary font-bold shadow-sm"
                          : "text-brand-muted hover:text-brand-text"
                      }`}
                    >
                      {lens.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 3D Depth-Layered Impact Telemetry Strip */}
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
              >
                <TiltCard maxTilt={6} className="h-full preserve-3d">
                  <div className="h-full p-4 sm:p-5 rounded-2xl glass-card flex flex-col justify-between gap-2.5 preserve-3d">
                    <div className="flex items-start justify-between gap-2 preserve-3d">
                      <div
                        style={
                          reduceMotion
                            ? undefined
                            : { transform: "translateZ(20px)" }
                        }
                        className="text-2xl sm:text-3xl font-black tracking-tight text-brand-text tabular-nums"
                      >
                        {metric.value}
                      </div>
                      <span
                        style={
                          reduceMotion
                            ? undefined
                            : { transform: "translateZ(12px)" }
                        }
                        className="text-[10px] font-mono text-brand-muted/80 border border-brand-border rounded-md px-1.5 py-0.5"
                      >
                        {metric.code}
                      </span>
                    </div>
                    <div
                      style={
                        reduceMotion
                          ? undefined
                          : { transform: "translateZ(12px)" }
                      }
                    >
                      <div className="text-xs font-mono font-bold uppercase tracking-wider text-brand-primary">
                        {metric.label}
                      </div>
                      <div className="text-[11px] text-brand-muted mt-0.5">
                        {metric.detail}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ================= ACT 2: 3D PORTRAIT VAULT & INTERACTIVE DOSSIER ================= */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT: 3D Multi-Plane Portrait Vault (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            <AboutPortrait3DVault
              portraitTone={portraitTone}
              onToggleTone={() => {
                sounds.playClick();
                setPortraitTone((t) => (t === "mono" ? "color" : "mono"));
              }}
              activeLens={activeLens}
            />

            {/* Portrait Caption & Quick Copy Email */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-brand-muted px-1">
              <span>BSCS — BSU ALANGILAN</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 text-brand-secondaryText hover:text-brand-text transition-colors cursor-pointer"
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
          </div>

          {/* RIGHT: Interactive Identity Pillars & 3D Credentials Bento (7 Cols) */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0.15, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-4"
          >
            {BIO_PILLARS.map((pillar) => {
              const selected = activePillar === pillar.index;
              const matchedLens = isLensMatch(pillar.lens, activeLens);
              return (
                <div
                  key={pillar.index}
                  onClick={() => {
                    sounds.playPop();
                    setActivePillar(pillar.index);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      sounds.playPop();
                      setActivePillar(pillar.index);
                    }
                  }}
                  aria-pressed={selected}
                  className={`transition-all duration-300 cursor-pointer rounded-3xl ${
                    matchedLens ? "opacity-100" : "opacity-55 hover:opacity-100"
                  }`}
                >
                  <SpotlightCard
                    className={`p-5 sm:p-6 rounded-2xl glass-card space-y-3 transition-all ${
                      selected
                        ? "border-brand-primary/55 shadow-lg"
                        : "hover:border-brand-primary/35"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-1.5 h-1.5 rounded-full transition-colors ${
                            selected ? "bg-brand-primary" : "bg-brand-border"
                          }`}
                        />
                        <span
                          className={`text-[11px] font-mono uppercase tracking-[0.2em] font-semibold ${pillar.accentClass}`}
                        >
                          {pillar.index} // {pillar.label}
                        </span>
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
                </div>
              );
            })}

            {/* Structured 3D Quick Credentials Bento */}
            <div className="pt-1 grid sm:grid-cols-2 gap-3.5 text-sm">
              <TiltCard maxTilt={5} className="h-full preserve-3d">
                <div className="h-full p-4 rounded-2xl glass-subtle space-y-1 preserve-3d">
                  <div
                    style={reduceMotion ? undefined : { transform: "translateZ(10px)" }}
                    className="text-[10px] font-mono uppercase tracking-[0.18em] text-brand-muted"
                  >
                    Education
                  </div>
                  <div
                    style={reduceMotion ? undefined : { transform: "translateZ(16px)" }}
                    className="text-brand-text font-semibold"
                  >
                    BS Computer Science
                  </div>
                  <div className="text-xs text-brand-muted">
                    Batangas State University – Alangilan
                  </div>
                </div>
              </TiltCard>

              <TiltCard maxTilt={5} className="h-full preserve-3d">
                <div className="h-full p-4 rounded-2xl glass-subtle space-y-1 preserve-3d">
                  <div
                    style={reduceMotion ? undefined : { transform: "translateZ(10px)" }}
                    className="text-[10px] font-mono uppercase tracking-[0.18em] text-brand-muted"
                  >
                    Current Academic Role
                  </div>
                  <div
                    style={reduceMotion ? undefined : { transform: "translateZ(16px)" }}
                    className="text-brand-text font-semibold"
                  >
                    IT Instructor
                  </div>
                  <div className="text-xs text-brand-muted">
                    AMA Computer College – Lipa Campus
                  </div>
                </div>
              </TiltCard>

              <TiltCard maxTilt={5} className="h-full preserve-3d">
                <div className="h-full p-4 rounded-2xl glass-subtle space-y-1 preserve-3d">
                  <div
                    style={reduceMotion ? undefined : { transform: "translateZ(10px)" }}
                    className="text-[10px] font-mono uppercase tracking-[0.18em] text-brand-muted"
                  >
                    Location
                  </div>
                  <div
                    style={reduceMotion ? undefined : { transform: "translateZ(16px)" }}
                    className="inline-flex items-center gap-1.5 text-brand-text font-medium text-xs sm:text-sm"
                  >
                    <MapPin className="w-3.5 h-3.5 text-brand-primary shrink-0" />
                    <span>Lipa City, Batangas, Philippines</span>
                  </div>
                  <div className="text-[11px] font-mono text-brand-muted">
                    Asia/Manila (GMT+8)
                  </div>
                </div>
              </TiltCard>

              <TiltCard maxTilt={5} className="h-full preserve-3d">
                <div className="h-full p-4 rounded-2xl glass-subtle space-y-2 preserve-3d">
                  <div
                    style={reduceMotion ? undefined : { transform: "translateZ(10px)" }}
                    className="text-[10px] font-mono uppercase tracking-[0.18em] text-brand-muted"
                  >
                    Profiles
                  </div>
                  <div
                    style={reduceMotion ? undefined : { transform: "translateZ(16px)" }}
                    className="flex flex-wrap items-center gap-4"
                  >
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
              </TiltCard>
            </div>
          </motion.div>
        </div>

        {/* ================= ACT 3: 3D CELESTIAL GIMBAL & FOCUS/PHILOSOPHY SWITCHBOARD ================= */}
        <div className="pt-8 border-t border-brand-border grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT: 3D Cancer Celestial Star-Chart + Craft Quote (5 Cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <CancerCelestialGimbal3D
              stars={CANCER_STARS}
              activeStar={activeStar}
              activeStarId={activeStarId}
              onSelectStar={setActiveStarId}
              showLines={showConstellationLines}
              onToggleLines={() => setShowConstellationLines((v) => !v)}
            />

            <blockquote className="p-4 pl-5 rounded-2xl glass-subtle border-l-2 border-l-brand-primary/60 text-xs sm:text-sm font-mono text-brand-secondaryText italic leading-relaxed space-y-1">
              <p>
                &ldquo;Good systems respect both the engineers who maintain them
                and the communities who depend on them.&rdquo;
              </p>
              <footer className="text-[10px] not-italic uppercase tracking-widest text-brand-muted pt-1">
                — Craft Principle
              </footer>
            </blockquote>
          </div>

          {/* RIGHT: Interactive Mode Switcher (Core Focus <-> Craft Principles) (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-brand-border">
              <div>
                <div className="text-xs font-mono tracking-[0.2em] uppercase text-brand-primary mb-1.5">
                  {observatoryTab === "focus"
                    ? "PROFESSIONAL HIGHLIGHTS"
                    : "WORK PHILOSOPHY"}
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-brand-text">
                  {observatoryTab === "focus" ? (
                    <>
                      Core Areas of{" "}
                      <span className="editorial-cursive">Focus</span>
                    </>
                  ) : (
                    <>
                      Principles That Guide My{" "}
                      <span className="editorial-cursive">Craft.</span>
                    </>
                  )}
                </h3>
              </div>

              {/* Observatory Switchboard Tabs */}
              <div
                role="tablist"
                aria-label="About Observatory View"
                className="inline-flex items-center gap-1 p-1 rounded-full glass-subtle shrink-0"
              >
                {OBSERVATORY_TABS.map((tab) => {
                  const selected = observatoryTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      onClick={() => {
                        sounds.playClick();
                        setObservatoryTab(tab.id);
                      }}
                      className={`px-3.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-wider transition cursor-pointer ${
                        selected
                          ? "btn-mono-primary font-bold"
                          : "text-brand-secondaryText hover:text-brand-text"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {observatoryTab === "focus" ? (
                <motion.div
                  key="observatory-focus"
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="grid sm:grid-cols-2 gap-4"
                >
                  {PROFESSIONAL_HIGHLIGHTS.map((item) => {
                    const Icon = item.icon;
                    const matched = isLensMatch(item.lens, activeLens);
                    return (
                      <div
                        key={item.num}
                        className={`transition-opacity duration-300 ${
                          matched ? "opacity-100" : "opacity-50 hover:opacity-100"
                        }`}
                      >
                        <TiltCard maxTilt={6} className="h-full preserve-3d">
                          <div
                            className={`h-full p-5 rounded-2xl glass-card flex flex-col justify-between gap-4 preserve-3d transition-colors ${
                              matched && activeLens !== "all"
                                ? "border-brand-primary/50"
                                : ""
                            }`}
                          >
                            <div className="space-y-3 preserve-3d">
                              <div className="flex items-center justify-between gap-2 preserve-3d">
                                <div className="flex items-center gap-2">
                                  <span className="text-xs font-mono font-bold text-brand-primary">
                                    {item.num}
                                  </span>
                                  <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-brand-muted">
                                    / {item.domain}
                                  </span>
                                </div>
                                <div
                                  style={
                                    reduceMotion
                                      ? undefined
                                      : { transform: "translateZ(20px)" }
                                  }
                                  className="w-9 h-9 rounded-xl bg-brand-subtle border border-brand-border text-brand-primary flex items-center justify-center shadow-sm"
                                >
                                  <Icon className="w-4 h-4" />
                                </div>
                              </div>

                              <h4
                                style={
                                  reduceMotion
                                    ? undefined
                                    : { transform: "translateZ(14px)" }
                                }
                                className="text-base sm:text-lg font-bold text-brand-text"
                              >
                                {item.title}
                              </h4>

                              <p className="text-xs sm:text-sm text-brand-secondaryText leading-relaxed">
                                {item.desc}
                              </p>
                            </div>

                            <div
                              style={
                                reduceMotion
                                  ? undefined
                                  : { transform: "translateZ(10px)" }
                              }
                              className="pt-3 border-t border-brand-border/70 flex flex-wrap gap-1.5"
                            >
                              {item.stack.map((tech) => (
                                <span
                                  key={tech}
                                  className="px-2 py-0.5 rounded-md glass-subtle text-[10px] font-mono text-brand-muted"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </TiltCard>
                      </div>
                    );
                  })}
                </motion.div>
              ) : (
                <motion.div
                  key="observatory-philosophy"
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="grid sm:grid-cols-2 gap-4"
                >
                  {WORK_PHILOSOPHY.map((item, idx) => (
                    <TiltCard
                      key={item.title}
                      maxTilt={5}
                      className="h-full preserve-3d"
                    >
                      <div className="h-full group relative p-5 rounded-2xl glass-card flex flex-col justify-between gap-3 preserve-3d">
                        <div className="space-y-2.5 preserve-3d">
                          <div className="flex items-center justify-between gap-2 preserve-3d">
                            <span
                              style={
                                reduceMotion
                                  ? undefined
                                  : { transform: "translateZ(18px)" }
                              }
                              className="inline-flex items-center px-2 py-0.5 rounded-md glass-subtle text-[11px] font-mono font-bold text-brand-primary"
                            >
                              0{idx + 1}
                            </span>
                            <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-brand-muted">
                              {item.tag}
                            </span>
                          </div>
                          <h4
                            style={
                              reduceMotion
                                ? undefined
                                : { transform: "translateZ(14px)" }
                            }
                            className="text-base font-bold text-brand-text"
                          >
                            {item.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-brand-secondaryText leading-relaxed">
                            {item.note}
                          </p>
                        </div>
                      </div>
                    </TiltCard>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex items-center justify-between pt-1 text-[11px] font-mono text-brand-muted">
              <span className="inline-flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-brand-primary" />
                <span>
                  {observatoryTab === "focus"
                    ? "6 multidisciplinary domains across Web, GovTech & Education"
                    : "6 core engineering & teaching principles"}
                </span>
              </span>
              <button
                type="button"
                onClick={() => {
                  sounds.playClick();
                  setObservatoryTab((t) =>
                    t === "focus" ? "philosophy" : "focus"
                  );
                }}
                className="inline-flex items-center gap-1 text-brand-primary hover:underline cursor-pointer"
              >
                <span>
                  {observatoryTab === "focus"
                    ? "View Craft Principles"
                    : "View Core Focus"}
                </span>
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        {/* ================= ACT 4A: PERSONAL JOURNEY / FILTERABLE 3D TIMELINE ================= */}
        <div
          id="about-timeline"
          className="pt-8 border-t border-brand-border grid lg:grid-cols-12 gap-12 items-start scroll-mt-24"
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
                    className={`px-3 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-wider transition cursor-pointer ${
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

            {/* Concurrent Active Roles Telemetry Card */}
            <div className="p-3.5 rounded-2xl glass-subtle space-y-2 max-w-sm">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.18em] text-brand-muted">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Currently Active Roles</span>
              </div>
              <div className="space-y-1 text-xs">
                <div className="font-semibold text-brand-text">
                  IT Instructor — AMA Computer College Lipa
                </div>
                <div className="text-brand-secondaryText">
                  Systems Architect — NEXGEN &amp; Civic Tech
                </div>
              </div>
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
            className="lg:col-span-8 relative pl-7 sm:pl-10 flex flex-col gap-5"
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
              {filteredMilestones.map((item, idx) => {
                const milestoneKey = `${item.date}${item.title}`;
                const isSelected = selectedMilestoneKey === milestoneKey;
                const matched = isLensMatch(item.lens, activeLens);
                return (
                  <motion.div
                    key={milestoneKey}
                    layout={!reduceMotion}
                    initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: matched ? 1 : 0.55, y: 0 }}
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
                          : isSelected
                          ? "border-brand-primary bg-brand-primary"
                          : "border-brand-primary group-hover:bg-brand-primary"
                      }`}
                    />

                    <TiltCard maxTilt={4} className="preserve-3d">
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => {
                          sounds.playPop();
                          setSelectedMilestoneKey(milestoneKey);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            sounds.playPop();
                            setSelectedMilestoneKey(milestoneKey);
                          }
                        }}
                        aria-pressed={isSelected}
                        className={`w-full text-left p-5 sm:p-6 rounded-2xl glass-card transition-all space-y-3 preserve-3d cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/60 ${
                          isSelected
                            ? "border-brand-primary/60 shadow-lg"
                            : "hover:border-brand-primary/35"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 preserve-3d">
                          <div className="text-xs font-mono uppercase tracking-wider text-brand-primary">
                            {item.date}
                          </div>
                          <div
                            style={
                              reduceMotion
                                ? undefined
                                : { transform: "translateZ(14px)" }
                            }
                            className="flex items-center gap-2"
                          >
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

                        <div
                          style={
                            reduceMotion
                              ? undefined
                              : { transform: "translateZ(12px)" }
                          }
                        >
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
                    </TiltCard>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* ================= ACT 4B: SELECTED SYSTEMS BRIDGE ================= */}
        {featuredPreview.length > 0 && (
          <div className="pt-8 border-t border-brand-border space-y-6">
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
                    <TiltCard maxTilt={5} className="h-full preserve-3d">
                      <Link
                        to={`/projects/${project.slug || project.id}`}
                        onClick={() => sounds.playClick()}
                        className="group relative h-full rounded-2xl glass-card flex flex-col justify-between hover:border-brand-primary/50 transition-all preserve-3d"
                      >
                        {/* Floating 3D Badges Outside Image Clip Container */}
                        {(project.badge || project.year) && (
                          <div
                            style={
                              reduceMotion
                                ? undefined
                                : { transform: "translateZ(22px)" }
                            }
                            className="pointer-events-none absolute top-3 left-3 z-20 flex items-center gap-1.5"
                          >
                            {project.badge && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#090909]/80 backdrop-blur-md border border-white/20 text-[10px] font-mono text-white shadow-md">
                                <Sparkles className="w-2.5 h-2.5 text-[#D4D4D4]" />
                                <span>{project.badge}</span>
                              </span>
                            )}
                            {project.year && (
                              <span className="px-2 py-0.5 rounded-full bg-[#090909]/80 backdrop-blur-md border border-white/20 text-[10px] font-mono text-[#D4D4D4] shadow-md">
                                {project.year}
                              </span>
                            )}
                          </div>
                        )}

                        <div className="preserve-3d">
                          <div className="relative aspect-[16/10] rounded-t-2xl overflow-hidden bg-brand-surface border-b border-brand-border">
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
                          </div>

                          <div
                            style={
                              reduceMotion
                                ? undefined
                                : { transform: "translateZ(12px)" }
                            }
                            className="p-5 space-y-2.5"
                          >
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
