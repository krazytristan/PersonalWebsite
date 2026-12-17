import { useState, useMemo, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  Award,
  BookOpen,
  Cpu,
  Layers,
  ShieldCheck,
  GraduationCap,
  Briefcase,
  ChevronDown,
  FileCheck,
  Building2,
  Copy,
  Check,
  LayoutGrid,
  GitCommitVertical,
  ArrowUpRight,
} from "lucide-react";
import Modal from "./ui/Modal";
import CertificateViewer from "./ui/CertificateViewer";
import { KineticRule, SpotlightCard, TiltCard } from "./MotionPrimitives";
import SectionWatermark from "./motion/SectionWatermark";
import { sounds } from "../utils/audio";

const MILESTONES = [
  {
    id: "amacc-lipa-instructor",
    year: "September 2024 – Present",
    shortYear: "2024–NOW",
    title: "IT Instructor — AMA Computer College Lipa",
    category: "Career",
    badge: "Academic Faculty",
    organization: "AMA Computer College – Lipa Campus",
    featured: true,
    current: true,
    icon: Briefcase,
    desc: "Teaching computer science and IT courses, mentoring students in software engineering, and connecting classroom theory with practical systems development.",
    longDesc:
      "Serving as an IT Instructor at AMA Computer College – Lipa Campus, delivering instruction across programming, systems analysis, and full-stack web development while guiding students on capstone software architecture.",
    skills: [
      "IT Education",
      "Software Engineering",
      "Curriculum Mentorship",
      "Full-Stack Web",
    ],
    highlights: [
      "Instructing college students in core computer science and software development tracks",
      "Guiding academic capstone teams from requirements analysis to working deployments",
    ],
  },
  {
    id: "capstone-architecture-honor",
    year: "2025",
    shortYear: "2025",
    title: "Full-Stack Systems Architect & Capstone Honor",
    category: "Achievements",
    badge: "Architecture Distinction",
    organization: "Batangas State University - The National Engineering University",
    credentialId: "BSU-CICS-ARCH-2025-081",
    featured: true,
    icon: Award,
    desc: "Architected and delivered the iLab Reservation and Barangay Cloud ERP platforms. Recognized by academic faculty panels for zero-downtime reliability and relational normalization.",
    longDesc:
      "Conducted end-to-end systems design and production engineering for high-concurrency academic reservation systems and municipal administrative portals. Delivered a fully paperless clearance engine utilizing cryptographically signed QR verification.",
    skills: [
      "React 18",
      "Node.js / Express",
      "MySQL Architecture",
      "RBAC Security",
      "SHA-256 QR",
    ],
    highlights: [
      "Engineered automated lab conflict resolution eliminating scheduling overlap across 48 workstations",
      "Normalized relational schema across 14 tables reducing complex query response times by 68%",
      "Awarded highest capstone rating by the academic evaluation panel",
    ],
    certificate: {
      title: "Systems Architecture & Engineering Recognition",
      src: "/certificates/architecture.pdf",
      issuer: "Batangas State University",
      date: "2025",
      credentialId: "BSU-CICS-ARCH-2025-081",
    },
  },
  {
    id: "civic-govtech-innovation",
    year: "2025",
    shortYear: "2025",
    title: "Civic GovTech & Paperless Administration Citation",
    category: "Projects",
    badge: "Civic Innovation",
    organization: "Local Government Unit & Community Innovation Council",
    credentialId: "CIVIC-GOVTECH-2025-092",
    featured: false,
    icon: Layers,
    desc: "Recognized for architecting the Barangay Cloud ERP administrative suite with centralized resident registries and QR-verified digital clearances.",
    longDesc:
      "Collaborated with local barangay councils to replace physical binders and carbon-copy forms with a unified resident registry, automated blotter incident ledger, and instant clearance issuing engine compliant with the Philippine Data Privacy Act of 2012 (RA 10173).",
    skills: [
      "Paperless Government",
      "Data Privacy RA 10173",
      "Cryptographic QR",
      "PHP & MySQL",
    ],
    highlights: [
      "Digitized local community resident records with strict role-based access control",
      "Integrated instant tamper-proof QR code clearance validation",
    ],
    certificate: {
      title: "Civic Innovation & Community Impact Citation",
      src: "/certificates/architecture.pdf",
      issuer: "Barangay Civic Innovation Board",
      date: "2025",
      credentialId: "CIVIC-GOVTECH-2025-092",
    },
  },
  {
    id: "campus-journalism-research",
    year: "2024",
    shortYear: "2024",
    title: "Campus Journalism Action Research Lead",
    category: "Achievements",
    badge: "Published Research",
    organization: "Department of Education / Regional Research Council",
    credentialId: "DEPED-RR-2024-C38",
    featured: false,
    icon: BookOpen,
    desc: "Authored institutional action research delivering systematic technological rubrics and digital workflow pipelines for regional school journalism coaches.",
    longDesc:
      "Spearheaded empirical investigation into transitioning traditional campus student newspapers into modern digital publishing platforms. Designed standardized evaluation rubrics for digital publication across regional school advisers.",
    skills: [
      "Action Research",
      "Quantitative Pedagogy",
      "Digital Publication",
      "Educational Technology",
    ],
    highlights: [
      "Published regional research paper endorsed by secondary education supervisors",
      "Trained over 40 faculty advisers across Batangas province in digital layout tools",
    ],
    certificate: {
      title: "Action Research & Publication Certificate",
      src: "/certificates/research.pdf",
      issuer: "Department of Education",
      date: "2024",
      credentialId: "DEPED-RR-2024-C38",
    },
  },
  {
    id: "advanced-fullstack-certification",
    year: "2024",
    shortYear: "2024",
    title: "Advanced Full-Stack Engineering & Cloud Credential",
    category: "Education",
    badge: "Technical Credential",
    organization: "Technical Architecture Standards Council",
    credentialId: "CERT-ADV-FS-2024-511",
    featured: false,
    icon: ShieldCheck,
    desc: "Credential validating client state management, relational database normalization, concurrency locking, and secure API architecture.",
    longDesc:
      "Validation of competencies spanning scalable frontend component design with React 18, asynchronous services in Node.js, relational constraint modeling in MySQL, and defense-in-depth security practices.",
    skills: [
      "Defense-in-Depth",
      "CSRF Protection",
      "Parameterized SQL",
      "RESTful Contracts",
    ],
    highlights: [
      "Mastery in secure session management, token authentication, and query sanitization",
      "Demonstrated architectural proficiency in relational database optimization",
    ],
    certificate: {
      title: "Certified Advanced Full-Stack Systems Engineer",
      src: "/certificates/research.pdf",
      issuer: "Technical Architecture Standards Council",
      date: "2024",
      credentialId: "CERT-ADV-FS-2024-511",
    },
  },
  {
    id: "iot-telemetry-instructor",
    year: "2023 – 2024",
    shortYear: "2023–24",
    title: "IoT Telemetry & Web Systems Instructor",
    category: "Career",
    badge: "Instructional Excellence",
    organization: "College of Informatics & Computing Sciences (CICS)",
    credentialId: "CICS-FAC-2023-019",
    featured: false,
    icon: Cpu,
    desc: "Delivered hands-on university coursework integrating ESP32 microcontroller sensor arrays with cloud APIs and real-time telemetry dashboards.",
    longDesc:
      "Mentored aspiring engineers in hardware-to-cloud telemetry. Developed laboratory modules connecting physical ultrasonic and RFID sensors to backend services and reactive web dashboards.",
    skills: [
      "ESP32 Microcontrollers",
      "HTTP REST",
      "Hardware Circuitry",
      "Real-Time Telemetry",
    ],
    highlights: [
      "Designed 12 progressive hands-on laboratory modules from breadboard wiring to cloud deployment",
      "Mentored 60+ graduating students on hardware-driven software capstones",
    ],
    certificate: {
      title: "Faculty Recognition in Embedded Systems & IoT",
      src: "/certificates/architecture.pdf",
      issuer: "College of Informatics & Computing Sciences",
      date: "2024",
      credentialId: "CICS-FAC-2023-019",
    },
  },
  {
    id: "amatrack-platform",
    year: "2023",
    shortYear: "2023",
    title: "AMATrack Academic Telemetry & Scheduling",
    category: "Projects",
    badge: "Institutional System",
    organization: "Academic Operations & Faculty Rosters",
    featured: false,
    icon: Layers,
    desc: "Built an institutional attendance and lecture hall conflict detection platform orchestrating 50+ course sections and 30+ instructors.",
    longDesc:
      "Engineered a time-matrix conflict detection system in PHP and MySQL modeling rooms, courses, instructors, and semesters, paired with live occupancy views and exportable attendance logs.",
    skills: ["PHP", "MySQL", "JavaScript", "Conflict Matrix"],
    highlights: [
      "Zero room schedule collisions across simultaneous course sections",
      "Streamlined instructor attendance monitoring and payroll audit exports",
    ],
  },
  {
    id: "bsu-computer-science",
    year: "BS Computer Science",
    shortYear: "BSCS",
    title: "Bachelor of Science in Computer Science",
    category: "Education",
    badge: "Academic Foundation",
    organization: "Batangas State University – Alangilan",
    featured: true,
    icon: GraduationCap,
    desc: "Completed undergraduate Computer Science education focusing on software engineering, database systems, algorithms, and applied computing.",
    longDesc:
      "Built the technical foundation in data structures, relational database design, full-stack web engineering, and systems architecture at Batangas State University – Alangilan.",
    skills: [
      "Computer Science",
      "Algorithms",
      "Database Design",
      "Software Engineering",
    ],
    highlights: [
      "Developed foundational academic systems and applied IoT research showcases",
    ],
  },
];

const CATEGORIES = ["All", "Education", "Career", "Projects", "Achievements"];

export default function Achievements() {
  const reduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState("All");
  const [viewMode, setViewMode] = useState("timeline"); // "timeline" | "grid"
  const [expandedId, setExpandedId] = useState(MILESTONES[0].id);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 78%", "end 72%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const beaconTop = useTransform(scrollYProgress, [0, 1], ["0%", "98%"]);

  const categoryCounts = useMemo(() => {
    const counts = { All: MILESTONES.length };
    MILESTONES.forEach((m) => {
      counts[m.category] = (counts[m.category] || 0) + 1;
    });
    return counts;
  }, []);

  const filteredMilestones = useMemo(() => {
    if (activeCategory === "All") return MILESTONES;
    return MILESTONES.filter((m) => m.category === activeCategory);
  }, [activeCategory]);

  const credentialMilestones = useMemo(
    () => MILESTONES.filter((m) => Boolean(m.certificate)),
    []
  );

  const milestoneMetrics = useMemo(
    () => [
      {
        value: `${MILESTONES.length}`,
        label: "Recorded Milestones",
        detail: "Career, Research & Systems",
      },
      {
        value: `${credentialMilestones.length}`,
        label: "Verified Credentials",
        detail: "Interactive PDF Inspection",
      },
      {
        value: `${MILESTONES.filter((m) => m.featured).length}`,
        label: "Featured Honors",
        detail: "Faculty & Architecture",
      },
      {
        value: "2021–26",
        label: "Active Timeline",
        detail: "Continuous Engineering",
      },
    ],
    [credentialMilestones.length]
  );

  const scrollToMilestone = (id) => {
    sounds.playClick();
    setExpandedId(id);
    if (viewMode !== "timeline") {
      setViewMode("timeline");
      window.setTimeout(() => {
        const el = document.getElementById(`milestone-${id}`);
        if (el) {
          const top = Math.max(
            0,
            el.getBoundingClientRect().top + window.scrollY - 110
          );
          window.scrollTo({
            top,
            behavior: reduceMotion ? "auto" : "smooth",
          });
        }
      }, 120);
      return;
    }

    const el = document.getElementById(`milestone-${id}`);
    if (el) {
      const top = Math.max(
        0,
        el.getBoundingClientRect().top + window.scrollY - 110
      );
      window.scrollTo({
        top,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    }
  };

  const handleCopyCredential = async (id) => {
    sounds.playSuccess();
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <section
      id="achievements"
      className="relative py-20 sm:py-24 lg:py-28 bg-transparent text-brand-text overflow-x-clip border-t border-brand-border"
    >
      <SectionWatermark
        index="06"
        label="MILESTONES"
        sublabel="CREDENTIALS & HONORS"
        direction="rtl"
      />

      {/* Subtle Monochrome Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 58% 48% at 50% 42%, rgba(var(--brand-primary-rgb), 0.06) 0%, rgba(var(--brand-accent-rgb), 0.02) 45%, transparent 76%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-12 sm:space-y-16">
        {/* ================= 1. SECTION HEADER & METRICS ================= */}
        <div className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-4">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0.15, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.06 }}
                className="inline-flex items-center gap-3 text-xs font-mono tracking-[0.22em] uppercase text-brand-primary"
              >
                <KineticRule className="w-8 bg-brand-muted" />
                <span>06 / MILESTONES &amp; CREDENTIALS</span>
              </motion.div>

              <motion.h2
                initial={reduceMotion ? false : { opacity: 0.15, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.06 }}
                transition={{ delay: 0.05 }}
                className="text-[clamp(2.2rem,5vw,4.35rem)] font-black tracking-[-0.035em] leading-[0.98] text-brand-text"
              >
                Every Milestone Shapes the{" "}
                <span className="gradient-brand editorial-cursive">
                  Journey.
                </span>
              </motion.h2>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0.15, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.06 }}
                transition={{ delay: 0.12 }}
                className="text-base sm:text-lg text-brand-secondaryText leading-relaxed max-w-2xl"
              >
                A scroll-guided chronology of academic roles, deployed civic and
                campus platforms, research publications, and verified technical{" "}
                <span className="editorial-cursive text-brand-text">
                  credentials.
                </span>
              </motion.p>
            </div>

            {/* View Switcher: Timeline vs Bento Grid */}
            <div
              role="group"
              aria-label="Milestone display mode"
              className="inline-flex items-center p-1 rounded-full glass-subtle self-start lg:self-end shrink-0"
            >
              <button
                type="button"
                onClick={() => {
                  sounds.playClick();
                  setViewMode("timeline");
                }}
                aria-pressed={viewMode === "timeline"}
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono transition ${
                  viewMode === "timeline"
                    ? "btn-mono-primary font-bold"
                    : "text-brand-secondaryText hover:text-brand-text"
                }`}
              >
                <GitCommitVertical className="w-3.5 h-3.5" />
                <span>Timeline</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  sounds.playClick();
                  setViewMode("grid");
                }}
                aria-pressed={viewMode === "grid"}
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono transition ${
                  viewMode === "grid"
                    ? "btn-mono-primary font-bold"
                    : "text-brand-secondaryText hover:text-brand-text"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Bento Grid</span>
              </button>
            </div>
          </div>

          {/* Milestone Telemetry Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {milestoneMetrics.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={reduceMotion ? false : { opacity: 0.15, y: 14, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.06 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.04,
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

        {/* ================= 2. CATEGORY FILTERS & TIMELINE JUMP BAR ================= */}
        <div className="space-y-4 pb-5 border-b border-brand-border">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5 max-w-full">
              {CATEGORIES.map((cat) => {
                const isSelected = activeCategory === cat;
                const count = categoryCounts[cat] || 0;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      setActiveCategory(cat);
                    }}
                    className={`relative px-3.5 sm:px-4 py-2 rounded-full text-xs font-mono whitespace-nowrap transition-colors shrink-0 inline-flex items-center gap-1.5 ${
                      isSelected
                        ? "text-brand-text font-semibold"
                        : "text-brand-muted hover:text-brand-text"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="milestoneFilterPill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-full bg-brand-primary/15 border border-brand-primary/40 -z-0"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                    <span className="relative z-10 text-[10px] text-brand-muted tabular-nums">
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="text-xs font-mono text-brand-muted tabular-nums">
              Showing{" "}
              <span className="text-brand-primary font-bold">
                {filteredMilestones.length}
              </span>{" "}
              {filteredMilestones.length === 1 ? "milestone" : "milestones"}
            </div>
          </div>

          {/* Interactive Timeline Jump Rail */}
          <div className="flex flex-wrap items-center gap-2 max-w-full">
            <span className="text-[10px] font-mono uppercase tracking-widest text-brand-muted shrink-0">
              Jump to:
            </span>
            {filteredMilestones.map((m) => {
              const isSelected = expandedId === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => scrollToMilestone(m.id)}
                  className={`px-3 py-1 rounded-full text-[10px] font-mono whitespace-nowrap border transition shrink-0 ${
                    isSelected
                      ? "btn-mono-primary border-transparent font-bold"
                      : "glass-subtle text-brand-secondaryText hover:text-brand-text hover:border-brand-primary/50"
                  }`}
                >
                  {m.shortYear} • {m.badge}
                </button>
              );
            })}
          </div>
        </div>

        {/* ================= 3. SCROLL-DRIVEN TIMELINE OR BENTO GRID ================= */}
        <div ref={timelineRef}>
          <AnimatePresence mode="wait">
            {viewMode === "timeline" ? (
              <motion.div
                key="milestone-timeline-view"
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="relative"
              >
              {/* Central Spine (Desktop md+) / Left Spine (Mobile) */}
              <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-brand-border" />

              {/* Scroll-Driven Animated Spine Fill + Moving Glow Beacon */}
              {!reduceMotion && (
                <>
                  <motion.div
                    style={{ scaleY: lineScaleY, originY: 0 }}
                    className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--brand-primary)] via-[var(--brand-primary)] to-transparent"
                  />
                  <motion.div
                    aria-hidden="true"
                    style={{ top: beaconTop }}
                    className="pointer-events-none absolute left-4 md:left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-brand-primary shadow-[0_0_16px_rgba(var(--brand-primary-rgb),0.85)] z-20"
                  />
                </>
              )}

              <div className="space-y-10 sm:space-y-14">
                <AnimatePresence mode="popLayout">
                  {filteredMilestones.map((item, idx) => {
                    const Icon = item.icon;
                    const isExpanded = expandedId === item.id;
                    const isLeft = idx % 2 === 0;
                    const extraSkillCount = Math.max(
                      0,
                      (item.skills?.length || 0) - 3
                    );

                    return (
                      <motion.div
                        layout={!reduceMotion}
                        id={`milestone-${item.id}`}
                        key={item.id}
                        initial={
                          reduceMotion
                            ? false
                            : { opacity: 0, y: 20, scale: 0.98 }
                        }
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        exit={
                          reduceMotion
                            ? undefined
                            : { opacity: 0, scale: 0.96 }
                        }
                        viewport={{ once: false, amount: 0.06 }}
                        transition={{
                          duration: 0.45,
                          delay: Math.min(idx * 0.04, 0.2),
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="relative pl-11 md:pl-0 md:grid md:grid-cols-2 md:gap-14 items-start"
                      >
                        {/* Center / Left Timeline Node Marker */}
                        <motion.button
                          type="button"
                          onClick={() => {
                            sounds.playClick();
                            setExpandedId(isExpanded ? null : item.id);
                          }}
                          whileHover={reduceMotion ? undefined : { scale: 1.12 }}
                          whileTap={reduceMotion ? undefined : { scale: 0.94 }}
                          transition={{ type: "spring", stiffness: 380, damping: 22 }}
                          aria-label={`Toggle details for ${item.title}`}
                          className={`absolute left-4 md:left-1/2 -translate-x-1/2 top-6 w-9 h-9 rounded-full border flex items-center justify-center z-10 transition-colors cursor-pointer ${
                            item.featured || isExpanded
                              ? "bg-brand-primary border-brand-primary text-brand-onPrimary shadow-[0_0_24px_rgba(var(--brand-primary-rgb),0.45)]"
                              : "bg-brand-card border-brand-border text-brand-muted hover:border-brand-primary hover:text-brand-primary"
                          }`}
                        >
                          {(item.current || item.featured) && !reduceMotion && (
                            <span
                              aria-hidden="true"
                              className="animate-ping absolute inset-0 rounded-full bg-brand-primary/30 pointer-events-none"
                            />
                          )}
                          <Icon className="relative z-10 w-4 h-4" />
                        </motion.button>

                        {/* Opposite Desktop Chronology Anchor (fills opposing side cleanly!) */}
                        <div
                          className={`hidden md:flex flex-col pt-5 ${
                            isLeft
                              ? "md:col-start-2 md:row-start-1 items-start text-left pl-4"
                              : "md:col-start-1 md:row-start-1 items-end text-right pr-4"
                          }`}
                        >
                          <div
                            className={`flex items-center gap-3 mb-2 ${
                              isLeft ? "flex-row" : "flex-row-reverse"
                            }`}
                          >
                            <span className="w-8 h-px bg-brand-border" />
                            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-brand-primary font-semibold">
                              0{idx + 1} // {item.category}
                            </span>
                          </div>

                          <div className="text-3xl lg:text-4xl font-black tracking-[-0.03em] text-brand-text/90">
                            {item.shortYear}
                          </div>

                          <div className="mt-1.5 text-xs font-mono text-brand-muted max-w-xs">
                            {item.organization}
                          </div>

                          <div
                            className={`mt-3 flex flex-wrap gap-2 ${
                              isLeft ? "justify-start" : "justify-end"
                            }`}
                          >
                            <span className="px-2.5 py-1 rounded-full glass-subtle text-[10px] font-mono uppercase tracking-wider text-brand-secondaryText">
                              {item.badge}
                            </span>
                            {item.current && (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full glass-subtle text-[10px] font-mono uppercase tracking-wider text-brand-text">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                <span>Active Role</span>
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Interactive 3D Milestone Card Column */}
                        <div
                          className={`${
                            isLeft
                              ? "md:col-start-1 md:row-start-1 md:pr-4"
                              : "md:col-start-2 md:row-start-1 md:pl-4"
                          }`}
                        >
                          <TiltCard maxTilt={4}>
                            <SpotlightCard
                              className={`rounded-2xl p-5 sm:p-6 transition-all ${
                                item.featured || isExpanded
                                  ? "glass-elevated border-brand-primary/30"
                                  : "glass-card hover:border-brand-primary/45"
                              }`}
                            >
                              {/* Top Metadata Row */}
                              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                                <span className="px-2.5 py-0.5 rounded-full glass-subtle text-[11px] font-mono font-semibold text-brand-primary">
                                  {item.year}
                                </span>

                                <div className="flex items-center gap-2">
                                  {item.current && (
                                    <span className="md:hidden inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full glass-subtle text-[10px] font-mono uppercase tracking-wider text-brand-text">
                                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                      <span>Active</span>
                                    </span>
                                  )}
                                  {item.featured && (
                                    <span className="px-2 py-0.5 rounded-full bg-brand-primary text-brand-onPrimary text-[10px] font-mono font-bold uppercase tracking-wider">
                                      Featured
                                    </span>
                                  )}
                                  <span className="text-[10px] font-mono text-brand-muted uppercase tracking-wider">
                                    {item.badge}
                                  </span>
                                </div>
                              </div>

                              {/* Title & Institution */}
                              <h3 className="text-lg sm:text-xl font-bold text-brand-text leading-snug">
                                {item.title}
                              </h3>
                              <div className="mt-1.5 flex items-center gap-1.5 text-xs font-mono text-brand-muted">
                                <Building2 className="w-3.5 h-3.5 text-brand-primary shrink-0" />
                                <span>{item.organization}</span>
                              </div>

                              {/* Description */}
                              <p className="mt-3 text-sm text-brand-secondaryText leading-relaxed">
                                {item.desc}
                              </p>

                              {/* Preview Skills Strip when collapsed */}
                              {!isExpanded &&
                                Array.isArray(item.skills) &&
                                item.skills.length > 0 && (
                                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                                    {item.skills.slice(0, 3).map((sk, sIdx) => (
                                      <motion.span
                                        key={sk}
                                        initial={reduceMotion ? false : { opacity: 0.25, y: 6 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: false, amount: 0.1 }}
                                        transition={{ duration: 0.3, delay: sIdx * 0.04 }}
                                        className="px-2 py-0.5 rounded-md glass-subtle text-[10px] font-mono text-brand-muted"
                                      >
                                        {sk}
                                      </motion.span>
                                    ))}
                                    {extraSkillCount > 0 && (
                                      <span className="px-2 py-0.5 rounded-md glass-subtle text-[10px] font-mono text-brand-primary">
                                        +{extraSkillCount}
                                      </span>
                                    )}
                                  </div>
                                )}

                              {/* Card Footer Controls */}
                              <div className="mt-4 pt-3 border-t border-brand-border flex flex-wrap items-center justify-between gap-3">
                                <button
                                  type="button"
                                  onClick={() => {
                                    sounds.playClick();
                                    setExpandedId(isExpanded ? null : item.id);
                                  }}
                                  aria-expanded={isExpanded}
                                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-brand-primary hover:underline transition"
                                >
                                  <span>
                                    {isExpanded
                                      ? "Hide Details"
                                      : "Expand Dossier"}
                                  </span>
                                  <ChevronDown
                                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                      isExpanded ? "rotate-180" : ""
                                    }`}
                                  />
                                </button>

                                {item.certificate && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      sounds.playPop();
                                      setSelectedCertificate(item);
                                    }}
                                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-subtle hover:border-brand-primary/50 text-[11px] font-mono text-brand-text transition"
                                  >
                                    <FileCheck className="w-3.5 h-3.5 text-emerald-500" />
                                    <span>View Certificate</span>
                                  </button>
                                )}
                              </div>

                              {/* Expandable Inline Dossier */}
                              <AnimatePresence initial={false}>
                                {isExpanded && (
                                  <motion.div
                                    initial={
                                      reduceMotion
                                        ? false
                                        : { opacity: 0, height: 0 }
                                    }
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={
                                      reduceMotion
                                        ? undefined
                                        : { opacity: 0, height: 0 }
                                    }
                                    transition={{
                                      duration: 0.26,
                                      ease: [0.22, 1, 0.36, 1],
                                    }}
                                    className="overflow-hidden"
                                  >
                                    <div className="pt-4 mt-4 border-t border-brand-border space-y-4">
                                      {item.longDesc && (
                                        <p className="text-xs sm:text-sm text-brand-secondaryText leading-relaxed">
                                          {item.longDesc}
                                        </p>
                                      )}

                                      {Array.isArray(item.highlights) &&
                                        item.highlights.length > 0 && (
                                          <ul className="space-y-1.5">
                                            {item.highlights.map((h, i) => (
                                              <li
                                                key={i}
                                                className="text-xs text-brand-secondaryText flex items-start gap-2"
                                              >
                                                <span className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-1.5 shrink-0" />
                                                <span>{h}</span>
                                              </li>
                                            ))}
                                          </ul>
                                        )}

                                      {Array.isArray(item.skills) &&
                                        item.skills.length > 0 && (
                                          <div className="flex flex-wrap gap-1.5">
                                            {item.skills.map((sk) => (
                                              <span
                                                key={sk}
                                                className="px-2.5 py-0.5 rounded-md glass-subtle text-[10px] font-mono text-brand-secondaryText"
                                              >
                                                {sk}
                                              </span>
                                            ))}
                                          </div>
                                        )}

                                      {item.credentialId && (
                                        <button
                                          type="button"
                                          onClick={() =>
                                            handleCopyCredential(
                                              item.credentialId
                                            )
                                          }
                                          className="inline-flex items-center gap-1.5 text-[11px] font-mono text-brand-muted hover:text-brand-text transition"
                                        >
                                          <span>ID: {item.credentialId}</span>
                                          {copiedId === item.credentialId ? (
                                            <Check className="w-3 h-3 text-emerald-500" />
                                          ) : (
                                            <Copy className="w-3 h-3" />
                                          )}
                                        </button>
                                      )}
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </SpotlightCard>
                          </TiltCard>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="milestone-grid-view"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 perspective-[1100px]"
            >
              {filteredMilestones.map((item, idx) => {
                const Icon = item.icon;
                const isExpanded = expandedId === item.id;
                return (
                  <motion.div
                    key={item.id}
                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0, y: 16, rotateX: -8, scale: 0.97 }
                    }
                    animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                    transition={{
                      duration: 0.35,
                      delay: Math.min(idx * 0.04, 0.2),
                    }}
                    className={item.featured ? "sm:col-span-2 lg:col-span-1" : ""}
                  >
                    <TiltCard maxTilt={5} className="h-full">
                      <SpotlightCard className="h-full p-6 rounded-2xl glass-card flex flex-col justify-between gap-4">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="px-2.5 py-0.5 rounded-full glass-subtle text-[10px] font-mono font-bold text-brand-primary">
                              {item.year}
                            </span>
                            <div className="w-9 h-9 rounded-xl bg-brand-subtle border border-brand-border text-brand-primary flex items-center justify-center">
                              <Icon className="w-4 h-4" />
                            </div>
                          </div>

                          <div>
                            <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-brand-muted">
                              {item.category} • {item.badge}
                            </div>
                            <h3 className="text-lg font-bold text-brand-text leading-snug mt-1">
                              {item.title}
                            </h3>
                            <div className="text-xs font-mono text-brand-muted mt-1">
                              {item.organization}
                            </div>
                          </div>

                          <p className="text-xs sm:text-sm text-brand-secondaryText leading-relaxed">
                            {isExpanded && item.longDesc
                              ? item.longDesc
                              : item.desc}
                          </p>

                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {(item.skills || []).slice(0, 3).map((sk) => (
                              <span
                                key={sk}
                                className="px-2 py-0.5 rounded-md glass-subtle text-[10px] font-mono text-brand-muted"
                              >
                                {sk}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="pt-3 border-t border-brand-border flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              sounds.playClick();
                              setExpandedId(isExpanded ? null : item.id);
                            }}
                            className="text-xs font-mono font-semibold text-brand-primary hover:underline"
                          >
                            {isExpanded ? "Show Less" : "Read More"}
                          </button>

                          {item.certificate && (
                            <button
                              type="button"
                              onClick={() => {
                                sounds.playPop();
                                setSelectedCertificate(item);
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-subtle hover:border-brand-primary/50 text-[10px] font-mono text-brand-text transition"
                            >
                              <FileCheck className="w-3 h-3 text-emerald-500" />
                              <span>Certificate</span>
                            </button>
                          )}
                        </div>
                      </SpotlightCard>
                    </TiltCard>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
          </AnimatePresence>
        </div>

        {/* ================= 4. VERIFIED CREDENTIALS VAULT BAR ================= */}
        <div className="pt-8 border-t border-brand-border space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="text-[11px] font-mono tracking-[0.2em] uppercase text-brand-primary mb-1">
                VERIFIED CREDENTIALS VAULT
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-brand-text">
                Inspect Official Certificates &amp;{" "}
                <span className="editorial-cursive">Citations</span>
              </h3>
            </div>
            <span className="text-[11px] font-mono text-brand-muted">
              Click any credential to open interactive PDF viewer
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {credentialMilestones.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  sounds.playPop();
                  setSelectedCertificate(item);
                }}
                className="group text-left p-4 rounded-2xl glass-card hover:border-brand-primary/60 transition flex items-start justify-between gap-3"
              >
                <div className="min-w-0 space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-emerald-500">
                    <FileCheck className="w-3.5 h-3.5" />
                    <span>{item.certificate.date} • Verified</span>
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-brand-text group-hover:text-brand-primary transition-colors truncate">
                    {item.certificate.title}
                  </div>
                  <div className="text-[11px] font-mono text-brand-muted truncate">
                    {item.certificate.issuer}
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-brand-muted group-hover:text-brand-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-0.5" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ================= CERTIFICATE VIEWER MODAL ================= */}
      <Modal
        open={Boolean(selectedCertificate)}
        onClose={() => setSelectedCertificate(null)}
        size="xl"
      >
        {selectedCertificate?.certificate && (
          <div className="space-y-4">
            <div className="pr-8">
              <div className="text-xs font-mono uppercase tracking-wider text-brand-primary">
                Verified Credential
              </div>
              <h3 className="text-xl font-bold text-brand-text">
                {selectedCertificate.certificate.title}
              </h3>
              <div className="text-xs font-mono text-brand-muted mt-1">
                {selectedCertificate.certificate.issuer} •{" "}
                {selectedCertificate.certificate.date} • ID:{" "}
                {selectedCertificate.certificate.credentialId}
              </div>
            </div>

            <CertificateViewer
              src={selectedCertificate.certificate.src}
              title={selectedCertificate.certificate.title}
              issuer={selectedCertificate.certificate.issuer}
              date={selectedCertificate.certificate.date}
              credentialId={selectedCertificate.certificate.credentialId}
            />
          </div>
        )}
      </Modal>
    </section>
  );
}
