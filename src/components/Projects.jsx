import { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Code2,
  Search,
  X,
} from "lucide-react";
import { getStoredProjects } from "../data/projects";
import { ImageReveal, TiltCard, SpotlightCard } from "./MotionPrimitives";
import { ContentLoader, BentoProjectSkeletonGrid } from "./motion/ShimmerSkeletons";
import { sounds } from "../utils/audio";

export default function Projects({ onOpen }) {
  const reduceMotion = useReducedMotion();
  const [projectList, setProjectList] = useState(() => getStoredProjects());
  const [selectedCategory, setSelectedCategory] = useState("All Projects");
  const [searchQuery, setSearchQuery] = useState("");
  const [isHydrating, setIsHydrating] = useState(true);

  useEffect(() => {
    const t = window.setTimeout(() => setIsHydrating(false), 220);
    const handleUpdate = () => setProjectList(getStoredProjects());
    window.addEventListener("projects-updated", handleUpdate);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("projects-updated", handleUpdate);
    };
  }, []);

  // Dynamically derive only categories relevant to actual projects
  const categories = useMemo(() => {
    const uniqueCats = Array.from(
      new Set(projectList.map((p) => p.category).filter(Boolean))
    );
    return ["All Projects", ...uniqueCats];
  }, [projectList]);

  const filteredProjects = useMemo(() => {
    return projectList.filter((p) => {
      const matchCat =
        selectedCategory === "All Projects" || p.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        p.title?.toLowerCase().includes(q) ||
        p.desc?.toLowerCase().includes(q) ||
        p.stack?.some((s) => s.toLowerCase().includes(q)) ||
        p.tags?.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery, projectList]);

  const leadProject = filteredProjects[0];
  const alternatingProjects = filteredProjects.slice(1, 3);
  const secondaryProjects = filteredProjects.slice(3);

  const renderTechTags = (stack = []) => (
    <div className="flex flex-wrap gap-1.5">
      {stack.map((tech) => {
        const isSelected =
          searchQuery.trim().toLowerCase() === tech.toLowerCase();
        return (
          <button
            key={tech}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              sounds.playClick();
              setSearchQuery(isSelected ? "" : tech);
            }}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border transition ${
              isSelected
                ? "bg-violet-600 text-white border-violet-500"
                : "bg-brand-subtle border-brand-border text-zinc-300 hover:border-violet-400/50 hover:text-white"
            }`}
          >
            {tech}
          </button>
        );
      })}
    </div>
  );

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 lg:py-36 bg-brand-bg text-brand-text overflow-hidden border-t border-brand-border"
    >
      {/* Subtle Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 left-[-10%] w-[520px] h-[520px] rounded-full blur-[160px]"
        style={{ background: "rgba(139, 92, 246, 0.08)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* ================= 1. SECTION INTRODUCTION ================= */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-20">
          <div className="max-w-3xl space-y-4">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              className="text-xs font-mono tracking-[0.22em] uppercase text-violet-400"
            >
              03 / SELECTED WORK
            </motion.div>

            <motion.h2
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.06 }}
              className="text-[clamp(2.35rem,5.5vw,4.5rem)] font-black tracking-[-0.035em] leading-[0.96] text-brand-text"
            >
              Turning Ideas Into{" "}
              <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                Systems.
              </span>
            </motion.h2>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.12 }}
              className="text-base sm:text-lg text-brand-muted leading-relaxed max-w-2xl"
            >
              A collection of digital products, software solutions, and technology-driven projects built to solve real-world problems.
            </motion.p>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by stack or keyword..."
              aria-label="Filter projects"
              className="w-full pl-9 pr-8 py-2.5 rounded-full bg-brand-subtle border border-brand-border text-xs font-mono text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-violet-400 transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* ================= 4. PROJECT FILTERING SYSTEM ================= */}
        <div className="mb-12 sm:mb-16 flex flex-wrap items-center gap-2 pb-6 border-b border-brand-border">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  sounds.playClick();
                  setSelectedCategory(cat);
                }}
                className={`relative px-4 py-2 rounded-full text-xs font-mono tracking-wide transition-colors ${
                  isSelected
                    ? "text-white font-semibold"
                    : "text-brand-muted hover:text-zinc-100"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-violet-600/25 border border-violet-400/50 -z-0"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* ================= SHOWCASE GALLERY ================= */}
        <ContentLoader
          isLoading={isHydrating}
          skeleton={<BentoProjectSkeletonGrid count={4} />}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory + searchQuery}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
              className="space-y-16 sm:space-y-24"
            >
              {filteredProjects.length === 0 && (
                <div className="py-16 text-center border border-brand-border rounded-2xl bg-brand-subtle text-sm font-mono text-brand-muted">
                  No projects match the current filter.{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("All Projects");
                      setSearchQuery("");
                    }}
                    className="text-violet-400 underline ml-1"
                  >
                    Reset filters
                  </button>
                </div>
              )}

              {/* 8. LEAD FEATURED PROJECT HERO CARD (3D TILT + SPOTLIGHT) */}
              {leadProject && (
                <TiltCard maxTilt={3.5}>
                  <SpotlightCard
                    as="article"
                    onClick={() => {
                      sounds.playPop();
                      onOpen?.(leadProject);
                    }}
                    className="group cursor-pointer grid lg:grid-cols-12 gap-8 lg:gap-12 items-center p-5 sm:p-8 rounded-3xl bg-brand-card border border-brand-border hover:border-violet-400/50 transition-colors"
                  >
                  <div className="lg:col-span-7 rounded-2xl overflow-hidden bg-brand-surface border border-brand-border shadow-xl">
                    {/* Browser Window Mockup Header */}
                    <div className="px-4 py-2.5 bg-brand-card border-b border-brand-border flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                      </div>
                      <span className="text-[10px] font-mono text-brand-muted truncate">
                        app://{leadProject.slug || leadProject.id}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-brand-primary">
                        01
                      </span>
                    </div>

                    <ImageReveal className="relative aspect-[16/10] overflow-hidden bg-[#111116]">
                      <img
                        src={leadProject.image}
                        alt={leadProject.imageAlt || leadProject.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute top-4 left-4 flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[11px] font-mono text-violet-300">
                          01 — FEATURED SYSTEM
                        </span>
                      </div>
                    </ImageReveal>
                  </div>

                  <div className="lg:col-span-5 space-y-5">
                    <div className="flex items-center justify-between text-xs font-mono text-brand-muted">
                      <span className="uppercase tracking-wider text-violet-400">
                        {leadProject.category}
                      </span>
                      <span>{leadProject.duration || leadProject.year}</span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-brand-text group-hover:text-violet-300 transition-colors">
                      {leadProject.title}
                    </h3>

                    <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
                      {leadProject.desc}
                    </p>

                    <div className="text-xs font-mono text-brand-muted">
                      Role: <span className="text-zinc-200">{leadProject.role}</span>
                    </div>

                    {renderTechTags(leadProject.stack)}

                    <div className="pt-4 border-t border-brand-border flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          sounds.playPop();
                          onOpen?.(leadProject);
                        }}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F5F4F0] text-[#070709] hover:bg-violet-400 hover:text-white text-xs font-mono font-bold uppercase tracking-wider transition"
                      >
                        <span>View Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      {(leadProject.liveUrl || leadProject.demo) && (
                        <a
                          href={leadProject.liveUrl || leadProject.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 hover:text-violet-400 transition"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}

                      {(leadProject.github || leadProject.repoUrl) && (
                        <a
                          href={leadProject.github || leadProject.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 hover:text-violet-400 transition"
                        >
                          <Code2 className="w-3.5 h-3.5" />
                          <span>Source Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                  </SpotlightCard>
                </TiltCard>
              )}

              {/* 2. ALTERNATING ASYMMETRIC EDITORIAL ROWS */}
              {alternatingProjects.map((project, idx) => {
                const num = String(idx + 2).padStart(2, "0");
                const imageRight = idx % 2 === 0;
                return (
                  <article
                    key={project.id}
                    onClick={() => {
                      sounds.playPop();
                      onOpen?.(project);
                    }}
                    className="group cursor-pointer grid lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-14 border-b border-brand-border"
                  >
                    <ImageReveal
                      className={`lg:col-span-6 relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#111116] border border-brand-border ${
                        imageRight ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <img
                        src={project.image}
                        alt={project.imageAlt || project.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/70 via-transparent to-transparent pointer-events-none" />
                    </ImageReveal>

                    <div
                      className={`lg:col-span-6 space-y-4 ${
                        imageRight ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div className="flex items-center gap-3 text-xs font-mono text-brand-muted">
                        <span className="text-violet-400 font-bold">{num}</span>
                        <span>/</span>
                        <span className="uppercase">{project.category}</span>
                        <span>•</span>
                        <span>{project.year}</span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-brand-text group-hover:text-violet-300 transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
                        {project.desc}
                      </p>

                      <div className="text-xs font-mono text-brand-muted">
                        Role: <span className="text-zinc-200">{project.role}</span>
                      </div>

                      {renderTechTags(project.stack)}

                      <div className="pt-3 flex flex-wrap items-center gap-5">
                        <Link
                          to={`/projects/${project.slug || project.id}`}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-violet-400 hover:text-white transition group/link"
                        >
                          <span>View Case Study</span>
                          <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                        </Link>

                        {(project.liveUrl || project.demo) && (
                          <a
                            href={project.liveUrl || project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 text-xs font-mono text-brand-muted hover:text-white transition"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Live Demo</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}

              {/* SECONDARY PROJECTS COMPACT GRID */}
              {secondaryProjects.length > 0 && (
                <div className="grid md:grid-cols-2 gap-8">
                  {secondaryProjects.map((project, idx) => {
                    const num = String(idx + 4).padStart(2, "0");
                    return (
                      <article
                        key={project.id}
                        onClick={() => {
                          sounds.playPop();
                          onOpen?.(project);
                        }}
                        className="group cursor-pointer rounded-2xl bg-brand-card border border-brand-border hover:border-violet-400/40 overflow-hidden flex flex-col transition-all"
                      >
                        <ImageReveal className="relative aspect-[16/10] overflow-hidden bg-[#111116] border-b border-brand-border">
                          <img
                            src={project.image}
                            alt={project.imageAlt || project.title}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                          />
                        </ImageReveal>

                        <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                          <div className="space-y-3">
                            <div className="flex items-center justify-between text-[11px] font-mono text-brand-muted">
                              <span className="text-violet-400 font-bold">
                                {num} — {project.category}
                              </span>
                              <span>{project.year}</span>
                            </div>

                            <h3 className="text-xl font-bold text-brand-text group-hover:text-violet-300 transition-colors">
                              {project.title}
                            </h3>

                            <p className="text-sm text-brand-muted leading-relaxed line-clamp-3">
                              {project.desc}
                            </p>

                            {renderTechTags(project.stack)}
                          </div>

                          <div className="pt-4 border-t border-brand-border flex items-center justify-between">
                            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-violet-400 group-hover:text-white transition">
                              <span>View Case Study</span>
                              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </span>

                            <span className="text-[11px] font-mono text-brand-muted">
                              {project.badge}
                            </span>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </ContentLoader>
      </div>
    </section>
  );
}
