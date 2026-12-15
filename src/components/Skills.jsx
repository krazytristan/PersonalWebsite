import { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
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
} from "lucide-react";
import { skills, skillCategories } from "../data/skills";
import { getStoredProjects } from "../data/projects";
import { ContentLoader, SkillGridSkeleton } from "./motion/ShimmerSkeletons";
import { SpotlightCard } from "./MotionPrimitives";
import Modal from "./ui/Modal";
import { sounds } from "../utils/audio";

const LEVEL_WEIGHT = {
  Expert: 4,
  Advanced: 3,
  Proficient: 2,
  "Working Knowledge": 1,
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
    category: "Frontend",
    label: "Frontend Layer",
    tools: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    icon: Globe,
    desc: "Renders responsive interfaces, state management, and accessible user interactions.",
    example: "Used in portfolio UI and interactive dashboards.",
  },
  {
    id: "backend",
    category: "Backend & Systems",
    label: "Backend & APIs",
    tools: ["PHP", "Node.js", "Express.js", "REST APIs"],
    icon: Server,
    desc: "Handles business rules, authentication, PDF generation, and request sanitization.",
    example: "Powers Barangay Cloud ERP, iLab, and AMATrack.",
  },
  {
    id: "database",
    category: "Databases & Cloud",
    label: "Database & Cloud",
    tools: ["MySQL", "Firebase", "MongoDB"],
    icon: Database,
    desc: "Persists normalized records, ACID slot locks, and real-time sensor telemetry.",
    example: "MySQL in iLab & LibrarySys; Firebase in WiFi Connect.",
  },
  {
    id: "iot",
    category: "IoT & Hardware",
    label: "IoT & Hardware",
    tools: ["ESP32 & Arduino", "Sensors & RFID", "IoT Telemetry"],
    icon: Cpu,
    desc: "Captures physical ultrasonic and barcode inputs with resilient Wi-Fi transmission.",
    example: "Deployed in WiFi Connect IoT & LibrarySys.",
  },
  {
    id: "tooling",
    category: "Architecture & Tools",
    label: "Architecture & Tools",
    tools: ["Git & GitHub", "VS Code", "Postman", "Docker"],
    icon: Wrench,
    desc: "Supports version control, API verification, local containerization, and system design.",
    example: "Standard workflow across all engineering projects.",
  },
];

function matchSkillToProjects(skillName, projectsList) {
  const token = skillName.toLowerCase().split(" ")[0].replace(/[^a-z0-9+]/g, "");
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
  const score = LEVEL_WEIGHT[level] || 2;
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
            bar <= score
              ? "bg-brand-primary"
              : "bg-brand-border"
          }`}
        />
      ))}
    </div>
  );
}

export default function Skills() {
  const reduceMotion = useReducedMotion();
  const [selectedCat, setSelectedCat] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All Levels");
  const [searchQuery, setSearchQuery] = useState("");
  const [isHydrating, setIsHydrating] = useState(true);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [activeEcoNode, setActiveEcoNode] = useState("backend");
  const [projectsList, setProjectsList] = useState(() => getStoredProjects());

  useEffect(() => {
    const t = window.setTimeout(() => setIsHydrating(false), 200);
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

  const relatedProjects = useMemo(() => {
    if (!selectedSkill) return [];
    return matchSkillToProjects(selectedSkill.name, projectsList);
  }, [selectedSkill, projectsList]);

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

  const openSkillByName = (toolName) => {
    const found = skills.find(
      (s) => s.name.toLowerCase() === toolName.toLowerCase()
    );
    if (found) {
      sounds.playPop();
      setSelectedSkill(found);
    }
  };

  return (
    <section
      id="skills"
      className="relative py-24 sm:py-32 lg:py-36 bg-transparent text-brand-text overflow-hidden border-t border-brand-border"
    >
      {/* Subtle Monochrome Studio Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 right-[-10%] w-[520px] h-[520px] rounded-full blur-[160px]"
        style={{ background: "rgba(var(--brand-primary-rgb), 0.1)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-20 sm:space-y-24">
        {/* ================= 1. SECTION INTRODUCTION & TELEMETRY STRIP ================= */}
        <div className="space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl space-y-4">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                className="text-xs font-mono tracking-[0.22em] uppercase text-brand-primary"
              >
                04 / EXPERTISE &amp; TECHNOLOGIES
              </motion.div>

              <motion.h2
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: 0.06 }}
                className="text-[clamp(2.35rem,5.5vw,4.5rem)] font-black tracking-[-0.035em] leading-[0.96] text-brand-text"
              >
                Tools Behind the{" "}
                <span className="gradient-brand">Ideas.</span>
              </motion.h2>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: 0.12 }}
                className="text-base sm:text-lg text-brand-secondaryText leading-relaxed max-w-2xl"
              >
                Technology is my medium. Problem-solving is my approach. Explore
                the tools, architectural layers, and proficiency metrics behind
                my deployed software and IoT systems.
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
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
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

        {/* ================= 2. DUAL CATEGORY + PROFICIENCY FILTERS & MATRIX ================= */}
        <div className="space-y-6">
          <div className="space-y-4 pb-5 border-b border-brand-border">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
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
                      className={`relative px-4 py-2 rounded-full text-xs font-mono whitespace-nowrap transition-colors shrink-0 inline-flex items-center gap-1.5 ${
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

          {/* ================= 3. INTERACTIVE TECHNOLOGY GRID ================= */}
          <ContentLoader
            isLoading={isHydrating}
            skeleton={<SkillGridSkeleton count={8} />}
          >
            <motion.div
              layout={!reduceMotion}
              onMouseLeave={() => setHoveredSkill(null)}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 perspective-[1000px]"
            >
              <AnimatePresence mode="popLayout">
                {filteredSkills.map((skill, idx) => {
                  const isHovered = hoveredSkill?.name === skill.name;
                  const isRelated =
                    hoveredSkill &&
                    !isHovered &&
                    hoveredSkill.category === skill.category;
                  const linkedCount = projectCountBySkill[skill.name] || 0;

                  return (
                    <motion.button
                      layout={!reduceMotion}
                      type="button"
                      key={skill.name}
                      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        reduceMotion ? undefined : { opacity: 0, scale: 0.95 }
                      }
                      whileHover={
                        reduceMotion
                          ? undefined
                          : { y: -4, rotateX: 3, rotateY: -2 }
                      }
                      transition={{
                        duration: 0.24,
                        delay: Math.min(idx * 0.015, 0.16),
                      }}
                      onMouseEnter={() => setHoveredSkill(skill)}
                      onClick={() => {
                        sounds.playPop();
                        setSelectedSkill(skill);
                      }}
                      className={`group text-left p-5 rounded-2xl glass-card transition-all flex flex-col justify-between gap-4 ${
                        isHovered
                          ? "border-brand-primary/70 shadow-lg"
                          : isRelated
                          ? "border-brand-primary/40 ring-1 ring-brand-primary/20"
                          : "hover:border-brand-primary/50"
                      }`}
                    >
                      <div className="space-y-3 w-full">
                        <div className="flex items-center justify-between gap-3">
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
                            <ArrowUpRight className="w-4 h-4 text-brand-muted group-hover:text-brand-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                          </div>
                        </div>

                        <div>
                          <h3 className="font-bold text-base text-brand-text group-hover:text-brand-primary transition-colors">
                            {skill.name}
                          </h3>
                          <div className="text-[10px] font-mono uppercase tracking-wider text-brand-muted mt-0.5 flex items-center justify-between gap-2">
                            <span className="truncate">{skill.category}</span>
                            {isRelated && (
                              <span className="text-[9px] text-brand-primary font-semibold shrink-0">
                                RELATED
                              </span>
                            )}
                          </div>
                        </div>

                        <p className="text-xs text-brand-secondaryText leading-relaxed line-clamp-2">
                          {skill.desc}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-brand-border/70 w-full flex items-center justify-between gap-2 text-[10px] font-mono">
                        <span className="px-2 py-0.5 rounded-md glass-subtle text-brand-text font-semibold">
                          {skill.level}
                        </span>
                        <span className="text-brand-muted">
                          {linkedCount > 0
                            ? `${linkedCount} ${
                                linkedCount === 1 ? "System" : "Systems"
                              }`
                            : "Core Practice"}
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

        {/* ================= 4. TECHNICAL EXPERTISE SPOTLIGHT ================= */}
        <div className="space-y-8 pt-6 border-t border-brand-border">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-mono tracking-[0.2em] uppercase text-brand-primary mb-2">
                CAPABILITY SPOTLIGHT
              </div>
              <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-brand-text">
                Core Engineering Disciplines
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
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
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
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ================= 5. INTERACTIVE ARCHITECTURE ECOSYSTEM PIPELINE ================= */}
        <div className="p-6 sm:p-8 rounded-3xl glass-card space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-mono tracking-[0.2em] uppercase text-brand-primary mb-1.5 flex items-center gap-2">
                <Layers className="w-3.5 h-3.5" />
                <span>TECHNOLOGY ECOSYSTEM</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-brand-text">
                How Layers Connect in Practice
              </h3>
            </div>
            <span className="text-[11px] font-mono text-brand-muted">
              Click any layer to inspect tools &amp; systems
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-start">
            {/* Clickable Connected Pipeline Nodes */}
            <div className="lg:col-span-7 flex flex-wrap items-center gap-3">
              {ECOSYSTEM_NODES.map((node, i) => {
                const Icon = node.icon;
                const isSelected = activeEcoNode === node.id;
                return (
                  <div key={node.id} className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        sounds.playClick();
                        setActiveEcoNode(node.id);
                      }}
                      aria-pressed={isSelected}
                      className={`px-4 py-3 rounded-xl border text-left transition flex items-center gap-3 ${
                        isSelected
                          ? "btn-mono-primary border-transparent shadow-lg"
                          : "glass-subtle text-brand-secondaryText hover:text-brand-text hover:border-brand-primary/50"
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isSelected ? "text-brand-onPrimary" : "text-brand-muted"
                        }`}
                      />
                      <div>
                        <div
                          className={`text-xs font-bold ${
                            isSelected ? "text-brand-onPrimary" : "text-brand-text"
                          }`}
                        >
                          {node.label}
                        </div>
                        <div
                          className={`text-[10px] font-mono ${
                            isSelected
                              ? "text-brand-onPrimary/80"
                              : "text-brand-muted"
                          }`}
                        >
                          {node.tools[0]}
                        </div>
                      </div>
                    </button>
                    {i < ECOSYSTEM_NODES.length - 1 && (
                      <span className="hidden sm:inline text-brand-muted font-mono text-xs">
                        →
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Selected Layer Details */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedEcoNode.id}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="lg:col-span-5 p-5 rounded-2xl bg-brand-bg/75 border border-brand-border space-y-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="text-xs font-mono uppercase tracking-wider font-bold text-brand-primary">
                    {selectedEcoNode.label}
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
                    <span>Filter Grid</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {selectedEcoNode.tools.map((tool) => (
                    <button
                      key={tool}
                      type="button"
                      onClick={() => openSkillByName(tool)}
                      className="px-2.5 py-1 rounded-full glass-subtle hover:border-brand-primary/60 text-[11px] font-mono text-brand-text transition"
                    >
                      {tool}
                    </button>
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-brand-secondaryText leading-relaxed">
                  {selectedEcoNode.desc}
                </p>

                <div className="pt-2.5 border-t border-brand-border text-[11px] font-mono text-brand-muted">
                  {selectedEcoNode.example}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ================= 6. INTERACTIVE TECHNOLOGY DETAIL MODAL ================= */}
      <Modal
        open={Boolean(selectedSkill)}
        onClose={() => setSelectedSkill(null)}
        size="md"
      >
        {selectedSkill && (
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-brand-border pr-8">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-white/95 dark:bg-white/90 border border-black/10 dark:border-white/20 p-2.5 flex items-center justify-center shrink-0 shadow-sm">
                  <img
                    src={selectedSkill.icon}
                    alt={selectedSkill.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-brand-primary">
                    {selectedSkill.category}
                  </div>
                  <h3 className="text-xl font-bold text-brand-text truncate">
                    {selectedSkill.name}
                  </h3>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full glass-subtle shrink-0">
                <ProficiencyBars level={selectedSkill.level} />
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-text">
                  {selectedSkill.level}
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
                    setSelectedCat(selectedSkill.category);
                    setSelectedSkill(null);
                  }}
                  className="text-[11px] font-mono text-brand-primary hover:underline"
                >
                  Filter to {selectedSkill.category}
                </button>
              </div>
              <p className="text-sm text-brand-text leading-relaxed">
                {selectedSkill.desc}
              </p>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-brand-border">
              <div className="text-[11px] font-mono uppercase tracking-wider text-brand-muted">
                Related Portfolio Systems ({relatedProjects.length})
              </div>

              {relatedProjects.length > 0 ? (
                <div className="space-y-2">
                  {relatedProjects.map((proj) => (
                    <Link
                      key={proj.id}
                      to={`/projects/${proj.slug || proj.id}`}
                      onClick={() => setSelectedSkill(null)}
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
