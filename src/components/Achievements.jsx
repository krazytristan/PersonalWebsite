import { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from "framer-motion";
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
} from "lucide-react";
import Modal from "./ui/Modal";
import CertificateViewer from "./ui/CertificateViewer";
import { ContentLoader, MilestoneTimelineSkeleton } from "./motion/ShimmerSkeletons";
import { sounds } from "../utils/audio";

const MILESTONES = [
  {
    id: "amacc-lipa-instructor",
    year: "September 2024 – Present",
    title: "IT Instructor — AMA Computer College Lipa",
    category: "Career",
    badge: "Academic Faculty",
    organization: "AMA Computer College – Lipa Campus",
    featured: true,
    icon: Briefcase,
    desc: "Teaching computer science and IT courses, mentoring students in software engineering, and connecting classroom theory with practical systems development.",
    longDesc:
      "Serving as an IT Instructor at AMA Computer College – Lipa Campus, delivering instruction across programming, systems analysis, and full-stack web development while guiding students on capstone software architecture.",
    skills: ["IT Education", "Software Engineering", "Curriculum Mentorship", "Full-Stack Web"],
    highlights: [
      "Instructing college students in core computer science and software development tracks",
      "Guiding academic capstone teams from requirements analysis to working deployments",
    ],
  },
  {
    id: "capstone-architecture-honor",
    year: "2025",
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
    skills: ["React 18", "Node.js / Express", "MySQL Architecture", "RBAC Security", "SHA-256 QR"],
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
    skills: ["Paperless Government", "Data Privacy RA 10173", "Cryptographic QR", "PHP & MySQL"],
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
    skills: ["Action Research", "Quantitative Pedagogy", "Digital Publication", "Educational Technology"],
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
    skills: ["Defense-in-Depth", "CSRF Protection", "Parameterized SQL", "RESTful Contracts"],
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
    skills: ["ESP32 Microcontrollers", "HTTP REST", "Hardware Circuitry", "Real-Time Telemetry"],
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
    title: "Bachelor of Science in Computer Science",
    category: "Education",
    badge: "Academic Foundation",
    organization: "Batangas State University – Alangilan",
    featured: true,
    icon: GraduationCap,
    desc: "Completed undergraduate Computer Science education focusing on software engineering, database systems, algorithms, and applied computing.",
    longDesc:
      "Built the technical foundation in data structures, relational database design, full-stack web engineering, and systems architecture at Batangas State University – Alangilan.",
    skills: ["Computer Science", "Algorithms", "Database Design", "Software Engineering"],
    highlights: [
      "Developed foundational academic systems and applied IoT research showcases",
    ],
  },
];

const CATEGORIES = ["All", "Education", "Career", "Projects", "Achievements"];

export default function Achievements() {
  const reduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState("All");
  const [expandedId, setExpandedId] = useState(MILESTONES[0].id);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [copiedId, setCopiedId] = useState(false);
  const [isHydrating, setIsHydrating] = useState(true);

  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 70%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const t = window.setTimeout(() => setIsHydrating(false), 220);
    return () => window.clearTimeout(t);
  }, []);

  const filteredMilestones = useMemo(() => {
    if (activeCategory === "All") return MILESTONES;
    return MILESTONES.filter((m) => m.category === activeCategory);
  }, [activeCategory]);

  const scrollToMilestone = (id) => {
    sounds.playClick();
    setExpandedId(id);
    const el = document.getElementById(`milestone-${id}`);
    if (el) {
      el.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "center",
      });
    }
  };

  const handleCopyCredential = (id) => {
    navigator.clipboard.writeText(id);
    sounds.playSuccess();
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  return (
    <section
      id="achievements"
      className="relative py-24 sm:py-32 lg:py-36 bg-transparent text-brand-text overflow-hidden border-t border-brand-border"
    >
      {/* Subtle Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-[560px] h-[560px] rounded-full blur-[170px]"
        style={{ background: "rgba(139, 92, 246, 0.08)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* ================= SECTION HEADER ================= */}
        <div className="max-w-3xl space-y-4 mb-12 sm:mb-16">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-xs font-mono tracking-[0.22em] uppercase text-brand-primary"
          >
            06 / THE JOURNEY
          </motion.div>

          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.06 }}
            className="text-[clamp(2.25rem,5.2vw,4.35rem)] font-black tracking-[-0.035em] leading-[0.98] text-brand-text"
          >
            Every Milestone Shapes the{" "}
            <span className="gradient-brand">
              Journey.
            </span>
          </motion.h2>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.12 }}
            className="text-base sm:text-lg text-brand-muted leading-relaxed max-w-2xl"
          >
            A timeline of the experiences, achievements, and meaningful moments that continue to shape my journey in technology, software engineering, and education.
          </motion.p>
        </div>

        {/* ================= CATEGORY FILTERS & QUICK JUMP ================= */}
        <div className="mb-14 space-y-4 pb-6 border-b border-brand-border">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              {CATEGORIES.map((cat) => {
                const isSelected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      setActiveCategory(cat);
                    }}
                    className={`relative px-4 py-2 rounded-full text-xs font-mono whitespace-nowrap transition-colors shrink-0 ${
                      isSelected
                        ? "text-brand-text font-semibold"
                        : "text-brand-muted hover:text-brand-text"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="milestoneFilterPill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-brand-primary/15 border border-brand-primary/40 -z-0"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            <div className="text-xs font-mono text-brand-muted tabular-nums">
              <span className="text-brand-primary font-bold">{filteredMilestones.length}</span>{" "}
              milestones
            </div>
          </div>

          {/* Timeline Jump Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <span className="text-[10px] font-mono uppercase tracking-widest text-brand-muted shrink-0">
              Jump to:
            </span>
            {filteredMilestones.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => scrollToMilestone(m.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono whitespace-nowrap border transition shrink-0 ${
                  expandedId === m.id
                    ? "bg-brand-primary/15 border-brand-primary/50 text-brand-primary font-semibold"
                    : "glass-subtle text-brand-muted hover:text-brand-text"
                }`}
              >
                {m.year}
              </button>
            ))}
          </div>
        </div>

        {/* ================= CENTRAL VERTICAL TIMELINE ================= */}
        <ContentLoader
          isLoading={isHydrating}
          skeleton={<MilestoneTimelineSkeleton count={4} />}
        >
          <div ref={timelineRef} className="relative">
            {/* Central Spine (Desktop md+) / Left Spine (Mobile) */}
            <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-brand-border" />
            {!reduceMotion && (
              <motion.div
                style={{ scaleY: lineScaleY, originY: 0 }}
                className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--brand-primary)] via-[var(--brand-accent)] to-transparent"
              />
            )}

            <div className="space-y-10 sm:space-y-14">
              <AnimatePresence mode="popLayout">
                {filteredMilestones.map((item, idx) => {
                  const Icon = item.icon;
                  const isExpanded = expandedId === item.id;
                  const isLeft = idx % 2 === 0;

                  return (
                    <motion.div
                      layout
                      id={`milestone-${item.id}`}
                      key={item.id}
                      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
                      className="relative pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-12 items-start"
                    >
                      {/* Center / Left Timeline Node Marker */}
                      <button
                        type="button"
                        onClick={() => {
                          sounds.playClick();
                          setExpandedId(isExpanded ? null : item.id);
                        }}
                        aria-label={`Toggle details for ${item.title}`}
                        className={`absolute left-4 md:left-1/2 -translate-x-1/2 top-6 w-8 h-8 rounded-full border flex items-center justify-center z-10 transition-all ${
                          item.featured || isExpanded
                            ? "bg-brand-primary border-brand-primary text-brand-onPrimary shadow-[0_0_20px_rgba(var(--brand-primary-rgb),0.55)] scale-105"
                            : "bg-brand-card border-brand-border text-brand-muted hover:border-brand-primary hover:text-brand-primary"
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </button>

                      {/* Card Column (Alternates Left/Right on md+) */}
                      <div
                        className={`${
                          isLeft ? "md:col-start-1 md:pr-4" : "md:col-start-2 md:pl-4"
                        }`}
                      >
                        <div
                          className={`rounded-2xl p-5 sm:p-6 transition-all hover:-translate-y-0.5 ${
                            item.featured
                              ? "glass-elevated"
                              : "glass-card hover:border-brand-primary/40"
                          }`}
                        >
                          {/* Top Metadata Row */}
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-brand-primary/15 text-brand-primary border border-brand-primary/25">
                              {item.year}
                            </span>

                            <div className="flex items-center gap-2">
                              {item.featured && (
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/30">
                                  Featured
                                </span>
                              )}
                              <span className="text-[11px] font-mono text-brand-muted uppercase">
                                {item.category}
                              </span>
                            </div>
                          </div>

                          {/* Title & Institution */}
                          <h3 className="text-lg sm:text-xl font-bold text-brand-text leading-snug">
                            {item.title}
                          </h3>
                          <div className="mt-1 flex items-center gap-1.5 text-xs font-mono text-brand-muted">
                            <Building2 className="w-3.5 h-3.5 text-brand-primary shrink-0" />
                            <span>{item.organization}</span>
                          </div>

                          {/* Concise Description */}
                          <p className="mt-3 text-sm text-brand-muted leading-relaxed">
                            {item.desc}
                          </p>

                          {/* Expand / Collapse Toggle */}
                          <div className="mt-4 pt-3 border-t border-brand-border flex items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => {
                                sounds.playClick();
                                setExpandedId(isExpanded ? null : item.id);
                              }}
                              aria-expanded={isExpanded}
                              className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-brand-primary hover:underline transition"
                            >
                              <span>{isExpanded ? "Hide Details" : "Expand Details"}</span>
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
                                className="inline-flex items-center gap-1.5 text-xs font-mono text-brand-secondaryText hover:text-brand-primary transition"
                              >
                                <FileCheck className="w-3.5 h-3.5 text-emerald-400" />
                                <span>Credential</span>
                              </button>
                            )}
                          </div>

                          {/* Expandable Inline Details */}
                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
                                initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                                className="overflow-hidden"
                              >
                                <div className="pt-4 mt-4 border-t border-brand-border space-y-4">
                                  {item.longDesc && (
                                    <p className="text-xs sm:text-sm text-brand-secondaryText leading-relaxed">
                                      {item.longDesc}
                                    </p>
                                  )}

                                  {Array.isArray(item.highlights) && item.highlights.length > 0 && (
                                    <ul className="space-y-1.5">
                                      {item.highlights.map((h, i) => (
                                        <li
                                          key={i}
                                          className="text-xs text-brand-muted flex items-start gap-2"
                                        >
                                          <span className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-1.5 shrink-0" />
                                          <span>{h}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  )}

                                  {Array.isArray(item.skills) && item.skills.length > 0 && (
                                    <div className="flex flex-wrap gap-1.5">
                                      {item.skills.map((sk) => (
                                        <span
                                          key={sk}
                                          className="px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-brand-border text-[10px] font-mono text-brand-secondaryText"
                                        >
                                          {sk}
                                        </span>
                                      ))}
                                    </div>
                                  )}

                                  {item.credentialId && (
                                    <button
                                      type="button"
                                      onClick={() => handleCopyCredential(item.credentialId)}
                                      className="inline-flex items-center gap-1.5 text-[11px] font-mono text-brand-muted hover:text-brand-text transition"
                                    >
                                      <span>ID: {item.credentialId}</span>
                                      {copiedId ? (
                                        <Check className="w-3 h-3 text-emerald-400" />
                                      ) : (
                                        <Copy className="w-3 h-3" />
                                      )}
                                    </button>
                                  )}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </ContentLoader>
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
            />
          </div>
        )}
      </Modal>
    </section>
  );
}
