import { useState, useMemo, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  Globe,
  Code2,
  Layers,
  Database,
  PenTool,
  GraduationCap,
  Terminal,
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Cpu,
} from "lucide-react";
import { SpotlightCard, TiltCard, MagneticButton } from "./MotionPrimitives";
import SectionWatermark from "./motion/SectionWatermark";
import Modal from "./ui/Modal";
import { skills, skillCategories } from "../data/skills";
import { getStoredProjects } from "../data/projects";
import { sounds } from "../utils/audio";

const DARK_MONO_VARS = {
  "--brand-primary": "#FFFFFF",
  "--brand-primary-rgb": "255, 255, 255",
  "--brand-accent": "#A3A3A3",
  "--brand-accent-rgb": "163, 163, 163",
  "--brand-bg": "#090909",
  "--brand-bg-rgb": "9, 9, 9",
  "--brand-surface": "#111111",
  "--brand-card": "#1E1E1E",
  "--brand-text": "#FFFFFF",
  "--brand-border": "rgba(255, 255, 255, 0.12)",
  "--brand-subtle": "#171717",
};

const SERVICES = [
  {
    num: "01",
    discipline: "Full-Stack Platforms",
    featured: true,
    gridClass: "md:col-span-12 lg:col-span-7",
    wideLayout: true,
    title: "Web Application Development",
    desc: "Designing and building responsive, high-availability web platforms with React, TypeScript, Tailwind CSS, and modern backend APIs.",
    icon: Globe,
    scope:
      "End-to-end delivery of production web systems—from responsive frontends and contract-first REST endpoints to role-based dashboards and live operational tools.",
    capabilities: [
      "Component-driven SPAs with React, TypeScript & modern routing",
      "RESTful API integrations with PHP, Node.js & asynchronous polling",
      "Responsive mobile-first layouts & WCAG keyboard accessibility",
      "Performance-tuned asset pipelines built with Vite & Tailwind CSS",
    ],
    deliverables: [
      "Responsive Web Platform",
      "API & Data Contracts",
      "Role-Based Admin Portal",
      "Production Build Pipeline",
    ],
    technologies: ["React", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "Vite", "PHP", "Node.js", "REST APIs"],
    relatedProjectIds: ["ilab-system", "barangay-system", "librarysys"],
  },
  {
    num: "02",
    discipline: "Clean Architecture",
    featured: false,
    gridClass: "md:col-span-6 lg:col-span-5",
    wideLayout: false,
    title: "Software Engineering",
    desc: "Delivering maintainable, modular, and fault-tolerant software solutions grounded in clean architecture and defensive validation.",
    icon: Code2,
    scope:
      "Structured application engineering focused on predictable state, explicit error handling, secure session boundaries, and maintainable modular codebases.",
    capabilities: [
      "Modular MVC architecture & domain-driven boundary separation",
      "Defensive server-side sanitization, CSRF & role-gated middleware",
      "Predictable React state isolation without unnecessary global bloat",
      "Versioned Git workflows & contract testing via Postman",
    ],
    deliverables: [
      "Modular Source Architecture",
      "Validation & Security Guardrails",
      "Automated Error Recovery",
      "Technical Documentation",
    ],
    technologies: ["PHP", "Node.js", "Express.js", "Laravel", "Python", "Git & GitHub", "Postman"],
    relatedProjectIds: ["ilab-system", "barangay-system", "amatrack"],
  },
  {
    num: "03",
    discipline: "Multi-Tier Systems",
    featured: false,
    gridClass: "md:col-span-6 lg:col-span-5",
    wideLayout: false,
    title: "System Design and Development",
    desc: "Architecting multi-tier workflows, role-based access control, reservation locking, and hardware-to-cloud integrations.",
    icon: Layers,
    scope:
      "Architecting resilient workflows across client, server, relational database, and physical hardware devices—built to avoid contention and data loss.",
    capabilities: [
      "Transactional reservation locking preventing schedule collisions",
      "Hierarchical RBAC permissions for admins, faculty, and operators",
      "ESP32 microcontroller sensor & HID scanner hardware bridges",
      "Offline-resilient retry loops and operational telemetry feeds",
    ],
    deliverables: [
      "Multi-Tier System Blueprint",
      "RBAC & Concurrency Model",
      "Hardware-to-Cloud Pipeline",
      "Operational Telemetry View",
    ],
    technologies: ["System Architecture", "PHP", "MySQL", "Firebase", "ESP32 & Arduino", "IoT Telemetry"],
    relatedProjectIds: ["ilab-system", "wificonnect", "amatrack"],
  },
  {
    num: "04",
    discipline: "Relational & Cloud Data",
    featured: true,
    gridClass: "md:col-span-12 lg:col-span-7",
    wideLayout: true,
    title: "Database Management",
    desc: "Modeling normalized relational schemas in MySQL and PostgreSQL alongside real-time Firebase and Firestore data pipelines.",
    icon: Database,
    scope:
      "Structuring dependable data foundations that enforce referential integrity under load while supporting rapid search, real-time sync, and compliance logs.",
    capabilities: [
      "Normalized relational schema modeling in MySQL & PostgreSQL",
      "ACID transactions, strict foreign keys & full-text index tuning",
      "Real-time synchronization pipelines in Firebase & Firestore",
      "Tamper-aware audit logging aligned with data privacy workflows",
    ],
    deliverables: [
      "Normalized ERD & Schema",
      "Indexed SQL Query Layer",
      "Realtime Sync Rules",
      "Audit Trail & Export Views",
    ],
    technologies: ["MySQL", "Firebase", "MongoDB", "PHP", "REST APIs"],
    relatedProjectIds: ["barangay-system", "librarysys", "ilab-system"],
  },
  {
    num: "05",
    discipline: "Interface Craft",
    featured: false,
    gridClass: "md:col-span-6 lg:col-span-4",
    wideLayout: false,
    title: "UI/UX Design",
    desc: "Crafting accessible, intuitive interfaces with clear visual hierarchy, design tokens, and purposeful motion choreography.",
    icon: PenTool,
    scope:
      "Translating complex institutional and operator workflows into clear interfaces using disciplined typography, token systems, and reduced-motion-safe animation.",
    capabilities: [
      "Editorial layout hierarchy & readable responsive typography",
      "Design-token component libraries in React & Tailwind CSS",
      "Accessible focus states, ARIA semantics & high contrast",
      "Spring-physics motion choreography with Framer Motion",
    ],
    deliverables: [
      "Tokenized UI Component System",
      "Responsive Breakpoint Specs",
      "Interactive Prototypes",
    ],
    technologies: ["Tailwind CSS", "Framer Motion", "HTML5 / CSS3", "React", "JavaScript (ES6+)"],
    relatedProjectIds: ["ilab-system", "amatrack", "librarysys"],
  },
  {
    num: "06",
    discipline: "EdTech & Campus Systems",
    featured: false,
    gridClass: "md:col-span-6 lg:col-span-4",
    wideLayout: false,
    title: "Academic Technology Solutions",
    desc: "Building campus portals, class scheduling engines, optical attendance systems, and digital publication platforms.",
    icon: GraduationCap,
    scope:
      "Purpose-built campus platforms engineered around real academic calendars, laboratory capacity constraints, and registrar/library operations.",
    capabilities: [
      "Conflict-free room and instructor timetable scheduling engines",
      "Optical barcode scanning for instant student check-ins & loans",
      "Workstation booking & hardware health tracking for IT labs",
      "Automated clearance dispatch & institutional analytics reporting",
    ],
    deliverables: [
      "Campus Operations Portal",
      "Scheduling & Conflict Solver",
      "Barcode Attendance Flow",
    ],
    technologies: ["PHP", "MySQL", "JavaScript (ES6+)", "Tailwind CSS", "REST APIs"],
    relatedProjectIds: ["amatrack", "librarysys", "ilab-system"],
  },
  {
    num: "07",
    discipline: "Education & Mentorship",
    featured: false,
    gridClass: "md:col-span-12 lg:col-span-4",
    wideLayout: false,
    title: "Technical Training and Instruction",
    desc: "Teaching computer science, full-stack web development, and software engineering practices in higher education and workshops.",
    icon: Terminal,
    scope:
      "Bridging classroom CS fundamentals with production software habits through university instruction, live debugging workshops, and capstone advisory.",
    capabilities: [
      "Higher-education IT & CS instruction (AMA Computer College – Lipa)",
      "Hands-on workshops covering React, PHP, MySQL & Git workflows",
      "Systematic debugging, DevTools inspection & code review coaching",
      "Capstone architecture guidance from specification to defense",
    ],
    deliverables: [
      "Structured Syllabi & Lab Guides",
      "Live Debugging Workshops",
      "Capstone Architecture Advisory",
    ],
    technologies: ["Technical Education", "React", "JavaScript (ES6+)", "Python", "Git & GitHub", "VS Code"],
    relatedProjectIds: ["amatrack", "wificonnect", "ilab-system"],
  },
];

const WORKING_PROCESS = [
  {
    step: "01",
    title: "Discovery & Understanding",
    desc: "Mapping real stakeholder workflows, operational contention points, hardware constraints, and institutional requirements before writing code.",
  },
  {
    step: "02",
    title: "Planning & Strategy",
    desc: "Defining normalized database schemas, API contracts, role boundaries, and collision-safe data flows grounded in system reliability.",
  },
  {
    step: "03",
    title: "Design & Development",
    desc: "Building accessible, responsive interfaces alongside modular server logic, document engines, or embedded firmware in focused slices.",
  },
  {
    step: "04",
    title: "Testing & Refinement",
    desc: "Validating concurrency locks, payload edge cases, Wi-Fi dropout resilience, contrast legibility, and cross-viewport responsiveness.",
  },
  {
    step: "05",
    title: "Delivery & Continuous Improvement",
    desc: "Deploying cleanly into campus or civic environments with operator onboarding, audit documentation, and iterative enhancements.",
  },
];

function TechGlyph({ src, alt, className = "w-full h-full object-contain" }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <Cpu className="w-4 h-4 text-[#A3A3A3]" aria-hidden="true" />;
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

function navigateToContact(service) {
  sounds.playClick();
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("portfolio-contact-prefill", {
        detail: service
          ? {
              inquiryType: "Project Inquiry",
              subject: `Service Inquiry: ${service.title}`,
              message: `Hi Tristan, I'd like to discuss ${service.title} (${service.discipline}).`,
            }
          : {
              inquiryType: "Project Inquiry",
            },
      })
    );
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    window.location.hash = "#contact";
  }
}

function ServiceCard({ service, idx, onInspect, reduceMotion }) {
  const Icon = service.icon;
  const isWide = service.wideLayout;

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0.15, y: 20, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.06 }}
      transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25), ease: [0.22, 1, 0.36, 1] }}
      className={service.gridClass}
    >
      <TiltCard maxTilt={isWide ? 4 : 5} className="h-full">
        <SpotlightCard
          spotlightColor="rgba(255, 255, 255, 0.08)"
          borderSpotlightColor="rgba(212, 212, 212, 0.38)"
          className={`group h-full rounded-3xl ${
            isWide
              ? "bg-[#171717] p-6 sm:p-8 lg:p-9"
              : "bg-[#111111] p-6 sm:p-7"
          } border border-white/[0.12] hover:border-white/30 transition-all`}
        >
          <div
            className={`h-full flex flex-col justify-between gap-6 ${
              isWide ? "lg:grid lg:grid-cols-12 lg:gap-8 lg:items-stretch" : ""
            }`}
          >
            {/* Primary Editorial Column */}
            <div
              className={`${
                isWide ? "lg:col-span-7" : ""
              } flex flex-col justify-between space-y-5`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-mono font-bold tracking-[0.18em] text-[#D4D4D4] tabular-nums">
                      {service.num}
                    </span>
                    <span className="w-4 h-px bg-white/25" />
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#858585]">
                      {service.discipline}
                    </span>
                  </div>

                  <div className="w-10 h-10 rounded-xl bg-[#1E1E1E] border border-white/[0.14] text-white flex items-center justify-center group-hover:bg-white group-hover:text-[#090909] group-hover:scale-105 group-hover:-rotate-3 transition-all duration-300 shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <h3
                  className={`${
                    isWide ? "text-2xl sm:text-[1.75rem]" : "text-xl sm:text-2xl"
                  } font-extrabold tracking-[-0.025em] leading-snug text-white group-hover:text-[#D4D4D4] transition-colors`}
                >
                  {service.title}
                </h3>

                <p className="text-sm sm:text-[15px] text-[#B3B3B3] leading-relaxed">
                  {service.desc}
                </p>
              </div>

              {/* Compact Capabilities on Narrow Cards; Full List on Wide */}
              {!isWide && (
                <ul className="space-y-2 pt-2 border-t border-white/[0.08]">
                  {service.capabilities.slice(0, 3).map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2 text-xs text-[#A3A3A3] leading-relaxed"
                    >
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-[#D4D4D4] shrink-0" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Right / Bottom Studio Details Column */}
            <div
              className={`${
                isWide
                  ? "lg:col-span-5 lg:pl-7 lg:border-l lg:border-white/[0.10]"
                  : "pt-4 border-t border-white/[0.10]"
              } flex flex-col justify-between gap-5`}
            >
              {isWide && (
                <div className="space-y-3">
                  <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#858585]">
                    Key Capabilities &amp; Deliverables
                  </div>
                  <ul className="space-y-2">
                    {service.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2 text-xs sm:text-[13px] text-[#B3B3B3] leading-relaxed"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#A3A3A3] shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {service.technologies.slice(0, isWide ? 5 : 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full bg-[#252525] border border-white/[0.10] text-[10px] font-mono text-[#D4D4D4]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      onInspect(service);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-[#090909] hover:bg-[#D4D4D4] text-[11px] font-mono font-bold uppercase tracking-[0.12em] transition-colors"
                  >
                    <span>Learn More</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateToContact(service)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#1E1E1E] border border-white/[0.14] hover:border-white/40 text-[11px] font-mono text-[#D4D4D4] hover:text-white transition-colors"
                  >
                    <span>Discuss</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </TiltCard>
    </motion.div>
  );
}

function ProcessTimeline({ reduceMotion }) {
  const trackRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 82%", "end 60%"],
  });
  const lineProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={trackRef} className="mt-20 sm:mt-24 pt-16 border-t border-white/[0.12] space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.22em] text-[#A3A3A3]">
            <span className="w-6 h-px bg-[#A3A3A3]" />
            <span>WORKING PROCESS</span>
          </div>
          <h3 className="text-[clamp(1.85rem,4vw,3rem)] font-black tracking-[-0.03em] leading-[1.02] text-white">
            From Concept to{" "}
            <span className="editorial-cursive text-[#D4D4D4]">Creation.</span>
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-[#858585] font-mono max-w-md">
          Consistent execution cycle refined across civic portals, campus telemetry systems, and IoT deployments.
        </p>
      </div>

      {/* Desktop Horizontal Timeline */}
      <div className="hidden lg:block relative pt-4">
        {/* Static Base Rail */}
        <div
          aria-hidden="true"
          className="absolute top-[27px] left-6 right-6 h-px bg-white/[0.12]"
        />
        {/* Scroll-Animated Silver Rail */}
        {!reduceMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX: lineProgress, originX: 0 }}
            className="absolute top-[27px] left-6 right-6 h-px bg-gradient-to-r from-white via-[#D4D4D4] to-[#A3A3A3]"
          />
        )}

        <div className="grid grid-cols-5 gap-4 relative z-10">
          {WORKING_PROCESS.map((stage, idx) => {
            const isActive = activeStep === idx;
            return (
              <motion.button
                key={stage.step}
                type="button"
                onClick={() => {
                  sounds.playPop();
                  setActiveStep(idx);
                }}
                onMouseEnter={() => setActiveStep(idx)}
                initial={reduceMotion ? false : { opacity: 0.15, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.1 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`text-left group focus:outline-none`}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className={`w-11 h-11 rounded-full border font-mono text-xs font-bold flex items-center justify-center transition-all duration-300 ${
                      isActive
                        ? "bg-white text-[#090909] border-white scale-105"
                        : "bg-[#111111] text-[#D4D4D4] border-white/[0.20] group-hover:border-white/50"
                    }`}
                  >
                    {stage.step}
                  </div>
                </div>

                <div
                  className={`p-5 rounded-2xl border transition-all duration-300 h-full ${
                    isActive
                      ? "bg-[#1E1E1E] border-white/30"
                      : "bg-[#111111] border-white/[0.10] group-hover:border-white/25"
                  }`}
                >
                  <h4 className="text-sm font-bold text-white leading-snug mb-2">
                    {stage.title}
                  </h4>
                  <p className="text-xs text-[#B3B3B3] leading-relaxed">
                    {stage.desc}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Tablet & Mobile Vertical Timeline */}
      <div className="lg:hidden relative pl-7 space-y-4">
        <div
          aria-hidden="true"
          className="absolute left-[11px] top-3 bottom-3 w-px bg-white/[0.16]"
        />
        {WORKING_PROCESS.map((stage, idx) => (
          <motion.div
            key={stage.step}
            initial={reduceMotion ? false : { opacity: 0.2, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.08 }}
            transition={{ duration: 0.35, delay: idx * 0.04 }}
            className="relative"
          >
            <div className="absolute -left-[27px] top-4 w-6 h-6 rounded-full bg-[#171717] border border-white/35 text-[10px] font-mono font-bold text-white flex items-center justify-center z-10">
              {stage.step}
            </div>
            <div className="p-5 rounded-2xl bg-[#111111] border border-white/[0.12] space-y-1.5">
              <h4 className="text-sm font-bold text-white">{stage.title}</h4>
              <p className="text-xs sm:text-sm text-[#B3B3B3] leading-relaxed">
                {stage.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function Services() {
  const reduceMotion = useReducedMotion();
  const [selectedService, setSelectedService] = useState(null);
  const [activeCapabilityGroup, setActiveCapabilityGroup] = useState(
    () => skillCategories.find((c) => c !== "All") || "Frontend"
  );
  const [projectsList, setProjectsList] = useState(() => getStoredProjects());

  useEffect(() => {
    const sync = () => setProjectsList(getStoredProjects());
    window.addEventListener("projects-updated", sync);
    return () => window.removeEventListener("projects-updated", sync);
  }, []);

  const capabilityGroups = useMemo(
    () => skillCategories.filter((c) => c !== "All"),
    []
  );

  const visibleCapabilities = useMemo(
    () => skills.filter((s) => s.category === activeCapabilityGroup),
    [activeCapabilityGroup]
  );

  const skillLookup = useMemo(() => {
    const map = new Map();
    skills.forEach((s) => map.set(s.name, s));
    return map;
  }, []);

  // Curate top 3 real portfolio projects linked to core service disciplines
  const relatedShowcaseProjects = useMemo(() => {
    const preferredOrder = ["ilab-system", "barangay-system", "amatrack", "librarysys", "wificonnect"];
    const indexed = new Map(projectsList.map((p) => [p.id, p]));
    const ordered = preferredOrder.map((id) => indexed.get(id)).filter(Boolean);
    const extras = projectsList.filter((p) => !preferredOrder.includes(p.id));
    return [...ordered, ...extras].slice(0, 3);
  }, [projectsList]);

  const activeModalIndex = selectedService
    ? SERVICES.findIndex((s) => s.num === selectedService.num)
    : -1;

  const modalRelatedProjects = useMemo(() => {
    if (!selectedService) return [];
    return selectedService.relatedProjectIds
      .map((id) => projectsList.find((p) => p.id === id))
      .filter(Boolean);
  }, [selectedService, projectsList]);

  const serviceCountFormatted = String(SERVICES.length).padStart(2, "0");

  return (
    <section
      id="services"
      data-theme="dark"
      style={DARK_MONO_VARS}
      className="dark relative py-24 sm:py-32 lg:py-36 bg-[#090909] text-white overflow-hidden border-t border-white/[0.12]"
    >
      <SectionWatermark
        index="05"
        label="SERVICES"
        sublabel="CAPABILITIES & ADVISORY"
        direction="ltr"
      />

      {/* Subtle Monochrome Radial Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[540px]"
        style={{
          background:
            "radial-gradient(ellipse 68% 48% at 18% 12%, rgba(255, 255, 255, 0.055) 0%, rgba(163, 163, 163, 0.02) 48%, transparent 78%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* ================= 1. EDITORIAL STUDIO INTRODUCTION ================= */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-16">
          <div className="max-w-3xl space-y-5">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0.15, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.06 }}
              className="inline-flex items-center gap-3 text-xs font-mono tracking-[0.22em] uppercase text-[#D4D4D4]"
            >
              <span className="w-8 h-px bg-[#A3A3A3]" />
              <span>WHAT I CAN DO</span>
            </motion.div>

            <motion.h2
              initial={reduceMotion ? false : { opacity: 0.15, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.06 }}
              transition={{ delay: 0.05 }}
              className="text-[clamp(2.35rem,5.4vw,4.5rem)] font-black tracking-[-0.04em] leading-[0.95] text-white"
            >
              Expertise. Ideas.{" "}
              <span className="editorial-cursive text-[#D4D4D4]">
                Solutions.
              </span>
            </motion.h2>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0.15, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.06 }}
              transition={{ delay: 0.1 }}
              className="text-base sm:text-lg text-[#B3B3B3] leading-relaxed max-w-2xl"
            >
              Combining technology, creativity, and practical experience to
              deliver meaningful digital solutions and professional{" "}
              <span className="editorial-cursive text-white">services.</span>
            </motion.p>
          </div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0.2, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.06 }}
            transition={{ delay: 0.14 }}
            className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-4 shrink-0"
          >
            <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.18em] text-[#858585]">
              <span>Service Disciplines</span>
              <span className="text-sm font-bold text-white tabular-nums">
                {serviceCountFormatted}
              </span>
              <span className="w-10 h-px bg-white/25" />
            </div>

            <button
              type="button"
              onClick={() => navigateToContact(null)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#171717] border border-white/[0.14] hover:border-white/40 text-xs font-mono font-semibold uppercase tracking-[0.14em] text-white transition-colors"
            >
              <span>Discuss a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        </div>

        {/* Subtle Silver Editorial Divider */}
        <div className="h-px w-full bg-gradient-to-r from-white/25 via-white/[0.10] to-transparent mb-10 sm:mb-12" />

        {/* ================= 2. ASYMMETRIC STUDIO SERVICES GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          {SERVICES.map((service, idx) => (
            <ServiceCard
              key={service.num}
              service={service}
              idx={idx}
              onInspect={setSelectedService}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>

        {/* ================= 3. MY WORKING PROCESS ("From Concept to Creation.") ================= */}
        <ProcessTimeline reduceMotion={reduceMotion} />

        {/* ================= 4. TECHNOLOGY & CAPABILITIES STRIP ================= */}
        <div className="mt-20 sm:mt-24 p-6 sm:p-8 lg:p-10 rounded-3xl bg-[#111111] border border-white/[0.12] space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.22em] text-[#A3A3A3]">
                <Compass className="w-3.5 h-3.5" />
                <span>Technology &amp; Capabilities Matrix</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                Stacks Powering These{" "}
                <span className="editorial-cursive text-[#D4D4D4]">
                  Services
                </span>
              </h3>
            </div>

            <a
              href="#skills"
              onClick={() => sounds.playClick()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E1E1E] border border-white/[0.14] hover:border-white/40 text-xs font-mono font-semibold text-white transition-colors shrink-0 self-start md:self-auto"
            >
              <span>Explore Complete Skills</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Group Selector Pills */}
          <div className="flex flex-wrap gap-2">
            {capabilityGroups.map((group) => {
              const active = group === activeCapabilityGroup;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => {
                    sounds.playPop();
                    setActiveCapabilityGroup(group);
                  }}
                  className={`px-3.5 py-2 rounded-full text-xs font-mono transition-colors border ${
                    active
                      ? "bg-white text-[#090909] border-white font-bold"
                      : "bg-[#171717] text-[#B3B3B3] border-white/[0.10] hover:border-white/30 hover:text-white"
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>

          {/* Real Skills Items from skills.js */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCapabilityGroup}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3"
            >
              {visibleCapabilities.map((item) => (
                <div
                  key={item.name}
                  className="group p-3.5 rounded-2xl bg-[#171717] border border-white/[0.10] hover:border-white/30 transition-colors flex items-center gap-3"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#090909] border border-white/[0.10] flex items-center justify-center shrink-0 p-1.5">
                    <TechGlyph
                      src={item.icon}
                      alt={item.name}
                      className="w-full h-full object-contain grayscale contrast-125 group-hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate">
                      {item.name}
                    </div>
                    <div className="text-[10px] font-mono text-[#858585] truncate">
                      {item.level}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ================= 5. CONNECTED PORTFOLIO PROJECTS ================= */}
        {relatedShowcaseProjects.length > 0 && (
          <div className="mt-20 sm:mt-24 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.12] pb-5">
              <div className="space-y-2">
                <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#A3A3A3]">
                  SELECTED IMPLEMENTATIONS
                </div>
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                  Services Applied in{" "}
                  <span className="editorial-cursive text-[#D4D4D4]">
                    Production
                  </span>
                </h3>
              </div>

              <a
                href="#projects"
                onClick={() => sounds.playClick()}
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#D4D4D4] hover:text-white transition-colors"
              >
                <span>All Portfolio Works</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {relatedShowcaseProjects.map((project, pIdx) => {
                const matchedServices = SERVICES.filter((s) =>
                  s.relatedProjectIds.includes(project.id)
                );
                const serviceLabel =
                  matchedServices[0]?.title || project.category;
                return (
                  <motion.div
                    key={project.id}
                    initial={reduceMotion ? false : { opacity: 0.2, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.08 }}
                    transition={{ duration: 0.4, delay: pIdx * 0.06 }}
                  >
                    <Link
                      to={`/projects/${project.slug}`}
                      onClick={() => sounds.playClick()}
                      className="group block h-full rounded-2xl bg-[#111111] border border-white/[0.12] hover:border-white/35 overflow-hidden transition-all"
                    >
                      <div className="relative h-44 bg-[#090909] border-b border-white/[0.10] overflow-hidden">
                        <img
                          src={project.image || project.fallbackImage || "/images/tech.jpg"}
                          alt={project.imageAlt || project.title}
                          loading="lazy"
                          className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#090909]/85 backdrop-blur-md border border-white/[0.14] text-[10px] font-mono uppercase tracking-[0.14em] text-[#D4D4D4]">
                          {project.category}
                        </span>
                      </div>

                      <div className="p-5 flex flex-col justify-between gap-4">
                        <div className="space-y-2">
                          <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#A3A3A3] truncate">
                            Service: {serviceLabel}
                          </div>
                          <h4 className="text-base font-bold text-white group-hover:text-[#D4D4D4] transition-colors leading-snug">
                            {project.title}
                          </h4>
                          <p className="text-xs text-[#858585] line-clamp-2 leading-relaxed">
                            {project.desc}
                          </p>
                        </div>

                        <div className="flex items-center justify-between text-xs font-mono pt-2 border-t border-white/[0.08]">
                          <span className="text-[#D4D4D4] group-hover:text-white font-semibold">
                            View Project
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#A3A3A3] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= 6. PROJECT INQUIRY CTA ================= */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0.2, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.45 }}
          className="mt-20 sm:mt-24 p-8 sm:p-12 lg:p-14 rounded-3xl bg-[#111111] border border-white/[0.14] relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 60% 70% at 90% 10%, rgba(255, 255, 255, 0.06), transparent 70%)",
            }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#A3A3A3]">
                COLLABORATION &amp; ADVISORY
              </div>
              <h3 className="text-[clamp(1.75rem,3.8vw,3rem)] font-black tracking-[-0.03em] leading-[1.06] text-white">
                Have an Idea? Let&apos;s Build Something{" "}
                <span className="editorial-cursive text-[#D4D4D4]">
                  Meaningful.
                </span>
              </h3>
              <p className="text-sm sm:text-base text-[#B3B3B3] leading-relaxed">
                Have a project, collaboration, or opportunity in mind? Let&apos;s
                discuss how technology can help bring your ideas to life.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <MagneticButton
                type="button"
                onClick={() =>
                  navigateToContact({
                    title: "New Project Collaboration",
                    discipline: "Full-Stack / Systems Architecture",
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#090909] hover:bg-[#D4D4D4] text-xs font-mono font-bold uppercase tracking-[0.14em] transition-colors"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>

              <a
                href="#contact"
                onClick={() => sounds.playClick()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1E1E1E] border border-white/[0.16] hover:border-white/40 text-xs font-mono font-semibold uppercase tracking-[0.14em] text-white transition-colors"
              >
                <span>Get In Touch</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ================= 7. SERVICE DETAIL MODAL ================= */}
      <Modal
        open={Boolean(selectedService)}
        onClose={() => setSelectedService(null)}
        darkTheme
        size="lg"
        className="!bg-[#111111] !text-white !border-white/[0.14]"
      >
        {selectedService && (
          <div className="space-y-6">
            {/* Modal Header */}
            <div className="space-y-4 border-b border-white/[0.12] pb-5 pr-8">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
                <span className="px-2.5 py-1 rounded-full bg-[#252525] border border-white/[0.14] text-white font-bold">
                  {selectedService.num}
                </span>
                <span className="text-[#A3A3A3] uppercase tracking-[0.18em]">
                  {selectedService.discipline}
                </span>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#1E1E1E] border border-white/[0.14] text-white flex items-center justify-center shrink-0">
                  <selectedService.icon className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                    {selectedService.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#B3B3B3] leading-relaxed">
                    {selectedService.desc}
                  </p>
                </div>
              </div>
            </div>

            {/* Scope & Capabilities */}
            <div className="grid sm:grid-cols-12 gap-5">
              <div className="sm:col-span-7 p-5 rounded-2xl bg-[#171717] border border-white/[0.10] space-y-4">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#858585] mb-1.5">
                    Scope of Work
                  </div>
                  <p className="text-xs sm:text-sm text-[#D4D4D4] leading-relaxed">
                    {selectedService.scope}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.08] space-y-2">
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#858585]">
                    Core Capabilities
                  </div>
                  <ul className="space-y-2">
                    {selectedService.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2 text-xs text-[#B3B3B3] leading-relaxed"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="sm:col-span-5 space-y-4">
                <div className="p-5 rounded-2xl bg-[#171717] border border-white/[0.10] space-y-2.5">
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#858585]">
                    Key Deliverables
                  </div>
                  <ul className="space-y-2">
                    {selectedService.deliverables.map((del) => (
                      <li
                        key={del}
                        className="text-xs font-mono text-[#D4D4D4] flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-white/70 shrink-0" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-2xl bg-[#171717] border border-white/[0.10] space-y-3">
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#858585]">
                    Relevant Technologies
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedService.technologies.map((techName) => {
                      const matched = skillLookup.get(techName);
                      return (
                        <span
                          key={techName}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#252525] border border-white/[0.12] text-[11px] font-mono text-white"
                        >
                          {matched?.icon && (
                            <TechGlyph
                              src={matched.icon}
                              alt=""
                              className="w-3.5 h-3.5 object-contain grayscale contrast-125"
                            />
                          )}
                          <span>{techName}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Connected Projects */}
            {modalRelatedProjects.length > 0 && (
              <div className="space-y-3">
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#858585]">
                  Related Portfolio Systems
                </div>
                <div className="grid sm:grid-cols-3 gap-3">
                  {modalRelatedProjects.map((proj) => (
                    <Link
                      key={proj.id}
                      to={`/projects/${proj.slug}`}
                      onClick={() => {
                        sounds.playClick();
                        setSelectedService(null);
                      }}
                      className="group p-3 rounded-xl bg-[#171717] border border-white/[0.10] hover:border-white/35 transition-colors flex items-center gap-3"
                    >
                      <div className="w-12 h-10 rounded-lg overflow-hidden bg-[#090909] border border-white/[0.10] shrink-0">
                        <img
                          src={proj.image || proj.fallbackImage || "/images/tech.jpg"}
                          alt={proj.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-white truncate group-hover:text-[#D4D4D4]">
                          {proj.shortTitle || proj.title}
                        </div>
                        <div className="text-[10px] font-mono text-[#858585] truncate">
                          {proj.category}
                        </div>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#A3A3A3] shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Modal Footer Actions & Service Switcher */}
            <div className="pt-4 border-t border-white/[0.12] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    sounds.playPop();
                    const prevIdx =
                      (activeModalIndex - 1 + SERVICES.length) % SERVICES.length;
                    setSelectedService(SERVICES[prevIdx]);
                  }}
                  aria-label="Previous service"
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-[#1E1E1E] border border-white/[0.12] hover:border-white/35 text-xs font-mono text-[#D4D4D4] hover:text-white transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sounds.playPop();
                    const nextIdx = (activeModalIndex + 1) % SERVICES.length;
                    setSelectedService(SERVICES[nextIdx]);
                  }}
                  aria-label="Next service"
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-[#1E1E1E] border border-white/[0.12] hover:border-white/35 text-xs font-mono text-[#D4D4D4] hover:text-white transition-colors"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  const chosen = selectedService;
                  setSelectedService(null);
                  window.setTimeout(() => navigateToContact(chosen), 120);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#090909] hover:bg-[#D4D4D4] text-xs font-mono font-bold uppercase tracking-[0.14em] transition-colors"
              >
                <span>Inquire About This Service</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
