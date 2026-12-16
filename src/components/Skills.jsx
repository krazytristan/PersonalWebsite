import { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  Search,
  X,
  ArrowUpRight,
  Layers,
  Server,
  Database,
  Cpu,
  Globe,
  Wrench,
  Code2,
  PenTool,
  GraduationCap,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Sparkles,
} from "lucide-react";
import { skills, skillCategories } from "../data/skills";
import { getStoredProjects } from "../data/projects";
import { ContentLoader, SkillGridSkeleton } from "./motion/ShimmerSkeletons";
import { SpotlightCard, TiltCard } from "./MotionPrimitives";
import Modal from "./ui/Modal";
import SectionWatermark from "./motion/SectionWatermark";
import { sounds } from "../utils/audio";

const LEVEL_CONFIG = {
  Expert: { bars: 4, percent: 96, tag: "Production Mastery" },
  Advanced: { bars: 3, percent: 82, tag: "Deep Proficiency" },
  Proficient: { bars: 2, percent: 66, tag: "Applied Fluency" },
  "Working Knowledge": { bars: 1, percent: 48, tag: "Operational Use" },
};

const LEVEL_FILTERS = [
  "All Levels",
  "Expert",
  "Advanced",
  "Proficient",
  "Working Knowledge",
];

const EXPERTISE_SPOTLIGHT = [
  {
    num: "01",
    domain: "Full-Stack",
    title: "Full-Stack Development",
    desc: "Building end-to-end web applications from reactive React interfaces to server-side PHP and Node.js APIs.",
    icon: Code2,
  },
  {
    num: "02",
    domain: "Architecture",
    title: "Systems Architecture",
    desc: "Designing multi-tier boundaries, atomic reservation locks, and resilient hardware-to-cloud workflows.",
    icon: Layers,
  },
  {
    num: "03",
    domain: "Data Layer",
    title: "Database Management",
    desc: "Structuring normalized MySQL relational schemas, ACID transactions, and Firebase real-time sync.",
    icon: Database,
  },
  {
    num: "04",
    domain: "Reliability",
    title: "Software Engineering",
    desc: "Applying maintainable MVC patterns, REST contract design, and defensive validation across production code.",
    icon: Server,
  },
  {
    num: "05",
    domain: "Interface",
    title: "UI/UX Design",
    desc: "Crafting responsive, accessible Tailwind CSS interfaces with purposeful Framer Motion feedback.",
    icon: PenTool,
  },
  {
    num: "06",
    domain: "Education",
    title: "Academic Technology",
    desc: "Engineering campus scheduling, optical attendance, and lab reservation platforms while teaching IT.",
    icon: GraduationCap,
  },
];

const ECOSYSTEM_NODES = [
  {
    id: "frontend",
    step: "01",
    category: "Frontend",
    label: "Frontend Layer",
    tools: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    icon: Globe,
    desc: "Renders responsive interfaces, state management, and accessible user interactions.",
    example: "Used in portfolio UI and interactive dashboards.",
  },
  {
    id: "backend",
    step: "02",
    category: "Backend & Systems",
    label: "Backend & APIs",
    tools: ["PHP", "Node.js", "Express.js", "REST APIs"],
    icon: Server,
    desc: "Handles business rules, authentication, PDF generation, and request sanitization.",
    example: "Powers Barangay Cloud ERP, iLab, and AMATrack.",
  },
  {
    id: "database",
    step: "03",
    category: "Databases & Cloud",
    label: "Database & Cloud",
    tools: ["MySQL", "Firebase", "MongoDB"],
    icon: Database,
    desc: "Persists normalized records, ACID slot locks, and real-time sensor telemetry.",
    example: "MySQL in iLab & LibrarySys; Firebase in WiFi Connect.",
  },
  {
    id: "iot",
    step: "04",
    category: "IoT & Hardware",
    label: "IoT & Hardware",
    tools: ["ESP32 & Arduino", "Sensors & RFID", "IoT Telemetry"],
    icon: Cpu,
    desc: "Captures physical ultrasonic and barcode inputs with resilient Wi-Fi transmission.",
    example: "Deployed in WiFi Connect IoT & LibrarySys.",
  },
  {
    id: "tooling",
    step: "05",
    category: "Architecture & Tools",
    label: "Architecture & Tools",
    tools: ["Git & GitHub", "VS Code", "Postman", "Docker"],
    icon: Wrench,
    desc: "Supports version control, API verification, local containerization, and system design.",
    example: "Standard workflow across all engineering projects.",
  },
];

function matchSkillToProjects(skillName, projectsList) {
  const token = skillName
    .toLowerCase()
    .split(" ")[0]
    .replace(/[^a-z0-9+]/g, "");
  return projectsList.filter((p) => {
    const stackText = (p.stack || []).join(" ").toLowerCase();
    const tagsText = (p.tags || []).join(" ").toLowerCase();
    const descText = `${p.desc || ""} ${p.description || ""}`.toLowerCase();
    if (skillName.includes("ESP32")) {
      return stackText.includes("esp32") || descText.includes("esp32");
    }
    if (skillName.includes("Sensors")) {
      return (
        stackText.includes("barcode") ||
        tagsText.includes("barcode") ||
        tagsText.includes("sensor")
      );
    }
    if (skillName.includes("HTML5")) {
      return stackText.includes("css") || stackText.includes("javascript");
    }
    if (skillName.includes("REST")) {
      return (
        stackText.includes("rest") ||
        stackText.includes("ajax") ||
        stackText.includes("api")
      );
    }
    if (skillName.includes("System Architecture")) {
      return Boolean(p.architecture);
    }
    if (skillName.includes("Technical Education")) {
      return p.category === "Academic Platforms";
    }
    return stackText.includes(token) || tagsText.includes(token);
  });
}

function ProficiencyBars({ level }) {
  const score = LEVEL_CONFIG[level]?.bars || 2;
  return (
    <div
      className="inline-flex items-end gap-0.5"
      aria-label={`Proficiency: ${level}`}
      title={level}
    >
      {[1, 2, 3, 4].map((bar) => (
        <span
          key={bar}
          style={{ height: `${5 + bar * 2.2}px` }}
          className={`w-1 rounded-full transition-colors ${
            bar <= score ? "bg-brand-primary" : "bg-brand-border"
          }`}
        />
      ))}
    </div>
  );
}

/**
 * Interactive 3D Spatial Specimen Stage:
 * Pointer-tilted 3D card with floating Z-axis icon core, orbital calibration rings,
 * animated proficiency telemetry bar, and live linked production systems.
 */
function Skill3DSpecimenStage({
  skill,
  skillIndex,
  totalVisible,
  relatedProjects,
  onPrev,
  onNext,
  onOpenModal,
  reduceMotion,
}) {
  const [isCoarse, setIsCoarse] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 130, damping: 22 });
  const sy = useSpring(my, { stiffness: 130, damping: 22 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-9, 9]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setIsCoarse(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  const enable3D = !reduceMotion && !isCoarse;
  const levelInfo = LEVEL_CONFIG[skill?.level] || LEVEL_CONFIG.Proficient;

  const handleMove = (e) => {
    if (!enable3D) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  if (!skill) return null;

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="h-full perspective-[1400px]"
    >
      <motion.div
        style={
          enable3D
            ? { rotateX, rotateY, transformStyle: "preserve-3d" }
            : undefined
        }
        className="relative h-full rounded-3xl glass-elevated border border-brand-border overflow-hidden p-5 sm:p-7 flex flex-col justify-between gap-6"
      >
        {/* Subtle Specular Spotlight & Architectural Grid Inside Stage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-72"
          style={{
            background:
              "radial-gradient(circle 220px at 50% 10%, rgba(var(--brand-primary-rgb), 0.095) 0%, rgba(var(--brand-primary-rgb), 0.03) 45%, transparent 78%)",
          }}
        />

        {/* Top Bar: Specimen Index + Navigation */}
        <div className="relative z-10 flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-subtle text-[10px] font-mono uppercase tracking-[0.18em] text-brand-primary">
            <Sparkles className="w-3 h-3" />
            <span>
              3D Specimen {String(skillIndex + 1).padStart(2, "0")} /{" "}
              {String(totalVisible).padStart(2, "0")}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous technology"
              className="w-8 h-8 rounded-full glass-subtle hover:border-brand-primary/60 text-brand-secondaryText hover:text-brand-text flex items-center justify-center transition"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next technology"
              className="w-8 h-8 rounded-full glass-subtle hover:border-brand-primary/60 text-brand-secondaryText hover:text-brand-text flex items-center justify-center transition"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenModal(skill)}
              aria-label={`Inspect ${skill.name} full dossier`}
              title="Open full dossier"
              className="w-8 h-8 rounded-full glass-subtle hover:border-brand-primary/60 text-brand-secondaryText hover:text-brand-text flex items-center justify-center transition"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Center 3D Orbital Emblem + Active Tech Transition */}
        <AnimatePresence mode="wait">
          <motion.div
            key={skill.name}
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 12, rotateX: -10, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            exit={
              reduceMotion
                ? undefined
                : { opacity: 0, y: -10, rotateX: 10, scale: 0.96 }
            }
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex-1 flex flex-col justify-between gap-6"
          >
            {/* 3D Floating Emblem Core */}
            <div className="relative py-4 flex items-center justify-center">
              <motion.div
                animate={reduceMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
                className="w-36 h-36 sm:w-44 sm:h-44 rounded-full border border-brand-border/60 flex items-center justify-center"
              >
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-brand-primary/70" />
              </motion.div>

              <motion.div
                animate={reduceMotion ? undefined : { rotate: -360 }}
                transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                className="absolute w-28 h-28 sm:w-32 sm:h-32 rounded-full border border-dashed border-brand-border/70"
              />

              <motion.div
                animate={reduceMotion ? undefined : { y: [-3, 3, -3] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={enable3D ? { transform: "translateZ(36px)" } : undefined}
                className="absolute w-[4.5rem] h-[4.5rem] sm:w-20 sm:h-20 p-3.5 rounded-2xl bg-white/95 dark:bg-white/95 border border-black/10 dark:border-white/25 shadow-[0_18px_38px_rgba(0,0,0,0.28)] flex items-center justify-center"
              >
                <img
                  src={skill.icon}
                  alt={skill.name}
                  className="w-11 h-11 sm:w-12 sm:h-12 object-contain"
                />
              </motion.div>
            </div>

            {/* Active Tech Details */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-brand-primary">
                    {skill.category}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-brand-text mt-0.5">
                    {skill.name}
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full glass-subtle text-[10px] font-mono font-bold uppercase tracking-wider text-brand-text">
                  {skill.level}
                </span>
              </div>

              {/* Animated Proficiency Telemetry Bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[10px] font-mono text-brand-muted uppercase tracking-wider">
                  <span>{levelInfo.tag}</span>
                  <span className="text-brand-text font-semibold tabular-nums">
                    {levelInfo.percent}%
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-brand-subtle overflow-hidden border border-brand-border/60">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${levelInfo.percent}%` }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-[var(--brand-muted)] via-[var(--brand-primary)] to-[var(--brand-primary)]"
                  />
                </div>
              </div>

              <p className="text-xs sm:text-sm text-brand-secondaryText leading-relaxed">
                {skill.desc}
              </p>

              {/* Linked Systems Preview */}
              <div className="pt-3 border-t border-brand-border/80 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-brand-muted">
                  <span>Production Systems ({relatedProjects.length})</span>
                  <button
                    type="button"
                    onClick={() => onOpenModal(skill)}
                    className="text-brand-primary hover:underline"
                  >
                    Full Dossier →
                  </button>
                </div>

                {relatedProjects.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {relatedProjects.slice(0, 3).map((proj) => (
                      <Link
                        key={proj.id}
                        to={`/projects/${proj.slug || proj.id}`}
                        onClick={() => sounds.playClick()}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full glass-subtle hover:border-brand-primary/60 text-[11px] font-mono text-brand-text transition"
                      >
                        <span className="truncate max-w-[150px]">
                          {proj.shortTitle || proj.title}
                        </span>
                        <ArrowUpRight className="w-3 h-3 text-brand-primary shrink-0" />
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="text-[11px] font-mono text-brand-muted">
                    Core tooling across institutional &amp; engineering builds.
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export default function Skills() {
  const reduceMotion = useReducedMotion();
  const [selectedCat, setSelectedCat] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All Levels");
  const [searchQuery, setSearchQuery] = useState("");
  const [isHydrating, setIsHydrating] = useState(true);
  const [inspectedSkillName, setInspectedSkillName] = useState(
    skills[0]?.name || "React"
  );
  const [modalSkill, setModalSkill] = useState(null);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [activeEcoNode, setActiveEcoNode] = useState("backend");
  const [projectsList, setProjectsList] = useState(() => getStoredProjects());

  useEffect(() => {
    const t = window.setTimeout(() => setIsHydrating(false), 180);
    const onProjectsUpdate = () => setProjectsList(getStoredProjects());
    window.addEventListener("projects-updated", onProjectsUpdate);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("projects-updated", onProjectsUpdate);
    };
  }, []);

  const categoryCounts = useMemo(() => {
    const map = { All: skills.length };
    skills.forEach((s) => {
      map[s.category] = (map[s.category] || 0) + 1;
    });
    return map;
  }, []);

  const projectCountBySkill = useMemo(() => {
    const map = {};
    skills.forEach((s) => {
      map[s.name] = matchSkillToProjects(s.name, projectsList).length;
    });
    return map;
  }, [projectsList]);

  const stackSummary = useMemo(() => {
    const expertCount = skills.filter((s) => s.level === "Expert").length;
    return [
      {
        value: `${skills.length}`,
        label: "Core Technologies",
        detail: "Verified Production Stack",
      },
      {
        value: `${skillCategories.length - 1}`,
        label: "Engineering Layers",
        detail: "Frontend to Hardware",
      },
      {
        value: `${expertCount}`,
        label: "Expert-Tier Tools",
        detail: "Daily Production Mastery",
      },
      {
        value: `${projectsList.length}`,
        label: "Integrated Systems",
        detail: "Academic, Civic & IoT",
      },
    ];
  }, [projectsList.length]);

  const filteredSkills = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return skills.filter((s) => {
      const matchCat = selectedCat === "All" || s.category === selectedCat;
      const matchLevel =
        selectedLevel === "All Levels" || s.level === selectedLevel;
      const matchSearch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.desc.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.level.toLowerCase().includes(q);
      return matchCat && matchLevel && matchSearch;
    });
  }, [selectedCat, selectedLevel, searchQuery]);

  // Keep stage synchronized to visible filtered list cleanly
  const activeStageSkill = useMemo(() => {
    if (hoveredSkill && filteredSkills.some((s) => s.name === hoveredSkill.name)) {
      return hoveredSkill;
    }
    const pinned = filteredSkills.find((s) => s.name === inspectedSkillName);
    return pinned || filteredSkills[0] || skills[0];
  }, [hoveredSkill, filteredSkills, inspectedSkillName]);

  const activeStageIndex = useMemo(() => {
    const idx = filteredSkills.findIndex(
      (s) => s.name === activeStageSkill?.name
    );
    return idx >= 0 ? idx : 0;
  }, [filteredSkills, activeStageSkill]);

  const stageRelatedProjects = useMemo(() => {
    if (!activeStageSkill) return [];
    return matchSkillToProjects(activeStageSkill.name, projectsList);
  }, [activeStageSkill, projectsList]);

  const modalRelatedProjects = useMemo(() => {
    if (!modalSkill) return [];
    return matchSkillToProjects(modalSkill.name, projectsList);
  }, [modalSkill, projectsList]);

  const selectedEcoNode =
    ECOSYSTEM_NODES.find((n) => n.id === activeEcoNode) || ECOSYSTEM_NODES[0];

  const hasActiveFilter =
    selectedCat !== "All" ||
    selectedLevel !== "All Levels" ||
    searchQuery.trim() !== "";

  const resetFilters = () => {
    sounds.playClick();
    setSelectedCat("All");
    setSelectedLevel("All Levels");
    setSearchQuery("");
  };

  const stepStageSkill = (dir) => {
    if (filteredSkills.length === 0) return;
    sounds.playClick();
    const nextIdx =
      (activeStageIndex + dir + filteredSkills.length) % filteredSkills.length;
    setHoveredSkill(null);
    setInspectedSkillName(filteredSkills[nextIdx].name);
  };

  const openSkillByName = (toolName) => {
    const found = skills.find(
      (s) => s.name.toLowerCase() === toolName.toLowerCase()
    );
    if (found) {
      sounds.playPop();
      setInspectedSkillName(found.name);
      setModalSkill(found);
    }
  };

  return (
    <section
      id="skills"
      className="relative py-20 sm:py-24 lg:py-28 bg-transparent text-brand-text overflow-x-clip border-t border-brand-border"
    >
      <SectionWatermark
        index="04"
        label="SKILLS"
        sublabel="ENGINEERING STACK"
        direction="rtl"
      />

      {/* Subtle Monochrome Studio Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle 420px at 94% 24%, rgba(var(--brand-primary-rgb), 0.06) 0%, rgba(var(--brand-primary-rgb), 0.02) 45%, transparent 75%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-16 sm:space-y-20">
        {/* ================= 1. SECTION INTRODUCTION & TELEMETRY STRIP ================= */}
        <div className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-4">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0.15, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.06 }}
                className="text-xs font-mono tracking-[0.22em] uppercase text-brand-primary"
              >
                04 / EXPERTISE &amp; TECHNOLOGIES
              </motion.div>

              <motion.h2
                initial={reduceMotion ? false : { opacity: 0.15, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.06 }}
                transition={{ delay: 0.05 }}
                className="text-[clamp(2.2rem,5vw,4.35rem)] font-black tracking-[-0.035em] leading-[0.98] text-brand-text"
              >
                Tools Behind the{" "}
                <span className="gradient-brand editorial-cursive">Ideas.</span>
              </motion.h2>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0.15, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.06 }}
                transition={{ delay: 0.12 }}
                className="text-base sm:text-lg text-brand-secondaryText leading-relaxed max-w-2xl"
              >
                Technology is my medium. Problem-solving is my approach. Explore
                my interactive 3D stack workbench, engineering layers, and
                production{" "}
                <span className="editorial-cursive text-brand-text">
                  proficiencies.
                </span>
              </motion.p>
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search technologies..."
                aria-label="Search technologies"
                className="w-full pl-9 pr-8 py-2.5 rounded-full glass-subtle text-xs font-mono text-brand-text placeholder-brand-muted focus:outline-none focus:border-brand-primary transition"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear technology search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted hover:text-brand-text"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Stack Summary Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {stackSummary.map((item, idx) => (
              <motion.div
                key={item.label}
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
                  {item.value}
                </div>
                <div>
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-brand-primary">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-brand-muted mt-0.5">
                    {item.detail}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ================= 2. 3D SPATIAL WORKBENCH & FILTERABLE MATRIX ================= */}
        <div className="space-y-6">
          {/* Dual Filter Controls */}
          <div className="space-y-3.5 pb-5 border-b border-brand-border">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1.5 max-w-full">
                {skillCategories.map((cat) => {
                  const isActive = selectedCat === cat;
                  const label = cat === "All" ? "All Technologies" : cat;
                  const count = categoryCounts[cat] || 0;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        sounds.playClick();
                        setSelectedCat(cat);
                      }}
                      className={`relative px-3.5 sm:px-4 py-2 rounded-full text-xs font-mono whitespace-nowrap transition-colors shrink-0 inline-flex items-center gap-1.5 ${
                        isActive
                          ? "text-brand-text font-semibold"
                          : "text-brand-muted hover:text-brand-text"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="skillsFilterPill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-full bg-brand-primary/15 border border-brand-primary/40 -z-0"
                        />
                      )}
                      <span className="relative z-10">{label}</span>
                      <span className="relative z-10 text-[10px] text-brand-muted tabular-nums">
                        ({count})
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3 text-xs font-mono text-brand-muted tabular-nums shrink-0">
                <span>
                  Showing{" "}
                  <span className="text-brand-primary font-bold">
                    {filteredSkills.length}
                  </span>{" "}
                  of {skills.length}
                </span>
                {hasActiveFilter && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1 text-[11px] text-brand-primary hover:underline"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>

            {/* Proficiency Level Pills */}
            <div
              role="group"
              aria-label="Filter by proficiency level"
              className="flex flex-wrap items-center gap-1.5"
            >
              <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-brand-muted mr-1">
                Proficiency:
              </span>
              {LEVEL_FILTERS.map((level) => {
                const active = selectedLevel === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      setSelectedLevel(level);
                    }}
                    aria-pressed={active}
                    className={`px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider transition ${
                      active
                        ? "btn-mono-primary font-bold"
                        : "glass-subtle text-brand-secondaryText hover:text-brand-text hover:border-brand-primary/40"
                    }`}
                  >
                    {level}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Responsive 12-Col Workbench: 3D Specimen Stage (Left) + 3D Skill Deck (Right) */}
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            {/* LEFT: Sticky 3D Interactive Specimen Stage */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <Skill3DSpecimenStage
                skill={activeStageSkill}
                skillIndex={activeStageIndex}
                totalVisible={filteredSkills.length || skills.length}
                relatedProjects={stageRelatedProjects}
                onPrev={() => stepStageSkill(-1)}
                onNext={() => stepStageSkill(1)}
                onOpenModal={(s) => {
                  sounds.playPop();
                  setModalSkill(s);
                }}
                reduceMotion={reduceMotion}
              />
            </div>

            {/* RIGHT: 3D Perspective Skill Matrix */}
            <div className="lg:col-span-7">
              <ContentLoader
                isLoading={isHydrating}
                skeleton={<SkillGridSkeleton count={6} />}
              >
                <motion.div
                  layout={!reduceMotion}
                  onMouseLeave={() => setHoveredSkill(null)}
                  className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5 perspective-[1100px]"
                >
                  <AnimatePresence mode="popLayout">
                    {filteredSkills.map((skill, idx) => {
                      const isInspected = activeStageSkill?.name === skill.name;
                      const isRelated =
                        activeStageSkill &&
                        !isInspected &&
                        activeStageSkill.category === skill.category;
                      const linkedCount = projectCountBySkill[skill.name] || 0;

                      return (
                        <motion.button
                          layout={!reduceMotion}
                          type="button"
                          key={skill.name}
                          initial={
                            reduceMotion
                              ? false
                              : { opacity: 0, rotateX: -12, y: 14, scale: 0.96 }
                          }
                          animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
                          exit={
                            reduceMotion
                              ? undefined
                              : { opacity: 0, scale: 0.94 }
                          }
                          whileHover={
                            reduceMotion
                              ? undefined
                              : { y: -4, rotateX: 5, rotateY: -4, scale: 1.015 }
                          }
                          transition={{
                            duration: 0.28,
                            delay: Math.min(idx * 0.015, 0.16),
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          onMouseEnter={() => setHoveredSkill(skill)}
                          onClick={() => {
                            sounds.playPop();
                            setInspectedSkillName(skill.name);
                            if (
                              typeof window !== "undefined" &&
                              window.innerWidth < 1024
                            ) {
                              setModalSkill(skill);
                            }
                          }}
                          className={`group text-left p-4 rounded-2xl glass-card transition-all flex flex-col justify-between gap-3.5 ${
                            isInspected
                              ? "border-brand-primary ring-1 ring-brand-primary/35 shadow-lg"
                              : isRelated
                              ? "border-brand-primary/35"
                              : "hover:border-brand-primary/50"
                          }`}
                        >
                          <div className="space-y-3 w-full">
                            <div className="flex items-center justify-between gap-2">
                              <div className="w-10 h-10 rounded-xl bg-white/95 dark:bg-white/90 border border-black/10 dark:border-white/20 p-2 flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                                <img
                                  src={skill.icon}
                                  alt={skill.name}
                                  className="w-full h-full object-contain"
                                  loading="lazy"
                                />
                              </div>

                              <div className="flex items-center gap-2">
                                <ProficiencyBars level={skill.level} />
                                <ArrowUpRight className="w-3.5 h-3.5 text-brand-muted group-hover:text-brand-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                              </div>
                            </div>

                            <div>
                              <h3 className="font-bold text-sm sm:text-base text-brand-text group-hover:text-brand-primary transition-colors truncate">
                                {skill.name}
                              </h3>
                              <div className="text-[10px] font-mono uppercase tracking-wider text-brand-muted mt-0.5 flex items-center justify-between gap-1.5">
                                <span className="truncate">{skill.category}</span>
                                {isInspected ? (
                                  <span className="text-[9px] text-brand-primary font-bold shrink-0">
                                    ACTIVE
                                  </span>
                                ) : (
                                  isRelated && (
                                    <span className="text-[9px] text-brand-muted font-semibold shrink-0">
                                      RELATED
                                    </span>
                                  )
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="pt-2.5 border-t border-brand-border/70 w-full flex items-center justify-between gap-2 text-[10px] font-mono">
                            <span className="px-2 py-0.5 rounded-md glass-subtle text-brand-text font-semibold">
                              {skill.level}
                            </span>
                            <span className="text-brand-muted tabular-nums">
                              {linkedCount > 0
                                ? `${linkedCount} ${
                                    linkedCount === 1 ? "System" : "Systems"
                                  }`
                                : "Core"}
                            </span>
                          </div>
                        </motion.button>
                      );
                    })}
                  </AnimatePresence>
                </motion.div>

                {filteredSkills.length === 0 && (
                  <div className="text-center py-12 rounded-2xl border border-brand-border bg-brand-subtle space-y-3">
                    <p className="text-sm font-mono text-brand-muted">
                      No technologies match your active filters.
                    </p>
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="btn-mono-outline inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset Filters</span>
                    </button>
                  </div>
                )}
              </ContentLoader>
            </div>
          </div>
        </div>

        {/* ================= 3. INTERACTIVE 5-LAYER ARCHITECTURE PIPELINE ================= */}
        <div className="p-5 sm:p-8 rounded-3xl glass-card space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-mono tracking-[0.2em] uppercase text-brand-primary mb-1.5 flex items-center gap-2">
                <Layers className="w-3.5 h-3.5" />
                <span>TECHNOLOGY ECOSYSTEM</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-brand-text">
                How Layers Connect in{" "}
                <span className="editorial-cursive">Practice</span>
              </h3>
            </div>
            <span className="text-[11px] font-mono text-brand-muted">
              Select any architectural layer to inspect tools &amp; live systems
            </span>
          </div>

          {/* Pipeline Rail + Animated Signal Pulse */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-1/2 left-6 right-6 h-px bg-brand-border -translate-y-1/2 overflow-hidden"
            >
              {!reduceMotion && (
                <motion.div
                  animate={{ x: ["-25%", "115%"] }}
                  transition={{
                    duration: 3.6,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="w-1/4 h-full bg-gradient-to-r from-transparent via-[var(--brand-primary)] to-transparent"
                />
              )}
            </div>

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {ECOSYSTEM_NODES.map((node) => {
                const Icon = node.icon;
                const isSelected = activeEcoNode === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      setActiveEcoNode(node.id);
                    }}
                    aria-pressed={isSelected}
                    className={`p-3.5 rounded-2xl border text-left transition-all flex items-center gap-3 ${
                      isSelected
                        ? "btn-mono-primary border-transparent shadow-lg"
                        : "glass-subtle text-brand-secondaryText hover:text-brand-text hover:border-brand-primary/50"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected
                          ? "bg-white/15 text-brand-onPrimary"
                          : "bg-brand-card border border-brand-border text-brand-primary"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div
                        className={`text-[10px] font-mono uppercase tracking-widest ${
                          isSelected
                            ? "text-brand-onPrimary/75"
                            : "text-brand-muted"
                        }`}
                      >
                        Layer {node.step}
                      </div>
                      <div
                        className={`text-xs font-bold truncate ${
                          isSelected
                            ? "text-brand-onPrimary"
                            : "text-brand-text"
                        }`}
                      >
                        {node.label}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Layer Inspector */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedEcoNode.id}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="p-5 sm:p-6 rounded-2xl bg-brand-bg/75 border border-brand-border grid lg:grid-cols-12 gap-5 items-center"
            >
              <div className="lg:col-span-7 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-mono uppercase tracking-wider font-bold text-brand-primary">
                    {selectedEcoNode.step} // {selectedEcoNode.label}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      setSelectedCat(selectedEcoNode.category);
                      setSelectedLevel("All Levels");
                    }}
                    className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-brand-primary hover:underline"
                  >
                    <span>Filter Matrix to Layer</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>

                <p className="text-xs sm:text-sm text-brand-secondaryText leading-relaxed">
                  {selectedEcoNode.desc}
                </p>

                <div className="text-[11px] font-mono text-brand-muted">
                  {selectedEcoNode.example}
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-wrap gap-2 lg:justify-end">
                {selectedEcoNode.tools.map((tool) => (
                  <button
                    key={tool}
                    type="button"
                    onClick={() => openSkillByName(tool)}
                    className="px-3 py-1.5 rounded-full glass-subtle hover:border-brand-primary/60 text-xs font-mono text-brand-text transition inline-flex items-center gap-1.5"
                  >
                    <span>{tool}</span>
                    <ArrowUpRight className="w-3 h-3 text-brand-primary" />
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ================= 4. TECHNICAL EXPERTISE SPOTLIGHT ================= */}
        <div className="space-y-8 pt-6 border-t border-brand-border">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-mono tracking-[0.2em] uppercase text-brand-primary mb-2">
                CAPABILITY SPOTLIGHT
              </div>
              <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-brand-text">
                Core Engineering{" "}
                <span className="editorial-cursive">Disciplines</span>
              </h3>
            </div>
            <span className="text-xs font-mono uppercase tracking-wider text-brand-muted">
              Architecture • Delivery • Pedagogy
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {EXPERTISE_SPOTLIGHT.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.num}
                  initial={reduceMotion ? false : { opacity: 0.15, y: 18, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.06 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <TiltCard maxTilt={5} className="h-full">
                    <SpotlightCard className="h-full p-6 rounded-2xl glass-card space-y-4">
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
                    </SpotlightCard>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ================= 5. INTERACTIVE TECHNOLOGY DETAIL MODAL ================= */}
      <Modal
        open={Boolean(modalSkill)}
        onClose={() => setModalSkill(null)}
        size="md"
      >
        {modalSkill && (
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-brand-border pr-8">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-white/95 dark:bg-white/90 border border-black/10 dark:border-white/20 p-2.5 flex items-center justify-center shrink-0 shadow-sm">
                  <img
                    src={modalSkill.icon}
                    alt={modalSkill.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-brand-primary">
                    {modalSkill.category}
                  </div>
                  <h3 className="text-xl font-bold text-brand-text truncate">
                    {modalSkill.name}
                  </h3>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full glass-subtle shrink-0">
                <ProficiencyBars level={modalSkill.level} />
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-text">
                  {modalSkill.level}
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <div className="text-[11px] font-mono uppercase tracking-wider text-brand-muted">
                  Used For
                </div>
                <button
                  type="button"
                  onClick={() => {
                    sounds.playClick();
                    setSelectedCat(modalSkill.category);
                    setModalSkill(null);
                  }}
                  className="text-[11px] font-mono text-brand-primary hover:underline"
                >
                  Filter to {modalSkill.category}
                </button>
              </div>
              <p className="text-sm text-brand-text leading-relaxed">
                {modalSkill.desc}
              </p>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-brand-border">
              <div className="text-[11px] font-mono uppercase tracking-wider text-brand-muted">
                Related Portfolio Systems ({modalRelatedProjects.length})
              </div>

              {modalRelatedProjects.length > 0 ? (
                <div className="space-y-2">
                  {modalRelatedProjects.map((proj) => (
                    <Link
                      key={proj.id}
                      to={`/projects/${proj.slug || proj.id}`}
                      onClick={() => setModalSkill(null)}
                      className="flex items-center justify-between gap-3 p-3 rounded-xl glass-panel border border-brand-border hover:border-brand-primary/50 transition group"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-brand-text truncate group-hover:text-brand-primary transition">
                          {proj.title}
                        </div>
                        <div className="text-[10px] font-mono text-brand-muted">
                          {proj.category} • {proj.year}
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-brand-muted group-hover:text-brand-primary shrink-0" />
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-xs font-mono text-brand-muted">
                  Applied across general engineering workflows and academic
                  instruction.
                </p>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
