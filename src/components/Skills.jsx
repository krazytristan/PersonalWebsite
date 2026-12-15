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
} from "lucide-react";
import { skills, skillCategories } from "../data/skills";
import { getStoredProjects } from "../data/projects";
import { ContentLoader, SkillGridSkeleton } from "./motion/ShimmerSkeletons";
import Modal from "./ui/Modal";
import { sounds } from "../utils/audio";

const EXPERTISE_SPOTLIGHT = [
  {
    num: "01",
    title: "Full-Stack Development",
    desc: "Building end-to-end web applications from reactive React interfaces to server-side PHP and Node.js APIs.",
  },
  {
    num: "02",
    title: "Systems Architecture",
    desc: "Designing multi-tier boundaries, atomic reservation locks, and resilient hardware-to-cloud workflows.",
  },
  {
    num: "03",
    title: "Database Management",
    desc: "Structuring normalized MySQL relational schemas, ACID transactions, and Firebase real-time sync.",
  },
  {
    num: "04",
    title: "Software Engineering",
    desc: "Applying maintainable MVC patterns, REST contract design, and defensive validation across production code.",
  },
  {
    num: "05",
    title: "UI/UX Design",
    desc: "Crafting responsive, accessible Tailwind CSS interfaces with purposeful Framer Motion feedback.",
  },
  {
    num: "06",
    title: "Academic Technology",
    desc: "Engineering campus scheduling, optical attendance, and lab reservation platforms while teaching IT.",
  },
];

const ECOSYSTEM_NODES = [
  {
    id: "frontend",
    label: "Frontend Layer",
    tools: "React • TypeScript • Tailwind CSS • Framer Motion",
    icon: Globe,
    desc: "Renders responsive interfaces, state management, and accessible user interactions.",
    example: "Used in portfolio UI and interactive dashboards.",
  },
  {
    id: "backend",
    label: "Backend & APIs",
    tools: "PHP MVC • Node.js • Express • REST APIs",
    icon: Server,
    desc: "Handles business rules, authentication, PDF generation, and request sanitization.",
    example: "Powers Barangay Cloud ERP, iLab, and AMATrack.",
  },
  {
    id: "database",
    label: "Database & Cloud",
    tools: "MySQL • Firebase • MongoDB",
    icon: Database,
    desc: "Persists normalized records, ACID slot locks, and real-time sensor telemetry.",
    example: "MySQL in iLab & LibrarySys; Firebase in WiFi Connect.",
  },
  {
    id: "iot",
    label: "IoT & Hardware",
    tools: "ESP32 & Arduino • Sensors & RFID",
    icon: Cpu,
    desc: "Captures physical ultrasonic and barcode inputs with resilient Wi-Fi transmission.",
    example: "Deployed in WiFi Connect IoT & LibrarySys.",
  },
  {
    id: "tooling",
    label: "Architecture & Tools",
    tools: "Git & GitHub • VS Code • Postman • Docker",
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
      return stackText.includes("barcode") || tagsText.includes("barcode") || tagsText.includes("sensor");
    }
    if (skillName.includes("HTML5")) {
      return stackText.includes("css") || stackText.includes("javascript");
    }
    if (skillName.includes("REST")) {
      return stackText.includes("rest") || stackText.includes("ajax") || stackText.includes("api");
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

export default function Skills() {
  const reduceMotion = useReducedMotion();
  const [selectedCat, setSelectedCat] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isHydrating, setIsHydrating] = useState(true);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [activeEcoNode, setActiveEcoNode] = useState("backend");
  const [projectsList, setProjectsList] = useState(() => getStoredProjects());

  useEffect(() => {
    const t = window.setTimeout(() => setIsHydrating(false), 220);
    const onProjectsUpdate = () => setProjectsList(getStoredProjects());
    window.addEventListener("projects-updated", onProjectsUpdate);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("projects-updated", onProjectsUpdate);
    };
  }, []);

  const filteredSkills = useMemo(() => {
    return skills.filter((s) => {
      const matchCat = selectedCat === "All" || s.category === selectedCat;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.desc.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [selectedCat, searchQuery]);

  const relatedProjects = useMemo(() => {
    if (!selectedSkill) return [];
    return matchSkillToProjects(selectedSkill.name, projectsList);
  }, [selectedSkill, projectsList]);

  const selectedEcoNode =
    ECOSYSTEM_NODES.find((n) => n.id === activeEcoNode) || ECOSYSTEM_NODES[0];

  return (
    <section
      id="skills"
      className="relative py-24 sm:py-32 lg:py-36 bg-brand-bg text-brand-text overflow-hidden border-t border-brand-border"
    >
      {/* Subtle Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 right-[-10%] w-[520px] h-[520px] rounded-full blur-[160px]"
        style={{ background: "rgba(59, 130, 246, 0.08)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-20 sm:space-y-24">
        {/* ================= 1. SECTION INTRODUCTION ================= */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl space-y-4">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              className="text-xs font-mono tracking-[0.22em] uppercase text-violet-400"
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
              <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                Ideas.
              </span>
            </motion.h2>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.12 }}
              className="text-base sm:text-lg text-brand-muted leading-relaxed max-w-2xl"
            >
              Technology is my medium. Problem-solving is my approach. Explore the tools, technologies, and disciplines I use to transform ideas into working digital solutions.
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
              className="w-full pl-9 pr-8 py-2.5 rounded-full bg-brand-subtle border border-brand-border text-xs font-mono text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-violet-400 transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear technology search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* ================= 4. INTERACTIVE CATEGORY FILTERS ================= */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-brand-border">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              {skillCategories.map((cat) => {
                const isActive = selectedCat === cat;
                const label = cat === "All" ? "All Technologies" : cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      setSelectedCat(cat);
                    }}
                    className={`relative px-4 py-2 rounded-full text-xs font-mono whitespace-nowrap transition-colors shrink-0 ${
                      isActive
                        ? "text-white font-semibold"
                        : "text-brand-muted hover:text-zinc-100"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="skillsFilterPill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-violet-600/25 border border-violet-400/50 -z-0"
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>

            <div className="text-xs font-mono text-brand-muted tabular-nums shrink-0">
              Showing <span className="text-violet-400 font-bold">{filteredSkills.length}</span> technologies
            </div>
          </div>

          {/* ================= 3. INTERACTIVE TECHNOLOGY GRID ================= */}
          <ContentLoader
            isLoading={isHydrating}
            skeleton={<SkillGridSkeleton count={8} />}
          >
            <motion.div
              layout
              onMouseLeave={() => setHoveredSkill(null)}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 perspective-[1000px]"
            >
              <AnimatePresence>
                {filteredSkills.map((skill, idx) => {
                  const isHovered = hoveredSkill?.name === skill.name;
                  const isRelated =
                    hoveredSkill &&
                    !isHovered &&
                    hoveredSkill.category === skill.category;

                  return (
                    <motion.button
                      layout
                      type="button"
                      key={skill.name}
                      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, scale: 0.95 }}
                      whileHover={
                        reduceMotion ? undefined : { y: -5, rotateX: 4, rotateY: -3 }
                      }
                      transition={{ duration: 0.25, delay: Math.min(idx * 0.02, 0.2) }}
                      onMouseEnter={() => setHoveredSkill(skill)}
                      onClick={() => {
                        sounds.playPop();
                        setSelectedSkill(skill);
                      }}
                      className={`group text-left p-5 rounded-2xl border transition-all flex flex-col justify-between gap-4 ${
                        isHovered
                          ? "bg-brand-subtle border-violet-400/70 shadow-lg shadow-violet-500/15"
                          : isRelated
                          ? "bg-brand-card border-violet-400/35 ring-1 ring-violet-400/20"
                          : "bg-brand-card border-brand-border hover:border-violet-400/50 hover:bg-brand-subtle"
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-3">
                          <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-brand-border p-2 flex items-center justify-center group-hover:scale-110 group-hover:border-violet-400/40 transition-transform">
                            <img
                              src={skill.icon}
                              alt={skill.name}
                              className="w-full h-full object-contain"
                              loading="lazy"
                            />
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-violet-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                        </div>

                        <div>
                          <h3 className="font-bold text-base text-brand-text group-hover:text-violet-400 transition-colors">
                            {skill.name}
                          </h3>
                          <div className="text-[10px] font-mono uppercase tracking-wider text-brand-muted mt-0.5 flex items-center justify-between">
                            <span>{skill.category}</span>
                            {isRelated && (
                              <span className="text-[9px] text-violet-400 font-semibold">
                                RELATED
                              </span>
                            )}
                          </div>
                        </div>

                        <p className="text-xs text-brand-muted leading-relaxed line-clamp-2">
                          {skill.desc}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </motion.div>

            {filteredSkills.length === 0 && (
              <div className="text-center py-12 rounded-2xl border border-brand-border bg-brand-subtle text-sm font-mono text-brand-muted">
                No technologies match &ldquo;{searchQuery}&rdquo;.
              </div>
            )}
          </ContentLoader>
        </div>

        {/* ================= 5. TECHNICAL EXPERTISE SPOTLIGHT ================= */}
        <div className="space-y-8 pt-6 border-t border-brand-border">
          <div>
            <div className="text-xs font-mono tracking-[0.2em] uppercase text-violet-400 mb-2">
              CAPABILITY SPOTLIGHT
            </div>
            <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-brand-text">
              Core Engineering Disciplines
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
            {EXPERTISE_SPOTLIGHT.map((item) => (
              <div
                key={item.num}
                className="pt-4 border-t border-brand-border space-y-2"
              >
                <div className="text-[11px] font-mono text-violet-400">{item.num}</div>
                <h4 className="text-lg font-bold text-brand-text">{item.title}</h4>
                <p className="text-sm text-brand-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ================= 7. TECH STACK RELATIONSHIPS DIAGRAM ================= */}
        <div className="p-6 sm:p-8 rounded-3xl bg-brand-card border border-brand-border space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-mono tracking-[0.2em] uppercase text-violet-400 mb-1.5 flex items-center gap-2">
                <Layers className="w-3.5 h-3.5" />
                <span>TECHNOLOGY ECOSYSTEM</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-brand-text">
                How Layers Connect in Practice
              </h3>
            </div>
            <span className="text-[11px] font-mono text-brand-muted">
              Click any layer to inspect its role
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-center">
            {/* Clickable Connected Nodes */}
            <div className="lg:col-span-7 flex flex-wrap items-center gap-3">
              {ECOSYSTEM_NODES.map((node, i) => {
                const Icon = node.icon;
                const isSelected = activeEcoNode === node.id;
                return (
                  <div key={node.id} className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        sounds.playClick();
                        setActiveEcoNode(node.id);
                      }}
                      className={`px-4 py-3 rounded-xl border text-left transition flex items-center gap-3 ${
                        isSelected
                          ? "bg-violet-600/20 border-violet-400 text-white shadow-[0_0_20px_rgba(139,92,246,0.25)]"
                          : "bg-brand-subtle border-brand-border text-zinc-300 hover:border-white/25"
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isSelected ? "text-violet-400" : "text-brand-muted"
                        }`}
                      />
                      <div>
                        <div className="text-xs font-bold">{node.label}</div>
                        <div className="text-[10px] font-mono text-brand-muted">
                          {node.tools.split("•")[0].trim()}
                        </div>
                      </div>
                    </button>
                    {i < ECOSYSTEM_NODES.length - 1 && (
                      <span className="hidden sm:inline text-zinc-700 font-mono text-xs">
                        →
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Selected Layer Details */}
            <div className="lg:col-span-5 p-5 rounded-2xl bg-brand-bg border border-brand-border space-y-2.5">
              <div className="text-xs font-mono uppercase text-violet-400">
                {selectedEcoNode.label}
              </div>
              <div className="text-xs font-mono text-zinc-300">
                {selectedEcoNode.tools}
              </div>
              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                {selectedEcoNode.desc}
              </p>
              <div className="pt-2 border-t border-brand-border text-[11px] font-mono text-brand-muted">
                {selectedEcoNode.example}
              </div>
            </div>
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
            <div className="flex items-center gap-4 pb-4 border-b border-brand-border pr-8">
              <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-brand-border p-2.5 flex items-center justify-center shrink-0">
                <img
                  src={selectedSkill.icon}
                  alt={selectedSkill.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-violet-400">
                  {selectedSkill.category}
                </div>
                <h3 className="text-xl font-bold text-brand-text">
                  {selectedSkill.name}
                </h3>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-brand-muted">
                Used For
              </div>
              <p className="text-sm text-brand-text leading-relaxed">
                {selectedSkill.desc}
              </p>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-brand-border">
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
                      className="flex items-center justify-between gap-3 p-3 rounded-xl glass-panel border border-brand-border hover:border-violet-400/50 transition group"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-brand-text truncate group-hover:text-violet-400 transition">
                          {proj.title}
                        </div>
                        <div className="text-[10px] font-mono text-brand-muted">
                          {proj.category} • {proj.year}
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-brand-muted group-hover:text-violet-400 shrink-0" />
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-xs font-mono text-brand-muted">
                  Applied across general engineering workflows and academic instruction.
                </p>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
